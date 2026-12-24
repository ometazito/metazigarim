/**
 * Diagnóstico completo de presença digital (HTML pronto para web, compartilhamento e PDF via Ctrl+P).
 * Baseado nos critérios de presença local no Google, avaliações, site próprio, Instagram e buscas por IA.
 */
import { classificarSite, type TipoSite } from "@/lib/inteligencia";

const RED = "#d7141f";
const INK = "#111318";
const OK = "#16a34a";
const WARN = "#f59e0b";
const BAD = "#dc2626";

export type DadosDiagnostico = {
  id: string;
  nome: string;
  categoria?: string | null;
  cidade?: string | null;
  endereco?: string | null;
  site?: string | null;
  instagram?: string | null;
  whatsapp?: string | null;
  telefone?: string | null;
  nota?: number | null;
  avaliacoes: number;
  foto?: string | null;
  temHorarios: boolean;
  temDescricao: boolean;
  concorrentes: { id: string; nome: string; nota: number; avaliacoes: number }[];
  nomeAgencia?: string;
  origemPublica?: string;
};

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));

function statusNota(v: number): [string, string] {
  return v >= 75 ? ["Bom", OK] : v >= 45 ? ["Atenção", WARN] : ["Crítico", BAD];
}

function calcularAreas(d: DadosDiagnostico) {
  const rating = d.nota ?? 0;
  const reviews = d.avaliacoes ?? 0;
  const kind: TipoSite = classificarSite(d.site);
  const insta = Boolean(d.instagram?.trim()) || kind === "rede social";
  const hours = d.temHorarios;
  const photo = Boolean(d.foto);
  const desc = d.temDescricao;
  const textoCat = `${d.categoria ?? ""} ${d.nome}`;
  const food = /restaur|hamburg|burger|pizz|lanch|bar|caf|padaria|confeit|sorvet|a[cç]a[ií]|sushi|churras|delivery|comida|pastel|marmit/i.test(textoCat);
  const delivery = /delivery|entrega/i.test(textoCat) || kind === "plataforma";

  const g = 100 - (photo ? 0 : 25) - (hours ? 0 : 20) - (insta ? 0 : 25) - (desc ? 0 : 15);
  const av = reviews
    ? clamp(Math.round(clamp(((rating - 3) / 2) * 60, 0, 60) + clamp((Math.log10(reviews + 1) / Math.log10(500)) * 40, 0, 40)))
    : 5;
  const st = kind === "próprio" ? 100 : kind === "plataforma" ? 40 : kind === "rede social" ? 25 : 0;
  const ig = insta ? 100 : 0;
  const ia = clamp(
    (kind === "próprio" ? 40 : kind !== "nenhum" ? 10 : 0) +
      (reviews >= 100 ? 30 : reviews >= 30 ? 15 : 0) +
      (desc || d.categoria ? 15 : 0) +
      (hours ? 15 : 0),
  );

  const filtrar = (lst: (string | null | false)[]) => lst.filter((x): x is string => Boolean(x));

  const areas = [
    {
      key: "google",
      nome: "Perfil no Google",
      nota: clamp(g),
      vimos: filtrar([
        photo ? "Tem foto de capa identificada" : "Sem fotos registradas no perfil",
        hours ? "Horário de funcionamento identificado" : "Horário de funcionamento não preenchido/capturado",
        insta ? "Instagram encontrado" : "Instagram não conectado ao perfil",
        desc ? "Descrição/sobre preenchidos" : "Falta descrição estratégica com palavras-chave locais",
      ]),
      fazer: filtrar([
        !photo && `Subir fotos reais e recentes ${food ? "dos pratos, do ambiente e do cardápio" : "da fachada, equipe e serviços"}`,
        !hours && "Preencher todos os horários de funcionamento, inclusive feriados",
        !insta && "Conectar o Instagram oficial no perfil do Google Meu Negócio",
        !desc && "Escrever uma descrição clara usando os termos que clientes da região pesquisam",
        "Publicar atualizações/fotos toda semana — o Google prioriza perfis ativos",
      ]),
    },
    {
      key: "avaliacoes",
      nome: "Avaliações e reputação",
      nota: av,
      vimos: [reviews ? `${reviews} avaliações com nota ${rating.toFixed(1).replace(".", ",")}` : "Nenhuma avaliação encontrada no Google"],
      fazer: filtrar([
        (rating < 4.5 || reviews < 100) && "Colocar QR code no balcão/recepção para o cliente avaliar em 10 segundos após o atendimento",
        delivery && "Enviar mensagem automática pedindo avaliação no Google após cada pedido",
        "Responder 100% das avaliações (positivas e negativas) com palavras-chave do seu serviço",
        "Criar rotina semanal para manter fluxo constante de avaliações novas",
      ]),
    },
    {
      key: "site",
      nome: "Site próprio",
      nota: st,
      vimos: [
        kind === "próprio"
          ? "Tem site próprio configurado"
          : kind === "plataforma"
            ? "Depende de link de plataforma ou agregador de terceiros"
            : kind === "rede social"
              ? "O link do Google leva apenas para rede social"
              : "Não possui site próprio no Google",
      ],
      fazer: filtrar([
        kind !== "próprio"
          ? `Publicar um site próprio rápido no celular, com ${food ? "cardápio, fotos e pedido direto" : "serviços claros, provas sociais e botão direto de WhatsApp"}`
          : "Otimizar velocidade no celular, botão de WhatsApp acima da dobra e SEO local",
        "Conectar o endereço do site oficial no Google Meu Negócio e na bio do Instagram",
        "Usar títulos com o nome do serviço + cidade/bairro para ranquear no Google",
      ]),
    },
    {
      key: "instagram",
      nome: "Instagram",
      nota: ig,
      vimos: [insta ? "Instagram vinculado ao negócio" : "Não encontramos o Instagram conectado ao perfil do Google"],
      fazer: filtrar([
        !insta ? "Vincular o Instagram ao perfil do Google e ao site próprio" : "Manter a bio clara com cidade, diferencial e link direto para WhatsApp/site",
        `Publicar semanalmente fotos reais ${food ? "dos pratos e bastidores" : "do trabalho e resultados"} + depoimentos`,
      ]),
    },
    {
      key: "ia",
      nome: "ChatGPT e buscas por IA",
      nota: ia,
      vimos: ["Buscadores de IA (ChatGPT, Google AI, Perplexity) recomendam negócios com site estruturado, boas avaliações e dados consistentes"],
      fazer: [
        "Ter site próprio com perguntas frequentes (FAQ), serviços e cidade bem estruturados",
        "Aumentar volume de avaliações recentes com nota acima de 4,5",
        "Manter nome, endereço, telefone e horários idênticos no Google, site e Instagram",
      ],
    },
  ];

  const pesos: Record<string, number> = { google: 25, avaliacoes: 25, site: 20, instagram: 15, ia: 15 };
  const total = Math.round(areas.reduce((acc, a) => acc + a.nota * (pesos[a.key] ?? 0), 0) / 100);
  return { areas, total, food, delivery, kind, insta };
}

function svgGauge(v: number): string {
  const [lbl, col] = statusNota(v);
  const a = Math.PI * (1 - v / 100);
  const x = 150 + 110 * Math.cos(a);
  const y = 140 - 110 * Math.sin(a);
  return `<svg viewBox="0 0 300 175" class="gauge"><path d="M40 140 A110 110 0 0 1 260 140" fill="none" stroke="#eceef3" stroke-width="22" stroke-linecap="round"/>
<path d="M40 140 A110 110 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${col}" stroke-width="22" stroke-linecap="round"/>
<text x="150" y="128" text-anchor="middle" font-size="54" font-weight="800" fill="${INK}">${v}</text>
<text x="150" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="${col}">${lbl.toUpperCase()}</text></svg>`;
}

function svgBarras(areas: { nome: string; nota: number }[]): string {
  const rows = areas.map((a, k) => {
    const [, col] = statusNota(a.nota);
    const y = k * 46;
    const w = Math.max(6, 4.2 * a.nota);
    return `<text x="0" y="${y + 17}" font-size="14" font-weight="600" fill="${INK}">${esc(a.nome)}</text>
<rect x="0" y="${y + 24}" width="420" height="12" rx="6" fill="#eceef3"/><rect x="0" y="${y + 24}" width="${w.toFixed(0)}" height="12" rx="6" fill="${col}"/>
<text x="440" y="${y + 35}" font-size="14" font-weight="800" fill="${col}">${a.nota}</text>`;
  });
  return `<svg viewBox="0 0 480 ${areas.length * 46}" class="bars">${rows.join("")}</svg>`;
}

function svgComparativo(me: number, avg: number, lead: number, rotulo: string, fmt: (v: number) => string, maxv?: number): string {
  const vals: [string, number, string][] = [
    ["Vocês", me, RED],
    ["Média da região", avg, "#9aa1b2"],
    ["Líder", lead, INK],
  ];
  const mx = maxv ?? Math.max(1, ...vals.map(([, v]) => v));
  const rows = vals.map(([n, v, c], k) => {
    const y = k * 34;
    const w = Math.max(4, (300 * (v || 0)) / mx);
    return `<text x="0" y="${y + 20}" font-size="13" fill="#5b6273">${n}</text>
<rect x="120" y="${y + 7}" width="${w.toFixed(0)}" height="18" rx="5" fill="${c}"/><text x="${(128 + w).toFixed(0)}" y="${y + 21}" font-size="13" font-weight="800" fill="${INK}">${esc(fmt(v))}</text>`;
  });
  return `<div class="cmp"><h4>${esc(rotulo)}</h4><svg viewBox="0 0 480 104">${rows.join("")}</svg></div>`;
}

export function renderizarDiagnosticoHtml(d: DadosDiagnostico): string {
  const { areas, total, food, delivery, kind, insta } = calcularAreas(d);
  const rating = d.nota ?? 0;
  const reviews = d.avaliacoes ?? 0;
  const hoje = new Intl.DateTimeFormat("pt-BR").format(new Date());
  const agencia = d.nomeAgencia || "Diagnóstico Digital";

  const forca = (x: { nota: number; avaliacoes: number }) => (x.nota || 0) * Math.log10((x.avaliacoes || 0) + 1);
  let cmpHtml = "";
  let rankHtml = "";

  if (d.concorrentes.length >= 3) {
    const avgR = d.concorrentes.reduce((s, p) => s + p.avaliacoes, 0) / d.concorrentes.length;
    const avgN = d.concorrentes.reduce((s, p) => s + p.nota, 0) / d.concorrentes.length;
    const lider = [...d.concorrentes].sort((a, b) => forca(b) - forca(a))[0]!;
    const jaIncluso = d.concorrentes.some((p) => p.id === d.id);
    const todos = jaIncluso
      ? [...d.concorrentes].sort((a, b) => forca(b) - forca(a))
      : [...d.concorrentes, { id: d.id, nome: d.nome, nota: rating, avaliacoes: reviews }].sort((a, b) => forca(b) - forca(a));
    const pos = todos.findIndex((p) => p.id === d.id) + 1;
    const nfmt = (v: number) => (v || 0).toFixed(1).replace(".", ",");
    cmpHtml =
      svgComparativo(reviews, Math.round(avgR), lider.avaliacoes, "Quantidade de avaliações no Google", (v) => String(Math.round(v))) +
      svgComparativo(rating, avgN, lider.nota, "Nota no Google", nfmt, 5);
    if (pos > 0) {
      rankHtml = `<div class="rank"><div class="pos">#${pos}</div><div><b>de ${todos.length} ${esc((d.categoria || "negócios").toLowerCase())} analisados${d.cidade ? ` em ${esc(d.cidade)}` : ""}</b><p>Posição pela força no Google (nota combinada com volume de avaliações). O líder atual é <b>${esc(lider.nome)}</b>.</p></div></div>`;
    }
  }

  const checks: [string, boolean][] = [
    ["Fotos no perfil", Boolean(d.foto)],
    ["Horário preenchido", d.temHorarios],
    ["Site próprio", kind === "próprio"],
    ["Instagram conectado", insta],
    ["Mais de 100 avaliações", reviews >= 100],
    ["Nota 4,5 ou mais", rating >= 4.5],
    ["WhatsApp / Telefone ativo", Boolean(d.whatsapp || d.telefone)],
  ];

  const resumo =
    `Analisamos a presença digital de ${d.nome} com base nos dados públicos do Google. ` +
    (rating >= 4.5 && reviews >= 50 ? "A base é forte e o público aprova o trabalho de vocês. " : "") +
    `Abaixo está o compilado completo do que já funciona e o que falta implementar para captar mais clientes no Google e no ChatGPT.`;

  const plano = [
    "Semana 1: completar e otimizar o perfil do Google (fotos reais, horários, descrição com palavras-chave e Instagram vinculado).",
    `Semana 2: iniciar rotina de captação de novas avaliações no Google com QR code${delivery ? " e pedido automático pós-venda" : ""}.`,
    `Semana 3: colocar no ar o site próprio rápido para celular conectado ao Google, com ${food ? "cardápio e pedido direto" : "serviços, provas sociais e botão de WhatsApp"}.`,
    "Semana 4: manter postagens semanais no Google e Instagram e medir cliques no WhatsApp, rotas e ligações.",
  ];

  const areasHtml = areas
    .map((a) => {
      const [lbl, col] = statusNota(a.nota);
      return `<div class="area"><div class="ah"><h3>${esc(a.nome)}</h3><span class="pill" style="background:${col}">${lbl} · ${a.nota}</span></div>
<div class="cols"><div><h5>O que vimos</h5><ul>${a.vimos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
<div><h5>O que falta implementar</h5><ul class="do">${a.fazer.slice(0, 4).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div></div>`;
    })
    .join("");

  const thumbUrl = d.foto && (d.foto.startsWith("https://") || d.foto.startsWith("/p/midia/")) ? d.foto : "";

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Diagnóstico · ${esc(d.nome)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:${INK};background:#f3f4f7;line-height:1.5}
.barra-acoes{max-width:820px;margin:14px auto 0;padding:0 12px;display:flex;justify-content:flex-end;gap:8px}
.barra-acoes button{border:1px solid #d5d9e2;background:#fff;color:${INK};font-weight:700;font-size:13px;padding:8px 14px;border-radius:10px;cursor:pointer}
.barra-acoes button.prim{background:${INK};color:#fff;border-color:${INK}}
.page{max-width:820px;margin:12px auto 32px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(17,19,24,.08)}
.top{display:flex;justify-content:space-between;align-items:center;padding:22px 36px;border-bottom:4px solid ${RED}}
.top .by{text-align:right;font-size:12px;color:#5b6273}.top .by b{display:block;color:${INK};font-size:14px}
.hero{padding:34px 36px 24px;display:grid;grid-template-columns:1fr 290px;gap:24px;align-items:center;background:linear-gradient(135deg,#fff 55%,#fff1f1)}
.tag{display:inline-block;background:${RED};color:#fff;font-size:11px;font-weight:800;letter-spacing:.14em;padding:5px 10px;border-radius:99px;text-transform:uppercase}
h1{font-size:32px;line-height:1.12;font-weight:900;margin:12px 0 6px;letter-spacing:-.02em;overflow-wrap:break-word}.sub{color:#5b6273;font-size:14px}
.hero .ph{width:74px;height:74px;border-radius:16px;background:#eee center/cover;margin-bottom:12px;border:3px solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.12)}
.gauge{width:100%}.gcap{text-align:center;font-size:12px;color:#5b6273;margin-top:-6px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
section{padding:26px 36px;border-top:1px solid #eceef3}h2{font-size:20px;font-weight:900;margin-bottom:12px;letter-spacing:-.01em}
h2 small{display:block;font-size:12px;color:${RED};letter-spacing:.14em;text-transform:uppercase;font-weight:800;margin-bottom:2px}
.resumo{font-size:15px;color:#2b303b}
.checks{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin-top:14px}
.chk{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;background:#f6f7fa;font-size:13.5px;font-weight:600}
.chk i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;color:#fff;font-style:normal;font-size:13px;font-weight:900;flex:none}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}.bars{width:100%}
.cmp h4{font-size:13px;color:#5b6273;font-weight:700;margin-bottom:6px}.cmp svg{width:100%}.cmp+.cmp{margin-top:14px}
.rank{display:flex;gap:16px;align-items:center;margin-top:16px;padding:14px 16px;border-radius:14px;background:${INK};color:#fff}
.rank .pos{font-size:38px;font-weight:900;color:#fff;background:${RED};border-radius:12px;padding:4px 14px}.rank p{font-size:13px;color:#c8ccd6}
.area{border:1px solid #eceef3;border-radius:16px;padding:16px 18px;margin-bottom:12px;break-inside:avoid}
.ah{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}.ah h3{font-size:16px;font-weight:800}
.pill{color:#fff;font-size:11.5px;font-weight:800;padding:4px 10px;border-radius:99px;white-space:nowrap}
.cols{display:grid;grid-template-columns:1fr 1.2fr;gap:18px}h5{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#8a90a0;margin-bottom:6px}
ul{list-style:none;font-size:13.5px}li{padding:3px 0 3px 18px;position:relative}li:before{content:"•";position:absolute;left:4px;color:#9aa1b2}
ul.do li:before{content:"→";color:${RED};font-weight:900;left:0}
.why{background:${INK};color:#fff}.why h2{color:#fff}.why p{color:#d4d7df;font-size:14.5px}
.plan li{padding:8px 0 8px 34px;border-bottom:1px dashed #e3e5ea;font-size:14px}.plan li:before{content:counter(s);counter-increment:s;left:0;top:7px;width:24px;height:24px;border-radius:50%;background:${RED};color:#fff;display:grid;place-items:center;font-size:12px;font-weight:800}
.plan{counter-reset:s}
footer{padding:18px 36px;font-size:11.5px;color:#8a90a0;text-align:center;border-top:1px solid #eceef3}
@media (max-width:700px){.hero,.grid2,.cols{grid-template-columns:1fr}h1{font-size:26px}.top,.hero,section{padding-left:18px;padding-right:18px}}
@page{size:A4;margin:0}@media print{.barra-acoes{display:none}body{background:#fff}.page{max-width:none;margin:0;border-radius:0;box-shadow:none}section,.area{break-inside:avoid}}
</style></head><body>
<div class="barra-acoes"><button type="button" class="prim" onclick="window.print()">Salvar PDF / Imprimir</button></div>
<div class="page">
<div class="top"><b>${esc(agencia.toUpperCase())}</b><div class="by"><b>${esc(agencia)}</b>${esc(d.cidade ?? "")}${d.cidade ? " · " : ""}${hoje}</div></div>
<div class="hero"><div>${thumbUrl ? `<div class="ph" style="background-image:url('${esc(thumbUrl)}')"></div>` : ""}<span class="tag">Diagnóstico gratuito</span>
<h1>${esc(d.nome)}</h1><p class="sub">${esc(d.categoria ?? "")}${d.cidade ? ` · ${esc(d.cidade)}` : ""}<br>Compilado completo de presença digital no Google e na IA</p></div>
<div>${svgGauge(total)}<div class="gcap">Nota de presença digital</div></div></div>
<section><h2><small>Resumo</small>O que encontramos</h2><p class="resumo">${esc(resumo)}</p>
<div class="checks">${checks.map(([n, ok]) => `<div class="chk"><i style="background:${ok ? OK : BAD}">${ok ? "✓" : "✕"}</i>${esc(n)}</div>`).join("")}</div></section>
<section><div class="grid2"><div><h2><small>Raio X</small>Nota por área</h2>${svgBarras(areas)}</div>
<div><h2><small>Concorrência</small>Vocês x região</h2>${cmpHtml || '<p class="sub">Busque mais negócios desta categoria e cidade no Rastro para liberar o comparativo regional.</p>'}</div></div>${rankHtml}</section>
<section class="why"><h2><small style="color:#ff8a90">Por que agir agora</small>A busca mudou</h2><p>Cada vez mais clientes escolhem ${food ? "onde comer" : "quem contratar"} direto pelo Google Maps e pelo ChatGPT. Negócios com site próprio rápido, perfil completo e volume alto de avaliações aparecem primeiro e fecham antes da concorrência.</p></section>
<section><h2><small>Ponto a ponto</small>O que falta implementar</h2>${areasHtml}</section>
<section><h2><small>Primeiros 30 dias</small>Plano de ação sugerido</h2><ul class="plan">${plano.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
<footer>Diagnóstico gerado em ${hoje} com base em dados públicos do Google. Os indicadores podem variar conforme novas buscas e atualizações do perfil.</footer>
</div></body></html>`;
}
