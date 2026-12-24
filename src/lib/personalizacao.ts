/**
 * Personalização profunda por prévia (sem alterar o modelo base nem o banco).
 * Fica salva dentro de Previa.valores na chave "__site".
 *
 * Sem "server-only": o editor visual no navegador e a renderização no servidor
 * usam exatamente as mesmas funções para garantir 100% de fidelidade.
 */

export type EstiloPersonalizado = {
  corPrincipal?: string;
  corEscura?: string;
  corFundo?: string;
  corTexto?: string;
  fonte?: "padrao" | "moderna" | "elegante" | "arredondada" | "mono";
  arredondamento?: "padrao" | "suave" | "quadrado" | "pilula";
  escalaTexto?: "normal" | "grande" | "compacto";
};

export type RedesSociaisSite = {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  youtube?: string;
  linkedin?: string;
  linkAvaliarGoogle?: string;
  mostrarAvaliacaoGoogle?: boolean;
};

export type PersonalizacaoSite = {
  variaveis?: Record<string, string>;
  estilo?: EstiloPersonalizado;
  /** Substituições de imagem por índice da tag <img> no HTML renderizado (ex.: { "0": "/p/midia/..." }). */
  imagens?: Record<string, string>;
  /** Substituições de texto por índice do bloco de texto editável (ex.: { "0": "Novo título" }). */
  textos?: Record<string, string>;
  redes?: RedesSociaisSite;
  cssExtra?: string;
};

export type SlotImagem = {
  indice: number;
  srcAtual: string;
  alt: string;
  rotulo: string;
};

export type SlotTexto = {
  indice: number;
  tag: string;
  rotulo: string;
  textoOriginal: string;
};

const CHAVE_SITE = "__site";

export function lerPersonalizacao(valores: Record<string, unknown> | null | undefined): PersonalizacaoSite {
  if (!valores || typeof valores !== "object") return {};
  const raw = valores[CHAVE_SITE];
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw) as PersonalizacaoSite;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  if (typeof raw === "object") return raw as PersonalizacaoSite;
  return {};
}

export function gravarPersonalizacao(
  valoresAtuais: Record<string, unknown>,
  personalizacao: PersonalizacaoSite,
): Record<string, unknown> {
  const proximo: Record<string, unknown> = { ...valoresAtuais };
  // Limpa chaves vazias para manter JSON enxuto
  const limpo: PersonalizacaoSite = {};
  if (personalizacao.variaveis && Object.keys(personalizacao.variaveis).length) {
    limpo.variaveis = Object.fromEntries(
      Object.entries(personalizacao.variaveis).filter(([, v]) => typeof v === "string" && v.trim() !== ""),
    );
  }
  if (personalizacao.estilo && Object.keys(personalizacao.estilo).length) {
    limpo.estilo = personalizacao.estilo;
  }
  if (personalizacao.imagens && Object.keys(personalizacao.imagens).length) {
    limpo.imagens = Object.fromEntries(
      Object.entries(personalizacao.imagens).filter(([, v]) => typeof v === "string" && v.trim() !== ""),
    );
  }
  if (personalizacao.textos && Object.keys(personalizacao.textos).length) {
    limpo.textos = Object.fromEntries(
      Object.entries(personalizacao.textos).filter(([, v]) => typeof v === "string"),
    );
  }
  if (personalizacao.redes && Object.keys(personalizacao.redes).length) {
    limpo.redes = personalizacao.redes;
  }
  if (personalizacao.cssExtra && personalizacao.cssExtra.trim()) {
    limpo.cssExtra = personalizacao.cssExtra;
  }
  if (Object.keys(limpo).length) {
    proximo[CHAVE_SITE] = limpo;
  } else {
    delete proximo[CHAVE_SITE];
  }
  return proximo;
}

const RE_IMG = /<img\b[^>]*>/gi;
const RE_TEXTO = /<(h1|h2|h3|p|blockquote|summary|figcaption)\b([^>]*)>([\s\S]*?)<\/\1>/gi;

const ROTULO_TAG: Record<string, string> = {
  h1: "Título principal",
  h2: "Título de seção",
  h3: "Subtítulo / card",
  p: "Parágrafo",
  blockquote: "Depoimento",
  summary: "Pergunta (FAQ)",
  figcaption: "Autor / legenda",
};

const escaparAttr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const escaparTexto = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function decodificarEntidades(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function extrairAttr(tag: string, nome: string): string {
  const re = new RegExp(`\\b${nome}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i");
  const m = tag.match(re);
  return decodificarEntidades(m?.[1] ?? m?.[2] ?? m?.[3] ?? "");
}

function ehTextoPuroEditavel(innerHtml: string): boolean {
  // Permite elementos que só têm texto (ou tags simples como <br> / <svg> no summary),
  // mas evita mexer em parágrafos complexos com links/strongs estruturais quando há tags aninhadas demais.
  const semSvg = innerHtml.replace(/<svg[\s\S]*?<\/svg>/gi, "");
  const semTagsSimples = semSvg.replace(/<\/?(?:br|i|b|strong|em|span)\b[^>]*>/gi, "");
  if (/<[a-z]/i.test(semTagsSimples)) return false;
  const texto = decodificarEntidades(semSvg.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
  return texto.length >= 2 && texto.length <= 420;
}

function extrairTextoVisivel(innerHtml: string): string {
  const semSvg = innerHtml.replace(/<svg[\s\S]*?<\/svg>/gi, "");
  return decodificarEntidades(semSvg.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

/** Lista todas as imagens do HTML renderizado (para o editor visual). */
export function extrairSlotsImagem(html: string): SlotImagem[] {
  const slots: SlotImagem[] = [];
  let idx = 0;
  for (const m of html.matchAll(RE_IMG)) {
    const tag = m[0];
    const src = extrairAttr(tag, "src");
    const alt = extrairAttr(tag, "alt");
    const rotulo =
      idx === 0
        ? "Foto principal (capa)"
        : alt && alt.length > 2
          ? alt.slice(0, 42)
          : `Imagem ${idx + 1}`;
    slots.push({ indice: idx, srcAtual: src, alt, rotulo });
    idx++;
  }
  return slots;
}

/** Lista todos os blocos de texto simples editáveis do HTML renderizado. */
export function extrairSlotsTexto(html: string): SlotTexto[] {
  const slots: SlotTexto[] = [];
  let idx = 0;
  for (const m of html.matchAll(RE_TEXTO)) {
    const tag = m[1].toLowerCase();
    const inner = m[3];
    if (!ehTextoPuroEditavel(inner)) continue;
    const texto = extrairTextoVisivel(inner);
    if (!texto) continue;
    slots.push({
      indice: idx,
      tag,
      rotulo: ROTULO_TAG[tag] ?? tag.toUpperCase(),
      textoOriginal: texto,
    });
    idx++;
  }
  return slots;
}

function corSegura(v?: string): string | null {
  if (!v) return null;
  const limpo = v.trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(limpo) ? limpo : null;
}

function misturarSuave(hex: string): string {
  // Gera uma versão bem clarinha da cor principal para --suave
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const mix = (c: number) => Math.round(c * 0.1 + 255 * 0.9);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

function montarCssResponsivo(escala?: EstiloPersonalizado["escalaTexto"]): string {
  const h1Mobile =
    escala === "grande"
      ? "clamp(30px, 8.8vw, 50px)"
      : escala === "compacto"
        ? "clamp(24px, 6.8vw, 38px)"
        : "clamp(28px, 7.8vw, 44px)";
  const h2Mobile =
    escala === "grande"
      ? "clamp(24px, 6.8vw, 38px)"
      : escala === "compacto"
        ? "clamp(20px, 5.4vw, 30px)"
        : "clamp(22px, 6.2vw, 34px)";
  return `<style id="garimpo-responsivo">
.pv h1, .pv h2, .pv h3, h1, h2, h3 { overflow-wrap: break-word; word-break: break-word; max-width: 100%; }
@media (max-width: 767px) {
  .pv h1, .pv-topo h1, .cl-hero h1, .ed-hero h1, .bt-hero h1, h1 {
    font-size: ${h1Mobile} !important;
    line-height: 1.08 !important;
    letter-spacing: -0.025em !important;
    max-width: 100% !important;
  }
  .pv h2, .cl-h2, .cl-final h2, .ed-h2, .bt-h2, h2 {
    font-size: ${h2Mobile} !important;
    line-height: 1.12 !important;
    max-width: 100% !important;
  }
  .pv h3, h3 {
    font-size: clamp(18px, 5vw, 24px) !important;
    line-height: 1.2 !important;
  }
  .pv-funcao, .cl-funcao, .ed-funcao, .bt-funcao {
    white-space: normal !important;
    overflow-wrap: break-word !important;
  }
  .pv p, .pv blockquote, .pv summary, .pv a, .pv figcaption {
    overflow-wrap: break-word !important;
    max-width: 100%;
  }
  .cl-hero, .ed-hero, .bt-hero { overflow-x: clip; }
}
</style>`;
}

function ajustarLetrasH1(html: string): string {
  // Recalcula --letras dinamicamente nos títulos <h1> para que nomes longos ou textos editados nunca estourem a tela
  return html.replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi, (match, attrs: string, inner: string) => {
    const texto = extrairTextoVisivel(inner);
    if (!texto) return match;
    const palavras = texto.split(/\s+/).filter(Boolean);
    const maiorPalavra = Math.max(...palavras.map((w) => w.length), 6);
    const letras = Math.min(22, Math.max(maiorPalavra + 1, Math.ceil(texto.length * 0.42)));
    if (/--letras\s*:\s*\d+/i.test(attrs)) {
      return `<h1${attrs.replace(/--letras\s*:\s*\d+/i, `--letras:${letras}`)}>${inner}</h1>`;
    }
    return match;
  });
}

function montarCssPersonalizado(estilo?: EstiloPersonalizado, cssExtra?: string): string {
  const regras: string[] = [];
  const vars: string[] = [];

  const cor = corSegura(estilo?.corPrincipal);
  const escura = corSegura(estilo?.corEscura);
  const fundo = corSegura(estilo?.corFundo);
  const texto = corSegura(estilo?.corTexto);

  if (cor) {
    vars.push(`--cor: ${cor} !important;`, `--acao: ${cor} !important;`, `--destaque: ${cor} !important;`, `--suave: ${misturarSuave(cor)} !important;`);
  }
  if (escura) {
    vars.push(`--escura: ${escura} !important;`);
  }
  if (fundo) {
    vars.push(`--papel: ${fundo} !important;`);
    regras.push(`body, .pv, .cl, .ed, .bt { background-color: ${fundo} !important; }`);
  }
  if (texto) {
    vars.push(`--tinta: ${texto} !important;`);
    regras.push(`body, .pv { color: ${texto} !important; }`);
  }
  if (vars.length) {
    regras.push(`:root, body, .pv, .cl, .ed, .bt { ${vars.join(" ")} }`);
  }

  const fontes: Record<string, string> = {
    moderna: `"Inter", "Segoe UI", system-ui, -apple-system, sans-serif`,
    elegante: `Georgia, "Times New Roman", Cambria, serif`,
    arredondada: `"Trebuchet MS", "Segoe UI", ui-rounded, system-ui, sans-serif`,
    mono: `ui-monospace, "Cascadia Mono", "Consolas", monospace`,
  };
  if (estilo?.fonte && estilo.fonte !== "padrao" && fontes[estilo.fonte]) {
    regras.push(`body, .pv, .pv h1, .pv h2, .pv h3, .pv p, .pv a, .pv button { font-family: ${fontes[estilo.fonte]} !important; }`);
  }

  if (estilo?.arredondamento && estilo.arredondamento !== "padrao") {
    const mapa: Record<string, { card: string; btn: string }> = {
      suave: { card: "20px", btn: "14px" },
      quadrado: { card: "4px", btn: "4px" },
      pilula: { card: "36px", btn: "999px" },
    };
    const r = mapa[estilo.arredondamento];
    if (r) {
      regras.push(`.pv-botao, .btn, .cl-sec { border-radius: ${r.btn} !important; }`);
      regras.push(`.cl-card, .cl-moldura, .cl-etapa, .cl-depo-lista figure, .cl-faq details, .bloco { border-radius: ${r.card} !important; }`);
    }
  }

  if (estilo?.escalaTexto === "grande") {
    regras.push(`@media (min-width: 768px) { html { font-size: 112% !important; } }`);
  } else if (estilo?.escalaTexto === "compacto") {
    regras.push(`@media (min-width: 768px) { html { font-size: 92% !important; } }`);
  }

  if (cssExtra && cssExtra.trim()) {
    // Evita fechar a tag <style> acidentalmente
    regras.push(cssExtra.replace(/<\/style/gi, ""));
  }

  if (!regras.length) return "";
  return `<style id="garimpo-personalizacao">\n${regras.join("\n")}\n</style>`;
}

function substituirSrcImg(tag: string, novaUrl: string): string {
  const safe = escaparAttr(novaUrl);
  let out = tag;
  // Remove srcset/srcSet/imageSrcSet para o navegador não insistir na imagem antiga
  out = out.replace(/\s+(?:srcset|imagesrcset)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  if (/\bsrc\s*=/i.test(out)) {
    out = out.replace(/\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, `src="${safe}"`);
  } else {
    out = out.replace(/^<img\b/i, `<img src="${safe}"`);
  }
  return out;
}

function normalizarUrlRede(raw: string | undefined, prefixo: string): string | null {
  if (!raw || !raw.trim()) return null;
  const v = raw.trim();
  if (/^https?:\/\//i.test(v)) return v;
  const limpo = v.replace(/^@/, "");
  return `${prefixo}${limpo}`;
}

function aplicarRodapeMetazitoEExtras(html: string, p: PersonalizacaoSite | null | undefined): string {
  let out = html;

  // 1. Remove créditos de bancos de imagens ilustrativas (Pexels) e substitui por assinatura oficial Metazito
  const assinatura = `<p class="mz-credito" style="margin-top:10px;font-size:13px;opacity:.75">Site criado por <strong>Metazito</strong></p>`;
  const rePexels = /<p[^>]*>\s*Imagens ilustrativas[^<]*<\/p>/gi;
  if (rePexels.test(out)) {
    out = out.replace(rePexels, assinatura);
  } else if (/<\/footer>/i.test(out) && !/Site criado por/i.test(out)) {
    out = out.replace(/<\/footer>/i, `${assinatura}</footer>`);
  }

  // 2. Bloco opcional de Avaliação no Google + Redes Sociais (cartão de visita digital)
  const redes = p?.redes;
  const links: { nome: string; url: string; cor: string }[] = [];
  const ig = normalizarUrlRede(redes?.instagram, "https://instagram.com/");
  const fb = normalizarUrlRede(redes?.facebook, "https://facebook.com/");
  const tt = normalizarUrlRede(redes?.tiktok, "https://tiktok.com/@");
  const yt = normalizarUrlRede(redes?.youtube, "https://youtube.com/@");
  const li = normalizarUrlRede(redes?.linkedin, "https://linkedin.com/company/");
  if (ig) links.push({ nome: "Instagram", url: ig, cor: "#E1306C" });
  if (fb) links.push({ nome: "Facebook", url: fb, cor: "#1877F2" });
  if (tt) links.push({ nome: "TikTok", url: tt, cor: "#111111" });
  if (yt) links.push({ nome: "YouTube", url: yt, cor: "#FF0000" });
  if (li) links.push({ nome: "LinkedIn", url: li, cor: "#0A66C2" });

  const linkGoogle = redes?.linkAvaliarGoogle?.trim();
  const mostrarGoogle = redes?.mostrarAvaliacaoGoogle !== false && Boolean(linkGoogle);

  if (links.length || mostrarGoogle) {
    const bloco = `<section id="redes-avaliacao" style="max-width:1120px;margin:28px auto 12px;padding:28px 20px;border-radius:28px;border:1px solid rgba(13,22,48,.1);background:rgba(13,22,48,.03);text-align:center;font-family:inherit">
${
  mostrarGoogle && linkGoogle
    ? `<div style="margin-bottom:${links.length ? "22px" : "0"}"><p style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;opacity:.65;margin:0 0 6px">Sua opinião faz diferença</p><h3 style="font-size:24px;margin:0 0 12px">Gostou do nosso atendimento? Avalie no Google</h3><a href="${escaparAttr(linkGoogle)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:#f5a524;color:#111318;font-weight:800;font-size:15px;text-decoration:none">★★★★★ Avaliar no Google</a></div>`
    : ""
}
${
  links.length
    ? `<div><p style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;opacity:.65;margin:0 0 12px">Nossas redes sociais</p><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">${links
        .map(
          (l) =>
            `<a href="${escaparAttr(l.url)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;background:${l.cor};color:#fff;font-weight:700;font-size:14px;text-decoration:none">${escaparTexto(l.nome)} ↗</a>`,
        )
        .join("")}</div></div>`
    : ""
}
</section>`;
    if (/<footer\b/i.test(out)) {
      out = out.replace(/<footer\b/i, `${bloco}\n<footer`);
    } else if (/<\/body>/i.test(out)) {
      out = out.replace(/<\/body>/i, `${bloco}\n</body>`);
    }
  }

  return out;
}

/** Aplica imagens, textos, cores, rodapé Metazito e extras sobre o HTML já preenchido da prévia. */
export function aplicarPersonalizacao(html: string, p: PersonalizacaoSite | null | undefined): string {
  let out = aplicarRodapeMetazitoEExtras(html, p);
  if (!p) {
    out = ajustarLetrasH1(out);
    const resp = montarCssResponsivo();
    return /<\/head>/i.test(out) ? out.replace(/<\/head>/i, `${resp}\n</head>`) : `${resp}\n${out}`;
  }

  // 1. Imagens
  const imgs = p.imagens ?? {};
  if (Object.keys(imgs).length) {
    let idx = 0;
    out = out.replace(RE_IMG, (match) => {
      const novo = imgs[String(idx)];
      idx++;
      if (!novo || !novo.trim()) return match;
      return substituirSrcImg(match, novo.trim());
    });
    // Atualiza também <link rel="preload" as="image"> da capa se a imagem 0 foi trocada
    if (imgs["0"]?.trim()) {
      const safe = escaparAttr(imgs["0"].trim());
      out = out.replace(/<link\b[^>]*rel=["']preload["'][^>]*as=["']image["'][^>]*>/gi, (tag) => {
        let t = tag.replace(/\s+imagesrcset\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
        t = t.replace(/\bhref\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, `href="${safe}"`);
        return t;
      });
    }
  }

  // 2. Textos
  const textos = p.textos ?? {};
  if (Object.keys(textos).length) {
    let idx = 0;
    out = out.replace(RE_TEXTO, (match, tag: string, attrs: string, inner: string) => {
      if (!ehTextoPuroEditavel(inner)) return match;
      const atualIdx = idx++;
      const novo = textos[String(atualIdx)];
      if (novo === undefined) return match;
      // Preserva eventual <svg> (ex.: ícone "+" do FAQ <summary>)
      const svgs = inner.match(/<svg[\s\S]*?<\/svg>/gi)?.join("") ?? "";
      return `<${tag}${attrs}>${escaparTexto(novo)}${svgs}</${tag}>`;
    });
  }

  // 3. Recalcula --letras no H1 após substituições de texto + injeta responsividade mobile e estilo personalizado
  out = ajustarLetrasH1(out);
  const responsivoTag = montarCssResponsivo(p.estilo?.escalaTexto);
  const styleTag = montarCssPersonalizado(p.estilo, p.cssExtra);
  const blocoCss = [responsivoTag, styleTag].filter(Boolean).join("\n");
  if (blocoCss) {
    if (/<\/head>/i.test(out)) {
      out = out.replace(/<\/head>/i, `${blocoCss}\n</head>`);
    } else {
      out = `${blocoCss}\n${out}`;
    }
  }

  return out;
}
