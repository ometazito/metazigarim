import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

import type { ConfigApresentacao, PlanoApresentacao } from "@/lib/apresentacao";
import type { DadosCnpj } from "@/lib/estudio";
import { calcularInteligencia } from "@/lib/inteligencia";

export type PorteEstabelecimento = "micro" | "pequeno" | "medio" | "alto_padrao";

export type InfoPorte = {
  id: PorteEstabelecimento;
  rotulo: string;
  descricao: string;
  multiplicador: number;
  faturamentoFaixa: string;
  faturamentoMedio: number;
};

export const PORTES_ESTABELECIMENTO: InfoPorte[] = [
  {
    id: "micro",
    rotulo: "Micro / Autônomo",
    descricao: "Profissional solo, MEI ou negócio iniciante com orçamento enxuto",
    multiplicador: 0.75,
    faturamentoFaixa: "R$ 3 mil – R$ 10 mil/mês",
    faturamentoMedio: 6500,
  },
  {
    id: "pequeno",
    rotulo: "Pequeno Porte",
    descricao: "Comércio local ou prestador consolidado no bairro",
    multiplicador: 1.0,
    faturamentoFaixa: "R$ 10 mil – R$ 35 mil/mês",
    faturamentoMedio: 22000,
  },
  {
    id: "medio",
    rotulo: "Médio Porte",
    descricao: "Empresa estruturada com equipe, alto fluxo e boa margem",
    multiplicador: 1.35,
    faturamentoFaixa: "R$ 35 mil – R$ 100 mil/mês",
    faturamentoMedio: 65000,
  },
  {
    id: "alto_padrao",
    rotulo: "Alto Padrão / Clínica",
    descricao: "Clínica, consultório premium, hotelaria ou ticket médio alto",
    multiplicador: 1.75,
    faturamentoFaixa: "Acima de R$ 100 mil/mês",
    faturamentoMedio: 140000,
  },
];

export type MelhoriaRoiItem = {
  id: string;
  titulo: string;
  servico: string;
  impacto: "MUITO ALTO" | "ALTO" | "MÉDIO";
  retornoEstimado: string;
  prazo: string;
  motivo: string;
  prioridade: number;
};

export type AnaliseRealidade = {
  porteSugerido: PorteEstabelecimento;
  infoPorte: InfoPorte;
  motivoPorte: string;
  score: number;
  tipoSite: string;
  faturamentoEstimadoMes: number;
  capacidadeMensalMin: number;
  capacidadeMensalMax: number;
  planoRecomendado: PlanoApresentacao["id"];
  motivoPlano: string;
  melhoriasRoi: MelhoriaRoiItem[];
};

export type PropostaPersonalizada = {
  negocioId: string;
  porte: PorteEstabelecimento;
  descontoPercent: number;
  taxaSetup: number;
  planoRecomendado: PlanoApresentacao["id"];
  observacoes: string;
  planosAjustados: PlanoApresentacao[];
  atualizadoEm: string;
};

export type AssinaturaDigital = {
  nomeAssinante: string;
  documentoAssinante: string;
  cargoAssinante?: string;
  assinaturaDataUrl: string;
  assinadoEm: string;
  ip: string;
  userAgent: string;
  hashSha256: string;
};

export type StatusContrato = "RASCUNHO" | "ENVIADO" | "ASSINADO" | "CANCELADO";

export type ContratoDigital = {
  id: string;
  token: string;
  negocioId: string;
  nomeCliente: string;
  cnpjCliente: string;
  enderecoCliente: string;
  cidadeCliente: string;
  telefoneCliente: string;
  emailCliente: string;
  nomeEmpresaContratada: string;
  emailContratada: string;
  whatsappContratada: string;
  planoId: PlanoApresentacao["id"];
  planoNome: string;
  valorContrato: number; // em reais inteiros ou decimais
  periodicidade: string;
  descontoPercent: number;
  taxaSetup: number;
  diaVencimento: number;
  prazoMeses: number;
  entregaveis: string[];
  clausulaIndicacao: string;
  clausulasExtras: string;
  status: StatusContrato;
  criadoEm: string;
  atualizadoEm: string;
  assinatura?: AssinaturaDigital;
};

const DIR_MELHORIAS = path.join(process.cwd(), "dados", "melhorias");
const DIR_PROPOSTAS = path.join(DIR_MELHORIAS, "propostas");
const ARQ_CONTRATOS = path.join(DIR_MELHORIAS, "contratos.json");
const ID_SEGURO = /^[a-zA-Z0-9_-]{4,80}$/;

export function parseValorReais(texto: string): number {
  const limpo = String(texto ?? "")
    .replace(/[^\d.,]/g, "")
    .replace(/\.(?=\d{3}(?:\D|$))/g, "")
    .replace(",", ".");
  const n = Number.parseFloat(limpo);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function formatarReais(valor: number): string {
  const arred = Math.round(valor);
  return `R$ ${arred.toLocaleString("pt-BR")}`;
}

export function infoPorte(porte: PorteEstabelecimento): InfoPorte {
  return PORTES_ESTABELECIMENTO.find((p) => p.id === porte) ?? PORTES_ESTABELECIMENTO[1];
}

export function analisarRealidadeEstabelecimento(input: {
  nome: string;
  categoria?: string | null;
  cidade?: string | null;
  site?: string | null;
  instagram?: string | null;
  nota?: number | null;
  avaliacoes?: number | null;
  whatsapp?: string | null;
  telefone?: string | null;
  foto?: string | null;
  endereco?: string | null;
  temHorarios?: boolean;
  cnpjDados?: DadosCnpj | null;
}): AnaliseRealidade {
  const intel = calcularInteligencia({
    site: input.site,
    instagram: input.instagram,
    nota: input.nota,
    avaliacoes: input.avaliacoes ?? 0,
    whatsapp: input.whatsapp,
    telefone: input.telefone,
    foto: input.foto,
    endereco: input.endereco,
  });

  const cat = `${input.categoria ?? ""} ${input.nome ?? ""}`.toLowerCase();
  const avaliacoes = input.avaliacoes ?? 0;
  const nota = input.nota ?? 0;
  const capital = input.cnpjDados?.capitalSocial ?? 0;
  const porteCnpj = (input.cnpjDados?.porte ?? "").toUpperCase();

  const ehAltoTicket =
    /odonto|dentist|cl[ií]nic|m[eé]dic|est[eé]tic|harmoniz|advog|arquitet|engenh|imobili|hotel|pousad|cirurg|ortoped|psic|fisioterap|concession|energia solar|contabil/.test(
      cat,
    );
  const ehMedioTicket =
    /restaur|hamburg|pizzar|academ|pilates|oficin|auto|pet|veterin|sal[aã]o|barbear|mercado|padar|farm[aá]c|loja|m[oó]veis|escola|curso/.test(
      cat,
    );
  const ehMicroTicket = /aut[oô]nom|chaveir|costur|manicur|docer|marmit|frete|carret|lava.?r[aá]pid|borrach/.test(cat);

  let porteSugerido: PorteEstabelecimento = "pequeno";
  let motivoPorte = "Perfil comercial local padrão — precificação equilibrada para fechamento rápido.";

  if (capital >= 200000 || porteCnpj.includes("DEMAIS") || (ehAltoTicket && avaliacoes >= 60)) {
    porteSugerido = "alto_padrao";
    motivoPorte = capital >= 200000
      ? `Capital social registrado (${formatarReais(capital)}) e posicionamento de alto ticket comportam plano completo com IA.`
      : `Nicho de alto ticket com ${avaliacoes} avaliações no Google indica forte faturamento e alto retorno por cliente fechado.`;
  } else if (capital >= 50000 || porteCnpj.includes("EPP") || ehAltoTicket || avaliacoes >= 120) {
    porteSugerido = "medio";
    motivoPorte = ehAltoTicket
      ? "Segmento de serviço especializado com boa margem — 1 ou 2 clientes novos já pagam o ano inteiro do projeto."
      : `Volume expressivo no Google Maps (${avaliacoes} avaliações) demonstra fluxo consolidado e capacidade de investir em crescimento.`;
  } else if (porteCnpj.includes("MEI") || ehMicroTicket || (avaliacoes > 0 && avaliacoes < 15 && !ehMedioTicket)) {
    porteSugerido = "micro";
    motivoPorte = "Operação enxuta ou em fase inicial — ajuste acessível facilita a entrada e fidelização com acompanhamento mensal.";
  }

  const info = infoPorte(porteSugerido);
  const fatorAvaliacoes = avaliacoes >= 200 ? 1.35 : avaliacoes >= 80 ? 1.15 : avaliacoes >= 20 ? 1.0 : 0.85;
  const faturamentoEstimadoMes = Math.round((info.faturamentoMedio * fatorAvaliacoes) / 500) * 500;
  const capacidadeMensalMin = Math.max(90, Math.round((130 * info.multiplicador) / 10) * 10);
  const capacidadeMensalMax = Math.max(200, Math.round((260 * info.multiplicador) / 10) * 10);

  // Diagnóstico Preditivo de ROI
  const melhoriasRoi: MelhoriaRoiItem[] = [];

  if (intel.tipoSite !== "próprio") {
    melhoriasRoi.push({
      id: "site-express",
      titulo: "Site Express Próprio + Botão WhatsApp",
      servico: "Site Express com IA",
      impacto: "MUITO ALTO",
      retornoEstimado: "+35% a +70% em contatos diretos via busca local",
      prazo: "Entrega em até 48h",
      motivo:
        intel.tipoSite === "nenhum"
          ? "Hoje a empresa perde clientes no Google por não ter site próprio — o concorrente com site fica com o clique."
          : `Usa apenas ${intel.tipoSite}; um site próprio rápido no celular aumenta autoridade e conversão imediata.`,
      prioridade: 1,
    });
  }

  if (avaliacoes < 100 || nota < 4.6) {
    melhoriasRoi.push({
      id: "google-maps-roi",
      titulo: "Otimização Google Meu Negócio + Captação de Avaliações 5★",
      servico: "Google Meu Negócio + Bloco Avaliar",
      impacto: "MUITO ALTO",
      retornoEstimado: "+40% em ligações e cliques em “Como chegar”",
      prazo: "Primeiros resultados em 7–15 dias",
      motivo:
        avaliacoes < 40
          ? `Com ${avaliacoes} avaliações, subir para 50–100+ coloca a empresa no Top 3 do mapa da região.`
          : "Ativar o link direto de avaliação 5 estrelas protege a nota e aumenta a recomendação no Google e no ChatGPT.",
      prioridade: 2,
    });
  }

  if (!input.instagram) {
    melhoriasRoi.push({
      id: "cartao-redes",
      titulo: "Cartão de Visita Digital + Vitrine de Redes Sociais",
      servico: "Cartão Digital + Integração Social",
      impacto: "ALTO",
      retornoEstimado: "+25% em confiança e retorno de indicações",
      prazo: "Incluso na publicação inicial",
      motivo: "Centraliza WhatsApp, Instagram, YouTube, TikTok e Google Maps em um único link profissional na bio e no atendimento.",
      prioridade: 3,
    });
  }

  if (!input.temHorarios) {
    melhoriasRoi.push({
      id: "horarios-ficha",
      titulo: "Padronização de Horários (Seg–Dom) e Fotos Reais",
      servico: "Curadoria de Ficha & Galeria Real",
      impacto: "ALTO",
      retornoEstimado: "+20% de conversão em pesquisas fora do horário comercial",
      prazo: "Em 24h após alinhamento",
      motivo: "Clientes pesquisam horários antes de sair de casa; fotos reais do estabelecimento eliminam desconfiança.",
      prioridade: 4,
    });
  }

  melhoriasRoi.push({
    id: "automacao-ia-relatorio",
    titulo: "Automação de Atendimento com IA + Relatório Mensal de Cliques",
    servico: "Mentoria IA + Acompanhamento Mensal",
    impacto: porteSugerido === "alto_padrao" || porteSugerido === "medio" ? "MUITO ALTO" : "MÉDIO",
    retornoEstimado: "Economia de 8h–15h/semana e prova real de ROI todo mês",
    prazo: "Contínuo (relatório mensal)",
    motivo: "Garante respostas rápidas no WhatsApp, triagem inteligente e transparência total sobre quantos clientes chegaram pelo site.",
    prioridade: 5,
  });

  let planoRecomendado: PlanoApresentacao["id"] = "intermediario";
  let motivoPlano = "Melhor custo-benefício para consolidar o Google Maps e manter atualizações mensais constantes.";

  if (porteSugerido === "micro") {
    planoRecomendado = "basico";
    motivoPlano = "Entrada acessível para tirar a empresa do invisível sem pesar no caixa mensal.";
  } else if (porteSugerido === "alto_padrao" || (porteSugerido === "medio" && intel.score >= 65)) {
    planoRecomendado = "avancado";
    motivoPlano = "Alto potencial de retorno imediato combinando presença digital, Google Maps e automação com IA.";
  }

  return {
    porteSugerido,
    infoPorte: info,
    motivoPorte,
    score: intel.score,
    tipoSite: intel.tipoSite,
    faturamentoEstimadoMes,
    capacidadeMensalMin,
    capacidadeMensalMax,
    planoRecomendado,
    motivoPlano,
    melhoriasRoi: melhoriasRoi.slice(0, 4),
  };
}

export function calcularPlanosPersonalizados(
  baseConfig: ConfigApresentacao,
  porte: PorteEstabelecimento,
  descontoPercent: number,
  planoRecomendado?: PlanoApresentacao["id"],
): PlanoApresentacao[] {
  const mult = infoPorte(porte).multiplicador;
  const desc = Math.max(0, Math.min(40, Math.round(descontoPercent || 0)));
  const fator = mult * (1 - desc / 100);

  return baseConfig.planos.map((p) => {
    const baseNum = parseValorReais(p.preco) || (p.id === "basico" ? 130 : p.id === "intermediario" ? 180 : p.id === "avancado" ? 210 : 800);
    const passo = p.id === "vitalicio" ? 50 : 10;
    const calculado = Math.max(p.id === "vitalicio" ? 450 : 80, Math.round((baseNum * fator) / passo) * passo);
    return {
      ...p,
      preco: formatarReais(calculado),
      destaque: planoRecomendado ? p.id === planoRecomendado : p.destaque,
    };
  });
}

export async function lerPropostaPersonalizada(negocioId: string): Promise<PropostaPersonalizada | null> {
  if (!ID_SEGURO.test(negocioId)) return null;
  try {
    const raw = await readFile(path.join(DIR_PROPOSTAS, `${negocioId}.json`), "utf8");
    return JSON.parse(raw) as PropostaPersonalizada;
  } catch {
    return null;
  }
}

export async function listarPropostasPersonalizadas(): Promise<PropostaPersonalizada[]> {
  try {
    const arquivos = await readdir(DIR_PROPOSTAS);
    const itens = await Promise.all(
      arquivos
        .filter((f) => f.endsWith(".json"))
        .map(async (f) => {
          try {
            return JSON.parse(await readFile(path.join(DIR_PROPOSTAS, f), "utf8")) as PropostaPersonalizada;
          } catch {
            return null;
          }
        }),
    );
    return itens.filter((x): x is PropostaPersonalizada => !!x);
  } catch {
    return [];
  }
}

export async function salvarPropostaPersonalizada(proposta: PropostaPersonalizada): Promise<PropostaPersonalizada> {
  if (!ID_SEGURO.test(proposta.negocioId)) throw new Error("ID de negócio inválido");
  await mkdir(DIR_PROPOSTAS, { recursive: true });
  const final: PropostaPersonalizada = {
    ...proposta,
    descontoPercent: Math.max(0, Math.min(40, Math.round(proposta.descontoPercent || 0))),
    taxaSetup: Math.max(0, Math.round(proposta.taxaSetup || 0)),
    atualizadoEm: new Date().toISOString(),
  };
  await writeFile(path.join(DIR_PROPOSTAS, `${proposta.negocioId}.json`), JSON.stringify(final, null, 2), "utf8");
  return final;
}

export async function removerPropostaPersonalizada(negocioId: string): Promise<void> {
  if (!ID_SEGURO.test(negocioId)) return;
  try {
    await unlink(path.join(DIR_PROPOSTAS, `${negocioId}.json`));
  } catch {
    /* ok */
  }
}

// ---------------------------------------------------------------- Contratos Digitais

async function lerTodosContratos(): Promise<ContratoDigital[]> {
  try {
    const raw = await readFile(ARQ_CONTRATOS, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContratoDigital[]) : [];
  } catch {
    return [];
  }
}

async function gravarTodosContratos(lista: ContratoDigital[]): Promise<void> {
  await mkdir(DIR_MELHORIAS, { recursive: true });
  await writeFile(ARQ_CONTRATOS, JSON.stringify(lista, null, 2), "utf8");
}

export async function listarContratos(negocioId?: string): Promise<ContratoDigital[]> {
  const todos = await lerTodosContratos();
  const filtrados = negocioId ? todos.filter((c) => c.negocioId === negocioId) : todos;
  return filtrados.sort((a, b) => (b.criadoEm > a.criadoEm ? 1 : -1));
}

export async function buscarContratoPorToken(token: string): Promise<ContratoDigital | null> {
  if (!/^[a-zA-Z0-9_-]{12,64}$/.test(token)) return null;
  const todos = await lerTodosContratos();
  return todos.find((c) => c.token === token) ?? null;
}

export async function criarContratoDigital(
  entrada: Omit<ContratoDigital, "id" | "token" | "status" | "criadoEm" | "atualizadoEm" | "assinatura">,
): Promise<ContratoDigital> {
  const todos = await lerTodosContratos();
  const agora = new Date().toISOString();
  const novo: ContratoDigital = {
    ...entrada,
    id: `ctr_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`,
    token: randomBytes(16).toString("base64url"),
    status: "ENVIADO",
    criadoEm: agora,
    atualizadoEm: agora,
  };
  todos.unshift(novo);
  await gravarTodosContratos(todos);
  return novo;
}

export async function atualizarStatusContrato(id: string, status: StatusContrato): Promise<ContratoDigital | null> {
  const todos = await lerTodosContratos();
  const idx = todos.findIndex((c) => c.id === id);
  if (idx < 0) return null;
  todos[idx] = { ...todos[idx], status, atualizadoEm: new Date().toISOString() };
  await gravarTodosContratos(todos);
  return todos[idx];
}

export async function assinarContratoDigital(
  token: string,
  dados: {
    nomeAssinante: string;
    documentoAssinante: string;
    cargoAssinante?: string;
    assinaturaDataUrl: string;
    ip: string;
    userAgent: string;
  },
): Promise<ContratoDigital | null> {
  const todos = await lerTodosContratos();
  const idx = todos.findIndex((c) => c.token === token);
  if (idx < 0) return null;
  const c = todos[idx];
  if (c.status === "ASSINADO" && c.assinatura) return c;
  if (c.status === "CANCELADO") throw new Error("Este contrato foi cancelado e não pode mais ser assinado.");

  const assinadoEm = new Date().toISOString();
  const payloadHash = JSON.stringify({
    id: c.id,
    token: c.token,
    negocioId: c.negocioId,
    nomeCliente: c.nomeCliente,
    planoNome: c.planoNome,
    valorContrato: c.valorContrato,
    periodicidade: c.periodicidade,
    entregaveis: c.entregaveis,
    nomeAssinante: dados.nomeAssinante.trim(),
    documentoAssinante: dados.documentoAssinante.trim(),
    assinadoEm,
    ip: dados.ip,
    assinaturaHash: createHash("sha256").update(dados.assinaturaDataUrl).digest("hex"),
  });

  const hashSha256 = createHash("sha256").update(payloadHash).digest("hex");

  const atualizado: ContratoDigital = {
    ...c,
    status: "ASSINADO",
    atualizadoEm: assinadoEm,
    assinatura: {
      nomeAssinante: dados.nomeAssinante.trim(),
      documentoAssinante: dados.documentoAssinante.trim(),
      cargoAssinante: dados.cargoAssinante?.trim() || undefined,
      assinaturaDataUrl: dados.assinaturaDataUrl,
      assinadoEm,
      ip: dados.ip,
      userAgent: dados.userAgent.slice(0, 220),
      hashSha256,
    },
  };

  todos[idx] = atualizado;
  await gravarTodosContratos(todos);
  return atualizado;
}
