import { NextResponse } from "next/server";
import { z } from "zod";

import { enderecoPublico } from "@/lib/config";
import { enviarMensagem } from "@/lib/conversa";
import { db } from "@/lib/db";
import {
  atualizarRegistroFiscal,
  criarRegistroFiscal,
  listarRegistrosFiscais,
  listarRelatoriosAprovacao,
  salvarRelatorioAprovacao,
} from "@/lib/fiscal";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

export async function GET() {
  const u = await usuarioAtual();
  if (!u) return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });
  const [registros, relatorios] = await Promise.all([listarRegistrosFiscais(), listarRelatoriosAprovacao()]);
  return NextResponse.json({ ok: true, registros, relatorios });
}

const CriarFiscalSchema = z.object({
  acao: z.literal("criar_fiscal"),
  negocioId: z.string().optional(),
  nomeCliente: z.string().min(2).max(160),
  cpfCnpj: z.string().max(32).default(""),
  emailCliente: z.string().max(160).default(""),
  tipo: z.enum(["NFSE", "BOLETO", "RECIBO"]),
  formaPagamento: z.enum(["PIX", "CREDITO", "DEBITO", "BOLETO"]).default("PIX"),
  valor: z.number().positive(),
  competencia: z.string().min(4).max(20),
  descricao: z.string().max(500).default("Prestação de serviços digitais — Metazito"),
});

const GerarRelatorioSchema = z.object({
  acao: z.literal("gerar_relatorio"),
  negocioId: z.string().min(1),
  plano: z.enum(["intermediario", "avancado"]).default("intermediario"),
});

const AprovarEnviarRelatorioSchema = z.object({
  acao: z.literal("aprovar_enviar"),
  id: z.string().min(1),
  negocioId: z.string().min(1),
  mensagemFinal: z.string().min(10).max(3800),
  enviarViaApi: z.boolean().default(false),
});

export async function POST(req: Request) {
  const u = await usuarioAtual();
  if (!u) return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ erro: "Corpo inválido" }, { status: 400 });
  }

  if (body.acao === "criar_fiscal") {
    const p = CriarFiscalSchema.safeParse(body);
    if (!p.success) return NextResponse.json({ erro: "Dados fiscais inválidos" }, { status: 400 });
    const criado = await criarRegistroFiscal({
      negocioId: p.data.negocioId,
      nomeCliente: p.data.nomeCliente.trim(),
      cpfCnpj: p.data.cpfCnpj.trim(),
      emailCliente: p.data.emailCliente.trim(),
      tipo: p.data.tipo,
      formaPagamento: p.data.formaPagamento,
      valor: p.data.valor,
      competencia: p.data.competencia.trim(),
      descricao: p.data.descricao.trim(),
    });
    return NextResponse.json({ ok: true, registro: criado });
  }

  if (body.acao === "gerar_relatorio") {
    const p = GerarRelatorioSchema.safeParse(body);
    if (!p.success) return NextResponse.json({ erro: "Negócio inválido" }, { status: 400 });

    const [negocio, baseUrl] = await Promise.all([
      db.negocio.findUnique({
        where: { id: p.data.negocioId },
        include: {
          previas: {
            where: { status: { not: "DESCARTADA" } },
            orderBy: { criadoEm: "desc" },
            take: 1,
            select: { slug: true, visitas: true, linkPublico: true },
          },
        },
      }),
      enderecoPublico(),
    ]);
    if (!negocio) return NextResponse.json({ erro: "Cliente não encontrado" }, { status: 404 });

    const agora = new Date();
    const competencia = `${String(agora.getMonth() + 1).padStart(2, "0")}/${agora.getFullYear()}`;
    const previa = negocio.previas[0];
    const visitas = previa?.visitas ?? 0;
    const linkRelatorio = `${baseUrl}/relatorio/${negocio.id}`;
    const linkSite = previa ? previa.linkPublico || `${baseUrl}/p/${previa.slug}` : null;

    const linhas: string[] = [
      `Olá, equipe da *${negocio.nome}*! 👋`,
      `Segue o *Relatório Mensal (${competencia})* preparado pela *Metazito* para acompanhar os resultados da sua presença digital:`,
      ``,
      `📊 *Resumo do mês:*`,
      `• Acessos registrados no site/cartão: *${visitas}*`,
      `• Avaliação atual no Google: *${negocio.nota ? `★ ${negocio.nota.toFixed(1).replace(".", ",")}` : "Em crescimento"}* (${negocio.avaliacoes ?? 0} avaliações)`,
      linkSite ? `• Seu site no ar: ${linkSite}` : "",
      `• Relatório detalhado completo: ${linkRelatorio}`,
      ``,
      p.data.plano === "avancado"
        ? `🚀 *Ações prontas do Plano Avançado para este mês:*\n1. Peça avaliação 5★ para os próximos 10 clientes atendidos usando o botão do seu site.\n2. Envie 3 fotos recentes ou uma promoção do mês aqui no WhatsApp para atualizarmos sua página.\n3. Sugestão de legenda pronta para postar: *"Atendimento de qualidade em ${negocio.cidade || "sua região"}! Veja nossos serviços e agende direto no WhatsApp: ${linkSite || linkRelatorio}"*`
        : `💡 *Próximo passo simples:* se quiser atualizar alguma foto, preço, horário ou promoção no site para o próximo mês, é só nos mandar aqui no WhatsApp que fazemos para você!`,
      ``,
      `Qualquer dúvida, estamos à disposição. — *Equipe Metazito*`,
    ].filter((l) => l !== "");

    const checklistCliente =
      p.data.plano === "avancado"
        ? [
            "☐ Enviar 3 fotos novas do espaço/serviços pelo WhatsApp",
            "☐ Informar se houve alteração de horário ou promoção do mês",
            "☐ Compartilhar o link do cartão digital na bio do Instagram e status do WhatsApp",
            "☐ Enviar o link de avaliação Google para clientes satisfeitos",
          ].join("\n")
        : undefined;

    const item = await salvarRelatorioAprovacao({
      negocioId: negocio.id,
      nomeCliente: negocio.nome,
      plano: p.data.plano,
      competencia,
      mensagemRascunho: linhas.join("\n"),
      checklistCliente,
      status: "AGUARDANDO_APROVACAO",
    });

    return NextResponse.json({ ok: true, relatorio: item });
  }

  if (body.acao === "aprovar_enviar") {
    const p = AprovarEnviarRelatorioSchema.safeParse(body);
    if (!p.success) return NextResponse.json({ erro: "Dados inválidos para aprovação" }, { status: 400 });

    const lista = await listarRelatoriosAprovacao();
    const atual = lista.find((x) => x.id === p.data.id);
    if (!atual) return NextResponse.json({ erro: "Relatório não encontrado" }, { status: 404 });

    let enviadoViaApi = false;
    let avisoApi: string | null = null;
    if (p.data.enviarViaApi) {
      try {
        await enviarMensagem(p.data.negocioId, p.data.mensagemFinal, { agente: "VOCE", agenteNome: u.nome }, { manual: true });
        enviadoViaApi = true;
      } catch (e) {
        avisoApi = e instanceof Error ? e.message : "WhatsApp API indisponível — use o link direto.";
      }
    }

    const atualizado = await salvarRelatorioAprovacao({
      ...atual,
      mensagemRascunho: p.data.mensagemFinal,
      status: "APROVADO_ENVIADO",
      enviadoEm: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, relatorio: atualizado, enviadoViaApi, avisoApi });
  }

  return NextResponse.json({ erro: "Ação não reconhecida" }, { status: 400 });
}

export async function PATCH(req: Request) {
  const u = await usuarioAtual();
  if (!u) return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const parsed = z
    .object({
      id: z.string().min(1),
      status: z.enum(["PENDENTE", "EMITIDO", "DISPENSADO"]).optional(),
      numeroNota: z.string().max(80).optional(),
    })
    .safeParse(body);
  if (!parsed.success) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });
  const atualizado = await atualizarRegistroFiscal(parsed.data.id, {
    status: parsed.data.status,
    numeroNota: parsed.data.numeroNota,
  });
  if (!atualizado) return NextResponse.json({ erro: "Registro não encontrado" }, { status: 404 });
  return NextResponse.json({ ok: true, registro: atualizado });
}
