import { NextResponse } from "next/server";

import { lerConfigApresentacao, salvarConfigApresentacao, type ConfigApresentacao } from "@/lib/apresentacao";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  return NextResponse.json({ ok: true, config: await lerConfigApresentacao() });
}

export async function PUT(req: Request) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const body = (await req.json().catch(() => null)) as ConfigApresentacao | null;
  if (!body || !Array.isArray(body.planos)) {
    return NextResponse.json({ erro: "Configuração inválida." }, { status: 400 });
  }
  const salva = await salvarConfigApresentacao(body);
  return NextResponse.json({ ok: true, config: salva });
}
