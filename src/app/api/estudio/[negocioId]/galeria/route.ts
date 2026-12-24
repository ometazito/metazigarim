import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { apagarFotoGaleria, idNegocioValido, lerGaleria, salvarFotoGaleria } from "@/lib/estudio";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  if (!idNegocioValido(negocioId)) return NextResponse.json({ erro: "Negócio inválido." }, { status: 400 });
  const negocio = await db.negocio.findUnique({ where: { id: negocioId }, select: { id: true, nome: true, foto: true } });
  if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado." }, { status: 404 });
  const galeria = await lerGaleria(negocioId);
  return NextResponse.json({ ok: true, galeria });
}

export async function POST(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  if (!idNegocioValido(negocioId)) return NextResponse.json({ erro: "Negócio inválido." }, { status: 400 });
  const negocio = await db.negocio.findUnique({ where: { id: negocioId }, select: { id: true, foto: true } });
  if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado." }, { status: 404 });

  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ erro: "Envie as imagens em multipart/form-data." }, { status: 400 });

  const arquivos = form.getAll("arquivos").filter((f): f is File => f instanceof File && f.size > 0);
  if (!arquivos.length) {
    const unico = form.get("arquivo");
    if (unico instanceof File && unico.size > 0) arquivos.push(unico);
  }
  if (!arquivos.length) return NextResponse.json({ erro: "Nenhuma imagem recebida." }, { status: 400 });

  const salvas = [];
  const erros: string[] = [];
  for (const arq of arquivos.slice(0, 12)) {
    try {
      const buf = Buffer.from(await arq.arrayBuffer());
      const rotulo = arq.name.replace(/\.[^.]+$/, "").slice(0, 60) || "Upload";
      const foto = await salvarFotoGaleria(negocioId, buf, { mime: arq.type, origem: "upload", rotulo });
      if (foto) salvas.push(foto);
      else erros.push(`${arq.name}: foto duplicada (já está na galeria)`);
    } catch (e) {
      erros.push(`${arq.name}: ${e instanceof Error ? e.message : "erro ao salvar"}`);
    }
  }

  if (salvas.length && !negocio.foto) {
    await db.negocio.update({ where: { id: negocioId }, data: { foto: salvas[0]!.url } }).catch(() => null);
  }

  const galeria = await lerGaleria(negocioId);
  return NextResponse.json({ ok: salvas.length > 0, salvas, erros, galeria }, { status: salvas.length ? 200 : 400 });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  if (!idNegocioValido(negocioId)) return NextResponse.json({ erro: "Negócio inválido." }, { status: 400 });
  const fotoId = new URL(req.url).searchParams.get("fotoId") ?? "";
  if (!fotoId) return NextResponse.json({ erro: "Informe fotoId." }, { status: 400 });
  await apagarFotoGaleria(negocioId, fotoId);
  const galeria = await lerGaleria(negocioId);
  return NextResponse.json({ ok: true, galeria });
}
