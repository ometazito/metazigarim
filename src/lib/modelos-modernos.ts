import "server-only";

export type ModeloModernoDef = {
  slug: string;
  nome: string;
  categoria: string;
  exemplo: Record<string, string>;
  html: string;
};

type EstiloRefero =
  | "clean"
  | "dark-neon"
  | "quiet-luxury"
  | "brutalist"
  | "swiss"
  | "glass"
  | "pastel"
  | "mono-tech"
  | "playful"
  | "warm-organic";

type TemaTemplate = {
  slug: string;
  nome: string;
  categoria: string;
  estilo: EstiloRefero;
  layout: "editorial" | "split" | "loja" | "portfolio" | "blog" | "cardapio" | "bento";
  bg: string;
  superficie: string;
  texto: string;
  suave: string;
  destaque: string;
  destaqueTexto: string;
  borda: string;
  fonteTitulo: string;
  seloHero: string;
  tituloHero: string;
  subHero: string;
  ctaTexto: string;
  cards: { tag: string; titulo: string; desc: string; meta?: string }[];
  metricas: { num: string; rotulo: string }[];
  depoimento: { texto: string; autor: string };
  exemplo: Record<string, string>;
};

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cssEstiloRefero(t: TemaTemplate): string {
  if (t.estilo === "brutalist") {
    return `
      .card,.quote-box,.cta-card,.hero-foto{border:2.5px solid #09090b !important;border-radius:10px !important;box-shadow:6px 6px 0 #09090b !important}
      .btn-prim,.btn-sec,.nav-cta{border:2px solid #09090b !important;border-radius:8px !important;box-shadow:4px 4px 0 #09090b !important}
      .pill{border:2px solid #09090b !important;border-radius:6px !important;background:${t.destaque} !important;color:${t.destaqueTexto} !important}
    `;
  }
  if (t.estilo === "swiss") {
    return `
      .card,.quote-box,.cta-card,.hero-foto{border-radius:2px !important;box-shadow:none !important}
      .btn-prim,.btn-sec,.nav-cta{border-radius:2px !important;box-shadow:none !important;text-transform:uppercase;letter-spacing:.06em;font-size:13px !important}
      .pill{border-radius:2px !important}
      .hero{background-image:linear-gradient(to right,var(--line) 1px,transparent 1px),linear-gradient(to bottom,var(--line) 1px,transparent 1px);background-size:64px 64px}
    `;
  }
  if (t.estilo === "glass") {
    return `
      body{background:radial-gradient(900px 420px at 15% 0%,${t.destaque}35,transparent 65%),radial-gradient(760px 420px at 90% 25%,#6366f130,transparent 65%),${t.bg}}
      .card,.quote-box{background:rgba(255,255,255,.06) !important;backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.16) !important}
    `;
  }
  if (t.estilo === "dark-neon") {
    return `
      body{background:radial-gradient(780px 380px at 78% 6%,${t.destaque}33,transparent 65%),radial-gradient(620px 320px at 12% 88%,${t.destaque}22,transparent 70%),${t.bg}}
      .btn-prim{box-shadow:0 0 28px ${t.destaque}66 !important}
      .card:hover{border-color:${t.destaque}88}
    `;
  }
  if (t.estilo === "pastel") {
    return `
      body{background:radial-gradient(900px 460px at 85% 5%,${t.destaque}22,transparent 65%),radial-gradient(820px 440px at 10% 35%,#f472b618,transparent 65%),${t.bg}}
      .card,.quote-box{border-radius:26px !important;box-shadow:0 16px 40px rgba(15,23,42,.05)}
    `;
  }
  if (t.estilo === "mono-tech") {
    return `
      .pill,.card-tag,.card-num,.metrics-inline span{font-family:'JetBrains Mono',ui-monospace,monospace !important}
      .card,.quote-box,.cta-card{border-radius:10px !important}
      body{background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:24px 24px}
    `;
  }
  if (t.estilo === "quiet-luxury") {
    return `
      .h1{font-weight:700 !important;letter-spacing:-.02em !important}
      .card,.quote-box{border-radius:14px !important}
      .btn-prim,.nav-cta{border-radius:4px !important;letter-spacing:.05em;text-transform:uppercase;font-size:12.5px !important}
    `;
  }
  if (t.estilo === "playful") {
    return `
      .card,.quote-box,.cta-card,.hero-foto{border-radius:28px !important}
      .btn-prim,.btn-sec,.nav-cta{border-radius:999px !important}
    `;
  }
  return "";
}

function montarHtmlModerno(t: TemaTemplate): string {
  const dark = /^#(0|1|2)/i.test(t.bg);
  const gradFallback = dark
    ? `linear-gradient(135deg, ${t.superficie} 0%, ${t.destaque}55 100%)`
    : `linear-gradient(135deg, ${t.destaque}28 0%, ${t.superficie} 100%)`;

  const navLinks =
    t.layout === "loja"
      ? `<a href="#colecao">Catálogo</a><a href="#destaques">Diferenciais</a><a href="#avaliacoes">Avaliações</a>`
      : t.layout === "blog"
        ? `<a href="#colecao">Artigos</a><a href="#destaques">Temas</a><a href="#avaliacoes">Sobre</a>`
        : t.layout === "cardapio"
          ? `<a href="#colecao">Cardápio</a><a href="#destaques">Experiência</a><a href="#avaliacoes">Localização</a>`
          : t.layout === "portfolio"
            ? `<a href="#colecao">Projetos</a><a href="#destaques">Processo</a><a href="#avaliacoes">Contato</a>`
            : `<a href="#colecao">Soluções</a><a href="#destaques">Diferenciais</a><a href="#avaliacoes">Avaliações</a>`;

  const heroMedia = `<div class="hero-media">
    <div class="hero-foto" style="background-image:${gradFallback}">
      <img src="{{foto}}" alt="{{nome}}" onerror="this.style.display='none'" />
      <div class="hero-badge-float">★ {{nota}} · {{avaliacoes}} avaliações</div>
    </div>
  </div>`;

  const heroSection =
    t.layout === "editorial" || t.layout === "blog"
      ? `<section class="hero hero-center">
          <div class="wrap">
            <span class="pill">${esc(t.seloHero)}</span>
            <h1 class="h1">{{nome}}</h1>
            <p class="hero-kicker">${esc(t.tituloHero)}</p>
            <p class="lead mx-auto">${esc(t.subHero)}</p>
            <div class="cta-row center">
              <a class="btn-prim" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
              <a class="btn-sec" href="#colecao">Explorar agora</a>
            </div>
            <div class="hero-wide-frame">${heroMedia}</div>
          </div>
        </section>`
      : `<section class="hero">
          <div class="wrap hero-grid">
            <div>
              <span class="pill">${esc(t.seloHero)}</span>
              <h1 class="h1">{{nome}}</h1>
              <p class="hero-kicker">${esc(t.tituloHero)}</p>
              <p class="lead">${esc(t.subHero)}</p>
              <div class="cta-row">
                <a class="btn-prim" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
                <a class="btn-sec" href="#colecao">Ver detalhes</a>
              </div>
              <div class="metrics-inline">
                ${t.metricas.map((m) => `<div><strong>${esc(m.num)}</strong><span>${esc(m.rotulo)}</span></div>`).join("")}
              </div>
            </div>
            ${heroMedia}
          </div>
        </section>`;

  const cardsHtml = t.cards
    .map(
      (c, i) => `<article class="card ${t.layout === "bento" && i === 0 ? "card-span" : ""}">
        <div class="card-top">
          <span class="card-tag">${esc(c.tag)}</span>
          ${c.meta ? `<span class="card-meta">${esc(c.meta)}</span>` : `<span class="card-num">0${i + 1}</span>`}
        </div>
        <h3>${esc(c.titulo)}</h3>
        <p>${esc(c.desc)}</p>
        ${
          t.layout === "loja"
            ? `<a class="card-link" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">Pedir pelo WhatsApp →</a>`
            : t.layout === "blog"
              ? `<a class="card-link" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">Ler e conversar →</a>`
              : ""
        }
      </article>`,
    )
    .join("");

  const gridClass =
    t.layout === "bento"
      ? "grid-bento"
      : t.layout === "loja" || t.layout === "portfolio"
        ? "grid-3"
        : "grid-2";

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{{nome}} · ${esc(t.categoria)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:wght@600;700;800&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
<style>
:root{
  --bg:${t.bg};
  --surf:${t.superficie};
  --txt:${t.texto};
  --muted:${t.suave};
  --acc:${t.destaque};
  --acc-txt:${t.destaqueTexto};
  --line:${t.borda};
  --font-h:${t.fonteTitulo};
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--txt);line-height:1.6;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}

.nav{position:sticky;top:0;z-index:40;background:${dark ? "rgba(9,11,16,.84)" : "rgba(255,255,255,.88)"};backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.nav-in{height:70px;display:flex;align-items:center;justify-content:space-between;gap:20px}
.brand{font-family:var(--font-h);font-size:20px;font-weight:800;letter-spacing:-.02em;display:flex;align-items:center;gap:10px}
.brand-dot{width:10px;height:10px;border-radius:99px;background:var(--acc)}
.nav-links{display:flex;align-items:center;gap:26px;font-size:14px;font-weight:500;color:var(--muted)}
.nav-links a:hover{color:var(--txt)}
.nav-cta{display:inline-flex;align-items:center;padding:10px 18px;border-radius:99px;background:var(--acc);color:var(--acc-txt);font-size:13.5px;font-weight:700}

.hero{padding:76px 0 64px;position:relative;overflow:hidden}
.hero-center{text-align:center;padding:84px 0 60px}
.hero-grid{display:grid;grid-template-columns:1.12fr .88fr;gap:48px;align-items:center}
.pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:${t.destaque}1a;color:var(--acc);border:1px solid ${t.destaque}44}
.h1{font-family:var(--font-h);font-size:clamp(34px,5vw,58px);line-height:1.05;font-weight:800;letter-spacing:-.03em;margin-top:18px;word-break:break-word}
.hero-kicker{font-size:clamp(18px,2.2vw,23px);font-weight:600;color:var(--acc);margin-top:12px;line-height:1.3}
.lead{font-size:16.5px;color:var(--muted);margin-top:14px;max-width:56ch}
.mx-auto{margin-left:auto;margin-right:auto}
.cta-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
.cta-row.center{justify-content:center}
.btn-prim{display:inline-flex;align-items:center;justify-content:center;padding:14px 26px;border-radius:12px;background:var(--acc);color:var(--acc-txt);font-weight:700;font-size:15px;box-shadow:0 12px 28px ${t.destaque}33}
.btn-sec{display:inline-flex;align-items:center;justify-content:center;padding:14px 24px;border-radius:12px;border:1px solid var(--line);background:var(--surf);color:var(--txt);font-weight:600;font-size:15px}
.metrics-inline{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:36px;padding-top:24px;border-top:1px solid var(--line)}
.metrics-inline strong{display:block;font-family:var(--font-h);font-size:26px;font-weight:800;color:var(--txt)}
.metrics-inline span{display:block;font-size:12.5px;color:var(--muted);margin-top:2px}

.hero-wide-frame{margin-top:42px}
.hero-foto{position:relative;width:100%;aspect-ratio:${t.layout === "editorial" || t.layout === "blog" ? "16/8" : "4/4.3"};border-radius:24px;overflow:hidden;border:1px solid var(--line);box-shadow:0 24px 60px rgba(0,0,0,${dark ? ".48" : ".12"})}
.hero-foto img{width:100%;height:100%;object-fit:cover;display:block}
.hero-badge-float{position:absolute;left:18px;bottom:18px;padding:9px 15px;border-radius:99px;background:rgba(9,11,16,.84);color:#fff;font-size:13px;font-weight:700;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.15)}

.sec{padding:72px 0;border-top:1px solid var(--line)}
.sec-head{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:16px;margin-bottom:34px}
.sec-head h2{font-family:var(--font-h);font-size:clamp(26px,3.6vw,40px);line-height:1.1;letter-spacing:-.02em}
.sec-head p{color:var(--muted);max-width:48ch;font-size:15px}

.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.grid-bento{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.card-span{grid-column:span 2}

.card{padding:28px;border-radius:20px;background:var(--surf);border:1px solid var(--line);display:flex;flex-direction:column;gap:12px}
.card-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
.card-tag{font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}
.card-meta{font-size:14px;font-weight:800;color:var(--txt);background:${t.destaque}1a;padding:4px 10px;border-radius:99px}
.card-num{font-size:12px;font-weight:700;color:var(--muted)}
.card h3{font-family:var(--font-h);font-size:21px;line-height:1.25;font-weight:700}
.card p{font-size:14.5px;color:var(--muted)}
.card-link{margin-top:auto;padding-top:8px;font-size:14px;font-weight:700;color:var(--acc)}

.prova-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:24px;align-items:stretch}
.quote-box{padding:36px;border-radius:24px;background:var(--surf);border:1px solid var(--line);display:flex;flex-direction:column;justify-content:space-between;gap:20px}
.stars{color:#f59e0b;font-size:20px;letter-spacing:3px}
.quote-txt{font-family:var(--font-h);font-size:22px;line-height:1.4}
.quote-author{font-size:13.5px;color:var(--muted);font-weight:600}
.cta-card{padding:36px;border-radius:24px;background:linear-gradient(135deg,${t.destaque},${t.destaque}cc);color:var(--acc-txt);display:flex;flex-direction:column;justify-content:space-between;gap:18px}
.cta-card h3{font-family:var(--font-h);font-size:28px;line-height:1.15}
.cta-card p{font-size:15px;opacity:.92}
.cta-card a{display:inline-flex;align-items:center;justify-content:center;padding:13px 22px;border-radius:12px;background:#090b10;color:#fff;font-weight:700;font-size:14.5px;align-self:flex-start}

.foot{padding:38px 0;border-top:1px solid var(--line);font-size:13.5px;color:var(--muted)}
.foot-in{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}
.foot strong{color:var(--txt)}
${cssEstiloRefero(t)}
@media (max-width:860px){
  .nav-links{display:none}
  .hero{padding:48px 0 42px}
  .hero-grid,.grid-2,.grid-3,.grid-bento,.prova-grid{grid-template-columns:1fr}
  .card-span{grid-column:auto}
  .metrics-inline{grid-template-columns:repeat(3,1fr);gap:10px}
}
</style></head><body>
<header class="nav">
  <div class="wrap nav-in">
    <a href="#" class="brand"><span class="brand-dot"></span><span>{{nome}}</span></a>
    <nav class="nav-links">${navLinks}</nav>
    <a class="nav-cta" href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">WhatsApp</a>
  </div>
</header>

<main>
  ${heroSection}

  <section class="sec" id="colecao">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <span class="pill">${esc(t.categoria)}</span>
          <h2 style="margin-top:10px">Feito sob medida para quem busca excelência em {{cidade}}</h2>
        </div>
        <p>Estrutura pensada para transformar visitantes em clientes reais no WhatsApp com rapidez e clareza.</p>
      </div>
      <div class="${gridClass}">${cardsHtml}</div>
    </div>
  </section>

  <section class="sec" id="avaliacoes">
    <div class="wrap prova-grid">
      <div class="quote-box">
        <div>
          <div class="stars">★★★★★</div>
          <p class="quote-txt" style="margin-top:14px">“${esc(t.depoimento.texto)}”</p>
        </div>
        <div class="quote-author">${esc(t.depoimento.autor)} · Avaliação verificada ({{nota}}★ no Google)</div>
      </div>
      <div class="cta-card" id="destaques">
        <div>
          <h3>Fale com {{nome}} agora</h3>
          <p style="margin-top:10px">{{endereco}} · {{cidade}}</p>
          <p style="margin-top:6px">Atendimento direto, sem burocracia e resposta rápida pelo WhatsApp.</p>
        </div>
        <a href="https://wa.me/{{whatsapp}}" target="_blank" rel="noreferrer">${esc(t.ctaTexto)} →</a>
      </div>
    </div>
  </section>
</main>

<footer class="foot">
  <div class="wrap foot-in">
    <div><strong>{{nome}}</strong> · {{endereco}} · {{cidade}}</div>
    <div>Site criado por Metazito</div>
  </div>
</footer>
</body></html>`;
}

const DEFINICOES: TemaTemplate[] = [
  // ===================== NEGÓCIOS E SERVIÇOS (6) =====================
  {
    slug: "mzt-negocios-consultoria-dark",
    nome: "Consultoria Executiva · Dark Neon",
    categoria: "Negócios e Serviços",
    estilo: "dark-neon",
    layout: "split",
    bg: "#090b10",
    superficie: "#111520",
    texto: "#f8fafc",
    suave: "#94a3b8",
    destaque: "#f97316",
    destaqueTexto: "#07080b",
    borda: "rgba(255,255,255,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Soluções Corporativas",
    tituloHero: "Estratégia, precisão e resultados mensuráveis para sua empresa.",
    subHero: "Atendimento consultivo com método comprovado, transparência em cada etapa e foco total em crescimento sustentável.",
    ctaTexto: "Solicitar diagnóstico",
    metricas: [
      { num: "+12 anos", rotulo: "de experiência" },
      { num: "98%", rotulo: "satisfação" },
      { num: "24h", rotulo: "retorno ágil" },
    ],
    cards: [
      { tag: "Estratégia", titulo: "Planejamento Personalizado", desc: "Mapeamento completo do cenário atual com plano de ação claro e metas reais." },
      { tag: "Execução", titulo: "Acompanhamento Contínuo", desc: "Equipe dedicada acompanhando indicadores e ajustando rotas mês a mês." },
      { tag: "Performance", titulo: "Relatórios Executivos", desc: "Números objetivos de retorno para decisões rápidas e seguras." },
      { tag: "Suporte", titulo: "Atendimento Direto", desc: "Canal prioritário no WhatsApp para tirar dúvidas sem filas." },
    ],
    depoimento: { texto: "Organizaram todo o nosso processo em poucas semanas e o retorno apareceu logo no primeiro mês.", autor: "Ricardo Almeida" },
    exemplo: { nome: "Vértice Consultoria", cidade: "São Paulo, SP", endereco: "Av. Paulista, 1200", nota: "4,9", avaliacoes: "148" },
  },
  {
    slug: "mzt-negocios-servicos-clean",
    nome: "Serviços Locais · Minimal Clean",
    categoria: "Negócios e Serviços",
    estilo: "clean",
    layout: "bento",
    bg: "#f8fafc",
    superficie: "#ffffff",
    texto: "#0f172a",
    suave: "#475569",
    destaque: "#2563eb",
    destaqueTexto: "#ffffff",
    borda: "rgba(15,23,42,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Atendimento Especializado",
    tituloHero: "Qualidade garantida, pontualidade e orçamento sem surpresas.",
    subHero: "Resolvemos sua necessidade com profissionais qualificados, garantia real e agendamento rápido pelo WhatsApp.",
    ctaTexto: "Pedir orçamento grátis",
    metricas: [
      { num: "500+", rotulo: "clientes atendidos" },
      { num: "4,9★", rotulo: "no Google Maps" },
      { num: "100%", rotulo: "garantia" },
    ],
    cards: [
      { tag: "Principal", titulo: "Atendimento Rápido na Sua Região", desc: "Cobertura completa com equipe própria, equipamentos modernos e visita técnica agendada." },
      { tag: "Transparência", titulo: "Orçamento Claro", desc: "Você sabe exatamente o valor e o prazo antes de autorizar o serviço." },
      { tag: "Qualidade", titulo: "Garantia Formal", desc: "Todo serviço conta com suporte pós-atendimento e nota fiscal." },
      { tag: "Agilidade", titulo: "Agendamento no WhatsApp", desc: "Clique, envie sua necessidade e receba retorno rápido sem burocracia." },
    ],
    depoimento: { texto: "Atendimento impecável do orçamento à entrega. Pontuais, caprichosos e preço justo.", autor: "Fernanda Costa" },
    exemplo: { nome: "Prime Soluções Técnicas", cidade: "Curitiba, PR", endereco: "Rua XV de Novembro, 480", nota: "4,9", avaliacoes: "212" },
  },
  {
    slug: "mzt-negocios-advocacia-editorial",
    nome: "Advocacia & Consultoria · Quiet Luxury",
    categoria: "Negócios e Serviços",
    estilo: "quiet-luxury",
    layout: "editorial",
    bg: "#faf8f4",
    superficie: "#ffffff",
    texto: "#1c1917",
    suave: "#57534e",
    destaque: "#9a6b2f",
    destaqueTexto: "#ffffff",
    borda: "rgba(28,25,23,.12)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Assessoria Especializada",
    tituloHero: "Segurança jurídica, rigor técnico e atendimento humano.",
    subHero: "Atuação consultiva e contenciosa pautada pela ética, sigilo absoluto e comunicação transparente.",
    ctaTexto: "Agendar consulta",
    metricas: [
      { num: "15 anos", rotulo: "de atuação" },
      { num: "Sigilo", rotulo: "absoluto" },
      { num: "Online", rotulo: "e presencial" },
    ],
    cards: [
      { tag: "Empresarial", titulo: "Contratos & Preventivo", desc: "Blindagem societária, revisão contratual e gestão de riscos para empresas." },
      { tag: "Cível", titulo: "Defesa Patrimonial e Família", desc: "Condução estratégica em inventários, acordos e disputas civis." },
      { tag: "Trabalhista", titulo: "Consultoria & Defesa", desc: "Análise criteriosa de direitos e prevenção de passivos trabalhistas." },
      { tag: "Digital", titulo: "Atendimento Nacional", desc: "Reuniões por vídeo com acompanhamento em tempo real pelo WhatsApp." },
    ],
    depoimento: { texto: "Me explicaram cada detalhe com clareza e conduziram todo o processo com muita segurança.", autor: "Dr. Paulo Henrique" },
    exemplo: { nome: "Monteiro & Associados", cidade: "Belo Horizonte, MG", endereco: "Av. Afonso Pena, 2100", nota: "5,0", avaliacoes: "87" },
  },
  {
    slug: "mzt-negocios-swiss-grid",
    nome: "Corporativo · Swiss Grid Editorial",
    categoria: "Negócios e Serviços",
    estilo: "swiss",
    layout: "split",
    bg: "#f4f4f2",
    superficie: "#ffffff",
    texto: "#111111",
    suave: "#525252",
    destaque: "#dc2626",
    destaqueTexto: "#ffffff",
    borda: "rgba(17,17,17,.14)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Design Suíço · Precisão",
    tituloHero: "Engenharia, clareza e governança para operações exigentes.",
    subHero: "Estrutura objetiva com foco em eficiência operacional, prazos rigorosos e entregas auditáveis.",
    ctaTexto: "Falar com consultor",
    metricas: [
      { num: "ISO", rotulo: "padrão de qualidade" },
      { num: "99,4%", rotulo: "entregas no prazo" },
      { num: "B2B", rotulo: "foco empresarial" },
    ],
    cards: [
      { tag: "01 · Análise", titulo: "Diagnóstico Estrutural", desc: "Auditoria técnica de processos com mapa de gargalos e prioridades." },
      { tag: "02 · Projeto", titulo: "Implementação Modular", desc: "Cronograma objetivo sem parar a operação da sua empresa." },
      { tag: "03 · Controle", titulo: "Indicadores em Tempo Real", desc: "Acompanhamento mensal de produtividade e redução de custos." },
      { tag: "04 · Escala", titulo: "Expansão Sustentável", desc: "Padronização pronta para abrir novas unidades e contratos." },
    ],
    depoimento: { texto: "Visual limpo, proposta direta e execução impecável. Reduzimos custos em 28%.", autor: "Henrique Bastos" },
    exemplo: { nome: "Krono Engenharia & Gestão", cidade: "Joinville, SC", endereco: "Av. Santos Dumont, 1800", nota: "4,9", avaliacoes: "104" },
  },
  {
    slug: "mzt-negocios-glass-saas",
    nome: "Tecnologia & B2B · Frosted Glass",
    categoria: "Negócios e Serviços",
    estilo: "glass",
    layout: "bento",
    bg: "#070913",
    superficie: "#111827",
    texto: "#f8fafc",
    suave: "#94a3b8",
    destaque: "#38bdf8",
    destaqueTexto: "#082f49",
    borda: "rgba(255,255,255,.14)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Glassmorphism · Tech",
    tituloHero: "Automação inteligente e sistemas modernos para escalar sua empresa.",
    subHero: "Integramos processos, atendimento e dados em uma experiência fluida que gera eficiência real.",
    ctaTexto: "Agendar demonstração",
    metricas: [
      { num: "3×", rotulo: "mais produtividade" },
      { num: "24/7", rotulo: "operação contínua" },
      { num: "Cloud", rotulo: "segurança total" },
    ],
    cards: [
      { tag: "Core", titulo: "Integração Completa de Canais", desc: "Conecte site, WhatsApp, CRM e relatórios em um fluxo único e automatizado." },
      { tag: "IA", titulo: "Atendimento Assistido por IA", desc: "Triagem inteligente em segundos sem perder o toque humano." },
      { tag: "Dados", titulo: "Painel de Performance", desc: "Visão clara de leads, conversões e retorno sobre investimento." },
      { tag: "Segurança", titulo: "Infraestrutura Confiável", desc: "Backup automático, SSL e suporte técnico ágil." },
    ],
    depoimento: { texto: "Saímos de planilhas manuais para um sistema redondo em 10 dias.", autor: "Daniela Ribeiro" },
    exemplo: { nome: "NuvemPulse Sistemas", cidade: "Florianópolis, SC", endereco: "SC-401 · Parque Tech", nota: "5,0", avaliacoes: "162" },
  },
  {
    slug: "mzt-negocios-mono-terminal",
    nome: "TI & Infraestrutura · Monospace Tech",
    categoria: "Negócios e Serviços",
    estilo: "mono-tech",
    layout: "split",
    bg: "#0a0c10",
    superficie: "#12161f",
    texto: "#e2e8f0",
    suave: "#94a3b8",
    destaque: "#22c55e",
    destaqueTexto: "#052e16",
    borda: "rgba(148,163,184,.18)",
    fonteTitulo: "'JetBrains Mono',monospace",
    seloHero: "SUPORTE & REDES · SLA",
    tituloHero: "Servidores blindados, redes rápidas e suporte sem tempo perdido.",
    subHero: "Monitoramento proativo, backup em nuvem e manutenção preventiva para empresas que não podem parar.",
    ctaTexto: "Chamar suporte técnico",
    metricas: [
      { num: "99.9%", rotulo: "uptime garantido" },
      { num: "<15m", rotulo: "tempo de resposta" },
      { num: "LGPD", rotulo: "conformidade" },
    ],
    cards: [
      { tag: "INFRA", titulo: "Servidores & Cloud Gerenciada", desc: "Migração segura, firewall avançado e monitoramento 24h." },
      { tag: "REDES", titulo: "Wi-Fi Corporativo & Cabeamento", desc: "Estabilidade total para escritórios, clínicas e galpões." },
      { tag: "BACKUP", titulo: "Proteção contra Ransomware", desc: "Cópias criptografadas diárias com teste de restauração." },
      { tag: "HELPDESK", titulo: "Atendimento Remoto & Local", desc: "Resolução rápida no WhatsApp ou visita técnica presencial." },
    ],
    depoimento: { texto: "Desde que contratamos nunca mais ficamos um minuto fora do ar.", autor: "André Moreira" },
    exemplo: { nome: "CoreNet TI Corporativa", cidade: "Campinas, SP", endereco: "Av. Moraes Salles, 720", nota: "4,9", avaliacoes: "91" },
  },

  // ===================== AGÊNCIAS & MARKETING (3) =====================
  {
    slug: "mzt-agencia-brutalist-bold",
    nome: "Agência Criativa · Neo-Brutalist",
    categoria: "Agências & Marketing",
    estilo: "brutalist",
    layout: "split",
    bg: "#fef9ef",
    superficie: "#ffffff",
    texto: "#09090b",
    suave: "#3f3f46",
    destaque: "#facc15",
    destaqueTexto: "#09090b",
    borda: "#09090b",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "NEO-BRUTALIST · IMPACTO",
    tituloHero: "Marcas impossíveis de ignorar e campanhas que vendem de verdade.",
    subHero: "Chega de site genérico. Criamos posicionamento forte, tráfego pago inteligente e páginas feitas para converter.",
    ctaTexto: "Quero crescer agora",
    metricas: [
      { num: "R$ 18M+", rotulo: "gerados p/ clientes" },
      { num: "4,8×", rotulo: "ROAS médio" },
      { num: "120+", rotulo: "marcas atendidas" },
    ],
    cards: [
      { tag: "TRÁFEGO", titulo: "Meta Ads & Google Ads", desc: "Campanhas orientadas a lucro real e leads qualificados no WhatsApp." },
      { tag: "BRANDING", titulo: "Identidade de Alto Impacto", desc: "Visual memorável que destaca sua empresa da concorrência." },
      { tag: "SITES", titulo: "Páginas de Alta Conversão", desc: "Velocidade máxima no celular com copy persuasiva." },
      { tag: "CONTEÚDO", titulo: "Social Media Estratégico", desc: "Posicionamento consistente para atrair e fechar clientes." },
    ],
    depoimento: { texto: "Triplicamos os agendamentos pelo WhatsApp em 45 dias!", autor: "Bruno Carvalho" },
    exemplo: { nome: "ImpactoLab Digital", cidade: "São Paulo, SP", endereco: "Rua Augusta, 2400", nota: "5,0", avaliacoes: "136" },
  },
  {
    slug: "mzt-agencia-dark-obsidian",
    nome: "Consultoria de Marketing & IA · Dark Obsidian",
    categoria: "Agências & Marketing",
    estilo: "dark-neon",
    layout: "bento",
    bg: "#06070a",
    superficie: "#10121a",
    texto: "#ffffff",
    suave: "#94a3b8",
    destaque: "#fb923c",
    destaqueTexto: "#06070a",
    borda: "rgba(249,115,22,.24)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "MARKETING + IA",
    tituloHero: "Presença digital rápida, Google Maps no topo e automação com IA.",
    subHero: "Simplificamos tecnologia e marketing para acelerar o faturamento de negócios locais e empresas de serviço.",
    ctaTexto: "Falar no WhatsApp",
    metricas: [
      { num: "48h", rotulo: "site no ar" },
      { num: "Top 3", rotulo: "Google Maps" },
      { num: "Mensal", rotulo: "relatório real" },
    ],
    cards: [
      { tag: "DESTAQUE", titulo: "Site Express + Google Meu Negócio", desc: "Sua empresa visível nas buscas locais e no ChatGPT com botão direto de WhatsApp." },
      { tag: "AUTOMAÇÃO", titulo: "Mentoria & Fluxos de IA", desc: "Automatize respostas, triagem e pedidos de avaliação 5 estrelas." },
      { tag: "CONVERSÃO", titulo: "Cartão Digital Completo", desc: "Todos os seus canais e redes sociais reunidos em um link profissional." },
      { tag: "PROVA", titulo: "Relatório Mensal de Cliques", desc: "Acompanhe acessos, rotas e contatos reais mês a mês." },
    ],
    depoimento: { texto: "Colocaram nosso site no ar em 2 dias e na primeira semana já fechamos clientes novos.", autor: "Aline Rocha" },
    exemplo: { nome: "Metazito Digital", cidade: "Criciúma, SC", endereco: "Centro Empresarial", nota: "5,0", avaliacoes: "84" },
  },
  {
    slug: "mzt-agencia-playful-startup",
    nome: "Estúdio Criativo · Playful Colorful",
    categoria: "Agências & Marketing",
    estilo: "playful",
    layout: "split",
    bg: "#f5f3ff",
    superficie: "#ffffff",
    texto: "#1e1b4b",
    suave: "#5b557d",
    destaque: "#7c3aed",
    destaqueTexto: "#ffffff",
    borda: "rgba(124,58,237,.16)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "CRIATIVIDADE & PERFORMANCE",
    tituloHero: "Ideias vibrantes que fazem sua marca virar assunto na cidade.",
    subHero: "Design leve, comunicação próxima e campanhas criativas para negócios modernos e marcas autorais.",
    ctaTexto: "Bora conversar",
    metricas: [
      { num: "+200", rotulo: "campanhas" },
      { num: "100%", rotulo: "autoral" },
      { num: "5,0★", rotulo: "no Google" },
    ],
    cards: [
      { tag: "Social", titulo: "Gestão de Instagram & Reels", desc: "Roteiros criativos, design leve e calendário que engaja de verdade." },
      { tag: "Visual", titulo: "Rebranding & Embalagens", desc: "Identidade jovem e marcante do digital ao ponto de venda." },
      { tag: "Web", titulo: "Sites Interativos", desc: "Experiência fluida no celular com foco em conversão." },
      { tag: "Ads", titulo: "Anúncios Locais Inteligentes", desc: "Alcance exatamente quem mora e compra perto de você." },
    ],
    depoimento: { texto: "Nosso Instagram ganhou vida e o movimento na loja cresceu muito!", autor: "Sofia Andrade" },
    exemplo: { nome: "PopSpark Studio", cidade: "Curitiba, PR", endereco: "Batel · Curitiba", nota: "5,0", avaliacoes: "77" },
  },

  // ===================== LOJAS VIRTUAIS (3) =====================
  {
    slug: "mzt-loja-vitrine-minimal",
    nome: "Loja Virtual · Vitrine Quiet Luxury",
    categoria: "Lojas Virtuais",
    estilo: "quiet-luxury",
    layout: "loja",
    bg: "#ffffff",
    superficie: "#f4f4f5",
    texto: "#09090b",
    suave: "#52525b",
    destaque: "#18181b",
    destaqueTexto: "#ffffff",
    borda: "rgba(9,9,11,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Nova Coleção",
    tituloHero: "Design autoral, curadoria impecável e entrega rápida.",
    subHero: "Explore nossa seleção exclusiva e finalize seu pedido em segundos com atendimento personalizado no WhatsApp.",
    ctaTexto: "Comprar pelo WhatsApp",
    metricas: [
      { num: "PIX 10%", rotulo: "de desconto" },
      { num: "Envio", rotulo: "todo Brasil" },
      { num: "Troca", rotulo: "fácil e garantida" },
    ],
    cards: [
      { tag: "Mais vendido", titulo: "Linha Essencial Premium", desc: "Acabamento superior pensado para o uso diário com durabilidade excepcional.", meta: "R$ 189" },
      { tag: "Lançamento", titulo: "Coleção da Temporada", desc: "Peças selecionadas em edição limitada com envio imediato.", meta: "R$ 249" },
      { tag: "Combo", titulo: "Kit Presente Especial", desc: "Embalagem sofisticada pronta para surpreender com condição especial.", meta: "R$ 329" },
    ],
    depoimento: { texto: "Chegou super rápido, embalado com capricho e a qualidade superou as fotos!", autor: "Juliana Mendes" },
    exemplo: { nome: "Maison Aura Store", cidade: "Florianópolis, SC", endereco: "Rua Bocaiúva, 1890", nota: "4,9", avaliacoes: "310" },
  },
  {
    slug: "mzt-loja-catalogo-dark",
    nome: "Loja Tech & Eletrônicos · Dark Neon",
    categoria: "Lojas Virtuais",
    estilo: "dark-neon",
    layout: "loja",
    bg: "#0a0a0f",
    superficie: "#14141f",
    texto: "#fafafa",
    suave: "#a1a1aa",
    destaque: "#10b981",
    destaqueTexto: "#042f2e",
    borda: "rgba(255,255,255,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Catálogo Oficial",
    tituloHero: "Produtos selecionados, estoque imediato e garantia oficial.",
    subHero: "Confira os itens em destaque, tire dúvidas técnicas na hora e receba com entrega expressa na sua cidade.",
    ctaTexto: "Ver ofertas no WhatsApp",
    metricas: [
      { num: "12×", rotulo: "no cartão" },
      { num: "Express", rotulo: "entrega hoje" },
      { num: "Original", rotulo: "com nota fiscal" },
    ],
    cards: [
      { tag: "Oferta", titulo: "Destaque da Semana", desc: "Pronta entrega com garantia estendida e suporte especializado.", meta: "R$ 299" },
      { tag: "Top vendas", titulo: "Linha Pro Performance", desc: "Alta durabilidade e excelente custo-benefício para quem exige o melhor.", meta: "R$ 490" },
      { tag: "Kit", titulo: "Combo Completo + Brinde", desc: "Economize levando o conjunto completo com frete promocional.", meta: "R$ 680" },
    ],
    depoimento: { texto: "Atendimento ágil no WhatsApp e entrega no mesmo dia. Virei cliente fiel!", autor: "Lucas Ferreira" },
    exemplo: { nome: "TechPoint Brasil", cidade: "Campinas, SP", endereco: "Av. Norte-Sul, 950", nota: "4,8", avaliacoes: "420" },
  },
  {
    slug: "mzt-loja-pastel-moda",
    nome: "Moda & Cosméticos · Soft Pastel",
    categoria: "Lojas Virtuais",
    estilo: "pastel",
    layout: "loja",
    bg: "#fdf4f5",
    superficie: "#ffffff",
    texto: "#2e1a24",
    suave: "#7a5c6a",
    destaque: "#db2777",
    destaqueTexto: "#ffffff",
    borda: "rgba(219,39,119,.14)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Boutique Online",
    tituloHero: "Beleza, autocuidado e peças escolhidas a dedo para o seu estilo.",
    subHero: "Atendimento consultivo para escolher tamanho ou tom ideal direto pelo WhatsApp.",
    ctaTexto: "Ver catálogo completo",
    metricas: [
      { num: "Frete", rotulo: "grátis acima R$ 199" },
      { num: "Consultoria", rotulo: "no WhatsApp" },
      { num: "5,0★", rotulo: "avaliações" },
    ],
    cards: [
      { tag: "Queridinho", titulo: "Kit Skincare Iluminador", desc: "Rotina completa para pele macia, hidratada e luminosa.", meta: "R$ 159" },
      { tag: "Novidade", titulo: "Linha Essência Floral", desc: "Fragrância marcante de longa duração com embalagem presenteável.", meta: "R$ 219" },
      { tag: "Exclusivo", titulo: "Box Autocuidado VIP", desc: "Curadoria especial com 4 itens essenciais e desconto especial.", meta: "R$ 289" },
    ],
    depoimento: { texto: "A consultoria pelo WhatsApp acertou em cheio! Produtos maravilhosos.", autor: "Larissa Prado" },
    exemplo: { nome: "Flor de Seda Boutique", cidade: "Belo Horizonte, MG", endereco: "Savassi · BH", nota: "5,0", avaliacoes: "204" },
  },

  // ===================== PORTFÓLIO (2) =====================
  {
    slug: "mzt-portfolio-studio-dark",
    nome: "Portfólio Criativo · Frosted Glass Dark",
    categoria: "Portfólio",
    estilo: "glass",
    layout: "portfolio",
    bg: "#070709",
    superficie: "#121218",
    texto: "#f8fafc",
    suave: "#94a3b8",
    destaque: "#a855f7",
    destaqueTexto: "#ffffff",
    borda: "rgba(255,255,255,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Portfólio Selecionado",
    tituloHero: "Projetos autorais que elevam marcas e convertem atenção em vendas.",
    subHero: "Direção criativa, identidade visual, vídeo e presença digital desenvolvidos sob medida.",
    ctaTexto: "Iniciar meu projeto",
    metricas: [
      { num: "80+", rotulo: "projetos lançados" },
      { num: "5,0★", rotulo: "avaliação média" },
      { num: "100%", rotulo: "sob medida" },
    ],
    cards: [
      { tag: "Branding", titulo: "Identidade Visual Completa", desc: "Logotipo, paleta, tipografia e manual prático pronto para redes e impressos." },
      { tag: "Digital", titulo: "Landing Pages de Conversão", desc: "Design responsivo focado em autoridade, velocidade e geração de leads." },
      { tag: "Audiovisual", titulo: "Produção & Direção Criativa", desc: "Fotografia e vídeos estratégicos para destacar seus produtos." },
    ],
    depoimento: { texto: "Nossa marca ganhou outra percepção de valor. O retorno em novos pedidos foi imediato.", autor: "Camila Duarte" },
    exemplo: { nome: "Studio Kroma", cidade: "Porto Alegre, RS", endereco: "Rua Padre Chagas, 320", nota: "5,0", avaliacoes: "64" },
  },
  {
    slug: "mzt-portfolio-fotografia-clean",
    nome: "Fotografia & Vídeo · Editorial Serif",
    categoria: "Portfólio",
    estilo: "quiet-luxury",
    layout: "editorial",
    bg: "#f9f7f4",
    superficie: "#ffffff",
    texto: "#18181b",
    suave: "#71717a",
    destaque: "#d97706",
    destaqueTexto: "#ffffff",
    borda: "rgba(24,24,27,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Acervo & Ensaios",
    tituloHero: "Histórias reais capturadas com luz, sensibilidade e estética atemporal.",
    subHero: "Ensaios corporativos, eventos, retratos e cobertura completa com entrega em galeria online 4K.",
    ctaTexto: "Consultar datas",
    metricas: [
      { num: "300+", rotulo: "ensaios" },
      { num: "72h", rotulo: "prévia rápida" },
      { num: "4K", rotulo: "alta resolução" },
    ],
    cards: [
      { tag: "Retratos", titulo: "Posicionamento & Corporativo", desc: "Imagens autênticas para profissionais, médicos, advogados e marcas pessoais." },
      { tag: "Eventos", titulo: "Cobertura Completa", desc: "Registro documental e editorial de casamentos, lançamentos e palestras." },
      { tag: "Empresas", titulo: "Arquitetura & Gastronomia", desc: "Fotos que valorizam o ambiente e aumentam cliques no Google Maps." },
      { tag: "Entrega", titulo: "Galeria Digital Privada", desc: "Seleção facilitada e download em alta definição no celular ou PC." },
    ],
    depoimento: { texto: "Olhar sensível e direção super leve. As fotos ficaram simplesmente maravilhosas!", autor: "Mariana Lopes" },
    exemplo: { nome: "Lume Fotografia", cidade: "Joinville, SC", endereco: "Rua Princesa Isabel, 210", nota: "5,0", avaliacoes: "119" },
  },

  // ===================== BLOGS (2) =====================
  {
    slug: "mzt-blog-revista-editorial",
    nome: "Blog & Revista Digital · Editorial",
    categoria: "Blogs",
    estilo: "clean",
    layout: "blog",
    bg: "#ffffff",
    superficie: "#f8fafc",
    texto: "#0f172a",
    suave: "#475569",
    destaque: "#e11d48",
    destaqueTexto: "#ffffff",
    borda: "rgba(15,23,42,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Publicação & Conteúdo",
    tituloHero: "Ideias, guias práticos e tendências para quem quer se destacar.",
    subHero: "Conteúdo aprofundado, leitura agradável no celular e canal direto para parcerias e mentorias.",
    ctaTexto: "Falar com a redação",
    metricas: [
      { num: "Semanal", rotulo: "novos artigos" },
      { num: "100%", rotulo: "original" },
      { num: "Direto", rotulo: "WhatsApp" },
    ],
    cards: [
      { tag: "Guia Prático", titulo: "Como transformar visitas em clientes todos os dias", desc: "Passo a passo para estruturar presença local, conteúdo e atendimento rápido.", meta: "5 min" },
      { tag: "Tendências", titulo: "O que realmente funciona no digital em 2026", desc: "Análise direta sobre buscas locais, Google Maps e inteligência artificial.", meta: "7 min" },
      { tag: "Estudo de Caso", titulo: "Bastidores de marcas que dobraram o faturamento", desc: "Lições práticas de posicionamento visual, oferta clara e constância.", meta: "6 min" },
      { tag: "Checklist", titulo: "10 pontos essenciais antes de anunciar online", desc: "Ajuste sua página e atendimento antes de investir em tráfego.", meta: "4 min" },
    ],
    depoimento: { texto: "Leitura leve e direto ao ponto. Apliquei as dicas no mesmo dia e já tive resultado.", autor: "Thiago Nogueira" },
    exemplo: { nome: "Caderno Digital", cidade: "São Paulo, SP", endereco: "Edição Online", nota: "4,9", avaliacoes: "95" },
  },
  {
    slug: "mzt-blog-autoridade-dark",
    nome: "Newsletter & Hub de Conteúdo · Dark",
    categoria: "Blogs",
    estilo: "dark-neon",
    layout: "split",
    bg: "#090d16",
    superficie: "#111827",
    texto: "#f8fafc",
    suave: "#9ca3af",
    destaque: "#38bdf8",
    destaqueTexto: "#082f49",
    borda: "rgba(255,255,255,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Newsletter & Artigos",
    tituloHero: "Conhecimento aplicável para acelerar sua carreira e seu negócio.",
    subHero: "Artigos, análises de mercado e materiais gratuitos direto no seu WhatsApp — sem enrolação.",
    ctaTexto: "Entrar na lista VIP",
    metricas: [
      { num: "12k+", rotulo: "leitores/mês" },
      { num: "Grátis", rotulo: "guias PDF" },
      { num: "VIP", rotulo: "comunidade" },
    ],
    cards: [
      { tag: "Artigo #01", titulo: "Produtividade com IA no dia a dia", desc: "Ferramentas práticas que economizam horas toda semana." },
      { tag: "Artigo #02", titulo: "Posicionamento que gera indicações", desc: "Como ser lembrado primeiro no seu mercado local." },
      { tag: "Artigo #03", titulo: "Guia de Vendas Consultivas", desc: "Como apresentar valor sem entrar em guerra de preço." },
      { tag: "Artigo #04", titulo: "Métricas que realmente importam", desc: "Acompanhe cliques, conversas e fechamentos com clareza." },
    ],
    depoimento: { texto: "É a única newsletter que eu abro toda semana. Conteúdo prático de verdade.", autor: "Rafael Siqueira" },
    exemplo: { nome: "Pulso Estratégico", cidade: "Rio de Janeiro, RJ", endereco: "Hub Digital", nota: "5,0", avaliacoes: "132" },
  },

  // ===================== CLÍNICAS & SAÚDE (3) =====================
  {
    slug: "mzt-saude-odonto-premium",
    nome: "Clínica Odontológica · Clean Confiança",
    categoria: "Clínicas & Saúde",
    estilo: "clean",
    layout: "split",
    bg: "#f6faf9",
    superficie: "#ffffff",
    texto: "#0f2422",
    suave: "#47615e",
    destaque: "#0d9488",
    destaqueTexto: "#ffffff",
    borda: "rgba(15,36,34,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Odontologia Integrada",
    tituloHero: "Seu sorriso cuidado com tecnologia moderna, conforto e acolhimento.",
    subHero: "Avaliação detalhada, tratamentos sem pressa e equipe especializada para devolver saúde, estética e confiança.",
    ctaTexto: "Agendar avaliação",
    metricas: [
      { num: "4,9★", rotulo: "avaliações reais" },
      { num: "3D", rotulo: "escaneamento" },
      { num: "Sem dor", rotulo: "protocolo leve" },
    ],
    cards: [
      { tag: "Estética", titulo: "Clareamento & Lentes em Porcelana", desc: "Planejamento digital para um sorriso natural e harmonioso." },
      { tag: "Reabilitação", titulo: "Implantes & Próteses Modernas", desc: "Segurança mastigatória e estética com materiais de alta durabilidade." },
      { tag: "Ortodontia", titulo: "Alinhadores Transparentes", desc: "Correção discreta, confortável e previsível para adultos e jovens." },
      { tag: "Prevenção", titulo: "Check-up & Limpeza Completa", desc: "Cuidado contínuo para manter gengivas e dentes sempre saudáveis." },
    ],
    depoimento: { texto: "Ambiente super acolhedor, zero dor e explicaram cada passo do tratamento com paciência.", autor: "Patrícia Silveira" },
    exemplo: { nome: "Clínica Sorriso Vital", cidade: "Criciúma, SC", endereco: "Rua Marechal Deodoro, 340", nota: "4,9", avaliacoes: "174" },
  },
  {
    slug: "mzt-saude-clinica-medica",
    nome: "Consultório Médico · Swiss Moderno",
    categoria: "Clínicas & Saúde",
    estilo: "swiss",
    layout: "bento",
    bg: "#ffffff",
    superficie: "#f1f5f9",
    texto: "#0f172a",
    suave: "#475569",
    destaque: "#0284c7",
    destaqueTexto: "#ffffff",
    borda: "rgba(15,23,42,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Saúde & Precisão",
    tituloHero: "Atendimento humanizado com precisão clínica e agilidade no agendamento.",
    subHero: "Consultas presenciais e telemedicina com foco em prevenção, diagnóstico assertivo e qualidade de vida.",
    ctaTexto: "Marcar consulta agora",
    metricas: [
      { num: "CRM", rotulo: "especialistas" },
      { num: "Rápido", rotulo: "horários flexíveis" },
      { num: "Completo", rotulo: "exames e retorno" },
    ],
    cards: [
      { tag: "Consulta", titulo: "Avaliação Completa sem Pressa", desc: "Escuta ativa, histórico detalhado e plano terapêutico individualizado." },
      { tag: "Prevenção", titulo: "Check-up Personalizado", desc: "Monitoramento preventivo com orientação clara de resultados." },
      { tag: "Acompanhamento", titulo: "Suporte Pós-Consulta", desc: "Canal organizado pelo WhatsApp para orientações e retornos." },
      { tag: "Estrutura", titulo: "Clínica Moderna e Acessível", desc: "Localização central, estacionamento fácil e ambiente tranquilo." },
    ],
    depoimento: { texto: "Pontualidade, atenção real e explicações fáceis de entender. Recomendo!", autor: "Carlos Eduardo" },
    exemplo: { nome: "Instituto Vida Plena", cidade: "Londrina, PR", endereco: "Av. Higienópolis, 1520", nota: "4,9", avaliacoes: "230" },
  },
  {
    slug: "mzt-saude-psicologia-pastel",
    nome: "Psicologia & Terapia · Soft Pastel",
    categoria: "Clínicas & Saúde",
    estilo: "pastel",
    layout: "editorial",
    bg: "#f5f8f5",
    superficie: "#ffffff",
    texto: "#1b2a22",
    suave: "#556b5e",
    destaque: "#3f7d58",
    destaqueTexto: "#ffffff",
    borda: "rgba(27,42,34,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Acolhimento & Escuta",
    tituloHero: "Um espaço seguro para cuidar da sua saúde emocional com leveza.",
    subHero: "Atendimento psicológico presencial e online com abordagem baseada em evidências, ética e sigilo.",
    ctaTexto: "Agendar primeira sessão",
    metricas: [
      { num: "CRP", rotulo: "ativo e verificado" },
      { num: "Online", rotulo: "e presencial" },
      { num: "Sigilo", rotulo: "total" },
    ],
    cards: [
      { tag: "Individual", titulo: "Ansiedade, Estresse & Rotina", desc: "Ferramentas práticas para recuperar equilíbrio emocional e clareza." },
      { tag: "Carreira", titulo: "Burnout & Decisões Profissionais", desc: "Apoio estruturado para lidar com pressão e transições." },
      { tag: "Relações", titulo: "Autoestima & Vínculos", desc: "Autoconhecimento profundo para relações mais saudáveis." },
      { tag: "Online", titulo: "Sessões por Vídeo", desc: "Conforto e privacidade de onde você estiver, com horários flexíveis." },
    ],
    depoimento: { texto: "Me senti acolhida desde a primeira conversa. Fez toda diferença na minha rotina.", autor: "Helena Gomes" },
    exemplo: { nome: "Espaço Equilíbrio Terapia", cidade: "Porto Alegre, RS", endereco: "Moinhos de Vento", nota: "5,0", avaliacoes: "78" },
  },

  // ===================== RESTAURANTES & GASTRONOMIA (3) =====================
  {
    slug: "mzt-gastro-bistro-gourmet",
    nome: "Restaurante & Bistrô · Gourmet Elegante",
    categoria: "Restaurantes & Gastronomia",
    estilo: "quiet-luxury",
    layout: "cardapio",
    bg: "#120f0d",
    superficie: "#1c1714",
    texto: "#faf5f0",
    suave: "#c4b5a5",
    destaque: "#e07a3f",
    destaqueTexto: "#120f0d",
    borda: "rgba(250,245,240,.12)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Gastronomia & Experiências",
    tituloHero: "Ingredientes selecionados, receitas autorais e ambiente acolhedor.",
    subHero: "Reserve sua mesa ou faça seu pedido direto pelo WhatsApp com atendimento especial.",
    ctaTexto: "Reservar mesa / Pedir",
    metricas: [
      { num: "4,9★", rotulo: "no Google" },
      { num: "Ter–Dom", rotulo: "almoço e jantar" },
      { num: "Delivery", rotulo: "próprio rápido" },
    ],
    cards: [
      { tag: "Entradas", titulo: "Seleção Artesanal da Casa", desc: "Sabores frescos preparados na hora para abrir o apetite com leveza.", meta: "A partir R$ 34" },
      { tag: "Principais", titulo: "Pratos Assinados pelo Chef", desc: "Cortes nobres, massas frescas e combinações exclusivas no ponto ideal.", meta: "A partir R$ 68" },
      { tag: "Sobremesas", titulo: "Doces Clássicos & Autorais", desc: "Finalização perfeita preparada diariamente em nossa cozinha.", meta: "A partir R$ 28" },
      { tag: "Bebidas", titulo: "Carta de Vinhos & Drinks", desc: "Harmonização pensada para tornar cada encontro memorável.", meta: "Carta completa" },
    ],
    depoimento: { texto: "Comida sensacional, atendimento caloroso e ambiente lindo. Melhor jantar da cidade!", autor: "Beatriz Ramos" },
    exemplo: { nome: "Bistrô Brasa & Oliva", cidade: "Gramado, RS", endereco: "Av. Borges de Medeiros, 840", nota: "4,9", avaliacoes: "512" },
  },
  {
    slug: "mzt-gastro-burger-delivery",
    nome: "Hamburgueria & Delivery · Bold Express",
    categoria: "Restaurantes & Gastronomia",
    estilo: "dark-neon",
    layout: "cardapio",
    bg: "#0c0a09",
    superficie: "#181412",
    texto: "#ffffff",
    suave: "#a8a29e",
    destaque: "#facc15",
    destaqueTexto: "#0c0a09",
    borda: "rgba(255,255,255,.11)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Na Brasa Todo Dia",
    tituloHero: "Blend artesanal suculento, pão brioche selado e entrega quentinha.",
    subHero: "Peça direto pelo nosso WhatsApp sem taxas extras e aproveite os combos da semana.",
    ctaTexto: "Fazer pedido agora",
    metricas: [
      { num: "30 min", rotulo: "entrega média" },
      { num: "100%", rotulo: "carne fresca" },
      { num: "Combos", rotulo: "com desconto" },
    ],
    cards: [
      { tag: "Campeão", titulo: "Smash Duplo Cheddar & Bacon", desc: "Dois blends de 90g na chapa quente, cheddar cremoso e bacon crocante.", meta: "R$ 36" },
      { tag: "Artesanal", titulo: "Burger da Casa na Brasa", desc: "180g de carne nobre, queijo prato, cebola caramelizada e maionese defumada.", meta: "R$ 42" },
      { tag: "Combo", titulo: "Combo Casal + Batata Rústica", desc: "Dois burgers à escolha + porção generosa de batata + 2 bebidas.", meta: "R$ 84" },
      { tag: "Acompanhamento", titulo: "Porções & Milkshakes", desc: "Batata com cheddar e bacon, anéis de cebola e shakes artesanais.", meta: "R$ 22" },
    ],
    depoimento: { texto: "Chegou super quente, carne no ponto perfeito e a maionese da casa é viciante!", autor: "Gabriel Martins" },
    exemplo: { nome: "Forja Burger House", cidade: "Criciúma, SC", endereco: "Av. Centenário, 3210", nota: "4,8", avaliacoes: "388" },
  },
  {
    slug: "mzt-gastro-cafe-confeitaria",
    nome: "Café & Confeitaria · Warm Organic",
    categoria: "Restaurantes & Gastronomia",
    estilo: "pastel",
    layout: "split",
    bg: "#fbf6f0",
    superficie: "#ffffff",
    texto: "#2b1d14",
    suave: "#735847",
    destaque: "#b45309",
    destaqueTexto: "#ffffff",
    borda: "rgba(43,29,20,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Torrefação & Doces Finos",
    tituloHero: "Café especial moído na hora, pães de fermentação natural e bolos afetivos.",
    subHero: "Encomende kits para eventos, cafés corporativos ou passe para aproveitar nossa casa.",
    ctaTexto: "Ver cardápio & encomendas",
    metricas: [
      { num: "100%", rotulo: "arábica especial" },
      { num: "Diário", rotulo: "fornada fresca" },
      { num: "Eventos", rotulo: "sob encomenda" },
    ],
    cards: [
      { tag: "Cafeteria", titulo: "Espressos & Métodos Filtrados", desc: "Grãos selecionados de pequenos produtores com torra fresca.", meta: "R$ 12" },
      { tag: "Padaria", titulo: "Croissants & Pães Artesanais", desc: "Fermentação longa de 24h, casca crocante e miolo macio.", meta: "R$ 18" },
      { tag: "Doces", titulo: "Tortas & Bolos para Festas", desc: "Receitas clássicas com chocolate belga e frutas frescas.", meta: "Sob consulta" },
      { tag: "Empresas", titulo: "Coffee Break Corporativo", desc: "Montagem completa para reuniões e treinamentos na sua empresa.", meta: "Pacotes" },
    ],
    depoimento: { texto: "O melhor croissant e cappuccino da região. Ambiente super gostoso para trabalhar!", autor: "Clara Mendes" },
    exemplo: { nome: "Grão & Farinha Café", cidade: "Florianópolis, SC", endereco: "Lagoa da Conceição", nota: "4,9", avaliacoes: "412" },
  },

  // ===================== BELEZA & BARBEARIA (2) =====================
  {
    slug: "mzt-beleza-barbearia-gold",
    nome: "Barbearia Clássica · Dark & Ouro",
    categoria: "Beleza & Barbearia",
    estilo: "quiet-luxury",
    layout: "split",
    bg: "#0b0a09",
    superficie: "#161412",
    texto: "#fafaf9",
    suave: "#a8a29e",
    destaque: "#d4a056",
    destaqueTexto: "#0b0a09",
    borda: "rgba(212,160,86,.22)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Tradição & Estilo",
    tituloHero: "Corte preciso, barba na toalha quente e atendimento sem espera.",
    subHero: "Agende seu horário direto pelo WhatsApp e aproveite uma experiência completa de cuidado masculino.",
    ctaTexto: "Agendar horário",
    metricas: [
      { num: "4,9★", rotulo: "no Google" },
      { num: "Toalha", rotulo: "quente clássica" },
      { num: "Clube", rotulo: "planos mensais" },
    ],
    cards: [
      { tag: "Corte", titulo: "Corte Masculino & Degradê", desc: "Acabamento na navalha, visagismo e finalização com produtos premium.", meta: "R$ 55" },
      { tag: "Barba", titulo: "Barboterapia Completa", desc: "Toalha quente, óleos essenciais, alinhamento preciso e hidratação.", meta: "R$ 45" },
      { tag: "Combo", titulo: "Corte + Barba + Sobrancelha", desc: "Visual renovado em um único atendimento com condição especial.", meta: "R$ 90" },
      { tag: "Assinatura", titulo: "Clube VIP Mensal", desc: "Mantenha o corte e a barba sempre alinhados pagando valor fixo.", meta: "Mensal" },
    ],
    depoimento: { texto: "Melhor degradê da região, ambiente top, café gelado e horário respeitado!", autor: "Matheus Vieira" },
    exemplo: { nome: "Barbearia Imperial", cidade: "Blumenau, SC", endereco: "Rua 7 de Setembro, 980", nota: "4,9", avaliacoes: "294" },
  },
  {
    slug: "mzt-beleza-studio-estetica",
    nome: "Salão & Estética · Elegância Rosé",
    categoria: "Beleza & Barbearia",
    estilo: "pastel",
    layout: "editorial",
    bg: "#fdf8f6",
    superficie: "#ffffff",
    texto: "#291d1a",
    suave: "#7c6560",
    destaque: "#be6a5b",
    destaqueTexto: "#ffffff",
    borda: "rgba(41,29,26,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Beleza & Autocuidado",
    tituloHero: "Realce sua beleza natural com técnicas atuais e cuidado exclusivo.",
    subHero: "Um espaço acolhedor pensado para seu momento de bem-estar, com profissionais especialistas.",
    ctaTexto: "Reservar meu horário",
    metricas: [
      { num: "5,0★", rotulo: "avaliação" },
      { num: "Premium", rotulo: "linhas profissionais" },
      { num: "VIP", rotulo: "horário marcado" },
    ],
    cards: [
      { tag: "Cabelos", titulo: "Mechas, Cor & Tratamentos", desc: "Iluminação personalizada preservando a saúde e o brilho dos fios." },
      { tag: "Estética Facial", titulo: "Limpeza de Pele & Protocolos", desc: "Cuidados sob medida para luminosidade, firmeza e renovação." },
      { tag: "Olhar", titulo: "Design de Sobrancelhas & Cílios", desc: "Harmonização delicada respeitando o formato do seu rosto." },
      { tag: "Dia Especial", titulo: "Produção para Eventos", desc: "Maquiagem e penteado de longa duração para momentos inesquecíveis." },
    ],
    depoimento: { texto: "Saí me sentindo maravilhosa! Atendimento carinhoso, ambiente lindo e resultado impecável.", autor: "Amanda Oliveira" },
    exemplo: { nome: "Atelier Bella Vita", cidade: "Balneário Camboriú, SC", endereco: "Av. Brasil, 2450", nota: "5,0", avaliacoes: "186" },
  },

  // ===================== IMOBILIÁRIA & ARQUITETURA (2) =====================
  {
    slug: "mzt-imobiliaria-alto-padrao",
    nome: "Imobiliária · Dark Gold Alto Padrão",
    categoria: "Imobiliária & Arquitetura",
    estilo: "quiet-luxury",
    layout: "split",
    bg: "#0c1015",
    superficie: "#141b24",
    texto: "#f8fafc",
    suave: "#94a3b8",
    destaque: "#c8a46b",
    destaqueTexto: "#0c1015",
    borda: "rgba(255,255,255,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Curadoria Imobiliária",
    tituloHero: "Imóveis exclusivos e assessoria completa do primeiro contato às chaves.",
    subHero: "Selecionamos as melhores oportunidades residenciais e comerciais com segurança documental.",
    ctaTexto: "Falar com especialista",
    metricas: [
      { num: "CRECI", rotulo: "certificado" },
      { num: "100%", rotulo: "suporte jurídico" },
      { num: "Exclusivo", rotulo: "carteira selecionada" },
    ],
    cards: [
      { tag: "Compra", titulo: "Residências & Apartamentos", desc: "Opções prontas e lançamentos com excelente potencial de valorização." },
      { tag: "Investimento", titulo: "Imóveis Comerciais & Renda", desc: "Análise de retorno e localização estratégica para investidores." },
      { tag: "Venda", titulo: "Avaliação & Divulgação", desc: "Fotos profissionais e alcance qualificado para vender mais rápido." },
      { tag: "Assessoria", titulo: "Financiamento & Escritura", desc: "Acompanhamento completo até a entrega das chaves sem dor de cabeça." },
    ],
    depoimento: { texto: "Encontraram exatamente o imóvel que queríamos e cuidaram de toda a parte burocrática.", autor: "Eduardo & Larissa" },
    exemplo: { nome: "Horizonte Imóveis", cidade: "Itajaí, SC", endereco: "Av. Beira Rio, 1100", nota: "4,9", avaliacoes: "142" },
  },
  {
    slug: "mzt-arquitetura-minimal-swiss",
    nome: "Arquitetura & Interiores · Swiss Minimal",
    categoria: "Imobiliária & Arquitetura",
    estilo: "swiss",
    layout: "editorial",
    bg: "#f5f5f3",
    superficie: "#ffffff",
    texto: "#141414",
    suave: "#5c5c5c",
    destaque: "#292524",
    destaqueTexto: "#ffffff",
    borda: "rgba(20,20,20,.14)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Arquitetura Contemporânea",
    tituloHero: "Espaços funcionais, luz natural e estética pensada para durar.",
    subHero: "Projetos residenciais, comerciais e acompanhamento de obra do estudo preliminar ao mobiliário.",
    ctaTexto: "Solicitar proposta de projeto",
    metricas: [
      { num: "CAU", rotulo: "registro ativo" },
      { num: "3D", rotulo: "imagens realistas" },
      { num: "Obra", rotulo: "gestão completa" },
    ],
    cards: [
      { tag: "Residencial", titulo: "Casas & Apartamentos Autorais", desc: "Plantas inteligentes que valorizam iluminação, conforto e circulação." },
      { tag: "Comercial", titulo: "Lojas, Clínicas & Escritórios", desc: "Ambientes estratégicos que elevam a percepção de marca e encantam clientes." },
      { tag: "Interiores", titulo: "Marcenaria & Iluminação", desc: "Detalhamento completo pronto para execução sem desperdício." },
      { tag: "Turnkey", titulo: "Acompanhamento de Obra", desc: "Cronograma controlado e curadoria de fornecedores confiáveis." },
    ],
    depoimento: { texto: "O projeto da nossa clínica ficou surreal! Cada centímetro foi super bem aproveitado.", autor: "Dra. Renata Lima" },
    exemplo: { nome: "Linha Pura Arquitetura", cidade: "Florianópolis, SC", endereco: "Centro · Florianópolis", nota: "5,0", avaliacoes: "69" },
  },

  // ===================== CONTABILIDADE & FINANÇAS (1) =====================
  {
    slug: "mzt-contabilidade-consultiva",
    nome: "Contabilidade Digital · Clean Executivo",
    categoria: "Contabilidade & Finanças",
    estilo: "clean",
    layout: "split",
    bg: "#f8fafc",
    superficie: "#ffffff",
    texto: "#0f172a",
    suave: "#475569",
    destaque: "#0f766e",
    destaqueTexto: "#ffffff",
    borda: "rgba(15,23,42,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Contabilidade Consultiva",
    tituloHero: "Pague o menor imposto dentro da lei e tenha paz com o seu CNPJ.",
    subHero: "Abertura grátis, planejamento tributário inteligente e atendimento humano direto no WhatsApp.",
    ctaTexto: "Falar com contador",
    metricas: [
      { num: "CRC", rotulo: "equipe sênior" },
      { num: "0%", rotulo: "burocracia" },
      { num: "Economia", rotulo: "tributária real" },
    ],
    cards: [
      { tag: "Abertura", titulo: "Abertura & Migração de CNPJ", desc: "Escolha do CNAE e regime tributário mais econômico para sua atividade." },
      { tag: "Mensal", titulo: "Fiscal, Folha & Impostos em Dia", desc: "Guias enviadas no prazo com aviso antecipado no WhatsApp." },
      { tag: "Estratégia", titulo: "Planejamento Tributário", desc: "Revisão periódica entre Simples Nacional e Lucro Presumido." },
      { tag: "BPO", titulo: "Gestão Financeira Terceirizada", desc: "Fluxo de caixa e DRE mensal claros para tomar decisões seguras." },
    ],
    depoimento: { texto: "Migrei minha clínica e reduzi os impostos logo no segundo mês. Atendimento nota 10!", autor: "Dr. Fábio Nery" },
    exemplo: { nome: "Exata Contabilidade", cidade: "Criciúma, SC", endereco: "Rua Coronel Pedro Benedet, 190", nota: "4,9", avaliacoes: "154" },
  },

  // ===================== FITNESS & ACADEMIA (2) =====================
  {
    slug: "mzt-fitness-academia-neon",
    nome: "Academia & Cross · Dark Energia",
    categoria: "Fitness & Academia",
    estilo: "dark-neon",
    layout: "split",
    bg: "#07090b",
    superficie: "#11161c",
    texto: "#f8fafc",
    suave: "#94a3b8",
    destaque: "#84cc16",
    destaqueTexto: "#0a0f05",
    borda: "rgba(132,204,22,.22)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Performance & Saúde",
    tituloHero: "Treino inteligente, estrutura completa e acompanhamento de verdade.",
    subHero: "Agende sua aula experimental gratuita pelo WhatsApp e conheça nossos planos sem fidelidade.",
    ctaTexto: "Agendar aula grátis",
    metricas: [
      { num: "06h–22h", rotulo: "horário amplo" },
      { num: "CREF", rotulo: "professores presentes" },
      { num: "Grátis", rotulo: "avaliação física" },
    ],
    cards: [
      { tag: "Musculação", titulo: "Equipamentos de Última Geração", desc: "Treino periodizado por objetivo: hipertrofia, emagrecimento ou saúde." },
      { tag: "Coletivas", titulo: "Funcional, Spinning & Mobilidade", desc: "Turmas energéticas que mantêm sua constância lá em cima." },
      { tag: "Personal", titulo: "Acompanhamento Individual", desc: "Ajuste postural e evolução medida a cada 30 dias." },
      { tag: "Planos", titulo: "Mensal, Trimestral & Anual", desc: "Condições acessíveis com descontos para casais e famílias." },
    ],
    depoimento: { texto: "Professores realmente acompanham o treino e os aparelhos são novíssimos!", autor: "Diego Santos" },
    exemplo: { nome: "Pulse Fit Academia", cidade: "Tubarão, SC", endereco: "Av. Patrício Lima, 640", nota: "4,9", avaliacoes: "320" },
  },
  {
    slug: "mzt-fitness-pilates-pastel",
    nome: "Studio de Pilates & Yoga · Soft Calm",
    categoria: "Fitness & Academia",
    estilo: "pastel",
    layout: "editorial",
    bg: "#f7f5f2",
    superficie: "#ffffff",
    texto: "#26231f",
    suave: "#6f685f",
    destaque: "#7c9070",
    destaqueTexto: "#ffffff",
    borda: "rgba(38,35,31,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Corpo, Postura & Mente",
    tituloHero: "Alívio de dores, postura firme e fortalecimento em turmas reduzidas.",
    subHero: "Aulas conduzidas por fisioterapeutas com atenção individualizada em um studio silencioso e acolhedor.",
    ctaTexto: "Experimentar uma aula",
    metricas: [
      { num: "3 alunos", rotulo: "máximo por turma" },
      { num: "Fisio", rotulo: "acompanhamento" },
      { num: "5,0★", rotulo: "no Google" },
    ],
    cards: [
      { tag: "Clínico", titulo: "Pilates para Coluna & Dores", desc: "Fortalecimento seguro para hérnia, lombar e reabilitação postural." },
      { tag: "Bem-estar", titulo: "Pilates Contemporâneo", desc: "Tonificação, flexibilidade e consciência corporal sem impacto." },
      { tag: "Especial", titulo: "Gestantes & Terceira Idade", desc: "Protocolos suaves adaptados para cada fase da vida." },
      { tag: "Mente", titulo: "Respiração & Alongamento", desc: "Redução de estresse e melhora imediata da qualidade do sono." },
    ],
    depoimento: { texto: "Minhas dores nas costas desapareceram no primeiro mês. Studio maravilhoso!", autor: "Sônia Martins" },
    exemplo: { nome: "Studio Alma Pilates", cidade: "Joinville, SC", endereco: "América · Joinville", nota: "5,0", avaliacoes: "145" },
  },

  // ===================== EDUCAÇÃO & CURSOS (1) =====================
  {
    slug: "mzt-educacao-escola-cursos",
    nome: "Escola, Idiomas & Cursos · Moderno Clean",
    categoria: "Educação & Cursos",
    estilo: "playful",
    layout: "split",
    bg: "#f8faff",
    superficie: "#ffffff",
    texto: "#0f172a",
    suave: "#475569",
    destaque: "#4f46e5",
    destaqueTexto: "#ffffff",
    borda: "rgba(79,70,229,.14)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Matrículas Abertas",
    tituloHero: "Aprendizado prático com método moderno e professores apaixonados.",
    subHero: "Turmas presenciais e ao vivo online com certificado, material incluso e aula demonstrativa gratuita.",
    ctaTexto: "Agendar aula experimental",
    metricas: [
      { num: "96%", rotulo: "aprovação" },
      { num: "Turmas", rotulo: "reduzidas" },
      { num: "Certificado", rotulo: "reconhecido" },
    ],
    cards: [
      { tag: "Método", titulo: "Aulas 100% Práticas", desc: "Foco total em aplicação real desde a primeira semana." },
      { tag: "Flexível", titulo: "Presencial ou Ao Vivo Online", desc: "Escolha o formato ideal para sua rotina de estudos ou trabalho." },
      { tag: "Suporte", titulo: "Plantão de Dúvidas", desc: "Acompanhamento próximo do professor para ninguém ficar para trás." },
      { tag: "Condição", titulo: "Bolsa & Plano Família", desc: "Condições facilitadas para matrículas antecipadas." },
    ],
    depoimento: { texto: "Em 6 meses evoluí mais do que em 3 anos de cursos tradicionais!", autor: "Pedro Henrique" },
    exemplo: { nome: "Instituto Fluir Educação", cidade: "Curitiba, PR", endereco: "Água Verde · Curitiba", nota: "4,9", avaliacoes: "218" },
  },

  // ===================== EVENTOS & FOTOGRAFIA (1) =====================
  {
    slug: "mzt-eventos-producao-glass",
    nome: "Eventos, Buffets & Produtoras · Glass Dark",
    categoria: "Eventos & Fotografia",
    estilo: "glass",
    layout: "editorial",
    bg: "#09080f",
    superficie: "#151221",
    texto: "#f8fafc",
    suave: "#a5a3b8",
    destaque: "#ec4899",
    destaqueTexto: "#ffffff",
    borda: "rgba(255,255,255,.12)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Experiências Inesquecíveis",
    tituloHero: "Planejamento impecável para casamentos, festas e eventos corporativos.",
    subHero: "Do conceito à execução final, cuidamos de cada detalhe para você aproveitar o momento sem preocupações.",
    ctaTexto: "Solicitar orçamento da data",
    metricas: [
      { num: "450+", rotulo: "eventos realizados" },
      { num: "Equipe", rotulo: "completa própria" },
      { num: "5,0★", rotulo: "avaliações" },
    ],
    cards: [
      { tag: "Social", titulo: "Casamentos & 15 Anos", desc: "Decoração cenográfica, iluminação e cerimonial sincronizado." },
      { tag: "Empresarial", titulo: "Convenções & Lançamentos", desc: "Estrutura audiovisual, palco, buffet e recepção executiva." },
      { tag: "Gastronomia", titulo: "Buffet & Open Bar Premium", desc: "Cardápios personalizados com apresentação impecável." },
      { tag: "Registro", titulo: "Foto & Filme Cinematográfico", desc: "Memórias eternizadas com edição autoral." },
    ],
    depoimento: { texto: "Nosso casamento parecia cena de filme! Todos os convidados elogiaram.", autor: "Lucas & Marina" },
    exemplo: { nome: "Atelier Lumière Eventos", cidade: "Balneário Camboriú, SC", endereco: "Av. Atlântica, 3100", nota: "5,0", avaliacoes: "173" },
  },

  // ===================== HOTELARIA & TURISMO (1) =====================
  {
    slug: "mzt-hotelaria-pousada-charme",
    nome: "Hotel, Pousada & Turismo · Quiet Luxury",
    categoria: "Hotelaria & Turismo",
    estilo: "quiet-luxury",
    layout: "split",
    bg: "#faf7f2",
    superficie: "#ffffff",
    texto: "#1f1d1a",
    suave: "#665f56",
    destaque: "#0f766e",
    destaqueTexto: "#ffffff",
    borda: "rgba(31,29,26,.1)",
    fonteTitulo: "'Playfair Display',Georgia,serif",
    seloHero: "Hospedagem & Refúgio",
    tituloHero: "Conforto, natureza e hospitalidade com a melhor tarifa direta.",
    subHero: "Reserve direto pelo WhatsApp sem taxas de plataformas e ganhe mimos exclusivos na sua estadia.",
    ctaTexto: "Consultar disponibilidade",
    metricas: [
      { num: "4,9★", rotulo: "hóspedes felizes" },
      { num: "Direto", rotulo: "menor tarifa" },
      { num: "Café", rotulo: "artesanal incluso" },
    ],
    cards: [
      { tag: "Suítes", titulo: "Acomodações com Vista & Conforto", desc: "Enxoval 400 fios, climatização silenciosa e Wi-Fi de alta velocidade." },
      { tag: "Gastronomia", titulo: "Café da Manhã Colonial", desc: "Frutas frescas, pães quentinhos e receitas regionais preparadas na hora." },
      { tag: "Lazer", titulo: "Piscina, Spa & Experiências", desc: "Roteiros exclusivos pela região indicados pela nossa equipe." },
      { tag: "Vantagem", titulo: "Reserva Direta sem Taxas", desc: "Check-in facilitado e condição especial para estadias prolongadas." },
    ],
    depoimento: { texto: "Lugar mágico, limpeza impecável e café da manhã dos deuses! Voltaremos com certeza.", autor: "Roberto & Cláudia" },
    exemplo: { nome: "Pousada Mirante do Vale", cidade: "Urubici, SC", endereco: "Estrada Geral da Serra", nota: "4,9", avaliacoes: "340" },
  },

  // ===================== PET SHOP & VETERINÁRIA (1) =====================
  {
    slug: "mzt-pet-vet-carinho",
    nome: "Pet Shop & Veterinária · Playful Acolhedor",
    categoria: "Pet Shop & Veterinária",
    estilo: "playful",
    layout: "split",
    bg: "#fffbf5",
    superficie: "#ffffff",
    texto: "#1c1917",
    suave: "#57534e",
    destaque: "#f97316",
    destaqueTexto: "#ffffff",
    borda: "rgba(28,25,23,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Cuidado & Carinho",
    tituloHero: "Tudo que seu pet merece: saúde, banho relaxante e muito amor.",
    subHero: "Equipe apaixonada por animais, estrutura segura e agendamento rápido pelo WhatsApp.",
    ctaTexto: "Agendar banho ou consulta",
    metricas: [
      { num: "4,9★", rotulo: "tutores felizes" },
      { num: "Vet", rotulo: "clínica e vacinas" },
      { num: "Táxi Pet", rotulo: "busca e entrega" },
    ],
    cards: [
      { tag: "Estética", titulo: "Banho & Tosa sem Estresse", desc: "Produtos hipoalergênicos, água morninha e manejo super cuidadoso." },
      { tag: "Saúde", titulo: "Consultas & Vacinação", desc: "Atendimento veterinário preventivo e acompanhamento completo." },
      { tag: "Loja", titulo: "Rações & Acessórios", desc: "As melhores marcas com entrega rápida na sua casa." },
      { tag: "Comodidade", titulo: "Pacotes Mensais + Táxi Pet", desc: "Economia nos banhos semanais com busca agendada." },
    ],
    depoimento: { texto: "Meu cachorro entra abanando o rabo e volta super cheiroso! Equipe maravilhosa.", autor: "Renata Souza" },
    exemplo: { nome: "Mundo Patas Pet & Vet", cidade: "Criciúma, SC", endereco: "Rua São José, 610", nota: "4,9", avaliacoes: "265" },
  },

  // ===================== AUTOMOTIVO & MECÂNICA (1) =====================
  {
    slug: "mzt-automotivo-garagem-pro",
    nome: "Oficina & Estética Automotiva · Dark Pro",
    categoria: "Automotivo & Mecânica",
    estilo: "dark-neon",
    layout: "bento",
    bg: "#090b0f",
    superficie: "#131720",
    texto: "#f8fafc",
    suave: "#94a3b8",
    destaque: "#ef4444",
    destaqueTexto: "#ffffff",
    borda: "rgba(255,255,255,.1)",
    fonteTitulo: "'Space Grotesk',Inter,sans-serif",
    seloHero: "Centro Automotivo",
    tituloHero: "Diagnóstico preciso, transparência total e cuidado de concessionária.",
    subHero: "Revisão preventiva, mecânica especializada e estética automotiva com fotos enviadas no seu WhatsApp.",
    ctaTexto: "Agendar revisão",
    metricas: [
      { num: "Scanner", rotulo: "diagnóstico digital" },
      { num: "Garantia", rotulo: "peças e serviço" },
      { num: "Fotos", rotulo: "etapas no WhatsApp" },
    ],
    cards: [
      { tag: "Destaque", titulo: "Revisão Completa & Diagnóstico Eletrônico", desc: "Check-list de 40 itens com orçamento detalhado antes de qualquer troca." },
      { tag: "Mecânica", titulo: "Freios, Suspensão & Motor", desc: "Peças originais e mão de obra especializada para nacionais e importados." },
      { tag: "Estética", titulo: "Polimento & Vitrificação", desc: "Proteção de pintura e higienização interna com acabamento impecável." },
      { tag: "Agilidade", titulo: "Troca de Óleo Expressa", desc: "Atendimento com hora marcada para você não perder o dia." },
    ],
    depoimento: { texto: "Honestidade rara hoje em dia! Mostraram tudo por vídeo e entregaram no prazo.", autor: "Marcelo Teixeira" },
    exemplo: { nome: "Apex Auto Center", cidade: "Tubarão, SC", endereco: "Av. Marcolino Martins Cabral, 1450", nota: "4,9", avaliacoes: "198" },
  },
];

export const MODELOS_MODERNOS: ModeloModernoDef[] = DEFINICOES.map((t) => ({
  slug: t.slug,
  nome: t.nome,
  categoria: t.categoria,
  exemplo: t.exemplo,
  html: montarHtmlModerno(t),
}));
