import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { assinarContratoDigital } from "@/lib/melhorias";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params;
    const body = (await req.json()) as {
      nomeAssinante?: string;
      documentoAssinante?: string;
      cargoAssinante?: string;
      assinaturaDataUrl?: string;
      aceitouTermos?: boolean;
    };

    if (!body.aceitouTermos) {
      return NextResponse.json({ erro: "É necessário concordar com os termos do contrato." }, { status: 400 });
    }
    if (!body.nomeAssinante?.trim() || body.nomeAssinante.trim().length < 3) {
      return NextResponse.json({ erro: "Informe o nome completo do responsável." }, { status: 400 });
    }
    const docDigitos = (body.documentoAssinante ?? "").replace(/\D/g, "");
    if (docDigitos.length !== 11 && docDigitos.length !== 14) {
      return NextResponse.json({ erro: "Informe um CPF (11 dígitos) ou CNPJ (14 dígitos) válido." }, { status: 400 });
    }
    if (!body.assinaturaDataUrl?.startsWith("data:image/png;base64,") || body.assinaturaDataUrl.length < 300) {
      return NextResponse.json({ erro: "Desenhe sua assinatura no campo indicado antes de confirmar." }, { status: 400 });
    }

    const fwd = req.headers.get("x-forwarded-for");
    const ip = fwd ? fwd.split(",")[0].trim() : req.headers.get("x-real-ip") || "desconhecido";
    const userAgent = req.headers.get("user-agent") || "desconhecido";

    const assinado = await assinarContratoDigital(token, {
      nomeAssinante: body.nomeAssinante.trim(),
      documentoAssinante: body.documentoAssinante!.trim(),
      cargoAssinante: body.cargoAssinante?.trim(),
      assinaturaDataUrl: body.assinaturaDataUrl,
      ip,
      userAgent,
    });

    if (!assinado) return NextResponse.json({ erro: "Contrato não encontrado." }, { status: 404 });

    try {
      await db.evento.create({
        data: {
          negocioId: assinado.negocioId,
          agente: "sistema",
          tipo: "NOTA",
          texto: `✅ Contrato ASSINADO digitalmente por ${assinado.assinatura?.nomeAssinante} (${assinado.assinatura?.documentoAssinante}) — Plano ${assinado.planoNome} · R$ ${assinado.valorContrato.toLocaleString("pt-BR")}${assinado.periodicidade}. Hash SHA-256: ${assinado.assinatura?.hashSha256.slice(0, 16)}…`,
        },
      });
    } catch {
      /* não impede a assinatura se o negócio foi arquivado */
    }

    return NextResponse.json({ ok: true, contrato: assinado });
  } catch (e) {
    return NextResponse.json({ erro: e instanceof Error ? e.message : "Erro ao registrar assinatura" }, { status: 400 });
  }
}
