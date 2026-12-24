import "server-only";

import type { ModeloModernoDef } from "@/lib/modelos-modernos";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet">`;

// =========================================================================
// 11. CIBERSEGURANÇA — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function cyberHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // SOC Monitor Cyan Split
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Cibersegurança</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#060b14;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}.mono{font-family:'JetBrains Mono',monospace}
.wrap{max-width:1160px;margin:0 auto;padding:20px 24px 40px}
.nav{display:flex;justify-content:space-between;align-items:center;padding-bottom:16px;border-bottom:1px solid rgba(34,211,238,.2)}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;padding:34px 0;align-items:center}
.soc{background:#0f172a;border:1px solid rgba(34,211,238,.3);border-radius:16px;overflow:hidden}
.soc img{width:100%;height:170px;object-fit:cover;display:block}
.logs{padding:14px;font-size:11.5px;color:#94a3b8;display:grid;gap:6px}.logs b{color:#22d3ee}
.sla{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.sla div{background:#0f172a;border:1px solid rgba(34,211,238,.2);border-radius:12px;padding:16px}.sla strong{display:block;font-size:22px;color:#22d3ee}
.btn{display:inline-block;margin-top:18px;padding:12px 24px;border-radius:8px;background:#22d3ee;color:#041016;font-weight:900;font-size:13px}
@media(max-width:860px){.hero,.sla{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong class="mono">🛡 {{nome}}</strong><span class="mono" style="color:#22d3ee;font-size:11.5px">● SOC 24/7 · ZERO BREACHES</span></header>
  <section class="hero">
    <div><small class="mono" style="color:#22d3ee">ZERO TRUST · PENTEST · LGPD</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.6vw,52px);line-height:1.04;margin-top:10px">${v.titulo}</h1><p style="margin-top:10px;color:#94a3b8">Auditoria ofensiva, proteção anti-ransomware e resposta em menos de 8 minutos.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Solicitar Auditoria →</a></div>
    <aside class="soc"><img src="{{foto}}" alt="{{nome}}"/><div class="logs mono"><div>[OK] <b>WAF &amp; Firewall</b> · 100% filtrado</div><div>[OK] <b>Backup AES-256</b> · Imutável ativo</div><div>[OK] <b>Pentest</b> · 0 falhas críticas</div></div></aside>
  </section>
  <section class="sla"><div><small class="mono">SLA</small><strong>&lt; 8 min</strong></div><div><small class="mono">PENTEST</small><strong>Web/Cloud</strong></div><div><small class="mono">NORMA</small><strong>ISO 27001</strong></div><div><small class="mono">DADOS</small><strong>100% LGPD</strong></div></section>
</div></body></html>`;
  }
  if (variante === 2) {
    // VaultSec Emerald — Bento Telemetry Dashboard
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Pentest &amp; LGPD</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#040a07;color:#ecfdf5;line-height:1.5}a{color:inherit;text-decoration:none}.mono{font-family:'JetBrains Mono',monospace}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.2fr .8fr .85fr;gap:14px}
.c{background:#0b1812;border:1px solid rgba(16,185,129,.28);border-radius:18px;padding:24px}
.pic{padding:0;overflow:hidden;min-height:260px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.bars{display:grid;gap:10px;margin-top:14px}
.bar-row small{display:flex;justify-content:space-between;font-size:11px;color:#6ee7b7}
.track{height:8px;border-radius:99px;background:#052e16;overflow:hidden;margin-top:4px}.fill{height:100%;background:#10b981}
.btn{display:block;text-align:center;margin-top:16px;padding:12px;border-radius:10px;background:#10b981;color:#042f2e;font-weight:900;font-size:13px}
@media(max-width:860px){.bento{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="c" style="display:flex;flex-direction:column;justify-content:space-between"><div><span class="mono" style="color:#10b981;font-size:11.5px">// {{nome}} · {{cidade}}</span><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4vw,46px);line-height:1.03;margin-top:10px">${v.titulo}</h1></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Pentest &amp; Diagnóstico →</a></div>
    <div class="c pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="c"><span class="mono" style="color:#10b981;font-size:11px">TELEMETRIA ATIVA</span><h3 style="margin-top:6px">Blindagem Corporativa</h3>
      <div class="bars">
        <div class="bar-row"><small><span>Anti-Ransomware</span><span>100%</span></small><div class="track"><div class="fill" style="width:100%"></div></div></div>
        <div class="bar-row"><small><span>Conformidade LGPD</span><span>99,8%</span></small><div class="track"><div class="fill" style="width:98%"></div></div></div>
        <div class="bar-row"><small><span>Uptime Monitorado</span><span>99,99%</span></small><div class="track"><div class="fill" style="width:99%"></div></div></div>
      </div>
    </div>
  </section>
  <p class="mono" style="margin-top:22px;text-align:center;font-size:11.5px;color:#6ee7b788">{{nome}} · {{endereco}} · Site criado por Metazito</p>
</div></body></html>`;
  }
  // Variante 3: Sentinel Enterprise Swiss — Sidebar Navy + Canvas Branco Corporativo
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Enterprise Security</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f4f6f9;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.side{background:#0f172a;color:#e2e8f0;padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.nav-i{display:grid;gap:8px;margin-top:24px;font-size:13px}.nav-i span{padding:8px 12px;border-radius:8px;background:rgba(255,255,255,.06)}.nav-i span:first-child{background:#0284c7;color:#fff;font-weight:700}
.main{padding:32px 38px}
.top{display:grid;grid-template-columns:1.15fr .85fr;gap:24px;align-items:center}
.pic{height:210px;border-radius:14px;overflow:hidden;border:1px solid rgba(15,23,42,.12)}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.tbl{margin-top:24px;background:#fff;border:1px solid rgba(15,23,42,.12);border-radius:14px;overflow:hidden}
.tr{display:grid;grid-template-columns:1fr 1fr auto;padding:15px 20px;border-bottom:1px solid rgba(15,23,42,.08);font-size:13.5px;align-items:center}
@media(max-width:860px){.shell,.top,.tr{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><strong style="font-family:'Space Grotesk',sans-serif;font-size:20px;color:#fff">🛡 {{nome}}</strong><div class="nav-i"><span>Visão Enterprise</span><span>SOC 24/7</span><span>Governança LGPD</span><span>Pentest &amp; Cloud</span></div></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:8px;background:#0284c7;color:#fff;text-align:center;font-weight:800;font-size:13px">Falar com Engenheiro →</a>
  </aside>
  <main class="main">
    <section class="top"><div><small style="color:#0284c7;font-weight:800;letter-spacing:.14em">ISO 27001 · {{cidade}}</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4vw,46px);line-height:1.05;margin-top:8px">${v.titulo}</h1></div><div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div></section>
    <section class="tbl">
      <div class="tr"><strong>Monitoramento SOC 24/7</strong><span>Detecção ativa de ameaças</span><span style="color:#0284c7;font-weight:800">SLA &lt; 8 min</span></div>
      <div class="tr"><strong>Auditoria &amp; Adequação LGPD</strong><span>Relatório técnico e jurídico</span><span style="color:#0284c7;font-weight:800">Certificado</span></div>
      <div class="tr" style="border:none"><strong>Backup Imutável Cloud</strong><span>Recuperação anti-ransomware</span><span style="color:#0284c7;font-weight:800">AES-256</span></div>
    </section>
    <p style="margin-top:20px;font-size:12px;color:#64748b">{{nome}} · {{endereco}} · Site criado por Metazito</p>
  </main>
</div></body></html>`;
}

// =========================================================================
// 12. CORRETOR IMOBILIÁRIO — 3 ARQUITETURAS DISTINTAS (SEM REPETIR FOTO)
// =========================================================================
function imobHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Horizonte Dark Gold — Full-Bleed Penthouse + Barra de Busca + Cards Limpos Tipográficos
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Imóveis Alto Padrão</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0c1015;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:62vh;padding:26px 34px 48px;background:linear-gradient(180deg,rgba(12,16,21,.44),rgba(12,16,21,.92)),url('{{foto}}') center/cover;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1140px;margin:0 auto;width:100%}
.fbar{margin-top:24px;background:#141b24;border:1px solid rgba(200,164,107,.35);border-radius:14px;padding:12px;display:grid;grid-template-columns:repeat(3,1fr) auto;gap:10px}
.fbar div{padding:10px 14px;border-radius:10px;background:#0c1015;font-size:13px}
.fbar a{padding:11px 22px;border-radius:10px;background:#c8a46b;color:#0c1015;font-weight:900;font-size:13px}
.props{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:34px 24px}
.p{background:#141b24;border:1px solid rgba(200,164,107,.24);border-radius:16px;padding:22px}
.p strong{display:block;font-size:24px;color:#c8a46b;margin:8px 0}
.sp{display:flex;gap:12px;font-size:12px;color:#94a3b8;margin-top:10px}
@media(max-width:860px){.fbar,.props{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <header class="wrap" style="display:flex;justify-content:space-between"><strong style="font-family:'Playfair Display',serif;font-size:24px;color:#c8a46b">{{nome}}</strong><span style="font-size:12.5px">CRECI Ativo · ★ {{nota}}</span></header>
  <div class="wrap"><h1 style="font-family:'Playfair Display',serif;font-size:clamp(34px,5.2vw,58px);line-height:1.05;max-width:18ch">${v.titulo}</h1>
    <div class="fbar"><div>🏠 Comprar · Alto Padrão</div><div>📍 {{cidade}}</div><div>🛏 3 a 4 Suítes</div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Buscar Imóvel →</a></div>
  </div>
</section>
<main class="wrap props">
  <article class="p"><small style="color:#c8a46b;font-weight:800">LANÇAMENTO</small><h3>Vista Panorâmica</h3><strong>R$ 890.000</strong><div class="sp"><span>🛏 3 Suítes</span><span>🚗 2 Vagas</span><span>📐 134 m²</span></div></article>
  <article class="p"><small style="color:#c8a46b;font-weight:800">CONDOMÍNIO</small><h3>Casa Contemporânea</h3><strong>R$ 1.450.000</strong><div class="sp"><span>🛏 4 Quartos</span><span>🚗 3 Vagas</span><span>📐 240 m²</span></div></article>
  <article class="p"><small style="color:#c8a46b;font-weight:800">INVESTIMENTO</small><h3>Studio Rentável Centro</h3><strong>R$ 420.000</strong><div class="sp"><span>🛏 1 Suíte</span><span>🚗 1 Vaga</span><span>📐 48 m²</span></div></article>
</main>
<p style="padding-bottom:24px;text-align:center;font-size:12px;color:#64748b">{{nome}} · {{endereco}} · Site criado por Metazito</p>
</body></html>`;
  }
  if (variante === 2) {
    // Nova Morada Azul — Bento Portal Moderno + Simulador de Parcelas
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Portal Imobiliário</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f1f5f9;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.15fr 1fr .85fr;gap:14px}
.c{background:#fff;border-radius:20px;padding:24px;border:1px solid rgba(15,23,42,.1)}
.pic{padding:0;overflow:hidden;min-height:290px;position:relative}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.tag{position:absolute;bottom:14px;left:14px;padding:8px 14px;border-radius:10px;background:#2563eb;color:#fff;font-weight:900;font-size:13px}
.btn{display:block;text-align:center;margin-top:16px;padding:12px;border-radius:10px;background:#2563eb;color:#fff;font-weight:800;font-size:13px}
.bar{margin-top:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.m{background:#fff;border-radius:16px;padding:18px;border:1px solid rgba(15,23,42,.1)}
@media(max-width:860px){.bento,.bar{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="c" style="display:flex;flex-direction:column;justify-content:space-between"><div><span style="color:#2563eb;font-weight:800;font-size:11.5px">PORTAL IMOBILIÁRIO · {{cidade}}</span><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4vw,44px);line-height:1.05;margin-top:8px">${v.titulo}</h1><p style="margin-top:10px;color:#475569;font-size:14px">Compra, locação e financiamentos aprovados com acompanhamento completo.</p></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Falar com Corretor →</a></div>
    <div class="c pic"><img src="{{foto}}" alt="{{nome}}"/><span class="tag">R$ 890.000 · 134 m² · 3 Suítes</span></div>
    <div class="c" style="background:#0f172a;color:#fff;display:flex;flex-direction:column;justify-content:space-between"><div><small style="color:#60a5fa;font-weight:800">SIMULAÇÃO RÁPIDA</small><h3 style="margin-top:6px;font-size:20px">Entrada Facilitada</h3><p style="font-size:12.5px;color:#94a3b8;margin-top:8px">Use FGTS, compare taxas de todos os bancos e agende visita hoje.</p></div><a class="btn" style="background:#60a5fa;color:#0f172a" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Simular Parcelas →</a></div>
  </section>
  <section class="bar">
    <div class="m"><strong>Apartamentos</strong><p style="font-size:12.5px;color:#475569">2 e 3 dormitórios prontos para morar</p></div>
    <div class="m"><strong>Casas em Condomínio</strong><p style="font-size:12.5px;color:#475569">Segurança 24h e lazer completo</p></div>
    <div class="m"><strong>★ {{nota}} no Google</strong><p style="font-size:12.5px;color:#475569">{{avaliacoes}} famílias atendidas</p></div>
  </section>
</div></body></html>`;
  }
  // Variante 3: Atelier Creme Luxo — Sidebar de Bairros + Lista Editorial
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Curadoria Imobiliária</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f6f2ea;color:#1c1917;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.side{background:#0f3d38;color:#ecfdf5;padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.main{padding:32px 38px}
.hero-i{height:230px;border-radius:16px;overflow:hidden;margin:18px 0}.hero-i img{width:100%;height:100%;object-fit:cover;display:block}
.rows{border-top:1px solid rgba(28,25,23,.18)}
.r{display:flex;justify-content:space-between;padding:15px 0;border-bottom:1px solid rgba(28,25,23,.14);align-items:center}
.r strong{color:#0f766e;font-size:20px}
@media(max-width:860px){.shell{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><strong style="font-family:'Playfair Display',serif;font-size:23px">{{nome}}</strong><p style="font-size:12px;color:#99f6e4;margin-top:8px">CRECI · {{cidade}}</p><div style="margin-top:24px;font-size:13px;display:grid;gap:8px;opacity:.9"><div>✦ Frente Mar</div><div>✦ Coberturas Duplex</div><div>✦ Terrenos em Condomínio</div></div></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:8px;background:#99f6e4;color:#0f3d38;text-align:center;font-weight:900;font-size:13px">Agendar Visita Privada →</a>
  </aside>
  <main class="main">
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(30px,4.2vw,48px);line-height:1.05">${v.titulo}</h1>
    <div class="hero-i"><img src="{{foto}}" alt="{{nome}}"/></div>
    <section class="rows">
      <div class="r"><div><h3>01 · Cobertura Vista Mar</h3><p style="font-size:12.5px;color:#57534e">4 Suítes · 320 m² · 4 Vagas</p></div><strong>R$ 2.850.000</strong></div>
      <div class="r"><div><h3>02 · Apartamento Alto Padrão</h3><p style="font-size:12.5px;color:#57534e">3 Suítes · 158 m² · 2 Vagas</p></div><strong>R$ 1.290.000</strong></div>
    </section>
  </main>
</div></body></html>`;
}

// =========================================================================
// 13. ESCRITÓRIO E ADVOCACIA — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function advocaciaHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Clássico Creme & Ouro — Editorial com Numerais Romanos I, II, III
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Advocacia</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#faf8f4;color:#1c1917;line-height:1.6}a{color:inherit;text-decoration:none}
.wrap{max-width:1100px;margin:0 auto;padding:0 24px 40px}
.nav{padding:20px 0;display:flex;justify-content:space-between;border-bottom:2px solid rgba(28,25,23,.15)}
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:34px;padding:38px 0;align-items:center}
.pic{height:310px;padding:10px;background:#fff;border:1px solid rgba(28,25,23,.14)}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.area{display:grid;grid-template-columns:64px 1fr auto;padding:18px 0;border-bottom:1px solid rgba(28,25,23,.14);align-items:center}
.area b{font-family:'Playfair Display',serif;font-size:24px;color:#9a6b2f}
.btn{display:inline-block;margin-top:20px;padding:13px 26px;background:#9a6b2f;color:#fff;font-size:12.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
@media(max-width:840px){.hero,.area{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <header class="nav"><strong style="font-family:'Playfair Display',serif;font-size:23px">⚖ {{nome}}</strong><span style="font-size:12px;color:#57534e">OAB Ativa · Atendimento Sigiloso</span></header>
  <section class="hero">
    <div><small style="color:#9a6b2f;font-weight:800;letter-spacing:.16em">ASSESSORIA JURÍDICA · {{cidade}}</small><h1 style="font-family:'Playfair Display',serif;font-size:clamp(34px,4.8vw,52px);line-height:1.06;margin-top:10px">${v.titulo}</h1><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Consulta →</a></div>
    <div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <div class="area"><b>I.</b><div><h3 style="font-family:'Playfair Display',serif;font-size:20px">Direito Empresarial &amp; Contratos</h3><p style="font-size:13px;color:#57534e">Blindagem societária e revisão estratégica.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:#9a6b2f;font-weight:700">Consultar →</a></div>
  <div class="area"><b>II.</b><div><h3 style="font-family:'Playfair Display',serif;font-size:20px">Civil, Família &amp; Sucessões</h3><p style="font-size:13px;color:#57534e">Inventários, partilhas e planejamento patrimonial.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:#9a6b2f;font-weight:700">Consultar →</a></div>
  <div class="area"><b>III.</b><div><h3 style="font-family:'Playfair Display',serif;font-size:20px">Trabalhista &amp; Previdenciário</h3><p style="font-size:13px;color:#57534e">Defesa técnica com transparência total.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="color:#9a6b2f;font-weight:700">Consultar →</a></div>
</div></body></html>`;
  }
  if (variante === 2) {
    // Corporativo Dark Full-Bleed
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Direito Empresarial</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0b0d12;color:#f8fafc;line-height:1.55}a{color:inherit;text-decoration:none}
.hero{min-height:60vh;padding:28px 36px 44px;background:linear-gradient(180deg,rgba(11,13,18,.58),rgba(11,13,18,.94)),url('{{foto}}') center/cover;text-align:center;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1080px;margin:0 auto;padding:32px 24px}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.c{background:#141821;border-top:2px solid #d4a056;padding:24px}
.btn{display:inline-block;margin-top:20px;padding:13px 28px;background:#d4a056;color:#0b0d12;font-weight:900;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
@media(max-width:840px){.cols{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div style="display:flex;justify-content:space-between;max-width:1080px;width:100%;margin:0 auto"><strong style="font-family:'Playfair Display',serif;font-size:23px;color:#d4a056">{{nome}}</strong><span style="font-size:12px">OAB · {{cidade}}</span></div>
  <div style="max-width:720px;margin:auto"><h1 style="font-family:'Playfair Display',serif;font-size:clamp(36px,5.4vw,58px);line-height:1.05">${v.titulo}</h1><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Consulta Sigilosa →</a></div>
</section>
<main class="wrap cols">
  <div class="c"><h3 style="font-family:'Playfair Display',serif;color:#d4a056">Societário &amp; M&amp;A</h3><p style="font-size:13px;color:#94a3b8;margin-top:8px">Contratos complexos, governança e proteção patrimonial.</p></div>
  <div class="c"><h3 style="font-family:'Playfair Display',serif;color:#d4a056">Tributário Estratégico</h3><p style="font-size:13px;color:#94a3b8;margin-top:8px">Recuperação de créditos e defesa fiscal.</p></div>
  <div class="c"><h3 style="font-family:'Playfair Display',serif;color:#d4a056">Contencioso Cível</h3><p style="font-size:13px;color:#94a3b8;margin-top:8px">Atuação firme nos tribunais estaduais e superiores.</p></div>
</main></body></html>`;
  }
  // Variante 3: Navy Minimalista Sidebar
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Advogados</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f8fafc;color:#0f172a;line-height:1.55}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:260px 1fr;min-height:100vh}
.side{background:#1e3a8a;color:#eff6ff;padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.main{padding:34px 40px}
.bento{display:grid;grid-template-columns:1.1fr .9fr;gap:22px;margin-top:20px}
.card{background:#fff;border:1px solid rgba(15,23,42,.1);border-radius:14px;padding:22px}
.pic{padding:0;overflow:hidden;min-height:240px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
@media(max-width:860px){.shell,.bento{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><strong style="font-family:'Playfair Display',serif;font-size:22px">⚖ {{nome}}</strong><p style="font-size:12px;opacity:.85;margin-top:8px">OAB Ativa · ★ {{nota}}</p><p style="font-size:13px;opacity:.85;margin-top:18px">{{endereco}}<br/>{{cidade}}</p></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:8px;background:#fff;color:#1e3a8a;text-align:center;font-weight:900;font-size:13px">Falar com Advogado →</a>
  </aside>
  <main class="main">
    <h1 style="font-family:'Playfair Display',serif;font-size:clamp(30px,4.2vw,46px);line-height:1.06">${v.titulo}</h1>
    <section class="bento">
      <div class="card"><h3 style="color:#1e3a8a">Atendimento Direto &amp; Claro</h3><p style="font-size:13.5px;color:#475569;margin-top:8px">Explicamos seus direitos sem juridiquês, com estratégia personalizada e acompanhamento transparente em cada etapa.</p><p style="font-size:12.5px;color:#1e3a8a;font-weight:700;margin-top:14px">✔ Consulta Presencial ou Online</p></div>
      <div class="card pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    </section>
  </main>
</div></body></html>`;
}

// =========================================================================
// 14. CONTABILIDADE — 3 ARQUITETURAS DISTINTAS
// =========================================================================
function contabHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Planos CNPJ Verde Split
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Contabilidade</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f4faf8;color:#0f2422;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:24px}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center}
.calc{background:#fff;border:1px solid rgba(15,36,34,.12);border-radius:18px;padding:22px}
.calc img{width:100%;height:150px;object-fit:cover;border-radius:12px;margin-bottom:12px}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}
.pl{background:#fff;border:1px solid rgba(15,36,34,.12);border-radius:16px;padding:22px}.pl strong{display:block;font-size:26px;color:#0f766e;margin:6px 0}
.btn{display:block;text-align:center;margin-top:12px;padding:11px;border-radius:10px;background:#0f766e;color:#fff;font-weight:800;font-size:13px}
@media(max-width:860px){.hero,.plans{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="hero">
    <div><small style="color:#0f766e;font-weight:800">📊 {{nome}} · CRC ATIVO</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.6vw,48px);line-height:1.05;margin-top:10px">${v.titulo}</h1><p style="margin-top:10px;color:#47615e">Abertura de CNPJ grátis, migração sem burocracia e contador no WhatsApp.</p></div>
    <aside class="calc"><img src="{{foto}}" alt="{{nome}}"/><strong>Diagnóstico Tributário Gratuito</strong><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Falar com Contador →</a></aside>
  </section>
  <section class="plans">
    <div class="pl"><small style="color:#0f766e;font-weight:800">MEI / SERVIÇOS</small><h3>Essencial</h3><strong>R$ 199/mês</strong></div>
    <div class="pl" style="border:2px solid #0f766e"><small style="color:#0f766e;font-weight:800">SIMPLES NACIONAL</small><h3>Empresa ME</h3><strong>R$ 349/mês</strong></div>
    <div class="pl"><small style="color:#0f766e;font-weight:800">PRESUMIDO / REAL</small><h3>Consultivo + BPO</h3><strong>Sob consulta</strong></div>
  </section>
</div></body></html>`;
  }
  if (variante === 2) {
    // BPO Executivo Azul — Bento SaaS Dashboard
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Contabilidade Digital</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#eef4ff;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.25fr .85fr .8fr;gap:14px}
.c{background:#fff;border-radius:20px;padding:24px;border:1px solid rgba(37,99,235,.15)}
.blue{background:#2563eb;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.pic{padding:0;overflow:hidden;min-height:270px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.kpis{display:grid;gap:12px}
.k strong{display:block;font-size:28px;color:#2563eb}
@media(max-width:860px){.bento{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="c blue"><div><small style="opacity:.85;font-weight:800">CONTABILIDADE DIGITAL · {{cidade}}</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(28px,4vw,44px);line-height:1.05;margin-top:10px">${v.titulo}</h1></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:10px;background:#fff;color:#2563eb;text-align:center;font-weight:900;font-size:13px;margin-top:18px">Trocar de Contador Grátis →</a></div>
    <div class="c pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="kpis">
      <div class="c k"><strong>−28%</strong><span style="font-size:12.5px;color:#475569">Economia tributária média</span></div>
      <div class="c k"><strong>100%</strong><span style="font-size:12.5px;color:#475569">DRE mensal &amp; BPO financeiro</span></div>
      <div class="c k"><strong>★ {{nota}}</strong><span style="font-size:12.5px;color:#475569">{{nome}} · CRC Ativo</span></div>
    </div>
  </section>
</div></body></html>`;
  }
  // Variante 3: Consultoria Tributária Dark Full-Bleed
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Inteligência Fiscal</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#090d14;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:60vh;padding:28px 36px 44px;background:linear-gradient(120deg,rgba(9,13,20,.94) 50%,rgba(9,13,20,.5) 100%),url('{{foto}}') center/cover;display:flex;flex-direction:column;justify-content:space-between;border-bottom:2px solid #10b981}
.wrap{max-width:1120px;margin:0 auto;width:100%}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:30px 24px}
.g{background:#111827;border:1px solid rgba(16,185,129,.24);border-radius:14px;padding:22px}
@media(max-width:860px){.grid3{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div class="wrap" style="display:flex;justify-content:space-between"><strong style="color:#10b981">📊 {{nome}}</strong><span style="font-size:12px">Lucro Presumido &amp; Real</span></div>
  <div class="wrap" style="margin:auto 0;max-width:660px"><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,5vw,54px);line-height:1.04">${v.titulo}</h1><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:20px;padding:13px 26px;border-radius:10px;background:#10b981;color:#042f2e;font-weight:900;font-size:13.5px">Agendar Reunião Executiva →</a></div>
</section>
<main class="wrap grid3">
  <div class="g"><strong style="color:#10b981">Planejamento Tributário</strong><p style="font-size:13px;color:#94a3b8;margin-top:6px">Revisão fiscal completa para aumentar sua margem.</p></div>
  <div class="g"><strong style="color:#10b981">BPO Financeiro &amp; DRE</strong><p style="font-size:13px;color:#94a3b8;margin-top:6px">Fluxo de caixa e reuniões mensais de diretoria.</p></div>
  <div class="g"><strong style="color:#10b981">Holding &amp; Sucessão</strong><p style="font-size:13px;color:#94a3b8;margin-top:6px">Proteção patrimonial segura em {{cidade}}.</p></div>
</main></body></html>`;
}

// =========================================================================
// 15. HOTELARIA & POUSADAS — 3 ARQUITETURAS DISTINTAS (SEM REPETIR FOTO)
// =========================================================================
function hotelHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Serra & Charme — Full-Bleed + Barra Check-in/Check-out + Tarifas Limpas
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Pousada &amp; Reservas</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f7f3ec;color:#1f1d1a;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:64vh;padding:28px 34px 44px;background:linear-gradient(180deg,rgba(12,14,12,.36),rgba(12,14,12,.86)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1120px;margin:0 auto;width:100%}
.bk{margin-top:22px;background:#fff;color:#1f1d1a;border-radius:14px;padding:12px;display:grid;grid-template-columns:repeat(3,1fr) auto;gap:10px}
.bk div{padding:8px 12px;border-right:1px solid rgba(31,29,26,.1)}.bk small{display:block;font-size:10px;color:#0f766e;font-weight:800;text-transform:uppercase}
.bk a{padding:12px 22px;border-radius:10px;background:#0f766e;color:#fff;font-weight:800;font-size:13px}
.suites{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:34px 24px}
.s{background:#fff;border-radius:16px;padding:22px;border:1px solid rgba(31,29,26,.1)}
.s strong{display:block;font-size:24px;color:#0f766e;margin:6px 0}
@media(max-width:860px){.bk,.suites{grid-template-columns:1fr}.bk div{border:none}}
</style></head><body>
<section class="hero">
  <header class="wrap" style="display:flex;justify-content:space-between"><strong style="font-family:'Playfair Display',serif;font-size:25px">{{nome}}</strong><span style="font-size:13px">★ {{nota}} · Tarifa Direta</span></header>
  <div class="wrap"><h1 style="font-family:'Playfair Display',serif;font-size:clamp(36px,5.2vw,60px);line-height:1.05;max-width:16ch">${v.titulo}</h1>
    <div class="bk"><div><small>Check-in</small><strong>Escolha sua data</strong></div><div><small>Check-out</small><strong>Diárias flexíveis</strong></div><div style="border:none"><small>Hóspedes</small><strong>Café Colonial Incluso</strong></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar Direto →</a></div>
  </div>
</section>
<main class="wrap suites">
  <div class="s"><small style="color:#0f766e;font-weight:800">CASAL · VARANDA</small><h3>Suíte Vista Serra</h3><strong>R$ 390/noite</strong><p style="font-size:12.5px;color:#665f56">Café colonial, lareira e Wi-Fi fibra.</p></div>
  <div class="s" style="border:2px solid #0f766e"><small style="color:#0f766e;font-weight:800">EXCLUSIVO</small><h3>Chalé Master Hidro</h3><strong>R$ 580/noite</strong><p style="font-size:12.5px;color:#665f56">Hidromassagem aquecida e vinho cortesia.</p></div>
  <div class="s"><small style="color:#0f766e;font-weight:800">ATÉ 4 PESSOAS</small><h3>Bangalô Família</h3><strong>R$ 690/noite</strong><p style="font-size:12.5px;color:#665f56">2 ambientes, piscina e garagem coberta.</p></div>
</main></body></html>`;
  }
  if (variante === 2) {
    // Grand Horizon Resort Dark Gold — Editorial Split Luxo
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Resort &amp; Luxo</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#0b0d11;color:#f8fafc;line-height:1.55}a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin:0 auto;padding:28px 24px}
.split{display:grid;grid-template-columns:1fr 1.05fr;gap:34px;align-items:center}
.pic{height:380px;border-radius:16px;overflow:hidden;border:1px solid rgba(200,164,107,.4)}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:inline-block;margin-top:20px;padding:13px 28px;background:#c8a46b;color:#0b0d11;font-weight:900;font-size:13px;letter-spacing:.1em;text-transform:uppercase}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:28px;border-top:1px solid rgba(200,164,107,.25);padding-top:24px}
@media(max-width:860px){.split,.row{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="split">
    <div><small style="color:#c8a46b;font-weight:800;letter-spacing:.2em">RESORT CINCO ESTRELAS · {{cidade}}</small><h1 style="font-family:'Playfair Display',serif;font-size:clamp(34px,5vw,56px);line-height:1.05;margin-top:10px">${v.titulo}</h1><p style="margin-top:12px;color:#94a3b8">Piscina borda infinita, gastronomia internacional e concierge 24h com melhor tarifa direta.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Consultar Datas VIP →</a></div>
    <div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="row">
    <div><strong style="color:#c8a46b">Suíte Ocean Front</strong><p style="font-size:13px;color:#94a3b8">A partir de R$ 790/noite</p></div>
    <div><strong style="color:#c8a46b">Spa &amp; Beach Club</strong><p style="font-size:13px;color:#94a3b8">Acesso exclusivo para hóspedes</p></div>
    <div><strong style="color:#c8a46b">★ {{nota}} no Google</strong><p style="font-size:13px;color:#94a3b8">{{avaliacoes}} hóspedes</p></div>
  </section>
</div></body></html>`;
  }
  // Variante 3: Brisa Hotel Boutique Azul — Bento Costeiro Claro
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Hotel Boutique</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#eef6fb;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.1fr 1fr .85fr;gap:14px}
.c{background:#fff;border-radius:22px;padding:24px;border:1px solid rgba(2,132,199,.14)}
.pic{padding:0;overflow:hidden;min-height:290px}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.pills{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
.pills span{padding:5px 10px;border-radius:99px;background:#e0f2fe;color:#0369a1;font-size:11.5px;font-weight:700}
.btn{display:block;text-align:center;margin-top:16px;padding:12px;border-radius:12px;background:#0284c7;color:#fff;font-weight:800;font-size:13px}
@media(max-width:860px){.bento{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="c" style="display:flex;flex-direction:column;justify-content:space-between"><div><small style="color:#0284c7;font-weight:800">HOTEL BOUTIQUE · {{cidade}}</small><h1 style="font-family:'Playfair Display',serif;font-size:clamp(28px,4vw,44px);line-height:1.06;margin-top:8px">${v.titulo}</h1><div class="pills"><span>☕ Café Incluso</span><span>🏊 Piscina</span><span>📶 Fibra</span><span>🚗 Garagem</span></div></div><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Reservar sem Taxas →</a></div>
    <div class="c pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="c" style="background:#0369a1;color:#fff;display:flex;flex-direction:column;justify-content:space-between"><div><small style="opacity:.85;font-weight:800">MELHOR TARIFA DIRETA</small><strong style="display:block;font-size:34px;margin-top:8px">−15%</strong><p style="font-size:13px;opacity:.9;margin-top:6px">Reservando direto pelo WhatsApp você ganha desconto exclusivo + late check-out.</p></div><div style="font-size:13px;font-weight:700">★ {{nota}} ({{avaliacoes}} avaliações)</div></div>
  </section>
</div></body></html>`;
}

// =========================================================================
// 16. AGÊNCIA, PORTFÓLIO, BLOGS & EDUCAÇÃO — 3 ARQUITETURAS POR PASTA
// =========================================================================
function agenciaHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Metazito Obsidian Glow Centered + Funnel Bento
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Agência &amp; IA</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:radial-gradient(800px 340px at 50% -10%,rgba(249,115,22,.28),transparent 65%),#06070a;color:#fff;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:24px;text-align:center}
.h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(36px,5.4vw,62px);line-height:1.02;margin-top:14px}
.funnel{margin-top:26px;background:#10121a;border:1px solid rgba(249,115,22,.3);border-radius:20px;padding:18px;display:grid;grid-template-columns:repeat(3,1fr) 1.2fr;gap:12px;align-items:center}
.k{padding:16px;border-radius:14px;background:#07090f;text-align:left}.k strong{display:block;font-size:28px;color:#f97316}
.f-img{height:140px;border-radius:12px;overflow:hidden}.f-img img{width:100%;height:100%;object-fit:cover;display:block}
.btn{display:inline-block;margin-top:20px;padding:13px 28px;border-radius:12px;background:#f97316;color:#06070a;font-weight:900;font-size:14px}
@media(max-width:860px){.funnel{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <div style="display:flex;justify-content:space-between;align-items:center"><strong>🚀 {{nome}}</strong><span style="font-size:12px;color:#fb923c">SITES · GOOGLE MAPS · IA</span></div>
  <h1 class="h1">${v.titulo}</h1>
  <p style="max-width:54ch;margin:10px auto 0;color:#94a3b8">Estruturamos presença digital de alta conversão para negócios em {{cidade}}.</p>
  <a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Quero um Diagnóstico Gratuito →</a>
  <div class="funnel"><div class="k"><strong>48h</strong><span style="font-size:12px;color:#94a3b8">Site no ar</span></div><div class="k"><strong>4,8×</strong><span style="font-size:12px;color:#94a3b8">ROI médio</span></div><div class="k"><strong>Top 3</strong><span style="font-size:12px;color:#94a3b8">Google Maps</span></div><div class="f-img"><img src="{{foto}}" alt="{{nome}}"/></div></div>
</div></body></html>`;
  }
  if (variante === 2) {
    // Spark Growth Neon Purple — Split Assimétrico com Card ROI
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Growth Lab</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#09070f;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin:0 auto;padding:28px 24px}
.split{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center}
.card{background:#141122;border:1px solid rgba(168,85,247,.32);border-radius:20px;padding:20px}
.card img{width:100%;height:190px;object-fit:cover;border-radius:14px;display:block;margin-bottom:14px}
.btn{display:inline-block;margin-top:20px;padding:13px 26px;border-radius:99px;background:#a855f7;color:#fff;font-weight:800;font-size:13.5px}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}
.c{background:#141122;border-radius:16px;padding:20px;border:1px solid rgba(255,255,255,.08)}
@media(max-width:860px){.split,.cols{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="split">
    <div><span style="color:#c084fc;font-size:12px;font-weight:800">GROWTH &amp; TRÁFEGO PAGO · {{cidade}}</span><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,4.8vw,54px);line-height:1.03;margin-top:10px">${v.titulo}</h1><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Escalar Minhas Vendas →</a></div>
    <aside class="card"><img src="{{foto}}" alt="{{nome}}"/><div style="display:flex;justify-content:space-between;align-items:center"><div><small style="color:#c084fc;font-weight:800">CONVERSÃO MÉDIA</small><strong style="display:block;font-size:26px">+312% Leads</strong></div><span style="padding:6px 12px;border-radius:99px;background:rgba(168,85,247,.2);color:#e9d5ff;font-size:12px;font-weight:800">★ {{nota}}</span></div></aside>
  </section>
  <section class="cols"><div class="c"><strong style="color:#c084fc">Meta &amp; Google Ads</strong><p style="font-size:12.5px;color:#a5a3b8;margin-top:4px">Campanhas otimizadas para WhatsApp.</p></div><div class="c"><strong style="color:#c084fc">Landing Pages</strong><p style="font-size:12.5px;color:#a5a3b8;margin-top:4px">Design veloz focado em fechamento.</p></div><div class="c"><strong style="color:#c084fc">CRM &amp; Automação</strong><p style="font-size:12.5px;color:#a5a3b8;margin-top:4px">Nenhum lead fica sem resposta.</p></div></section>
</div></body></html>`;
  }
  // Variante 3: Pulso Digital Swiss Azul — Sidebar de Processo 01–03
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Consultoria Digital</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f8fafc;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.side{background:#1e40af;color:#eff6ff;padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.main{padding:32px 38px}
.pic{height:230px;border-radius:16px;overflow:hidden;margin:18px 0}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.s{background:#fff;border:1px solid rgba(15,23,42,.1);border-radius:14px;padding:18px}.s b{color:#2563eb;font-size:20px}
@media(max-width:860px){.shell,.steps{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side">
    <div><strong style="font-family:'Space Grotesk',sans-serif;font-size:21px">{{nome}}</strong><p style="font-size:12px;opacity:.85;margin-top:8px">Consultoria de Vendas · {{cidade}}</p></div>
    <a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:8px;background:#fff;color:#1e40af;text-align:center;font-weight:900;font-size:13px">Agendar Diagnóstico →</a>
  </aside>
  <main class="main">
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4.2vw,46px);line-height:1.05">${v.titulo}</h1>
    <div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <div class="steps"><div class="s"><b>01</b><h4>Diagnóstico</h4><p style="font-size:12.5px;color:#475569">Raio-X do mercado local.</p></div><div class="s"><b>02</b><h4>Execução</h4><p style="font-size:12.5px;color:#475569">Site, Google e anúncios.</p></div><div class="s"><b>03</b><h4>Escala</h4><p style="font-size:12.5px;color:#475569">Relatório mensal claro.</p></div></div>
  </main>
</div></body></html>`;
}

function portfolioHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Studio Kroma Dark — Sidebar Esquerda + 1 Foto Destaque + Lista Numerada (sem repetir foto)
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Portfólio</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#08080b;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.side{background:#121218;border-right:1px solid rgba(255,255,255,.1);padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.main{padding:32px 38px}
.hero-w{height:260px;border-radius:16px;overflow:hidden;margin:18px 0;border:1px solid rgba(168,85,247,.3)}.hero-w img{width:100%;height:100%;object-fit:cover;display:block}
.cases{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.c{background:#121218;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:18px}.c small{color:#a855f7;font-weight:800}
@media(max-width:860px){.shell,.cases{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side"><div><strong style="font-family:'Space Grotesk',sans-serif;font-size:22px">{{nome}}</strong><p style="font-size:12px;color:#a855f7;margin-top:6px;font-weight:800">ESTÚDIO CRIATIVO</p><p style="font-size:13px;color:#94a3b8;margin-top:14px">Direção de arte, branding e web design em {{cidade}}.</p></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:10px;background:#a855f7;color:#fff;text-align:center;font-weight:800;font-size:13px">Iniciar Projeto →</a></aside>
  <main class="main">
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4.2vw,46px);line-height:1.05">${v.titulo}</h1>
    <div class="hero-w"><img src="{{foto}}" alt="{{nome}}"/></div>
    <section class="cases"><div class="c"><small>01 · BRANDING</small><h3>Identidade Visual</h3></div><div class="c"><small>02 · DIGITAL</small><h3>Sites &amp; Apps</h3></div><div class="c"><small>03 · FILME</small><h3>Campanhas</h3></div></section>
  </main>
</div></body></html>`;
  }
  if (variante === 2) {
    // Lume Fotografia — Full-Bleed Editorial Quente
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Fotografia</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#faf7f2;color:#18181b;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:66vh;padding:28px 36px 46px;background:linear-gradient(180deg,rgba(24,24,27,.35),rgba(24,24,27,.84)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between;text-align:center}
.wrap{max-width:1080px;margin:0 auto;padding:34px 24px}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.g{background:#fff;border:1px solid rgba(24,24,27,.1);padding:24px;border-radius:14px}
@media(max-width:840px){.grid3{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div style="display:flex;justify-content:space-between;max-width:1080px;width:100%;margin:0 auto"><strong style="font-family:'Playfair Display',serif;font-size:24px">{{nome}}</strong><span style="font-size:12.5px">★ {{nota}} · {{cidade}}</span></div>
  <div style="max-width:700px;margin:auto"><h1 style="font-family:'Playfair Display',serif;font-size:clamp(36px,5.6vw,64px);line-height:1.02">${v.titulo}</h1><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:22px;padding:13px 28px;background:#d97706;color:#fff;font-weight:800;border-radius:99px;font-size:13px">Reservar Ensaio →</a></div>
</section>
<main class="wrap grid3">
  <div class="g"><strong style="color:#d97706">Retratos &amp; Marca Pessoal</strong><p style="font-size:13px;color:#71717a;margin-top:6px">Direção natural para posicionamento profissional.</p></div>
  <div class="g"><strong style="color:#d97706">Casamentos &amp; Eventos</strong><p style="font-size:13px;color:#71717a;margin-top:6px">Cobertura documental com entrega em galeria online.</p></div>
  <div class="g"><strong style="color:#d97706">Editorial &amp; Produtos</strong><p style="font-size:13px;color:#71717a;margin-top:6px">Estúdio próprio e luz controlada em {{cidade}}.</p></div>
</main></body></html>`;
  }
  // Variante 3: Linha Pura Swiss Brutalist Bento Monocromático
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Arquitetura &amp; Design</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f4f4f1;color:#111;line-height:1.45}a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:24px}
.bento{display:grid;grid-template-columns:1.25fr .75fr;gap:14px}
.box{background:#fff;border:2px solid #111;padding:28px}
.pic{padding:0;min-height:300px;overflow:hidden}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.strip{margin-top:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
@media(max-width:860px){.bento,.strip{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="bento">
    <div class="box" style="display:flex;flex-direction:column;justify-content:space-between"><div><small style="font-weight:900;letter-spacing:.18em">{{nome}} · {{cidade}}</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,5vw,56px);line-height:.96;margin-top:12px">${v.titulo}</h1></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:20px;padding:13px 24px;background:#111;color:#fff;font-weight:800;font-size:13px;align-self:flex-start">Solicitar Proposta →</a></div>
    <div class="box pic"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="strip">
    <div class="box"><strong>01 / Arquitetura</strong><p style="font-size:12.5px;color:#525252;margin-top:6px">Projetos residenciais e comerciais autorais.</p></div>
    <div class="box"><strong>02 / Interiores</strong><p style="font-size:12.5px;color:#525252;margin-top:6px">Marcearia sob medida e iluminação cênica.</p></div>
    <div class="box" style="background:#111;color:#fff"><strong>★ {{nota}}</strong><p style="font-size:12.5px;opacity:.8;margin-top:6px">{{avaliacoes}} projetos entregues.</p></div>
  </section>
</div></body></html>`;
}

function blogHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Jornal Editorial Clássico
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Jornal Digital</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#fff;color:#0f172a;line-height:1.55}a{color:inherit;text-decoration:none}
.mast{max-width:1120px;margin:0 auto;padding:20px 24px 14px;border-bottom:3px double #0f172a;text-align:center}
.mast h1{font-family:'Playfair Display',serif;font-size:clamp(36px,5.2vw,58px);line-height:1}
.wrap{max-width:1120px;margin:0 auto;padding:24px}
.ed{display:grid;grid-template-columns:1.5fr 1fr;gap:28px}
.lead img{width:100%;height:280px;object-fit:cover;border-radius:8px;display:block}
.art{padding:12px 0;border-bottom:1px solid rgba(15,23,42,.12);display:grid;grid-template-columns:32px 1fr;gap:10px}
.art b{font-family:'Playfair Display',serif;font-size:21px;color:#e11d48}
@media(max-width:840px){.ed{grid-template-columns:1fr}}
</style></head><body>
<header class="mast"><small style="color:#e11d48;font-weight:800;letter-spacing:.18em">EDIÇÃO DIGITAL · {{cidade}}</small><h1>{{nome}}</h1></header>
<main class="wrap ed">
  <article class="lead"><img src="{{foto}}" alt="{{nome}}"/><h2 style="font-family:'Playfair Display',serif;font-size:30px;margin-top:12px;line-height:1.12">${v.titulo}</h2><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:12px;color:#e11d48;font-weight:800">Receber artigos no WhatsApp →</a></article>
  <aside><h3 style="font-size:12px;letter-spacing:.14em;color:#e11d48;border-bottom:2px solid #e11d48;padding-bottom:6px">MAIS LIDOS</h3><div class="art"><b>01</b><h4>Como dobrar vendas no Google Maps</h4></div><div class="art"><b>02</b><h4>IA prática para empresas locais</h4></div><div class="art"><b>03</b><h4>Design que converte na 1ª dobra</h4></div><div class="art"><b>04</b><h4>Checklist de anúncios pagos</h4></div></aside>
</main></body></html>`;
  }
  if (variante === 2) {
    // Pulso Tech Newsletter Dark Bento
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Tech Newsletter</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#090d16;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1100px;margin:0 auto;padding:28px 24px}
.sub{background:#111827;border:1px solid rgba(56,189,248,.28);border-radius:22px;padding:34px;text-align:center}
.sub h1{font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4.6vw,50px);line-height:1.06;margin-top:10px}
.btn{display:inline-block;margin-top:18px;padding:12px 28px;border-radius:99px;background:#38bdf8;color:#082f49;font-weight:900;font-size:13.5px}
.issues{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
.i{background:#111827;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px}
@media(max-width:840px){.issues{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="sub"><span style="color:#38bdf8;font-size:12px;font-weight:800;letter-spacing:.16em">NEWSLETTER SEMANAL · {{nome}}</span><h1>${v.titulo}</h1><p style="color:#9ca3af;margin-top:8px">Leitura direta de 5 minutos toda terça-feira para quem constrói tecnologia.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Entrar na Comunidade VIP →</a></section>
  <section class="issues">
    <div class="i"><small style="color:#38bdf8;font-weight:800">EDIÇÃO #48 · 5 MIN</small><h3 style="margin-top:6px">Agentes de IA no Atendimento</h3></div>
    <div class="i"><small style="color:#38bdf8;font-weight:800">EDIÇÃO #47 · 6 MIN</small><h3 style="margin-top:6px">Stack Moderna para Web Apps</h3></div>
    <div class="i"><small style="color:#38bdf8;font-weight:800">EDIÇÃO #46 · 4 MIN</small><h3 style="margin-top:6px">Automações que Economizam 10h/sem</h3></div>
  </section>
</div></body></html>`;
  }
  // Variante 3: Revista Lifestyle Creme Full-Bleed Cover
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Revista Lifestyle</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#faf7f2;color:#1c1917;line-height:1.55}a{color:inherit;text-decoration:none}
.cover{min-height:64vh;padding:28px 36px 46px;background:linear-gradient(180deg,rgba(28,25,23,.3),rgba(28,25,23,.86)),url('{{foto}}') center/cover;color:#fff;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1100px;margin:0 auto;width:100%}
.row3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:30px 24px}
.r{background:#fff;border-top:3px solid #b45309;padding:20px}
@media(max-width:840px){.row3{grid-template-columns:1fr}}
</style></head><body>
<section class="cover">
  <header class="wrap" style="display:flex;justify-content:space-between"><strong style="font-family:'Playfair Display',serif;font-size:26px">{{nome}}</strong><span style="font-size:12px">EDIÇÃO MENSAL · {{cidade}}</span></header>
  <div class="wrap" style="max-width:700px"><small style="color:#fbbf24;font-weight:800;letter-spacing:.18em">MATÉRIA DE CAPA</small><h1 style="font-family:'Playfair Display',serif;font-size:clamp(34px,5.2vw,58px);line-height:1.05;margin-top:8px">${v.titulo}</h1></div>
</section>
<main class="wrap row3">
  <div class="r"><small style="color:#b45309;font-weight:800">VIAGENS</small><h3>Roteiros de Charme no Sul</h3></div>
  <div class="r"><small style="color:#b45309;font-weight:800">ARQUITETURA</small><h3>Casas Integradas à Natureza</h3></div>
  <div class="r"><small style="color:#b45309;font-weight:800">GASTRONOMIA</small><h3>Os Novos Bistrôs da Temporada</h3></div>
</main></body></html>`;
}

function cursoHtml(variante: 1 | 2 | 3, v: { titulo: string }): string {
  if (variante === 1) {
    // Instituto Fluir Índigo Split + 4 Módulos
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Educação &amp; Cursos</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f5f7ff;color:#0f172a;line-height:1.5}a{color:inherit;text-decoration:none}
.wrap{max-width:1120px;margin:0 auto;padding:24px}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center}
.pic{height:290px;border-radius:18px;overflow:hidden;border:1px solid rgba(79,70,229,.2)}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.mods{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:24px}
.m{background:#fff;border-radius:16px;padding:18px;border:1px solid rgba(79,70,229,.15)}.m b{color:#4f46e5;font-size:11px}
.btn{display:inline-block;margin-top:18px;padding:13px 24px;border-radius:10px;background:#4f46e5;color:#fff;font-weight:800;font-size:13.5px}
@media(max-width:860px){.hero,.mods{grid-template-columns:1fr}}
</style></head><body>
<div class="wrap">
  <section class="hero">
    <div><small style="color:#4f46e5;font-weight:800">🎓 {{nome}} · MATRÍCULAS ABERTAS</small><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,4.6vw,48px);line-height:1.05;margin-top:10px">${v.titulo}</h1><p style="margin-top:10px;color:#475569">Aulas práticas presenciais ou ao vivo online em {{cidade}} com certificado.</p><a class="btn" href="{{whatsapp_link}}" target="_blank" rel="noreferrer">Agendar Aula Grátis →</a></div>
    <div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div>
  </section>
  <section class="mods">
    <div class="m"><b>MÓDULO 01</b><h3>Fundamentos</h3></div>
    <div class="m"><b>MÓDULO 02</b><h3>Projetos Reais</h3></div>
    <div class="m"><b>MÓDULO 03</b><h3>Aceleração</h3></div>
    <div class="m"><b>MÓDULO 04</b><h3>Certificação</h3></div>
  </section>
</div></body></html>`;
  }
  if (variante === 2) {
    // Academia Eleva Dark Orange — Mentoria Executiva Full-Bleed
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Mentoria Executiva</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#090b10;color:#f8fafc;line-height:1.5}a{color:inherit;text-decoration:none}
.hero{min-height:62vh;padding:28px 36px 46px;background:linear-gradient(120deg,rgba(9,11,16,.94) 50%,rgba(9,11,16,.48) 100%),url('{{foto}}') center/cover;border-bottom:2px solid #f97316;display:flex;flex-direction:column;justify-content:space-between}
.wrap{max-width:1120px;margin:0 auto;width:100%}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:30px 24px}
.g{background:#121622;border:1px solid rgba(249,115,22,.28);border-radius:16px;padding:22px}
@media(max-width:860px){.grid3{grid-template-columns:1fr}}
</style></head><body>
<section class="hero">
  <div class="wrap" style="display:flex;justify-content:space-between"><strong style="color:#f97316">🎓 {{nome}}</strong><span style="font-size:12px">TURMA EXECUTIVA · ★ {{nota}}</span></div>
  <div class="wrap" style="margin:auto 0;max-width:680px"><h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(34px,5vw,56px);line-height:1.03">${v.titulo}</h1><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="display:inline-block;margin-top:20px;padding:14px 28px;border-radius:10px;background:#f97316;color:#090b10;font-weight:900;font-size:14px">Aplicar para Próxima Turma →</a></div>
</section>
<main class="wrap grid3">
  <div class="g"><strong style="color:#f97316">Mentoria Ao Vivo</strong><p style="font-size:13px;color:#94a3b8;margin-top:6px">Encontros semanais direto com especialistas.</p></div>
  <div class="g"><strong style="color:#f97316">Playbooks Prontos</strong><p style="font-size:13px;color:#94a3b8;margin-top:6px">Modelos validados para aplicar no dia seguinte.</p></div>
  <div class="g"><strong style="color:#f97316">Comunidade &amp; Network</strong><p style="font-size:13px;color:#94a3b8;margin-top:6px">Empresários e gestores de {{cidade}} e Brasil.</p></div>
</main></body></html>`;
  }
  // Variante 3: Global Way Idiomas Verde — Sidebar + Trilhas
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · Escola de Idiomas</title>${FONTS}
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Inter,sans-serif;background:#f2faf7;color:#0f2422;line-height:1.5}a{color:inherit;text-decoration:none}
.shell{display:grid;grid-template-columns:255px 1fr;min-height:100vh}
.side{background:#0f766e;color:#f0fdfa;padding:28px 22px;display:flex;flex-direction:column;justify-content:space-between}
.main{padding:32px 38px}
.pic{height:220px;border-radius:16px;overflow:hidden;margin:18px 0}.pic img{width:100%;height:100%;object-fit:cover;display:block}
.tracks{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.t{background:#fff;border-radius:14px;padding:18px;border:1px solid rgba(15,118,110,.15)}
@media(max-width:860px){.shell,.tracks{grid-template-columns:1fr}}
</style></head><body>
<div class="shell">
  <aside class="side"><div><strong style="font-family:'Space Grotesk',sans-serif;font-size:21px">🌍 {{nome}}</strong><p style="font-size:12px;opacity:.88;margin-top:8px">Conversação desde a 1ª aula · {{cidade}}</p><div style="margin-top:22px;font-size:13px;display:grid;gap:8px"><div>✓ Inglês &amp; Espanhol</div><div>✓ Turmas de até 6 alunos</div><div>✓ Nivelamento Grátis</div></div></div><a href="{{whatsapp_link}}" target="_blank" rel="noreferrer" style="padding:12px;border-radius:10px;background:#fff;color:#0f766e;text-align:center;font-weight:900;font-size:13px">Aula Experimental Grátis →</a></aside>
  <main class="main">
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:clamp(30px,4.2vw,46px);line-height:1.05">${v.titulo}</h1>
    <div class="pic"><img src="{{foto}}" alt="{{nome}}"/></div>
    <section class="tracks"><div class="t"><strong style="color:#0f766e">Kids &amp; Teens</strong><p style="font-size:12.5px;color:#47615e">Aprendizado lúdico e natural.</p></div><div class="t"><strong style="color:#0f766e">Business &amp; Viagens</strong><p style="font-size:12.5px;color:#47615e">Foco em reuniões e fluência rápida.</p></div><div class="t"><strong style="color:#0f766e">VIP Individual</strong><p style="font-size:12.5px;color:#47615e">Horários 100% flexíveis.</p></div></section>
  </main>
</div></body></html>`;
}

export const MODELOS_CORPORATIVO_CRIATIVO: ModeloModernoDef[] = [
  // CIBERSEGURANÇA (3 arquiteturas)
  { slug: "mzt-cyber-1", nome: "Cibersegurança · Monitor SOC Split Cyan", categoria: "Cibersegurança", exemplo: { nome: "Aegis Cyber Defense", cidade: "São Paulo, SP", endereco: "Av. Faria Lima, 3400", nota: "5,0", avaliacoes: "94", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: cyberHtml(1, { titulo: "Proteção ativa contra invasões e ransomware." }) },
  { slug: "mzt-cyber-2", nome: "Cibersegurança · Bento Telemetria Emerald", categoria: "Cibersegurança", exemplo: { nome: "VaultSec Engenharia", cidade: "Florianópolis, SC", endereco: "SC-401 Tech", nota: "5,0", avaliacoes: "72", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: cyberHtml(2, { titulo: "Pentest contínuo e governança LGPD." }) },
  { slug: "mzt-cyber-3", nome: "Cibersegurança · Enterprise Sidebar Swiss", categoria: "Cibersegurança", exemplo: { nome: "Sentinel Cyber Brasil", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "4,9", avaliacoes: "108", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: cyberHtml(3, { titulo: "Segurança corporativa sem parar sua operação." }) },

  // CORRETOR IMOBILIÁRIO (3 arquiteturas)
  { slug: "mzt-imob-1", nome: "Imobiliária · Full-Bleed Busca Dark Gold", categoria: "Corretor Imobiliário", exemplo: { nome: "Horizonte Imóveis", cidade: "Itajaí, SC", endereco: "Av. Beira Rio, 1100", nota: "4,9", avaliacoes: "142", foto: "/modelos-fotos/imobiliaria.jpg" }, html: imobHtml(1, { titulo: "Imóveis de alto padrão com curadoria." }) },
  { slug: "mzt-imob-2", nome: "Imobiliária · Portal Azul Bento & Simulador", categoria: "Corretor Imobiliário", exemplo: { nome: "Nova Morada Imóveis", cidade: "Criciúma, SC", endereco: "Centro · Criciúma", nota: "4,9", avaliacoes: "210", foto: "/modelos-fotos/imobiliaria.jpg" }, html: imobHtml(2, { titulo: "Encontre seu próximo imóvel hoje." }) },
  { slug: "mzt-imob-3", nome: "Imobiliária · Curadoria Creme Sidebar", categoria: "Corretor Imobiliário", exemplo: { nome: "Atelier Imobiliário", cidade: "Balneário Camboriú, SC", endereco: "Av. Atlântica, 2800", nota: "5,0", avaliacoes: "165", foto: "/modelos-fotos/imobiliaria.jpg" }, html: imobHtml(3, { titulo: "Oportunidades exclusivas frente mar." }) },

  // ESCRITÓRIO E ADVOCACIA (3 arquiteturas)
  { slug: "mzt-adv-1", nome: "Advocacia · Clássico Editorial & Romanos", categoria: "Escritório e Advocacia", exemplo: { nome: "Monteiro & Associados", cidade: "Belo Horizonte, MG", endereco: "Av. Afonso Pena, 2100", nota: "5,0", avaliacoes: "87", foto: "/modelos-fotos/negocios.jpg" }, html: advocaciaHtml(1, { titulo: "Segurança jurídica e rigor técnico." }) },
  { slug: "mzt-adv-2", nome: "Advocacia · Corporativo Dark Full-Bleed", categoria: "Escritório e Advocacia", exemplo: { nome: "Vanguard Direito Empresarial", cidade: "São Paulo, SP", endereco: "Av. Paulista, 1900", nota: "5,0", avaliacoes: "124", foto: "/modelos-fotos/negocios.jpg" }, html: advocaciaHtml(2, { titulo: "Blindagem jurídica para empresas." }) },
  { slug: "mzt-adv-3", nome: "Advocacia · Navy Sidebar Minimalista", categoria: "Escritório e Advocacia", exemplo: { nome: "Silva & Costa Advogados", cidade: "Curitiba, PR", endereco: "Centro Cívico · Curitiba", nota: "4,9", avaliacoes: "145", foto: "/modelos-fotos/negocios.jpg" }, html: advocaciaHtml(3, { titulo: "Defesa estratégica e atendimento humano." }) },

  // CONTABILIDADE & FINANÇAS (3 arquiteturas)
  { slug: "mzt-contab-1", nome: "Contabilidade · Planos CNPJ Verde Split", categoria: "Contabilidade & Finanças", exemplo: { nome: "Exata Contabilidade", cidade: "Criciúma, SC", endereco: "Rua Cel. Pedro Benedet, 190", nota: "4,9", avaliacoes: "154", foto: "/modelos-fotos/negocios.jpg" }, html: contabHtml(1, { titulo: "Pague menos imposto dentro da lei." }) },
  { slug: "mzt-contab-2", nome: "Contabilidade · BPO Digital Bento Azul", categoria: "Contabilidade & Finanças", exemplo: { nome: "Ápice Gestão Contábil", cidade: "Joinville, SC", endereco: "Centro · Joinville", nota: "5,0", avaliacoes: "112", foto: "/modelos-fotos/negocios.jpg" }, html: contabHtml(2, { titulo: "Contabilidade digital e BPO financeiro." }) },
  { slug: "mzt-contab-3", nome: "Contabilidade · Consultoria Dark Full-Bleed", categoria: "Contabilidade & Finanças", exemplo: { nome: "Vertex Tributária", cidade: "Florianópolis, SC", endereco: "Av. Rio Branco, 800", nota: "4,9", avaliacoes: "98", foto: "/modelos-fotos/negocios.jpg" }, html: contabHtml(3, { titulo: "Inteligência fiscal para empresas." }) },

  // HOTELARIA & POUSADAS (3 arquiteturas)
  { slug: "mzt-hotel-1", nome: "Hotelaria · Serra Full-Bleed & Check-in", categoria: "Hotelaria & Pousadas", exemplo: { nome: "Pousada Mirante do Vale", cidade: "Urubici, SC", endereco: "Estrada Geral da Serra", nota: "4,9", avaliacoes: "340", foto: "/modelos-fotos/hotelaria.jpg" }, html: hotelHtml(1, { titulo: "Seu refúgio na natureza com tarifa direta." }) },
  { slug: "mzt-hotel-2", nome: "Hotelaria · Resort Luxo Split Dark Gold", categoria: "Hotelaria & Pousadas", exemplo: { nome: "Grand Horizon Resort", cidade: "Florianópolis, SC", endereco: "Jurerê Internacional", nota: "5,0", avaliacoes: "480", foto: "/modelos-fotos/hotelaria.jpg" }, html: hotelHtml(2, { titulo: "Experiência cinco estrelas à beira-mar." }) },
  { slug: "mzt-hotel-3", nome: "Hotelaria · Hotel Boutique Bento Azul", categoria: "Hotelaria & Pousadas", exemplo: { nome: "Brisa Hotel Boutique", cidade: "Balneário Camboriú, SC", endereco: "Barra Sul", nota: "4,9", avaliacoes: "290", foto: "/modelos-fotos/hotelaria.jpg" }, html: hotelHtml(3, { titulo: "Conforto, piscina e localização privilegiada." }) },

  // AGÊNCIA DE SITES & MARKETING (3 arquiteturas)
  { slug: "mzt-agencia-1", nome: "Agência · Funil IA Obsidian Metazito", categoria: "Agência de Sites & Marketing", exemplo: { nome: "Metazito Digital", cidade: "Criciúma, SC", endereco: "Centro Empresarial", nota: "5,0", avaliacoes: "136", foto: "/modelos-fotos/negocios.jpg" }, html: agenciaHtml(1, { titulo: "Sites rápidos, Google Maps no topo e IA." }) },
  { slug: "mzt-agencia-2", nome: "Agência · Growth & Ads Split Neon", categoria: "Agência de Sites & Marketing", exemplo: { nome: "Spark Growth Lab", cidade: "São Paulo, SP", endereco: "Rua Augusta, 2400", nota: "4,9", avaliacoes: "184", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: agenciaHtml(2, { titulo: "Tráfego pago e páginas que vendem todo dia." }) },
  { slug: "mzt-agencia-3", nome: "Agência · Consultoria Sidebar Azul", categoria: "Agência de Sites & Marketing", exemplo: { nome: "Pulso Digital", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "5,0", avaliacoes: "96", foto: "/modelos-fotos/negocios.jpg" }, html: agenciaHtml(3, { titulo: "Transforme visitas em clientes no WhatsApp." }) },

  // PORTFÓLIO & FOTOGRAFIA (3 arquiteturas)
  { slug: "mzt-portfolio-1", nome: "Portfólio · Estúdio Sidebar Dark", categoria: "Portfólio & Fotografia", exemplo: { nome: "Studio Kroma", cidade: "Porto Alegre, RS", endereco: "Rua Padre Chagas, 320", nota: "5,0", avaliacoes: "64", foto: "/modelos-fotos/portfolio.jpg" }, html: portfolioHtml(1, { titulo: "Projetos autorais que elevam marcas." }) },
  { slug: "mzt-portfolio-2", nome: "Portfólio · Fotografia Full-Bleed Clara", categoria: "Portfólio & Fotografia", exemplo: { nome: "Lume Fotografia", cidade: "Joinville, SC", endereco: "Rua Princesa Isabel, 210", nota: "5,0", avaliacoes: "119", foto: "/modelos-fotos/portfolio.jpg" }, html: portfolioHtml(2, { titulo: "Histórias reais com estética atemporal." }) },
  { slug: "mzt-portfolio-3", nome: "Portfólio · Arquitetura Bento Swiss", categoria: "Portfólio & Fotografia", exemplo: { nome: "Linha Pura Studio", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "82", foto: "/modelos-fotos/imobiliaria.jpg" }, html: portfolioHtml(3, { titulo: "Espaços e interfaces pensados no detalhe." }) },

  // BLOGS & REVISTAS (3 arquiteturas)
  { slug: "mzt-blog-1", nome: "Blogs · Jornal Editorial Clássico", categoria: "Blogs & Revistas", exemplo: { nome: "Caderno Estratégico", cidade: "São Paulo, SP", endereco: "Edição Online", nota: "4,9", avaliacoes: "132", foto: "/modelos-fotos/portfolio.jpg" }, html: blogHtml(1, { titulo: "Como negócios locais estão multiplicando vendas com sites e IA." }) },
  { slug: "mzt-blog-2", nome: "Blogs · Newsletter Dark Tech Bento", categoria: "Blogs & Revistas", exemplo: { nome: "Pulso Tech News", cidade: "Florianópolis, SC", endereco: "Hub Digital", nota: "5,0", avaliacoes: "174", foto: "/modelos-fotos/ciberseguranca.jpg" }, html: blogHtml(2, { titulo: "Tendências de IA, automação e web apps para 2026." }) },
  { slug: "mzt-blog-3", nome: "Blogs · Revista Lifestyle Full-Bleed", categoria: "Blogs & Revistas", exemplo: { nome: "Revista Aura", cidade: "Curitiba, PR", endereco: "Edição Mensal", nota: "4,9", avaliacoes: "95", foto: "/modelos-fotos/hotelaria.jpg" }, html: blogHtml(3, { titulo: "Viagens, arquitetura, gastronomia e bem-estar." }) },

  // EDUCAÇÃO & CURSOS (3 arquiteturas)
  { slug: "mzt-edu-1", nome: "Educação · Escola Split & Módulos", categoria: "Educação & Cursos", exemplo: { nome: "Instituto Fluir", cidade: "Curitiba, PR", endereco: "Água Verde · Curitiba", nota: "4,9", avaliacoes: "218", foto: "/modelos-fotos/portfolio.jpg" }, html: cursoHtml(1, { titulo: "Aprenda na prática e acelere sua carreira." }) },
  { slug: "mzt-edu-2", nome: "Educação · Mentoria Dark Full-Bleed", categoria: "Educação & Cursos", exemplo: { nome: "Academia Eleva", cidade: "São Paulo, SP", endereco: "Online & Presencial", nota: "5,0", avaliacoes: "164", foto: "/modelos-fotos/negocios.jpg" }, html: cursoHtml(2, { titulo: "Formação prática de gestão, vendas e IA." }) },
  { slug: "mzt-edu-3", nome: "Educação · Idiomas Sidebar Verde", categoria: "Educação & Cursos", exemplo: { nome: "Global Way Idiomas", cidade: "Blumenau, SC", endereco: "Centro · Blumenau", nota: "4,9", avaliacoes: "275", foto: "/modelos-fotos/portfolio.jpg" }, html: cursoHtml(3, { titulo: "Fluência real com turmas reduzidas." }) },
];
