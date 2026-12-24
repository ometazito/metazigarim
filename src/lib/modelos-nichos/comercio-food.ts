import "server-only";

import type { ModeloModernoDef } from "@/lib/modelos-modernos";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// =========================================================================
// 1. LOJAS VIRTUAIS — E-COMMERCE REAL (CARRINHO, FILTROS, TAMANHOS, PARCELAS)
// =========================================================================
function lojaHtml(v: {
  tema: "claro" | "dark" | "boutique";
  bg: string;
  surf: string;
  txt: string;
  mut: string;
  acc: string;
  accTxt: string;
  borda: string;
  selo: string;
  headline: string;
  produtos: { badge: string; nome: string; de: string; por: string; parc: string; opts: string[] }[];
}): string {
  const serif = v.tema === "boutique" ? "'Playfair Display',Georgia,serif" : "'Space Grotesk',Inter,sans-serif";
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Loja Online</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.45}a{color:inherit;text-decoration:none}
.top-promo{background:${v.acc};color:${v.accTxt};text-align:center;padding:8px 16px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.store-head{border-bottom:1px solid ${v.borda};background:${v.surf};padding:14px 28px}
.store-head-in,.wrap{max-width:1200px;margin:0 auto}
.store-head-in{display:grid;grid-template-columns:auto 1fr auto;gap:22px;align-items:center}
.brand{font-family:${serif};font-size:23px;font-weight:800;letter-spacing:-.02em}
.search-mock{display:flex;align-items:center;justify-content:space-between;padding:9px 16px;border-radius:99px;border:1px solid ${v.borda};background:${v.bg};font-size:13px;color:${v.mut}}
.cart-pill{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:99px;background:${v.acc};color:${v.accTxt};font-weight:800;font-size:13px}
.cat-strip{border-bottom:1px solid ${v.borda};padding:11px 28px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;background:${v.bg}}
.cat-strip span{padding:6px 14px;border-radius:99px;border:1px solid ${v.borda};font-size:12px;font-weight:700;color:${v.mut}}
.cat-strip span:first-child{background:${v.txt};color:${v.bg};border-color:${v.txt}}
.wrap{padding:28px 24px}
.hero-shop{display:grid;grid-template-columns:1.1fr .9fr;border-radius:20px;overflow:hidden;border:1px solid ${v.borda};background:${v.surf}}
.hero-shop-l{padding:40px 38px;display:flex;flex-direction:column;justify-content:center}
.hero-shop-l small{font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${v.acc}}
.hero-shop-l h1{font-family:${serif};font-size:clamp(30px,4vw,46px);line-height:1.05;margin-top:8px}
.hero-shop-l p{margin-top:10px;font-size:14.5px;color:${v.mut}}
.hero-shop-cta{display:inline-flex;margin-top:20px;padding:13px 24px;border-radius:10px;background:${v.acc};color:${v.accTxt};font-weight:800;font-size:14px;align-self:flex-start}
.hero-shop-r{min-height:300px;position:relative;overflow:hidden;background:${v.bg}}
.hero-shop-r img{width:100%;height:100%;object-fit:cover;display:block}
.p-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:26px}
.p-card{border-radius:16px;overflow:hidden;border:1px solid ${v.borda};background:${v.surf};display:flex;flex-direction:column}
.p-thumb{height:175px;position:relative;overflow:hidden;background:${v.bg}}
.p-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.p-tag{position:absolute;top:10px;left:10px;padding:4px 9px;border-radius:6px;background:${v.acc};color:${v.accTxt};font-size:10.5px;font-weight:900;text-transform:uppercase}
.p-body{padding:15px;display:flex;flex-direction:column;gap:6px;flex:1}
.p-stars{color:#f59e0b;font-size:12px}
.p-body h3{font-size:15px;font-weight:800}
.p-opts{display:flex;gap:5px;flex-wrap:wrap;margin-top:2px}
.p-opts i{font-style:normal;padding:2px 7px;border-radius:5px;border:1px solid ${v.borda};font-size:10.5px;font-weight:700;color:${v.mut}}
.p-prices{margin-top:auto;padding-top:8px}
.p-old{font-size:11.5px;text-decoration:line-through;color:${v.mut}}
.p-now{font-size:21px;font-weight:900;color:${v.acc}}
.p-parc{font-size:11px;color:${v.mut}}
.p-buy{display:block;text-align:center;margin-top:10px;padding:10px;border-radius:9px;background:${v.txt};color:${v.bg};font-size:12.5px;font-weight:800}
.trust4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:28px}
.trust4 div{padding:14px;border-radius:12px;border:1px solid ${v.borda};background:${v.surf};font-size:12.5px;font-weight:700;text-align:center}
.foot{margin-top:34px;padding:22px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:920px){.store-head-in,.hero-shop,.p-grid,.trust4{grid-template-columns:1fr}.search-mock{display:none}}
</style></head><body>
<div class="top-promo">🚚 FRETE GRÁTIS ACIMA DE R$ 199 · 10% OFF NO PIX · ENVIO PARA TODO O BRASIL</div>
<header class="store-head"><div class="store-head-in">
  <div class="brand">{{nome}}</div>
  <div class="search-mock"><span>🔍 Buscar produtos, coleções ou ofertas...</span><span>⌘K</span></div>
  <a class="cart-pill" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">🛒 Sacola · Comprar</a>
</div></header>
<div class="cat-strip"><span>Todos os produtos</span><span>Lançamentos</span><span>Mais Vendidos</span><span>Kits &amp; Combos</span><span>Ofertas PIX</span></div>
<main class="wrap">
  <section class="hero-shop">
    <div class="hero-shop-l">
      <small>${v.selo} · {{cidade}}</small>
      <h1>${v.headline}</h1>
      <p>Escolha seus produtos favoritos e finalize o pedido em segundos direto pelo WhatsApp com atendimento humano.</p>
      <a class="hero-shop-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Ver Catálogo no WhatsApp →</a>
    </div>
    <div class="hero-shop-r"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="p-grid">
    ${v.produtos
      .map(
        (p) => `<article class="p-card">
      <div class="p-thumb"><img src="{{foto}}" alt="${p.nome}"/><span class="p-tag">${p.badge}</span></div>
      <div class="p-body">
        <div class="p-stars">★★★★★ (4,9)</div>
        <h3>${p.nome}</h3>
        <div class="p-opts">${p.opts.map((o) => `<i>${o}</i>`).join("")}</div>
        <div class="p-prices"><div class="p-old">de ${p.de}</div><div class="p-now">${p.por}</div><div class="p-parc">${p.parc}</div></div>
        <a class="p-buy" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Comprar no WhatsApp</a>
      </div>
    </article>`,
      )
      .join("")}
  </section>
  <div class="trust4"><div>🔒 Compra 100% Segura</div><div>⚡ Envio Rápido</div><div>💳 Até 6× sem Juros</div><div>💬 Troca Garantida</div></div>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · ★ {{nota}} no Google · Site criado por Metazito</footer>
</body></html>`;
}

// =========================================================================
// 2. SUSHI & COMIDA JAPONESA — KANJI + CARDÁPIO POR PEÇAS + DELIVERY TIMER
// =========================================================================
function sushiHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; selo: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Sushi &amp; Culinária Japonesa</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.jp-wrap{max-width:1160px;margin:0 auto;padding:0 24px}
.jp-nav{display:flex;justify-content:space-between;align-items:center;padding:18px 0;border-bottom:1px solid ${v.borda}}
.jp-brand{display:flex;align-items:center;gap:12px;font-family:'Playfair Display',serif;font-size:24px;font-weight:700}
.jp-seal{width:34px;height:34px;border-radius:4px;background:${v.acc};color:#fff;display:grid;place-items:center;font-size:15px;font-weight:900}
.jp-hero{display:grid;grid-template-columns:1fr 1.15fr;gap:34px;align-items:center;padding:42px 0;position:relative}
.kanji{position:absolute;right:0;top:16px;font-size:120px;font-weight:900;opacity:.06;pointer-events:none;writing-mode:vertical-rl}
.jp-hero h1{font-family:'Playfair Display',serif;font-size:clamp(34px,5vw,56px);line-height:1.05;margin-top:12px}
.jp-pill{display:inline-flex;gap:8px;padding:6px 12px;border:1px solid ${v.acc};color:${v.acc};font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.jp-foto{height:360px;border-radius:16px;overflow:hidden;border:1px solid ${v.borda};position:relative}
.jp-foto img{width:100%;height:100%;object-fit:cover;display:block}
.jp-time{position:absolute;bottom:14px;left:14px;padding:8px 14px;border-radius:8px;background:rgba(0,0,0,.82);color:#fff;font-size:12.5px;font-weight:700}
.menu-tabs{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0 22px;border-bottom:1px solid ${v.borda};padding-bottom:14px}
.menu-tabs span{padding:7px 15px;border-radius:6px;border:1px solid ${v.borda};font-size:12.5px;font-weight:700}
.menu-tabs span:first-child{background:${v.acc};color:#fff;border-color:${v.acc}}
.menu-2col{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.dish{padding:18px 20px;border-radius:12px;background:${v.surf};border:1px solid ${v.borda};display:flex;justify-content:space-between;gap:16px;align-items:center}
.dish-pcs{display:inline-block;padding:2px 8px;border-radius:4px;background:${v.acc}22;color:${v.acc};font-size:11px;font-weight:800;margin-bottom:5px}
.dish h3{font-size:16.5px;font-weight:800}
.dish p{font-size:13px;color:${v.mut};margin-top:3px}
.dish-price{text-align:right;flex:none}
.dish-price strong{display:block;font-size:20px;color:${v.acc};font-weight:900}
.dish-price a{display:inline-block;margin-top:6px;padding:6px 12px;border-radius:6px;background:${v.acc};color:#fff;font-size:11.5px;font-weight:800}
.foot{margin-top:42px;padding:24px 0;border-top:1px solid ${v.borda};display:flex;justify-content:space-between;font-size:12.5px;color:${v.mut};flex-wrap:wrap;gap:10px}
@media(max-width:840px){.jp-hero,.menu-2col{grid-template-columns:1fr}}
</style></head><body>
<div class="jp-wrap">
  <header class="jp-nav">
    <div class="jp-brand"><span class="jp-seal">寿</span><span>{{nome}}</span></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:10px 18px;border-radius:6px;background:${v.acc};color:#fff;font-weight:800;font-size:13px">Pedir Delivery →</a>
  </header>
  <section class="jp-hero">
    <div class="kanji">本格寿司</div>
    <div>
      <span class="jp-pill">${v.selo}</span>
      <h1>${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};font-size:15.5px">Salmão fresco recebido diariamente, arroz temperado na hora e entrega cuidadosa em {{cidade}}.</p>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:22px;padding:14px 26px;border-radius:8px;background:${v.acc};color:#fff;font-weight:800">Fazer Pedido no WhatsApp →</a>
    </div>
    <div class="jp-foto"><img src="{{foto}}" alt="{{nome}}"/><div class="jp-time">⏱ Entrega 35–45 min · ★ {{nota}} ({{avaliacoes}})</div></div>
  </section>
  <div class="menu-tabs"><span>Combinados do Chef</span><span>Sashimis</span><span>Hot Rolls</span><span>Temakis</span><span>Barcas</span></div>
  <section class="menu-2col">
    <article class="dish"><div><span class="dish-pcs">32 PEÇAS</span><h3>Combinado Salmão Premium</h3><p>8 sashimis, 8 niguiris maçaricados, 8 uramakis Filadélfia e 8 hot rolls.</p></div><div class="dish-price"><strong>R$ 118</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir</a></div></article>
    <article class="dish"><div><span class="dish-pcs">20 PEÇAS</span><h3>Combinado Omakase Especial</h3><p>Seleção do sushiman com cortes nobres, trufa e raspas de limão siciliano.</p></div><div class="dish-price"><strong>R$ 94</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir</a></div></article>
    <article class="dish"><div><span class="dish-pcs">12 UNIDADES</span><h3>Hot Roll Crocante com Tarê</h3><p>Empanado na farinha panko, recheio de salmão fresco e cream cheese.</p></div><div class="dish-price"><strong>R$ 44</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir</a></div></article>
    <article class="dish"><div><span class="dish-pcs">60 PEÇAS</span><h3>Barca Família Completa</h3><p>Ideal para 3 a 4 pessoas com shoyu, gengibre, wasabi e sunomono cortesia.</p></div><div class="dish-price"><strong>R$ 198</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir</a></div></article>
  </section>
  <footer class="foot"><span><strong>{{nome}}</strong> · {{endereco}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

// =========================================================================
// 3. HAMBURGUERIA & DELIVERY — APP DE PEDIDO DIRETO (ABERTO AGORA + INGREDIENTES)
// =========================================================================
function burgerHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; accTxt: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Cardápio &amp; Delivery</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.45}a{color:inherit;text-decoration:none}
.app-top{position:relative;height:280px;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.92)),url('{{foto}}') center/cover;display:flex;align-items:flex-end;padding:28px}
.app-top-in,.wrap{max-width:1060px;margin:0 auto;width:100%}
.open-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;background:#16a34a;color:#fff;font-size:11.5px;font-weight:800;margin-bottom:10px}
.app-top h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,5vw,52px);color:#fff;line-height:1}
.app-meta{margin-top:8px;display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#e2e8f0;font-weight:600}
.wrap{padding:26px 24px 86px}
.combo-banner{padding:20px 24px;border-radius:16px;background:${v.acc};color:${v.accTxt};display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:24px}
.combo-banner strong{font-size:20px;font-weight:900;display:block}
.combo-banner a{padding:11px 20px;border-radius:10px;background:#090b0f;color:#fff;font-weight:800;font-size:13px}
.sec-h{font-family:'Space Grotesk',sans-serif;font-size:22px;font-weight:800;margin-bottom:14px;display:flex;justify-content:space-between}
.menu-list{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.item{display:grid;grid-template-columns:1fr 110px;gap:14px;padding:16px;border-radius:16px;background:${v.surf};border:1px solid ${v.borda};align-items:center}
.item h3{font-size:16.5px;font-weight:800}
.item p{font-size:12.5px;color:${v.mut};margin-top:4px}
.ings{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}
.ings span{padding:2px 7px;border-radius:5px;background:${v.acc}20;color:${v.acc};font-size:10.5px;font-weight:800}
.item-price{margin-top:10px;display:flex;align-items:center;gap:10px}
.item-price strong{font-size:19px;font-weight:900;color:${v.acc}}
.item-add{padding:6px 12px;border-radius:8px;background:${v.acc};color:${v.accTxt};font-size:12px;font-weight:900}
.item img{width:110px;height:110px;border-radius:12px;object-fit:cover;display:block}
.order-bar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);width:min(680px,92%);background:${v.acc};color:${v.accTxt};padding:13px 22px;border-radius:14px;display:flex;justify-content:space-between;align-items:center;font-weight:900;box-shadow:0 16px 40px rgba(0,0,0,.45)}
@media(max-width:780px){.menu-list{grid-template-columns:1fr}}
</style></head><body>
<header class="app-top"><div class="app-top-in">
  <span class="open-pill">● ABERTO AGORA · Delivery 25–35 min</span>
  <h1>{{nome}}</h1>
  <div class="app-meta"><span>★ {{nota}} ({{avaliacoes}} avaliações)</span><span>📍 {{endereco}} · {{cidade}}</span><span>🔥 ${v.titulo}</span></div>
</div></header>
<main class="wrap">
  <div class="combo-banner">
    <div><strong>🔥 COMBO CASAL: 2 Burgers + Batata Cheddar + 2 Refris</strong><span>Pedido direto sem taxas extras · R$ 84,00</span></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir Combo →</a>
  </div>
  <div class="sec-h"><span>🍔 Burgers na Brasa</span><span style="font-size:13px;color:${v.mut}">Cardápio Direto</span></div>
  <section class="menu-list">
    <article class="item"><div><h3>Smash Duplo Cheddar &amp; Bacon</h3><p>2× blends 90g selados na chapa, cheddar cremoso, bacon crocante e brioche.</p><div class="ings"><span>180g Carne</span><span>Cheddar</span><span>Bacon</span></div><div class="item-price"><strong>R$ 36</strong><a class="item-add" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></div><img src="{{foto}}" alt="Smash"/></article>
    <article class="item"><div><h3>Artesanal da Casa na Brasa</h3><p>Blend 180g assado no fogo, queijo prato, cebola caramelizada e maionese defumada.</p><div class="ings"><span>Na Brasa</span><span>Brioche</span><span>Defumado</span></div><div class="item-price"><strong>R$ 42</strong><a class="item-add" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></div><img src="{{foto}}" alt="Artesanal"/></article>
    <article class="item"><div><h3>Crispy Chicken Especial</h3><p>Sobrecoxa empanada super crocante, salada americana e molho honey mustard.</p><div class="ings"><span>Crocante</span><span>Molho Casa</span></div><div class="item-price"><strong>R$ 34</strong><a class="item-add" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></div><img src="{{foto}}" alt="Chicken"/></article>
    <article class="item"><div><h3>Batata Rústica Suprema</h3><p>Porção generosa 400g com páprica, cheddar quente e farofa de bacon.</p><div class="ings"><span>400g</span><span>Cheddar</span></div><div class="item-price"><strong>R$ 26</strong><a class="item-add" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">+ Pedir</a></div></div><img src="{{foto}}" alt="Batata"/></article>
  </section>
  <p style="margin-top:30px;text-align:center;font-size:12.5px;color:${v.mut}">{{nome}} · {{cidade}} · Site criado por Metazito</p>
</main>
<a class="order-bar" href="{{whatsapp_link}}" target="_blank" rel="noreferrer"><span>🍔 Fazer Pedido Direto no WhatsApp</span><span>Pedir Agora →</span></a>
</body></html>`;
}

// =========================================================================
// 4. RESTAURANTES & BISTRÔ — RESERVA DE MESA + CARTA CLÁSSICA 2 COLUNAS
// =========================================================================
function restauranteHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; selo: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Gastronomia</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.hero{min-height:66vh;padding:28px 40px 44px;background:linear-gradient(180deg,rgba(10,8,7,.45),rgba(10,8,7,.9)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between;text-align:center}
.nav{max-width:1120px;width:100%;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.brand{font-family:'Playfair Display',serif;font-size:26px;font-weight:700}
.hero-mid{max-width:740px;margin:auto}
.hero-mid h1{font-family:'Playfair Display',serif;font-size:clamp(38px,5.8vw,68px);line-height:1.02;margin-top:10px}
.res-bar{max-width:920px;margin:-34px auto 0;position:relative;z-index:10;background:${v.surf};border:1px solid ${v.borda};border-radius:14px;padding:16px 20px;display:grid;grid-template-columns:repeat(3,1fr) auto;gap:12px;align-items:center;box-shadow:0 20px 50px rgba(0,0,0,.22)}
.res-cell{padding:8px 12px;border-right:1px solid ${v.borda}}
.res-cell small{display:block;font-size:10.5px;text-transform:uppercase;letter-spacing:.1em;color:${v.mut}}
.res-cell strong{font-size:14px}
.res-btn{padding:13px 22px;border-radius:10px;background:${v.acc};color:#fff;font-weight:800;font-size:13.5px;white-space:nowrap}
.wrap{max-width:1080px;margin:0 auto;padding:54px 24px}
.carta-h{text-align:center;margin-bottom:34px}
.carta-h h2{font-family:'Playfair Display',serif;font-size:36px}
.carta-grid{display:grid;grid-template-columns:1fr 1fr;gap:34px}
.menu-line{padding:14px 0;border-bottom:1px dotted ${v.borda}}
.menu-top{display:flex;justify-content:space-between;font-family:'Playfair Display',serif;font-size:20px;font-weight:700}
.menu-top span{color:${v.acc}}
.menu-line p{font-size:13.5px;color:${v.mut};margin-top:4px}
.foot{padding:26px;border-top:1px solid ${v.borda};text-align:center;font-size:13px;color:${v.mut}}
@media(max-width:820px){.res-bar,.carta-grid{grid-template-columns:1fr}.res-cell{border-right:none;border-bottom:1px solid ${v.borda}}}
</style></head><body>
<section class="hero">
  <header class="nav"><div class="brand">{{nome}}</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 18px;border:1px solid ${v.acc};color:#fff;border-radius:6px;font-size:13px;font-weight:700">Reservar Mesa</a></header>
  <div class="hero-mid">
    <div style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:${v.acc};font-weight:800">${v.selo}</div>
    <h1>${v.titulo}</h1>
    <p style="margin-top:12px;color:#e2e8f0">Cozinha autoral, carta de vinhos selecionada e ambiente acolhedor em {{cidade}}.</p>
  </div>
</section>
<div class="res-bar">
  <div class="res-cell"><small>Atendimento</small><strong>Terça a Domingo · 12h–23h</strong></div>
  <div class="res-cell"><small>Avaliação</small><strong>★ {{nota}} ({{avaliacoes}} clientes)</strong></div>
  <div class="res-cell"><small>Localização</small><strong>{{endereco}}</strong></div>
  <a class="res-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Mesa →</a>
</div>
<main class="wrap">
  <div class="carta-h"><small style="color:${v.acc};font-weight:800;letter-spacing:.16em;text-transform:uppercase">MENU DA CASA</small><h2>Destaques do Chef</h2></div>
  <div class="carta-grid">
    <div>
      <div class="menu-line"><div class="menu-top"><b>Burrata Artesanal ao Pesto</b><span>R$ 48</span></div><p>Tomates confitados na lenha, pão de fermentação natural e azeite extra virgem.</p></div>
      <div class="menu-line"><div class="menu-top"><b>Risoto de Funghi &amp; Filé Mignon</b><span>R$ 86</span></div><p>Arroz arbóreo cremoso, parmesão maturado 24 meses e medalhão selado no ponto.</p></div>
      <div class="menu-line"><div class="menu-top"><b>Salmão Grelhado com Purê Trufado</b><span>R$ 79</span></div><p>Crosta de ervas frescas, legumes tostados e molho cítrico leve.</p></div>
    </div>
    <div>
      <div class="menu-line"><div class="menu-top"><b>Tagliatelle Fresco ao Ragu</b><span>R$ 68</span></div><p>Massa feita diariamente na casa com cozimento lento de 8 horas.</p></div>
      <div class="menu-line"><div class="menu-top"><b>Tiramisù Clássico da Casa</b><span>R$ 32</span></div><p>Mascarpone fresco, café espresso especial e cacau 70%.</p></div>
      <div class="menu-line"><div class="menu-top"><b>Harmonização de Vinhos &amp; Drinks</b><span>Carta</span></div><p>Rótulos sul-americanos, italianos e coquetelaria autoral.</p></div>
    </div>
  </div>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

export const MODELOS_COMERCIO_FOOD: ModeloModernoDef[] = [
  // LOJAS VIRTUAIS (3 estilos distintos de e-commerce)
  {
    slug: "mzt-loja-1",
    nome: "Lojas Virtuais · Boutique Minimalista",
    categoria: "Lojas Virtuais",
    exemplo: { nome: "Maison Aura Store", cidade: "Florianópolis, SC", endereco: "Rua Bocaiúva, 1890", nota: "4,9", avaliacoes: "310", foto: "/modelos-fotos/loja.jpg" },
    html: lojaHtml({
      tema: "boutique", bg: "#ffffff", surf: "#f8f7f5", txt: "#121212", mut: "#57534e", acc: "#18181b", accTxt: "#ffffff", borda: "rgba(18,18,18,.12)",
      selo: "Coleção Exclusiva", headline: "Curadoria autoral com entrega rápida.",
      produtos: [
        { badge: "Mais vendido", nome: "Kit Skincare Essencial", de: "R$ 249", por: "R$ 189", parc: "6× de R$ 31,50 sem juros", opts: ["50ml", "100ml", "Refil"] },
        { badge: "Novo", nome: "Óculos Acetato Solar", de: "R$ 320", por: "R$ 259", parc: "6× de R$ 43,16 sem juros", opts: ["Tartaruga", "Preto"] },
        { badge: "Combo", nome: "Bolsa Couro Minimal", de: "R$ 490", por: "R$ 389", parc: "6× de R$ 64,83 sem juros", opts: ["Creme", "Caramelo"] },
        { badge: "−20% PIX", nome: "Box Presente Premium", de: "R$ 360", por: "R$ 289", parc: "6× de R$ 48,16 sem juros", opts: ["P", "M", "G"] },
      ],
    }),
  },
  {
    slug: "mzt-loja-2",
    nome: "Lojas Virtuais · Tech & Ofertas Dark",
    categoria: "Lojas Virtuais",
    exemplo: { nome: "TechPoint Store", cidade: "Campinas, SP", endereco: "Av. Norte-Sul, 950", nota: "4,8", avaliacoes: "420", foto: "/modelos-fotos/ciberseguranca.jpg" },
    html: lojaHtml({
      tema: "dark", bg: "#090b10", surf: "#121622", txt: "#f8fafc", mut: "#94a3b8", acc: "#10b981", accTxt: "#042f2e", borda: "rgba(255,255,255,.12)",
      selo: "Catálogo Oficial Tech", headline: "Estoque imediato com garantia e NF-e.",
      produtos: [
        { badge: "Oferta", nome: "Headphone Pro ANC", de: "R$ 599", por: "R$ 449", parc: "10× de R$ 44,90", opts: ["Preto", "Prata"] },
        { badge: "Top 1", nome: "Smartwatch Ultra GPS", de: "R$ 890", por: "R$ 699", parc: "10× de R$ 69,90", opts: ["44mm", "49mm"] },
        { badge: "Express", nome: "Carregador MagSafe 3×1", de: "R$ 289", por: "R$ 219", parc: "6× de R$ 36,50", opts: ["USB-C", "Turbo"] },
        { badge: "Kit", nome: "Combo Home Office Pro", de: "R$ 1.190", por: "R$ 899", parc: "10× de R$ 89,90", opts: ["Bivolt", "NF-e"] },
      ],
    }),
  },
  {
    slug: "mzt-loja-3",
    nome: "Lojas Virtuais · Moda & Cosméticos Rosé",
    categoria: "Lojas Virtuais",
    exemplo: { nome: "Flor de Seda Boutique", cidade: "Belo Horizonte, MG", endereco: "Savassi · BH", nota: "5,0", avaliacoes: "204", foto: "/modelos-fotos/beleza.jpg" },
    html: lojaHtml({
      tema: "claro", bg: "#fdf4f7", surf: "#ffffff", txt: "#2c1420", mut: "#7b5868", acc: "#db2777", accTxt: "#ffffff", borda: "rgba(219,39,119,.16)",
      selo: "Moda & Autocuidado", headline: "Peças desejadas com consultoria no WhatsApp.",
      produtos: [
        { badge: "Queridinho", nome: "Vestido Linho Fluido", de: "R$ 329", por: "R$ 259", parc: "6× de R$ 43,16", opts: ["P", "M", "G", "GG"] },
        { badge: "Novo", nome: "Conjunto Alfaiataria", de: "R$ 449", por: "R$ 359", parc: "6× de R$ 59,83", opts: ["Rosé", "Off-White"] },
        { badge: "Beleza", nome: "Sérum Vitamina C Pura", de: "R$ 189", por: "R$ 149", parc: "4× de R$ 37,25", opts: ["30ml", "Vegano"] },
        { badge: "VIP", nome: "Kit Presente Essência", de: "R$ 299", por: "R$ 229", parc: "6× de R$ 38,16", opts: ["Embalado"] },
      ],
    }),
  },

  // SUSHI (3 estilos de culinária japonesa)
  {
    slug: "mzt-sushi-1",
    nome: "Sushi · Omakase Dark & Vermelho",
    categoria: "Sushi & Comida Japonesa",
    exemplo: { nome: "Kuro Omakase & Sushi", cidade: "Florianópolis, SC", endereco: "Av. Madre Benvenuta, 1120", nota: "4,9", avaliacoes: "430", foto: "/modelos-fotos/sushi.jpg" },
    html: sushiHtml({ bg: "#090809", surf: "#141214", txt: "#fafaf9", mut: "#a8a29e", acc: "#dc2626", borda: "rgba(255,255,255,.11)", selo: "Omakase & Delivery", titulo: "Cortes precisos e salmão fresco todo dia." }),
  },
  {
    slug: "mzt-sushi-2",
    nome: "Sushi · Minimalista Japonês Claro",
    categoria: "Sushi & Comida Japonesa",
    exemplo: { nome: "Hana Sushi House", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "4,9", avaliacoes: "312", foto: "/modelos-fotos/sushi.jpg" },
    html: sushiHtml({ bg: "#faf8f4", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#b91c1c", borda: "rgba(28,25,23,.12)", selo: "Tradição Japonesa", titulo: "Combinados frescos feitos na hora." }),
  },
  {
    slug: "mzt-sushi-3",
    nome: "Sushi · Lounge Noturno Dourado",
    categoria: "Sushi & Comida Japonesa",
    exemplo: { nome: "Sora Sushi Lounge", cidade: "Balneário Camboriú, SC", endereco: "Av. Atlântica, 1900", nota: "5,0", avaliacoes: "278", foto: "/modelos-fotos/sushi.jpg" },
    html: sushiHtml({ bg: "#0d0f14", surf: "#161922", txt: "#f8fafc", mut: "#94a3b8", acc: "#d97706", borda: "rgba(217,119,6,.25)", selo: "Balcão & Barcas VIP", titulo: "Gastronomia japonesa contemporânea." }),
  },

  // HAMBURGUERIA & DELIVERY (3 estilos de delivery burger)
  {
    slug: "mzt-burger-1",
    nome: "Hamburgueria · App Delivery Amarelo",
    categoria: "Hamburgueria & Delivery",
    exemplo: { nome: "Forja Burger House", cidade: "Criciúma, SC", endereco: "Av. Centenário, 3210", nota: "4,8", avaliacoes: "388", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: burgerHtml({ bg: "#0c0a09", surf: "#181412", txt: "#ffffff", mut: "#a8a29e", acc: "#facc15", accTxt: "#0c0a09", borda: "rgba(255,255,255,.11)", titulo: "Blend Artesanal na Brasa" }),
  },
  {
    slug: "mzt-burger-2",
    nome: "Hamburgueria · Delivery Vermelho Express",
    categoria: "Hamburgueria & Delivery",
    exemplo: { nome: "Brasa Smash Delivery", cidade: "Joinville, SC", endereco: "Rua Expedicionário Holz, 420", nota: "4,9", avaliacoes: "510", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: burgerHtml({ bg: "#fffaf5", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#dc2626", accTxt: "#ffffff", borda: "rgba(28,25,23,.12)", titulo: "Entrega Quentinha em 30 min" }),
  },
  {
    slug: "mzt-burger-3",
    nome: "Hamburgueria · Smokehouse Laranja Dark",
    categoria: "Hamburgueria & Delivery",
    exemplo: { nome: "Smoke & Brioche", cidade: "Blumenau, SC", endereco: "Rua XV de Novembro, 1120", nota: "4,9", avaliacoes: "290", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: burgerHtml({ bg: "#0a0a0d", surf: "#15151b", txt: "#f8fafc", mut: "#94a3b8", acc: "#f97316", accTxt: "#07080b", borda: "rgba(249,115,22,.24)", titulo: "Defumados & Burgers Autorais" }),
  },

  // RESTAURANTES & BISTRÔ (3 estilos gastronômicos)
  {
    slug: "mzt-restaurante-1",
    nome: "Restaurantes · Bistrô Reserva Noturno",
    categoria: "Restaurantes & Bistrô",
    exemplo: { nome: "Bistrô Brasa & Oliva", cidade: "Gramado, RS", endereco: "Av. Borges de Medeiros, 840", nota: "4,9", avaliacoes: "512", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: restauranteHtml({ bg: "#120f0d", surf: "#1c1714", txt: "#faf5f0", mut: "#c4b5a5", acc: "#c26d3a", borda: "rgba(250,245,240,.14)", selo: "Bistrô & Vinhos", titulo: "Jantares memoráveis em {{cidade}}" }),
  },
  {
    slug: "mzt-restaurante-2",
    nome: "Restaurantes · Trattoria Clássica Clara",
    categoria: "Restaurantes & Bistrô",
    exemplo: { nome: "Osteria Nonna Bella", cidade: "Caxias do Sul, RS", endereco: "Rua Sinimbu, 1480", nota: "4,9", avaliacoes: "390", foto: "/modelos-fotos/hamburgueria.jpg" },
    html: restauranteHtml({ bg: "#fbf8f3", surf: "#ffffff", txt: "#241c15", mut: "#6b5a4d", acc: "#991b1b", borda: "rgba(36,28,21,.13)", selo: "Cozinha Italiana", titulo: "Massas frescas e receitas de família" }),
  },
  {
    slug: "mzt-restaurante-3",
    nome: "Restaurantes · Gastronomia Verde Oliva",
    categoria: "Restaurantes & Bistrô",
    exemplo: { nome: "Casa Oliva Cozinha", cidade: "Florianópolis, SC", endereco: "Santo Antônio de Lisboa", nota: "5,0", avaliacoes: "265", foto: "/modelos-fotos/hotelaria.jpg" },
    html: restauranteHtml({ bg: "#f4f6f2", surf: "#ffffff", txt: "#1c241b", mut: "#566353", acc: "#3f6212", borda: "rgba(28,36,27,.12)", selo: "Cozinha Contemporânea", titulo: "Ingredientes frescos do campo à mesa" }),
  },
];
