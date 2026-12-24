import { NextResponse } from "next/server";

import {
  criarCategoriaModelo,
  definirCategoriaModelo,
  excluirCategoriaModelo,
  lerCategoriasModelos,
  renomearCategoriaModelo,
} from "@/lib/modelos-categorias";
import { exigirUsuario } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET() {
  await exigirUsuario();
  const mapa = await lerCategoriasModelos();
  return NextResponse.json({ ok: true, ...mapa });
}

export async function POST(req: Request) {
  await exigirUsuario();
  const body = (await req.json()) as { nome?: string };
  if (!body.nome?.trim()) return NextResponse.json({ erro: "Informe o nome da pasta" }, { status: 400 });
  const salvo = await criarCategoriaModelo(body.nome);
  return NextResponse.json({ ok: true, ...salvo });
}

export async function PATCH(req: Request) {
  await exigirUsuario();
  const body = (await req.json()) as { de?: string; para?: string };
  if (!body.de?.trim() || !body.para?.trim()) {
    return NextResponse.json({ erro: "Informe nome antigo e novo nome" }, { status: 400 });
  }
  const salvo = await renomearCategoriaModelo(body.de, body.para);
  return NextResponse.json({ ok: true, ...salvo });
}

export async function DELETE(req: Request) {
  await exigirUsuario();
  const nome = new URL(req.url).searchParams.get("nome") ?? "";
  if (!nome.trim()) return NextResponse.json({ erro: "Informe o nome da pasta" }, { status: 400 });
  const salvo = await excluirCategoriaModelo(nome);
  return NextResponse.json({ ok: true, ...salvo });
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
    const salvo = await criarCategoriaModelo(body.novaCategoria);
    return NextResponse.json({ ok: true, ...salvo });
  }

  if (!body.modeloId || !body.categoria?.trim()) {
    return NextResponse.json({ erro: "modeloId e categoria obrigatórios" }, { status: 400 });
  }
  const salvo = await definirCategoriaModelo(body.modeloId, body.categoria, body.slug);
  return NextResponse.json({ ok: true, ...salvo });
}
