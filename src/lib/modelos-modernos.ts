import "server-only";

export type ModeloModernoDef = {
  slug: string;
  nome: string;
  categoria: string;
  exemplo: Record<string, string>;
  html: string;
};

type Arquitetura =
  | "cinema"     // Full-bleed dark/dramatic hero + marquee ribbon + alternating feature rows
  | "sidebar"    // Fixed left studio sidebar (Refero workspace shell) + right masonry gallery
  | "loja"       // E-commerce storefront: promo bar + split hero + visual product cards with prices
  | "revista"    // Double-ruled magazine masthead + 2/3 lead story + 1/3 trending list
  | "clinica"    // Top address bar + split hero with Quick-Booking App Card + 4-step journey
  | "brutalist"  // Thick-bordered Neo-Brutalist grid poster + stacked uppercase + service table
  | "bento-saas" // Refero Web App style: centered luminous hero + browser KPI dashboard + Bento grid
  | "frames";    // Framed luxury editorial + 3 vertical arched photo frames + concierge bar

type Paleta = {
  bg: string;
  superficie: string;
  texto: string;
  suave: string;
  destaque: string;
  destaqueTexto: string;
  borda: string;
  fonteTitulo: string;
};

type NichoPack = {
  categoria: string;
  slugBase: string;
  foto: string;
  marcaExemplo: string;
  cidade: string;
  endereco: string;
  nota: string;
  avaliacoes: string;
  selo: string;
  tituloHero: string;
  subHero: string;
  ctaTexto: string;
  metricas: { num: string; rotulo: string }[];
  cards: { tag: string; titulo: string; desc: string; meta?: string }[];
  depoimento: { texto: string; autor: string };
  variantes: [
    { sufixoNome: string; arq: Arquitetura; paleta: Paleta },
    { sufixoNome: string; arq: Arquitetura; paleta: Paleta },
    { sufixoNome: string; arq: Arquitetura; paleta: Paleta },
  ];
};

type TemaRender = {
  categoria: string;
  foto: string;
  arq: Arquitetura;
  paleta: Paleta;
  seloHero: string;
  tituloHero: string;
  subHero: string;
  ctaTexto: string;
  cards: { tag: string; titulo: string; desc: string; meta?: string }[];
  metricas: { num: string; rotulo: string }[];
  depoimento: { texto: string; autor: string };
};

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const FONTES_LINK = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// Paletas curadas (inspiradas em styles.refero.design & refero.design/web-apps)
const P = {
  obsidianOrange: { bg: "#07080c", superficie: "#11141d", texto: "#f8fafc", suave: "#94a3b8", destaque: "#f97316", destaqueTexto: "#07080c", borda: "rgba(255,255,255,.12)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  darkGold: { bg: "#0b0a09", superficie: "#171512", texto: "#fafaf9", suave: "#a8a29e", destaque: "#d4a056", destaqueTexto: "#0b0a09", borda: "rgba(212,160,86,.26)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  darkCyan: { bg: "#060b14", superficie: "#0f172a", texto: "#f8fafc", suave: "#94a3b8", destaque: "#22d3ee", destaqueTexto: "#06202a", borda: "rgba(34,211,238,.22)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  darkEmerald: { bg: "#070d0b", superficie: "#0f1c17", texto: "#ecfdf5", suave: "#94a3b8", destaque: "#10b981", destaqueTexto: "#032219", borda: "rgba(16,185,129,.24)", fonteTitulo: "'JetBrains Mono',monospace" },
  darkCrimson: { bg: "#0b090c", superficie: "#171117", texto: "#fafaf9", suave: "#a1a1aa", destaque: "#ef4444", destaqueTexto: "#ffffff", borda: "rgba(239,68,68,.28)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  darkLime: { bg: "#080b08", superficie: "#121812", texto: "#f8fafc", suave: "#94a3b8", destaque: "#84cc16", destaqueTexto: "#0a0f05", borda: "rgba(132,204,22,.28)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  darkViolet: { bg: "#09070f", superficie: "#141122", texto: "#f8fafc", suave: "#a5a3b8", destaque: "#a855f7", destaqueTexto: "#ffffff", borda: "rgba(168,85,247,.26)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  darkAmber: { bg: "#0d0a08", superficie: "#1a1511", texto: "#fffbeb", suave: "#b8a898", destaque: "#facc15", destaqueTexto: "#0d0a08", borda: "rgba(250,204,21,.3)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  cleanBlue: { bg: "#f8fafc", superficie: "#ffffff", texto: "#0f172a", suave: "#475569", destaque: "#2563eb", destaqueTexto: "#ffffff", borda: "rgba(15,23,42,.11)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  cleanTeal: { bg: "#f4faf9", superficie: "#ffffff", texto: "#0f2422", suave: "#47615e", destaque: "#0d9488", destaqueTexto: "#ffffff", borda: "rgba(15,36,34,.11)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  cleanIndigo: { bg: "#f5f7ff", superficie: "#ffffff", texto: "#0f172a", suave: "#475569", destaque: "#4f46e5", destaqueTexto: "#ffffff", borda: "rgba(79,70,229,.15)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  creamGold: { bg: "#f6f2ea", superficie: "#ffffff", texto: "#1c1917", suave: "#57534e", destaque: "#9a6b2f", destaqueTexto: "#ffffff", borda: "rgba(28,25,23,.14)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  roseAtelier: { bg: "#faf0ed", superficie: "#ffffff", texto: "#291d1a", suave: "#7c6560", destaque: "#be6a5b", destaqueTexto: "#ffffff", borda: "rgba(41,29,26,.12)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  blushShop: { bg: "#fdf4f7", superficie: "#ffffff", texto: "#2d1420", suave: "#7a5867", destaque: "#db2777", destaqueTexto: "#ffffff", borda: "rgba(219,39,119,.16)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  minimalMono: { bg: "#ffffff", superficie: "#f4f4f5", texto: "#09090b", suave: "#52525b", destaque: "#18181b", destaqueTexto: "#ffffff", borda: "rgba(9,9,11,.12)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  swissRed: { bg: "#f4f4f0", superficie: "#ffffff", texto: "#111111", suave: "#525252", destaque: "#dc2626", destaqueTexto: "#ffffff", borda: "#111111", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  brutalYellow: { bg: "#fef9ef", superficie: "#ffffff", texto: "#09090b", suave: "#3f3f46", destaque: "#facc15", destaqueTexto: "#09090b", borda: "#09090b", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  sageCalm: { bg: "#f2f6f2", superficie: "#ffffff", texto: "#1c2a21", suave: "#566b5e", destaque: "#3f7d58", destaqueTexto: "#ffffff", borda: "rgba(28,42,33,.12)", fonteTitulo: "'Playfair Display',Georgia,serif" },
  warmOrange: { bg: "#fffaf3", superficie: "#ffffff", texto: "#1c1917", suave: "#57534e", destaque: "#ea580c", destaqueTexto: "#ffffff", borda: "rgba(28,25,23,.11)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
  purpleSoft: { bg: "#f5f3ff", superficie: "#ffffff", texto: "#1e1b4b", suave: "#5b557d", destaque: "#7c3aed", destaqueTexto: "#ffffff", borda: "rgba(124,58,237,.16)", fonteTitulo: "'Space Grotesk',Inter,sans-serif" },
} satisfies Record<string, Paleta>;

// ---------------------------------------------------------------------------
// 8 ARQUITETURAS VISUAIS REALMENTE DISTINTAS (CADA UMA COM SILHUETA PRÓPRIA)
// ---------------------------------------------------------------------------

function renderCinema(t: TemaRender): string {
  const p = t.paleta;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};line-height:1.55}
a{color:inherit;text-decoration:none}
.cin-hero{position:relative;min-height:86vh;display:flex;flex-direction:column;justify-content:space-between;padding:28px 52px 52px;background:linear-gradient(180deg,rgba(5,7,11,.42) 0%,rgba(5,7,11,.92) 88%),url('{{foto}}') center/cover no-repeat;border-bottom:1px solid ${p.borda}}
.cin-nav{display:flex;align-items:center;justify-content:space-between;gap:16px}
.cin-brand{font-family:${p.fonteTitulo};font-size:22px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#fff}
.cin-nav-btn{padding:11px 22px;border:1px solid ${p.destaque};color:${p.destaque};font-size:12.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:4px;background:rgba(0,0,0,.4)}
.cin-bottom{max-width:1040px;margin-top:auto;padding-top:96px}
.cin-eyebrow{display:inline-block;padding:6px 14px;background:${p.destaque};color:${p.destaqueTexto};font-size:11px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;margin-bottom:16px}
.cin-h1{font-family:${p.fonteTitulo};font-size:clamp(44px,6.8vw,84px);line-height:.96;font-weight:800;letter-spacing:-.03em;color:#fff}
.cin-sub-row{display:grid;grid-template-columns:1.25fr .75fr;gap:32px;align-items:end;margin-top:24px}
.cin-lead{font-size:17px;color:#cbd5e1}
.cin-cta{display:inline-flex;align-items:center;justify-content:center;padding:16px 30px;background:${p.destaque};color:${p.destaqueTexto};font-weight:900;font-size:14.5px;border-radius:6px;text-transform:uppercase;letter-spacing:.05em}
.marquee{background:${p.destaque};color:${p.destaqueTexto};padding:13px 24px;font-weight:900;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;display:flex;justify-content:space-around;gap:24px;overflow:hidden;white-space:nowrap}
.wrap{max-width:1160px;margin:0 auto;padding:68px 28px}
.cin-row{display:grid;grid-template-columns:1fr 1fr;gap:42px;align-items:center;padding:30px 0;border-bottom:1px solid ${p.borda}}
.cin-row:nth-child(even) .cin-box{order:-1}
.cin-num{font-family:${p.fonteTitulo};font-size:48px;font-weight:800;color:${p.destaque};line-height:1}
.cin-row h3{font-family:${p.fonteTitulo};font-size:27px;margin-top:8px}
.cin-row p{color:${p.suave};margin-top:10px;font-size:15.5px}
.cin-box{padding:30px;border-radius:14px;background:${p.superficie};border:1px solid ${p.borda}}
.cin-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:46px}
.cin-stat{padding:26px;border:1px solid ${p.borda};background:${p.superficie};text-align:center}
.cin-stat strong{display:block;font-family:${p.fonteTitulo};font-size:36px;color:${p.destaque}}
.cin-stat span{font-size:12.5px;color:${p.suave};text-transform:uppercase;letter-spacing:.08em}
.cin-foot{padding:52px 28px;text-align:center;border-top:1px solid ${p.borda};background:#050609;color:#fff}
.cin-foot h2{font-family:${p.fonteTitulo};font-size:clamp(28px,4vw,48px);margin-bottom:20px}
.cin-meta{margin-top:28px;font-size:13px;color:#94a3b8}
@media(max-width:820px){.cin-hero{padding:22px}.cin-sub-row,.cin-row,.cin-stats{grid-template-columns:1fr}.cin-row:nth-child(even) .cin-box{order:0}}
</style></head><body>
<section class="cin-hero">
  <header class="cin-nav">
    <div class="cin-brand">{{nome}}</div>
    <a class="cin-nav-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">WhatsApp Direto</a>
  </header>
  <div class="cin-bottom">
    <span class="cin-eyebrow">${esc(t.seloHero)} · ★ {{nota}} ({{avaliacoes}})</span>
    <h1 class="cin-h1">{{nome}}</h1>
    <div class="cin-sub-row">
      <p class="cin-lead"><strong style="color:#fff">${esc(t.tituloHero)}</strong> ${esc(t.subHero)}</p>
      <div style="text-align:right"><a class="cin-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a></div>
    </div>
  </div>
</section>
<div class="marquee"><span>★ ${esc(t.categoria)}</span><span>•</span><span>{{cidade}}</span><span>•</span><span>ATENDIMENTO EXCLUSIVO</span><span>•</span><span>★ {{nota}} NO GOOGLE</span></div>
<main class="wrap">
  ${t.cards
    .map(
      (c, i) => `<div class="cin-row">
    <div><div class="cin-num">0${i + 1}</div><h3>${esc(c.titulo)}</h3><p>${esc(c.desc)}</p></div>
    <div class="cin-box">
      <div style="font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${p.destaque}">${esc(c.tag)}</div>
      <div style="margin-top:10px;font-size:18px;font-weight:700">${esc(c.meta || "Disponível em {{cidade}}")}</div>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:14px;color:${p.destaque};font-weight:800;font-size:13.5px">Solicitar agora ↗</a>
    </div>
  </div>`,
    )
    .join("")}
  <div class="cin-stats">${t.metricas.map((m) => `<div class="cin-stat"><strong>${esc(m.num)}</strong><span>${esc(m.rotulo)}</span></div>`).join("")}</div>
</main>
<footer class="cin-foot">
  <h2>“${esc(t.depoimento.texto)}”</h2>
  <p style="color:#94a3b8;margin-bottom:22px">— ${esc(t.depoimento.autor)} · Avaliação verificada</p>
  <a class="cin-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
  <p class="cin-meta">{{nome}} · {{endereco}} · {{cidade}} · Site criado por Metazito</p>
</footer></body></html>`;
}

function renderSidebar(t: TemaRender): string {
  const p = t.paleta;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};line-height:1.55}
a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:280px minmax(0,1fr);min-height:100vh}
.side{position:sticky;top:0;height:100vh;padding:34px 26px;background:${p.superficie};border-right:1px solid ${p.borda};display:flex;flex-direction:column;justify-content:space-between}
.s-brand{font-family:${p.fonteTitulo};font-size:23px;font-weight:800;line-height:1.12}
.s-tag{margin-top:8px;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${p.destaque}}
.s-nav{margin-top:30px;display:grid;gap:12px;font-size:13.5px;font-weight:600;color:${p.suave}}
.s-nav a{padding:8px 12px;border-radius:8px;border:1px solid transparent}
.s-nav a:first-child{background:${p.destaque}1a;border-color:${p.destaque}44;color:${p.destaque}}
.s-btn{display:block;text-align:center;padding:13px 16px;border-radius:10px;background:${p.destaque};color:${p.destaqueTexto};font-weight:800;font-size:13.5px}
.s-addr{margin-top:14px;font-size:12px;color:${p.suave}}
.main{padding:38px 44px}
.hero-top{display:grid;grid-template-columns:1.15fr .85fr;gap:28px;align-items:end;padding-bottom:28px;border-bottom:1px solid ${p.borda}}
.h1{font-family:${p.fonteTitulo};font-size:clamp(32px,4.2vw,54px);line-height:1.03;font-weight:800;letter-spacing:-.03em}
.sub{font-size:15.5px;color:${p.suave}}
.masonry{display:grid;grid-template-columns:1.35fr .65fr;gap:18px;margin-top:26px}
.m-img{border-radius:18px;overflow:hidden;min-height:340px;border:1px solid ${p.borda};background:${p.superficie}}
.m-img img{width:100%;height:100%;object-fit:cover;display:block}
.m-side{display:grid;gap:14px}
.m-card{padding:22px;border-radius:16px;background:${p.superficie};border:1px solid ${p.borda}}
.m-card small{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${p.destaque}}
.m-card h3{font-family:${p.fonteTitulo};font-size:20px;margin-top:6px}
.m-card p{font-size:13.5px;color:${p.suave};margin-top:6px}
.grid-work{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:22px}
.quote{margin-top:28px;padding:28px;border-radius:16px;background:${p.destaque};color:${p.destaqueTexto};display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.quote p{font-family:${p.fonteTitulo};font-size:21px;max-width:44ch}
.quote a{padding:12px 22px;border-radius:99px;background:#090b10;color:#fff;font-weight:800;font-size:13.5px}
.foot{margin-top:32px;padding-top:18px;border-top:1px solid ${p.borda};display:flex;justify-content:space-between;font-size:12.5px;color:${p.suave}}
@media(max-width:900px){.shell{grid-template-columns:1fr}.side{position:static;height:auto;border-right:none;border-bottom:1px solid ${p.borda}}.main{padding:22px}.hero-top,.masonry,.grid-work{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div>
      <div class="s-brand">{{nome}}</div>
      <div class="s-tag">${esc(t.seloHero)}</div>
      <nav class="s-nav">
        <a href="#visao">01 · Visão Geral</a>
        <a href="#servicos">02 · Especialidades</a>
        <a href="#avaliacao">03 · Depoimentos</a>
      </nav>
    </div>
    <div>
      <a class="s-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
      <div class="s-addr">★ {{nota}} ({{avaliacoes}} avaliações)<br/>{{cidade}} · {{endereco}}</div>
    </div>
  </aside>
  <main class="main" id="visao">
    <section class="hero-top">
      <h1 class="h1">${esc(t.tituloHero)}</h1>
      <p class="sub">${esc(t.subHero)}</p>
    </section>
    <section class="masonry">
      <div class="m-img"><img src="{{foto}}" alt="{{nome}}"/></div>
      <div class="m-side">
        ${t.metricas.map((m) => `<div class="m-card"><small>${esc(m.rotulo)}</small><h3 style="font-size:30px;color:${p.destaque}">${esc(m.num)}</h3></div>`).join("")}
      </div>
    </section>
    <section class="grid-work" id="servicos">
      ${t.cards.map((c) => `<article class="m-card"><small>${esc(c.tag)}</small><h3>${esc(c.titulo)}</h3><p>${esc(c.desc)}</p></article>`).join("")}
    </section>
    <section class="quote" id="avaliacao">
      <p>“${esc(t.depoimento.texto)}” — ${esc(t.depoimento.autor)}</p>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Falar no WhatsApp</a>
    </section>
    <footer class="foot"><span>{{nome}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
  </main>
</div></body></html>`;
}

function renderLoja(t: TemaRender): string {
  const p = t.paleta;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};line-height:1.5}
a{color:inherit;text-decoration:none}
.promo{background:${p.destaque};color:${p.destaqueTexto};text-align:center;padding:9px 16px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.nav{border-bottom:1px solid ${p.borda};background:${p.superficie};padding:15px 28px}
.nav-in{max-width:1180px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
.brand{font-family:${p.fonteTitulo};font-size:22px;font-weight:800}
.cats{display:flex;gap:18px;font-size:13.5px;font-weight:600;color:${p.suave}}
.bag{padding:9px 18px;border-radius:99px;background:${p.destaque};color:${p.destaqueTexto};font-size:13px;font-weight:800}
.wrap{max-width:1180px;margin:0 auto;padding:28px 24px}
.banner{display:grid;grid-template-columns:1.05fr .95fr;border-radius:22px;overflow:hidden;background:${p.superficie};border:1px solid ${p.borda}}
.banner-txt{padding:42px 38px;display:flex;flex-direction:column;justify-content:center}
.banner-txt small{font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${p.destaque}}
.banner-txt h1{font-family:${p.fonteTitulo};font-size:clamp(30px,4.2vw,48px);line-height:1.05;margin-top:10px}
.banner-txt p{margin-top:12px;color:${p.suave};font-size:15px}
.btn-shop{display:inline-flex;align-items:center;gap:8px;margin-top:22px;padding:13px 24px;border-radius:10px;background:${p.destaque};color:${p.destaqueTexto};font-weight:800;align-self:flex-start}
.banner-vis{min-height:340px;background:${p.bg}}
.banner-vis img{width:100%;height:100%;object-fit:cover;display:block}
.trust{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
.trust div{padding:14px 18px;border-radius:14px;background:${p.superficie};border:1px solid ${p.borda};display:flex;align-items:center;justify-content:space-between;font-size:13.5px}
.trust strong{color:${p.destaque};font-size:16px}
.sec-t{margin-top:38px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:baseline}
.sec-t h2{font-family:${p.fonteTitulo};font-size:27px}
.prod-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.prod{border-radius:16px;overflow:hidden;background:${p.superficie};border:1px solid ${p.borda};display:flex;flex-direction:column}
.prod-img{height:155px;position:relative;overflow:hidden;background:${p.bg}}
.prod-img img{width:100%;height:100%;object-fit:cover;display:block;filter:brightness(.92)}
.prod-badge{position:absolute;top:10px;left:10px;padding:4px 10px;border-radius:99px;background:${p.destaque};color:${p.destaqueTexto};font-size:10.5px;font-weight:800;text-transform:uppercase}
.prod-body{padding:16px;display:flex;flex-direction:column;gap:7px;flex:1}
.prod-body h3{font-size:16px;font-weight:800}
.prod-body p{font-size:12.8px;color:${p.suave}}
.prod-price{margin-top:auto;padding-top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px}
.prod-price strong{font-size:18px;font-weight:900;color:${p.destaque}}
.prod-buy{padding:8px 12px;border-radius:8px;background:${p.texto};color:${p.bg};font-size:12px;font-weight:800}
.foot{margin-top:44px;padding:26px 24px;border-top:1px solid ${p.borda};text-align:center;font-size:13px;color:${p.suave}}
@media(max-width:960px){.prod-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:760px){.cats{display:none}.banner,.trust,.prod-grid{grid-template-columns:1fr}.banner-txt{padding:26px}}
</style></head><body>
<div class="promo">✦ ${esc(t.seloHero)} · {{nome}} · Pedido rápido pelo WhatsApp · ★ {{nota}} no Google</div>
<header class="nav"><div class="nav-in"><div class="brand">{{nome}}</div><nav class="cats"><a href="#vitrine">Destaques</a><a href="#vitrine">Mais Pedidos</a><a href="#vitrine">Combos</a></nav><a class="bag" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir agora</a></div></header>
<main class="wrap">
  <section class="banner">
    <div class="banner-txt">
      <small>${esc(t.categoria)} · {{cidade}}</small>
      <h1>${esc(t.tituloHero)}</h1>
      <p>${esc(t.subHero)}</p>
      <a class="btn-shop" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
    </div>
    <div class="banner-vis"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <div class="trust">${t.metricas.map((m) => `<div><span>${esc(m.rotulo)}</span><strong>${esc(m.num)}</strong></div>`).join("")}</div>
  <div class="sec-t" id="vitrine"><h2>Vitrine &amp; Opções em Destaque</h2><span style="font-size:13px;color:${p.suave}">Atendimento imediato em {{cidade}}</span></div>
  <section class="prod-grid">
    ${t.cards
      .map(
        (c) => `<article class="prod">
      <div class="prod-img"><img src="{{foto}}" alt="${esc(c.titulo)}"/><span class="prod-badge">${esc(c.tag)}</span></div>
      <div class="prod-body">
        <h3>${esc(c.titulo)}</h3>
        <p>${esc(c.desc)}</p>
        <div class="prod-price"><strong>${esc(c.meta || "Consulte")}</strong><a class="prod-buy" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir</a></div>
      </div>
    </article>`,
      )
      .join("")}
  </section>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · “${esc(t.depoimento.texto)}” — ${esc(t.depoimento.autor)}<br/><span style="opacity:.7">Site criado por Metazito</span></footer>
</body></html>`;
}

function renderRevista(t: TemaRender): string {
  const p = t.paleta;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Edição Digital</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};line-height:1.58}
a{color:inherit;text-decoration:none}
.mast{max-width:1160px;margin:0 auto;padding:24px 24px 18px;border-bottom:3px double ${p.borda};text-align:center}
.mast-top{display:flex;justify-content:space-between;font-size:11.5px;text-transform:uppercase;letter-spacing:.12em;color:${p.suave};margin-bottom:10px}
.mast h1{font-family:${p.fonteTitulo};font-size:clamp(36px,5.4vw,62px);font-weight:800;letter-spacing:-.02em;line-height:1}
.mast-sub{margin-top:8px;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;color:${p.destaque};font-weight:700}
.wrap{max-width:1160px;margin:0 auto;padding:30px 24px}
.ed-grid{display:grid;grid-template-columns:1.5fr 1fr;gap:32px;align-items:start}
.lead-art{padding-right:26px;border-right:1px solid ${p.borda}}
.lead-cover{height:340px;border-radius:12px;overflow:hidden;border:1px solid ${p.borda};background:${p.superficie}}
.lead-cover img{width:100%;height:100%;object-fit:cover;display:block}
.kicker{display:inline-block;margin-top:16px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${p.destaque}}
.lead-art h2{font-family:${p.fonteTitulo};font-size:clamp(26px,3vw,36px);line-height:1.12;margin-top:8px}
.lead-art p{margin-top:12px;color:${p.suave};font-size:15.5px}
.trend h3{font-size:12px;font-weight:900;letter-spacing:.14em;text-transform:uppercase;color:${p.destaque};padding-bottom:10px;border-bottom:2px solid ${p.destaque}}
.t-item{padding:16px 0;border-bottom:1px solid ${p.borda};display:grid;grid-template-columns:36px 1fr;gap:12px}
.t-num{font-family:${p.fonteTitulo};font-size:24px;font-weight:800;color:${p.destaque};line-height:1}
.t-item h4{font-family:${p.fonteTitulo};font-size:17.5px;line-height:1.25}
.t-item p{font-size:13px;color:${p.suave};margin-top:4px}
.news-bar{margin-top:38px;padding:28px;border-radius:16px;background:${p.superficie};border:1px solid ${p.borda};display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.news-bar a{padding:13px 24px;border-radius:99px;background:${p.destaque};color:${p.destaqueTexto};font-weight:800;font-size:14px}
.foot{max-width:1160px;margin:24px auto 0;padding:22px 24px;border-top:1px solid ${p.borda};display:flex;justify-content:space-between;font-size:12.5px;color:${p.suave}}
@media(max-width:840px){.ed-grid{grid-template-columns:1fr}.lead-art{padding-right:0;border-right:none}}
</style></head><body>
<header class="mast">
  <div class="mast-top"><span>{{cidade}}</span><span>★ {{nota}} · {{avaliacoes}} avaliações</span></div>
  <h1>{{nome}}</h1>
  <div class="mast-sub">${esc(t.seloHero)}</div>
</header>
<main class="wrap">
  <div class="ed-grid">
    <article class="lead-art">
      <div class="lead-cover"><img src="{{foto}}" alt="{{nome}}"/></div>
      <span class="kicker">Destaque · ${esc(t.categoria)}</span>
      <h2>${esc(t.tituloHero)}</h2>
      <p>${esc(t.subHero)}</p>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:16px;font-weight:800;color:${p.destaque}">${esc(t.ctaTexto)} →</a>
    </article>
    <aside class="trend">
      <h3>Principais Destaques</h3>
      ${t.cards.map((c, i) => `<div class="t-item"><span class="t-num">0${i + 1}</span><div><div style="font-size:11px;font-weight:700;color:${p.suave};text-transform:uppercase">${esc(c.tag)} ${c.meta ? `· ${esc(c.meta)}` : ""}</div><h4>${esc(c.titulo)}</h4><p>${esc(c.desc)}</p></div></div>`).join("")}
    </aside>
  </div>
  <section class="news-bar">
    <div><strong style="font-size:18px">Fale diretamente com {{nome}}</strong><p style="font-size:14px;color:${p.suave};margin-top:4px">“${esc(t.depoimento.texto)}” — ${esc(t.depoimento.autor)}</p></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
  </section>
</main>
<footer class="foot"><span>{{nome}} · {{endereco}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</body></html>`;
}

function renderClinica(t: TemaRender): string {
  const p = t.paleta;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};line-height:1.56}
a{color:inherit;text-decoration:none}
.topbar{background:${p.destaque};color:${p.destaqueTexto};font-size:12.5px;padding:8px 24px}
.topbar-in,.wrap{max-width:1140px;margin:0 auto}
.topbar-in{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-weight:700}
.nav{background:${p.superficie};border-bottom:1px solid ${p.borda};padding:15px 24px}
.nav-in{max-width:1140px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.brand{font-family:${p.fonteTitulo};font-size:21px;font-weight:800}
.hero{padding:44px 24px}
.hero-g{max-width:1140px;margin:0 auto;display:grid;grid-template-columns:1.12fr .88fr;gap:34px;align-items:center}
.pill{display:inline-block;padding:6px 14px;border-radius:99px;background:${p.destaque}1a;color:${p.destaque};font-size:12px;font-weight:800}
.h1{font-family:${p.fonteTitulo};font-size:clamp(32px,4.4vw,50px);line-height:1.06;margin-top:14px}
.lead{margin-top:12px;color:${p.suave};font-size:15.5px;max-width:52ch}
.ag-card{background:${p.superficie};border:1px solid ${p.borda};border-radius:22px;padding:24px;box-shadow:0 20px 50px rgba(15,23,42,.08)}
.ag-foto{height:175px;border-radius:14px;overflow:hidden;margin-bottom:16px;background:${p.bg}}
.ag-foto img{width:100%;height:100%;object-fit:cover;display:block}
.ag-card h3{font-size:17.5px;font-weight:800}
.ag-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.ag-opt{padding:9px 12px;border-radius:10px;border:1px solid ${p.borda};font-size:12.5px;font-weight:600;background:${p.bg}}
.ag-btn{display:block;text-align:center;margin-top:14px;padding:13px;border-radius:12px;background:${p.destaque};color:${p.destaqueTexto};font-weight:800;font-size:14.5px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:38px}
.step{padding:20px;border-radius:16px;background:${p.superficie};border:1px solid ${p.borda}}
.step-n{width:32px;height:32px;border-radius:99px;background:${p.destaque};color:${p.destaqueTexto};display:grid;place-items:center;font-weight:800;font-size:12.5px;margin-bottom:10px}
.step h4{font-size:15.5px;font-weight:800}
.step p{margin-top:6px;font-size:13.2px;color:${p.suave}}
.review-band{margin-top:34px;padding:26px 30px;border-radius:20px;background:${p.superficie};border:1px solid ${p.borda};display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.foot{margin-top:42px;padding:24px;border-top:1px solid ${p.borda};text-align:center;font-size:13px;color:${p.suave}}
@media(max-width:860px){.hero-g,.steps{grid-template-columns:1fr}}
</style></head><body>
<div class="topbar"><div class="topbar-in"><span>📍 {{endereco}} · {{cidade}}</span><span>★ {{nota}} no Google ({{avaliacoes}} avaliações)</span></div></div>
<header class="nav"><div class="nav-in"><div class="brand">{{nome}}</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="font-weight:800;color:${p.destaque};font-size:14px">Agendar pelo WhatsApp →</a></div></header>
<section class="hero">
  <div class="hero-g">
    <div>
      <span class="pill">${esc(t.seloHero)}</span>
      <h1 class="h1">${esc(t.tituloHero)}</h1>
      <p class="lead">${esc(t.subHero)}</p>
      <div style="display:flex;gap:24px;margin-top:24px;flex-wrap:wrap">
        ${t.metricas.map((m) => `<div><strong style="display:block;font-size:24px;color:${p.destaque}">${esc(m.num)}</strong><span style="font-size:12.5px;color:${p.suave}">${esc(m.rotulo)}</span></div>`).join("")}
      </div>
    </div>
    <aside class="ag-card">
      <div class="ag-foto"><img src="{{foto}}" alt="{{nome}}"/></div>
      <h3>Agendamento Rápido</h3>
      <p style="font-size:12.5px;color:${p.suave};margin-top:2px">Escolha o serviço e confirme direto no WhatsApp:</p>
      <div class="ag-opts">${t.cards.slice(0, 4).map((c) => `<div class="ag-opt">${esc(c.tag)}</div>`).join("")}</div>
      <a class="ag-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
    </aside>
  </div>
  <div class="wrap">
    <div class="steps">${t.cards.map((c, i) => `<article class="step"><div class="step-n">0${i + 1}</div><h4>${esc(c.titulo)}</h4><p>${esc(c.desc)}</p></article>`).join("")}</div>
    <div class="review-band">
      <div><div style="color:#f59e0b;font-size:18px">★★★★★</div><p style="font-family:${p.fonteTitulo};font-size:19px;margin-top:4px">“${esc(t.depoimento.texto)}”</p><span style="font-size:13px;color:${p.suave}">— ${esc(t.depoimento.autor)}</span></div>
      <a class="ag-btn" style="margin:0;padding:13px 24px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Falar agora</a>
    </div>
  </div>
</section>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

function renderBrutalist(t: TemaRender): string {
  const p = t.paleta;
  const escuro = /^#(0|1|2)/i.test(p.bg);
  const ink = escuro ? "#ffffff" : "#09090b";
  const bordaForte = escuro ? p.destaque : "#09090b";
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};line-height:1.45}
a{color:inherit;text-decoration:none}
.poster{max-width:1180px;margin:18px auto;border:3px solid ${bordaForte};background:${p.superficie};box-shadow:9px 9px 0 ${bordaForte}}
.p-bar{display:flex;justify-content:space-between;align-items:center;padding:14px 26px;border-bottom:3px solid ${bordaForte};font-weight:900;text-transform:uppercase;letter-spacing:.06em;font-size:13px}
.p-hero{display:grid;grid-template-columns:1.32fr .68fr;border-bottom:3px solid ${bordaForte}}
.p-hero-l{padding:40px 34px;border-right:3px solid ${bordaForte}}
.p-badge{display:inline-block;padding:6px 12px;background:${p.destaque};color:${p.destaqueTexto};border:2px solid ${bordaForte};font-size:11.5px;font-weight:900;text-transform:uppercase}
.p-h1{font-family:${p.fonteTitulo};font-size:clamp(38px,5.8vw,70px);line-height:.95;font-weight:900;text-transform:uppercase;margin-top:14px;letter-spacing:-.03em}
.p-hero-r{padding:24px;background:${p.destaque};color:${p.destaqueTexto};display:flex;flex-direction:column;justify-content:space-between}
.p-foto{height:210px;border:3px solid #09090b;overflow:hidden;background:#09090b}
.p-foto img{width:100%;height:100%;object-fit:cover;display:block}
.p-btn{display:block;text-align:center;margin-top:14px;padding:14px;background:#09090b;color:#fff;font-weight:900;text-transform:uppercase;letter-spacing:.06em;border:2px solid #09090b}
.p-stats{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:3px solid ${bordaForte}}
.p-stats div{padding:20px 26px;border-right:3px solid ${bordaForte}}
.p-stats div:last-child{border-right:none}
.p-stats strong{display:block;font-family:${p.fonteTitulo};font-size:30px;font-weight:900;color:${p.destaque}}
.p-stats span{font-size:12px;font-weight:700;text-transform:uppercase;color:${p.suave}}
.p-row{display:grid;grid-template-columns:86px 1fr 170px;align-items:center;gap:18px;padding:22px 28px;border-bottom:2px solid ${bordaForte}}
.p-idx{font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:800;color:${p.destaque}}
.p-row h3{font-family:${p.fonteTitulo};font-size:21px;text-transform:uppercase;font-weight:800}
.p-row p{font-size:14px;color:${p.suave};margin-top:4px}
.p-go{display:inline-block;text-align:center;padding:10px 14px;border:2px solid ${ink};font-weight:900;font-size:12px;text-transform:uppercase}
.p-foot{padding:22px 28px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13px;font-weight:700}
@media(max-width:840px){.poster{margin:10px}.p-hero,.p-stats,.p-row{grid-template-columns:1fr}.p-hero-l,.p-stats div{border-right:none;border-bottom:3px solid ${bordaForte}}}
</style></head><body>
<div class="poster">
  <header class="p-bar"><span>{{nome}}</span><span>★ {{nota}} · {{cidade}}</span><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${p.destaque}">WhatsApp ↗</a></header>
  <section class="p-hero">
    <div class="p-hero-l">
      <span class="p-badge">${esc(t.seloHero)}</span>
      <h1 class="p-h1">{{nome}}</h1>
      <p style="margin-top:14px;font-size:18px;font-weight:700">${esc(t.tituloHero)}</p>
      <p style="margin-top:8px;color:${p.suave};font-size:15px">${esc(t.subHero)}</p>
    </div>
    <div class="p-hero-r">
      <div class="p-foto"><img src="{{foto}}" alt="{{nome}}"/></div>
      <div>
        <div style="margin-top:12px;font-size:13px;font-weight:800">“${esc(t.depoimento.texto)}” — ${esc(t.depoimento.autor)}</div>
        <a class="p-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
      </div>
    </div>
  </section>
  <section class="p-stats">${t.metricas.map((m) => `<div><strong>${esc(m.num)}</strong><span>${esc(m.rotulo)}</span></div>`).join("")}</section>
  <section>${t.cards.map((c, i) => `<div class="p-row"><span class="p-idx">0${i + 1}</span><div><div style="font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${p.destaque}">${esc(c.tag)}</div><h3>${esc(c.titulo)}</h3><p>${esc(c.desc)}</p></div><a class="p-go" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(c.meta || "Solicitar ↗")}</a></div>`).join("")}</section>
  <footer class="p-foot"><span>{{nome}} · {{endereco}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

function renderBentoSaas(t: TemaRender): string {
  const p = t.paleta;
  const escuro = /^#(0|1|2)/i.test(p.bg);
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:radial-gradient(860px 380px at 50% -6%,${p.destaque}32,transparent 65%),${p.bg};color:${p.texto};line-height:1.55}
a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center}
.pill-nav{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:99px;background:${p.superficie};border:1px solid ${p.borda};font-weight:800;font-size:14px}
.dot{width:9px;height:9px;border-radius:99px;background:${p.destaque};box-shadow:0 0 12px ${p.destaque}}
.hero{text-align:center;padding:34px 0 32px}
.kicker{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;border:1px solid ${p.destaque}55;background:${p.destaque}18;color:${p.destaque};font-family:'JetBrains Mono',monospace;font-size:11.5px;font-weight:700}
.h1{font-family:${p.fonteTitulo};font-size:clamp(34px,5vw,60px);line-height:1.04;font-weight:800;letter-spacing:-.035em;margin-top:14px}
.lead{max-width:58ch;margin:12px auto 0;color:${p.suave};font-size:16px}
.btns{display:flex;justify-content:center;gap:12px;margin-top:20px;flex-wrap:wrap}
.btn-p{padding:12px 24px;border-radius:12px;background:${p.destaque};color:${p.destaqueTexto};font-weight:800;font-size:14.5px;box-shadow:0 0 26px ${p.destaque}44}
.btn-s{padding:12px 22px;border-radius:12px;background:${p.superficie};border:1px solid ${p.borda};font-weight:700;font-size:14.5px}
.win{margin-top:30px;border-radius:20px;background:${p.superficie};border:1px solid ${p.borda};overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,${escuro ? ".55" : ".1"})}
.win-bar{padding:11px 18px;border-bottom:1px solid ${p.borda};display:flex;align-items:center;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:11.5px;color:${p.suave}}
.dots{display:flex;gap:6px}.dots i{width:10px;height:10px;border-radius:99px;background:${p.borda};display:block}
.win-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:18px;padding:20px;align-items:center}
.win-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.kpi{padding:14px;border-radius:14px;background:${p.bg};border:1px solid ${p.borda};text-align:left}
.kpi strong{display:block;font-size:22px;font-weight:900;color:${p.destaque}}
.kpi span{font-size:11.5px;color:${p.suave}}
.win-foto{height:200px;border-radius:14px;overflow:hidden;border:1px solid ${p.borda};background:${p.bg}}
.win-foto img{width:100%;height:100%;object-fit:cover;display:block}
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:16px;margin-top:24px}
.b-card{padding:24px;border-radius:18px;background:${p.superficie};border:1px solid ${p.borda};grid-column:span 3}
.b-card:nth-child(1){grid-column:span 4}.b-card:nth-child(2){grid-column:span 2}.b-card:nth-child(3){grid-column:span 2}.b-card:nth-child(4){grid-column:span 4}
.b-card small{font-family:'JetBrains Mono',monospace;font-size:11px;color:${p.destaque};font-weight:700;text-transform:uppercase}
.b-card h3{font-family:${p.fonteTitulo};font-size:20px;margin-top:8px}
.b-card p{font-size:13.8px;color:${p.suave};margin-top:6px}
.foot{margin-top:40px;padding:24px 0;border-top:1px solid ${p.borda};display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13px;color:${p.suave}}
@media(max-width:840px){.win-grid,.win-kpis{grid-template-columns:1fr}.b-card,.b-card:nth-child(n){grid-column:span 6}}
</style></head><body>
<div class="wrap">
  <header class="nav">
    <div class="pill-nav"><span class="dot"></span>{{nome}}</div>
    <a class="btn-p" style="padding:9px 18px;font-size:13px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">WhatsApp</a>
  </header>
  <section class="hero">
    <span class="kicker">● ${esc(t.seloHero)} · {{cidade}}</span>
    <h1 class="h1">${esc(t.tituloHero)}</h1>
    <p class="lead">${esc(t.subHero)}</p>
    <div class="btns">
      <a class="btn-p" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
      <a class="btn-s" href="#bento">Ver diferenciais</a>
    </div>
    <div class="win">
      <div class="win-bar"><span class="dots"><i></i><i></i><i></i></span><span>{{nome}} · ★ {{nota}} ({{avaliacoes}} avaliações)</span></div>
      <div class="win-grid">
        <div class="win-kpis">${t.metricas.map((m) => `<div class="kpi"><strong>${esc(m.num)}</strong><span>${esc(m.rotulo)}</span></div>`).join("")}</div>
        <div class="win-foto"><img src="{{foto}}" alt="{{nome}}"/></div>
      </div>
    </div>
  </section>
  <section class="bento" id="bento">${t.cards.map((c) => `<article class="b-card"><small>${esc(c.tag)}</small><h3>${esc(c.titulo)}</h3><p>${esc(c.desc)}</p></article>`).join("")}</section>
  <footer class="foot"><span><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · “${esc(t.depoimento.texto)}”</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

function renderFrames(t: TemaRender): string {
  const p = t.paleta;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>${FONTES_LINK}
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;background:${p.bg};color:${p.texto};padding:16px;line-height:1.58}
a{color:inherit;text-decoration:none}
.frame-outer{max-width:1160px;margin:0 auto;border:1px solid ${p.borda};background:${p.superficie};padding:24px 40px 36px}
.top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding-bottom:18px;border-bottom:1px solid ${p.borda};font-size:12.5px;color:${p.suave}}
.top-brand{font-family:${p.fonteTitulo};font-size:24px;font-weight:700;color:${p.texto};letter-spacing:.03em}
.hero{text-align:center;padding:38px 0 28px}
.hero small{font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:${p.destaque};font-weight:700}
.hero h1{font-family:${p.fonteTitulo};font-size:clamp(34px,4.8vw,56px);line-height:1.06;font-weight:700;margin-top:10px}
.hero p{max-width:54ch;margin:12px auto 0;color:${p.suave};font-size:15.5px}
.triptych{display:grid;grid-template-columns:1fr 1.35fr 1fr;gap:16px;margin-top:30px;align-items:end}
.arch{border-radius:160px 160px 16px 16px;overflow:hidden;border:1px solid ${p.borda};height:240px;position:relative;background:${p.bg}}
.arch.mid{height:300px}
.arch img{width:100%;height:100%;object-fit:cover;display:block}
.arch-cap{position:absolute;inset:auto 12px 12px;padding:8px 12px;border-radius:10px;background:rgba(10,12,16,.76);color:#fff;font-size:11.5px;font-weight:700;backdrop-filter:blur(6px)}
.list-sec{margin-top:40px;display:grid;grid-template-columns:repeat(2,1fr);gap:22px;padding-top:32px;border-top:1px solid ${p.borda}}
.item{padding:18px 0;border-bottom:1px solid ${p.borda}}
.item-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.item h3{font-family:${p.fonteTitulo};font-size:21px}
.item span{font-size:12.5px;font-weight:700;color:${p.destaque}}
.item p{font-size:14px;color:${p.suave};margin-top:6px}
.concierge{margin-top:36px;padding:28px 32px;border:1px solid ${p.destaque}55;background:${p.bg};display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
.concierge a{padding:13px 26px;background:${p.destaque};color:${p.destaqueTexto};font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.foot{margin-top:26px;display:flex;justify-content:space-between;font-size:12.5px;color:${p.suave};flex-wrap:wrap;gap:10px}
@media(max-width:820px){.frame-outer{padding:16px}.top{grid-template-columns:1fr;text-align:center;gap:8px}.triptych,.list-sec{grid-template-columns:1fr}.arch,.arch.mid{height:210px;border-radius:18px}}
</style></head><body>
<div class="frame-outer">
  <header class="top">
    <span>{{cidade}}</span>
    <span class="top-brand">{{nome}}</span>
    <span style="text-align:right"><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${p.destaque};font-weight:700">WhatsApp · ★ {{nota}}</a></span>
  </header>
  <section class="hero">
    <small>${esc(t.seloHero)}</small>
    <h1>${esc(t.tituloHero)}</h1>
    <p>${esc(t.subHero)}</p>
    <div class="triptych">
      <div class="arch"><img src="{{foto}}" alt="${esc(t.cards[0]?.titulo || t.categoria)}" style="filter:saturate(.85)"/><div class="arch-cap">${esc(t.metricas[0]?.num || "★")} · ${esc(t.metricas[0]?.rotulo || "")}</div></div>
      <div class="arch mid"><img src="{{foto}}" alt="{{nome}}"/><div class="arch-cap">★ {{nota}} · {{avaliacoes}} avaliações</div></div>
      <div class="arch"><img src="{{foto}}" alt="${esc(t.cards[1]?.titulo || t.categoria)}" style="filter:contrast(1.06)"/><div class="arch-cap">${esc(t.metricas[1]?.num || "VIP")} · ${esc(t.metricas[1]?.rotulo || "")}</div></div>
    </div>
  </section>
  <section class="list-sec">${t.cards.map((c) => `<article class="item"><div class="item-h"><h3>${esc(c.titulo)}</h3><span>${esc(c.meta || c.tag)}</span></div><p>${esc(c.desc)}</p></article>`).join("")}</section>
  <section class="concierge">
    <div><strong style="font-family:${p.fonteTitulo};font-size:21px">“${esc(t.depoimento.texto)}”</strong><div style="font-size:13px;color:${p.suave};margin-top:4px">${esc(t.depoimento.autor)} · {{endereco}} · {{cidade}}</div></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)}</a>
  </section>
  <footer class="foot"><span>{{nome}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

function renderPorArquitetura(t: TemaRender): string {
  switch (t.arq) {
    case "cinema":
      return renderCinema(t);
    case "sidebar":
      return renderSidebar(t);
    case "loja":
      return renderLoja(t);
    case "revista":
      return renderRevista(t);
    case "clinica":
      return renderClinica(t);
    case "brutalist":
      return renderBrutalist(t);
    case "bento-saas":
      return renderBentoSaas(t);
    case "frames":
      return renderFrames(t);
  }
}

// ===========================================================================
// 26 CATEGORIAS × 3 ARQUITETURAS COMPLETAMENTE DIFERENTES = 78 MODELOS ÚNICOS
// ===========================================================================
const NICHOS: NichoPack[] = [
  {
    categoria: "Academia & Fitness",
    slugBase: "academia",
    foto: "/modelos-fotos/academia.jpg",
    marcaExemplo: "Pulse Fit Studio",
    cidade: "Tubarão, SC",
    endereco: "Av. Patrício Lima, 640",
    nota: "4,9",
    avaliacoes: "320",
    selo: "Performance & Saúde",
    tituloHero: "Treino inteligente, estrutura completa e acompanhamento real.",
    subHero: "Agende sua aula experimental gratuita pelo WhatsApp e conheça planos sem fidelidade.",
    ctaTexto: "Agendar aula grátis",
    metricas: [{ num: "06h–22h", rotulo: "horário amplo" }, { num: "CREF", rotulo: "professores" }, { num: "Grátis", rotulo: "avaliação" }],
    cards: [
      { tag: "Musculação", titulo: "Equipamentos de Última Geração", desc: "Treino periodizado para hipertrofia, força ou saúde.", meta: "R$ 119/mês" },
      { tag: "Coletivas", titulo: "Funcional, Cross & Spinning", desc: "Turmas energéticas que mantêm sua constância lá em cima.", meta: "Incluso" },
      { tag: "Personal", titulo: "Acompanhamento Individual", desc: "Avaliação física e evolução medida a cada 30 dias.", meta: "VIP" },
      { tag: "Planos", titulo: "Mensal, Semestral & Casal", desc: "Condições acessíveis e matrícula rápida pelo WhatsApp.", meta: "Sem multa" },
    ],
    depoimento: { texto: "Professores realmente acompanham o treino e os aparelhos são novíssimos!", autor: "Diego Santos" },
    variantes: [
      { sufixoNome: "Pôster Dark Energia", arq: "brutalist", paleta: P.darkLime },
      { sufixoNome: "Agendamento Experimental", arq: "clinica", paleta: P.cleanBlue },
      { sufixoNome: "Web App Planos & Treinos", arq: "bento-saas", paleta: P.obsidianOrange },
    ],
  },
  {
    categoria: "Agência de Sites & Marketing",
    slugBase: "agencia",
    foto: "/modelos-fotos/negocios.jpg",
    marcaExemplo: "Metazito Digital",
    cidade: "Criciúma, SC",
    endereco: "Centro Empresarial",
    nota: "5,0",
    avaliacoes: "136",
    selo: "Marketing, Sites & IA",
    tituloHero: "Presença digital rápida, Google Maps no topo e automação com IA.",
    subHero: "Páginas de alta conversão, tráfego pago inteligente e relatórios mensais de retorno real.",
    ctaTexto: "Solicitar diagnóstico",
    metricas: [{ num: "48h", rotulo: "site no ar" }, { num: "4,8×", rotulo: "ROAS médio" }, { num: "120+", rotulo: "empresas" }],
    cards: [
      { tag: "Web", titulo: "Site Express + Cartão Digital", desc: "Estrutura ultra-rápida no celular conectada ao WhatsApp.", meta: "48h" },
      { tag: "Google", titulo: "Google Meu Negócio & IA", desc: "Sua empresa recomendada no Google Maps e no ChatGPT.", meta: "Top 3" },
      { tag: "Tráfego", titulo: "Meta Ads & Google Ads", desc: "Campanhas orientadas a lucro real e contatos qualificados.", meta: "Escala" },
      { tag: "Dados", titulo: "Relatório Mensal de Cliques", desc: "Acompanhe acessos, rotas e contatos reais todo mês.", meta: "Mensal" },
    ],
    depoimento: { texto: "Triplicamos os agendamentos pelo WhatsApp em menos de 45 dias!", autor: "Bruno Carvalho" },
    variantes: [
      { sufixoNome: "Bento Obsidian Web App", arq: "bento-saas", paleta: P.obsidianOrange },
      { sufixoNome: "Pôster Neo-Brutalist", arq: "brutalist", paleta: P.brutalYellow },
      { sufixoNome: "Estúdio Lateral Roxo", arq: "sidebar", paleta: P.purpleSoft },
    ],
  },
  {
    categoria: "Agência de Viagens & Turismo",
    slugBase: "viagens",
    foto: "/modelos-fotos/hotelaria.jpg",
    marcaExemplo: "Horizonte Turismo",
    cidade: "Florianópolis, SC",
    endereco: "Av. Beira-Mar Norte, 1400",
    nota: "4,9",
    avaliacoes: "285",
    selo: "Roteiros & Experiências",
    tituloHero: "Viagens planejadas do embarque ao retorno com suporte 24h.",
    subHero: "Passagens, resorts, cruzeiros e roteiros personalizados com parcelas que cabem no bolso.",
    ctaTexto: "Cotar minha viagem",
    metricas: [{ num: "12×", rotulo: "sem juros" }, { num: "24h", rotulo: "suporte WhatsApp" }, { num: "80+", rotulo: "destinos" }],
    cards: [
      { tag: "Nacional", titulo: "Nordeste & Resorts All-Inclusive", desc: "Aéreo + hotel + transfer com tarifas negociadas.", meta: "10× R$ 289" },
      { tag: "Europa", titulo: "Roteiros Personalizados", desc: "Itinerários dia a dia com seguro e passeios guiados.", meta: "Sob medida" },
      { tag: "Cruzeiros", titulo: "Temporada Costa Brasileira", desc: "Cabines com varanda e pensão completa.", meta: "12× R$ 340" },
      { tag: "Corporativo", titulo: "Viagens Empresariais", desc: "Emissão ágil e gestão de despesas para equipes.", meta: "B2B" },
    ],
    depoimento: { texto: "Cuidaram de cada detalhe da nossa lua de mel, inclusive suporte na conexão!", autor: "Camila & João" },
    variantes: [
      { sufixoNome: "Cinema Destinos", arq: "cinema", paleta: P.darkCyan },
      { sufixoNome: "Vitrine de Pacotes", arq: "loja", paleta: P.cleanBlue },
      { sufixoNome: "Roteiros Editorial", arq: "frames", paleta: P.creamGold },
    ],
  },
  {
    categoria: "Arquitetura & Interiores",
    slugBase: "arquitetura",
    foto: "/modelos-fotos/imobiliaria.jpg",
    marcaExemplo: "Linha Pura Arquitetura",
    cidade: "Florianópolis, SC",
    endereco: "Centro · Florianópolis",
    nota: "5,0",
    avaliacoes: "69",
    selo: "Arquitetura Contemporânea",
    tituloHero: "Espaços funcionais, luz natural e estética pensada para durar.",
    subHero: "Projetos residenciais, comerciais e acompanhamento completo de obra em 3D realista.",
    ctaTexto: "Solicitar proposta",
    metricas: [{ num: "CAU", rotulo: "registro ativo" }, { num: "3D", rotulo: "imagens reais" }, { num: "Obra", rotulo: "gestão total" }],
    cards: [
      { tag: "Residencial", titulo: "Casas & Apartamentos Autorais", desc: "Plantas inteligentes que valorizam luz e conforto." },
      { tag: "Comercial", titulo: "Clínicas, Lojas & Escritórios", desc: "Ambientes que elevam a percepção de marca." },
      { tag: "Interiores", titulo: "Marcenaria & Iluminação", desc: "Detalhamento completo pronto para execução sem erro." },
      { tag: "Turnkey", titulo: "Acompanhamento de Obra", desc: "Cronograma controlado e curadoria de fornecedores." },
    ],
    depoimento: { texto: "O projeto da nossa clínica ficou surreal! Cada centímetro muito bem aproveitado.", autor: "Dra. Renata Lima" },
    variantes: [
      { sufixoNome: "Estúdio Lateral Minimal", arq: "sidebar", paleta: P.minimalMono },
      { sufixoNome: "Molduras Editorial", arq: "frames", paleta: P.creamGold },
      { sufixoNome: "Cinema Arquitetônico", arq: "cinema", paleta: P.darkGold },
    ],
  },
  {
    categoria: "Automotivo & Mecânica",
    slugBase: "automotivo",
    foto: "/modelos-fotos/automotivo.jpg",
    marcaExemplo: "Apex Auto Center",
    cidade: "Tubarão, SC",
    endereco: "Av. Marcolino M. Cabral, 1450",
    nota: "4,9",
    avaliacoes: "198",
    selo: "Centro Automotivo",
    tituloHero: "Diagnóstico preciso, transparência total e cuidado de concessionária.",
    subHero: "Revisão preventiva, mecânica e estética automotiva com fotos das etapas enviadas no WhatsApp.",
    ctaTexto: "Agendar revisão",
    metricas: [{ num: "Scanner", rotulo: "digital 3D" }, { num: "Garantia", rotulo: "peças e serviço" }, { num: "Fotos", rotulo: "no WhatsApp" }],
    cards: [
      { tag: "Revisão", titulo: "Check-list de 40 Itens", desc: "Orçamento detalhado antes de qualquer troca de peça.", meta: "Agendar" },
      { tag: "Mecânica", titulo: "Freios, Suspensão & Motor", desc: "Peças originais para nacionais e importados.", meta: "Garantia" },
      { tag: "Estética", titulo: "Polimento & Vitrificação", desc: "Proteção de pintura e higienização interna completa.", meta: "Premium" },
      { tag: "Express", titulo: "Troca de Óleo com Hora Marcada", desc: "Serviço rápido em 30 minutos sem fila.", meta: "30 min" },
    ],
    depoimento: { texto: "Honestidade rara hoje em dia! Mostraram tudo por vídeo e entregaram no prazo.", autor: "Marcelo Teixeira" },
    variantes: [
      { sufixoNome: "Pôster Dark Pro", arq: "brutalist", paleta: P.darkCrimson },
      { sufixoNome: "Agendamento Revisão", arq: "clinica", paleta: P.cleanBlue },
      { sufixoNome: "Painel Diagnóstico Tech", arq: "bento-saas", paleta: P.obsidianOrange },
    ],
  },
  {
    categoria: "Barbearia",
    slugBase: "barbearia",
    foto: "/modelos-fotos/barbearia.jpg",
    marcaExemplo: "Barbearia Imperial",
    cidade: "Blumenau, SC",
    endereco: "Rua 7 de Setembro, 980",
    nota: "4,9",
    avaliacoes: "294",
    selo: "Tradição & Estilo",
    tituloHero: "Corte preciso, barba na toalha quente e atendimento sem espera.",
    subHero: "Agende seu horário em 10 segundos pelo WhatsApp ou entre para o nosso Clube VIP Mensal.",
    ctaTexto: "Agendar horário",
    metricas: [{ num: "4,9★", rotulo: "no Google" }, { num: "Toalha", rotulo: "quente clássica" }, { num: "Clube", rotulo: "assinatura VIP" }],
    cards: [
      { tag: "Corte", titulo: "Corte Masculino & Degradê", desc: "Acabamento na navalha, visagismo e finalização premium.", meta: "R$ 55" },
      { tag: "Barba", titulo: "Barboterapia Completa", desc: "Toalha quente, óleos essenciais e alinhamento preciso.", meta: "R$ 45" },
      { tag: "Combo", titulo: "Corte + Barba + Sobrancelha", desc: "Visual renovado completo em um único horário.", meta: "R$ 90" },
      { tag: "Clube", titulo: "Plano Mensal Ilimitado", desc: "Mantenha corte e barba sempre em dia por valor fixo.", meta: "R$ 149/mês" },
    ],
    depoimento: { texto: "Melhor degradê da região, ambiente top, café gelado e horário sempre respeitado!", autor: "Matheus Vieira" },
    variantes: [
      { sufixoNome: "Cinema Dark & Ouro", arq: "cinema", paleta: P.darkGold },
      { sufixoNome: "Agendamento Rápido Online", arq: "clinica", paleta: P.warmOrange },
      { sufixoNome: "Barber Club Urbano Bold", arq: "brutalist", paleta: P.darkAmber },
    ],
  },
  {
    categoria: "Beleza & Estética",
    slugBase: "beleza",
    foto: "/modelos-fotos/beleza.jpg",
    marcaExemplo: "Atelier Bella Vita",
    cidade: "Balneário Camboriú, SC",
    endereco: "Av. Brasil, 2450",
    nota: "5,0",
    avaliacoes: "186",
    selo: "Beleza & Autocuidado",
    tituloHero: "Realce sua beleza natural com técnicas atuais e cuidado exclusivo.",
    subHero: "Um espaço acolhedor com profissionais especialistas, linhas profissionais e horário agendado.",
    ctaTexto: "Reservar meu horário",
    metricas: [{ num: "5,0★", rotulo: "avaliações" }, { num: "Premium", rotulo: "linhas pro" }, { num: "VIP", rotulo: "hora marcada" }],
    cards: [
      { tag: "Cabelos", titulo: "Mechas, Cor & Tratamentos", desc: "Iluminação personalizada preservando saúde e brilho.", meta: "Consulte" },
      { tag: "Facial", titulo: "Limpeza & Harmonização", desc: "Protocolos modernos para luminosidade e firmeza.", meta: "R$ 180" },
      { tag: "Olhar", titulo: "Sobrancelhas & Cílios", desc: "Design delicado respeitando a harmonia do seu rosto.", meta: "R$ 85" },
      { tag: "Eventos", titulo: "Maquiagem & Penteado", desc: "Produção de longa duração para dias inesquecíveis.", meta: "Pacotes" },
    ],
    depoimento: { texto: "Saí me sentindo maravilhosa! Atendimento carinhoso, ambiente lindo e resultado impecável.", autor: "Amanda Oliveira" },
    variantes: [
      { sufixoNome: "Molduras Atelier Rosé", arq: "frames", paleta: P.roseAtelier },
      { sufixoNome: "Agendamento de Procedimentos", arq: "clinica", paleta: P.blushShop },
      { sufixoNome: "Vitrine de Pacotes & Combos", arq: "loja", paleta: P.creamGold },
    ],
  },
  {
    categoria: "Blogs & Revistas",
    slugBase: "blogs",
    foto: "/modelos-fotos/portfolio.jpg",
    marcaExemplo: "Caderno Estratégico",
    cidade: "São Paulo, SP",
    endereco: "Edição Online",
    nota: "4,9",
    avaliacoes: "132",
    selo: "Publicação & Conteúdo",
    tituloHero: "Ideias, guias práticos e tendências para quem quer se destacar.",
    subHero: "Leitura agradável no celular, estudos de caso reais e canal direto para parcerias e mentorias.",
    ctaTexto: "Entrar na lista VIP",
    metricas: [{ num: "12k+", rotulo: "leitores/mês" }, { num: "Semanal", rotulo: "novos guias" }, { num: "VIP", rotulo: "WhatsApp" }],
    cards: [
      { tag: "Guia", titulo: "Como transformar visitas em clientes todos os dias", desc: "Presença local, conteúdo e atendimento rápido.", meta: "5 min" },
      { tag: "Tendências", titulo: "O que realmente funciona no digital em 2026", desc: "Buscas locais, Google Maps e inteligência artificial.", meta: "7 min" },
      { tag: "Estudo", titulo: "Marcas locais que dobraram o faturamento", desc: "Lições práticas de posicionamento visual e constância.", meta: "6 min" },
      { tag: "Checklist", titulo: "10 ajustes antes de anunciar online", desc: "Evite desperdício de verba melhorando sua página.", meta: "4 min" },
    ],
    depoimento: { texto: "Leitura leve e direto ao ponto. É a única publicação que eu abro toda semana.", autor: "Thiago Nogueira" },
    variantes: [
      { sufixoNome: "Revista Editorial Clássica", arq: "revista", paleta: P.minimalMono },
      { sufixoNome: "Newsletter Hub Dark", arq: "bento-saas", paleta: P.darkCyan },
      { sufixoNome: "Blog Lateral Minimal", arq: "sidebar", paleta: P.cleanIndigo },
    ],
  },
  {
    categoria: "Cibersegurança",
    slugBase: "ciberseguranca",
    foto: "/modelos-fotos/ciberseguranca.jpg",
    marcaExemplo: "Aegis Cyber Defense",
    cidade: "São Paulo, SP",
    endereco: "Av. Faria Lima, 3400",
    nota: "5,0",
    avaliacoes: "94",
    selo: "SOC 24/7 · ZERO TRUST · LGPD",
    tituloHero: "Proteção ativa contra invasões, ransomware e vazamento de dados.",
    subHero: "Pentest contínuo, monitoramento SOC 24h e adequação completa à LGPD para empresas críticas.",
    ctaTexto: "Solicitar auditoria de risco",
    metricas: [{ num: "99,99%", rotulo: "uptime seguro" }, { num: "<8 min", rotulo: "resposta SOC" }, { num: "ISO 27001", rotulo: "padrão global" }],
    cards: [
      { tag: "SOC 24/7", titulo: "Monitoramento & Resposta a Incidentes", desc: "Detecção em tempo real de ameaças em servidores, cloud e endpoints.", meta: "24/7" },
      { tag: "PENTEST", titulo: "Testes de Invasão & Vulnerabilidades", desc: "Simulação real de ataques com relatório executivo e correção guiada.", meta: "Relatório" },
      { tag: "LGPD", titulo: "Governança & Proteção de Dados", desc: "Adequação jurídica e técnica contra multas e vazamentos.", meta: "Compliance" },
      { tag: "BACKUP", titulo: "Blindagem Anti-Ransomware", desc: "Cópias imutáveis criptografadas com recuperação imediata.", meta: "Zero Trust" },
    ],
    depoimento: { texto: "Identificaram 4 brechas críticas antes de entrarmos em produção. Equipe de altíssimo nível.", autor: "CTO · Grupo Vanguarda" },
    variantes: [
      { sufixoNome: "Web App SOC Dark Cyan", arq: "bento-saas", paleta: P.darkCyan },
      { sufixoNome: "Terminal Lateral Emerald", arq: "sidebar", paleta: P.darkEmerald },
      { sufixoNome: "Pôster Auditoria Swiss", arq: "brutalist", paleta: P.swissRed },
    ],
  },
  {
    categoria: "Clínicas & Médicos",
    slugBase: "medicos",
    foto: "/modelos-fotos/clinica.jpg",
    marcaExemplo: "Instituto Vida Plena",
    cidade: "Londrina, PR",
    endereco: "Av. Higienópolis, 1520",
    nota: "4,9",
    avaliacoes: "230",
    selo: "Saúde & Medicina Integrada",
    tituloHero: "Atendimento humanizado com precisão clínica e agilidade no agendamento.",
    subHero: "Consultas presenciais e telemedicina com foco em prevenção, diagnóstico assertivo e bem-estar.",
    ctaTexto: "Marcar consulta agora",
    metricas: [{ num: "CRM", rotulo: "especialistas" }, { num: "Rápido", rotulo: "horários flexíveis" }, { num: "Completo", rotulo: "exames e retorno" }],
    cards: [
      { tag: "Consulta", titulo: "Avaliação Completa sem Pressa", desc: "Escuta ativa, histórico detalhado e plano terapêutico individualizado." },
      { tag: "Prevenção", titulo: "Check-up Personalizado", desc: "Monitoramento preventivo com orientação clara de exames." },
      { tag: "Telemedicina", titulo: "Atendimento Online Seguro", desc: "Consultas por vídeo com receita digital válida em todo Brasil." },
      { tag: "Estrutura", titulo: "Clínica Moderna e Acessível", desc: "Localização central, estacionamento e ambiente acolhedor." },
    ],
    depoimento: { texto: "Pontualidade, atenção real e explicações fáceis de entender. Recomendo!", autor: "Carlos Eduardo" },
    variantes: [
      { sufixoNome: "Agendamento Humanizado", arq: "clinica", paleta: P.cleanTeal },
      { sufixoNome: "Portal Médico Web App", arq: "bento-saas", paleta: P.cleanBlue },
      { sufixoNome: "Instituto Editorial Luxo", arq: "frames", paleta: P.sageCalm },
    ],
  },
  {
    categoria: "Coach & Mentoria",
    slugBase: "coach",
    foto: "/modelos-fotos/negocios.jpg",
    marcaExemplo: "Mentoria Eleva",
    cidade: "São Paulo, SP",
    endereco: "Atendimento Online & SP",
    nota: "5,0",
    avaliacoes: "118",
    selo: "Mentoria Executiva & Carreira",
    tituloHero: "Clareza estratégica para destravar resultados na vida e nos negócios.",
    subHero: "Acompanhamento individual e em grupo com plano prático de 90 dias focado em execução.",
    ctaTexto: "Aplicar para mentoria",
    metricas: [{ num: "400+", rotulo: "mentorados" }, { num: "90 dias", rotulo: "método prático" }, { num: "5,0★", rotulo: "avaliação" }],
    cards: [
      { tag: "Individual", titulo: "Mentoria 1 a 1 Executiva", desc: "Encontros semanais focados em liderança, vendas e gestão." },
      { tag: "Grupo", titulo: "Mastermind Empresarial", desc: "Troca de alto nível com empresários e plano de metas." },
      { tag: "Carreira", titulo: "Transição & Posicionamento", desc: "Estratégia clara para crescer sua autoridade e renda." },
      { tag: "Palestras", titulo: "Treinamentos In-Company", desc: "Workshops práticos para destravar times comerciais." },
    ],
    depoimento: { texto: "Em 3 meses organizei minha rotina e dobrei meu faturamento mensal.", autor: "Patrícia Nogueira" },
    variantes: [
      { sufixoNome: "Cinema Palco & Autoridade", arq: "cinema", paleta: P.darkGold },
      { sufixoNome: "Editorial Executivo", arq: "frames", paleta: P.creamGold },
      { sufixoNome: "Programa Web App", arq: "bento-saas", paleta: P.darkViolet },
    ],
  },
  {
    categoria: "Contabilidade & Finanças",
    slugBase: "contabilidade",
    foto: "/modelos-fotos/negocios.jpg",
    marcaExemplo: "Exata Contabilidade",
    cidade: "Criciúma, SC",
    endereco: "Rua Cel. Pedro Benedet, 190",
    nota: "4,9",
    avaliacoes: "154",
    selo: "Contabilidade Consultiva",
    tituloHero: "Pague o menor imposto dentro da lei e tenha paz com o seu CNPJ.",
    subHero: "Abertura grátis, planejamento tributário inteligente e atendimento humano direto no WhatsApp.",
    ctaTexto: "Falar com contador",
    metricas: [{ num: "CRC", rotulo: "equipe sênior" }, { num: "0%", rotulo: "burocracia" }, { num: "Economia", rotulo: "tributária real" }],
    cards: [
      { tag: "Abertura", titulo: "Abertura & Migração de CNPJ", desc: "Escolha do CNAE e regime tributário mais econômico." },
      { tag: "Mensal", titulo: "Fiscal, Folha & Impostos", desc: "Guias no prazo com aviso antecipado no WhatsApp." },
      { tag: "Tributário", titulo: "Planejamento Fiscal", desc: "Revisão periódica entre Simples Nacional e Lucro Presumido." },
      { tag: "BPO", titulo: "Gestão Financeira Terceirizada", desc: "Fluxo de caixa e DRE mensal claros para decisões seguras." },
    ],
    depoimento: { texto: "Migrei minha clínica e reduzi os impostos logo no segundo mês. Atendimento nota 10!", autor: "Dr. Fábio Nery" },
    variantes: [
      { sufixoNome: "Web App Contábil Clean", arq: "bento-saas", paleta: P.cleanTeal },
      { sufixoNome: "Consultoria & Abertura CNPJ", arq: "clinica", paleta: P.cleanBlue },
      { sufixoNome: "Assessoria Lateral Dark", arq: "sidebar", paleta: P.darkEmerald },
    ],
  },
  {
    categoria: "Corretor Imobiliário",
    slugBase: "imobiliaria",
    foto: "/modelos-fotos/imobiliaria.jpg",
    marcaExemplo: "Horizonte Imóveis",
    cidade: "Itajaí, SC",
    endereco: "Av. Beira Rio, 1100",
    nota: "4,9",
    avaliacoes: "142",
    selo: "Curadoria Imobiliária",
    tituloHero: "Imóveis exclusivos e assessoria completa do primeiro contato às chaves.",
    subHero: "Selecionamos as melhores oportunidades residenciais e comerciais com total segurança jurídica.",
    ctaTexto: "Falar com especialista",
    metricas: [{ num: "CRECI", rotulo: "certificado" }, { num: "100%", rotulo: "suporte jurídico" }, { num: "Exclusivo", rotulo: "carteira VIP" }],
    cards: [
      { tag: "Alto Padrão", titulo: "Apartamentos Vista Mar", desc: "Plantas amplas com lazer completo e localização nobre.", meta: "A partir R$ 890k" },
      { tag: "Casas", titulo: "Condomínios Fechados", desc: "Segurança 24h, área gourmet e arquitetura contemporânea.", meta: "Pronto p/ morar" },
      { tag: "Investimento", titulo: "Lançamentos na Planta", desc: "Alto potencial de valorização com entrada facilitada.", meta: "Direto construtora" },
      { tag: "Assessoria", titulo: "Financiamento & Escritura", desc: "Aprovação bancária e documentação sem dor de cabeça.", meta: "Completo" },
    ],
    depoimento: { texto: "Encontraram exatamente o imóvel que queríamos e cuidaram de toda a parte burocrática.", autor: "Eduardo & Larissa" },
    variantes: [
      { sufixoNome: "Cinema Alto Padrão", arq: "cinema", paleta: P.darkGold },
      { sufixoNome: "Vitrine de Imóveis", arq: "loja", paleta: P.minimalMono },
      { sufixoNome: "Portal Imobiliário Bento", arq: "bento-saas", paleta: P.cleanBlue },
    ],
  },
  {
    categoria: "Educação & Cursos",
    slugBase: "educacao",
    foto: "/modelos-fotos/portfolio.jpg",
    marcaExemplo: "Instituto Fluir Educação",
    cidade: "Curitiba, PR",
    endereco: "Água Verde · Curitiba",
    nota: "4,9",
    avaliacoes: "218",
    selo: "Matrículas Abertas",
    tituloHero: "Aprendizado prático com método moderno e professores apaixonados.",
    subHero: "Turmas presenciais e ao vivo online com certificado reconhecido e aula demonstrativa gratuita.",
    ctaTexto: "Agendar aula experimental",
    metricas: [{ num: "96%", rotulo: "aprovação" }, { num: "Turmas", rotulo: "reduzidas" }, { num: "Certificado", rotulo: "incluso" }],
    cards: [
      { tag: "Idiomas", titulo: "Inglês & Espanhol na Prática", desc: "Conversação desde o primeiro dia com foco em fluência.", meta: "R$ 199/mês" },
      { tag: "Carreira", titulo: "Cursos Profissionalizantes", desc: "Formação acelerada para entrar rápido no mercado.", meta: "Certificado" },
      { tag: "Online", titulo: "Aulas Ao Vivo + Gravadas", desc: "Estude no seu ritmo com suporte direto do professor.", meta: "Flexível" },
      { tag: "Empresas", titulo: "Treinamento Corporativo", desc: "Capacitação sob medida para equipes locais.", meta: "In-Company" },
    ],
    depoimento: { texto: "Em 6 meses evoluí mais do que em 3 anos de cursos tradicionais!", autor: "Pedro Henrique" },
    variantes: [
      { sufixoNome: "Agendamento Experimental", arq: "clinica", paleta: P.cleanIndigo },
      { sufixoNome: "Vitrine de Cursos", arq: "loja", paleta: P.warmOrange },
      { sufixoNome: "Plataforma EAD Web App", arq: "bento-saas", paleta: P.darkViolet },
    ],
  },
  {
    categoria: "Escritório e Advocacia",
    slugBase: "advocacia",
    foto: "/modelos-fotos/negocios.jpg",
    marcaExemplo: "Monteiro & Associados",
    cidade: "Belo Horizonte, MG",
    endereco: "Av. Afonso Pena, 2100",
    nota: "5,0",
    avaliacoes: "87",
    selo: "Assessoria Jurídica Especializada",
    tituloHero: "Segurança jurídica, rigor técnico e atendimento humano.",
    subHero: "Atuação consultiva e contenciosa pautada pela ética, sigilo absoluto e comunicação clara.",
    ctaTexto: "Agendar consulta jurídica",
    metricas: [{ num: "15 anos", rotulo: "de atuação" }, { num: "OAB", rotulo: "equipe sênior" }, { num: "Nacional", rotulo: "online e local" }],
    cards: [
      { tag: "Empresarial", titulo: "Contratos & Blindagem", desc: "Revisão contratual, societário e gestão preventiva de riscos." },
      { tag: "Cível", titulo: "Patrimônio & Família", desc: "Inventários, partilhas e acordos conduzidos com discrição." },
      { tag: "Trabalhista", titulo: "Defesa & Compliance", desc: "Análise criteriosa de direitos e prevenção de passivos." },
      { tag: "Digital", titulo: "Consultoria por Vídeo", desc: "Atendimento ágil em todo Brasil com acompanhamento no WhatsApp." },
    ],
    depoimento: { texto: "Me explicaram cada detalhe com clareza e conduziram todo o processo com muita segurança.", autor: "Dr. Paulo Henrique" },
    variantes: [
      { sufixoNome: "Frames Quiet Luxury", arq: "frames", paleta: P.creamGold },
      { sufixoNome: "Estúdio Jurídico Lateral", arq: "sidebar", paleta: P.darkGold },
      { sufixoNome: "Agendamento Consulta", arq: "clinica", paleta: P.minimalMono },
    ],
  },
  {
    categoria: "Eventos & Casamentos",
    slugBase: "eventos",
    foto: "/modelos-fotos/hotelaria.jpg",
    marcaExemplo: "Atelier Lumière Eventos",
    cidade: "Balneário Camboriú, SC",
    endereco: "Av. Atlântica, 3100",
    nota: "5,0",
    avaliacoes: "173",
    selo: "Experiências Inesquecíveis",
    tituloHero: "Planejamento impecável para casamentos, festas e eventos corporativos.",
    subHero: "Do conceito à execução final, cuidamos de cada detalhe para você aproveitar sem preocupações.",
    ctaTexto: "Consultar data disponível",
    metricas: [{ num: "450+", rotulo: "eventos" }, { num: "Própria", rotulo: "equipe completa" }, { num: "5,0★", rotulo: "avaliações" }],
    cards: [
      { tag: "Social", titulo: "Casamentos & 15 Anos", desc: "Decoração cenográfica, iluminação e cerimonial sincronizado." },
      { tag: "Corporativo", titulo: "Convenções & Lançamentos", desc: "Audiovisual, palco, buffet e recepção executiva." },
      { tag: "Gastronomia", titulo: "Buffet & Open Bar", desc: "Cardápios personalizados com apresentação impecável." },
      { tag: "Memória", titulo: "Foto & Filme Autoral", desc: "Registro cinematográfico para reviver cada momento." },
    ],
    depoimento: { texto: "Nosso casamento parecia cena de filme! Todos os convidados elogiaram.", autor: "Lucas & Marina" },
    variantes: [
      { sufixoNome: "Cinema Glamour Dark", arq: "cinema", paleta: P.darkViolet },
      { sufixoNome: "Atelier Editorial Molduras", arq: "frames", paleta: P.roseAtelier },
      { sufixoNome: "Orçamento Rápido de Data", arq: "clinica", paleta: P.blushShop },
    ],
  },
  {
    categoria: "Fotografia & Vídeo",
    slugBase: "fotografia",
    foto: "/modelos-fotos/portfolio.jpg",
    marcaExemplo: "Lume Fotografia & Filme",
    cidade: "Joinville, SC",
    endereco: "Rua Princesa Isabel, 210",
    nota: "5,0",
    avaliacoes: "119",
    selo: "Acervo & Produção Visual",
    tituloHero: "Histórias reais capturadas com luz, sensibilidade e estética atemporal.",
    subHero: "Ensaios corporativos, marcas, eventos e filmes em 4K com entrega em galeria online privada.",
    ctaTexto: "Consultar agenda",
    metricas: [{ num: "300+", rotulo: "ensaios" }, { num: "72h", rotulo: "prévia rápida" }, { num: "4K", rotulo: "cinema digital" }],
    cards: [
      { tag: "Retratos", titulo: "Posicionamento & Corporativo", desc: "Imagens autênticas para médicos, advogados e marcas pessoais." },
      { tag: "Empresas", titulo: "Gastronomia & Arquitetura", desc: "Fotos que valorizam o espaço e multiplicam cliques no Google." },
      { tag: "Vídeo", titulo: "Reels & Filmes Institucionais", desc: "Captação profissional com roteiro focado em vendas." },
      { tag: "Eventos", titulo: "Cobertura Documental", desc: "Registro completo entregue em galeria de alta resolução." },
    ],
    depoimento: { texto: "Olhar sensível e direção super leve. As fotos ficaram simplesmente maravilhosas!", autor: "Mariana Lopes" },
    variantes: [
      { sufixoNome: "Estúdio Lateral Masonry", arq: "sidebar", paleta: P.minimalMono },
      { sufixoNome: "Cinema Audiovisual Dark", arq: "cinema", paleta: P.obsidianOrange },
      { sufixoNome: "Molduras Editorial", arq: "frames", paleta: P.creamGold },
    ],
  },
  {
    categoria: "Hamburgueria & Delivery",
    slugBase: "hamburgueria",
    foto: "/modelos-fotos/hamburgueria.jpg",
    marcaExemplo: "Forja Burger House",
    cidade: "Criciúma, SC",
    endereco: "Av. Centenário, 3210",
    nota: "4,8",
    avaliacoes: "388",
    selo: "Na Brasa Todo Dia",
    tituloHero: "Blend artesanal suculento, pão brioche selado e entrega quentinha.",
    subHero: "Peça direto pelo nosso WhatsApp sem taxas extras e ganhe vantagem nos combos da semana.",
    ctaTexto: "Fazer pedido agora",
    metricas: [{ num: "30 min", rotulo: "entrega média" }, { num: "100%", rotulo: "carne fresca" }, { num: "Combos", rotulo: "com desconto" }],
    cards: [
      { tag: "Campeão", titulo: "Smash Duplo Cheddar & Bacon", desc: "Dois blends de 90g na chapa, cheddar cremoso e bacon crocante.", meta: "R$ 36" },
      { tag: "Artesanal", titulo: "Burger da Casa na Brasa", desc: "180g de carne nobre, queijo prato e maionese defumada.", meta: "R$ 42" },
      { tag: "Combo", titulo: "Combo Casal + Batata Rústica", desc: "Dois burgers + batata generosa + 2 bebidas geladas.", meta: "R$ 84" },
      { tag: "Extra", titulo: "Porções & Milkshakes", desc: "Batata com cheddar, anéis de cebola e shakes artesanais.", meta: "R$ 22" },
    ],
    depoimento: { texto: "Chegou super quente, carne no ponto perfeito e a maionese da casa é viciante!", autor: "Gabriel Martins" },
    variantes: [
      { sufixoNome: "Pôster Bold na Brasa", arq: "brutalist", paleta: P.darkAmber },
      { sufixoNome: "Cardápio & Pedidos Online", arq: "loja", paleta: P.obsidianOrange },
      { sufixoNome: "Burger House Cinema", arq: "cinema", paleta: P.darkCrimson },
    ],
  },
  {
    categoria: "Hotelaria & Pousadas",
    slugBase: "hotelaria",
    foto: "/modelos-fotos/hotelaria.jpg",
    marcaExemplo: "Pousada Mirante do Vale",
    cidade: "Urubici, SC",
    endereco: "Estrada Geral da Serra",
    nota: "4,9",
    avaliacoes: "340",
    selo: "Hospedagem & Refúgio",
    tituloHero: "Conforto, natureza e hospitalidade com a melhor tarifa direta.",
    subHero: "Reserve direto pelo WhatsApp sem taxas de plataformas e ganhe mimos exclusivos na estadia.",
    ctaTexto: "Consultar disponibilidade",
    metricas: [{ num: "4,9★", rotulo: "hóspedes felizes" }, { num: "Direto", rotulo: "menor tarifa" }, { num: "Café", rotulo: "colonial incluso" }],
    cards: [
      { tag: "Suítes", titulo: "Acomodações com Vista", desc: "Enxoval 400 fios, climatização silenciosa e Wi-Fi rápido.", meta: "Diárias" },
      { tag: "Gastronomia", titulo: "Café da Manhã Colonial", desc: "Frutas frescas, pães quentinhos e receitas regionais.", meta: "Incluso" },
      { tag: "Lazer", titulo: "Piscina, Spa & Roteiros", desc: "Passeios exclusivos indicados pela nossa equipe.", meta: "Exclusivo" },
      { tag: "Vantagem", titulo: "Reserva Direta sem Taxas", desc: "Check-in facilitado e condição especial para estadias.", meta: "−12% OFF" },
    ],
    depoimento: { texto: "Lugar mágico, limpeza impecável e café da manhã dos deuses! Voltaremos com certeza.", autor: "Roberto & Cláudia" },
    variantes: [
      { sufixoNome: "Molduras Refúgio Editorial", arq: "frames", paleta: P.creamGold },
      { sufixoNome: "Resort Full-Screen Cinema", arq: "cinema", paleta: P.darkGold },
      { sufixoNome: "Reserva Direta Sem Taxas", arq: "clinica", paleta: P.cleanTeal },
    ],
  },
  {
    categoria: "Lojas Virtuais",
    slugBase: "loja",
    foto: "/modelos-fotos/loja.jpg",
    marcaExemplo: "Maison Aura Store",
    cidade: "Florianópolis, SC",
    endereco: "Rua Bocaiúva, 1890",
    nota: "4,9",
    avaliacoes: "310",
    selo: "Loja Oficial · Nova Coleção",
    tituloHero: "Design autoral, curadoria impecável e entrega rápida.",
    subHero: "Explore nossa vitrine e finalize seu pedido em segundos com consultoria direta no WhatsApp.",
    ctaTexto: "Comprar pelo WhatsApp",
    metricas: [{ num: "PIX 10%", rotulo: "desconto" }, { num: "Brasil", rotulo: "envio rápido" }, { num: "Fácil", rotulo: "troca garantida" }],
    cards: [
      { tag: "Mais vendido", titulo: "Linha Essencial Premium", desc: "Acabamento superior pensado para o uso diário.", meta: "R$ 189" },
      { tag: "Lançamento", titulo: "Coleção da Temporada", desc: "Peças selecionadas em edição limitada.", meta: "R$ 249" },
      { tag: "Presente", titulo: "Kit Especial Embalado", desc: "Embalagem sofisticada pronta para surpreender.", meta: "R$ 329" },
      { tag: "Oferta", titulo: "Combo Exclusivo VIP", desc: "Economize levando o conjunto completo.", meta: "R$ 449" },
    ],
    depoimento: { texto: "Chegou super rápido, embalado com capricho e qualidade acima das fotos!", autor: "Juliana Mendes" },
    variantes: [
      { sufixoNome: "Vitrine Minimalista Clara", arq: "loja", paleta: P.minimalMono },
      { sufixoNome: "Catálogo Dark Ofertas", arq: "bento-saas", paleta: P.darkEmerald },
      { sufixoNome: "Boutique Luxo Rosé", arq: "frames", paleta: P.blushShop },
    ],
  },
  {
    categoria: "Negócios e Serviços",
    slugBase: "negocios",
    foto: "/modelos-fotos/negocios.jpg",
    marcaExemplo: "Vértice Soluções",
    cidade: "São Paulo, SP",
    endereco: "Av. Paulista, 1200",
    nota: "4,9",
    avaliacoes: "212",
    selo: "Consultoria & Serviços Locais",
    tituloHero: "Qualidade garantida, estratégia clara e atendimento sem burocracia.",
    subHero: "Resolvemos sua demanda com equipe qualificada, prazo rigoroso e orçamento rápido no WhatsApp.",
    ctaTexto: "Solicitar orçamento",
    metricas: [{ num: "500+", rotulo: "clientes" }, { num: "4,9★", rotulo: "Google Maps" }, { num: "24h", rotulo: "retorno ágil" }],
    cards: [
      { tag: "Diagnóstico", titulo: "Avaliação Sob Medida", desc: "Entendemos sua necessidade e entregamos proposta clara." },
      { tag: "Execução", titulo: "Equipe Especializada", desc: "Profissionais qualificados com garantia formal." },
      { tag: "Suporte", titulo: "Acompanhamento Direto", desc: "Canal rápido no WhatsApp sem filas nem robôs." },
      { tag: "Resultado", titulo: "Entrega no Prazo", desc: "Compromisso real com qualidade e transparência." },
    ],
    depoimento: { texto: "Atendimento impecável do orçamento à entrega. Pontuais, caprichosos e preço justo.", autor: "Fernanda Costa" },
    variantes: [
      { sufixoNome: "Web App Consultoria", arq: "bento-saas", paleta: P.obsidianOrange },
      { sufixoNome: "Agendamento Local Clean", arq: "clinica", paleta: P.cleanBlue },
      { sufixoNome: "Pôster Swiss Corporativo", arq: "brutalist", paleta: P.swissRed },
    ],
  },
  {
    categoria: "Odontologia",
    slugBase: "odontologia",
    foto: "/modelos-fotos/clinica.jpg",
    marcaExemplo: "Clínica Sorriso Vital",
    cidade: "Criciúma, SC",
    endereco: "Rua Marechal Deodoro, 340",
    nota: "4,9",
    avaliacoes: "174",
    selo: "Odontologia Integrada",
    tituloHero: "Seu sorriso cuidado com tecnologia 3D, conforto e zero pressa.",
    subHero: "Avaliação detalhada, protocolo sem dor e especialistas em estética, implantes e alinhadores.",
    ctaTexto: "Agendar avaliação",
    metricas: [{ num: "4,9★", rotulo: "Google" }, { num: "3D", rotulo: "escaneamento" }, { num: "Sem dor", rotulo: "protocolo leve" }],
    cards: [
      { tag: "Estética", titulo: "Clareamento & Lentes", desc: "Planejamento digital para um sorriso natural e harmonioso." },
      { tag: "Implantes", titulo: "Reabilitação Oral", desc: "Segurança mastigatória e estética de alta durabilidade." },
      { tag: "Ortodontia", titulo: "Alinhadores Transparentes", desc: "Correção discreta, confortável e previsível." },
      { tag: "Prevenção", titulo: "Check-up & Profilaxia", desc: "Cuidado contínuo para gengivas e dentes saudáveis." },
    ],
    depoimento: { texto: "Ambiente super acolhedor, zero dor e explicaram cada passo do tratamento com paciência.", autor: "Patrícia Silveira" },
    variantes: [
      { sufixoNome: "Clínica Agendamento Rápido", arq: "clinica", paleta: P.cleanTeal },
      { sufixoNome: "Estética Dental Molduras", arq: "frames", paleta: P.creamGold },
      { sufixoNome: "Odonto Digital 3D Web App", arq: "bento-saas", paleta: P.cleanBlue },
    ],
  },
  {
    categoria: "Pet Shop & Veterinário",
    slugBase: "pet",
    foto: "/modelos-fotos/pet.jpg",
    marcaExemplo: "Mundo Patas Pet & Vet",
    cidade: "Criciúma, SC",
    endereco: "Rua São José, 610",
    nota: "4,9",
    avaliacoes: "265",
    selo: "Cuidado & Carinho Animal",
    tituloHero: "Tudo que seu pet merece: saúde, banho relaxante e muito amor.",
    subHero: "Estrutura segura, veterinários dedicados e agendamento rápido pelo WhatsApp com fotos do banho.",
    ctaTexto: "Agendar banho ou consulta",
    metricas: [{ num: "4,9★", rotulo: "tutores felizes" }, { num: "Vet", rotulo: "clínica e vacinas" }, { num: "Táxi Pet", rotulo: "busca e entrega" }],
    cards: [
      { tag: "Banho & Tosa", titulo: "Estética sem Estresse", desc: "Produtos hipoalergênicos, água morninha e manejo cuidadoso.", meta: "R$ 65" },
      { tag: "Veterinário", titulo: "Consultas & Vacinação", desc: "Atendimento preventivo e acompanhamento completo.", meta: "Hora marcada" },
      { tag: "Pet Shop", titulo: "Rações & Acessórios", desc: "Melhores marcas com entrega rápida na sua casa.", meta: "Delivery" },
      { tag: "Clube Pet", titulo: "Pacote Mensal + Táxi Pet", desc: "Economia nos banhos semanais com busca agendada.", meta: "Mensal" },
    ],
    depoimento: { texto: "Meu cachorro entra abanando o rabo e volta super cheiroso! Equipe maravilhosa.", autor: "Renata Souza" },
    variantes: [
      { sufixoNome: "Agendamento Banho & Vet", arq: "clinica", paleta: P.warmOrange },
      { sufixoNome: "Vitrine Pet Shop & Rações", arq: "loja", paleta: P.sageCalm },
      { sufixoNome: "Clínica Vet Acolhedora", arq: "frames", paleta: P.creamGold },
    ],
  },
  {
    categoria: "Portfólio",
    slugBase: "portfolio",
    foto: "/modelos-fotos/portfolio.jpg",
    marcaExemplo: "Studio Kroma",
    cidade: "Porto Alegre, RS",
    endereco: "Rua Padre Chagas, 320",
    nota: "5,0",
    avaliacoes: "64",
    selo: "Portfólio Selecionado",
    tituloHero: "Projetos autorais que elevam marcas e convertem atenção em vendas.",
    subHero: "Direção criativa, identidade visual, UI/UX e sites sob medida para negócios ambiciosos.",
    ctaTexto: "Iniciar meu projeto",
    metricas: [{ num: "80+", rotulo: "projetos" }, { num: "5,0★", rotulo: "avaliação" }, { num: "100%", rotulo: "sob medida" }],
    cards: [
      { tag: "Branding", titulo: "Identidade Visual Completa", desc: "Logotipo, paleta, tipografia e manual prático." },
      { tag: "UI / UX", titulo: "Web Apps & Landing Pages", desc: "Interfaces modernas inspiradas nos melhores apps globais." },
      { tag: "Motion", titulo: "Direção Criativa & Vídeo", desc: "Conteúdo visual que destaca seu produto na hora." },
      { tag: "Estratégia", titulo: "Reposicionamento Digital", desc: "Aumente sua percepção de valor e ticket médio." },
    ],
    depoimento: { texto: "Nossa marca ganhou outra percepção de valor. O retorno em novos pedidos foi imediato.", autor: "Camila Duarte" },
    variantes: [
      { sufixoNome: "Estúdio Lateral Dark", arq: "sidebar", paleta: P.darkViolet },
      { sufixoNome: "Product Designer Refero", arq: "bento-saas", paleta: P.darkCyan },
      { sufixoNome: "Portfólio Bold Pôster", arq: "brutalist", paleta: P.brutalYellow },
    ],
  },
  {
    categoria: "Restaurantes & Bistrô",
    slugBase: "restaurante",
    foto: "/modelos-fotos/hamburgueria.jpg",
    marcaExemplo: "Bistrô Brasa & Oliva",
    cidade: "Gramado, RS",
    endereco: "Av. Borges de Medeiros, 840",
    nota: "4,9",
    avaliacoes: "512",
    selo: "Gastronomia & Experiências",
    tituloHero: "Ingredientes selecionados, receitas autorais e ambiente acolhedor.",
    subHero: "Reserve sua mesa ou faça seu pedido direto pelo WhatsApp com atendimento especial.",
    ctaTexto: "Reservar mesa / Pedir",
    metricas: [{ num: "4,9★", rotulo: "no Google" }, { num: "Ter–Dom", rotulo: "almoço e jantar" }, { num: "Delivery", rotulo: "próprio" }],
    cards: [
      { tag: "Entradas", titulo: "Seleção Artesanal da Casa", desc: "Sabores frescos preparados na hora para abrir o apetite.", meta: "R$ 34" },
      { tag: "Principais", titulo: "Pratos Assinados pelo Chef", desc: "Cortes nobres, massas frescas e combinações exclusivas.", meta: "R$ 68" },
      { tag: "Sobremesas", titulo: "Doces Clássicos & Autorais", desc: "Finalização perfeita preparada diariamente.", meta: "R$ 28" },
      { tag: "Bebidas", titulo: "Carta de Vinhos & Drinks", desc: "Harmonização pensada para cada encontro especial.", meta: "Carta" },
    ],
    depoimento: { texto: "Comida sensacional, atendimento caloroso e ambiente lindo. Melhor jantar da cidade!", autor: "Beatriz Ramos" },
    variantes: [
      { sufixoNome: "Cinema Gourmet Noturno", arq: "cinema", paleta: P.darkGold },
      { sufixoNome: "Molduras Gastronomia", arq: "frames", paleta: P.creamGold },
      { sufixoNome: "Cardápio & Delivery Direto", arq: "loja", paleta: P.warmOrange },
    ],
  },
  {
    categoria: "Sushi & Comida Japonesa",
    slugBase: "sushi",
    foto: "/modelos-fotos/sushi.jpg",
    marcaExemplo: "Kuro Omakase & Sushi",
    cidade: "Florianópolis, SC",
    endereco: "Av. Madre Benvenuta, 1120",
    nota: "4,9",
    avaliacoes: "430",
    selo: "Culinária Japonesa Autêntica",
    tituloHero: "Peixes frescos selecionados diariamente, corte preciso e entrega impecável.",
    subHero: "Peça combinados direto no WhatsApp com desconto especial ou reserve sua mesa no balcão.",
    ctaTexto: "Pedir combinado agora",
    metricas: [{ num: "Fresco", rotulo: "salmão do dia" }, { num: "35 min", rotulo: "delivery próprio" }, { num: "4,9★", rotulo: "no Google" }],
    cards: [
      { tag: "Combinado", titulo: "Combo Chef 32 Peças", desc: "Sashimis de salmão, niguiris maçaricados e uramakis especiais.", meta: "R$ 118" },
      { tag: "Quente", titulo: "Hot Roll Crocante & Temakis", desc: "Preparados na hora com cream cheese e tarê artesanal.", meta: "R$ 44" },
      { tag: "Omakase", titulo: "Experiência Balcão", desc: "Sequência exclusiva de 14 tempos assinada pelo sushiman.", meta: "Reserva" },
      { tag: "Família", titulo: "Barca Premium 60 Peças", desc: "Ideal para compartilhar com acompanhamento completo.", meta: "R$ 198" },
    ],
    depoimento: { texto: "Peixe super fresco, peças bem servidas e chegou impecável em casa!", autor: "Fernanda Yamamoto" },
    variantes: [
      { sufixoNome: "Omakase Cinema Dark", arq: "cinema", paleta: P.darkCrimson },
      { sufixoNome: "Vitrine Combinados & Delivery", arq: "loja", paleta: P.obsidianOrange },
      { sufixoNome: "Editorial Japonês Minimal", arq: "frames", paleta: P.minimalMono },
    ],
  },
];

export const CATEGORIAS_CURADAS_MODELOS: string[] = NICHOS.map((n) => n.categoria);

export const MODELOS_MODERNOS: ModeloModernoDef[] = NICHOS.flatMap((n) =>
  n.variantes.map((v, idx) => ({
    slug: `mzt-${n.slugBase}-${idx + 1}`,
    nome: `${n.categoria.split(" ")[0]} · ${v.sufixoNome}`,
    categoria: n.categoria,
    exemplo: {
      nome: n.marcaExemplo,
      cidade: n.cidade,
      endereco: n.endereco,
      nota: n.nota,
      avaliacoes: n.avaliacoes,
      foto: n.foto,
    },
    html: renderPorArquitetura({
      categoria: n.categoria,
      foto: n.foto,
      arq: v.arq,
      paleta: v.paleta,
      seloHero: n.selo,
      tituloHero: n.tituloHero,
      subHero: n.subHero,
      ctaTexto: n.ctaTexto,
      cards: n.cards,
      metricas: n.metricas,
      depoimento: n.depoimento,
    }),
  })),
);
