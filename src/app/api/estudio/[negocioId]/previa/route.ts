import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { aplicarTrocas, preencher, valoresDoNegocio, type Troca } from "@/lib/modelos";
import {
  aplicarPersonalizacao,
  extrairSlotsImagem,
  extrairSlotsTexto,
  gravarPersonalizacao,
  lerPersonalizacao,
  type PersonalizacaoSite,
} from "@/lib/personalizacao";
import { gerarPrevia } from "@/lib/previas";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

function montarDadosPrevia(
  previa: {
    id: string;
    slug: string;
    valores: string;
    status: string;
    linkPublico: string | null;
    modelo: { id: string; nome: string; html: string; trocas: string };
    negocio: Parameters<typeof valoresDoNegocio>[0];
  },
) {
  let extra: Record<string, unknown> = {};
  try {
    extra = JSON.parse(previa.valores);
  } catch {
    /* ok */
  }
  const personalizacao = lerPersonalizacao(extra);
  let trocas: Troca[] = [];
  try {
    trocas = JSON.parse(previa.modelo.trocas);
  } catch {
    /* ok */
  }
  const baseNegocio = valoresDoNegocio(previa.negocio);
  const extrasTexto = Object.fromEntries(
    Object.entries(extra).filter(([k, v]) => k !== "__site" && typeof v === "string" && v !== "") as [string, string][],
  );
  const varsPersonalizadas = Object.fromEntries(
    Object.entries(personalizacao.variaveis ?? {}).filter(([, v]) => typeof v === "string" && v !== ""),
  );
  const valoresCombinados = { ...baseNegocio, ...extrasTexto, ...varsPersonalizadas };
  const htmlTemplateComTrocas = aplicarTrocas(previa.modelo.html, trocas);
  const htmlBasePreenchido = preencher(htmlTemplateComTrocas, valoresCombinados);
  const htmlRenderizado = aplicarPersonalizacao(htmlBasePreenchido, personalizacao);

  return {
    id: previa.id,
    slug: previa.slug,
    status: previa.status,
    linkPublico: previa.linkPublico,
    modeloId: previa.modelo.id,
    modeloNome: previa.modelo.nome,
    valoresBase: { ...baseNegocio, ...extrasTexto },
    personalizacao,
    htmlTemplateComTrocas,
    htmlBasePreenchido,
    htmlRenderizado,
    slotsImagem: extrairSlotsImagem(htmlBasePreenchido),
    slotsTexto: extrairSlotsTexto(htmlBasePreenchido),
  };
}

export async function GET(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  const previaId = new URL(req.url).searchParams.get("previaId");

  const previa = await db.previa.findFirst({
    where: previaId ? { id: previaId, negocioId } : { negocioId, status: { not: "DESCARTADA" } },
    orderBy: { criadoEm: "desc" },
    include: { modelo: true, negocio: true },
  });

  if (!previa) return NextResponse.json({ ok: true, previa: null });
  return NextResponse.json({ ok: true, previa: montarDadosPrevia(previa) });
}

export async function PUT(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  const usuario = await usuarioAtual();
  if (!usuario) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;

  const body = (await req.json().catch(() => null)) as { previaId?: string; personalizacao?: PersonalizacaoSite } | null;
  if (!body?.previaId) return NextResponse.json({ erro: "Informe previaId." }, { status: 400 });

  const previa = await db.previa.findFirst({
    where: { id: body.previaId, negocioId },
    include: { modelo: true, negocio: true },
  });
  if (!previa) return NextResponse.json({ erro: "Prévia não encontrada." }, { status: 404 });

  let atuais: Record<string, unknown> = {};
  try {
    atuais = JSON.parse(previa.valores);
  } catch {
    /* ok */
  }
  const novosValores = gravarPersonalizacao(atuais, body.personalizacao ?? {});
  const atualizada = await db.previa.update({
    where: { id: previa.id },
    data: { valores: JSON.stringify(novosValores) },
    include: { modelo: true, negocio: true },
  });

  return NextResponse.json({ ok: true, previa: montarDadosPrevia(atualizada) });
}

export async function POST(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  const usuario = await usuarioAtual();
  if (!usuario) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;

  const body = (await req.json().catch(() => null)) as { modeloId?: string } | null;
  if (!body?.modeloId) return NextResponse.json({ erro: "Escolha um modelo." }, { status: 400 });

  const criada = await gerarPrevia(negocioId, body.modeloId, {}, { agente: "VOCE", agenteNome: usuario.nome });
  const completa = await db.previa.findUnique({
    where: { id: criada.id },
    include: { modelo: true, negocio: true },
  });
  if (!completa) return NextResponse.json({ erro: "Erro ao carregar prévia criada." }, { status: 500 });

  return NextResponse.json({ ok: true, previa: montarDadosPrevia(completa) });
}
