import { NextResponse } from "next/server";

import { integracao } from "@/lib/config";
import { db } from "@/lib/db";
import { baixarFotoParaGaleria, idNegocioValido, lerGaleria, salvarGaleria, type AvaliacaoMaps } from "@/lib/estudio";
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

export async function POST(_: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  if (!idNegocioValido(negocioId)) return NextResponse.json({ erro: "Negócio inválido." }, { status: 400 });

  const negocio = await db.negocio.findUnique({ where: { id: negocioId } });
  if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado." }, { status: 404 });

  const cfg = await integracao("rastro", "rastro");
  const base = String(cfg?.url || process.env.RASTRO_URL || "").replace(/\/+$/, "");
  const token = String(cfg?.token || process.env.RASTRO_TOKEN || "");

  if (!base) {
    return NextResponse.json({ erro: "O serviço Rastro não está configurado. Verifique em Conexões → Rastro." }, { status: 503 });
  }

  let rastroDados: RespostaRastro = {};
  let avisoRastro: string | null = null;
  try {
    const r = await fetch(`${base}/enriquecer`, {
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
    });
    rastroDados = (await r.json().catch(() => ({}))) as RespostaRastro;
    if (!r.ok) {
      avisoRastro = rastroDados.detalhe || rastroDados.motivo || `Rastro retornou ${r.status}.`;
    }
  } catch {
    avisoRastro = "Não foi possível conectar ao Rastro agora. Verifique se o serviço está no ar.";
  }

  let fotosAdicionadas = 0;
  const urlsMaps = Array.isArray(rastroDados.fotos) ? rastroDados.fotos : [];
  for (let i = 0; i < urlsMaps.length; i++) {
    const salva = await baixarFotoParaGaleria(negocioId, urlsMaps[i]!, "maps", `Google Maps ${i + 1}`);
    if (salva) fotosAdicionadas++;
  }

  // Tenta também puxar foto/bio pública do Instagram se cadastrado (falha silenciosamente se bloqueado)
  const ig = await tentarInstagramPublico(negocio.instagram);
  if (ig.fotoUrl) {
    const salvaIg = await baixarFotoParaGaleria(negocioId, ig.fotoUrl, "instagram", `Instagram ${negocio.instagram}`);
    if (salvaIg) fotosAdicionadas++;
  }

  const galeria = await lerGaleria(negocioId);
  galeria.info = {
    sobre: rastroDados.sobre || galeria.info.sobre || null,
    horarios: rastroDados.horarios?.length ? rastroDados.horarios : galeria.info.horarios ?? [],
    avaliacoes: rastroDados.avaliacoes?.length ? rastroDados.avaliacoes : galeria.info.avaliacoes ?? [],
    instagramBio: ig.bio || galeria.info.instagramBio || null,
    atualizadoEm: new Date().toISOString(),
  };
  await salvarGaleria(negocioId, galeria);

  // Atualiza a foto principal do negócio se ainda estiver vazia
  if (!negocio.foto && galeria.fotos.length) {
    await db.negocio.update({ where: { id: negocioId }, data: { foto: galeria.fotos[0]!.url } }).catch(() => null);
  }

  if (avisoRastro && fotosAdicionadas === 0 && !galeria.info.horarios?.length && !galeria.info.avaliacoes?.length) {
    return NextResponse.json({ ok: false, erro: avisoRastro, galeria }, { status: 502 });
  }

  return NextResponse.json({
    ok: true,
    fotosAdicionadas,
    aviso: avisoRastro,
    galeria,
  });
}
