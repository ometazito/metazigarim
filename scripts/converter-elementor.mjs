import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const ORIGEM =
  process.argv[2] ||
  "C:/Users/Carlos Henrique/Downloads/677 Modelos de Páginas-20261224T152759Z-1-001/677 Modelos de Páginas";
const DESTINO = path.join(process.cwd(), "catalogo-modelos.json.gz");

const CORRECOES_CAT = {
  "Corretor Imobiliario": "Corretor Imobiliário",
  "Garagem e Mecánica": "Garagem e Mecânica",
  "Fotográfia e Casamento": "Fotografia e Casamento",
  "Receitas de Doces Arábes": "Receitas de Doces Árabes",
  "Estudio Fotográfico": "Estúdio Fotográfico",
  Empresarias: "Empresárias",
  Zoologico: "Zoológico",
  "Bônus Templates Indivíduais": "Bônus Templates Individuais",
  "Modelos Bônus": "Modelos Bônus",
  "Curso de papinhas": "Curso de Papinhas",
  "Curso ovos de páscoa": "Curso Ovos de Páscoa",
};

function limparCategoria(pasta) {
  const semNum = pasta.replace(/^\d+\s*-\s*/, "").trim();
  return CORRECOES_CAT[semNum] || semNum || "Geral";
}

function slugify(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function corValida(c) {
  if (typeof c !== "string") return "";
  const t = c.trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t)) return t;
  if (/^rgba?\([\d\s.,%]+\)$/i.test(t)) return t;
  return "";
}

function ehCorEscura(hex) {
  if (!hex || !hex.startsWith("#")) return false;
  let h = hex.slice(1);
  if (h.length === 3) h = h.split("").map((x) => x + x).join("");
  if (h.length < 6) return false;
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.45;
}

function tamanhoFonte(val, padraoPx = 16, minPx = 13, maxPx = 56) {
  if (!val || typeof val !== "object") return `${padraoPx}px`;
  const n = Number(val.size);
  if (!Number.isFinite(n) || n <= 0) return `${padraoPx}px`;
  const unit = val.unit || "px";
  let px = n;
  if (unit === "em" || unit === "rem") px = n * 16;
  else if (unit === "vw") px = n * 12;
  px = Math.max(minPx, Math.min(maxPx, Math.round(px)));
  return `${px}px`;
}

function extrairAccent(content) {
  const cores = [];
  function walk(els) {
    if (!Array.isArray(els)) return;
    for (const el of els) {
      const s = el?.settings || {};
      for (const k of ["background_color", "button_background_color", "title_color", "primary_color", "icon_color"]) {
        const c = corValida(s[k]);
        if (c && !/^#(fff|ffffff|000|000000|f8|f9|fa|fb|fc|fd|fe|111|222|333|eee|ddd)/i.test(c)) {
          cores.push(c);
        }
      }
      if (el?.elements) walk(el.elements);
    }
  }
  walk(content);
  return cores[0] || "#f97316";
}

function limparHtmlEditor(raw) {
  return String(raw || "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/<img[^>]*>/gi, "")
    .trim();
}

function svgCardPlaceholder(accent, rotulo) {
  const c = accent || "#f97316";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="${c}" stop-opacity="0.72"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="660" cy="110" r="140" fill="${c}" fill-opacity="0.22"/><circle cx="140" cy="410" r="170" fill="#ffffff" fill-opacity="0.06"/><text x="400" y="255" text-anchor="middle" fill="#ffffff" fill-opacity="0.88" font-family="Inter,Segoe UI,sans-serif" font-size="26" font-weight="700">${esc(rotulo.slice(0, 34))}</text><text x="400" y="292" text-anchor="middle" fill="#ffffff" fill-opacity="0.58" font-family="Inter,Segoe UI,sans-serif" font-size="15">Foto real do estabelecimento</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function converterElementorParaHtml(json, titulo, categoria) {
  const content = Array.isArray(json.content) ? json.content : [];
  const accent = extrairAccent(content);
  const ctx = {
    usouFotoHero: false,
    usouFotoImg: false,
    usouH1: false,
    widgetsRenderizados: 0,
    accent,
    categoria,
  };

  function renderWidget(el, fundoEscuro) {
    const s = el.settings || {};
    const wt = el.widgetType;
    const align = ["left", "center", "right"].includes(s.align) ? s.align : "";
    const alignCss = align ? `text-align:${align};` : "";
    const txtPadrao = fundoEscuro ? "#f8fafc" : "#0f172a";
    const subPadrao = fundoEscuro ? "#cbd5e1" : "#475569";

    if (wt === "heading") {
      const texto = String(s.title || "").replace(/<[^>]+>/g, "").trim();
      if (!texto) return "";
      ctx.widgetsRenderizados++;
      const cor = corValida(s.title_color) || txtPadrao;
      const isPrimeiro = !ctx.usouH1;
      if (isPrimeiro) ctx.usouH1 = true;
      const tag = isPrimeiro ? "h1" : s.header_size && /^h[1-6]$/.test(s.header_size) ? s.header_size : "h2";
      const fs = tamanhoFonte(s.typography_font_size, isPrimeiro ? 40 : 28, isPrimeiro ? 26 : 18, isPrimeiro ? 54 : 40);
      const fw = s.typography_font_weight || (isPrimeiro ? "800" : "700");
      const conteudo = isPrimeiro ? `{{nome}}` : esc(texto);
      const subLinha = isPrimeiro ? `<p class="el-hero-kicker" style="color:${accent};${alignCss}">${esc(texto)}</p>` : "";
      return `${subLinha}<${tag} class="el-h" style="color:${cor};font-size:${fs};font-weight:${fw};${alignCss}">${conteudo}</${tag}>`;
    }

    if (wt === "text-editor") {
      const html = limparHtmlEditor(s.editor);
      if (!html) return "";
      ctx.widgetsRenderizados++;
      const cor = corValida(s.text_color) || subPadrao;
      return `<div class="el-txt" style="color:${cor};${alignCss}">${html}</div>`;
    }

    if (wt === "button") {
      const label = String(s.text || "Falar no WhatsApp").trim();
      ctx.widgetsRenderizados++;
      const bg = corValida(s.background_color) || accent;
      const tc = corValida(s.button_text_color) || (ehCorEscura(bg) ? "#ffffff" : "#0b0f19");
      return `<div class="el-btn-wrap" style="${alignCss}"><a class="el-btn" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer" style="background:${bg};color:${tc}">${esc(label)}</a></div>`;
    }

    if (wt === "image") {
      ctx.widgetsRenderizados++;
      const usarFotoCliente = !ctx.usouFotoImg;
      if (usarFotoCliente) ctx.usouFotoImg = true;
      const src = usarFotoCliente ? "{{foto}}" : svgCardPlaceholder(accent, categoria);
      const fallback = svgCardPlaceholder(accent, categoria);
      return `<figure class="el-fig" style="${alignCss}"><img class="el-img" src="${src}" alt="${esc(categoria)}" onerror="this.onerror=null;this.src='${fallback}'"/></figure>`;
    }

    if (wt === "icon-box" || wt === "image-box") {
      const t = String(s.title_text || "").trim();
      const d = limparHtmlEditor(s.description_text || "");
      if (!t && !d) return "";
      ctx.widgetsRenderizados++;
      const corT = corValida(s.title_color) || txtPadrao;
      const corD = corValida(s.description_color) || subPadrao;
      return `<div class="el-card ${fundoEscuro ? "el-card-dark" : ""}">
        <div class="el-dot" style="background:${accent}"></div>
        ${t ? `<h3 style="color:${corT}">${esc(t)}</h3>` : ""}
        ${d ? `<div class="el-card-p" style="color:${corD}">${d}</div>` : ""}
      </div>`;
    }

    if (wt === "icon-list") {
      const list = Array.isArray(s.icon_list) ? s.icon_list : [];
      if (!list.length) return "";
      ctx.widgetsRenderizados++;
      const cor = corValida(s.text_color) || txtPadrao;
      return `<ul class="el-list" style="color:${cor}">${list
        .map((it) => `<li><span style="color:${accent}">✓</span> ${esc(it.text || "")}</li>`)
        .join("")}</ul>`;
    }

    if (wt === "counter") {
      const end = s.ending_number ?? "100";
      const pre = s.prefix || "";
      const suf = s.suffix || "+";
      const t = s.title || "";
      ctx.widgetsRenderizados++;
      return `<div class="el-counter ${fundoEscuro ? "el-card-dark" : ""}"><strong style="color:${accent}">${esc(`${pre}${end}${suf}`)}</strong><span>${esc(t)}</span></div>`;
    }

    if (wt === "testimonial") {
      const c = String(s.testimonial_content || "").replace(/<[^>]+>/g, "").trim();
      const n = String(s.testimonial_name || "Cliente").trim();
      if (!c) return "";
      ctx.widgetsRenderizados++;
      return `<blockquote class="el-quote ${fundoEscuro ? "el-card-dark" : ""}"><p>“${esc(c)}”</p><footer>— ${esc(n)}</footer></blockquote>`;
    }

    if (wt === "price-table") {
      const h = String(s.heading || "Plano").trim();
      const p = String(s.price || "").trim();
      const sym = String(s.currency_symbol_custom || "R$").trim();
      const feats = Array.isArray(s.features_list) ? s.features_list : [];
      ctx.widgetsRenderizados++;
      return `<div class="el-price ${fundoEscuro ? "el-card-dark" : ""}">
        <h4>${esc(h)}</h4>
        ${p ? `<div class="el-price-val" style="color:${accent}">${esc(sym)} ${esc(p)}</div>` : ""}
        ${feats.length ? `<ul class="el-list">${feats.map((f) => `<li><span style="color:${accent}">✓</span> ${esc(f.item_text || "")}</li>`).join("")}</ul>` : ""}
        <a class="el-btn" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer" style="background:${accent};color:#fff;margin-top:14px">Solicitar</a>
      </div>`;
    }

    if (wt === "accordion" || wt === "toggle") {
      const tabs = Array.isArray(s.tabs) ? s.tabs : [];
      if (!tabs.length) return "";
      ctx.widgetsRenderizados++;
      return `<div class="el-faq">${tabs
        .slice(0, 6)
        .map(
          (tb) => `<details class="el-det ${fundoEscuro ? "el-card-dark" : ""}"><summary>${esc(tb.tab_title || "Pergunta")}</summary><div>${limparHtmlEditor(tb.tab_content || "")}</div></details>`,
        )
        .join("")}</div>`;
    }

    if (wt === "flip-box") {
      const t = String(s.title_text_a || s.title_text_b || "").trim();
      const d = String(s.description_text_a || s.description_text_b || "").trim();
      if (!t && !d) return "";
      ctx.widgetsRenderizados++;
      return `<div class="el-card ${fundoEscuro ? "el-card-dark" : ""}"><div class="el-dot" style="background:${accent}"></div>${t ? `<h3>${esc(t)}</h3>` : ""}${d ? `<p class="el-card-p">${esc(d)}</p>` : ""}</div>`;
    }

    if (wt === "divider") {
      const cor = corValida(s.color) || accent;
      return `<hr class="el-hr" style="border-color:${cor}"/>`;
    }

    if (wt === "star-rating") {
      return `<div class="el-stars" style="color:#f59e0b">★★★★★</div>`;
    }

    if (wt === "form") {
      ctx.widgetsRenderizados++;
      return `<div class="el-cta-box ${fundoEscuro ? "el-card-dark" : ""}">
        <p style="font-weight:700;margin-bottom:10px">Atendimento rápido direto pelo WhatsApp</p>
        <a class="el-btn" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer" style="background:${accent};color:#fff">Falar com {{nome}}</a>
      </div>`;
    }

    return "";
  }

  function renderNode(el, fundoEscuro, profundidade = 0) {
    if (!el || typeof el !== "object") return "";
    if (el.elType === "widget") return renderWidget(el, fundoEscuro);

    const s = el.settings || {};
    const bg1 = corValida(s.background_color);
    const bg2 = corValida(s.background_color_b);
    const overlay = corValida(s.background_overlay_color);
    const temBgImg = Boolean(s.background_image?.url);

    let bgCss = "";
    let ehEscuro = fundoEscuro;

    if (profundidade === 0 && !ctx.usouFotoHero && (temBgImg || !bg1)) {
      ctx.usouFotoHero = true;
      const baseEscura = bg1 && ehCorEscura(bg1) ? bg1 : "#0b1120";
      ehEscuro = true;
      bgCss = `background:linear-gradient(135deg,${baseEscura}dd,${baseEscura}b3),url('{{foto}}') center/cover no-repeat;color:#f8fafc;`;
    } else if (bg1 && bg2 && s.background_background === "gradient") {
      const ang = Number(s.background_gradient_angle?.size) || 135;
      ehEscuro = ehCorEscura(bg1) || ehCorEscura(bg2);
      bgCss = `background:linear-gradient(${ang}deg,${bg1},${bg2});color:${ehEscuro ? "#f8fafc" : "#0f172a"};`;
    } else if (bg1) {
      ehEscuro = ehCorEscura(bg1);
      bgCss = `background:${bg1};color:${ehEscuro ? "#f8fafc" : "#0f172a"};`;
    } else if (overlay) {
      ehEscuro = ehCorEscura(overlay);
      bgCss = `background:${overlay};color:${ehEscuro ? "#f8fafc" : "#0f172a"};`;
    }

    const filhos = Array.isArray(el.elements) ? el.elements : [];

    if (el.elType === "section" || el.elType === "container") {
      const colsHtml = filhos.map((ch) => renderNode(ch, ehEscuro, profundidade + 1)).filter(Boolean);
      if (!colsHtml.length) return "";
      const numCols = Math.min(4, Math.max(1, colsHtml.length));
      if (profundidade === 0) {
        return `<section class="el-sec" style="${bgCss}"><div class="el-in el-cols-${numCols}">${colsHtml.join("")}</div></section>`;
      }
      return `<div class="el-subsec el-cols-${numCols}" style="${bgCss}">${colsHtml.join("")}</div>`;
    }

    if (el.elType === "column") {
      const inner = filhos.map((ch) => renderNode(ch, ehEscuro, profundidade + 1)).filter(Boolean);
      if (!inner.length) return "";
      return `<div class="el-col" style="${bgCss}">${inner.join("")}</div>`;
    }

    return "";
  }

  const secoesHtml = content.map((sec) => renderNode(sec, false, 0)).filter(Boolean);
  if (!secoesHtml.length || ctx.widgetsRenderizados < 2) return null;

  const htmlFinal = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(categoria)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0f172a;background:#0b0f19;line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:inherit}
.el-nav{position:sticky;top:0;z-index:30;background:rgba(9,12,20,.9);backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.1);padding:14px 24px;color:#fff}
.el-nav-in{max-width:1140px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
.el-brand{font-size:18px;font-weight:800;letter-spacing:-.01em}
.el-nav-cta{display:inline-flex;align-items:center;padding:9px 18px;border-radius:99px;background:${accent};color:#fff;font-size:13px;font-weight:700;text-decoration:none}
.el-sec{padding:64px 24px;background:#ffffff}
.el-sec:nth-of-type(even){background:#f8fafc}
.el-in{max-width:1140px;margin:0 auto;display:grid;gap:28px;align-items:center}
.el-subsec{display:grid;gap:18px;margin-top:14px;align-items:start}
.el-cols-1{grid-template-columns:1fr}
.el-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.el-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.el-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}
.el-col{display:flex;flex-direction:column;gap:14px;min-width:0}
.el-hero-kicker{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.el-h{line-height:1.12;letter-spacing:-.02em;word-break:break-word}
.el-txt{font-size:15.5px;line-height:1.65}
.el-txt p+p{margin-top:10px}
.el-btn-wrap{margin-top:6px}
.el-btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 26px;border-radius:10px;font-size:15px;font-weight:700;text-decoration:none;box-shadow:0 8px 22px rgba(0,0,0,.18);transition:transform .15s}
.el-btn:hover{transform:translateY(-1px)}
.el-fig{width:100%}
.el-img{width:100%;max-height:420px;object-fit:cover;border-radius:16px;display:block;box-shadow:0 16px 38px rgba(0,0,0,.2)}
.el-card{padding:22px;border-radius:16px;background:rgba(15,23,42,.04);border:1px solid rgba(15,23,42,.09)}
.el-card-dark{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12);color:#f8fafc}
.el-dot{width:34px;height:6px;border-radius:99px;margin-bottom:12px}
.el-card h3{font-size:18px;font-weight:800;margin-bottom:6px}
.el-card-p{font-size:14.5px;opacity:.88}
.el-list{list-style:none;display:grid;gap:8px;font-size:15px}
.el-counter{padding:22px;border-radius:16px;text-align:center;background:rgba(15,23,42,.04);border:1px solid rgba(15,23,42,.09)}
.el-counter strong{display:block;font-size:38px;font-weight:900;line-height:1.1}
.el-counter span{display:block;margin-top:6px;font-size:13.5px;opacity:.82}
.el-quote{padding:22px;border-radius:16px;background:rgba(15,23,42,.04);border-left:4px solid ${accent}}
.el-quote footer{margin-top:10px;font-size:13px;font-weight:700;opacity:.8}
.el-price{padding:26px;border-radius:18px;background:rgba(15,23,42,.04);border:1px solid rgba(15,23,42,.12);text-align:center}
.el-price h4{font-size:20px;font-weight:800}
.el-price-val{font-size:34px;font-weight:900;margin:12px 0}
.el-faq{display:grid;gap:10px}
.el-det{padding:14px 18px;border-radius:12px;background:rgba(15,23,42,.04);border:1px solid rgba(15,23,42,.1)}
.el-det summary{font-weight:700;cursor:pointer}
.el-det div{margin-top:8px;font-size:14px;opacity:.88}
.el-hr{border:none;border-top:2px solid;width:72px;opacity:.85}
.el-stars{font-size:20px;letter-spacing:3px}
.el-cta-box{padding:24px;border-radius:16px;background:rgba(15,23,42,.05);text-align:center}
.el-foot{background:#07090f;color:#cbd5e1;padding:34px 24px;border-top:1px solid rgba(255,255,255,.08);text-align:center;font-size:13.5px}
.el-foot strong{color:#fff}
.el-foot .mzt{margin-top:8px;font-size:12px;color:#94a3b8}
@media (max-width:767px){
  .el-sec{padding:42px 18px}
  .el-cols-2,.el-cols-3,.el-cols-4{grid-template-columns:1fr}
  .el-h{font-size:clamp(24px,7vw,36px) !important}
}
</style></head><body>
<header class="el-nav"><div class="el-nav-in"><span class="el-brand">{{nome}}</span><a class="el-nav-cta" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">WhatsApp</a></div></header>
<main>${secoesHtml.slice(0, 12).join("")}</main>
<footer class="el-foot">
  <div><strong>{{nome}}</strong> · {{endereco}} · {{cidade}}</div>
  <div class="mzt">Site criado por Metazito</div>
</footer>
</body></html>`;

  return htmlFinal;
}

const itens = [];
const hashes = new Set();
const slugsUsados = new Set();
const contPorCat = new Map();

for (const top of fs.readdirSync(ORIGEM, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))) {
  if (!top.isDirectory()) continue;
  const categoria = limparCategoria(top.name);

  function percorrer(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        percorrer(full);
      } else if (ent.name.toLowerCase().endsWith(".json")) {
        try {
          const raw = fs.readFileSync(full, "utf8");
          const j = JSON.parse(raw);
          if (!Array.isArray(j.content) || !j.content.length) continue;

          const hash = createHash("sha256").update(JSON.stringify(j.content)).digest("hex").slice(0, 16);
          if (hashes.has(hash)) continue;
          hashes.add(hash);

          const num = (contPorCat.get(categoria) || 0) + 1;
          contPorCat.set(categoria, num);

          const baseName = path.basename(ent.name, ".json").replace(/^elementor-\d+-\d{4}-\d{2}-\d{2}$/i, "").trim();
          const subPasta = path.basename(dir).replace(/^\d+\s*-\s*/, "").trim();
          let nomeLimpo = String(j.title || baseName || "").trim();
          if (!nomeLimpo || /^\d+$/.test(nomeLimpo) || /^elementor/i.test(nomeLimpo)) {
            nomeLimpo = subPasta && subPasta !== top.name.replace(/^\d+\s*-\s*/, "").trim()
              ? `${subPasta} #${num}`
              : `${categoria} · Modelo ${String(num).padStart(2, "0")}`;
          } else {
            // Garante nome legivel
            nomeLimpo = nomeLimpo.replace(/\s+/g, " ").slice(0, 68);
          }

          const html = converterElementorParaHtml(j, nomeLimpo, categoria);
          if (!html) continue;

          let slug = `cat-${slugify(categoria)}-${slugify(nomeLimpo) || num}`;
          if (slugsUsados.has(slug)) slug = `${slug}-${num}`;
          let k = 2;
          while (slugsUsados.has(slug)) {
            slug = `${slug}-${k++}`;
          }
          slugsUsados.add(slug);

          itens.push({ slug, nome: nomeLimpo, categoria, html });
        } catch {
          /* ignora json malformado */
        }
      }
    }
  }

  percorrer(path.join(ORIGEM, top.name));
}

const payload = JSON.stringify({ versao: 1, geradoEm: new Date().toISOString(), total: itens.length, itens });
const gz = gzipSync(Buffer.from(payload, "utf8"), { level: 9 });
fs.writeFileSync(DESTINO, gz);

console.log(`Convertidos: ${itens.length} modelos unicos em ${contPorCat.size} categorias`);
console.log(`Tamanho JSON bruto: ${(payload.length / 1024 / 1024).toFixed(2)} MB | Gzip: ${(gz.length / 1024 / 1024).toFixed(2)} MB`);
console.log("Top 15 categorias:", [...contPorCat.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15));
