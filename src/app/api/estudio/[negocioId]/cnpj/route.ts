import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { idNegocioValido, lerGaleria, salvarGaleria } from "@/lib/estudio";
import { consultarCnpjPublico } from "@/lib/pesquisa-empresa";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: Promise<{ negocioId: string }> }) {
  if (!(await usuarioAtual())) return NextResponse.json({ erro: "Faça login." }, { status: 401 });
  const { negocioId } = await params;
  if (!idNegocioValido(negocioId)) return NextResponse.json({ erro: "Negócio inválido." }, { status: 400 });

  const negocio = await db.negocio.findUnique({ where: { id: negocioId }, select: { id: true } });
  if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado." }, { status: 404 });

  const body = (await req.json().catch(() => null)) as { cnpj?: string } | null;
  if (!body?.cnpj) return NextResponse.json({ erro: "Informe o CNPJ (14 dígitos)." }, { status: 400 });

  try {
    const cnpjDados = await consultarCnpjPublico(body.cnpj);
    const galeria = await lerGaleria(negocioId);
    galeria.info = {
      ...galeria.info,
      cnpjDados,
      atualizadoEm: new Date().toISOString(),
    };
    await salvarGaleria(negocioId, galeria);
    return NextResponse.json({ ok: true, cnpjDados, galeria });
  } catch (e) {
    return NextResponse.json({ erro: e instanceof Error ? e.message : "Erro ao consultar CNPJ." }, { status: 400 });
  }
}
