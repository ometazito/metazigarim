import "server-only";

import type { ModeloModernoDef } from "@/lib/modelos-modernos";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// =========================================================================
// 5. BARBEARIA — QUADRO DE CORTES + EQUIPE DE BARBEIROS + CLUBE MENSAL
// =========================================================================
function barbeariaHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; accTxt: string; borda: string; selo: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Barbearia</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.bb-hero{padding:26px 36px 46px;background:linear-gradient(90deg,${v.bg}f2 45%,${v.bg}88 100%),url('{{foto}}') center/cover;border-bottom:2px solid ${v.acc}}
.wrap{max-width:1120px;margin:0 auto}
.bb-nav{display:flex;justify-content:space-between;align-items:center;padding-bottom:36px}
.bb-brand{font-family:'Playfair Display',serif;font-size:26px;font-weight:800;letter-spacing:.04em}
.bb-grid-h{display:grid;grid-template-columns:1.15fr .85fr;gap:32px;align-items:center}
.bb-h1{font-family:'Playfair Display',serif;font-size:clamp(38px,5.6vw,64px);line-height:1;margin-top:12px}
.bb-cta{display:inline-flex;margin-top:22px;padding:14px 28px;background:${v.acc};color:${v.accTxt};font-weight:900;font-size:14px;text-transform:uppercase;letter-spacing:.08em}
.bb-board{background:${v.surf};border:2px solid ${v.acc};padding:26px}
.bb-board h3{font-family:'Playfair Display',serif;font-size:22px;text-align:center;border-bottom:1px solid ${v.borda};padding-bottom:12px;margin-bottom:14px;color:${v.acc}}
.bb-line{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dotted ${v.borda};font-size:14.5px}
.bb-line strong{color:${v.acc};font-size:16px}
.sec{padding:46px 24px}
.barbers{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:22px}
.b-card{padding:22px;background:${v.surf};border:1px solid ${v.borda};text-align:center}
.b-av{width:64px;height:64px;border-radius:99px;margin:0 auto 12px;background:${v.acc};color:${v.accTxt};display:grid;place-items:center;font-weight:900;font-size:20px}
.club{margin-top:34px;padding:28px 32px;background:${v.acc};color:${v.accTxt};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:18px}
.club a{padding:12px 24px;background:#090a0c;color:#fff;font-weight:800;font-size:13.5px}
.foot{padding:24px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.bb-grid-h,.barbers{grid-template-columns:1fr}}
</style></head><body>
<section class="bb-hero"><div class="wrap">
  <header class="bb-nav"><div class="bb-brand">✂ {{nome}}</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:10px 18px;border:1px solid ${v.acc};color:${v.acc};font-weight:800;font-size:12.5px;text-transform:uppercase">Agendar Horário</a></header>
  <div class="bb-grid-h">
    <div>
      <div style="font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${v.acc}">${v.selo} · ★ {{nota}}</div>
      <h1 class="bb-h1">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};max-width:48ch">Navalha precisa, toalha quente clássica, café gelado e horário respeitado em {{cidade}}.</p>
      <a class="bb-cta" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Marcar meu horário →</a>
    </div>
    <div class="bb-board">
      <h3>TABELA DE SERVIÇOS</h3>
      <div class="bb-line"><span>Corte Masculino / Degradê (40 min)</span><strong>R$ 55</strong></div>
      <div class="bb-line"><span>Barba na Toalha Quente (30 min)</span><strong>R$ 45</strong></div>
      <div class="bb-line"><span>Combo Corte + Barba + Sobrancelha</span><strong>R$ 90</strong></div>
      <div class="bb-line"><span>Acabamento / Pezinho + Lavagem</span><strong>R$ 25</strong></div>
      <div class="bb-line" style="border:none"><span>Clube VIP Mensal Ilimitado</span><strong>R$ 149/mês</strong></div>
    </div>
  </div>
</div></section>
<main class="sec"><div class="wrap">
  <h2 style="font-family:'Playfair Display',serif;font-size:30px">Escolha seu Barbeiro · Terça a Sábado (09h–20h)</h2>
  <div class="barbers">
    <div class="b-card"><div class="b-av">LF</div><h3>Lucas Ferreira</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Especialista em Degradê &amp; Visagismo</p><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:12px;color:${v.acc};font-weight:800;font-size:12.5px">Agendar com Lucas →</a></div>
    <div class="b-card"><div class="b-av">RM</div><h3>Rafael Mendes</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Barboterapia &amp; Corte Social Clássico</p><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:12px;color:${v.acc};font-weight:800;font-size:12.5px">Agendar com Rafael →</a></div>
    <div class="b-card"><div class="b-av">GD</div><h3>Gustavo Dias</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Freestyle, Navalhado &amp; Platinado</p><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:12px;color:${v.acc};font-weight:800;font-size:12.5px">Agendar com Gustavo →</a></div>
  </div>
  <div class="club"><div><strong style="font-size:22px">👑 Clube VIP {{nome}}: Corte &amp; Barba toda semana</strong><p style="font-size:14px">Assinatura mensal sem fidelidade para estar sempre alinhado.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Quero assinar →</a></div>
</div></main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

// =========================================================================
// 6. BELEZA & ESTÉTICA — MENU PROCEDIMENTOS COM DURAÇÃO + LOOKBOOK + VOUCHER
// =========================================================================
function belezaHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; selo: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Beleza &amp; Estética</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:20px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${v.borda}}
.brand{font-family:'Playfair Display',serif;font-size:25px;font-style:italic;font-weight:700}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:38px;align-items:center;padding:44px 0}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(34px,4.8vw,56px);line-height:1.05;margin-top:10px}
.lookbook{display:grid;grid-template-columns:1.2fr .8fr;gap:12px}
.lookbook img{width:100%;height:340px;object-fit:cover;border-radius:160px 160px 16px 16px;display:block;border:1px solid ${v.borda}}
.look-mini{display:grid;gap:12px}
.look-mini div{border-radius:16px;overflow:hidden;border:1px solid ${v.borda};background:${v.surf};padding:18px;display:flex;flex-direction:column;justify-content:center}
.proc-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:26px}
.proc{padding:20px 22px;border-radius:16px;background:${v.surf};border:1px solid ${v.borda};display:flex;justify-content:space-between;gap:14px;align-items:center}
.proc small{font-size:11px;font-weight:800;color:${v.acc};text-transform:uppercase;letter-spacing:.1em}
.proc h3{font-family:'Playfair Display',serif;font-size:20px;margin-top:3px}
.proc p{font-size:13px;color:${v.mut};margin-top:4px}
.proc-r{text-align:right;flex:none}
.proc-r strong{display:block;font-size:19px;color:${v.acc}}
.proc-r span{font-size:11.5px;color:${v.mut}}
.voucher{margin-top:36px;padding:28px 32px;border-radius:20px;border:1px dashed ${v.acc};background:${v.surf};display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap}
.btn{display:inline-block;padding:13px 24px;border-radius:99px;background:${v.acc};color:#fff;font-weight:700;font-size:13.5px}
.foot{margin-top:42px;padding:24px 0;border-top:1px solid ${v.borda};display:flex;justify-content:space-between;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.hero,.proc-grid,.lookbook{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><div class="brand">{{nome}}</div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Horário</a></header>
  <section class="hero">
    <div>
      <span style="font-size:11.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:${v.acc}">${v.selo}</span>
      <h1>${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};font-size:15.5px">Protocolos personalizados, produtos de alta performance e atendimento exclusivo com hora marcada em {{cidade}}.</p>
      <a class="btn" style="margin-top:22px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar pelo WhatsApp →</a>
    </div>
    <div class="lookbook">
      <img src="{{foto}}" alt="{{nome}}"/>
      <div class="look-mini">
        <div><strong style="font-size:26px;color:${v.acc}">★ {{nota}}</strong><span style="font-size:12px;color:${v.mut}">{{avaliacoes}} clientes encantadas</span></div>
        <div><strong style="font-size:16px">Atendimento VIP</strong><span style="font-size:12px;color:${v.mut};margin-top:4px">Hora marcada sem espera · {{endereco}}</span></div>
      </div>
    </div>
  </section>
  <h2 style="font-family:'Playfair Display',serif;font-size:30px">Menu de Procedimentos</h2>
  <section class="proc-grid">
    <article class="proc"><div><small>Cabelos</small><h3>Mechas &amp; Iluminação Personalizada</h3><p>Diagnóstico capilar + tratamento reconstrutor incluso.</p></div><div class="proc-r"><strong>R$ 320</strong><span>⏱ 150 min</span></div></article>
    <article class="proc"><div><small>Estética Facial</small><h3>Limpeza de Pele + Peeling Glow</h3><p>Renovação profunda com dermocosméticos importados.</p></div><div class="proc-r"><strong>R$ 180</strong><span>⏱ 60 min</span></div></article>
    <article class="proc"><div><small>Olhar</small><h3>Design de Sobrancelhas &amp; Lash Lifting</h3><p>Realce natural respeitando a simetria do rosto.</p></div><div class="proc-r"><strong>R$ 135</strong><span>⏱ 50 min</span></div></article>
    <article class="proc"><div><small>Dia Especial</small><h3>Maquiagem &amp; Penteado Social</h3><p>Alta fixação e acabamento editorial para eventos.</p></div><div class="proc-r"><strong>R$ 260</strong><span>⏱ 90 min</span></div></article>
  </section>
  <section class="voucher">
    <div><strong style="font-family:'Playfair Display',serif;font-size:22px">🎁 Vale-Presente &amp; Pacotes Mensais</strong><p style="font-size:13.5px;color:${v.mut};margin-top:4px">Presenteie alguém especial ou monte seu pacote de cuidados com desconto.</p></div>
    <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Solicitar Voucher →</a>
  </section>
  <footer class="foot"><span>{{nome}} · {{endereco}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

// =========================================================================
// 7. SAÚDE: CLÍNICAS & ODONTOLOGIA — CORPO CLÍNICO + CONVÊNIOS + TURNOS
// =========================================================================
function saudeHtml(v: {
  tipo: "odonto" | "medico";
  bg: string;
  surf: string;
  txt: string;
  mut: string;
  acc: string;
  borda: string;
  selo: string;
  titulo: string;
  conselho: string;
  trats: { t: string; d: string }[];
}): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${v.tipo === "odonto" ? "Odontologia" : "Clínica Médica"}</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.bar{background:${v.acc};color:#fff;padding:8px 24px;font-size:12.5px;font-weight:600}
.bar-in,.wrap{max-width:1140px;margin:0 auto}.bar-in{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
.nav{background:${v.surf};border-bottom:1px solid ${v.borda};padding:15px 24px}
.nav-in{max-width:1140px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.brand{font-family:'Playfair Display',serif;font-size:22px;font-weight:700}
.hero{padding:44px 24px}
.hero-g{max-width:1140px;margin:0 auto;display:grid;grid-template-columns:1.1fr .9fr;gap:34px;align-items:center}
.h1{font-family:'Playfair Display',serif;font-size:clamp(32px,4.6vw,52px);line-height:1.08;margin-top:12px}
.book-card{background:${v.surf};border:1px solid ${v.borda};border-radius:20px;padding:24px;box-shadow:0 18px 46px rgba(15,23,42,.08)}
.book-card img{width:100%;height:175px;object-fit:cover;border-radius:14px;display:block;margin-bottom:16px}
.turnos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.turnos span{padding:9px;border-radius:10px;border:1px solid ${v.borda};text-align:center;font-size:12px;font-weight:700;background:${v.bg}}
.btn{display:block;text-align:center;padding:13px;border-radius:12px;background:${v.acc};color:#fff;font-weight:800;font-size:14px}
.conv{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.conv span{padding:5px 12px;border-radius:99px;background:${v.surf};border:1px solid ${v.borda};font-size:12px;font-weight:600;color:${v.mut}}
.trats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:34px}
.trat{padding:20px;border-radius:16px;background:${v.surf};border:1px solid ${v.borda}}
.trat h3{font-size:16px;font-weight:800;color:${v.acc}}
.trat p{font-size:13px;color:${v.mut};margin-top:6px}
.equipe{margin-top:34px;padding:24px;border-radius:18px;background:${v.surf};border:1px solid ${v.borda};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
.foot{margin-top:38px;padding:22px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:860px){.hero-g,.trats{grid-template-columns:1fr}}
</style></head><body>
<div class="bar"><div class="bar-in"><span>🏥 {{endereco}} · {{cidade}}</span><span>★ {{nota}} no Google ({{avaliacoes}} pacientes) · ${v.conselho}</span></div></div>
<header class="nav"><div class="nav-in"><div class="brand">{{nome}}</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 18px;border-radius:99px;background:${v.acc};color:#fff;font-size:13px;font-weight:700">Agendar Consulta</a></div></header>
<section class="hero">
  <div class="hero-g">
    <div>
      <span style="font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${v.acc}">${v.selo}</span>
      <h1 class="h1">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};font-size:15.5px">Atendimento sem pressa, diagnóstico preciso e estrutura moderna preparada para receber você e sua família.</p>
      <div class="conv"><span>✔ Particular</span><span>✔ Reembolso Convênios</span><span>✔ Parcelamento Facilitado</span><span>✔ Estacionamento</span></div>
    </div>
    <aside class="book-card">
      <img src="{{foto}}" alt="{{nome}}"/>
      <strong style="font-size:17px">Agende sua Avaliação</strong>
      <p style="font-size:12.5px;color:${v.mut};margin-top:2px">Escolha seu turno preferido e confirme no WhatsApp:</p>
      <div class="turnos"><span>☀ Manhã</span><span>🌤 Tarde</span><span>🌙 Noite</span></div>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Confirmar Horário no WhatsApp →</a>
    </aside>
  </div>
  <div class="wrap">
    <div class="trats">${v.trats.map((x) => `<article class="trat"><h3>${x.t}</h3><p>${x.d}</p></article>`).join("")}</div>
    <div class="equipe">
      <div><strong>Corpo Clínico Especialista · ${v.conselho}</strong><p style="font-size:13.5px;color:${v.mut};margin-top:3px">Protocolos atualizados, acolhimento humano e acompanhamento pós-atendimento direto pelo WhatsApp.</p></div>
      <a class="btn" style="padding:12px 22px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Falar com a Recepção</a>
    </div>
  </div>
</section>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

// =========================================================================
// 8. PET SHOP & VETERINÁRIO — SELETOR CÃES/GATOS + BANHO/VET + TÁXI PET
// =========================================================================
function petHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Pet Shop &amp; Veterinária</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center}
.brand{font-family:'Space Grotesk',sans-serif;font-size:23px;font-weight:800}
.hero{display:grid;grid-template-columns:1.05fr .95fr;gap:32px;align-items:center;padding:30px 0 42px}
.pet-tabs{display:inline-flex;gap:8px;margin-bottom:14px}
.pet-tabs span{padding:7px 15px;border-radius:99px;background:${v.surf};border:1px solid ${v.borda};font-size:13px;font-weight:800}
.pet-tabs span:first-child{background:${v.acc};color:#fff;border-color:${v.acc}}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,4.8vw,54px);line-height:1.05}
.hero-img{border-radius:28px;overflow:hidden;border:2px solid ${v.acc}44;height:360px;position:relative}
.hero-img img{width:100%;height:100%;object-fit:cover;display:block}
.taxi{position:absolute;bottom:14px;left:14px;padding:9px 15px;border-radius:99px;background:${v.acc};color:#fff;font-size:12.5px;font-weight:800}
.packs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:24px}
.pack{padding:24px;border-radius:22px;background:${v.surf};border:1px solid ${v.borda}}
.pack strong{display:block;font-size:26px;color:${v.acc};margin:10px 0}
.pack ul{list-style:none;display:grid;gap:6px;font-size:13.5px;color:${v.mut};margin-bottom:16px}
.btn{display:inline-block;padding:12px 22px;border-radius:99px;background:${v.acc};color:#fff;font-weight:800;font-size:13.5px}
.foot{margin-top:42px;padding:24px 0;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.hero,.packs{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><div class="brand">🐾 {{nome}}</div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar no WhatsApp</a></header>
  <section class="hero">
    <div>
      <div class="pet-tabs"><span>🐶 Cães</span><span>🐱 Gatos</span><span>🚐 Táxi Pet</span></div>
      <h1 class="h1">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};font-size:15.5px">Banho sem estresse com água morninha, clínica veterinária preventiva e fotos enviadas para você acompanhar em {{cidade}}.</p>
      <a class="btn" style="margin-top:20px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Banho ou Consulta →</a>
    </div>
    <div class="hero-img"><img src="{{foto}}" alt="{{nome}}"/><div class="taxi">🚐 Táxi Pet com busca e entrega · ★ {{nota}}</div></div>
  </section>
  <section class="packs">
    <article class="pack"><small style="color:${v.acc};font-weight:800">ESTÉTICA PET</small><h3 style="font-size:20px;margin-top:4px">Banho &amp; Tosa Higiênica</h3><strong>R$ 65</strong><ul><li>✓ Shampoo hipoalergênico</li><li>✓ Corte de unhas e ouvidos</li><li>✓ Foto após o banho no WhatsApp</li></ul><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar</a></article>
    <article class="pack" style="border-color:${v.acc}"><small style="color:${v.acc};font-weight:800">CLUBE MENSAL</small><h3 style="font-size:20px;margin-top:4px">4 Banhos + Hidratação</h3><strong>R$ 220/mês</strong><ul><li>✓ 1 banho por semana garantido</li><li>✓ Hidratação de pelagem inclusa</li><li>✓ Prioridade no Táxi Pet</li></ul><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Assinar Clube</a></article>
    <article class="pack"><small style="color:${v.acc};font-weight:800">VETERINÁRIA</small><h3 style="font-size:20px;margin-top:4px">Consulta &amp; Vacinação</h3><strong>Hora marcada</strong><ul><li>✓ Check-up clínico completo</li><li>✓ Vacinas importadas (V10/Antirrábica)</li><li>✓ Acompanhamento pelo WhatsApp</li></ul><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Marcar Vet</a></article>
  </section>
  <footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</div></body></html>`;
}

// =========================================================================
// 9. ACADEMIA & FITNESS — GRADE DE AULAS SEG–SÁB + FREE PASS + PLANOS
// =========================================================================
function academiaHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; accTxt: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Academia &amp; Treinamento</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.hero{padding:30px 28px 46px;background:linear-gradient(120deg,${v.bg}f2 48%,${v.bg}77 100%),url('{{foto}}') center/cover;border-bottom:2px solid ${v.acc}}
.wrap{max-width:1140px;margin:0 auto}
.nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:44px}
.brand{font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:900;text-transform:uppercase}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(38px,5.8vw,68px);line-height:.96;text-transform:uppercase;max-width:16ch}
.pass{display:inline-flex;align-items:center;gap:12px;margin-top:24px;padding:15px 28px;background:${v.acc};color:${v.accTxt};font-weight:900;font-size:14.5px;text-transform:uppercase;border-radius:8px}
.sec{padding:44px 24px}
.sched{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:20px}
.day{padding:16px 12px;border-radius:12px;background:${v.surf};border:1px solid ${v.borda}}
.day strong{display:block;color:${v.acc};font-size:12px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px}
.day div{font-size:12px;padding:5px 0;border-top:1px solid ${v.borda};color:${v.mut}}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:34px}
.plan{padding:26px;border-radius:16px;background:${v.surf};border:1px solid ${v.borda}}
.plan.hot{border:2px solid ${v.acc}}
.plan .pr{font-size:32px;font-weight:900;color:${v.acc};margin:10px 0}
.foot{padding:24px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:860px){.sched,.plans{grid-template-columns:1fr 1fr}}
</style></head><body>
<section class="hero"><div class="wrap">
  <header class="nav"><div class="brand">⚡ {{nome}}</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:10px 18px;border:1px solid ${v.acc};color:${v.acc};font-weight:800;font-size:12.5px">AULA GRÁTIS</a></header>
  <div style="font-size:12px;font-weight:800;color:${v.acc};letter-spacing:.14em;text-transform:uppercase">06H ÀS 22H · ★ {{nota}} EM {{cidade}}</div>
  <h1 class="h1">${v.titulo}</h1>
  <p style="margin-top:14px;color:${v.mut};max-width:50ch">Equipamentos de ponta, professores CREF presentes no salão e avaliação física inicial gratuita.</p>
  <a class="pass" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">🎟 Resgatar Free Pass (Aula Grátis) →</a>
</div></section>
<main class="sec"><div class="wrap">
  <h2 style="font-family:'Space Grotesk',sans-serif;font-size:26px;text-transform:uppercase">Grade de Aulas da Semana</h2>
  <div class="sched">
    <div class="day"><strong>Segunda</strong><div>07h Funcional</div><div>18h Spinning</div><div>19h HIIT</div></div>
    <div class="day"><strong>Terça</strong><div>07h Mobilidade</div><div>18h Cross</div><div>19h Muay Thai</div></div>
    <div class="day"><strong>Quarta</strong><div>07h Funcional</div><div>18h Spinning</div><div>19h Abdômen</div></div>
    <div class="day"><strong>Quinta</strong><div>07h Pilates</div><div>18h Cross</div><div>19h Muay Thai</div></div>
    <div class="day"><strong>Sexta</strong><div>07h Funcional</div><div>18h Circuito</div><div>19h Along.</div></div>
    <div class="day"><strong>Sábado</strong><div>09h Treinão</div><div>10h Spinning</div><div>Livre 08–14h</div></div>
  </div>
  <div class="plans">
    <div class="plan"><h3>Mensal Livre</h3><div class="pr">R$ 129<span style="font-size:13px;color:${v.mut}">/mês</span></div><p style="font-size:13px;color:${v.mut}">Sem fidelidade · Musculação + Coletivas</p></div>
    <div class="plan hot"><span style="font-size:10.5px;font-weight:900;color:${v.acc}">MAIS ESCOLHIDO</span><h3>Semestral Pro</h3><div class="pr">R$ 99<span style="font-size:13px;color:${v.mut}">/mês</span></div><p style="font-size:13px;color:${v.mut}">Acesso total + Avaliação física bimestral</p></div>
    <div class="plan"><h3>Plano Casal / Dupla</h3><div class="pr">R$ 179<span style="font-size:13px;color:${v.mut}">/mês</span></div><p style="font-size:13px;color:${v.mut}">Para 2 pessoas treinarem juntas todos os dias</p></div>
  </div>
</div></main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

// =========================================================================
// 10. AUTOMOTIVO & MECÂNICA — SISTEMAS DO VEÍCULO + ORÇAMENTO POR MODELO
// =========================================================================
function autoHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Centro Automotivo</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${v.borda}}
.brand{font-family:'Space Grotesk',sans-serif;font-size:23px;font-weight:900;text-transform:uppercase}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:32px;padding:40px 0;align-items:center}
.hero h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,5vw,56px);line-height:1;text-transform:uppercase}
.quote-box{padding:26px;border-radius:16px;background:${v.surf};border:2px solid ${v.acc}}
.quote-box img{width:100%;height:175px;object-fit:cover;border-radius:10px;display:block;margin-bottom:14px}
.sys{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:26px}
.sy{padding:18px 14px;border-radius:12px;background:${v.surf};border:1px solid ${v.borda};text-align:center}
.sy b{display:block;color:${v.acc};font-size:22px;margin-bottom:6px}
.sy h3{font-size:14px;font-weight:800}
.sy p{font-size:12px;color:${v.mut};margin-top:4px}
.brands{margin-top:26px;padding:16px;border-radius:12px;border:1px solid ${v.borda};background:${v.surf};display:flex;justify-content:space-around;flex-wrap:wrap;gap:12px;font-size:12.5px;font-weight:800;color:${v.mut};letter-spacing:.1em}
.btn{display:block;text-align:center;margin-top:14px;padding:13px;border-radius:10px;background:${v.acc};color:#fff;font-weight:900;text-transform:uppercase;font-size:13.5px}
.foot{margin-top:38px;padding:22px 0;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:860px){.hero,.sys{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><div class="brand">🔧 {{nome}}</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:800;font-size:13.5px">Agendar Scanner →</a></header>
  <section class="hero">
    <div>
      <span style="font-size:12px;font-weight:800;color:${v.acc};letter-spacing:.14em;text-transform:uppercase">SCANNER DIGITAL · FOTOS NO WHATSAPP</span>
      <h1 style="margin-top:10px">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};font-size:15.5px">Orçamento transparente por foto e vídeo antes de trocar qualquer peça. Garantia real de serviço em {{cidade}}.</p>
    </div>
    <aside class="quote-box">
      <img src="{{foto}}" alt="{{nome}}"/>
      <strong style="font-size:17px">Orçamento Rápido do Seu Veículo</strong>
      <p style="font-size:12.5px;color:${v.mut};margin-top:4px">Envie o modelo/ano do carro no WhatsApp e receba previsão em minutos.</p>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Solicitar Orçamento no WhatsApp →</a>
    </aside>
  </section>
  <section class="sys">
    <div class="sy"><b>01</b><h3>Revisão 40 Itens</h3><p>Preventiva completa</p></div>
    <div class="sy"><b>02</b><h3>Freios &amp; Suspensão</h3><p>Segurança total</p></div>
    <div class="sy"><b>03</b><h3>Injeção &amp; Scanner</h3><p>Diagnóstico preciso</p></div>
    <div class="sy"><b>04</b><h3>Troca de Óleo</h3><p>Expressa 30 min</p></div>
    <div class="sy"><b>05</b><h3>Polimento &amp; Estética</h3><p>Vitrificação 9H</p></div>
  </section>
  <div class="brands"><span>VOLKSWAGEN</span><span>CHEVROLET</span><span>TOYOTA</span><span>HONDA</span><span>JEEP</span><span>BMW / AUDI</span></div>
  <footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · ★ {{nota}} · Site criado por Metazito</footer>
</div></body></html>`;
}

export const MODELOS_SAUDE_BELEZA_LOCAL: ModeloModernoDef[] = [
  // BARBEARIA (3)
  { slug: "mzt-barbearia-1", nome: "Barbearia · Clássica Ouro & Tabela", categoria: "Barbearia", exemplo: { nome: "Barbearia Imperial", cidade: "Blumenau, SC", endereco: "Rua 7 de Setembro, 980", nota: "4,9", avaliacoes: "294", foto: "/modelos-fotos/barbearia.jpg" }, html: barbeariaHtml({ bg: "#0b0a09", surf: "#171411", txt: "#fafaf9", mut: "#a8a29e", acc: "#d4a056", accTxt: "#0b0a09", borda: "rgba(212,160,86,.24)", selo: "Tradição & Navalha", titulo: "Corte preciso e barba na toalha quente." }) },
  { slug: "mzt-barbearia-2", nome: "Barbearia · Moderna Clara & Laranja", categoria: "Barbearia", exemplo: { nome: "Navaja Barber Club", cidade: "Criciúma, SC", endereco: "Av. Centenário, 2100", nota: "4,9", avaliacoes: "184", foto: "/modelos-fotos/barbearia.jpg" }, html: barbeariaHtml({ bg: "#faf8f5", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#ea580c", accTxt: "#ffffff", borda: "rgba(28,25,23,.12)", selo: "Barber Club & Café", titulo: "Estilo atual com hora marcada." }) },
  { slug: "mzt-barbearia-3", nome: "Barbearia · Urbana Preta & Amarela", categoria: "Barbearia", exemplo: { nome: "Old School Cuts", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "320", foto: "/modelos-fotos/barbearia.jpg" }, html: barbeariaHtml({ bg: "#09090b", surf: "#151519", txt: "#ffffff", mut: "#a1a1aa", acc: "#facc15", accTxt: "#09090b", borda: "rgba(250,204,21,.25)", selo: "Degradê & Clube VIP", titulo: "Visual impecável toda semana." }) },

  // BELEZA & ESTÉTICA (3)
  { slug: "mzt-beleza-1", nome: "Beleza · Atelier Rosé & Menu Duração", categoria: "Beleza & Estética", exemplo: { nome: "Atelier Bella Vita", cidade: "Balneário Camboriú, SC", endereco: "Av. Brasil, 2450", nota: "5,0", avaliacoes: "186", foto: "/modelos-fotos/beleza.jpg" }, html: belezaHtml({ bg: "#faf0ed", surf: "#ffffff", txt: "#291d1a", mut: "#7c6560", acc: "#be6a5b", borda: "rgba(41,29,26,.12)", selo: "Beleza & Autocuidado", titulo: "Realce sua beleza natural com exclusividade." }) },
  { slug: "mzt-beleza-2", nome: "Beleza · Spa Estética Dark Champanhe", categoria: "Beleza & Estética", exemplo: { nome: "Maison Lumière Spa", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "5,0", avaliacoes: "210", foto: "/modelos-fotos/beleza.jpg" }, html: belezaHtml({ bg: "#110f10", surf: "#1b1719", txt: "#faf5f2", mut: "#b8a8a3", acc: "#d4a373", borda: "rgba(212,163,115,.22)", selo: "Estética Avançada", titulo: "Protocolos faciais e corporais de alto padrão." }) },
  { slug: "mzt-beleza-3", nome: "Beleza · Studio Clean Lavanda", categoria: "Beleza & Estética", exemplo: { nome: "Studio Aura Beauty", cidade: "Joinville, SC", endereco: "América · Joinville", nota: "4,9", avaliacoes: "152", foto: "/modelos-fotos/beleza.jpg" }, html: belezaHtml({ bg: "#f7f5fc", surf: "#ffffff", txt: "#1f1b2e", mut: "#645c7a", acc: "#9333ea", borda: "rgba(147,51,234,.15)", selo: "Cabelos, Olhar & Pele", titulo: "Seu momento de cuidado e renovação." }) },

  // ODONTOLOGIA (3)
  { slug: "mzt-odonto-1", nome: "Odontologia · Clínica 3D & Turnos", categoria: "Odontologia", exemplo: { nome: "Clínica Sorriso Vital", cidade: "Criciúma, SC", endereco: "Rua Marechal Deodoro, 340", nota: "4,9", avaliacoes: "174", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml({ tipo: "odonto", bg: "#f4faf9", surf: "#ffffff", txt: "#0f2422", mut: "#47615e", acc: "#0d9488", borda: "rgba(15,36,34,.1)", selo: "Odontologia Integrada", titulo: "Seu sorriso cuidado com tecnologia 3D e conforto.", conselho: "CRO Ativo", trats: [{ t: "Lentes & Clareamento", d: "Estética dental natural com planejamento digital." }, { t: "Implantes Dentários", d: "Reabilitação segura e duradoura." }, { t: "Alinhadores Invisíveis", d: "Ortodontia discreta e previsível." }, { t: "Check-up Preventivo", d: "Profilaxia e saúde gengival contínua." }] }) },
  { slug: "mzt-odonto-2", nome: "Odontologia · Estética Premium Dourado", categoria: "Odontologia", exemplo: { nome: "Instituto Odonto Prime", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "238", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml({ tipo: "odonto", bg: "#faf8f4", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#9a6b2f", borda: "rgba(28,25,23,.12)", selo: "Harmonização & Sorriso", titulo: "Odontologia estética de alto padrão.", conselho: "CRO Especialistas", trats: [{ t: "Facetas em Porcelana", d: "Design exclusivo do sorriso em alta definição." }, { t: "Harmonização Facial", d: "Equilíbrio e naturalidade com segurança clínica." }, { t: "Protocolo Sem Dor", d: "Sedação consciente e atendimento tranquilo." }, { t: "Escaneamento 3D", d: "Sem moldes desconfortáveis." }] }) },
  { slug: "mzt-odonto-3", nome: "Odontologia · Clínica Azul Confiança", categoria: "Odontologia", exemplo: { nome: "Odonto Vida Família", cidade: "Tubarão, SC", endereco: "Av. Marcolino Cabral, 820", nota: "4,9", avaliacoes: "196", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml({ tipo: "odonto", bg: "#f5f8fc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#2563eb", borda: "rgba(15,23,42,.1)", selo: "Para Toda a Família", titulo: "Saúde bucal completa com atendimento humanizado.", conselho: "CRO Registrado", trats: [{ t: "Odontopediatria", d: "Cuidado carinhoso para crianças e jovens." }, { t: "Clínico Geral", d: "Restaurações estéticas e prevenção." }, { t: "Ortodontia", d: "Aparelhos modernos com acompanhamento mensal." }, { t: "Urgências", d: "Encaixe rápido pelo WhatsApp." }] }) },

  // CLÍNICAS & MÉDICOS (3)
  { slug: "mzt-medicos-1", nome: "Clínicas · Consultório Médico Azul", categoria: "Clínicas & Médicos", exemplo: { nome: "Instituto Vida Plena", cidade: "Londrina, PR", endereco: "Av. Higienópolis, 1520", nota: "4,9", avaliacoes: "230", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml({ tipo: "medico", bg: "#f8fafc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#0284c7", borda: "rgba(15,23,42,.1)", selo: "Medicina Integrada", titulo: "Precisão clínica e atendimento sem pressa.", conselho: "CRM Especialistas", trats: [{ t: "Check-up Completo", d: "Avaliação preventiva detalhada." }, { t: "Telemedicina", d: "Consultas online com receita digital." }, { t: "Especialidades", d: "Equipe multidisciplinar integrada." }, { t: "Retorno Ágil", d: "Acompanhamento de exames pelo WhatsApp." }] }) },
  { slug: "mzt-medicos-2", nome: "Clínicas · Psicologia & Saúde Verde", categoria: "Clínicas & Médicos", exemplo: { nome: "Espaço Equilíbrio", cidade: "Porto Alegre, RS", endereco: "Moinhos de Vento", nota: "5,0", avaliacoes: "118", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml({ tipo: "medico", bg: "#f3f7f4", surf: "#ffffff", txt: "#1b2a22", mut: "#556b5e", acc: "#3f7d58", borda: "rgba(27,42,34,.12)", selo: "Saúde Mental & Bem-estar", titulo: "Escuta qualificada, ética e sigilo absoluto.", conselho: "CRM / CRP Ativo", trats: [{ t: "Terapia Individual", d: "Ansiedade, rotina e autoconhecimento." }, { t: "Online & Presencial", d: "Flexibilidade com total privacidade." }, { t: "Nutrição & Sono", d: "Cuidado integral do corpo e mente." }, { t: "Acolhimento", d: "Primeira conversa rápida no WhatsApp." }] }) },
  { slug: "mzt-medicos-3", nome: "Clínicas · Centro Diagnóstico Dark", categoria: "Clínicas & Médicos", exemplo: { nome: "Prime Saúde & Exames", cidade: "Curitiba, PR", endereco: "Av. Batel, 1650", nota: "4,9", avaliacoes: "342", foto: "/modelos-fotos/clinica.jpg" }, html: saudeHtml({ tipo: "medico", bg: "#090e17", surf: "#111a29", txt: "#f8fafc", mut: "#94a3b8", acc: "#38bdf8", borda: "rgba(56,189,248,.22)", selo: "Alta Tecnologia Médica", titulo: "Diagnóstico preciso e laudos rápidos.", conselho: "CRM Certificado", trats: [{ t: "Exames de Imagem", d: "Equipamentos digitais de última geração." }, { t: "Cardiologia", d: "Avaliação completa com laudo no dia." }, { t: "Medicina Preventiva", d: "Protocolos de longevidade e performance." }, { t: "Resultados Online", d: "Acesso seguro no celular." }] }) },

  // PET SHOP & VETERINÁRIO (3)
  { slug: "mzt-pet-1", nome: "Pet Shop · Banho, Tosa & Táxi Pet", categoria: "Pet Shop & Veterinário", exemplo: { nome: "Mundo Patas Pet & Vet", cidade: "Criciúma, SC", endereco: "Rua São José, 610", nota: "4,9", avaliacoes: "265", foto: "/modelos-fotos/pet.jpg" }, html: petHtml({ bg: "#fffaf2", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#ea580c", borda: "rgba(28,25,23,.11)", titulo: "Saúde, banho relaxante e carinho de verdade." }) },
  { slug: "mzt-pet-2", nome: "Pet Shop · Clínica Veterinária Verde", categoria: "Pet Shop & Veterinário", exemplo: { nome: "VetCare Clínica Animal", cidade: "Florianópolis, SC", endereco: "Trindade · Florianópolis", nota: "5,0", avaliacoes: "312", foto: "/modelos-fotos/pet.jpg" }, html: petHtml({ bg: "#f3f9f6", surf: "#ffffff", txt: "#122620", mut: "#4b635b", acc: "#0d9488", borda: "rgba(18,38,32,.11)", titulo: "Cuidado veterinário completo para cães e gatos." }) },
  { slug: "mzt-pet-3", nome: "Pet Shop · Boutique Pet Roxa", categoria: "Pet Shop & Veterinário", exemplo: { nome: "Patas & Mimo Boutique", cidade: "Joinville, SC", endereco: "Centro · Joinville", nota: "4,9", avaliacoes: "198", foto: "/modelos-fotos/pet.jpg" }, html: petHtml({ bg: "#f8f5ff", surf: "#ffffff", txt: "#1e1b4b", mut: "#5b557d", acc: "#7c3aed", borda: "rgba(124,58,237,.15)", titulo: "Spa pet, rações premium e entrega rápida." }) },

  // ACADEMIA & FITNESS (3)
  { slug: "mzt-academia-1", nome: "Academia · Grade de Aulas Dark Lime", categoria: "Academia & Fitness", exemplo: { nome: "Pulse Fit Academia", cidade: "Tubarão, SC", endereco: "Av. Patrício Lima, 640", nota: "4,9", avaliacoes: "320", foto: "/modelos-fotos/academia.jpg" }, html: academiaHtml({ bg: "#080b08", surf: "#121812", txt: "#f8fafc", mut: "#94a3b8", acc: "#84cc16", accTxt: "#0a0f05", borda: "rgba(132,204,22,.24)", titulo: "Treino forte todos os dias." }) },
  { slug: "mzt-academia-2", nome: "Academia · Cross & Performance Laranja", categoria: "Academia & Fitness", exemplo: { nome: "Iron Box Training", cidade: "Criciúma, SC", endereco: "Av. Centenário, 4100", nota: "5,0", avaliacoes: "215", foto: "/modelos-fotos/academia.jpg" }, html: academiaHtml({ bg: "#090a0d", surf: "#14161e", txt: "#ffffff", mut: "#94a3b8", acc: "#f97316", accTxt: "#07080b", borda: "rgba(249,115,22,.26)", titulo: "Supere seus limites com método." }) },
  { slug: "mzt-academia-3", nome: "Academia · Studio Wellness Claro", categoria: "Academia & Fitness", exemplo: { nome: "Alma Fit & Pilates", cidade: "Joinville, SC", endereco: "América · Joinville", nota: "5,0", avaliacoes: "178", foto: "/modelos-fotos/academia.jpg" }, html: academiaHtml({ bg: "#f7f6f2", surf: "#ffffff", txt: "#1f2421", mut: "#5c6660", acc: "#15803d", accTxt: "#ffffff", borda: "rgba(31,36,33,.12)", titulo: "Corpo forte, postura e bem-estar." }) },

  // AUTOMOTIVO & MECÂNICA (3)
  { slug: "mzt-auto-1", nome: "Automotivo · Centro Mecânico Dark Pro", categoria: "Automotivo & Mecânica", exemplo: { nome: "Apex Auto Center", cidade: "Tubarão, SC", endereco: "Av. Marcolino Cabral, 1450", nota: "4,9", avaliacoes: "198", foto: "/modelos-fotos/automotivo.jpg" }, html: autoHtml({ bg: "#090b0f", surf: "#131720", txt: "#f8fafc", mut: "#94a3b8", acc: "#ef4444", borda: "rgba(255,255,255,.12)", titulo: "Diagnóstico preciso e garantia real." }) },
  { slug: "mzt-auto-2", nome: "Automotivo · Estética & Vitrificação", categoria: "Automotivo & Mecânica", exemplo: { nome: "Detail Studio 9H", cidade: "Florianópolis, SC", endereco: "Estreito · Florianópolis", nota: "5,0", avaliacoes: "240", foto: "/modelos-fotos/automotivo.jpg" }, html: autoHtml({ bg: "#0b0b0d", surf: "#16161b", txt: "#ffffff", mut: "#a1a1aa", acc: "#f59e0b", borda: "rgba(245,158,11,.24)", titulo: "Brilho de zero km e proteção cerâmica." }) },
  { slug: "mzt-auto-3", nome: "Automotivo · Oficina Clara Transparente", categoria: "Automotivo & Mecânica", exemplo: { nome: "Precision Car Service", cidade: "Blumenau, SC", endereco: "Rua São Paulo, 1890", nota: "4,9", avaliacoes: "310", foto: "/modelos-fotos/automotivo.jpg" }, html: autoHtml({ bg: "#f8fafc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#2563eb", borda: "rgba(15,23,42,.11)", titulo: "Revisão completa sem surpresas." }) },
];
