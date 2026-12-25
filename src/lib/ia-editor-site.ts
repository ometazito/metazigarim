import "server-only";

import { sanitizarHtmlCliente } from "@/lib/html-seguro";
import { chamarIa } from "@/lib/ia/modelo";
import type { EstiloPersonalizado } from "@/lib/personalizacao";

export type ResultadoEdicaoIaPrevia = {
  usouIaExterna: boolean;
  tokensUsados: number;
  resumo: string;
  estiloPatch: Partial<EstiloPersonalizado>;
  variaveisPatch: Record<string, string>;
  textosPatch: Record<string, string>;
  cssExtra?: string;
};

export type ResultadoEdicaoIaModelo = {
  usouIaExterna: boolean;
  tokensUsados: number;
  resumo: string;
  htmlAtualizado: string;
};

const PALETAS_CHAVE: { regex: RegExp; nome: string; estilo: Partial<EstiloPersonalizado> }[] = [
  { regex: /dourad|ouro|luxo|premium|gold/i, nome: "Dourado Luxo", estilo: { corPrincipal: "#c8a46b", corEscura: "#12100d", corFundo: "#0e0c0a", corTexto: "#faf8f4" } },
  { regex: /laranj|metazito|energ/i, nome: "Laranja Metazito", estilo: { corPrincipal: "#f97316", corEscura: "#07080c", corFundo: "#0d0f14", corTexto: "#f8fafc" } },
  { regex: /azul|marinho|confian|corporat/i, nome: "Azul Confiança", estilo: { corPrincipal: "#2563eb", corEscura: "#0f172a", corFundo: "#f8fafc", corTexto: "#0f172a" } },
  { regex: /verd|esmerald|sa[uú]de|natur|oliva/i, nome: "Verde Esmeralda", estilo: { corPrincipal: "#0f766e", corEscura: "#0b3b36", corFundo: "#f4faf8", corTexto: "#0f2422" } },
  { regex: /ros[aée]|pink|est[eé]tic|feminin/i, nome: "Rosé Boutique", estilo: { corPrincipal: "#db2777", corEscura: "#3b0f26", corFundo: "#fff7fa", corTexto: "#2b1220" } },
  { regex: /rox|violet|neon|criativ/i, nome: "Roxo Criativo", estilo: { corPrincipal: "#7c3aed", corEscura: "#1e1033", corFundo: "#0c0817", corTexto: "#f8fafc" } },
  { regex: /vermelh|vinho|rubi|burg|pizz/i, nome: "Vermelho Impacto", estilo: { corPrincipal: "#dc2626", corEscura: "#1c0909", corFundo: "#fffaf7", corTexto: "#1c1917" } },
  { regex: /escur|dark|preto|noturn/i, nome: "Dark Moderno", estilo: { corPrincipal: "#f97316", corEscura: "#07080c", corFundo: "#0a0c12", corTexto: "#f8fafc" } },
  { regex: /clar|branc|clean|minimal|limp/i, nome: "Claro Clean", estilo: { corPrincipal: "#18181b", corEscura: "#09090b", corFundo: "#ffffff", corTexto: "#18181b" } },
];

function aplicarHeuristicaLocal(instrucao: string): {
  estilo: Partial<EstiloPersonalizado>;
  cssExtra: string;
  mudancas: string[];
} {
  const estilo: Partial<EstiloPersonalizado> = {};
  const cssPartes: string[] = [];
  const mudancas: string[] = [];

  for (const p of PALETAS_CHAVE) {
    if (p.regex.test(instrucao)) {
      Object.assign(estilo, p.estilo);
      mudancas.push(`Paleta ajustada para ${p.nome}`);
      break;
    }
  }

  if (/serif|elegant|cl[aá]ssic|editorial/i.test(instrucao)) {
    estilo.fonte = "elegante";
    mudancas.push("Tipografia editorial elegante aplicada");
  } else if (/modern|tech|clean|geom[eé]tric/i.test(instrucao)) {
    estilo.fonte = "moderna";
    mudancas.push("Tipografia moderna aplicada");
  }

  if (/arredond|pill|suave|redond/i.test(instrucao)) {
    estilo.arredondamento = "pilula";
    mudancas.push("Bordas e botões mais arredondados");
  } else if (/ret[oa]|quadrad|firme|swiss/i.test(instrucao)) {
    estilo.arredondamento = "quadrado";
    mudancas.push("Cantos retos de estilo editorial");
  }

  if (/maior|destaque|grand/i.test(instrucao) && /t[ií]tul|bot[aã]o|cta/i.test(instrucao)) {
    cssPartes.push("h1{letter-spacing:-0.03em!important} a[href*='wa.me'],.btn,.cta{padding:15px 28px!important;font-weight:800!important}");
    mudancas.push("Destaque reforçado no título e botão principal");
  }

  if (/centraliz/i.test(instrucao)) {
    cssPartes.push("section:first-of-type,header{text-align:center!important}");
    mudancas.push("Alinhamento centralizado na primeira dobra");
  }

  if (/compact|enxut|menos espa/i.test(instrucao)) {
    cssPartes.push("section{padding-top:24px!important;padding-bottom:24px!important}");
    mudancas.push("Espaçamento mais compacto");
  }

  return { estilo, cssExtra: cssPartes.join("\n"), mudancas };
}

function extrairJsonSeguro(texto: string): Record<string, unknown> | null {
  const bloco = texto.match(/\{[\s\S]*\}/);
  if (!bloco) return null;
  try {
    return JSON.parse(bloco[0]) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/**
 * Edita personalização de um site de cliente com baixíssimo consumo de tokens:
 * envia apenas um resumo compacto (~300 tokens) em vez do HTML inteiro.
 * Se não houver IA conectada, aplica ajustes visuais instantâneos (0 tokens).
 */
export async function editarPreviaComIa(input: {
  instrucao: string;
  nomeNegocio: string;
  categoria?: string | null;
  slotsTextoResumo: { id: string; tag: string; texto: string }[];
  estiloAtual?: EstiloPersonalizado;
}): Promise<ResultadoEdicaoIaPrevia> {
  const local = aplicarHeuristicaLocal(input.instrucao);
  const resumoSlots = input.slotsTextoResumo
    .slice(0, 10)
    .map((s) => `${s.id} (${s.tag}): ${s.texto.slice(0, 90)}`)
    .join("\n");

  const sistema = `Você é um designer web sênior de baixo consumo de tokens. Responda APENAS um JSON válido sem explicações extras, seguindo exatamente:
{"resumo":"frase curta em pt-BR do que mudou","estilo":{"corPrincipal":"#hex","corEscura":"#hex","corFundo":"#hex","corTexto":"#hex","fonte":"padrao|moderna|elegante|arredondada|mono","arredondamento":"padrao|suave|quadrado|pilula"},"textos":{"slotId":"novo texto curto"},"cssExtra":"CSS mínimo opcional sem <style> e sem script"}
Omita chaves que não precisam mudar. Nunca invente slotId inexistente. Mantenha textos diretos e em português.`;

  const promptUsuario = `Empresa: ${input.nomeNegocio} (${input.categoria || "Negócio local"})
Estilo atual: ${JSON.stringify(input.estiloAtual ?? {})}
Textos editáveis:
${resumoSlots || "(nenhum)"}
Pedido do operador: ${input.instrucao}`;

  try {
    const resp = await chamarIa({
      sistema,
      mensagens: [{ papel: "usuario", texto: promptUsuario }],
      maxTokens: 420,
      timeoutMs: 25_000,
    });
    const tokens = (resp.tokensEntrada || 0) + (resp.tokensSaida || 0);
    const json = extrairJsonSeguro(resp.texto);
    if (json) {
      const est = (json.estilo && typeof json.estilo === "object" ? json.estilo : {}) as Partial<EstiloPersonalizado>;
      const textos = (json.textos && typeof json.textos === "object" ? json.textos : {}) as Record<string, string>;
      const css = typeof json.cssExtra === "string" ? json.cssExtra.replace(/<\/?style[^>]*>/gi, "").slice(0, 900) : "";
      const textosLimpos: Record<string, string> = {};
      const idsValidos = new Set(input.slotsTextoResumo.map((s) => s.id));
      for (const [k, v] of Object.entries(textos)) {
        if (idsValidos.has(k) && typeof v === "string" && v.trim()) textosLimpos[k] = v.trim().slice(0, 260);
      }
      return {
        usouIaExterna: true,
        tokensUsados: tokens,
        resumo: typeof json.resumo === "string" && json.resumo.trim() ? json.resumo.trim() : "Alterações visuais e de texto aplicadas pela IA.",
        estiloPatch: { ...local.estilo, ...est },
        variaveisPatch: {},
        textosPatch: textosLimpos,
        cssExtra: [local.cssExtra, css].filter(Boolean).join("\n") || undefined,
      };
    }
  } catch {
    // Fallback instantâneo 0 tokens quando não há IA conectada ou limite atingido
  }

  // Também detecta pedido explícito de troca de título principal via fallback local
  const textosPatch: Record<string, string> = {};
  const matchTitulo = input.instrucao.match(/(?:t[ií]tulo|headline|frase principal)\s*(?:para|:)\s*["“]?([^"”\n.]{6,110})["”]?/i);
  const slotH1 = input.slotsTextoResumo.find((s) => s.tag.toLowerCase() === "h1");
  if (matchTitulo && slotH1) {
    textosPatch[slotH1.id] = matchTitulo[1].trim();
    local.mudancas.push(`Título principal atualizado para "${matchTitulo[1].trim()}"`);
  }

  return {
    usouIaExterna: false,
    tokensUsados: 0,
    resumo: local.mudancas.length
      ? `${local.mudancas.join(" · ")} (ajuste instantâneo — 0 tokens gastos).`
      : "Ajuste pronto! Para reescritas criativas complexas, conecte uma chave de IA em Conexões → IA (modo econômico ativo).",
    estiloPatch: local.estilo,
    variaveisPatch: {},
    textosPatch,
    cssExtra: local.cssExtra || undefined,
  };
}

/**
 * Edita um Modelo HTML em Prévias e Modelos usando patch cirúrgico de CSS + substituições pontuais
 * (gasta pouquíssimos tokens e preserva 100% das variáveis {{nome}}, {{foto}}, {{whatsapp_link}}).
 */
export async function editarModeloComIa(input: {
  instrucao: string;
  nomeModelo: string;
  htmlAtual: string;
}): Promise<ResultadoEdicaoIaModelo> {
  const local = aplicarHeuristicaLocal(input.instrucao);
  const h1Match = input.htmlAtual.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1Atual = h1Match ? h1Match[1].replace(/<[^>]+>/g, "").trim().slice(0, 140) : "";

  let cssInjetar = "";
  let novoH1: string | null = null;
  let resumo = "";
  let usouIa = false;
  let tokens = 0;

  try {
    const sistema = `Você edita modelos HTML5 de sites gastando o MÍNIMO de tokens.
Retorne APENAS JSON válido:
{"resumo":"resumo curto em pt-BR","cssOverride":"regras CSS limpas para cores, fundo, tipografia, bordas e espaçamento","novoH1":"opcional, apenas se o usuário pedir para mudar o título principal"}
NUNCA retorne HTML inteiro. Nunca inclua <script> ou <style>.`;

    const resp = await chamarIa({
      sistema,
      mensagens: [
        {
          papel: "usuario",
          texto: `Modelo: ${input.nomeModelo}\nTítulo H1 atual: ${h1Atual || "(dinâmico)"}\nPedido: ${input.instrucao}`,
        },
      ],
      maxTokens: 380,
      timeoutMs: 25_000,
    });
    tokens = (resp.tokensEntrada || 0) + (resp.tokensSaida || 0);
    const json = extrairJsonSeguro(resp.texto);
    if (json) {
      usouIa = true;
      resumo = typeof json.resumo === "string" ? json.resumo.trim() : "Layout atualizado pela IA.";
      if (typeof json.cssOverride === "string") cssInjetar = json.cssOverride.replace(/<\/?style[^>]*>/gi, "").slice(0, 1400);
      if (typeof json.novoH1 === "string" && json.novoH1.trim()) novoH1 = json.novoH1.trim().slice(0, 140);
    }
  } catch {
    /* fallback local 0 tokens */
  }

  if (!usouIa) {
    const regras: string[] = [];
    if (local.estilo.corFundo) regras.push(`body{background:${local.estilo.corFundo}!important;color:${local.estilo.corTexto || "#f8fafc"}!important}`);
    if (local.estilo.corPrincipal) {
      regras.push(`a[href*='whatsapp'],.btn,.cta,.hero-btn,.cart,.pass{background:${local.estilo.corPrincipal}!important;border-color:${local.estilo.corPrincipal}!important}`);
    }
    if (local.estilo.fonte === "elegante") regras.push(`h1,h2,h3{font-family:'Playfair Display',Georgia,serif!important}`);
    if (local.estilo.fonte === "moderna") regras.push(`h1,h2,h3{font-family:'Space Grotesk',Inter,sans-serif!important}`);
    if (local.estilo.arredondamento === "pilula" || local.estilo.arredondamento === "suave") regras.push(`.card,.tile,.c,.p,.m,.btn,.cta{border-radius:24px!important}`);
    if (local.estilo.arredondamento === "quadrado") regras.push(`.card,.tile,.c,.p,.m,.btn,.cta{border-radius:4px!important}`);
    if (local.cssExtra) regras.push(local.cssExtra);
    cssInjetar = regras.join("\n");
    const matchTitulo = input.instrucao.match(/(?:t[ií]tulo|headline)\s*(?:para|:)\s*["“]?([^"”\n.]{6,110})["”]?/i);
    if (matchTitulo) novoH1 = matchTitulo[1].trim();
    resumo = local.mudancas.length
      ? `${local.mudancas.join(" · ")} (ajuste instantâneo — 0 tokens).`
      : "Ajuste aplicado ao modelo (0 tokens). Para reescritas criativas completas, conecte uma IA em Conexões → IA.";
  }

  let html = input.htmlAtual;
  if (novoH1 && h1Match) {
    html = html.replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/i, `$1${novoH1.replace(/</g, "&lt;")}$2`);
  }
  if (cssInjetar.trim()) {
    const tag = `<style data-ia-patch="1">\n${cssInjetar.trim()}\n</style>`;
    if (/<style data-ia-patch="1">[\s\S]*?<\/style>/i.test(html)) {
      html = html.replace(/<style data-ia-patch="1">[\s\S]*?<\/style>/i, tag);
    } else if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, `${tag}\n</head>`);
    } else {
      html = `${tag}\n${html}`;
    }
  }

  return {
    usouIaExterna: usouIa,
    tokensUsados: tokens,
    resumo,
    htmlAtualizado: sanitizarHtmlCliente(html),
  };
}
