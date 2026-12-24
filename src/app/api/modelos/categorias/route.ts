import { NextResponse } from "next/server";

import { definirCategoriaModelo, lerCategoriasModelos, salvarCategoriasModelos } from "@/lib/modelos-categorias";
import { exigirUsuario } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET() {
  await exigirUsuario();
  const mapa = await lerCategoriasModelos();
  return NextResponse.json({ ok: true, ...mapa });
}

export async function PUT(req: Request) {
  await exigirUsuario();
  const body = (await req.json()) as {
    modeloId?: string;
    slug?: string;
    categoria?: string;
    novaCategoria?: string;
  };

  if (body.novaCategoria?.trim()) {
    const mapa = await lerCategoriasModelos();
    const nome = body.novaCategoria.trim().slice(0, 60);
    if (!mapa.categorias.includes(nome)) mapa.categorias.push(nome);
    const salvo = await salvarCategoriasModelos(mapa);
    return NextResponse.json({ ok: true, ...salvo });
  }

  if (!body.modeloId || !body.categoria?.trim()) {
    return NextResponse.json({ erro: "modeloId e categoria obrigatórios" }, { status: 400 });
  }
  const salvo = await definirCategoriaModelo(body.modeloId, body.categoria.trim().slice(0, 60), body.slug);
  return NextResponse.json({ ok: true, ...salvo });
}
