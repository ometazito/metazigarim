import { NextResponse } from "next/server";
import { z } from "zod";

import { db } from "@/lib/db";
import { editarModeloComIa, editarPreviaComIa } from "@/lib/ia-editor-site";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

const PreviaReqSchema = z.object({
  modo: z.literal("previa"),
  instrucao: z.string().trim().min(3).max(600),
  nomeNegocio: z.string().max(160).default("Empresa"),
  categoria: z.string().max(120).nullable().optional(),
  slotsTextoResumo: z
    .array(z.object({ id: z.string(), tag: z.string(), texto: z.string() }))
    .max(20)
    .default([]),
  estiloAtual: z.record(z.string(), z.string()).optional(),
});

const ModeloReqSchema = z.object({
  modo: z.literal("modelo"),
  modeloId: z.string().min(1),
  instrucao: z.string().trim().min(3).max(600),
});

export async function POST(req: Request) {
  const u = await usuarioAtual();
  if (!u) return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ erro: "Requisição inválida" }, { status: 400 });
  }

  if (body.modo === "previa") {
    const p = PreviaReqSchema.safeParse(body);
    if (!p.success) return NextResponse.json({ erro: "Escreva uma instrução válida." }, { status: 400 });
    const res = await editarPreviaComIa({
      instrucao: p.data.instrucao,
      nomeNegocio: p.data.nomeNegocio,
      categoria: p.data.categoria,
      slotsTextoResumo: p.data.slotsTextoResumo,
      estiloAtual: p.data.estiloAtual,
    });
    return NextResponse.json({ ok: true, ...res });
  }

  if (body.modo === "modelo") {
    const p = ModeloReqSchema.safeParse(body);
    if (!p.success) return NextResponse.json({ erro: "Escreva uma instrução válida para o modelo." }, { status: 400 });
    const modelo = await db.modelo.findUnique({ where: { id: p.data.modeloId } });
    if (!modelo) return NextResponse.json({ erro: "Modelo não encontrado." }, { status: 404 });

    const res = await editarModeloComIa({
      instrucao: p.data.instrucao,
      nomeModelo: modelo.nome,
      htmlAtual: modelo.html,
    });

    await db.modelo.update({
      where: { id: modelo.id },
      data: { html: res.htmlAtualizado },
    });

    return NextResponse.json({ ok: true, resumo: res.resumo, usouIaExterna: res.usouIaExterna, tokensUsados: res.tokensUsados });
  }

  return NextResponse.json({ erro: "Modo não suportado" }, { status: 400 });
}
