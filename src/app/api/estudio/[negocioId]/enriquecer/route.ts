import { NextResponse } from "next/server";

import { integracao } from "@/lib/config";
import { db } from "@/lib/db";
import { baixarFotoParaGaleria, idNegocioValido, lerGaleria, salvarGaleria, type AvaliacaoMaps } from "@/lib/estudio";
import { consultarCnpjPublico, descobrirPlataformasDaEmpresa } from "@/lib/pesquisa-empresa";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

type RespostaRastro = {
  fotos?: string[];
  horarios?: string[];
  sobre?: string | null;
  avaliacoes?: AvaliacaoMaps[];
  motivo?: string;
  detalhe?: string;
};

async function tentarInstagramPublico(handleRaw: string | null | undefined): Promise<{ fotoUrl: string | null; bio: string | null }> {
  if (!handleRaw) return { fotoUrl: null, bio: null };
  const handle = handleRaw.trim().replace(/^https?:\/\/(?:www\.)?instagram\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
  if (!handle || !/^[a-zA-Z0-9._]{2,40}$/.test(handle)) return { fotoUrl: null, bio: null };
  try {
    const r = await fetch(`https://www.instagram.com/${encodeURIComponent(handle)}/`, {
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "accept-language": "pt-BR,pt;q=0.9",
      },
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });
    if (!r.ok) return { fotoUrl: null, bio: null };
    const html = await r.text();
    const ogImg = html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i)?.[1]?.replace(/&amp;/g, "&") ?? null;
    const ogDesc = html.match(/<meta\s+(?:property=["']og:description["']|name=["']description["'])\s+content=["']([^"']+)["']/i)?.[1]?.replace(/&amp;/g, "&").replace(/&quot;/g, '"') ?? null;
    return { fotoUrl: ogImg, bio: ogDesc ? ogDesc.slice(0, 320) : null };
  } catch {
    return { fotoUrl: null, bio: null };
  }
}

export async function POST(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  if (!idNegocioValido(negocioId)) return NextResponse.json({ erro: "Negócio inválido." }, { status: 400 });

  const negocio = await db.negocio.findUnique({ where: { id: negocioId } });
  if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado." }, { status: 404 });

  const body = (await req.json().catch(() => ({}))) as { cnpj?: string };

  const cfg = await integracao("rastro", "rastro");
  const base = String(cfg?.url || process.env.RASTRO_URL || "").replace(/\/+$/, "");
  const token = String(cfg?.token || process.env.RASTRO_TOKEN || "");

  // 1. Executa em paralelo: Google Maps (Rastro) + Descoberta multi-plataforma (site + busca aberta)
  let rastroDados: RespostaRastro = {};
  let avisoRastro: string | null = null;

  const promRastro = base
    ? fetch(`${base}/enriquecer`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-rastro-token": token },
        body: JSON.stringify({
          nome: negocio.nome,
          cidade: negocio.cidade,
          linkMaps: negocio.linkMaps,
          maxFotos: 8,
        }),
        signal: AbortSignal.timeout(90_000),
        cache: "no-store",
      })
        .then(async (r) => {
          rastroDados = (await r.json().catch(() => ({}))) as RespostaRastro;
          if (!r.ok) avisoRastro = rastroDados.detalhe || rastroDados.motivo || `Rastro retornou ${r.status}.`;
        })
        .catch(() => {
          avisoRastro = "Rastro indisponível no momento; demais canais foram pesquisados.";
        })
    : Promise.resolve().then(() => {
        avisoRastro = "Rastro não configurado.";
      });

  const [descoberta] = await Promise.all([
    descobrirPlataformasDaEmpresa({
      nome: negocio.nome,
      cidade: negocio.cidade,
      site: negocio.site,
      instagram: negocio.instagram,
    }),
    promRastro,
  ]);

  let fotosAdicionadas = 0;

  // Fotos do Google Maps
  const urlsMaps = Array.isArray(rastroDados.fotos) ? rastroDados.fotos : [];
  for (let i = 0; i < urlsMaps.length; i++) {
    const salva = await baixarFotoParaGaleria(negocioId, urlsMaps[i]!, "maps", `Google Maps ${i + 1}`);
    if (salva) fotosAdicionadas++;
  }

  // Fotos do site oficial (se encontradas)
  for (let i = 0; i < descoberta.imagensSite.length; i++) {
    const salva = await baixarFotoParaGaleria(negocioId, descoberta.imagensSite[i]!, "maps", `Site ${i + 1}`);
    if (salva) fotosAdicionadas++;
  }

  // Instagram descoberto ou cadastrado
  const igPlat = descoberta.plataformas.find((p) => p.tipo === "instagram");
  const handleIg = negocio.instagram || igPlat?.url || null;
  const ig = await tentarInstagramPublico(handleIg);
  if (ig.fotoUrl) {
    const salvaIg = await baixarFotoParaGaleria(negocioId, ig.fotoUrl, "instagram", "Instagram");
    if (salvaIg) fotosAdicionadas++;
  }

  // Consulta pública de CNPJ se informado ou detectado automaticamente
  let cnpjDados = null;
  const cnpjAlvo = body.cnpj?.trim() || descoberta.cnpjDetectado;
  if (cnpjAlvo) {
    cnpjDados = await consultarCnpjPublico(cnpjAlvo).catch(() => null);
  }

  const galeria = await lerGaleria(negocioId);
  const plataformasCombinadas = [...descoberta.plataformas];
  for (const antiga of galeria.info.plataformas ?? []) {
    if (!plataformasCombinadas.some((p) => p.url.toLowerCase() === antiga.url.toLowerCase())) {
      plataformasCombinadas.push(antiga);
    }
  }
  const emailsCombinados = [...new Set([...descoberta.emails, ...(galeria.info.emails ?? []), ...(cnpjDados?.email ? [cnpjDados.email.toLowerCase()] : [])])].slice(0, 6);

  galeria.info = {
    sobre: rastroDados.sobre || galeria.info.sobre || null,
    horarios: rastroDados.horarios?.length ? rastroDados.horarios : galeria.info.horarios ?? [],
    avaliacoes: rastroDados.avaliacoes?.length ? rastroDados.avaliacoes : galeria.info.avaliacoes ?? [],
    instagramBio: ig.bio || galeria.info.instagramBio || null,
    plataformas: plataformasCombinadas,
    emails: emailsCombinados,
    cnpjDados: cnpjDados ?? galeria.info.cnpjDados ?? null,
    atualizadoEm: new Date().toISOString(),
  };
  await salvarGaleria(negocioId, galeria);

  // Atualiza campos úteis do negócio se ainda estiverem vazios
  const patchNegocio: { foto?: string; instagram?: string } = {};
  if (!negocio.foto && galeria.fotos.length) patchNegocio.foto = galeria.fotos[0]!.url;
  if (!negocio.instagram && igPlat) {
    const h = igPlat.url.replace(/^https?:\/\/(?:www\.)?instagram\.com\//i, "").split(/[/?#]/)[0];
    if (h) patchNegocio.instagram = `@${h}`;
  }
  if (Object.keys(patchNegocio).length) {
    await db.negocio.update({ where: { id: negocioId }, data: patchNegocio }).catch(() => null);
  }

  return NextResponse.json({
    ok: true,
    fotosAdicionadas,
    plataformasEncontradas: plataformasCombinadas.length,
    cnpjEncontrado: Boolean(galeria.info.cnpjDados),
    aviso: avisoRastro,
    galeria,
  });
}
