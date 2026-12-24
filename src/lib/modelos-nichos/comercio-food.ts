import "server-only";

import type { ModeloModernoDef } from "@/lib/modelos-modernos";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// =========================================================================
// 1. LOJAS VIRTUAIS — 3 ARQUITETURAS COMPLETAMENTE DISTINTAS
// =========================================================================
type LojaProduto = { badge: string; nome: string; de: string; por: string; parc: string; opts: string[]; cor: string };

// Variante 1: Full-Bleed Lookbook Editorial (Zara / Aesop) — sem repetir foto nos cards
function lojaLookbookHtml(v: { selo: string; headline: string; produtos: LojaProduto[] }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Boutique Online</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#faf8f5;color:#141312;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:68vh;padding:22px 36px 48px;background:linear-gradient(180deg,rgba(14,12,10,.34),rgba(14,12,10,.78)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.nav{max-width:1180px;width:100%;margin:0 auto;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,.22);padding-bottom:16px}
.brand{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;letter-spacing:.04em}
.nav-links{display:flex;gap:22px;font-size:12px;text-transform:uppercase;letter-spacing:.14em;font-weight:600}
.hero-c{max-width:740px;margin:auto;text-align:center;padding:30px 0}
.hero-c small{font-size:11px;letter-spacing:.26em;text-transform:uppercase;opacity:.9}
.hero-c h1{font-family:'Playfair Display',serif;font-size:clamp(38px,6vw,68px);line-height:1.02;margin-top:12px;font-weight:700}
.hero-btn{display:inline-block;margin-top:24px;padding:14px 34px;background:#fff;color:#141312;font-size:12.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.strip{background:#141312;color:#f5f2ec;padding:12px 24px;display:flex;justify-content:center;gap:34px;flex-wrap:wrap;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase}
.wrap{max-width:1180px;margin:0 auto;padding:42px 24px}
.sec-top{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:24px;border-bottom:1px solid rgba(20,19,18,.14);padding-bottom:14px}
.sec-top h2{font-family:'Playfair Display',serif;font-size:32px}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.card{background:#fff;border:1px solid rgba(20,19,18,.1);padding:22px;display:flex;flex-direction:column;gap:10px}
.swatch{height:78px;border-radius:10px;display:flex;align-items:flex-end;justify-content:space-between;padding:12px;color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.card h3{font-family:'Playfair Display',serif;font-size:19px}
.opts{display:flex;gap:6px;flex-wrap:wrap}
.opts span{font-size:10.5px;padding:3px 8px;border:1px solid rgba(20,19,18,.16);color:#57534e}
.price{margin-top:auto;padding-top:10px;border-top:1px solid rgba(20,19,18,.08);display:flex;justify-content:space-between;align-items:baseline}
.price strong{font-size:20px;font-weight:800}
.price s{font-size:12px;color:#78716c}
.buy{display:block;text-align:center;padding:10px;border:1px solid #141312;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.foot{padding:24px;text-align:center;font-size:12px;color:#78716c;border-top:1px solid rgba(20,19,18,.12)}
@media(max-width:880px){.grid4{grid-template-columns:1fr}.nav-links{display:none}}
</style></head><body>
<section class="hero">
  <header class="nav"><div class="brand">{{nome}}</div><div class="nav-links"><span>Novidades</span><span>Coleção</span><span>Presentes</span></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;border:1px solid rgba(255,255,255,.5);padding:8px 16px">Sacola · WhatsApp</a></header>
  <div class="hero-c"><small>${v.selo} · {{cidade}}</small><h1>${v.headline}</h1><a class="hero-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Explorar Coleção →</a></div>
  <div style="text-align:center;font-size:12px;opacity:.85">★ {{nota}} ({{avaliacoes}} avaliações) · Envio para todo o Brasil</div>
</section>
<div class="strip"><span>Frete Grátis acima de R$ 199</span><span>10% OFF no PIX</span><span>Até 6× sem juros</span></div>
<main class="wrap">
  <div class="sec-top"><h2>Peças em Destaque</h2><span style="font-size:12px;color:#78716c">Curadoria autoral · Pedido direto</span></div>
  <div class="grid4">
    ${v.produtos
      .map(
        (p) => `<article class="card">
      <div class="swatch" style="background:${p.cor}"><span>${p.badge}</span><span>★ 4,9</span></div>
      <h3>${p.nome}</h3>
      <div class="opts">${p.opts.map((o) => `<span>${o}</span>`).join("")}</div>
      <div class="price"><strong>${p.por}</strong><s>${p.de}</s></div>
      <a class="buy" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Encomendar</a>
    </article>`,
      )
      .join("")}
  </div>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

// Variante 2: Tech & Ofertas Dark Bento Dashboard (Refero / Apple Store style)
function lojaBentoTechHtml(v: { selo: string; headline: string; produtos: LojaProduto[] }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Tech Store</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#07090e;color:#f8fafc;line-height:1.45}a{color:inherit;text-decoration:none}
.wrap{max-width:1200px;margin:0 auto;padding:18px 22px 44px}
.top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 18px;border-radius:16px;background:#10141f;border:1px solid rgba(255,255,255,.1);margin-bottom:16px}
.brand{font-family:'Space Grotesk',sans-serif;font-size:20px;font-weight:800;display:flex;align-items:center;gap:10px}
.dot{width:10px;height:10px;border-radius:99px;background:#10b981;box-shadow:0 0 12px #10b981}
.search{flex:1;max-width:440px;padding:9px 15px;border-radius:10px;background:#07090e;border:1px solid rgba(255,255,255,.1);font-size:12.5px;color:#94a3b8;display:flex;justify-content:space-between}
.cart{padding:9px 16px;border-radius:10px;background:#10b981;color:#03221a;font-weight:900;font-size:12.5px}
.bento{display:grid;grid-template-columns:1.35fr 1fr .9fr;grid-template-rows:auto auto;gap:14px}
.tile{border-radius:20px;background:#10141f;border:1px solid rgba(255,255,255,.09);padding:26px;position:relative;overflow:hidden}
.t-hero{grid-column:1/2;grid-row:1/3;background:linear-gradient(155deg,#101a28,#0b1019);display:flex;flex-direction:column;justify-content:space-between;border-color:rgba(16,185,129,.28)}
.pill{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;background:rgba(16,185,129,.15);color:#34d399;font-size:11px;font-weight:800;text-transform:uppercase;align-self:flex-start}
.t-hero h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,3.8vw,46px);line-height:1.03;margin-top:14px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:20px}
.kpis div{padding:12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07)}
.kpis strong{display:block;font-size:18px;color:#34d399}
.kpis span{font-size:11px;color:#94a3b8}
.cta{display:inline-flex;justify-content:center;margin-top:20px;padding:13px 22px;border-radius:12px;background:#10b981;color:#03221a;font-weight:900;font-size:13.5px}
.t-photo{padding:0;min-height:240px}
.t-photo img{width:100%;height:100%;object-fit:cover;display:block}
.t-photo-tag{position:absolute;bottom:12px;left:12px;padding:6px 12px;border-radius:8px;background:rgba(7,9,14,.84);backdrop-filter:blur(8px);font-size:11.5px;font-weight:800;color:#34d399;border:1px solid rgba(16,185,129,.35)}
.t-flash{background:linear-gradient(135deg,#064e3b,#0f172a);display:flex;flex-direction:column;justify-content:space-between}
.t-list{grid-column:2/4;display:grid;grid-template-columns:repeat(2,1fr);gap:12px;padding:16px}
.mini-p{padding:16px;border-radius:14px;background:#0a0e17;border:1px solid rgba(255,255,255,.08);display:flex;justify-content:space-between;align-items:center;gap:12px}
.mini-p small{color:#34d399;font-size:10.5px;font-weight:800;text-transform:uppercase}
.mini-p h3{font-size:15px;margin-top:2px}
.mini-p p{font-size:11.5px;color:#94a3b8;margin-top:2px}
.mini-pr{text-align:right;flex:none}
.mini-pr strong{display:block;font-size:19px;color:#fff}
.mini-pr a{display:inline-block;margin-top:5px;padding:5px 10px;border-radius:7px;background:#10b981;color:#03221a;font-size:11px;font-weight:900}
.foot{margin-top:26px;text-align:center;font-size:12px;color:#64748b}
@media(max-width:920px){.bento,.t-list{grid-template-columns:1fr}.t-hero,.t-list{grid-column:auto;grid-row:auto}.search{display:none}}
</style></head><body>
<div class="wrap">
  <header class="top">
    <div class="brand"><span class="dot"></span>{{nome}}</div>
    <div class="search"><span>🔍 Buscar smartphones, áudio, kits...</span><span>⌘K</span></div>
    <a class="cart" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">🛒 Sacola · Comprar</a>
  </header>
  <section class="bento">
    <div class="tile t-hero">
      <div>
        <span class="pill">⚡ ${v.selo} · {{cidade}}</span>
        <h1>${v.headline}</h1>
        <p style="margin-top:12px;font-size:14px;color:#94a3b8">Pronta entrega com nota fiscal, garantia oficial e suporte técnico humano direto no WhatsApp.</p>
        <div class="kpis"><div><strong>10×</strong><span>Sem juros</span></div><div><strong>−10%</strong><span>No PIX</span></div><div><strong>★ {{nota}}</strong><span>Google</span></div></div>
      </div>
      <a class="cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Ver Estoque no WhatsApp →</a>
    </div>
    <div class="tile t-photo"><img src="{{foto}}" alt="{{nome}}"/><div class="t-photo-tag">🔥 ENVIO EXPRESSO 24H</div></div>
    <div class="tile t-flash">
      <span style="font-size:11px;font-weight:800;letter-spacing:.14em;color:#6ee7b7">OFERTA RELÂMPAGO</span>
      <div style="margin:10px 0"><strong style="font-size:28px;display:block">R$ 449</strong><span style="font-size:12.5px;color:#cbd5e1">Headphone Pro ANC · Garantia 1 ano</span></div>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 14px;border-radius:9px;background:#fff;color:#064e3b;font-weight:900;font-size:12px;text-align:center">Garantir Desconto →</a>
    </div>
    <div class="tile t-list">
      ${v.produtos
        .map(
          (p) => `<article class="mini-p"><div><small>${p.badge}</small><h3>${p.nome}</h3><p>${p.opts.join(" · ")} · ${p.parc}</p></div><div class="mini-pr"><strong>${p.por}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Comprar</a></div></article>`,
        )
        .join("")}
    </div>
  </section>
  <footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</div></body></html>`;
}

// Variante 3: Moda & Cosméticos Rosé — Vitrine com Sidebar de Filtros + Arco Editorial
function lojaSidebarModaHtml(v: { selo: string; headline: string; produtos: LojaProduto[] }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Moda &amp; Beleza</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#fff7fa;color:#2b1220;line-height:1.45}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:250px 1fr;min-height:100vh}
.side{background:#3b0f26;color:#fde8f1;padding:26px 22px;display:flex;flex-direction:column;justify-content:space-between}
.brand{font-family:'Playfair Display',serif;font-size:24px;font-style:italic;font-weight:700;color:#fff}
.f-grp{margin-top:22px}
.f-grp small{display:block;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#f9a8d4;font-weight:800;margin-bottom:10px}
.f-list{display:grid;gap:7px;font-size:13px}
.f-list span{padding:7px 10px;border-radius:8px;background:rgba(255,255,255,.07)}
.f-list span:first-child{background:#ec4899;color:#fff;font-weight:700}
.sizes{display:flex;gap:6px;flex-wrap:wrap}
.sizes i{font-style:normal;width:36px;height:32px;display:grid;place-items:center;border-radius:8px;border:1px solid rgba(255,255,255,.24);font-size:12px;font-weight:700}
.side-cta{display:block;text-align:center;padding:12px;border-radius:12px;background:#f472b6;color:#2b1220;font-weight:900;font-size:13px}
.main{padding:26px 32px}
.banner{display:grid;grid-template-columns:1.15fr .85fr;gap:26px;align-items:center;background:#fff;border:1px solid rgba(219,39,119,.16);border-radius:26px;padding:28px 30px}
.banner h1{font-family:'Playfair Display',serif;font-size:clamp(28px,3.8vw,44px);line-height:1.06;margin-top:8px}
.arch{height:230px;border-radius:130px 130px 20px 20px;overflow:hidden;border:3px solid #fbcfe8}
.arch img{width:100%;height:100%;object-fit:cover;display:block}
.cat-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:18px}
.item{background:#fff;border:1px solid rgba(219,39,119,.14);border-radius:18px;padding:18px 20px;display:flex;justify-content:space-between;align-items:center;gap:14px}
.dots{display:flex;gap:6px;margin-top:8px}
.dots b{width:14px;height:14px;border-radius:99px;display:inline-block;border:1px solid rgba(0,0,0,.15)}
.item-r{text-align:right;flex:none}
.item-r strong{display:block;font-size:21px;color:#db2777}
.item-r a{display:inline-block;margin-top:6px;padding:7px 14px;border-radius:99px;background:#db2777;color:#fff;font-size:11.5px;font-weight:800}
@media(max-width:880px){.shell,.banner,.cat-grid{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div>
      <div class="brand">{{nome}}</div>
      <p style="font-size:12px;color:#fbcfe8;margin-top:6px">★ {{nota}} · {{cidade}}</p>
      <div class="f-grp"><small>Departamentos</small><div class="f-list"><span>✦ Lançamentos</span><span>Vestidos &amp; Alfaiataria</span><span>Skincare &amp; Séruns</span><span>Kits Presente</span></div></div>
      <div class="f-grp"><small>Tamanhos</small><div class="sizes"><i>PP</i><i>P</i><i>M</i><i>G</i><i>GG</i></div></div>
    </div>
    <div><a class="side-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Consultora no WhatsApp →</a><p style="font-size:11px;color:#f9a8d4;margin-top:10px">Site criado por Metazito</p></div>
  </aside>
  <main class="main">
    <section class="banner">
      <div>
        <span style="font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#db2777">${v.selo}</span>
        <h1>${v.headline}</h1>
        <p style="margin-top:10px;font-size:14px;color:#7b5868">Enviamos medidas reais, vídeo da peça e link de pagamento em até 6× sem juros.</p>
      </div>
      <div class="arch"><img src="{{foto}}" alt="{{nome}}"/></div>
    </section>
    <section class="cat-grid">
      ${v.produtos
        .map(
          (p) => `<article class="item">
        <div>
          <span style="font-size:10.5px;font-weight:800;color:#db2777;text-transform:uppercase">${p.badge}</span>
          <h3 style="font-family:'Playfair Display',serif;font-size:19px;margin-top:2px">${p.nome}</h3>
          <p style="font-size:12px;color:#7b5868;margin-top:3px">${p.opts.join(" · ")} · ${p.parc}</p>
          <div class="dots"><b style="background:${p.cor}"></b><b style="background:#f9a8d4"></b><b style="background:#f5e6dc"></b></div>
        </div>
        <div class="item-r"><s style="font-size:11.5px;color:#9d7c8a">${p.de}</s><strong>${p.por}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Comprar</a></div>
      </article>`,
        )
        .join("")}
    </section>
  </main>
</div></body></html>`;
}

// =========================================================================
// 2. SUSHI & COMIDA JAPONESA — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function sushiHtml(variante: 1 | 2 | 3, v: { selo: string; titulo: string }): string {
  if (variante === 1) {
    // Full-Bleed Cinematográfico Omakase Dark & Carmim
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Omakase &amp; Sushi</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#080708;color:#fafaf9;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:70vh;padding:24px 36px 46px;background:linear-gradient(180deg,rgba(8,7,8,.42),rgba(8,7,8,.92)),url('{{foto}}') center/cover;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.kanji{position:absolute;right:26px;top:76px;font-size:96px;font-weight:900;writing-mode:vertical-rl;color:rgba(220,38,38,.22);pointer-events:none}
.nav,.wrap{max-width:1140px;width:100%;margin:0 auto}
.nav{display:flex;justify-content:space-between;align-items:center}
.seal{display:inline-grid;place-items:center;width:36px;height:36px;background:#dc2626;color:#fff;font-weight:900;border-radius:4px;margin-right:10px}
.mid{max-width:640px;margin:auto 0}
.mid h1{font-family:'Playfair Display',serif;font-size:clamp(38px,5.8vw,66px);line-height:1.02;margin-top:12px}
.bar{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:12px;background:#141214;border:1px solid rgba(220,38,38,.35);padding:16px 20px;border-radius:14px;margin-top:-32px;position:relative;z-index:5}
.bar div small{display:block;font-size:10.5px;color:#f87171;font-weight:800;letter-spacing:.12em}
.bar div strong{font-size:16px}
.bar a{padding:13px 24px;border-radius:8px;background:#dc2626;color:#fff;font-weight:800;font-size:13px;align-self:center}
.dishes{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:34px 24px 44px}
.d{padding:18px 20px;background:#131113;border:1px solid rgba(255,255,255,.1);border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:14px}
.d strong{color:#f87171;font-size:20px}
.foot{padding:22px;text-align:center;font-size:12px;color:#a8a29e;border-top:1px solid rgba(255,255,255,.08)}
@media(max-width:840px){.bar,.dishes{grid-template-columns:1fr}}
</style></head><body>
<section class="hero"><div class="kanji">本格寿司</div>
  <header class="nav"><div style="display:flex;align-items:center;font-family:'Playfair Display',serif;font-size:24px"><span class="seal">寿</span>{{nome}}</div><span style="font-size:12.5px;color:#fca5a5">⏱ Delivery 35 min · ★ {{nota}}</span></header>
  <div class="wrap"><div class="mid"><span style="color:#f87171;font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase">${v.selo}</span><h1>${v.titulo}</h1><p style="margin-top:10px;color:#d6d3d1">Cortes frescos recebidos todos os dias e preparo na hora em {{cidade}}.</p></div></div>
</section>
<div class="wrap" style="padding:0 24px">
  <div class="bar">
    <div><small>32 PEÇAS</small><strong>Combinado Salmão · R$ 118</strong></div>
    <div><small>20 PEÇAS</small><strong>Omakase do Chef · R$ 94</strong></div>
    <div><small>60 PEÇAS</small><strong>Barca Família · R$ 198</strong></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir Agora →</a>
  </div>
</div>
<main class="wrap dishes">
  <article class="d"><div><small style="color:#f87171;font-weight:800">MAIS PEDIDO · 32 PEÇAS</small><h3>Combinado Salmão Premium</h3><p style="font-size:12.5px;color:#a8a29e">Sashimis, niguiris maçaricados, uramaki e hot roll.</p></div><strong>R$ 118</strong></article>
  <article class="d"><div><small style="color:#f87171;font-weight:800">CHEF · 12 UNIDADES</small><h3>Hot Roll Crocante com Tarê</h3><p style="font-size:12.5px;color:#a8a29e">Farinha panko, salmão fresco e cream cheese.</p></div><strong>R$ 44</strong></article>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
  }
  if (variante === 2) {
    // Minimalista Japonês Claro — Bento Grid Papel de Arroz
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Casa Japonesa</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f7f3eb;color:#1c1917;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:22px 24px 44px}
.top{display:flex;justify-content:space-between;align-items:center;padding-bottom:18px;border-bottom:1px solid rgba(28,25,23,.14);margin-bottom:20px}
.bento{display:grid;grid-template-columns:1.1fr .9fr .8fr;gap:16px}
.card{background:#fff;border:1px solid rgba(28,25,23,.1);border-radius:18px;padding:24px}
.c-main{display:flex;flex-direction:column;justify-content:space-between}
.c-main h1{font-family:'Playfair Display',serif;font-size:clamp(30px,4vw,46px);line-height:1.05;margin-top:10px}
.c-photo{padding:0;overflow:hidden;min-height:290px}
.c-photo img{width:100%;height:100%;object-fit:cover;display:block}
.c-side{background:#b91c1c;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.menu3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:16px}
.m{background:#fff;border:1px solid rgba(28,25,23,.1);border-radius:16px;padding:18px}
.m small{color:#b91c1c;font-weight:800;font-size:11px}
.m strong{display:block;font-size:22px;color:#b91c1c;margin-top:10px}
.btn{display:inline-block;padding:12px 22px;border-radius:10px;background:#1c1917;color:#fff;font-weight:800;font-size:13px;margin-top:16px;text-align:center}
@media(max-width:880px){.bento,.menu3{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="top"><div style="font-family:'Playfair Display',serif;font-size:24px;font-weight:700">紅 {{nome}}</div><div style="font-size:12.5px;color:#57534e">Salão &amp; Delivery · {{cidade}}</div></header>
  <section class="bento">
    <div class="card c-main">
      <div><small style="color:#b91c1c;font-weight:800;letter-spacing:.14em;text-transform:uppercase">${v.selo}</small><h1>${v.titulo}</h1><p style="margin-top:10px;color:#57534e;font-size:14px">Arroz temperado na hora, peixes selecionados e entrega impecável.</p></div>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Fazer Pedido no WhatsApp →</a>
    </div>
    <div class="card c-photo"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="card c-side">
      <div><div style="font-size:44px;font-weight:900;opacity:.25;line-height:1">寿司</div><strong style="font-size:22px;display:block;margin-top:12px">★ {{nota}} no Google</strong><p style="font-size:13px;opacity:.9;margin-top:6px">{{avaliacoes}} clientes satisfeitos · Entrega média 35 min.</p></div>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:11px;border-radius:10px;background:#fff;color:#b91c1c;font-weight:900;text-align:center;font-size:12.5px">Ver Cardápio Completo</a>
    </div>
  </section>
  <section class="menu3">
    <article class="m"><small>32 PEÇAS · SALMÃO</small><h3 style="margin-top:4px">Combinado Clássico</h3><p style="font-size:12.5px;color:#57534e;margin-top:4px">Sashimis, niguiris e uramakis frescos.</p><strong>R$ 118</strong></article>
    <article class="m"><small>20 PEÇAS · ESPECIAL</small><h3 style="margin-top:4px">Seleção Omakase</h3><p style="font-size:12.5px;color:#57534e;margin-top:4px">Cortes nobres com toque de limão siciliano.</p><strong>R$ 94</strong></article>
    <article class="m"><small>60 PEÇAS · FAMÍLIA</small><h3 style="margin-top:4px">Barca Completa</h3><p style="font-size:12.5px;color:#57534e;margin-top:4px">Acompanha sunomono, shoyu e gengibre.</p><strong>R$ 198</strong></article>
  </section>
  <p style="margin-top:26px;text-align:center;font-size:12px;color:#78716c"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  // Variante 3: Lounge Noturno Dourado — Sidebar Izakaya + Carta com Linhas Pontilhadas
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Sushi Lounge</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0d0f14;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:270px 1fr;min-height:100vh}
.side{background:#131620;border-right:1px solid rgba(217,119,6,.28);padding:28px 24px;display:flex;flex-direction:column;justify-content:space-between}
.crest{display:inline-flex;align-items:center;gap:10px;font-family:'Playfair Display',serif;font-size:23px;color:#fbbf24}
.side-cta{display:block;text-align:center;padding:13px;border-radius:8px;background:#d97706;color:#0d0f14;font-weight:900;font-size:13px}
.main{padding:32px 38px}
.top-strip{display:grid;grid-template-columns:1.2fr .8fr;gap:24px;align-items:center;padding-bottom:26px;border-bottom:1px solid rgba(217,119,6,.25)}
.top-strip h1{font-family:'Playfair Display',serif;font-size:clamp(30px,4vw,48px);line-height:1.05}
.frame{height:210px;border-radius:14px;overflow:hidden;border:1px solid rgba(217,119,6,.4)}
.frame img{width:100%;height:100%;object-fit:cover;display:block}
.carta{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:26px}
.row{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px dotted rgba(217,119,6,.32)}
.row b{color:#fbbf24;font-size:18px;white-space:nowrap}
@media(max-width:880px){.shell,.top-strip,.carta{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div>
      <div class="crest">◆ {{nome}}</div>
      <p style="font-size:11.5px;color:#d97706;margin-top:8px;letter-spacing:.16em;text-transform:uppercase;font-weight:800">${v.selo}</p>
      <div style="margin-top:24px;font-size:13px;color:#94a3b8;display:grid;gap:10px">
        <div><strong style="color:#fff">Horário</strong><br/>Ter–Dom · 18h30 às 23h30</div>
        <div><strong style="color:#fff">Endereço</strong><br/>{{endereco}} · {{cidade}}</div>
        <div><strong style="color:#fff">Avaliação</strong><br/>★ {{nota}} ({{avaliacoes}} clientes)</div>
      </div>
    </div>
    <div><a class="side-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar ou Pedir →</a><p style="font-size:11px;color:#64748b;margin-top:10px">Site criado por Metazito</p></div>
  </aside>
  <main class="main">
    <section class="top-strip">
      <div><h1>${v.titulo}</h1><p style="margin-top:10px;color:#94a3b8;font-size:14.5px">Balcão exclusivo, drinks autorais e barcas especiais para delivery em {{cidade}}.</p></div>
      <div class="frame"><img src="{{foto}}" alt="{{nome}}"/></div>
    </section>
    <section class="carta">
      <div>
        <div class="row"><div><strong>Combinado Lounge (32 pç)</strong><p style="font-size:12px;color:#94a3b8">Salmão, atum, peixe branco e maçaricados</p></div><b>R$ 128</b></div>
        <div class="row"><div><strong>Sashimi Trufado (12 fatias)</strong><p style="font-size:12px;color:#94a3b8">Azeite trufado, flor de sal e raspas cítricas</p></div><b>R$ 68</b></div>
      </div>
      <div>
        <div class="row"><div><strong>Barca Ouro VIP (60 pç)</strong><p style="font-size:12px;color:#94a3b8">Seleção completa para celebrar em casa</p></div><b>R$ 219</b></div>
        <div class="row"><div><strong>Hot Roll Especial (12 un)</strong><p style="font-size:12px;color:#94a3b8">Crocante com couve crispy e tarê da casa</p></div><b>R$ 46</b></div>
      </div>
    </section>
  </main>
</div></body></html>`;
}

// =========================================================================
// 3. HAMBURGUERIA & DELIVERY — 3 ARQUITETURAS DISTINTAS (SEM REPETIR FOTO)
// =========================================================================
function burgerHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // App Delivery Amarelo & Preto — Header Compacto + Cupom Ticket + Lista Limpa (sem repetir foto)
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Delivery Direto</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0c0a09;color:#fff;line-height:1.45}a{color:inherit;text-decoration:none}
.top{padding:24px 28px;background:linear-gradient(180deg,rgba(12,10,9,.35),rgba(12,10,9,.95)),url('{{foto}}') center/cover;min-height:240px;display:flex;align-items:flex-end}
.wrap{max-width:1080px;margin:0 auto;width:100%}
.open{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;background:#16a34a;font-size:11.5px;font-weight:800;margin-bottom:8px}
.top h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,5vw,52px);line-height:1}
.main{padding:22px 24px 80px}
.ticket{background:#facc15;color:#0c0a09;border-radius:16px;padding:18px 24px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:22px}
.ticket a{padding:11px 20px;border-radius:10px;background:#0c0a09;color:#facc15;font-weight:900;font-size:13px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.item{background:#181412;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:18px;display:flex;justify-content:space-between;align-items:center;gap:14px}
.ings{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.ings span{padding:2px 8px;border-radius:5px;background:rgba(250,204,21,.15);color:#facc15;font-size:10.5px;font-weight:800}
.pr{text-align:right;flex:none}
.pr strong{display:block;font-size:22px;color:#facc15}
.pr a{display:inline-block;margin-top:6px;padding:7px 14px;border-radius:8px;background:#facc15;color:#0c0a09;font-weight:900;font-size:12px}
.bar{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);width:min(640px,92%);background:#facc15;color:#0c0a09;padding:13px 22px;border-radius:14px;display:flex;justify-content:space-between;font-weight:900}
@media(max-width:780px){.grid{grid-template-columns:1fr}}
</style></head><body>
<header class="top"><div class="wrap"><span class="open">● ABERTO AGORA · 25–35 min</span><h1>{{nome}}</h1><p style="font-size:13px;color:#d6d3d1;margin-top:6px">★ {{nota}} ({{avaliacoes}}) · {{endereco}} · ${v.titulo}</p></div></header>
<main class="wrap main">
  <div class="ticket"><div><strong style="font-size:20px;display:block">🔥 COMBO CASAL: 2 Smash + Batata + 2 Refris</strong><span style="font-size:13px;font-weight:600">Pedido direto sem taxas de app · R$ 84,00</span></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir Combo →</a></div>
  <div class="grid">
    <article class="item"><div><h3>Smash Duplo Cheddar &amp; Bacon</h3><p style="font-size:12.5px;color:#a8a29e;margin-top:3px">2× 90g na chapa, cheddar cremoso, bacon crocante e brioche.</p><div class="ings"><span>180g Carne</span><span>Cheddar</span><span>Bacon</span></div></div><div class="pr"><strong>R$ 36</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></article>
    <article class="item"><div><h3>Artesanal na Brasa 180g</h3><p style="font-size:12.5px;color:#a8a29e;margin-top:3px">Blend defumado no fogo, queijo prato e maionese da casa.</p><div class="ings"><span>Na Brasa</span><span>Defumado</span></div></div><div class="pr"><strong>R$ 42</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></article>
    <article class="item"><div><h3>Crispy Chicken Especial</h3><p style="font-size:12.5px;color:#a8a29e;margin-top:3px">Frango super crocante, alface americana e honey mustard.</p><div class="ings"><span>Crocante</span><span>Molho Casa</span></div></div><div class="pr"><strong>R$ 34</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></article>
    <article class="item"><div><h3>Batata Rústica Suprema 400g</h3><p style="font-size:12.5px;color:#a8a29e;margin-top:3px">Páprica defumada, cheddar quente e farofa de bacon.</p><div class="ings"><span>400g</span><span>Cheddar</span></div></div><div class="pr"><strong>R$ 26</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></article>
  </div>
  <p style="margin-top:26px;text-align:center;font-size:12px;color:#78716c">{{nome}} · {{cidade}} · Site criado por Metazito</p>
</main>
<a class="bar" href="{{whatsapp_link}}" target="_blank" rel="noreferrer"><span>🍔 Pedir Direto no WhatsApp</span><span>Finalizar →</span></a>
</body></html>`;
  }
  if (variante === 2) {
    // Delivery Vermelho Express — Bento Vibrante Claro + Foto Redonda + Cards Coloridos
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Smash Express</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#fff7f0;color:#1c1917;line-height:1.45}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:20px 24px 42px}
.nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
.bento{display:grid;grid-template-columns:1.2fr .8fr;gap:16px}
.red-box{background:#dc2626;color:#fff;border-radius:26px;padding:34px;display:flex;flex-direction:column;justify-content:space-between}
.red-box h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,5vw,56px);line-height:.98;text-transform:uppercase;margin-top:10px}
.pic-box{border-radius:26px;overflow:hidden;border:4px solid #dc2626;min-height:300px;position:relative}
.pic-box img{width:100%;height:100%;object-fit:cover;display:block}
.badge{position:absolute;top:14px;right:14px;padding:8px 14px;border-radius:99px;background:#facc15;color:#1c1917;font-weight:900;font-size:13px}
.combos{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:16px}
.c{background:#fff;border:2px solid rgba(28,25,23,.1);border-radius:20px;padding:22px}
.c strong{display:block;font-size:28px;color:#dc2626;margin:8px 0}
.btn{display:inline-block;padding:13px 24px;border-radius:12px;background:#facc15;color:#1c1917;font-weight:900;font-size:14px;margin-top:18px;align-self:flex-start}
@media(max-width:840px){.bento,.combos{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong style="font-family:'Space Grotesk',sans-serif;font-size:23px;color:#dc2626">🍔 {{nome}}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:10px 18px;border-radius:99px;background:#dc2626;color:#fff;font-weight:800;font-size:13px">Pedir em 1 Clique</a></header>
  <section class="bento">
    <div class="red-box">
      <div><span style="font-size:12px;font-weight:800;background:rgba(0,0,0,.22);padding:5px 12px;border-radius:99px">⚡ ENTREGA EM 30 MIN · {{cidade}}</span><h1>${v.titulo}</h1><p style="margin-top:12px;opacity:.92">Pão brioche selado na manteiga, carne fresca moída todo dia e entrega quentinha direto do WhatsApp.</p></div>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Fazer meu Pedido Agora →</a>
    </div>
    <div class="pic-box"><img src="{{foto}}" alt="{{nome}}"/><span class="badge">★ {{nota}} ({{avaliacoes}})</span></div>
  </section>
  <section class="combos">
    <article class="c"><small style="color:#dc2626;font-weight:900">CAMPEÃO DE VENDAS</small><h3 style="margin-top:4px">Smash Duplo Bacon</h3><strong>R$ 36</strong><p style="font-size:13px;color:#57534e">2× 90g, cheddar inglês, bacon e molho especial.</p></article>
    <article class="c" style="border-color:#dc2626"><small style="color:#dc2626;font-weight:900">COMBO INDIVIDUAL</small><h3 style="margin-top:4px">Burger + Fritas + Refri</h3><strong>R$ 49</strong><p style="font-size:13px;color:#57534e">Completo e sem taxa escondida de aplicativo.</p></article>
    <article class="c"><small style="color:#dc2626;font-weight:900">PARA DIVIDIR</small><h3 style="margin-top:4px">Box Família 4 Burgers</h3><strong>R$ 139</strong><p style="font-size:13px;color:#57534e">4 burgers artesanais + batata grande + refrigerante 2L.</p></article>
  </section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#78716c"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  // Variante 3: Smokehouse Laranja Dark — Poster Tipográfico Full-Width + Quadro Numerado 01-04
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Smokehouse &amp; Brasa</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#09090c;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.poster{border:2px solid #f97316;border-radius:18px;overflow:hidden;display:grid;grid-template-columns:1.1fr .9fr}
.p-l{padding:36px;background:#111116;display:flex;flex-direction:column;justify-content:space-between}
.p-l h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(36px,5.2vw,60px);line-height:.96;text-transform:uppercase;color:#fff}
.p-l h1 span{color:#f97316}
.p-r{min-height:330px;position:relative}.p-r img{width:100%;height:100%;object-fit:cover;display:block}
.board{margin-top:22px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.b{background:#121218;border-top:3px solid #f97316;padding:20px;border-radius:0 0 12px 12px}
.b small{font-family:'Space Grotesk',sans-serif;font-size:24px;color:#f97316;font-weight:800;display:block}
.b strong{display:block;font-size:22px;margin-top:10px;color:#fb923c}
.cta{display:inline-block;margin-top:20px;padding:14px 26px;background:#f97316;color:#09090c;font-weight:900;text-transform:uppercase;font-size:13.5px;border-radius:8px;align-self:flex-start}
@media(max-width:860px){.poster,.board{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="poster">
    <div class="p-l">
      <div><span style="color:#f97316;font-size:12px;font-weight:800;letter-spacing:.18em">🔥 SMOKEHOUSE · {{cidade}} · ★ {{nota}}</span><h1 style="margin-top:12px">{{nome}} <span>NA BRASA</span></h1><p style="margin-top:12px;color:#94a3b8">${v.titulo}. Defumação em lenha frutífera, costela desfiada e cheddar artesanal.</p></div>
      <a class="cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir na Brasa →</a>
    </div>
    <div class="p-r"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="board">
    <div class="b"><small>01</small><h3>Pitmaster 200g</h3><p style="font-size:12.5px;color:#94a3b8;margin-top:4px">Carne na brasa, costela BBQ e queijo prato.</p><strong>R$ 44</strong></div>
    <div class="b"><small>02</small><h3>Double Fire Smash</h3><p style="font-size:12.5px;color:#94a3b8;margin-top:4px">Duplo smash, jalapeño e cheddar quente.</p><strong>R$ 38</strong></div>
    <div class="b"><small>03</small><h3>Costela Defumada 8h</h3><p style="font-size:12.5px;color:#94a3b8;margin-top:4px">Porção com barbecue artesanal e fritas.</p><strong>R$ 69</strong></div>
    <div class="b"><small>04</small><h3>Combo Brasa Casal</h3><p style="font-size:12.5px;color:#94a3b8;margin-top:4px">2 burgers + batata rústica + 2 bebidas.</p><strong>R$ 89</strong></div>
  </section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#64748b"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
}

// =========================================================================
// 4. RESTAURANTES & BISTRÔ — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function restauranteHtml(variante: 1 | 2 | 3, v: { selo: string; titulo: string }): string {
  if (variante === 1) {
    // Bistrô Noturno Full-Bleed + Barra de Reserva Flutuante
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Bistrô &amp; Vinhos</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#120f0d;color:#faf5f0;line-height:1.55}a{color:inherit;text-decoration:none}
.hero{min-height:66vh;padding:28px 36px 46px;background:linear-gradient(180deg,rgba(12,9,7,.42),rgba(12,9,7,.9)),url('{{foto}}') center/cover;display:flex;flex-direction:column;justify-content:space-between;text-align:center}
.nav,.wrap{max-width:1100px;width:100%;margin:0 auto}
.nav{display:flex;justify-content:space-between;align-items:center}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(38px,5.8vw,66px);line-height:1.03;margin-top:10px}
.res{max-width:940px;margin:-34px auto 0;background:#1c1714;border:1px solid rgba(194,109,58,.4);border-radius:14px;padding:16px 20px;display:grid;grid-template-columns:repeat(3,1fr) auto;gap:12px;align-items:center}
.res small{display:block;font-size:10.5px;color:#c26d3a;text-transform:uppercase;font-weight:800}
.res a{padding:13px 22px;border-radius:10px;background:#c26d3a;color:#fff;font-weight:800;font-size:13px}
.carta{display:grid;grid-template-columns:1fr 1fr;gap:32px;padding:42px 24px}
.line{padding:14px 0;border-bottom:1px dotted rgba(250,245,240,.2)}
.line-t{display:flex;justify-content:space-between;font-family:'Playfair Display',serif;font-size:20px}
.line-t span{color:#e08a54}
.foot{padding:22px;text-align:center;font-size:12px;color:#a8998a;border-top:1px solid rgba(250,245,240,.1)}
@media(max-width:820px){.res,.carta{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <header class="nav"><strong style="font-family:'Playfair Display',serif;font-size:25px">{{nome}}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 18px;border:1px solid #c26d3a;border-radius:6px;font-size:12.5px;font-weight:700">Reservar Mesa</a></header>
  <div style="margin:auto;max-width:700px"><small style="color:#e08a54;font-weight:800;letter-spacing:.2em;text-transform:uppercase">${v.selo}</small><h1>${v.titulo}</h1></div>
</section>
<div class="res">
  <div><small>Horário</small><strong>Ter–Dom · 12h às 23h</strong></div>
  <div><small>Avaliação</small><strong>★ {{nota}} ({{avaliacoes}})</strong></div>
  <div><small>Endereço</small><strong>{{endereco}}</strong></div>
  <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Mesa →</a>
</div>
<main class="wrap carta">
  <div>
    <div class="line"><div class="line-t"><b>Burrata Artesanal ao Pesto</b><span>R$ 48</span></div><p style="font-size:13px;color:#c4b5a5">Tomates confitados na lenha e pão de fermentação natural.</p></div>
    <div class="line"><div class="line-t"><b>Risoto de Funghi &amp; Filé Mignon</b><span>R$ 86</span></div><p style="font-size:13px;color:#c4b5a5">Arroz arbóreo, parmesão 24 meses e medalhão selado.</p></div>
  </div>
  <div>
    <div class="line"><div class="line-t"><b>Salmão com Purê Trufado</b><span>R$ 79</span></div><p style="font-size:13px;color:#c4b5a5">Crosta de ervas frescas e legumes tostados.</p></div>
    <div class="line"><div class="line-t"><b>Tiramisù Clássico da Casa</b><span>R$ 32</span></div><p style="font-size:13px;color:#c4b5a5">Mascarpone fresco, espresso e cacau 70%.</p></div>
  </div>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
  }
  if (variante === 2) {
    // Trattoria Italiana Clássica — Folha de Cardápio Papel Creme com Moldura Dupla
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Osteria &amp; Massas</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f5efe4;color:#261b14;padding:22px}a{color:inherit;text-decoration:none}
.sheet{max-width:1060px;margin:0 auto;background:#fbf8f2;border:3px double #8c1d18;padding:34px 38px}
.crest{text-align:center;border-bottom:1px solid rgba(140,29,24,.25);padding-bottom:22px}
.crest h1{font-family:'Playfair Display',serif;font-size:clamp(34px,5vw,56px);color:#8c1d18;margin-top:6px}
.ribbon{height:210px;margin:22px 0;border-radius:10px;overflow:hidden;border:1px solid rgba(140,29,24,.25)}
.ribbon img{width:100%;height:100%;object-fit:cover;display:block}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:20px}
.cols h2{font-family:'Playfair Display',serif;font-size:22px;color:#8c1d18;border-bottom:1px solid #8c1d18;padding-bottom:6px;margin-bottom:12px}
.it{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px dotted rgba(38,27,20,.22);font-size:14px}
.it strong{color:#8c1d18}
.cta-row{margin-top:26px;padding:18px 24px;background:#8c1d18;color:#fff;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.cta-row a{padding:10px 20px;background:#fbf8f2;color:#8c1d18;font-weight:900;font-size:13px}
@media(max-width:780px){.cols{grid-template-columns:1fr}.sheet{padding:22px}}
</style></head><body>
<div class="sheet">
  <header class="crest"><small style="letter-spacing:.22em;text-transform:uppercase;color:#8c1d18;font-weight:800">${v.selo} · {{cidade}}</small><h1>{{nome}}</h1><p style="font-style:italic;font-family:'Playfair Display',serif;color:#6b5a4d;margin-top:4px">${v.titulo}</p></header>
  <div class="ribbon"><img src="{{foto}}" alt="{{nome}}"/></div>
  <section class="cols">
    <div>
      <h2>Massas Artesanais</h2>
      <div class="it"><span>Tagliatelle ao Ragu 8h</span><strong>R$ 68</strong></div>
      <div class="it"><span>Ravioli de Burrata &amp; Limão</span><strong>R$ 72</strong></div>
      <div class="it"><span>Gnocchi da Nonna ao Pomodoro</span><strong>R$ 58</strong></div>
    </div>
    <div>
      <h2>Vinhos &amp; Sobremesas</h2>
      <div class="it"><span>Carta de Vinhos Italianos</span><strong>Taça R$ 34</strong></div>
      <div class="it"><span>Tiramisù Tradicional</span><strong>R$ 32</strong></div>
      <div class="it"><span>Panna Cotta com Frutas Vermelhas</span><strong>R$ 29</strong></div>
    </div>
  </section>
  <div class="cta-row"><span>📍 {{endereco}} · ★ {{nota}} no Google</span><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Mesa no WhatsApp →</a></div>
  <p style="text-align:center;font-size:11.5px;color:#8a7768;margin-top:16px">Site criado por Metazito</p>
</div></body></html>`;
  }
  // Variante 3: Casa Oliva Contemporânea — Bento Grid Verde-Oliva & Off-White
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Cozinha Autoral</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#eef2eb;color:#1b2419;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.15fr .85fr .8fr;gap:16px}
.card{border-radius:24px;padding:28px;background:#fff;border:1px solid rgba(27,36,25,.1)}
.olive{background:#2d4224;color:#f5f7f2;display:flex;flex-direction:column;justify-content:space-between}
.olive h1{font-family:'Playfair Display',serif;font-size:clamp(32px,4.2vw,48px);line-height:1.04;margin-top:12px}
.olive a{display:inline-block;margin-top:20px;padding:13px 22px;border-radius:99px;background:#d9f99d;color:#1b2419;font-weight:900;font-size:13px;align-self:flex-start}
.pic{padding:0;overflow:hidden;min-height:310px;border-radius:160px 160px 24px 24px}
.pic img{width:100%;height:100%;object-fit:cover;display:block}
.stack{display:grid;gap:16px}
.menu-row{margin-top:16px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.dish{background:#fff;border-radius:18px;padding:20px;border:1px solid rgba(27,36,25,.1)}
.dish strong{color:#3f6212;font-size:20px;display:block;margin-top:8px}
@media(max-width:860px){.bento,.menu-row{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="card olive">
      <div><small style="color:#bef264;letter-spacing:.16em;text-transform:uppercase;font-weight:800">${v.selo} · {{cidade}}</small><h1>${v.titulo}</h1><p style="margin-top:10px;opacity:.88;font-size:14px">Produtos orgânicos sazonais, menu degustação e jardim ao ar livre.</p></div>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Experiência →</a>
    </div>
    <div class="card pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="stack">
      <div class="card"><small style="color:#3f6212;font-weight:800">MENU DEGUSTAÇÃO</small><h3 style="font-family:'Playfair Display',serif;font-size:22px;margin-top:6px">4 Tempos do Chef</h3><strong style="display:block;font-size:26px;color:#3f6212;margin-top:6px">R$ 165</strong><p style="font-size:12.5px;color:#566353;margin-top:4px">Entrada, principal, sobremesa e taça.</p></div>
      <div class="card" style="background:#f7faef"><strong style="font-size:26px;color:#3f6212">★ {{nota}}</strong><p style="font-size:12.5px;color:#566353;margin-top:4px">{{avaliacoes}} avaliações · {{endereco}}</p></div>
    </div>
  </section>
  <section class="menu-row">
    <div class="dish"><h3>Peixe Fresco do Dia</h3><p style="font-size:12.5px;color:#566353">Purê de mandioquinha e ervas colhidas na horta.</p><strong>R$ 84</strong></div>
    <div class="dish"><h3>Risoto de Cogumelos</h3><p style="font-size:12.5px;color:#566353">Shimeji, porcini e queijo artesanal da serra.</p><strong>R$ 74</strong></div>
    <div class="dish"><h3>Drinks Botânicos</h3><p style="font-size:12.5px;color:#566353">Coquetelaria fresca e vinhos biodinâmicos.</p><strong>R$ 36</strong></div>
  </section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#566353"><strong>{{nome}}</strong> · Site criado por Metazito</p>
</div></body></html>`;
}

export const MODELOS_COMERCIO_FOOD: ModeloModernoDef[] = [
  // LOJAS VIRTUAIS (3 arquiteturas completamente diferentes)
  {
    slug: "mzt-loja-1",
    nome: "Lojas Virtuais · Boutique Lookbook Editorial",
    categoria: "Lojas Virtuais",
    exemplo: { nome: "Maison Aura Store", cidade: "Florianópolis, SC", endereco: "Rua Bocaiúva, 1890", nota: "4,9", avaliacoes: "310", foto: "/modelos-fotos/loja.jpg" },
    html: lojaLookbookHtml({
      selo: "Coleção Exclusiva",
      headline: "Curadoria autoral com entrega rápida.",
      produtos: [
        { badge: "Mais vendido", nome: "Kit Skincare Essencial", de: "R$ 249", por: "R$ 189", parc: "6× sem juros", opts: ["50ml", "100ml"], cor: "linear-gradient(135deg,#292524,#57534e)" },
        { badge: "Novo", nome: "Óculos Acetato Solar", de: "R$ 320", por: "R$ 259", parc: "6× sem juros", opts: ["Tartaruga", "Preto"], cor: "linear-gradient(135deg,#78350f,#b45309)" },
        { badge: "Clássico", nome: "Bolsa Couro Minimal", de: "R$ 490", por: "R$ 389", parc: "6× sem juros", opts: ["Creme", "Caramelo"], cor: "linear-gradient(135deg,#44403c,#78716c)" },
        { badge: "−20% PIX", nome: "Box Presente Premium", de: "R$ 360", por: "R$ 289", parc: "6× sem juros", opts: ["P", "M", "G"], cor: "linear-gradient(135deg,#18181b,#3f3f46)" },
      ],
    }),
  },
  {
    slug: "mzt-loja-2",
    nome: "Lojas Virtuais · Tech & Ofertas Bento Dark",
    categoria: "Lojas Virtuais",
    exemplo: { nome: "TechPoint Store", cidade: "Campinas, SP", endereco: "Av. Norte-Sul, 950", nota: "4,8", avaliacoes: "420", foto: "/modelos-fotos/ciberseguranca.jpg" },
    html: lojaBentoTechHtml({
      selo: "Catálogo Oficial Tech",
      headline: "Estoque imediato com garantia e NF-e.",
      produtos: [
        { badge: "Oferta", nome: "Headphone Pro ANC", de: "R$ 599", por: "R$ 449", parc: "10× R$ 44,90", opts: ["Preto", "Prata"], cor: "#10b981" },
        { badge: "Top 1", nome: "Smartwatch Ultra GPS", de: "R$ 890", por: "R$ 699", parc: "10× R$ 69,90", opts: ["44mm", "49mm"], cor: "#10b981" },
        { badge: "Express", nome: "Carregador MagSafe 3×1", de: "R$ 289", por: "R$ 219", parc: "6× R$ 36,50", opts: ["USB-C", "Turbo"], cor: "#10b981" },
        { badge: "Kit", nome: "Combo Home Office Pro", de: "R$ 1.190", por: "R$ 899", parc: "10× R$ 89,90", opts: ["Bivolt", "NF-e"], cor: "#10b981" },
      ],
    }),
  },
  {
    slug: "mzt-loja-3",
    nome: "Lojas Virtuais · Moda & Cosméticos Sidebar Rosé",
    categoria: "Lojas Virtuais",
    exemplo: { nome: "Flor de Seda Boutique", cidade: "Belo Horizonte, MG", endereco: "Savassi · BH", nota: "5,0", avaliacoes: "204", foto: "/modelos-fotos/beleza.jpg" },
    html: lojaSidebarModaHtml({
      selo: "Moda & Autocuidado",
      headline: "Peças desejadas com consultoria no WhatsApp.",
      produtos: [
        { badge: "Queridinho", nome: "Vestido Linho Fluido", de: "R$ 329", por: "R$ 259", parc: "6× R$ 43,16", opts: ["P", "M", "G", "GG"], cor: "#db2777" },
        { badge: "Novo", nome: "Conjunto Alfaiataria", de: "R$ 449", por: "R$ 359", parc: "6× R$ 59,83", opts: ["Rosé", "Off-White"], cor: "#be185d" },
        { badge: "Beleza", nome: "Sérum Vitamina C Pura", de: "R$ 189", por: "R$ 149", parc: "4× R$ 37,25", opts: ["30ml", "Vegano"], cor: "#f43f5e" },
        { badge: "VIP", nome: "Kit Presente Essência", de: "R$ 299", por: "R$ 229", parc: "6× R$ 38,16", opts: ["Embalado"], cor: "#9d174d" },
      ],
    }),
  },

  // SUSHI (3 arquiteturas diferentes)
  {
    slug: "mzt-sushi-1",
    nome: "Sushi · Omakase Dark Full-Bleed",
    categoria: "Sushi & Comida Japonesa",
    exemplo: { nome: "Kuro Omakase & Sushi", cidade: "Florianópolis, SC", endereco: "Av. Madre Benvenuta, 1120", nota: "4,9", avaliacoes: "430", foto: "/modelos-fotos/sushi.jpg" },
    html: sushiHtml(1, { selo: "Omakase & Delivery", titulo: "Cortes precisos e salmão fresco todo dia." }),
  },
  {
    slug: "mzt-sushi-2",
    nome: "Sushi · Minimalista Japonês Bento",
    categoria: "Sushi & Comida Japonesa",
    exemplo: { nome: "Hana Sushi House", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "4,9", avaliacoes: "312", foto: "/modelos-fotos/sushi.jpg" },
    html: sushiHtml(2, { selo: "Tradição Japonesa", titulo: "Combinados frescos feitos na hora." }),
  },
  {
    slug: "mzt-sushi-3",
    nome: "Sushi · Lounge Noturno Sidebar Ouro",
    categoria: "Sushi & Comida Japonesa",
    exemplo: { nome: "Sora Sushi Lounge", cidade: "Balneário Camboriú, SC", endereco: "Av. Atlântica, 1900", nota: "5,0", avaliacoes: "278", foto: "/modelos-fotos/sushi.jpg" },
    html: sushiHtml(3, { selo: "Balcão & Barcas VIP", titulo: "Gastronomia japonesa contemporânea." }),
  },

  // HAMBURGUERIA & DELIVERY (3 arquiteturas diferentes)
  {
    slug: "mzt-burger-1",
    nome: "Hamburgueria · App Delivery Amarelo",
    categoria: "Hamburgueria & Delivery",
    exemplo: { nome: "Forja Burger House", cidade: "Criciúma, SC", endereco: "Av. Centenário, 3210", nota: "4,8", avaliacoes: "388", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: burgerHtml(1, { titulo: "Blend Artesanal na Brasa" }),
  },
  {
    slug: "mzt-burger-2",
    nome: "Hamburgueria · Bento Vermelho Express",
    categoria: "Hamburgueria & Delivery",
    exemplo: { nome: "Brasa Smash Delivery", cidade: "Joinville, SC", endereco: "Rua Expedicionário Holz, 420", nota: "4,9", avaliacoes: "510", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: burgerHtml(2, { titulo: "Entrega Quentinha em 30 min" }),
  },
  {
    slug: "mzt-burger-3",
    nome: "Hamburgueria · Smokehouse Poster Dark",
    categoria: "Hamburgueria & Delivery",
    exemplo: { nome: "Smoke & Brioche", cidade: "Blumenau, SC", endereco: "Rua XV de Novembro, 1120", nota: "4,9", avaliacoes: "290", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: burgerHtml(3, { titulo: "Defumados & Burgers Autorais" }),
  },

  // RESTAURANTES & BISTRÔ (3 arquiteturas diferentes)
  {
    slug: "mzt-restaurante-1",
    nome: "Restaurantes · Bistrô Noturno & Reserva",
    categoria: "Restaurantes & Bistrô",
    exemplo: { nome: "Bistrô Brasa & Oliva", cidade: "Gramado, RS", endereco: "Av. Borges de Medeiros, 840", nota: "4,9", avaliacoes: "512", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: restauranteHtml(1, { selo: "Bistrô & Vinhos", titulo: "Jantares memoráveis em {{cidade}}" }),
  },
  {
    slug: "mzt-restaurante-2",
    nome: "Restaurantes · Trattoria Folha Clássica",
    categoria: "Restaurantes & Bistrô",
    exemplo: { nome: "Osteria Nonna Bella", cidade: "Caxias do Sul, RS", endereco: "Rua Sinimbu, 1480", nota: "4,9", avaliacoes: "390", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: restauranteHtml(2, { selo: "Cozinha Italiana", titulo: "Massas frescas e receitas de família" }),
  },
  {
    slug: "mzt-restaurante-3",
    nome: "Restaurantes · Casa Oliva Bento Contemporâneo",
    categoria: "Restaurantes & Bistrô",
    exemplo: { nome: "Casa Oliva Cozinha", cidade: "Florianópolis, SC", endereco: "Santo Antônio de Lisboa", nota: "5,0", avaliacoes: "265", foto: "/modelos-fotos/hotelaria.jpg" },
    html: restauranteHtml(3, { selo: "Cozinha Contemporânea", titulo: "Do campo à mesa com sabor autoral" }),
  },
];
