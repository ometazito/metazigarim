import { NextResponse } from "next/server";

import { lerConfigApresentacao, type PlanoApresentacao } from "@/lib/apresentacao";
import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";
import { lerGaleria } from "@/lib/estudio";
import { atualizarStatusContrato, criarContratoDigital, listarContratos, type StatusContrato } from "@/lib/melhorias";
import { exigirUsuario } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  await exigirUsuario();
  const negocioId = new URL(req.url).searchParams.get("negocioId") || undefined;
  const contratos = await listarContratos(negocioId);
  return NextResponse.json({ ok: true, contratos });
}

export async function POST(req: Request) {
  await exigirUsuario();
  try {
    const body = (await req.json()) as {
      negocioId?: string;
      planoId?: PlanoApresentacao["id"];
      planoNome?: string;
      valorContrato?: number;
      periodicidade?: string;
      descontoPercent?: number;
      taxaSetup?: number;
      diaVencimento?: number;
      prazoMeses?: number;
      cnpjCliente?: string;
      enderecoCliente?: string;
      emailCliente?: string;
      entregaveis?: string[];
      clausulasExtras?: string;
    };

    if (!body.negocioId || !body.planoNome || !body.valorContrato || body.valorContrato <= 0) {
      return NextResponse.json({ erro: "Informe cliente, plano e valor válidos." }, { status: 400 });
    }

    const [negocio, cfg, galeria, baseUrl] = await Promise.all([
      db.negocio.findUnique({ where: { id: body.negocioId } }),
      lerConfigApresentacao(),
      lerGaleria(body.negocioId),
      enderecoPublico(req),
    ]);
    if (!negocio) return NextResponse.json({ erro: "Negócio não encontrado" }, { status: 404 });

    const contrato = await criarContratoDigital({
      negocioId: negocio.id,
      nomeCliente: negocio.nome,
      cnpjCliente: (body.cnpjCliente ?? galeria.info.cnpjDados?.cnpj ?? "").trim(),
      enderecoCliente: (body.enderecoCliente ?? negocio.endereco ?? "").trim(),
      cidadeCliente: negocio.cidade ?? "",
      telefoneCliente: negocio.whatsapp || negocio.telefone || "",
      emailCliente: (body.emailCliente ?? galeria.info.emails?.[0] ?? galeria.info.cnpjDados?.email ?? "").trim(),
      nomeEmpresaContratada: cfg.nomeEmpresa || "METAZITO",
      emailContratada: cfg.emailContato || "contato@metazito.cloud",
      whatsappContratada: cfg.whatsappContato || cfg.instagramContato || "",
      planoId: body.planoId ?? "intermediario",
      planoNome: body.planoNome.trim(),
      valorContrato: Number(body.valorContrato),
      periodicidade: (body.periodicidade ?? "/mês").trim(),
      descontoPercent: Math.max(0, Math.min(40, Math.round(Number(body.descontoPercent ?? 0)))),
      taxaSetup: Math.max(0, Math.round(Number(body.taxaSetup ?? 0))),
      diaVencimento: Math.max(1, Math.min(28, Math.round(Number(body.diaVencimento ?? 10)))),
      prazoMeses: Math.max(0, Math.min(36, Math.round(Number(body.prazoMeses ?? (body.planoId === "vitalicio" ? 0 : 6))))),
      entregaveis: Array.isArray(body.entregaveis) && body.entregaveis.length ? body.entregaveis : ["Site Express otimizado para celular", "Cartão de visita digital com redes sociais", "Otimização Google Meu Negócio"],
      clausulaIndicacao:
        cfg.programaIndicacao ||
        "Indique empresas parceiras para a Metazito e ganhe desconto real: 10% de desconto por indicação qualificada e até 25% de desconto na mensalidade para cada negócio indicado que fechar contrato.",
      clausulasExtras: String(body.clausulasExtras ?? "").trim().slice(0, 1500),
    });

    await db.evento.create({
      data: {
        negocioId: negocio.id,
        agente: "sistema",
        tipo: "NOTA",
        texto: `Contrato digital gerado (${contrato.planoNome} · R$ ${contrato.valorContrato.toLocaleString("pt-BR")}${contrato.periodicidade}) — link de assinatura: ${baseUrl}/contrato/${contrato.token}`,
      },
    });

    return NextResponse.json({
      ok: true,
      contrato,
      linkAssinatura: `${baseUrl}/contrato/${contrato.token}`,
    });
  } catch (e) {
    return NextResponse.json({ erro: e instanceof Error ? e.message : "Erro ao gerar contrato" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  await exigirUsuario();
  const body = (await req.json()) as { id?: string; status?: StatusContrato };
  if (!body.id || !body.status) return NextResponse.json({ erro: "id e status obrigatórios" }, { status: 400 });
  const atualizado = await atualizarStatusContrato(body.id, body.status);
  if (!atualizado) return NextResponse.json({ erro: "Contrato não encontrado" }, { status: 404 });
  return NextResponse.json({ ok: true, contrato: atualizado });
}
