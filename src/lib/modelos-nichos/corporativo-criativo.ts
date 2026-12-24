import "server-only";

import type { ModeloModernoDef } from "@/lib/modelos-modernos";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// =========================================================================
// 11. CIBERSEGURANÇA — MONITOR SOC AO VIVO + ISO/LGPD + MATRIZ SLA
// =========================================================================
function cyberHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Cibersegurança</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.mono{font-family:'JetBrains Mono',monospace}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${v.borda}}
.status-dot{display:inline-flex;align-items:center;gap:8px;font-size:11.5px;color:${v.acc};padding:5px 12px;border-radius:99px;border:1px solid ${v.acc}55;background:${v.acc}15}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:32px;padding:42px 0;align-items:center}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,4.8vw,54px);line-height:1.04;margin-top:12px}
.soc{border-radius:16px;background:${v.surf};border:1px solid ${v.borda};overflow:hidden}
.soc-top{padding:10px 16px;border-bottom:1px solid ${v.borda};display:flex;justify-content:space-between;font-size:11px;color:${v.mut}}
.soc img{width:100%;height:175px;object-fit:cover;display:block}
.soc-logs{padding:14px 16px;font-size:11.5px;display:grid;gap:6px;color:${v.mut}}
.soc-logs b{color:${v.acc}}
.badges{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.badges span{padding:6px 12px;border-radius:6px;border:1px solid ${v.borda};background:${v.surf};font-size:11.5px;font-weight:700}
.sla{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:26px}
.sla div{padding:20px;border-radius:14px;background:${v.surf};border:1px solid ${v.borda}}
.sla strong{display:block;font-size:24px;color:${v.acc};margin:6px 0}
.btn{display:inline-block;margin-top:20px;padding:13px 24px;border-radius:8px;background:${v.acc};color:#041016;font-weight:900;font-size:13.5px}
.foot{margin-top:40px;padding:22px 0;border-top:1px solid ${v.borda};display:flex;justify-content:space-between;font-size:12px;color:${v.mut}}
@media(max-width:860px){.hero,.sla{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><div class="mono" style="font-weight:800;font-size:17px">🛡 {{nome}}</div><span class="status-dot mono">● SOC ATIVO 24/7 · ZERO BREACHES</span></header>
  <section class="hero">
    <div>
      <div class="mono" style="font-size:12px;color:${v.acc}">ZERO TRUST · PENTEST · LGPD</div>
      <h1 class="h1">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut};font-size:15.5px">Auditoria ofensiva, proteção anti-ransomware e resposta a incidentes em menos de 8 minutos para empresas críticas.</p>
      <div class="badges mono"><span>ISO 27001</span><span>SOC 2 Type II</span><span>LGPD Ready</span><span>Zero Trust</span></div>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Solicitar Auditoria de Risco →</a>
    </div>
    <aside class="soc">
      <div class="soc-top mono"><span>SOC MONITOR · {{cidade}}</span><span style="color:${v.acc}">ONLINE</span></div>
      <img src="{{foto}}" alt="{{nome}}"/>
      <div class="soc-logs mono">
        <div>[OK] <b>Firewall &amp; WAF</b> · 100% tráfego filtrado</div>
        <div>[OK] <b>Backup Imutável</b> · Criptografia AES-256 ativa</div>
        <div>[OK] <b>Pentest Contínuo</b> · 0 vulnerabilidades críticas</div>
      </div>
    </aside>
  </section>
  <section class="sla">
    <div><span class="mono" style="font-size:11px;color:${v.mut}">RESPOSTA CRÍTICA</span><strong>&lt; 8 min</strong><p style="font-size:12.5px;color:${v.mut}">Equipe SOC dedicada 24/7</p></div>
    <div><span class="mono" style="font-size:11px;color:${v.mut}">PENTEST</span><strong>Web &amp; Cloud</strong><p style="font-size:12.5px;color:${v.mut}">Relatório técnico + correção</p></div>
    <div><span class="mono" style="font-size:11px;color:${v.mut}">COMPLIANCE</span><strong>100% LGPD</strong><p style="font-size:12.5px;color:${v.mut}">Adequação jurídica e técnica</p></div>
    <div><span class="mono" style="font-size:11px;color:${v.mut}">BLINDAGEM</span><strong>Anti-Ransom</strong><p style="font-size:12.5px;color:${v.mut}">Recuperação garantida</p></div>
  </section>
  <footer class="foot mono"><span>{{nome}} · {{endereco}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

// =========================================================================
// 12. CORRETOR IMOBILIÁRIO — BUSCA DE IMÓVEIS + CARDS COM m² / QUARTOS / VAGAS
// =========================================================================
function imobHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; accTxt: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Imóveis Selecionados</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.hero{padding:26px 28px 54px;background:linear-gradient(180deg,rgba(8,12,18,.52),rgba(8,12,18,.9)),url('{{foto}}') center/cover;color:#fff}
.wrap{max-width:1160px;margin:0 auto}
.nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:46px}
.brand{font-family:'Playfair Display',serif;font-size:25px;font-weight:700}
.h1{font-family:'Playfair Display',serif;font-size:clamp(34px,5.2vw,58px);line-height:1.05;max-width:18ch}
.filter-bar{margin-top:26px;background:${v.surf};color:${v.txt};border-radius:14px;padding:12px;display:grid;grid-template-columns:repeat(3,1fr) auto;gap:10px;border:1px solid ${v.borda}}
.f-item{padding:9px 14px;border-radius:10px;background:${v.bg};border:1px solid ${v.borda};font-size:13px;font-weight:600}
.f-btn{padding:11px 22px;border-radius:10px;background:${v.acc};color:${v.accTxt};font-weight:800;font-size:13.5px}
.sec{padding:44px 24px}
.props{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:20px}
.prop{border-radius:16px;overflow:hidden;background:${v.surf};border:1px solid ${v.borda}}
.prop-img{height:190px;position:relative}
.prop-img img{width:100%;height:100%;object-fit:cover;display:block}
.prop-tag{position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:6px;background:${v.acc};color:${v.accTxt};font-size:11px;font-weight:800}
.prop-b{padding:18px}
.prop-price{font-size:22px;font-weight:900;color:${v.acc}}
.specs{display:flex;gap:12px;margin:10px 0 14px;font-size:12px;color:${v.mut};font-weight:700}
.prop-go{display:block;text-align:center;padding:10px;border-radius:8px;border:1px solid ${v.acc};color:${v.acc};font-weight:800;font-size:12.5px}
.foot{padding:24px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:860px){.filter-bar,.props{grid-template-columns:1fr}}
</style></head><body>
<section class="hero"><div class="wrap">
  <header class="nav"><div class="brand">{{nome}}</div><span style="font-size:12.5px;color:#e2e8f0">CRECI Ativo · ★ {{nota}} em {{cidade}}</span></header>
  <h1 class="h1">${v.titulo}</h1>
  <div class="filter-bar">
    <div class="f-item">🏠 Comprar · Lançamentos</div>
    <div class="f-item">📍 Melhores Bairros de {{cidade}}</div>
    <div class="f-item">🛏 2 a 4 Quartos · Suítes</div>
    <a class="f-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Buscar Imóvel →</a>
  </div>
</div></section>
<main class="sec"><div class="wrap">
  <h2 style="font-family:'Playfair Display',serif;font-size:30px">Imóveis em Destaque</h2>
  <div class="props">
    <article class="prop"><div class="prop-img"><img src="{{foto}}" alt="Apartamento"/><span class="prop-tag">LANÇAMENTO</span></div><div class="prop-b"><div class="prop-price">R$ 890.000</div><h3 style="margin-top:4px;font-size:16.5px">Residencial Vista Panorâmica</h3><div class="specs"><span>🛏 3 Suítes</span><span>🚗 2 Vagas</span><span>📐 134 m²</span></div><a class="prop-go" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Visita →</a></div></article>
    <article class="prop"><div class="prop-img"><img src="{{foto}}" alt="Casa"/><span class="prop-tag">PRONTO P/ MORAR</span></div><div class="prop-b"><div class="prop-price">R$ 1.450.000</div><h3 style="margin-top:4px;font-size:16.5px">Casa Contemporânea em Condomínio</h3><div class="specs"><span>🛏 4 Quartos</span><span>🚗 3 Vagas</span><span>📐 240 m²</span></div><a class="prop-go" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Visita →</a></div></article>
    <article class="prop"><div class="prop-img"><img src="{{foto}}" alt="Studio"/><span class="prop-tag">INVESTIMENTO</span></div><div class="prop-b"><div class="prop-price">R$ 420.000</div><h3 style="margin-top:4px;font-size:16.5px">Studio Rentável Centro Nobre</h3><div class="specs"><span>🛏 1 Suíte</span><span>🚗 1 Vaga</span><span>📐 48 m²</span></div><a class="prop-go" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Simular Parcelas →</a></div></article>
  </div>
</div></main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

// =========================================================================
// 13. ESCRITÓRIO E ADVOCACIA — OAB + ÁREAS INDEXADAS + CONSULTA SIGILOSA
// =========================================================================
function advocaciaHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Advocacia</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.6}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:22px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid ${v.borda}}
.brand{font-family:'Playfair Display',serif;font-size:24px;font-weight:700;letter-spacing:.02em}
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:40px;padding:48px 0;align-items:center}
.h1{font-family:'Playfair Display',serif;font-size:clamp(34px,4.8vw,54px);line-height:1.08;margin-top:12px}
.foto-jur{height:350px;border:1px solid ${v.borda};padding:10px;background:${v.surf}}
.foto-jur img{width:100%;height:100%;object-fit:cover;display:block}
.areas{border-top:1px solid ${v.borda};margin-top:20px}
.area{display:grid;grid-template-columns:70px 1fr auto;gap:18px;padding:20px 0;border-bottom:1px solid ${v.borda};align-items:center}
.area b{font-family:'Playfair Display',serif;font-size:22px;color:${v.acc}}
.area h3{font-family:'Playfair Display',serif;font-size:21px}
.area p{font-size:13.5px;color:${v.mut}}
.btn{display:inline-block;padding:13px 26px;background:${v.acc};color:#fff;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.foot{margin-top:42px;padding:24px 0;border-top:1px solid ${v.borda};display:flex;justify-content:space-between;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.hero,.area{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><div class="brand">⚖ {{nome}}</div><span style="font-size:12px;color:${v.mut};font-weight:600">OAB Ativa · Atendimento Sigiloso</span></header>
  <section class="hero">
    <div>
      <small style="color:${v.acc};font-weight:800;letter-spacing:.18em;text-transform:uppercase">ASSESSORIA JURÍDICA · {{cidade}}</small>
      <h1 class="h1">${v.titulo}</h1>
      <p style="margin-top:14px;color:${v.mut}">Atuação consultiva e contenciosa pautada por rigor técnico, ética e comunicação transparente em cada fase do caso.</p>
      <a class="btn" style="margin-top:24px" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Consulta Sigilosa →</a>
    </div>
    <div class="foto-jur"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <h2 style="font-family:'Playfair Display',serif;font-size:28px">Áreas de Atuação</h2>
  <section class="areas">
    <div class="area"><b>I.</b><div><h3>Direito Empresarial &amp; Contratos</h3><p>Blindagem societária, revisão de contratos e prevenção de passivos.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:700;font-size:13px">Consultar →</a></div>
    <div class="area"><b>II.</b><div><h3>Direito Civil, Família &amp; Sucessões</h3><p>Inventários, planejamento patrimonial, partilhas e acordos.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:700;font-size:13px">Consultar →</a></div>
    <div class="area"><b>III.</b><div><h3>Direito Trabalhista &amp; Previdenciário</h3><p>Defesa técnica estratégica e cálculo de benefícios.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:700;font-size:13px">Consultar →</a></div>
  </section>
  <footer class="foot"><span>{{nome}} · {{endereco}} · {{cidade}}</span><span>Site criado por Metazito</span></footer>
</div></body></html>`;
}

// =========================================================================
// 14. CONTABILIDADE — PLANOS MEI/ME/EPP + TROCAR DE CONTADOR
// =========================================================================
function contabHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Contabilidade Consultiva</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${v.borda}}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:34px;padding:42px 0;align-items:center}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.6vw,50px);line-height:1.06}
.calc{padding:24px;border-radius:18px;background:${v.surf};border:1px solid ${v.borda}}
.calc img{width:100%;height:155px;object-fit:cover;border-radius:12px;margin-bottom:14px}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:26px}
.pl{padding:24px;border-radius:16px;background:${v.surf};border:1px solid ${v.borda}}
.pl strong{display:block;font-size:28px;color:${v.acc};margin:8px 0}
.btn{display:block;text-align:center;margin-top:14px;padding:12px;border-radius:10px;background:${v.acc};color:#fff;font-weight:800;font-size:13.5px}
.foot{margin-top:40px;padding:22px 0;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.hero,.plans{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong style="font-size:20px">📊 {{nome}}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 18px;border-radius:8px;background:${v.acc};color:#fff;font-weight:700;font-size:13px">Abrir CNPJ Grátis</a></header>
  <section class="hero">
    <div>
      <small style="color:${v.acc};font-weight:800;letter-spacing:.12em;text-transform:uppercase">CRC ATIVO · PLANEJAMENTO TRIBUTÁRIO</small>
      <h1 class="h1" style="margin-top:10px">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut}">Migração gratuita sem burocracia, impostos em dia e atendimento humano direto com contador no WhatsApp.</p>
    </div>
    <aside class="calc">
      <img src="{{foto}}" alt="{{nome}}"/>
      <strong>Diagnóstico Tributário Gratuito</strong>
      <p style="font-size:13px;color:${v.mut};margin-top:4px">Descubra se sua empresa está pagando imposto a mais no Simples ou Lucro Presumido.</p>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Falar com Contador →</a>
    </aside>
  </section>
  <section class="plans">
    <div class="pl"><small style="color:${v.acc};font-weight:800">SERVIÇOS &amp; MEI</small><h3 style="margin-top:4px">Plano Essencial</h3><strong>R$ 199/mês</strong><p style="font-size:13px;color:${v.mut}">Guias mensais, pró-labore e suporte no WhatsApp.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Contratar</a></div>
    <div class="pl" style="border:2px solid ${v.acc}"><small style="color:${v.acc};font-weight:800">SIMPLES NACIONAL</small><h3 style="margin-top:4px">Plano Empresa ME</h3><strong>R$ 349/mês</strong><p style="font-size:13px;color:${v.mut}">Fiscal, folha, balanço e revisão tributária semestral.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Migrar Agora</a></div>
    <div class="pl"><small style="color:${v.acc};font-weight:800">ALTO FATURAMENTO</small><h3 style="margin-top:4px">Consultivo + BPO</h3><strong>Sob consulta</strong><p style="font-size:13px;color:${v.mut}">Lucro Presumido/Real, DRE mensal e reuniões executivas.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Solicitar Proposta</a></div>
  </section>
  <footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</div></body></html>`;
}

// =========================================================================
// 15. HOTELARIA & POUSADAS — BARRA CHECK-IN/CHECK-OUT + SUÍTES
// =========================================================================
function hotelHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Hospedagem &amp; Reservas</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.hero{min-height:66vh;padding:28px 36px 46px;background:linear-gradient(180deg,rgba(8,12,14,.38),rgba(8,12,14,.86)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1120px;margin:0 auto;width:100%}
.nav{display:flex;justify-content:space-between;align-items:center}
.brand{font-family:'Playfair Display',serif;font-size:26px;font-weight:700}
.booking{margin-top:26px;background:${v.surf};color:${v.txt};border-radius:14px;padding:14px;display:grid;grid-template-columns:repeat(3,1fr) auto;gap:10px;border:1px solid ${v.borda}}
.bk-cell{padding:8px 12px;border-right:1px solid ${v.borda}}
.bk-cell small{display:block;font-size:10.5px;text-transform:uppercase;color:${v.mut};font-weight:700}
.bk-btn{padding:12px 24px;border-radius:10px;background:${v.acc};color:#fff;font-weight:800;font-size:13.5px}
.suites{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:42px 24px}
.suite{border-radius:16px;overflow:hidden;background:${v.surf};border:1px solid ${v.borda}}
.suite img{width:100%;height:175px;object-fit:cover;display:block}
.suite-b{padding:18px}
.amens{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.amens span{padding:3px 8px;border-radius:6px;background:${v.bg};border:1px solid ${v.borda};font-size:11px;font-weight:600;color:${v.mut}}
.foot{padding:24px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.booking,.suites{grid-template-columns:1fr}.bk-cell{border-right:none}}
</style></head><body>
<section class="hero">
  <header class="wrap nav"><div class="brand">{{nome}}</div><span style="font-size:13px">★ {{nota}} · Tarifa Direta Garantida</span></header>
  <div class="wrap">
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(36px,5.4vw,62px);line-height:1.05;max-width:16ch">${v.titulo}</h1>
    <div class="booking">
      <div class="bk-cell"><small>Check-in</small><strong>Escolha sua data</strong></div>
      <div class="bk-cell"><small>Check-out</small><strong>Diárias flexíveis</strong></div>
      <div class="bk-cell" style="border:none"><small>Hóspedes</small><strong>Casal ou Família · Café incluso</strong></div>
      <a class="bk-btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Direto →</a>
    </div>
  </div>
</section>
<main class="wrap suites">
  <article class="suite"><img src="{{foto}}" alt="Suíte Luxo"/><div class="suite-b"><strong style="color:${v.acc};font-size:12px">A PARTIR DE R$ 390/NOITE</strong><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">Suíte Varanda &amp; Vista</h3><div class="amens"><span>☕ Café Colonial</span><span>📶 Wi-Fi Fibra</span><span>❄ Ar Split</span></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:800;font-size:13px">Consultar datas →</a></div></article>
  <article class="suite"><img src="{{foto}}" alt="Chalé Hidro"/><div class="suite-b"><strong style="color:${v.acc};font-size:12px">A PARTIR DE R$ 580/NOITE</strong><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">Chalé Master com Hidro</h3><div class="amens"><span>🛁 Hidromassagem</span><span>🔥 Lareira</span><span>🍷 Cortesia</span></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:800;font-size:13px">Consultar datas →</a></div></article>
  <article class="suite"><img src="{{foto}}" alt="Família"/><div class="suite-b"><strong style="color:${v.acc};font-size:12px">A PARTIR DE R$ 690/NOITE</strong><h3 style="font-family:'Playfair Display',serif;font-size:21px;margin-top:4px">Bangalô Família Premium</h3><div class="amens"><span>🛏 Até 4 Pessoas</span><span>🏊 Piscina</span><span>🚗 Garagem</span></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:${v.acc};font-weight:800;font-size:13px">Consultar datas →</a></div></article>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

// =========================================================================
// 16. PORTFÓLIO, BLOGS, AGÊNCIAS & EDUCAÇÃO — LAYOUTS DEDICADOS
// =========================================================================
function portfolioHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Portfólio</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:250px 1fr;min-height:100vh}
.side{padding:30px 24px;background:${v.surf};border-right:1px solid ${v.borda};display:flex;flex-direction:column;justify-content:space-between}
.main{padding:34px 40px}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:24px}
.case{border-radius:14px;overflow:hidden;border:1px solid ${v.borda};background:${v.surf}}
.case img{width:100%;height:190px;object-fit:cover;display:block}
.case div{padding:14px}
.btn{display:block;text-align:center;padding:12px;border-radius:10px;background:${v.acc};color:#fff;font-weight:800;font-size:13px}
@media(max-width:860px){.shell,.gal{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><strong style="font-family:'Space Grotesk',sans-serif;font-size:22px">{{nome}}</strong><p style="font-size:12px;color:${v.acc};margin-top:6px;font-weight:800">PORTFÓLIO SELECIONADO</p><p style="font-size:13px;color:${v.mut};margin-top:16px">Projetos autorais de design, fotografia e direção criativa em {{cidade}}.</p></div>
    <div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Iniciar Projeto →</a><p style="font-size:11.5px;color:${v.mut};margin-top:12px">★ {{nota}} · Site criado por Metazito</p></div>
  </aside>
  <main class="main">
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4.2vw,48px);line-height:1.06">${v.titulo}</h1>
    <div class="gal">
      <article class="case"><img src="{{foto}}" alt="Case 01"/><div><small style="color:${v.acc};font-weight:800">01 · BRANDING</small><h3 style="font-size:16px;margin-top:4px">Identidade Visual Completa</h3></div></article>
      <article class="case"><img src="{{foto}}" alt="Case 02" style="filter:contrast(1.08)"/><div><small style="color:${v.acc};font-weight:800">02 · DIGITAL</small><h3 style="font-size:16px;margin-top:4px">Web App &amp; Landing Page</h3></div></article>
      <article class="case"><img src="{{foto}}" alt="Case 03" style="filter:saturate(.8)"/><div><small style="color:${v.acc};font-weight:800">03 · AUDIOVISUAL</small><h3 style="font-size:16px;margin-top:4px">Fotografia &amp; Campanha</h3></div></article>
    </div>
  </main>
</div></body></html>`;
}

function blogHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Revista &amp; Blog</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.58}a{color:inherit;text-decoration:none}
.mast{max-width:1120px;margin:0 auto;padding:22px 24px 16px;border-bottom:3px double ${v.borda};text-align:center}
.mast h1{font-family:'Playfair Display',serif;font-size:clamp(36px,5.4vw,60px);line-height:1}
.wrap{max-width:1120px;margin:0 auto;padding:28px 24px}
.ed{display:grid;grid-template-columns:1.5fr 1fr;gap:30px}
.lead img{width:100%;height:310px;object-fit:cover;border-radius:10px;display:block}
.lead h2{font-family:'Playfair Display',serif;font-size:32px;line-height:1.12;margin-top:14px}
.side h3{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:${v.acc};border-bottom:2px solid ${v.acc};padding-bottom:8px}
.art{padding:14px 0;border-bottom:1px solid ${v.borda};display:grid;grid-template-columns:34px 1fr;gap:10px}
.art b{font-family:'Playfair Display',serif;font-size:22px;color:${v.acc}}
.foot{margin-top:34px;padding:20px 24px;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:840px){.ed{grid-template-columns:1fr}}
</style></head><body>
<header class="mast"><small style="color:${v.acc};font-weight:800;letter-spacing:.18em;text-transform:uppercase">EDIÇÃO DIGITAL · {{cidade}}</small><h1>{{nome}}</h1></header>
<main class="wrap">
  <div class="ed">
    <article class="lead">
      <img src="{{foto}}" alt="{{nome}}"/>
      <div style="font-size:11.5px;font-weight:800;color:${v.acc};margin-top:14px;text-transform:uppercase">Matéria de Capa · 6 min de leitura</div>
      <h2>${v.titulo}</h2>
      <p style="margin-top:10px;color:${v.mut}">Análises práticas, tendências de mercado e bastidores explicados sem enrolação.</p>
      <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:14px;font-weight:800;color:${v.acc}">Receber novos artigos no WhatsApp →</a>
    </article>
    <aside class="side">
      <h3>Mais Lidos da Semana</h3>
      <div class="art"><b>01</b><div><h4>Como dobrar pedidos pelo Google Maps em 30 dias</h4><p style="font-size:12.5px;color:${v.mut}">Guia passo a passo</p></div></div>
      <div class="art"><b>02</b><div><h4>Inteligência Artificial prática para pequenos negócios</h4><p style="font-size:12.5px;color:${v.mut}">Ferramentas que funcionam</p></div></div>
      <div class="art"><b>03</b><div><h4>Design que converte: o que fazer na primeira dobra</h4><p style="font-size:12.5px;color:${v.mut}">UX &amp; Vendas</p></div></div>
      <div class="art"><b>04</b><div><h4>Checklist completo antes de investir em anúncios</h4><p style="font-size:12.5px;color:${v.mut}">Marketing Digital</p></div></div>
    </aside>
  </div>
</main>
<footer class="foot"><strong>{{nome}}</strong> · {{cidade}} · Site criado por Metazito</footer>
</body></html>`;
}

function agenciaHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; accTxt: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Agência Digital &amp; IA</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:radial-gradient(820px 360px at 50% -10%,${v.acc}30,transparent 65%),${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center}
.hero{text-align:center;padding:34px 0 28px}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(36px,5.4vw,62px);line-height:1.03;margin-top:12px}
.funnel{margin-top:28px;border-radius:20px;background:${v.surf};border:1px solid ${v.borda};padding:22px;display:grid;grid-template-columns:repeat(3,1fr) 1.1fr;gap:14px;align-items:center}
.f-kpi{padding:16px;border-radius:14px;background:${v.bg};border:1px solid ${v.borda};text-align:left}
.f-kpi strong{display:block;font-size:28px;color:${v.acc}}
.f-img{height:150px;border-radius:14px;overflow:hidden}.f-img img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:inline-block;margin-top:20px;padding:13px 26px;border-radius:12px;background:${v.acc};color:${v.accTxt};font-weight:900;font-size:14px}
.foot{margin-top:40px;padding:22px 0;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:860px){.funnel{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong style="font-size:19px">🚀 {{nome}}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 18px;border-radius:99px;background:${v.acc};color:${v.accTxt};font-weight:800;font-size:13px">Falar no WhatsApp</a></header>
  <section class="hero">
    <span style="font-size:12px;font-weight:800;color:${v.acc};letter-spacing:.14em;text-transform:uppercase">PERFORMANCE · SITES · INTELIGÊNCIA ARTIFICIAL</span>
    <h1 class="h1">${v.titulo}</h1>
    <p style="max-width:56ch;margin:12px auto 0;color:${v.mut}">Ajudamos empresas em {{cidade}} a dominar o Google Maps, lançar sites de alta conversão e automatizar vendas com IA.</p>
    <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Quero um Diagnóstico Gratuito →</a>
    <div class="funnel">
      <div class="f-kpi"><strong>48h</strong><span style="font-size:12px;color:${v.mut}">Site no ar</span></div>
      <div class="f-kpi"><strong>4,8×</strong><span style="font-size:12px;color:${v.mut}">ROI médio</span></div>
      <div class="f-kpi"><strong>Top 3</strong><span style="font-size:12px;color:${v.mut}">Google Maps</span></div>
      <div class="f-img"><img src="{{foto}}" alt="{{nome}}"/></div>
    </div>
  </section>
  <footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</div></body></html>`;
}

function cursoHtml(v: { bg: string; surf: string; txt: string; mut: string; acc: string; borda: string; titulo: string }): string {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Educação &amp; Cursos</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:${v.bg};color:${v.txt};line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.nav{padding:18px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${v.borda}}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:34px;padding:40px 0;align-items:center}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.6vw,50px);line-height:1.06;margin-top:10px}
.mod-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:26px}
.mod{padding:20px;border-radius:16px;background:${v.surf};border:1px solid ${v.borda}}
.mod b{display:inline-block;padding:3px 9px;border-radius:99px;background:${v.acc}20;color:${v.acc};font-size:11px;margin-bottom:8px}
.btn{display:inline-block;margin-top:20px;padding:13px 24px;border-radius:10px;background:${v.acc};color:#fff;font-weight:800;font-size:14px}
.foot{margin-top:40px;padding:22px 0;border-top:1px solid ${v.borda};text-align:center;font-size:12.5px;color:${v.mut}}
@media(max-width:860px){.hero,.mod-grid{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong style="font-size:20px">🎓 {{nome}}</strong><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:9px 18px;border-radius:99px;background:${v.acc};color:#fff;font-weight:800;font-size:13px">Matrículas Abertas</a></header>
  <section class="hero">
    <div>
      <small style="color:${v.acc};font-weight:800;letter-spacing:.12em;text-transform:uppercase">CERTIFICADO RECONHECIDO · TURMAS REDUZIDAS</small>
      <h1 class="h1">${v.titulo}</h1>
      <p style="margin-top:12px;color:${v.mut}">Aulas 100% práticas (presenciais ou ao vivo online), material incluso e aula experimental gratuita em {{cidade}}.</p>
      <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Aula Grátis →</a>
    </div>
    <div style="border-radius:18px;overflow:hidden;border:1px solid ${v.borda};height:310px"><img src="{{foto}}" alt="{{nome}}" style="width:100%;height:100%;object-fit:cover;display:block"/></div>
  </section>
  <h2 style="font-family:'Space Grotesk',sans-serif;font-size:24px">Grade de Módulos</h2>
  <section class="mod-grid">
    <div class="mod"><b>MÓDULO 01</b><h3>Fundamentos na Prática</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Base sólida com exercícios reais desde o dia 1.</p></div>
    <div class="mod"><b>MÓDULO 02</b><h3>Projetos Aplicados</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Portfólio prático acompanhado pelo professor.</p></div>
    <div class="mod"><b>MÓDULO 03</b><h3>Aceleração &amp; Mercado</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Preparação completa para resultados rápidos.</p></div>
    <div class="mod"><b>MÓDULO 04</b><h3>Certificação &amp; Mentoria</h3><p style="font-size:13px;color:${v.mut};margin-top:4px">Certificado oficial e comunidade de alunos.</p></div>
  </section>
  <footer class="foot"><strong>{{nome}}</strong> · {{endereco}} · {{cidade}} · Site criado por Metazito</footer>
</div></body></html>`;
}

export const MODELOS_CORPORATIVO_CRIATIVO: ModeloModernoDef[] = [
  // CIBERSEGURANÇA (3)
  { slug: "mzt-cyber-1", nome: "Cibersegurança · Monitor SOC Cyan", categoria: "Cibersegurança", exemplo: { nome: "Aegis Cyber Defense", cidade: "São Paulo, SP", endereco: "Av. Faria Lima, 3400", nota: "5,0", avaliacoes: "94", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: cyberHtml({ bg: "#060b14", surf: "#0f172a", txt: "#f8fafc", mut: "#94a3b8", acc: "#22d3ee", borda: "rgba(34,211,238,.22)", titulo: "Proteção ativa contra invasões e ransomware." }) },
  { slug: "mzt-cyber-2", nome: "Cibersegurança · Terminal Emerald LGPD", categoria: "Cibersegurança", exemplo: { nome: "VaultSec Engenharia", cidade: "Florianópolis, SC", endereco: "SC-401 Tech", nota: "5,0", avaliacoes: "72", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: cyberHtml({ bg: "#050b08", surf: "#0d1a14", txt: "#ecfdf5", mut: "#94a3b8", acc: "#10b981", borda: "rgba(16,185,129,.25)", titulo: "Pentest contínuo e governança LGPD." }) },
  { slug: "mzt-cyber-3", nome: "Cibersegurança · Enterprise Claro Swiss", categoria: "Cibersegurança", exemplo: { nome: "Sentinel Cyber Brasil", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "4,9", avaliacoes: "108", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: cyberHtml({ bg: "#f4f6f9", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#0284c7", borda: "rgba(15,23,42,.12)", titulo: "Segurança corporativa sem parar sua operação." }) },

  // CORRETOR IMOBILIÁRIO (3)
  { slug: "mzt-imob-1", nome: "Imobiliária · Portal Busca Dark Gold", categoria: "Corretor Imobiliário", exemplo: { nome: "Horizonte Imóveis", cidade: "Itajaí, SC", endereco: "Av. Beira Rio, 1100", nota: "4,9", avaliacoes: "142", foto: "/modelos-fotos/imobiliaria.jpg" }, html: imobHtml({ bg: "#0c1015", surf: "#141b24", txt: "#f8fafc", mut: "#94a3b8", acc: "#c8a46b", accTxt: "#0c1015", borda: "rgba(255,255,255,.12)", titulo: "Imóveis de alto padrão com curadoria." }) },
  { slug: "mzt-imob-2", nome: "Imobiliária · Portal Moderno Azul", categoria: "Corretor Imobiliário", exemplo: { nome: "Nova Morada Imóveis", cidade: "Criciúma, SC", endereco: "Centro · Criciúma", nota: "4,9", avaliacoes: "210", foto: "/modelos-fotos/imobiliaria.jpg" }, html: imobHtml({ bg: "#f8fafc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#2563eb", accTxt: "#ffffff", borda: "rgba(15,23,42,.11)", titulo: "Encontre seu próximo imóvel hoje." }) },
  { slug: "mzt-imob-3", nome: "Imobiliária · Curadoria Creme Luxo", categoria: "Corretor Imobiliário", exemplo: { nome: "Atelier Imobiliário", cidade: "Balneário Camboriú, SC", endereco: "Av. Atlântica, 2800", nota: "5,0", avaliacoes: "165", foto: "/modelos-fotos/imobiliaria.jpg" }, html: imobHtml({ bg: "#f6f2ea", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#0f766e", accTxt: "#ffffff", borda: "rgba(28,25,23,.12)", titulo: "Oportunidades exclusivas frente mar." }) },

  // ESCRITÓRIO E ADVOCACIA (3)
  { slug: "mzt-adv-1", nome: "Advocacia · Clássico Creme & Ouro", categoria: "Escritório e Advocacia", exemplo: { nome: "Monteiro & Associados", cidade: "Belo Horizonte, MG", endereco: "Av. Afonso Pena, 2100", nota: "5,0", avaliacoes: "87", foto: "/modelos-fotos/negocios.jpg" }, html: advocaciaHtml({ bg: "#faf8f4", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#9a6b2f", borda: "rgba(28,25,23,.14)", titulo: "Segurança jurídica e rigor técnico." }) },
  { slug: "mzt-adv-2", nome: "Advocacia · Corporativo Dark Elegante", categoria: "Escritório e Advocacia", exemplo: { nome: "Vanguard Direito Empresarial", cidade: "São Paulo, SP", endereco: "Av. Paulista, 1900", nota: "5,0", avaliacoes: "124", foto: "/modelos-fotos/negocios.jpg" }, html: advocaciaHtml({ bg: "#0d0f14", surf: "#151922", txt: "#f8fafc", mut: "#94a3b8", acc: "#d4a056", borda: "rgba(212,160,86,.24)", titulo: "Blindagem jurídica para empresas." }) },
  { slug: "mzt-adv-3", nome: "Advocacia · Minimalista Azul Marinho", categoria: "Escritório e Advocacia", exemplo: { nome: "Silva & Costa Advogados", cidade: "Curitiba, PR", endereco: "Centro Cívico · Curitiba", nota: "4,9", avaliacoes: "145", foto: "/modelos-fotos/negocios.jpg" }, html: advocaciaHtml({ bg: "#f8fafc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#1e3a8a", borda: "rgba(15,23,42,.12)", titulo: "Defesa estratégica e atendimento humano." }) },

  // CONTABILIDADE & FINANÇAS (3)
  { slug: "mzt-contab-1", nome: "Contabilidade · Planos CNPJ Verde", categoria: "Contabilidade & Finanças", exemplo: { nome: "Exata Contabilidade", cidade: "Criciúma, SC", endereco: "Rua Cel. Pedro Benedet, 190", nota: "4,9", avaliacoes: "154", foto: "/modelos-fotos/negocios.jpg" }, html: contabHtml({ bg: "#f4faf8", surf: "#ffffff", txt: "#0f2422", mut: "#47615e", acc: "#0f766e", borda: "rgba(15,36,34,.11)", titulo: "Pague menos imposto dentro da lei." }) },
  { slug: "mzt-contab-2", nome: "Contabilidade · BPO Executivo Azul", categoria: "Contabilidade & Finanças", exemplo: { nome: "Ápice Gestão Contábil", cidade: "Joinville, SC", endereco: "Centro · Joinville", nota: "5,0", avaliacoes: "112", foto: "/modelos-fotos/negocios.jpg" }, html: contabHtml({ bg: "#f8fafc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#2563eb", borda: "rgba(15,23,42,.11)", titulo: "Contabilidade digital e BPO financeiro." }) },
  { slug: "mzt-contab-3", nome: "Contabilidade · Consultoria Dark Pro", categoria: "Contabilidade & Finanças", exemplo: { nome: "Vertex Tributária", cidade: "Florianópolis, SC", endereco: "Av. Rio Branco, 800", nota: "4,9", avaliacoes: "98", foto: "/modelos-fotos/negocios.jpg" }, html: contabHtml({ bg: "#090d14", surf: "#111827", txt: "#f8fafc", mut: "#94a3b8", acc: "#10b981", borda: "rgba(255,255,255,.12)", titulo: "Inteligência fiscal para empresas." }) },

  // HOTELARIA & POUSADAS (3)
  { slug: "mzt-hotel-1", nome: "Hotelaria · Reservas Serra & Charme", categoria: "Hotelaria & Pousadas", exemplo: { nome: "Pousada Mirante do Vale", cidade: "Urubici, SC", endereco: "Estrada Geral da Serra", nota: "4,9", avaliacoes: "340", foto: "/modelos-fotos/hotelaria.jpg" }, html: hotelHtml({ bg: "#f7f3ec", surf: "#ffffff", txt: "#1f1d1a", mut: "#665f56", acc: "#0f766e", borda: "rgba(31,29,26,.12)", titulo: "Seu refúgio na natureza com tarifa direta." }) },
  { slug: "mzt-hotel-2", nome: "Hotelaria · Resort Luxo Dark Gold", categoria: "Hotelaria & Pousadas", exemplo: { nome: "Grand Horizon Resort", cidade: "Florianópolis, SC", endereco: "Jurerê Internacional", nota: "5,0", avaliacoes: "480", foto: "/modelos-fotos/hotelaria.jpg" }, html: hotelHtml({ bg: "#0b0d11", surf: "#151922", txt: "#f8fafc", mut: "#94a3b8", acc: "#c8a46b", borda: "rgba(200,164,107,.24)", titulo: "Experiência cinco estrelas à beira-mar." }) },
  { slug: "mzt-hotel-3", nome: "Hotelaria · Hotel Boutique Azul", categoria: "Hotelaria & Pousadas", exemplo: { nome: "Brisa Hotel Boutique", cidade: "Balneário Camboriú, SC", endereco: "Barra Sul", nota: "4,9", avaliacoes: "290", foto: "/modelos-fotos/hotelaria.jpg" }, html: hotelHtml({ bg: "#f4f8fb", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#0284c7", borda: "rgba(15,23,42,.11)", titulo: "Conforto, piscina e localização privilegiada." }) },

  // AGÊNCIA DE SITES & MARKETING (3)
  { slug: "mzt-agencia-1", nome: "Agência · Funil IA Obsidian Metazito", categoria: "Agência de Sites & Marketing", exemplo: { nome: "Metazito Digital", cidade: "Criciúma, SC", endereco: "Centro Empresarial", nota: "5,0", avaliacoes: "136", foto: "/modelos-fotos/negocios.jpg" }, html: agenciaHtml({ bg: "#06070a", surf: "#10121a", txt: "#ffffff", mut: "#94a3b8", acc: "#f97316", accTxt: "#06070a", borda: "rgba(249,115,22,.28)", titulo: "Sites rápidos, Google Maps no topo e IA." }) },
  { slug: "mzt-agencia-2", nome: "Agência · Growth & Ads Roxo Neon", categoria: "Agência de Sites & Marketing", exemplo: { nome: "Spark Growth Lab", cidade: "São Paulo, SP", endereco: "Rua Augusta, 2400", nota: "4,9", avaliacoes: "184", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: agenciaHtml({ bg: "#09070f", surf: "#141122", txt: "#f8fafc", mut: "#a5a3b8", acc: "#a855f7", accTxt: "#ffffff", borda: "rgba(168,85,247,.26)", titulo: "Tráfego pago e páginas que vendem todo dia." }) },
  { slug: "mzt-agencia-3", nome: "Agência · Consultoria Clean Azul", categoria: "Agência de Sites & Marketing", exemplo: { nome: "Pulso Digital", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "5,0", avaliacoes: "96", foto: "/modelos-fotos/negocios.jpg" }, html: agenciaHtml({ bg: "#f8fafc", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#2563eb", accTxt: "#ffffff", borda: "rgba(15,23,42,.11)", titulo: "Transforme visitas em clientes no WhatsApp." }) },

  // PORTFÓLIO & FOTOGRAFIA (3)
  { slug: "mzt-portfolio-1", nome: "Portfólio · Estúdio Lateral Dark", categoria: "Portfólio & Fotografia", exemplo: { nome: "Studio Kroma", cidade: "Porto Alegre, RS", endereco: "Rua Padre Chagas, 320", nota: "5,0", avaliacoes: "64", foto: "/modelos-fotos/portfolio.jpg" }, html: portfolioHtml({ bg: "#08080b", surf: "#121218", txt: "#f8fafc", mut: "#94a3b8", acc: "#a855f7", borda: "rgba(255,255,255,.11)", titulo: "Projetos autorais que elevam marcas." }) },
  { slug: "mzt-portfolio-2", nome: "Portfólio · Galeria Fotografia Clara", categoria: "Portfólio & Fotografia", exemplo: { nome: "Lume Fotografia", cidade: "Joinville, SC", endereco: "Rua Princesa Isabel, 210", nota: "5,0", avaliacoes: "119", foto: "/modelos-fotos/portfolio.jpg" }, html: portfolioHtml({ bg: "#f9f7f4", surf: "#ffffff", txt: "#18181b", mut: "#71717a", acc: "#d97706", borda: "rgba(24,24,27,.11)", titulo: "Histórias reais com estética atemporal." }) },
  { slug: "mzt-portfolio-3", nome: "Portfólio · Arquitetura & Design Swiss", categoria: "Portfólio & Fotografia", exemplo: { nome: "Linha Pura Studio", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "82", foto: "/modelos-fotos/imobiliaria.jpg" }, html: portfolioHtml({ bg: "#f4f4f2", surf: "#ffffff", txt: "#111111", mut: "#525252", acc: "#18181b", borda: "rgba(17,17,17,.14)", titulo: "Espaços e interfaces pensados no detalhe." }) },

  // BLOGS & REVISTAS (3)
  { slug: "mzt-blog-1", nome: "Blogs · Jornal Editorial Clássico", categoria: "Blogs & Revistas", exemplo: { nome: "Caderno Estratégico", cidade: "São Paulo, SP", endereco: "Edição Online", nota: "4,9", avaliacoes: "132", foto: "/modelos-fotos/portfolio.jpg" }, html: blogHtml({ bg: "#ffffff", surf: "#f8fafc", txt: "#0f172a", mut: "#475569", acc: "#e11d48", borda: "rgba(15,23,42,.15)", titulo: "Como negócios locais estão multiplicando vendas com sites e IA." }) },
  { slug: "mzt-blog-2", nome: "Blogs · Newsletter Dark Tech", categoria: "Blogs & Revistas", exemplo: { nome: "Pulso Tech News", cidade: "Florianópolis, SC", endereco: "Hub Digital", nota: "5,0", avaliacoes: "174", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: blogHtml({ bg: "#090d16", surf: "#111827", txt: "#f8fafc", mut: "#9ca3af", acc: "#38bdf8", borda: "rgba(255,255,255,.15)", titulo: "Tendências de IA, automação e web apps para 2026." }) },
  { slug: "mzt-blog-3", nome: "Blogs · Revista Lifestyle Creme", categoria: "Blogs & Revistas", exemplo: { nome: "Revista Aura", cidade: "Curitiba, PR", endereco: "Edição Mensal", nota: "4,9", avaliacoes: "95", foto: "/modelos-fotos/hotelaria.jpg" }, html: blogHtml({ bg: "#faf7f2", surf: "#ffffff", txt: "#1c1917", mut: "#57534e", acc: "#b45309", borda: "rgba(28,25,23,.14)", titulo: "Viagens, arquitetura, gastronomia e bem-estar." }) },

  // EDUCAÇÃO & CURSOS (3)
  { slug: "mzt-edu-1", nome: "Educação · Escola & Módulos Índigo", categoria: "Educação & Cursos", exemplo: { nome: "Instituto Fluir", cidade: "Curitiba, PR", endereco: "Água Verde · Curitiba", nota: "4,9", avaliacoes: "218", foto: "/modelos-fotos/portfolio.jpg" }, html: cursoHtml({ bg: "#f5f7ff", surf: "#ffffff", txt: "#0f172a", mut: "#475569", acc: "#4f46e5", borda: "rgba(79,70,229,.15)", titulo: "Aprenda na prática e acelere sua carreira." }) },
  { slug: "mzt-edu-2", nome: "Educação · Mentoria Executiva Dark", categoria: "Educação & Cursos", exemplo: { nome: "Academia Eleva", cidade: "São Paulo, SP", endereco: "Online & Presencial", nota: "5,0", avaliacoes: "164", foto: "/modelos-fotos/negocios.jpg" }, html: cursoHtml({ bg: "#090b10", surf: "#121622", txt: "#f8fafc", mut: "#94a3b8", acc: "#f97316", borda: "rgba(249,115,22,.24)", titulo: "Formação prática de gestão, vendas e IA." }) },
  { slug: "mzt-edu-3", nome: "Educação · Idiomas & Cursos Verde", categoria: "Educação & Cursos", exemplo: { nome: "Global Way Idiomas", cidade: "Blumenau, SC", endereco: "Centro · Blumenau", nota: "4,9", avaliacoes: "275", foto: "/modelos-fotos/portfolio.jpg" }, html: cursoHtml({ bg: "#f3faf7", surf: "#ffffff", txt: "#0f2422", mut: "#47615e", acc: "#0d9488", borda: "rgba(15,36,34,.11)", titulo: "Fluência real com turmas reduzidas." }) },
];
