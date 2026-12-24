import { NextResponse } from "next/server";

import { lerConfigApresentacao, type PlanoApresentacao } from "@/lib/apresentacao";
import { db } from "@/lib/db";
import { lerGaleria } from "@/lib/estudio";
import {
  analisarRealidadeEstabelecimento,
  calcularPlanosPersonalizados,
  lerPropostaPersonalizada,
  removerPropostaPersonalizada,
  salvarPropostaPersonalizada,
  type PorteEstabelecimento,
} from "@/lib/melhorias";
import { exigirUsuario } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  await exigirUsuario();
  const negocioId = new URL(req.url).searchParams.get("negocioId") ?? "";
  if (!negocioId) return NextResponse.json({ erro: "negocioId obrigatório" }, { status: 400 });

  const [negocio, cfg, galeria, salva] = await Promise.all([
    db.negocio.findUnique({ where: { id: negocioId } }),
    lerConfigApresentacao(),
    lerGaleria(negocioId),
    lerPropostaPersonalizada(negocioId),
  ]);
  if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado" }, { status: 404 });

  const analise = analisarRealidadeEstabelecimento({
    nome: negocio.nome,
    categoria: negocio.categoria,
    cidade: negocio.cidade,
    site: negocio.site,
    instagram: negocio.instagram,
    nota: negocio.nota,
    avaliacoes: negocio.avaliacoes,
    whatsapp: negocio.whatsapp,
    telefone: negocio.telefone,
    foto: negocio.foto || galeria.fotos[0]?.url,
    endereco: negocio.endereco,
    temHorarios: (galeria.info.horarios?.length ?? 0) > 0,
    cnpjDados: galeria.info.cnpjDados ?? null,
  });

  const planosSugeridos = calcularPlanosPersonalizados(cfg, analise.porteSugerido, 0, analise.planoRecomendado);
  return NextResponse.json({
    ok: true,
    analise,
    propostaSalva: salva,
    planosSugeridos,
    cnpjDados: galeria.info.cnpjDados ?? null,
  });
}

export async function PUT(req: Request) {
  await exigirUsuario();
  try {
    const body = (await req.json()) as {
      negocioId?: string;
      porte?: PorteEstabelecimento;
      descontoPercent?: number;
      taxaSetup?: number;
      planoRecomendado?: PlanoApresentacao["id"];
      observacoes?: string;
      planosAjustados?: PlanoApresentacao[];
    };
    if (!body.negocioId || !body.porte || !Array.isArray(body.planosAjustados) || body.planosAjustados.length !== 4) {
      return NextResponse.json({ erro: "Dados da proposta incompletos" }, { status: 400 });
    }
    const salva = await salvarPropostaPersonalizada({
      negocioId: body.negocioId,
      porte: body.porte,
      descontoPercent: Number(body.descontoPercent ?? 0),
      taxaSetup: Number(body.taxaSetup ?? 0),
      planoRecomendado: body.planoRecomendado ?? "intermediario",
      observacoes: String(body.observacoes ?? "").slice(0, 1000),
      planosAjustados: body.planosAjustados,
      atualizadoEm: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true, proposta: salva });
  } catch (e) {
    return NextResponse.json({ erro: e instanceof Error ? e.message : "Erro ao salvar proposta" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  await exigirUsuario();
  const negocioId = new URL(req.url).searchParams.get("negocioId") ?? "";
  if (!negocioId) return NextResponse.json({ erro: "negocioId obrigatório" }, { status: 400 });
  await removerPropostaPersonalizada(negocioId);
  return NextResponse.json({ ok: true });
}
