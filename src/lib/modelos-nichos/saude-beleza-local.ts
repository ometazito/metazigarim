import "server-only";

import type { ModeloModernoDef } from "@/lib/modelos-modernos";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// =========================================================================
// 5. BARBEARIA — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function barbeariaHtml(variante: 1 | 2 | 3, v: { selo: string; titulo: string }): string {
  if (variante === 1) {
    // Clássica Ouro — Full-Bleed Vintage + Quadro Dourado de Serviços
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Barbearia Clássica</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0b0a09;color:#fafaf9;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{padding:26px 34px 46px;background:linear-gradient(90deg,rgba(11,10,9,.94) 45%,rgba(11,10,9,.52) 100%),url('{{foto}}') center/cover;border-bottom:2px solid #d4a056}
.wrap{max-width:1120px;margin:0 auto}
.nav{display:flex;justify-content:space-between;align-items:center;padding-bottom:32px}
.grid{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center}
.h1{font-family:'Playfair Display',serif;font-size:clamp(36px,5.4vw,60px);line-height:1.02;margin-top:10px}
.cta{display:inline-block;margin-top:22px;padding:14px 28px;background:#d4a056;color:#0b0a09;font-weight:900;font-size:13.5px;text-transform:uppercase;letter-spacing:.08em}
.board{background:#171411;border:2px solid #d4a056;padding:24px}
.board h3{font-family:'Playfair Display',serif;font-size:21px;text-align:center;color:#d4a056;border-bottom:1px solid rgba(212,160,86,.3);padding-bottom:10px;margin-bottom:12px}
.ln{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px dotted rgba(212,160,86,.28);font-size:14px}
.ln strong{color:#d4a056}
.barbers{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:34px 24px}
.b{background:#15120f;border:1px solid rgba(212,160,86,.22);padding:20px;text-align:center}
.foot{padding:20px;text-align:center;font-size:12px;color:#a8a29e;border-top:1px solid rgba(255,255,255,.08)}
@media(max-width:840px){.grid,.barbers{grid-template-columns:1fr}}
</style></head><body>
<section class="hero"><div class="wrap">
  <header class="nav"><strong style="font-family:'Playfair Display',serif;font-size:25px">✂ {{nome}}</strong><span style="color:#d4a056;font-size:12.5px;font-weight:800">★ {{nota}} · {{cidade}}</span></header>
  <div class="grid">
    <div><small style="color:#d4a056;font-weight:800;letter-spacing:.16em;text-transform:uppercase">${v.selo}</small><h1 class="h1">${v.titulo}</h1><p style="margin-top:10px;color:#d6d3d1">Navalha precisa, toalha quente e bebida cortesia.</p><a class="cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Horário →</a></div>
    <div class="board"><h3>TABELA DE SERVIÇOS</h3><div class="ln"><span>Corte Masculino / Degradê</span><strong>R$ 55</strong></div><div class="ln"><span>Barba na Toalha Quente</span><strong>R$ 45</strong></div><div class="ln"><span>Combo Corte + Barba</span><strong>R$ 90</strong></div><div class="ln" style="border:none"><span>Clube VIP Mensal Ilimitado</span><strong>R$ 149</strong></div></div>
  </div>
</div></section>
<main class="wrap barbers">
  <div class="b"><strong style="color:#d4a056">Lucas Ferreira</strong><p style="font-size:12.5px;color:#a8a29e;margin-top:4px">Degradê &amp; Visagismo</p></div>
  <div class="b"><strong style="color:#d4a056">Rafael Mendes</strong><p style="font-size:12.5px;color:#a8a29e;margin-top:4px">Barboterapia Clássica</p></div>
  <div class="b"><strong style="color:#d4a056">Gustavo Dias</strong><p style="font-size:12.5px;color:#a8a29e;margin-top:4px">Navalhado &amp; Social</p></div>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</footer>
</body></html>`;
  }
  if (variante === 2) {
    // Barber Club Claro — Bento Moderno com Seletor Visual de Horários
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Barber Club</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f7f4ef;color:#1c1917;line-height:1.45}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:22px 24px 40px}
.bento{display:grid;grid-template-columns:1.15fr .85fr .9fr;gap:16px}
.card{background:#fff;border:1px solid rgba(28,25,23,.1);border-radius:22px;padding:26px}
.hero-t h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4vw,46px);line-height:1.03;margin-top:10px}
.pic{padding:0;overflow:hidden;min-height:300px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.slots{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin:14px 0}
.slots span{padding:10px;border-radius:10px;background:#fff7ed;border:1px solid #fed7aa;color:#c2410c;font-weight:800;font-size:13px;text-align:center}
.slots span:first-child{background:#ea580c;color:#fff;border-color:#ea580c}
.btn{display:block;text-align:center;padding:13px;border-radius:12px;background:#ea580c;color:#fff;font-weight:900;font-size:13.5px}
.strip{margin-top:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.s{background:#fff;border-radius:16px;padding:18px;border:1px solid rgba(28,25,23,.1)}
.s strong{display:block;font-size:22px;color:#ea580c;margin-top:4px}
@media(max-width:860px){.bento,.strip{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="card hero-t" style="display:flex;flex-direction:column;justify-content:space-between">
      <div><span style="padding:5px 12px;border-radius:99px;background:#ffedd5;color:#c2410c;font-size:11px;font-weight:800">${v.selo} · {{cidade}}</span><h1>${v.titulo}</h1><p style="margin-top:10px;color:#57534e;font-size:14px">Hora marcada sem fila, café especial e equipe especialista em visagismo.</p></div>
      <div style="font-size:13px;color:#57534e;margin-top:16px">★ <strong style="color:#1c1917">{{nota}}</strong> ({{avaliacoes}} avaliações) · {{endereco}}</div>
    </div>
    <div class="card pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="card" style="background:#1c1917;color:#fff;display:flex;flex-direction:column;justify-content:space-between">
      <div><small style="color:#fb923c;font-weight:800">HORÁRIOS HOJE</small><h3 style="font-size:20px;margin-top:4px">Escolha seu horário</h3>
      <div class="slots"><span>10:00</span><span>11:30</span><span>14:30</span><span>16:00</span><span>17:30</span><span>19:00</span></div></div>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Confirmar no WhatsApp →</a>
    </div>
  </section>
  <section class="strip">
    <div class="s"><small>40 MIN</small><h4>Corte Degradê</h4><strong>R$ 55</strong></div>
    <div class="s"><small>30 MIN</small><h4>Barba Terapia</h4><strong>R$ 45</strong></div>
    <div class="s"><small>70 MIN</small><h4>Combo Completo</h4><strong>R$ 90</strong></div>
    <div class="s" style="background:#ea580c;color:#fff"><small>ASSINATURA</small><h4>Clube Ilimitado</h4><strong style="color:#fff">R$ 149/mês</strong></div>
  </section>
  <p style="margin-top:22px;text-align:center;font-size:12px;color:#78716c"><strong>{{nome}}</strong> · Site criado por Metazito</p>
</div></body></html>`;
  }
  // Variante 3: Urbana Street — Sidebar Vertical Amarelo & Preto + Lista Bold Numerada
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Street Cuts</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#09090b;color:#fff;line-height:1.45}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:265px 1fr;min-height:100vh}
.side{background:#facc15;color:#09090b;padding:28px 24px;display:flex;flex-direction:column;justify-content:space-between}
.side h2{font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:900;text-transform:uppercase;line-height:1}
.side-btn{display:block;text-align:center;padding:13px;background:#09090b;color:#facc15;font-weight:900;text-transform:uppercase;font-size:13px;border-radius:8px}
.main{padding:32px 38px}
.top{display:grid;grid-template-columns:1.2fr .8fr;gap:24px;align-items:center}
.top h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,4.8vw,56px);line-height:.96;text-transform:uppercase}
.img-b{height:220px;border-radius:14px;overflow:hidden;border:2px solid #facc15}.img-b img{width:100%;height:100%;object-fit:cover;display:block}
.list{margin-top:24px;border-top:2px solid #facc15}
.row{display:grid;grid-template-columns:56px 1fr auto;padding:15px 0;border-bottom:1px solid rgba(255,255,255,.12);align-items:center}
.row small{font-family:'Space Grotesk',sans-serif;font-size:20px;color:#facc15;font-weight:900}
.row strong{font-size:20px;color:#facc15}
@media(max-width:860px){.shell,.top{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><h2>✂ {{nome}}</h2><p style="font-size:12px;font-weight:800;margin-top:8px;text-transform:uppercase">${v.selo}</p><div style="margin-top:26px;font-size:13px;font-weight:700;display:grid;gap:10px"><div>👑 CLUBE VIP<br/>Cortes ilimitados R$ 149/mês</div><div>📍 {{endereco}}<br/>{{cidade}}</div><div>★ {{nota}} no Google</div></div></div>
    <div><a class="side-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Marcar Corte →</a><p style="font-size:11px;margin-top:10px;opacity:.75">Site criado por Metazito</p></div>
  </aside>
  <main class="main">
    <section class="top"><div><h1>${v.titulo}</h1><p style="margin-top:10px;color:#a1a1aa">Fade perfeito, navalhado e ambiente street de respeito.</p></div><div class="img-b"><img src="{{foto}}" alt="{{nome}}"/></div></section>
    <section class="list">
      <div class="row"><small>01</small><div><h3>Fade / Degradê Navalhado</h3><p style="font-size:12.5px;color:#a1a1aa">Acabamento com shaver e lavagem inclusa</p></div><strong>R$ 55</strong></div>
      <div class="row"><small>02</small><div><h3>Barba Alinhada + Toalha Quente</h3><p style="font-size:12.5px;color:#a1a1aa">Óleo aromático e pós-barba refrescante</p></div><strong>R$ 45</strong></div>
      <div class="row"><small>03</small><div><h3>Combo Full (Corte + Barba + Sobr.)</h3><p style="font-size:12.5px;color:#a1a1aa">O mais escolhido pelos clientes da casa</p></div><strong>R$ 95</strong></div>
    </section>
  </main>
</div></body></html>`;
}

// =========================================================================
// 6. BELEZA & ESTÉTICA — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function belezaHtml(variante: 1 | 2 | 3, v: { selo: string; titulo: string }): string {
  if (variante === 1) {
    // Atelier Rosé — Split com Arco Portrait + Menu com Duração
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Atelier de Beleza</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#faf0ed;color:#291d1a;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px 40px}
.nav{padding:20px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(41,29,26,.12)}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:34px;align-items:center;padding:34px 0}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(34px,4.8vw,54px);line-height:1.04;margin-top:10px}
.arch{height:340px;border-radius:180px 180px 18px 18px;overflow:hidden;border:2px solid rgba(190,106,91,.35)}
.arch img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:inline-block;padding:13px 26px;border-radius:99px;background:#be6a5b;color:#fff;font-weight:700;font-size:13.5px}
.procs{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:18px}
.p{background:#fff;border-radius:16px;padding:20px;display:flex;justify-content:space-between;align-items:center;border:1px solid rgba(41,29,26,.1)}
.p strong{color:#be6a5b;font-size:20px;display:block}
@media(max-width:840px){.hero,.procs{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong style="font-family:'Playfair Display',serif;font-style:italic;font-size:25px">{{nome}}</strong><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Horário</a></header>
  <section class="hero">
    <div><small style="color:#be6a5b;font-weight:800;letter-spacing:.18em;text-transform:uppercase">${v.selo}</small><h1>${v.titulo}</h1><p style="margin-top:12px;color:#7c6560">Atendimento com hora marcada, produtos importados e cuidado exclusivo em {{cidade}}.</p><a class="btn" style="margin-top:20px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar pelo WhatsApp →</a></div>
    <div class="arch"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="procs">
    <div class="p"><div><small style="color:#be6a5b;font-weight:800">CABELOS · 150 MIN</small><h3>Mechas &amp; Iluminação</h3></div><strong>R$ 320</strong></div>
    <div class="p"><div><small style="color:#be6a5b;font-weight:800">FACIAL · 60 MIN</small><h3>Limpeza + Peeling Glow</h3></div><strong>R$ 180</strong></div>
    <div class="p"><div><small style="color:#be6a5b;font-weight:800">OLHAR · 50 MIN</small><h3>Design &amp; Lash Lifting</h3></div><strong>R$ 135</strong></div>
    <div class="p"><div><small style="color:#be6a5b;font-weight:800">EVENTOS · 90 MIN</small><h3>Make &amp; Penteado Social</h3></div><strong>R$ 260</strong></div>
  </section>
  <p style="margin-top:28px;text-align:center;font-size:12px;color:#7c6560"><strong>{{nome}}</strong> · {{endereco}} · ★ {{nota}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  if (variante === 2) {
    // Spa Luxo Dark Champanhe — Full-Bleed Cinematográfico + Tabela Dourada
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Spa &amp; Estética</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#100e0f;color:#faf5f2;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:64vh;padding:28px 36px 46px;background:linear-gradient(180deg,rgba(16,14,15,.45),rgba(16,14,15,.92)),url('{{foto}}') center/cover;text-align:center;display:flex;flex-direction:column;justify-content:space-between}
.hero h1{font-family:'Playfair Display',serif;font-style:italic;font-size:clamp(38px,5.8vw,66px);line-height:1.02;color:#f5e6d8}
.wrap{max-width:1060px;margin:0 auto;padding:34px 24px}
.gold-btn{display:inline-block;padding:13px 30px;border:1px solid #d4a373;background:#d4a373;color:#100e0f;font-weight:800;font-size:13px;letter-spacing:.1em;text-transform:uppercase}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.g{padding:24px;background:#1a1618;border:1px solid rgba(212,163,115,.26)}
.g strong{display:block;font-size:24px;color:#d4a373;margin-top:10px}
@media(max-width:820px){.grid3{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div style="display:flex;justify-content:space-between;max-width:1060px;width:100%;margin:0 auto"><strong style="font-family:'Playfair Display',serif;font-size:24px;color:#d4a373">{{nome}}</strong><span style="font-size:12.5px;color:#e7d5c5">★ {{nota}} · {{cidade}}</span></div>
  <div style="max-width:700px;margin:auto"><small style="color:#d4a373;letter-spacing:.22em;text-transform:uppercase;font-weight:700">${v.selo}</small><h1 style="margin-top:10px">${v.titulo}</h1><a class="gold-btn" style="margin-top:22px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Protocolo →</a></div>
</section>
<main class="wrap">
  <div class="grid3">
    <article class="g"><small style="color:#d4a373">FACIAL · 60 MIN</small><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">Bioestimulador &amp; Glow</h3><p style="font-size:13px;color:#b8a8a3;margin-top:6px">Firmeza, luminosidade e protocolo personalizado.</p><strong>R$ 290</strong></article>
    <article class="g"><small style="color:#d4a373">CORPORAL · 75 MIN</small><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">Drenagem &amp; Spa Relax</h3><p style="font-size:13px;color:#b8a8a3;margin-top:6px">Pedras quentes, aromaterapia e bem-estar.</p><strong>R$ 210</strong></article>
    <article class="g"><small style="color:#d4a373">VIP · 180 MIN</small><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">Day Spa Completo</h3><p style="font-size:13px;color:#b8a8a3;margin-top:6px">Experiência completa com vale-presente.</p><strong>R$ 490</strong></article>
  </div>
  <p style="margin-top:28px;text-align:center;font-size:12px;color:#b8a8a3">{{nome}} · {{endereco}} · Site criado por Metazito</p>
</main></body></html>`;
  }
  // Variante 3: Studio Lavanda — Bento Moderno com Voucher Ticket
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Beauty Studio</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f5f2fc;color:#1f1b2e;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.1fr .9fr .9fr;gap:16px}
.t{background:#fff;border-radius:22px;padding:26px;border:1px solid rgba(147,51,234,.14)}
.t-purp{background:linear-gradient(145deg,#7e22ce,#9333ea);color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.t-purp h1{font-family:'Playfair Display',serif;font-size:clamp(30px,4vw,44px);line-height:1.05;margin-top:10px}
.t-pic{padding:0;overflow:hidden;min-height:290px}.t-pic img{width:100%;height:100%;object-fit:cover;display:block}
.voucher{background:#faf5ff;border:2px dashed #9333ea;display:flex;flex-direction:column;justify-content:space-between}
.btn{display:block;text-align:center;padding:12px;border-radius:99px;background:#fff;color:#7e22ce;font-weight:800;font-size:13px;margin-top:16px}
@media(max-width:860px){.bento{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="t t-purp"><div><small style="letter-spacing:.14em;font-weight:800;opacity:.9">${v.selo} · {{cidade}}</small><h1>${v.titulo}</h1><p style="margin-top:10px;opacity:.9;font-size:14px">Cabelos, sobrancelhas, unhas e pele em um só lugar.</p></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Horário →</a></div>
    <div class="t t-pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="t voucher"><div><span style="color:#9333ea;font-weight:800;font-size:11.5px">🎁 GIFT CARD &amp; PACOTES</span><h3 style="font-family:'Playfair Display',serif;font-size:24px;margin-top:8px">Presenteie quem você ama</h3><p style="font-size:13px;color:#645c7a;margin-top:8px">Vouchers digitais e pacotes mensais com 15% OFF. ★ {{nota}} no Google.</p></div><a class="btn" style="background:#9333ea;color:#fff" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir Vale-Presente</a></div>
  </section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#645c7a"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
}

// =========================================================================
// 7. SAÚDE: ODONTOLOGIA & CLÍNICAS — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function saudeHtml(
  variante: 1 | 2 | 3,
  v: { acc: string; selo: string; titulo: string; conselho: string; trats: { t: string; d: string }[] },
): string {
  if (variante === 1) {
    // Portal Clínico Split + Card de Turnos (Manhã/Tarde/Noite)
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Saúde</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f4faf9;color:#0f2422;line-height:1.5}a{color:inherit;text-decoration:none}
.bar{background:${v.acc};color:#fff;padding:8px 24px;font-size:12px;font-weight:600;display:flex;justify-content:space-between}
.wrap{max-width:1140px;margin:0 auto;padding:28px 24px}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(32px,4.5vw,50px);line-height:1.06;margin-top:10px}
.book{background:#fff;border:1px solid rgba(15,36,34,.1);border-radius:20px;padding:22px;box-shadow:0 16px 40px rgba(15,23,42,.08)}
.book img{width:100%;height:175px;object-fit:cover;border-radius:14px;display:block;margin-bottom:14px}
.turnos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 14px}
.turnos span{padding:8px;border-radius:10px;background:#f4faf9;border:1px solid rgba(15,36,34,.12);text-align:center;font-size:12px;font-weight:700}
.btn{display:block;text-align:center;padding:12px;border-radius:12px;background:${v.acc};color:#fff;font-weight:800;font-size:13.5px}
.trats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:26px}
.tr{background:#fff;border-radius:16px;padding:18px;border:1px solid rgba(15,36,34,.1)}
.tr h3{font-size:15px;color:${v.acc}}
@media(max-width:860px){.hero,.trats{grid-template-columns:1fr}}
</style></head><body>
<div class="bar"><span>🏥 {{nome}} · {{endereco}} · {{cidade}}</span><span>★ {{nota}} · ${v.conselho}</span></div>
<main class="wrap">
  <section class="hero">
    <div><small style="color:${v.acc};font-weight:800;letter-spacing:.14em;text-transform:uppercase">${v.selo}</small><h1>${v.titulo}</h1><p style="margin-top:10px;color:#47615e">Diagnóstico preciso, equipamentos modernos e acolhimento humano.</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;font-size:12px;font-weight:700;color:#47615e"><span>✔ Particular</span><span>✔ Reembolso Convênios</span><span>✔ Estacionamento</span></div></div>
    <aside class="book"><img src="{{foto}}" alt="{{nome}}"/><strong>Agende sua Avaliação</strong><div class="turnos"><span>☀ Manhã</span><span>🌤 Tarde</span><span>🌙 Noite</span></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Confirmar Horário no WhatsApp →</a></aside>
  </section>
  <section class="trats">${v.trats.map((x) => `<article class="tr"><h3>${x.t}</h3><p style="font-size:12.5px;color:#47615e;margin-top:4px">${x.d}</p></article>`).join("")}</section>
  <p style="margin-top:26px;text-align:center;font-size:12px;color:#47615e"><strong>{{nome}}</strong> · Site criado por Metazito</p>
</main></body></html>`;
  }
  if (variante === 2) {
    // Editorial Boutique Premium — Hero Full-Bleed + Lista Numerada 01–04
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Instituto Premium</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#faf8f4;color:#1c1917;line-height:1.55}a{color:inherit;text-decoration:none}
.hero{min-height:60vh;padding:28px 36px 46px;background:linear-gradient(180deg,rgba(20,18,16,.46),rgba(20,18,16,.86)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between;text-align:center}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(36px,5.4vw,60px);line-height:1.04}
.wrap{max-width:1080px;margin:0 auto;padding:34px 24px}
.list{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.row{padding:20px;background:#fff;border-left:4px solid ${v.acc};border-radius:0 14px 14px 0}
.btn{display:inline-block;margin-top:20px;padding:13px 28px;background:${v.acc};color:#fff;font-weight:800;font-size:13px;border-radius:99px}
@media(max-width:820px){.list{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div style="display:flex;justify-content:space-between;max-width:1080px;width:100%;margin:0 auto"><strong style="font-family:'Playfair Display',serif;font-size:23px">{{nome}}</strong><span style="font-size:12px">${v.conselho} · ★ {{nota}}</span></div>
  <div style="max-width:700px;margin:auto"><small style="letter-spacing:.2em;text-transform:uppercase;opacity:.9">${v.selo}</small><h1 style="margin-top:8px">${v.titulo}</h1><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Consulta Privativa →</a></div>
</section>
<main class="wrap">
  <section class="list">${v.trats.map((x, i) => `<article class="row"><small style="color:${v.acc};font-weight:800">0${i + 1}</small><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">${x.t}</h3><p style="font-size:13px;color:#57534e;margin-top:4px">${x.d}</p></article>`).join("")}</section>
  <p style="margin-top:26px;text-align:center;font-size:12px;color:#78716c"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</p>
</main></body></html>`;
  }
  // Variante 3: Bento Saúde Tech / Dark ou Moderno (Painel com Foto + Status + Especialidades)
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Centro Clínico</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#090e17;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.2fr .8fr .85fr;gap:14px}
.card{background:#111a29;border:1px solid rgba(56,189,248,.2);border-radius:20px;padding:24px}
.pic{padding:0;overflow:hidden;min-height:270px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:block;text-align:center;padding:12px;border-radius:12px;background:${v.acc};color:#fff;font-weight:800;font-size:13px;margin-top:16px}
.grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px}
.m{background:#111a29;border:1px solid rgba(255,255,255,.09);border-radius:16px;padding:18px}
@media(max-width:860px){.bento,.grid4{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><div><span style="color:${v.acc};font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase">${v.selo}</span><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(28px,3.8vw,42px);line-height:1.05;margin-top:10px">${v.titulo}</h1></div><p style="font-size:13px;color:#94a3b8;margin-top:12px">{{endereco}} · {{cidade}}</p></div>
    <div class="card pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><div><span style="display:inline-block;padding:4px 10px;border-radius:99px;background:rgba(16,185,129,.18);color:#34d399;font-size:11px;font-weight:800">● AGENDA ABERTA ESTA SEMANA</span><h3 style="margin-top:12px;font-size:20px">{{nome}}</h3><p style="font-size:12.5px;color:#94a3b8;margin-top:6px">${v.conselho} · ★ {{nota}} ({{avaliacoes}} pacientes)</p></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar pelo WhatsApp →</a></div>
  </section>
  <section class="grid4">${v.trats.map((x) => `<article class="m"><strong style="color:${v.acc};font-size:15px">${x.t}</strong><p style="font-size:12.5px;color:#94a3b8;margin-top:5px">${x.d}</p></article>`).join("")}</section>
  <p style="margin-top:22px;text-align:center;font-size:12px;color:#64748b">Site criado por Metazito</p>
</div></body></html>`;
}

// =========================================================================
// 8. PET SHOP & VETERINÁRIO — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function petHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Mundo Patas — Bento Alegre Laranja com Tabs Cães/Gatos/Táxi Pet
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Pet &amp; Vet</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#fffaf2;color:#1c1917;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin:0 auto;padding:22px 24px 40px}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:28px;align-items:center}
.tabs{display:inline-flex;gap:8px;margin-bottom:12px}
.tabs span{padding:7px 14px;border-radius:99px;background:#fff;border:1px solid rgba(28,25,23,.12);font-size:12.5px;font-weight:800}
.tabs span:first-child{background:#ea580c;color:#fff;border-color:#ea580c}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.6vw,52px);line-height:1.05}
.img{border-radius:28px;overflow:hidden;height:330px;position:relative;border:3px solid #fed7aa}.img img{width:100%;height:100%;object-fit:cover;display:block}
.taxi{position:absolute;bottom:14px;left:14px;padding:8px 14px;border-radius:99px;background:#ea580c;color:#fff;font-size:12px;font-weight:800}
.packs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}
.p{background:#fff;border-radius:20px;padding:22px;border:1px solid rgba(28,25,23,.1)}
.p strong{display:block;font-size:26px;color:#ea580c;margin:6px 0}
.btn{display:inline-block;padding:12px 22px;border-radius:99px;background:#ea580c;color:#fff;font-weight:800;font-size:13px;margin-top:16px}
@media(max-width:840px){.hero,.packs{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="hero">
    <div><div class="tabs"><span>🐶 Cães</span><span>🐱 Gatos</span><span>🚐 Táxi Pet</span></div><h1 class="h1">${v.titulo}</h1><p style="margin-top:10px;color:#57534e">Banho quentinho sem estresse, veterinária preventiva e foto do seu pet no WhatsApp em {{cidade}}.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar no WhatsApp →</a></div>
    <div class="img"><img src="{{foto}}" alt="{{nome}}"/><div class="taxi">🚐 Busca e Entrega · ★ {{nota}}</div></div>
  </section>
  <section class="packs">
    <div class="p"><small style="color:#ea580c;font-weight:800">ESTÉTICA</small><h3>Banho &amp; Tosa</h3><strong>R$ 65</strong><p style="font-size:12.5px;color:#57534e">Shampoo hipoalergênico + corte de unhas.</p></div>
    <div class="p" style="border:2px solid #ea580c"><small style="color:#ea580c;font-weight:800">CLUBE MENSAL</small><h3>4 Banhos + Hidratação</h3><strong>R$ 220/mês</strong><p style="font-size:12.5px;color:#57534e">1 banho por semana + prioridade Táxi Pet.</p></div>
    <div class="p"><small style="color:#ea580c;font-weight:800">VETERINÁRIA</small><h3>Consulta &amp; Vacinas</h3><strong>Hora marcada</strong><p style="font-size:12.5px;color:#57534e">Check-up completo + vacinas importadas.</p></div>
  </section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#78716c"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  if (variante === 2) {
    // VetCare Clínica Veterinária — Foto à ESQUERDA + Checklist Vacinas/Exames à DIREITA
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Clínica Veterinária</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f2f9f7;color:#0f2924;line-height:1.5}a{color:inherit;text-decoration:none}
.top{background:#0f766e;color:#fff;padding:12px 28px;display:flex;justify-content:space-between;font-size:13px;font-weight:700}
.wrap{max-width:1140px;margin:0 auto;padding:28px 24px}
.split{display:grid;grid-template-columns:.9fr 1.1fr;gap:30px;align-items:center}
.pic{height:350px;border-radius:20px;overflow:hidden;border:2px solid rgba(15,118,110,.25)}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.chk{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0}
.chk div{background:#fff;padding:12px 14px;border-radius:12px;border:1px solid rgba(15,118,110,.15);font-size:13px;font-weight:700}
.btn{display:inline-block;padding:13px 26px;border-radius:10px;background:#0f766e;color:#fff;font-weight:800;font-size:13.5px}
@media(max-width:840px){.split,.chk{grid-template-columns:1fr}}
</style></head><body>
<div class="top"><span>🩺 {{nome}} · CRMV Ativo</span><span>📍 {{cidade}} · ★ {{nota}}</span></div>
<main class="wrap">
  <section class="split">
    <div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div>
      <small style="color:#0f766e;font-weight:800;letter-spacing:.14em;text-transform:uppercase">MEDICINA VETERINÁRIA PREVENTIVA</small>
      <h1 style="font-family:'Playfair Display',serif;font-size:clamp(32px,4.6vw,50px);line-height:1.06;margin-top:8px">${v.titulo}</h1>
      <div class="chk"><div>✓ Consultas &amp; Check-up</div><div>✓ Vacinas Importadas V10</div><div>✓ Exames Laboratoriais</div><div>✓ Cirurgia &amp; Internação</div></div>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Consulta Veterinária →</a>
    </div>
  </section>
  <p style="margin-top:28px;text-align:center;font-size:12px;color:#4b635b"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</main></body></html>`;
  }
  // Variante 3: Boutique Pet Roxa — Sidebar Boutique + Cards de Spa Pet
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Pet Boutique</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f8f5ff;color:#1e1b4b;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.side{background:#4c1d95;color:#ede9fe;padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.side-cta{display:block;text-align:center;padding:12px;border-radius:12px;background:#c4b5fd;color:#2e1065;font-weight:900;font-size:13px}
.main{padding:30px 36px}
.banner{height:240px;border-radius:22px;overflow:hidden;position:relative;margin-bottom:20px}
.banner img{width:100%;height:100%;object-fit:cover;display:block}
.banner-t{position:absolute;inset:0;background:linear-gradient(90deg,rgba(46,16,101,.88),rgba(46,16,101,.2));padding:28px;display:flex;flex-direction:column;justify-content:center;color:#fff}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.c{background:#fff;border-radius:18px;padding:20px;border:1px solid rgba(124,58,237,.16)}
.c strong{display:block;font-size:24px;color:#7c3aed;margin-top:8px}
@media(max-width:860px){.shell,.grid3{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><strong style="font-family:'Space Grotesk',sans-serif;font-size:22px;color:#fff">🐾 {{nome}}</strong><p style="font-size:12px;color:#ddd6fe;margin-top:8px">Spa Pet &amp; Boutique em {{cidade}}</p><div style="margin-top:24px;font-size:13px;display:grid;gap:10px"><div>✨ Rações Super Premium</div><div>🛁 Ofurô &amp; Hidratação</div><div>★ {{nota}} ({{avaliacoes}})</div></div></div>
    <div><a class="side-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Chamar no WhatsApp →</a><p style="font-size:11px;margin-top:10px;opacity:.75">Site criado por Metazito</p></div>
  </aside>
  <main class="main">
    <section class="banner"><img src="{{foto}}" alt="{{nome}}"/><div class="banner-t"><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(26px,3.8vw,42px);max-width:18ch">${v.titulo}</h1></div></section>
    <section class="grid3">
      <div class="c"><small style="color:#7c3aed;font-weight:800">SPA PET</small><h3>Ofurô &amp; Tosa Tesoura</h3><strong>R$ 95</strong></div>
      <div class="c"><small style="color:#7c3aed;font-weight:800">ASSINATURA</small><h3>Clube 4 Banhos</h3><strong>R$ 220/mês</strong></div>
      <div class="c"><small style="color:#7c3aed;font-weight:800">DELIVERY</small><h3>Rações &amp; Petiscos</h3><strong>Entrega 1h</strong></div>
    </section>
  </main>
</div></body></html>`;
}

// =========================================================================
// 9. ACADEMIA & FITNESS — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function academiaHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Pulse Fit Dark Lime — Full-Bleed Poster Impactante + Planos
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Academia</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#080b08;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:66vh;padding:28px 34px 44px;background:linear-gradient(120deg,rgba(8,11,8,.92) 48%,rgba(8,11,8,.42) 100%),url('{{foto}}') center/cover;border-bottom:2px solid #84cc16;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1140px;margin:0 auto;width:100%}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(40px,6vw,72px);line-height:.94;text-transform:uppercase;max-width:14ch}
.pass{display:inline-block;margin-top:22px;padding:15px 30px;background:#84cc16;color:#080b08;font-weight:900;font-size:14px;text-transform:uppercase;border-radius:8px}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:34px 24px}
.p{background:#121812;border:1px solid rgba(132,204,22,.24);border-radius:16px;padding:24px}
.p strong{display:block;font-size:32px;color:#84cc16;margin:8px 0}
@media(max-width:840px){.plans{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <header class="wrap" style="display:flex;justify-content:space-between;align-items:center"><strong style="font-family:'Space Grotesk',sans-serif;font-size:24px">⚡ {{nome}}</strong><span style="color:#84cc16;font-size:12.5px;font-weight:800">06H–22H · ★ {{nota}}</span></header>
  <div class="wrap" style="margin:auto"><h1 class="h1">${v.titulo}</h1><a class="pass" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">🎟 Resgatar Aula Grátis →</a></div>
</section>
<main class="wrap plans">
  <div class="p"><h3>Mensal Livre</h3><strong>R$ 129/mês</strong><p style="font-size:13px;color:#94a3b8">Sem fidelidade · Musculação + Coletivas</p></div>
  <div class="p" style="border:2px solid #84cc16"><h3>Semestral Pro</h3><strong>R$ 99/mês</strong><p style="font-size:13px;color:#94a3b8">Acesso total + Avaliação física bimestral</p></div>
  <div class="p"><h3>Plano Dupla</h3><strong>R$ 179/mês</strong><p style="font-size:13px;color:#94a3b8">2 pessoas treinam juntas todos os dias</p></div>
</main>
<p style="padding-bottom:24px;text-align:center;font-size:12px;color:#64748b"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</body></html>`;
  }
  if (variante === 2) {
    // Iron Box Cross Laranja — Bento com Grade de Aulas Seg–Sáb no Topo
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Cross &amp; Box</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#090a0d;color:#fff;line-height:1.45}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.2fr .8fr;gap:16px}
.box{background:#14161e;border:1px solid rgba(249,115,22,.28);border-radius:20px;padding:26px}
.pic{padding:0;overflow:hidden;min-height:270px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.sched{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:16px}
.d{background:#14161e;border-top:3px solid #f97316;border-radius:10px;padding:14px 12px;font-size:12px;color:#cbd5e1}
.d strong{display:block;color:#f97316;margin-bottom:6px;text-transform:uppercase}
.btn{display:inline-block;margin-top:16px;padding:13px 24px;border-radius:10px;background:#f97316;color:#090a0d;font-weight:900;font-size:13.5px}
@media(max-width:860px){.bento,.sched{grid-template-columns:1fr 1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="box"><span style="color:#f97316;font-size:12px;font-weight:800;letter-spacing:.14em">BOX DE TREINAMENTO · {{cidade}}</span><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.5vw,52px);line-height:.98;text-transform:uppercase;margin-top:10px">${v.titulo}</h1><p style="margin-top:10px;color:#94a3b8">WOD diário, coaches presentes em todas as turmas e comunidade forte.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Aula Experimental →</a></div>
    <div class="box pic"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="sched">
    <div class="d"><strong>Seg</strong>07h Funcional<br/>18h WOD<br/>19h HIIT</div>
    <div class="d"><strong>Ter</strong>07h LPO<br/>18h Cross<br/>19h Muay Thai</div>
    <div class="d"><strong>Qua</strong>07h Cardio<br/>18h WOD<br/>19h Core</div>
    <div class="d"><strong>Qui</strong>07h Mobilidade<br/>18h Cross<br/>19h Muay Thai</div>
    <div class="d"><strong>Sex</strong>07h Circuito<br/>18h WOD<br/>19h Team</div>
    <div class="d"><strong>Sáb</strong>09h Treinão<br/>10h Open Box<br/>Livre</div>
  </section>
  <p style="margin-top:22px;text-align:center;font-size:12px;color:#64748b"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  // Variante 3: Alma Fit & Pilates Wellness — Split Claro Orgânico com Arco
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Pilates &amp; Wellness</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f7f5ef;color:#1f2421;line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:26px 24px}
.split{display:grid;grid-template-columns:.85fr 1.15fr;gap:36px;align-items:center}
.arch{height:370px;border-radius:180px 180px 20px 20px;overflow:hidden;border:2px solid rgba(21,128,61,.25)}.arch img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:inline-block;margin-top:20px;padding:13px 26px;border-radius:99px;background:#15803d;color:#fff;font-weight:700;font-size:13.5px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:28px}
.c{background:#fff;border-radius:18px;padding:20px;border:1px solid rgba(31,36,33,.1)}
@media(max-width:840px){.split,.cards{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="split">
    <div class="arch"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div><small style="color:#15803d;font-weight:800;letter-spacing:.18em;text-transform:uppercase">STUDIO WELLNESS · {{cidade}}</small><h1 style="font-family:'Playfair Display',serif;font-size:clamp(34px,4.8vw,54px);line-height:1.05;margin-top:10px">${v.titulo}</h1><p style="margin-top:12px;color:#5c6660">Pilates solo e aparelhos, treino funcional personalizado e turmas reduzidas com até 3 alunos.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Aula Experimental →</a></div>
  </section>
  <section class="cards">
    <div class="c"><strong style="color:#15803d">Pilates Studio</strong><p style="font-size:13px;color:#5c6660;margin-top:4px">Postura, coluna sem dor e fortalecimento profundo.</p></div>
    <div class="c"><strong style="color:#15803d">Personal &amp; Mobilidade</strong><p style="font-size:13px;color:#5c6660;margin-top:4px">Acompanhamento individual com fisioterapeuta.</p></div>
    <div class="c"><strong style="color:#15803d">★ {{nota}} no Google</strong><p style="font-size:13px;color:#5c6660;margin-top:4px">{{avaliacoes}} alunos · {{endereco}}</p></div>
  </section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#5c6660"><strong>{{nome}}</strong> · Site criado por Metazito</p>
</div></body></html>`;
}

// =========================================================================
// 10. AUTOMOTIVO & MECÂNICA — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function autoHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Apex Auto Dark Red — Split + Box Orçamento + 5 Sistemas
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Centro Automotivo</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#090b0f;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin:0 auto;padding:24px}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:28px;align-items:center}
.box{background:#131720;border:2px solid #ef4444;border-radius:16px;padding:22px}
.box img{width:100%;height:175px;object-fit:cover;border-radius:10px;display:block;margin-bottom:12px}
.btn{display:block;text-align:center;margin-top:12px;padding:12px;border-radius:10px;background:#ef4444;color:#fff;font-weight:900;font-size:13px}
.sys{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:22px}
.s{background:#131720;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:16px;text-align:center}
.s b{color:#ef4444;font-size:20px;display:block}
@media(max-width:860px){.hero,.sys{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="hero">
    <div><span style="color:#ef4444;font-size:12px;font-weight:800;letter-spacing:.14em">🔧 {{nome}} · {{cidade}}</span><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,5vw,54px);line-height:1;text-transform:uppercase;margin-top:10px">${v.titulo}</h1><p style="margin-top:12px;color:#94a3b8">Scanner computadorizado, orçamento por vídeo no WhatsApp e garantia de serviço.</p></div>
    <aside class="box"><img src="{{foto}}" alt="{{nome}}"/><strong>Orçamento Rápido por Modelo</strong><p style="font-size:12.5px;color:#94a3b8;margin-top:4px">Envie modelo e ano do veículo e receba previsão em minutos.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Pedir Orçamento no WhatsApp →</a></aside>
  </section>
  <section class="sys"><div class="s"><b>01</b>Revisão</div><div class="s"><b>02</b>Freios</div><div class="s"><b>03</b>Scanner</div><div class="s"><b>04</b>Óleo 30m</div><div class="s"><b>05</b>Suspensão</div></section>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#64748b">{{nome}} · {{endereco}} · ★ {{nota}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  if (variante === 2) {
    // Detail Studio 9H Gold — Full-Bleed Cinematográfico + 3 Pacotes Vitrificação
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Estética Automotiva</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0a0a0c;color:#fff;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:62vh;padding:28px 36px 44px;background:linear-gradient(180deg,rgba(10,10,12,.36),rgba(10,10,12,.92)),url('{{foto}}') center/cover;display:flex;flex-direction:column;justify-content:space-between;text-align:center}
.hero h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(36px,5.6vw,64px);line-height:1;text-transform:uppercase}
.wrap{max-width:1100px;margin:0 auto;padding:30px 24px}
.tiers{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.t{background:#15151a;border:1px solid rgba(245,158,11,.28);border-radius:16px;padding:24px}
.t strong{display:block;font-size:28px;color:#f59e0b;margin:8px 0}
.btn{display:inline-block;margin-top:20px;padding:13px 28px;background:#f59e0b;color:#0a0a0c;font-weight:900;font-size:13.5px;border-radius:8px}
@media(max-width:840px){.tiers{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div style="display:flex;justify-content:space-between;max-width:1100px;width:100%;margin:0 auto"><strong style="color:#f59e0b;letter-spacing:.1em">✦ {{nome}}</strong><span style="font-size:12.5px">Estética 9H · {{cidade}}</span></div>
  <div style="max-width:740px;margin:auto"><h1>${v.titulo}</h1><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Avaliação do Veículo →</a></div>
</section>
<main class="wrap">
  <div class="tiers">
    <div class="t"><small style="color:#f59e0b;font-weight:800">NÍVEL 1</small><h3>Higienização &amp; Polimento</h3><strong>R$ 490</strong><p style="font-size:12.5px;color:#a1a1aa">Brilho intenso, descontaminação e proteção selante.</p></div>
    <div class="t" style="border:2px solid #f59e0b"><small style="color:#f59e0b;font-weight:800">MAIS PROCURADO</small><h3>Vitrificação Cerâmica 9H</h3><strong>R$ 1.190</strong><p style="font-size:12.5px;color:#a1a1aa">Proteção até 3 anos com hidrorepelência extrema.</p></div>
    <div class="t"><small style="color:#f59e0b;font-weight:800">PREMIUM</small><h3>PPF &amp; Proteção Total</h3><strong>Sob consulta</strong><p style="font-size:12.5px;color:#a1a1aa">Película regenerativa contra riscos e pedras.</p></div>
  </div>
  <p style="margin-top:24px;text-align:center;font-size:12px;color:#71717a">{{nome}} · {{endereco}} · Site criado por Metazito</p>
</main></body></html>`;
  }
  // Variante 3: Precision Car Service Claro — Bento Azul Limpo + Marcas
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Oficina &amp; Revisão</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f1f5f9;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.15fr .85fr .85fr;gap:14px}
.c{background:#fff;border-radius:20px;padding:24px;border:1px solid rgba(15,23,42,.1)}
.blue{background:#1d4ed8;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.pic{padding:0;overflow:hidden;min-height:280px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.brands{margin-top:14px;background:#fff;border-radius:14px;padding:16px;display:flex;justify-content:space-around;flex-wrap:wrap;gap:12px;font-size:12px;font-weight:800;color:#475569;letter-spacing:.1em}
.btn{display:block;text-align:center;padding:12px;border-radius:10px;background:#fff;color:#1d4ed8;font-weight:900;font-size:13px;margin-top:16px}
@media(max-width:860px){.bento{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="c blue"><div><small style="opacity:.85;font-weight:800">OFICINA MULTIMARCAS · {{cidade}}</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(28px,3.8vw,44px);line-height:1.05;margin-top:10px">${v.titulo}</h1></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Revisão →</a></div>
    <div class="c pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="c" style="display:flex;flex-direction:column;justify-content:space-between"><div><span style="color:#1d4ed8;font-weight:800;font-size:11.5px">CHECKLIST 40 ITENS</span><h3 style="margin-top:6px;font-size:20px">Transparência Total</h3><p style="font-size:13px;color:#475569;margin-top:8px">Você aprova tudo por foto e vídeo antes do serviço começar. Peças originais com nota fiscal.</p></div><strong style="font-size:20px;color:#1d4ed8">★ {{nota}} ({{avaliacoes}})</strong></div>
  </section>
  <div class="brands"><span>VOLKSWAGEN</span><span>CHEVROLET</span><span>TOYOTA</span><span>HONDA</span><span>JEEP</span><span>BMW / AUDI</span></div>
  <p style="margin-top:20px;text-align:center;font-size:12px;color:#64748b"><strong>{{nome}}</strong> · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
}

export const MODELOS_SAUDE_BELEZA_LOCAL: ModeloModernoDef[] = [
  // BARBEARIA (3 arquiteturas)
  { slug: "mzt-barbearia-1", nome: "Barbearia · Clássica Ouro & Tabela", categoria: "Barbearia", exemplo: { nome: "Barbearia Imperial", cidade: "Blumenau, SC", endereco: "Rua 7 de Setembro, 980", nota: "4,9", avaliacoes: "294", foto: "/modelos-fotos/barbearia.jpg" }, html: barbeariaHtml(1, { selo: "Tradição & Navalha", titulo: "Corte preciso e barba na toalha quente." }) },
  { slug: "mzt-barbearia-2", nome: "Barbearia · Bento Horários Claro", categoria: "Barbearia", exemplo: { nome: "Navaja Barber Club", cidade: "Criciúma, SC", endereco: "Av. Centenário, 2100", nota: "4,9", avaliacoes: "184", foto: "/modelos-fotos/barbearia.jpg" }, html: barbeariaHtml(2, { selo: "Barber Club & Café", titulo: "Estilo atual com hora marcada." }) },
  { slug: "mzt-barbearia-3", nome: "Barbearia · Street Sidebar Amarela", categoria: "Barbearia", exemplo: { nome: "Old School Cuts", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "320", foto: "/modelos-fotos/barbearia.jpg" }, html: barbeariaHtml(3, { selo: "Degradê & Clube VIP", titulo: "Visual impecável toda semana." }) },

  // BELEZA & ESTÉTICA (3 arquiteturas)
  { slug: "mzt-beleza-1", nome: "Beleza · Atelier Rosé & Arco", categoria: "Beleza & Estética", exemplo: { nome: "Atelier Bella Vita", cidade: "Balneário Camboriú, SC", endereco: "Av. Brasil, 2450", nota: "5,0", avaliacoes: "186", foto: "/modelos-fotos/beleza.jpg" }, html: belezaHtml(1, { selo: "Beleza & Autocuidado", titulo: "Realce sua beleza natural." }) },
  { slug: "mzt-beleza-2", nome: "Beleza · Spa Dark Champanhe Full-Bleed", categoria: "Beleza & Estética", exemplo: { nome: "Maison Lumière Spa", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "5,0", avaliacoes: "210", foto: "/modelos-fotos/beleza.jpg" }, html: belezaHtml(2, { selo: "Estética Avançada", titulo: "Protocolos de alto padrão." }) },
  { slug: "mzt-beleza-3", nome: "Beleza · Studio Lavanda Bento & Voucher", categoria: "Beleza & Estética", exemplo: { nome: "Studio Aura Beauty", cidade: "Joinville, SC", endereco: "América · Joinville", nota: "4,9", avaliacoes: "152", foto: "/modelos-fotos/beleza.jpg" }, html: belezaHtml(3, { selo: "Cabelos, Olhar & Pele", titulo: "Seu momento de cuidado." }) },

  // ODONTOLOGIA (3 arquiteturas)
  { slug: "mzt-odonto-1", nome: "Odontologia · Portal Turnos & 3D", categoria: "Odontologia", exemplo: { nome: "Clínica Sorriso Vital", cidade: "Criciúma, SC", endereco: "Rua Marechal Deodoro, 340", nota: "4,9", avaliacoes: "174", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml(1, { acc: "#0d9488", selo: "Odontologia Integrada", titulo: "Seu sorriso com tecnologia 3D e conforto.", conselho: "CRO Ativo", trats: [{ t: "Lentes & Clareamento", d: "Estética dental natural." }, { t: "Implantes Dentários", d: "Reabilitação segura." }, { t: "Alinhadores Invisíveis", d: "Ortodontia discreta." }, { t: "Check-up Preventivo", d: "Saúde gengival contínua." }] }) },
  { slug: "mzt-odonto-2", nome: "Odontologia · Instituto Editorial Dourado", categoria: "Odontologia", exemplo: { nome: "Instituto Odonto Prime", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "238", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml(2, { acc: "#9a6b2f", selo: "Harmonização & Sorriso", titulo: "Odontologia estética de alto padrão.", conselho: "CRO Especialistas", trats: [{ t: "Facetas em Porcelana", d: "Design exclusivo do sorriso." }, { t: "Harmonização Facial", d: "Equilíbrio e naturalidade." }, { t: "Protocolo Sem Dor", d: "Atendimento tranquilo." }, { t: "Escaneamento 3D", d: "Sem moldes desconfortáveis." }] }) },
  { slug: "mzt-odonto-3", nome: "Odontologia · Centro Digital Bento Dark", categoria: "Odontologia", exemplo: { nome: "Odonto Vida Digital", cidade: "Tubarão, SC", endereco: "Av. Marcolino Cabral, 820", nota: "4,9", avaliacoes: "196", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml(3, { acc: "#2563eb", selo: "Odonto 3D & Família", titulo: "Saúde bucal completa e moderna.", conselho: "CRO Registrado", trats: [{ t: "Odontopediatria", d: "Cuidado carinhoso infantil." }, { t: "Clínico Geral", d: "Restaurações estéticas." }, { t: "Ortodontia", d: "Alinhadores e aparelhos." }, { t: "Urgências", d: "Encaixe rápido no WhatsApp." }] }) },

  // CLÍNICAS & MÉDICOS (3 arquiteturas)
  { slug: "mzt-medicos-1", nome: "Clínicas · Consultório Portal Turnos", categoria: "Clínicas & Médicos", exemplo: { nome: "Instituto Vida Plena", cidade: "Londrina, PR", endereco: "Av. Higienópolis, 1520", nota: "4,9", avaliacoes: "230", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml(1, { acc: "#0284c7", selo: "Medicina Integrada", titulo: "Precisão clínica e atendimento sem pressa.", conselho: "CRM Especialistas", trats: [{ t: "Check-up Completo", d: "Avaliação preventiva." }, { t: "Telemedicina", d: "Consultas online." }, { t: "Especialidades", d: "Equipe integrada." }, { t: "Retorno Ágil", d: "Acompanhamento próximo." }] }) },
  { slug: "mzt-medicos-2", nome: "Clínicas · Psicologia & Saúde Editorial", categoria: "Clínicas & Médicos", exemplo: { nome: "Espaço Equilíbrio", cidade: "Porto Alegre, RS", endereco: "Moinhos de Vento", nota: "5,0", avaliacoes: "118", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml(2, { acc: "#3f7d58", selo: "Saúde Mental & Bem-estar", titulo: "Escuta qualificada, ética e sigilo.", conselho: "CRM / CRP Ativo", trats: [{ t: "Terapia Individual", d: "Ansiedade e autoconhecimento." }, { t: "Online & Presencial", d: "Flexibilidade com privacidade." }, { t: "Nutrição & Sono", d: "Cuidado integral." }, { t: "Acolhimento", d: "Primeira conversa rápida." }] }) },
  { slug: "mzt-medicos-3", nome: "Clínicas · Centro Diagnóstico Bento Dark", categoria: "Clínicas & Médicos", exemplo: { nome: "Prime Saúde & Exames", cidade: "Curitiba, PR", endereco: "Av. Batel, 1650", nota: "4,9", avaliacoes: "342", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml(3, { acc: "#0284c7", selo: "Alta Tecnologia Médica", titulo: "Diagnóstico preciso e laudos rápidos.", conselho: "CRM Certificado", trats: [{ t: "Exames de Imagem", d: "Equipamentos digitais." }, { t: "Cardiologia", d: "Laudo no mesmo dia." }, { t: "Preventiva", d: "Protocolos de longevidade." }, { t: "Resultados Online", d: "Acesso seguro no celular." }] }) },

  // PET SHOP & VETERINÁRIO (3 arquiteturas)
  { slug: "mzt-pet-1", nome: "Pet Shop · Bento Táxi Pet Laranja", categoria: "Pet Shop & Veterinário", exemplo: { nome: "Mundo Patas Pet & Vet", cidade: "Criciúma, SC", endereco: "Rua São José, 610", nota: "4,9", avaliacoes: "265", foto: "/modelos-fotos/pet.jpg" }, html: petHtml(1, { titulo: "Saúde, banho relaxante e carinho de verdade." }) },
  { slug: "mzt-pet-2", nome: "Pet Shop · Clínica Veterinária Verde", categoria: "Pet Shop & Veterinário", exemplo: { nome: "VetCare Clínica Animal", cidade: "Florianópolis, SC", endereco: "Trindade · Florianópolis", nota: "5,0", avaliacoes: "312", foto: "/modelos-fotos/pet.jpg" }, html: petHtml(2, { titulo: "Cuidado veterinário completo para cães e gatos." }) },
  { slug: "mzt-pet-3", nome: "Pet Shop · Boutique Roxa Sidebar", categoria: "Pet Shop & Veterinário", exemplo: { nome: "Patas & Mimo Boutique", cidade: "Joinville, SC", endereco: "Centro · Joinville", nota: "4,9", avaliacoes: "198", foto: "/modelos-fotos/pet.jpg" }, html: petHtml(3, { titulo: "Spa pet, rações premium e entrega rápida." }) },

  // ACADEMIA & FITNESS (3 arquiteturas)
  { slug: "mzt-academia-1", nome: "Academia · Poster Dark Lime & Free Pass", categoria: "Academia & Fitness", exemplo: { nome: "Pulse Fit Academia", cidade: "Tubarão, SC", endereco: "Av. Patrício Lima, 640", nota: "4,9", avaliacoes: "320", foto: "/modelos-fotos/academia.jpg" }, html: academiaHtml(1, { titulo: "Treino forte todos os dias." }) },
  { slug: "mzt-academia-2", nome: "Academia · Cross Box Bento Grade Semanal", categoria: "Academia & Fitness", exemplo: { nome: "Iron Box Training", cidade: "Criciúma, SC", endereco: "Av. Centenário, 4100", nota: "5,0", avaliacoes: "215", foto: "/modelos-fotos/academia.jpg" }, html: academiaHtml(2, { titulo: "Supere seus limites com método." }) },
  { slug: "mzt-academia-3", nome: "Academia · Studio Pilates Arco Claro", categoria: "Academia & Fitness", exemplo: { nome: "Alma Fit & Pilates", cidade: "Joinville, SC", endereco: "América · Joinville", nota: "5,0", avaliacoes: "178", foto: "/modelos-fotos/academia.jpg" }, html: academiaHtml(3, { titulo: "Corpo forte, postura e bem-estar." }) },

  // AUTOMOTIVO & MECÂNICA (3 arquiteturas)
  { slug: "mzt-auto-1", nome: "Automotivo · Centro Mecânico Split Dark", categoria: "Automotivo & Mecânica", exemplo: { nome: "Apex Auto Center", cidade: "Tubarão, SC", endereco: "Av. Marcolino Cabral, 1450", nota: "4,9", avaliacoes: "198", foto: "/modelos-fotos/automotivo.jpg" }, html: autoHtml(1, { titulo: "Diagnóstico preciso e garantia real." }) },
  { slug: "mzt-auto-2", nome: "Automotivo · Estética 9H Gold Full-Bleed", categoria: "Automotivo & Mecânica", exemplo: { nome: "Detail Studio 9H", cidade: "Florianópolis, SC", endereco: "Estreito · Florianópolis", nota: "5,0", avaliacoes: "240", foto: "/modelos-fotos/automotivo.jpg" }, html: autoHtml(2, { titulo: "Brilho de zero km e proteção cerâmica." }) },
  { slug: "mzt-auto-3", nome: "Automotivo · Oficina Azul Bento Claro", categoria: "Automotivo & Mecânica", exemplo: { nome: "Precision Car Service", cidade: "Blumenau, SC", endereco: "Rua São Paulo, 1890", nota: "4,9", avaliacoes: "310", foto: "/modelos-fotos/automotivo.jpg" }, html: autoHtml(3, { titulo: "Revisão completa sem surpresas." }) },
];
