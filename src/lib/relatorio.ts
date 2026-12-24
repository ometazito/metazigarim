/**
 * Relatório Mensal de Resultados do Site: pronto para enviar ao cliente no fim do mês
 * (link compartilhável, botão "Copiar resumo para WhatsApp" e PDF via Ctrl+P).
 */
import "server-only";

import { configGeral } from "@/lib/config";
import { db } from "@/lib/db";

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function ehCliqueContato(alvo?: string | null, href?: string | null): boolean {
  const h = (href ?? "").toLowerCase();
  const a = (alvo ?? "").toLowerCase();
  return (
    h.includes("wa.me") ||
    h.includes("whatsapp") ||
    h.startsWith("tel:") ||
    h.startsWith("mailto:") ||
    /whatsapp|ligar|chamar|agendar|contato|falar/i.test(a)
  );
}

function ehCliqueMapa(alvo?: string | null, href?: string | null): boolean {
  const h = (href ?? "").toLowerCase();
  const a = (alvo ?? "").toLowerCase();
  return h.includes("maps") || /chegar|mapa|endere/i.test(a);
}

export async function renderizarRelatorioMensal(negocioId: string, mesParam?: string | null): Promise<string | null> {
  const negocio = await db.negocio.findUnique({
    where: { id: negocioId },
    include: {
      previas: {
        where: { status: { not: "DESCARTADA" } },
        select: { id: true, slug: true, visitas: true, linkPublico: true },
      },
    },
  });
  if (!negocio) return null;

  const geral = await configGeral();
  const agencia = geral.nomeSistema || "Garimpo";
  const agora = new Date();

  // Período selecionado: "YYYY-MM", "30d" (padrão) ou "todos"
  let tituloPeriodo = "Últimos 30 dias";
  let inicio: Date | null = new Date(agora.getTime() - 30 * 86_400_000);
  let fim: Date | null = agora;
  const modo = mesParam || "30d";

  if (modo === "todos") {
    tituloPeriodo = "Todo o período";
    inicio = null;
    fim = null;
  } else if (/^\d{4}-\d{2}$/.test(modo)) {
    const [ano, mes] = modo.split("-").map(Number);
    inicio = new Date(ano!, mes! - 1, 1, 0, 0, 0);
    fim = new Date(ano!, mes!, 0, 23, 59, 59, 999);
    tituloPeriodo = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(inicio);
    tituloPeriodo = tituloPeriodo.charAt(0).toUpperCase() + tituloPeriodo.slice(1);
  }

  const previaIds = negocio.previas.map((p) => p.id);
  const eventos = previaIds.length
    ? await db.eventoPrevia.findMany({
        where: {
          previaId: { in: previaIds },
          ...(inicio && fim ? { criadoEm: { gte: inicio, lte: fim } } : {}),
        },
        orderBy: { criadoEm: "asc" },
      })
    : [];

  // Métricas agregadas
  const sessoes = new Set<string>();
  const sessoesContato = new Set<string>();
  let totalCliques = 0;
  let cliquesContato = 0;
  let cliquesMapa = 0;
  const tempos: number[] = [];
  const rolagens: number[] = [];
  const aparelhos = { celular: 0, computador: 0, tablet: 0 };
  const sessoesAparelho = new Set<string>();
  const porAlvo = new Map<string, { rotulo: string; cliques: number; tipo: "contato" | "mapa" | "outro" }>();
  const porDia = new Map<string, Set<string>>();

  for (const ev of eventos) {
    sessoes.add(ev.sessao);
    const dia = ev.criadoEm.toISOString().slice(0, 10);
    if (!porDia.has(dia)) porDia.set(dia, new Set());
    porDia.get(dia)!.add(ev.sessao);

    if (!sessoesAparelho.has(ev.sessao) && ev.aparelho) {
      sessoesAparelho.add(ev.sessao);
      const ap = ev.aparelho.toLowerCase();
      if (ap.includes("cel")) aparelhos.celular++;
      else if (ap.includes("tab")) aparelhos.tablet++;
      else aparelhos.computador++;
    }

    if (ev.tipo === "CLIQUE") {
      totalCliques++;
      const contato = ehCliqueContato(ev.alvo, ev.href);
      const mapa = ehCliqueMapa(ev.alvo, ev.href);
      if (contato) {
        cliquesContato++;
        sessoesContato.add(ev.sessao);
      }
      if (mapa) cliquesMapa++;
      const rotulo = (ev.alvo?.trim() || (contato ? "Botão de contato / WhatsApp" : mapa ? "Ver no mapa" : "Link da página")).slice(0, 60);
      const cur = porAlvo.get(rotulo) ?? { rotulo, cliques: 0, tipo: contato ? "contato" : mapa ? "mapa" : "outro" };
      cur.cliques++;
      porAlvo.set(rotulo, cur);
    } else if (ev.tipo === "SAIU" && typeof ev.valor === "number" && ev.valor > 0 && ev.valor < 3600) {
      tempos.push(ev.valor);
    } else if (ev.tipo === "ROLAGEM" && typeof ev.valor === "number" && ev.valor >= 0 && ev.valor <= 100) {
      rolagens.push(ev.valor);
    }
  }

  const visitasTotais = Math.max(
    sessoes.size,
    modo === "todos" ? negocio.previas.reduce((s, p) => s + p.visitas, 0) : 0,
  );
  const taxaContato = visitasTotais > 0 ? Math.round((100 * sessoesContato.size) / visitasTotais) : 0;
  const tempoMedio = tempos.length ? Math.round(tempos.reduce((a, b) => a + b, 0) / tempos.length) : 0;
  const rolagemMedia = rolagens.length ? Math.round(rolagens.reduce((a, b) => a + b, 0) / rolagens.length) : 0;
  const topAlvos = [...porAlvo.values()].sort((a, b) => b.cliques - a.cliques).slice(0, 8);
  const diasOrdenados = [...porDia.entries()].sort((a, b) => a[0].localeCompare(b[0])).slice(-31);

  // Opções de meses recentes para o seletor
  const opcoesMes: { valor: string; rotulo: string }[] = [
    { valor: "30d", rotulo: "Últimos 30 dias" },
    { valor: "todos", rotulo: "Todo o período" },
  ];
  for (let i = 0; i < 6; i++) {
    const d = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
    const val = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const rot = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(d);
    opcoesMes.push({ valor: val, rotulo: rot.charAt(0).toUpperCase() + rot.slice(1) });
  }

  // Gráfico diário SVG
  const maxDia = Math.max(1, ...diasOrdenados.map(([, s]) => s.size));
  const svgDiario = diasOrdenados.length
    ? `<svg viewBox="0 0 720 175" class="chart">${diasOrdenados
        .map(([dia, set], i) => {
          const bw = Math.max(12, Math.floor(680 / Math.max(7, diasOrdenados.length)) - 6);
          const step = 680 / Math.max(1, diasOrdenados.length);
          const x = 20 + i * step + (step - bw) / 2;
          const h = Math.max(6, (125 * set.size) / maxDia);
          const label = dia.slice(8, 10) + "/" + dia.slice(5, 7);
          return `<g><rect x="${x.toFixed(1)}" y="${(142 - h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="5" fill="#1a5cff" opacity="0.9"/>
<text x="${(x + bw / 2).toFixed(1)}" y="${(136 - h).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#111318">${set.size}</text>
<text x="${(x + bw / 2).toFixed(1)}" y="162" text-anchor="middle" font-size="10" fill="#6b7280">${label}</text></g>`;
        })
        .join("")}</svg>`
    : `<p class="vazio">Ainda não há acessos registrados neste período. Assim que clientes visitarem o link do site, os gráficos aparecem aqui automaticamente.</p>`;

  const totalAp = aparelhos.celular + aparelhos.computador + aparelhos.tablet || 1;
  const pctCel = Math.round((100 * aparelhos.celular) / totalAp);
  const pctPc = Math.round((100 * aparelhos.computador) / totalAp);
  const pctTab = Math.max(0, 100 - pctCel - pctPc);

  const resumoWhatsApp =
    `📊 *Resumo de resultados do site — ${negocio.nome}*\n` +
    `Período: ${tituloPeriodo}\n\n` +
    `👀 *Acessos ao site:* ${visitasTotais}\n` +
    `🖱️ *Cliques na página:* ${totalCliques}\n` +
    `💬 *Cliques para contato / WhatsApp:* ${cliquesContato} (${taxaContato}% dos visitantes)\n` +
    (cliquesMapa ? `📍 *Cliques em "Como chegar":* ${cliquesMapa}\n` : "") +
    (tempoMedio ? `⏱️ *Tempo médio lendo o site:* ${tempoMedio}s\n` : "") +
    (rolagemMedia ? `📜 *Leitura média da página:* ${rolagemMedia}%\n` : "") +
    `\nQualquer ajuste de foto, texto ou promoção que quiser atualizar no site, é só me chamar!`;

  const hoje = new Intl.DateTimeFormat("pt-BR").format(agora);

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Relatório de resultados · ${esc(negocio.nome)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:#111318;background:#f3f4f7;line-height:1.5}
.barra{max-width:840px;margin:14px auto 0;padding:0 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.barra select,.barra button{border:1px solid #d5d9e2;background:#fff;color:#111318;font-weight:700;font-size:13px;padding:8px 14px;border-radius:10px;cursor:pointer}
.barra button.prim{background:#111318;color:#fff;border-color:#111318}
.barra button.wa{background:#16a34a;color:#fff;border-color:#16a34a}
.page{max-width:840px;margin:12px auto 32px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(17,19,24,.08)}
.top{display:flex;justify-content:space-between;align-items:center;padding:22px 36px;border-bottom:4px solid #1a5cff}
.top .by{text-align:right;font-size:12px;color:#5b6273}.top .by b{display:block;color:#111318;font-size:14px}
.hero{padding:30px 36px;background:linear-gradient(135deg,#fff 55%,#eef4ff)}
.tag{display:inline-block;background:#1a5cff;color:#fff;font-size:11px;font-weight:800;letter-spacing:.12em;padding:5px 10px;border-radius:99px;text-transform:uppercase}
h1{font-size:30px;line-height:1.15;font-weight:900;margin:10px 0 4px}.sub{color:#5b6273;font-size:14px}
section{padding:24px 36px;border-top:1px solid #eceef3}
h2{font-size:18px;font-weight:800;margin-bottom:12px}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
.kpi{border:1px solid #eceef3;border-radius:14px;padding:16px;background:#fafbfd}
.kpi small{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#6b7280;font-weight:700}
.kpi strong{display:block;font-size:32px;font-weight:900;margin-top:4px;line-height:1.1;color:#111318}
.kpi.destaque strong{color:#16a34a}
.kpi span{display:block;font-size:12px;color:#6b7280;margin-top:4px}
.chart{width:100%;display:block}
.vazio{color:#6b7280;font-size:14px;padding:16px;border:1px dashed #d5d9e2;border-radius:12px;text-align:center}
.alvos{display:flex;flex-direction:column;gap:8px}
.alvo{display:grid;grid-template-columns:1fr 80px;gap:12px;align-items:center;padding:10px 14px;border-radius:12px;background:#f7f8fb;font-size:14px}
.alvo b{text-align:right;font-weight:800}
.pill{display:inline-block;font-size:10px;font-weight:800;text-transform:uppercase;padding:2px 7px;border-radius:99px;margin-left:6px;background:#e5e7eb;color:#374151}
.pill.contato{background:#dcfce7;color:#15803d}
.pill.mapa{background:#dbeafe;color:#1d4ed8}
.barra-ap{height:14px;border-radius:99px;overflow:hidden;display:flex;background:#eceef3;margin:10px 0 8px}
.leg-ap{display:flex;flex-wrap:wrap;gap:16px;font-size:13px;color:#4b5563}
.leg-ap i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}
.box-wa{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:14px;padding:16px;white-space:pre-wrap;font-size:13.5px;color:#14532d}
footer{padding:16px 36px;font-size:11.5px;color:#8a90a0;text-align:center;border-top:1px solid #eceef3}
@media (max-width:700px){.top,.hero,section{padding-left:18px;padding-right:18px}h1{font-size:24px}}
@page{size:A4;margin:0}@media print{.barra{display:none}body{background:#fff}.page{max-width:none;margin:0;border-radius:0;box-shadow:none}section{break-inside:avoid}}
</style></head><body>
<div class="barra">
  <select onchange="location.href='?mes='+this.value" aria-label="Escolher período">
    ${opcoesMes.map((o) => `<option value="${o.valor}" ${o.valor === modo ? "selected" : ""}>${esc(o.rotulo)}</option>`).join("")}
  </select>
  <div style="display:flex;gap:8px;flex-wrap:wrap">
    <button type="button" class="wa" id="btnCopiarWa">Copiar resumo p/ WhatsApp</button>
    <button type="button" class="prim" onclick="window.print()">Salvar PDF / Imprimir</button>
  </div>
</div>
<div class="page">
  <div class="top"><b>${esc(agencia.toUpperCase())}</b><div class="by"><b>Relatório de Desempenho</b>${esc(tituloPeriodo)} · gerado em ${hoje}</div></div>
  <div class="hero">
    <span class="tag">Relatório do site</span>
    <h1>${esc(negocio.nome)}</h1>
    <p class="sub">${esc(negocio.categoria ?? "Negócio local")}${negocio.cidade ? ` · ${esc(negocio.cidade)}` : ""} — resumo de acessos, cliques e contatos gerados pelo site.</p>
  </div>
  <section>
    <h2>Resumo do período (${esc(tituloPeriodo)})</h2>
    <div class="kpis">
      <div class="kpi"><small>Acessos ao site</small><strong>${visitasTotais}</strong><span>visitas únicas no período</span></div>
      <div class="kpi"><small>Cliques totais</small><strong>${totalCliques}</strong><span>interações na página</span></div>
      <div class="kpi destaque"><small>Cliques p/ contato</small><strong>${cliquesContato}</strong><span>${taxaContato}% buscaram falar no WhatsApp/fone</span></div>
      <div class="kpi"><small>Engajamento</small><strong>${tempoMedio ? `${tempoMedio}s` : "—"}</strong><span>${rolagemMedia ? `leram ${rolagemMedia}% da página` : "tempo médio na página"}</span></div>
    </div>
  </section>
  <section>
    <h2>Acessos dia a dia</h2>
    ${svgDiario}
  </section>
  <section>
    <h2>Onde os visitantes mais clicaram</h2>
    ${
      topAlvos.length
        ? `<div class="alvos">${topAlvos
            .map(
              (a) =>
                `<div class="alvo"><span>${esc(a.rotulo)}<span class="pill ${a.tipo}">${a.tipo === "contato" ? "Contato" : a.tipo === "mapa" ? "Mapa" : "Clique"}</span></span><b>${a.cliques} ${a.cliques === 1 ? "clique" : "cliques"}</b></div>`,
            )
            .join("")}</div>`
        : `<p class="vazio">Nenhum clique registrado neste período ainda.</p>`
    }
  </section>
  <section>
    <h2>Como os clientes acessam</h2>
    <div class="barra-ap">
      <div style="width:${pctCel}%;background:#1a5cff"></div>
      <div style="width:${pctPc}%;background:#0f766e"></div>
      <div style="width:${pctTab}%;background:#f59e0b"></div>
    </div>
    <div class="leg-ap">
      <span><i style="background:#1a5cff"></i>Celular: <b>${aparelhos.celular}</b> (${pctCel}%)</span>
      <span><i style="background:#0f766e"></i>Computador: <b>${aparelhos.computador}</b> (${pctPc}%)</span>
      <span><i style="background:#f59e0b"></i>Tablet: <b>${aparelhos.tablet}</b> (${pctTab}%)</span>
    </div>
  </section>
  <section>
    <h2>Mensagem pronta para enviar ao cliente</h2>
    <div class="box-wa" id="textoWa">${esc(resumoWhatsApp)}</div>
  </section>
  <footer>Relatório gerado automaticamente pelo ${esc(agencia)} em ${hoje} com base nos acessos reais registrados no site.</footer>
</div>
<script>
document.getElementById('btnCopiarWa').addEventListener('click', async function(){
  try {
    await navigator.clipboard.writeText(document.getElementById('textoWa').textContent);
    this.textContent = 'Resumo copiado!';
    setTimeout(() => this.textContent = 'Copiar resumo p/ WhatsApp', 1800);
  } catch(e) {}
});
</script>
</body></html>`;
}
