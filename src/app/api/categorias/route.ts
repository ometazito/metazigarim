import { NextResponse } from "next/server";

import { apagarCategoria, criarCategoria, lerCategorias } from "@/lib/categorias";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  return NextResponse.json({ ok: true, categorias: await lerCategorias() });
}

export async function POST(req: Request) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const body = (await req.json().catch(() => null)) as {
    nome?: string;
    palavrasChave?: string | string[];
    metaDiaria?: number;
    cor?: string;
  } | null;
  if (!body?.nome?.trim()) return NextResponse.json({ erro: "Informe o nome da categoria." }, { status: 400 });

  const termos = Array.isArray(body.palavrasChave)
    ? body.palavrasChave
    : String(body.palavrasChave ?? body.nome)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

  const categorias = await criarCategoria({
    nome: body.nome,
    palavrasChave: termos.length ? termos : [body.nome.toLowerCase()],
    metaDiaria: Number(body.metaDiaria) || 10,
    cor: body.cor,
  });
  return NextResponse.json({ ok: true, categorias });
}

export async function DELETE(req: Request) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!id) return NextResponse.json({ erro: "Informe id." }, { status: 400 });
  const categorias = await apagarCategoria(id);
  return NextResponse.json({ ok: true, categorias });
}
