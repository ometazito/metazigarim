import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";
import { calcularInteligencia, carregarContextoDiagnostico } from "@/lib/inteligencia";

export type PlanoApresentacao = {
  id: "basico" | "intermediario" | "avancado" | "vitalicio";
  nome: string;
  subtitulo: string;
  preco: string;
  periodicidade: string;
  destaque?: boolean;
  itens: string[];
};

export type ConfigApresentacao = {
  nomeEmpresa: string;
  slogan: string;
  quemSomos: string;
  oQueEntregamos: string;
  whatsappContato: string;
  instagramContato: string;
  siteContato: string;
  planos: PlanoApresentacao[];
};

const ARQUIVO = path.join(process.cwd(), "dados", "apresentacao-config.json");

export const CONFIG_APRESENTACAO_PADRAO: ConfigApresentacao = {
  nomeEmpresa: "Metazito",
  slogan: "Presença digital, posicionamento no Google e sites que geram clientes todos os dias.",
  quemSomos:
    "A Metazito ajuda empresas locais a transformarem buscas no Google e redes sociais em novos clientes todos os dias — unindo site rápido no celular, cartão de visita digital completo, estratégia de avaliações 5 estrelas e relatórios reais de desempenho.",
  oQueEntregamos:
    "Construímos sua vitrine digital sob medida, otimizada para aparecer no Google e no ChatGPT, com botão direto para WhatsApp, integração com suas redes sociais, incentivo automático de avaliação no Google e acompanhamento mensal de resultados.",
  whatsappContato: "",
  instagramContato: "@ometazito",
  siteContato: "",
  planos: [
    {
      id: "basico",
      nome: "Básico",
      subtitulo: "Para sair do zero e começar a captar no Google",
      preco: "R$ 297",
      periodicidade: "/mês",
      itens: [
        "Site profissional sob medida otimizado para celular",
        "Cartão de visita digital com WhatsApp e redes sociais",
        "Botão de incentivo para avaliações no Google Maps",
        "Hospedagem, SSL e manutenção inclusos",
        "Relatório mensal de acessos e cliques",
      ],
    },
    {
      id: "intermediario",
      nome: "Intermediário",
      subtitulo: "Crescimento constante no Google e imagem profissional",
      preco: "R$ 497",
      periodicidade: "/mês",
      itens: [
        "Tudo do plano Básico",
        "Atualizações mensais de fotos, ofertas e textos do site",
        "Otimização contínua do perfil no Google Meu Negócio",
        "Relatório detalhado de acessos, cliques e contatos no WhatsApp",
        "Acompanhamento de reputação e avaliações",
      ],
    },
    {
      id: "avancado",
      nome: "Avançado",
      subtitulo: "Máxima performance e acompanhamento completo",
      preco: "R$ 897",
      periodicidade: "/mês",
      destaque: true,
      itens: [
        "Tudo do plano Intermediário",
        "Acompanhamento estratégico contínuo de conversão e leads",
        "Roteiro mensal de melhorias e campanhas promocionais no site",
        "Relatório executivo completo de resultados e ROI",
        "Atendimento prioritário para ajustes rápidos",
      ],
    },
    {
      id: "vitalicio",
      nome: "Vitalício",
      subtitulo: "Pagamento único com entrega definitiva do material",
      preco: "R$ 1.497",
      periodicidade: "pagamento único",
      itens: [
        "Criação completa do site personalizado + identidade digital",
        "Cartão de visita digital com redes sociais e avaliação no Google",
        "Entrega definitiva dos arquivos e acessos para o cliente",
        "Sem mensalidade: sua empresa fica com 100% do material",
        "Ideal para quem prefere continuar a gestão por conta própria",
      ],
    },
  ],
};

export async function lerConfigApresentacao(): Promise<ConfigApresentacao> {
  try {
    const raw = await readFile(ARQUIVO, "utf8");
    const parsed = JSON.parse(raw) as Partial<ConfigApresentacao>;
    return {
      ...CONFIG_APRESENTACAO_PADRAO,
      ...parsed,
      planos: Array.isArray(parsed.planos) && parsed.planos.length === 4 ? parsed.planos : CONFIG_APRESENTACAO_PADRAO.planos,
    };
  } catch {
    return CONFIG_APRESENTACAO_PADRAO;
  }
}

export async function salvarConfigApresentacao(cfg: ConfigApresentacao): Promise<ConfigApresentacao> {
  await mkdir(path.dirname(ARQUIVO), { recursive: true });
  await writeFile(ARQUIVO, JSON.stringify(cfg, null, 2), "utf8");
  return cfg;
}

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function renderizarApresentacaoComercial(negocioId: string): Promise<string | null> {
  const [ctx, cfg, baseUrl, previa] = await Promise.all([
    carregarContextoDiagnostico(negocioId),
    lerConfigApresentacao(),
    enderecoPublico(),
    db.previa.findFirst({
      where: { negocioId, status: { not: "DESCARTADA" } },
      orderBy: { criadoEm: "desc" },
      select: { slug: true, linkPublico: true },
    }),
  ]);
  if (!ctx) return null;

  const intel = calcularInteligencia({
    site: ctx.site,
    instagram: ctx.instagram,
    nota: ctx.nota,
    avaliacoes: ctx.avaliacoes,
    whatsapp: ctx.whatsapp,
    telefone: ctx.telefone,
    foto: ctx.foto,
    endereco: ctx.endereco,
  });

  const linkPrevia = previa ? previa.linkPublico || `${baseUrl}/p/${previa.slug}` : null;
  const linkDiagnostico = `${baseUrl}/diagnostico/${negocioId}`;
  const linkRelatorio = `${baseUrl}/relatorio/${negocioId}`;
  const hoje = new Intl.DateTimeFormat("pt-BR").format(new Date());
  const waDigits = cfg.whatsappContato.replace(/\D/g, "");
  const waCta = waDigits
    ? `https://wa.me/${waDigits.startsWith("55") ? waDigits : `55${waDigits}`}?text=${encodeURIComponent(`Olá! Vi a apresentação da ${cfg.nomeEmpresa} para a ${ctx.nome} e quero escolher um plano.`)}`
    : null;

  const pontosFaltantes: string[] = [];
  if (intel.tipoSite !== "próprio") pontosFaltantes.push("Publicar um site próprio rápido no celular com domínio e identidade da empresa");
  if (!ctx.instagram) pontosFaltantes.push("Integrar o Instagram e demais redes sociais num cartão de visita digital completo");
  if ((ctx.avaliacoes ?? 0) < 100 || (ctx.nota ?? 0) < 4.5) pontosFaltantes.push("Ativar rotina de incentivo de avaliações 5 estrelas no Google Maps direto pelo site");
  if (!ctx.temHorarios) pontosFaltantes.push("Manter horários de atendimento (seg–dom) e informações atualizadas no Google");
  pontosFaltantes.push("Acompanhar mensalmente acessos, cliques no WhatsApp e retorno real do site");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Apresentação Comercial · ${esc(ctx.nome)} · ${esc(cfg.nomeEmpresa)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0f172a;background:#eef1f6;line-height:1.55}
.barra{max-width:920px;margin:14px auto 0;padding:0 12px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.barra button,.barra a{border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;font-size:13px;padding:9px 16px;border-radius:10px;cursor:pointer;text-decoration:none}
.barra button.prim{background:#0f172a;color:#fff;border-color:#0f172a}
.deck{max-width:920px;margin:14px auto 40px;display:flex;flex-direction:column;gap:18px}
.slide{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 12px 32px rgba(15,23,42,.08);page-break-after:always;break-after:page}
.slide:last-child{page-break-after:auto;break-after:auto}
.capa{background:linear-gradient(135deg,#0b132b 0%,#1c2541 55%,#1a5cff 100%);color:#fff;padding:56px 48px}
.marca{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.capa h1{font-size:40px;line-height:1.08;font-weight:900;margin:24px 0 12px;letter-spacing:-.03em}
.capa p.lead{font-size:18px;color:rgba(255,255,255,.85);max-width:58ch}
.capa-rodape{margin-top:42px;padding-top:20px;border-top:1px solid rgba(255,255,255,.18);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13px;color:rgba(255,255,255,.75)}
.sec{padding:40px 44px}
.kicker{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#1a5cff;margin-bottom:6px}
h2{font-size:28px;line-height:1.15;font-weight:900;letter-spacing:-.02em;margin-bottom:12px}
.sub{font-size:15px;color:#475569;max-width:66ch}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:22px}
.card{border:1px solid #e2e8f0;border-radius:16px;padding:20px;background:#f8fafc}
.card h3{font-size:16px;font-weight:800;margin-bottom:8px;color:#0f172a}
.card p,.card li{font-size:14px;color:#475569}
.metricas{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}
.met{border:1px solid #e2e8f0;border-radius:14px;padding:16px;background:#f8fafc;text-align:center}
.met small{display:block;font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b}
.met strong{display:block;font-size:26px;font-weight:900;color:#0f172a;margin-top:4px}
.lista{list-style:none;margin-top:18px;display:grid;gap:10px}
.lista li{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;font-size:14px;font-weight:600;color:#1e293b}
.lista li::before{content:"✓";width:22px;height:22px;border-radius:50%;background:#16a34a;color:#fff;display:grid;place-items:center;font-size:12px;font-weight:900;flex:none}
.previa-box{margin-top:22px;border:2px solid #1a5cff;border-radius:18px;padding:22px;background:linear-gradient(135deg,#f8fbff,#eef4ff);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}
.btn-cta{display:inline-flex;align-items:center;gap:8px;background:#1a5cff;color:#fff;font-weight:800;font-size:14px;padding:12px 22px;border-radius:12px;text-decoration:none}
.planos{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:22px}
.plano{border:1.5px solid #e2e8f0;border-radius:18px;padding:22px;background:#fff;display:flex;flex-direction:column;justify-content:space-between}
.plano.destaque{border-color:#1a5cff;background:linear-gradient(180deg,#f5f8ff,#fff);box-shadow:0 12px 28px -12px rgba(26,92,255,.35)}
.plano.vitalicio{border-color:#b8860b;background:linear-gradient(180deg,#fffdf5,#fff)}
.badge{display:inline-block;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;padding:3px 9px;border-radius:99px;background:#1a5cff;color:#fff;margin-bottom:8px}
.plano.vitalicio .badge{background:#b8860b}
.plano h3{font-size:20px;font-weight:900}
.plano .psub{font-size:12.5px;color:#64748b;margin-top:2px}
.preco{margin:14px 0;font-size:32px;font-weight:900;letter-spacing:-.02em;color:#0f172a}
.preco span{font-size:13px;font-weight:600;color:#64748b}
.plano ul{list-style:none;display:grid;gap:7px;margin-top:10px}
.plano li{font-size:13px;color:#334155;padding-left:18px;position:relative}
.plano li::before{content:"•";position:absolute;left:4px;color:#1a5cff;font-weight:900}
.cta-final{background:#0f172a;color:#fff;padding:34px 44px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px}
.cta-final h2{color:#fff;margin:0;font-size:24px}
.cta-final p{color:#cbd5e1;font-size:14px;margin-top:4px}
.btn-wa{display:inline-flex;align-items:center;gap:8px;background:#22c55e;color:#fff;font-weight:800;font-size:15px;padding:13px 24px;border-radius:12px;text-decoration:none}
@media (max-width:740px){.capa,.sec,.cta-final{padding:26px 20px}.capa h1{font-size:28px}.grid2,.planos,.metricas{grid-template-columns:1fr}}
@page{size:A4;margin:8mm}@media print{.barra{display:none}body{background:#fff}.deck{max-width:none;margin:0;gap:0}.slide{box-shadow:none;border-radius:0}}
</style></head><body>
<div class="barra">
  <a href="${esc(linkDiagnostico)}" target="_blank">Ver Diagnóstico</a>
  <a href="${esc(linkRelatorio)}" target="_blank">Ver Relatório</a>
  <button type="button" class="prim" onclick="window.print()">Salvar Apresentação em PDF</button>
</div>

<div class="deck">
  <!-- SLIDE 1: CAPA -->
  <article class="slide">
    <div class="capa">
      <span class="marca">${esc(cfg.nomeEmpresa)} · Proposta Comercial</span>
      <h1>Plano de Crescimento Digital para ${esc(ctx.nome)}</h1>
      <p class="lead">${esc(cfg.slogan)}</p>
      <div class="capa-rodape">
        <span>Preparado exclusivamente para <strong>${esc(ctx.nome)}</strong>${ctx.cidade ? ` (${esc(ctx.cidade)})` : ""}</span>
        <span>${hoje} · Criado por ${esc(cfg.nomeEmpresa)}</span>
      </div>
    </div>
    <div class="sec">
      <span class="kicker">Quem somos</span>
      <h2>Sobre a ${esc(cfg.nomeEmpresa)}</h2>
      <p class="sub">${esc(cfg.quemSomos)}</p>
      <div class="grid2">
        <div class="card">
          <h3>O que fornecemos</h3>
          <p>${esc(cfg.oQueEntregamos)}</p>
        </div>
        <div class="card">
          <h3>Foco em resultado real</h3>
          <p>Você não recebe apenas um site bonito: recebe um canal pronto para captar clientes no Google, fortalecer sua reputação com avaliações 5 estrelas e provar o retorno em relatórios mensais de acessos e cliques.</p>
        </div>
      </div>
    </div>
  </article>

  <!-- SLIDE 2: DIAGNÓSTICO E PRÉVIA DO SITE -->
  <article class="slide">
    <div class="sec">
      <span class="kicker">Análise do seu negócio</span>
      <h2>Onde a ${esc(ctx.nome)} está hoje e o que pode ganhar</h2>
      <p class="sub">Mapeamos os dados públicos da sua empresa no Google para identificar os pontos mais rápidos de retorno.</p>
      <div class="metricas">
        <div class="met"><small>Nota no Google</small><strong>${ctx.nota ? ctx.nota.toFixed(1).replace(".", ",") : "—"}</strong></div>
        <div class="met"><small>Avaliações</small><strong>${ctx.avaliacoes}</strong></div>
        <div class="met"><small>Site atual</small><strong>${esc(intel.tipoSite)}</strong></div>
        <div class="met"><small>Potencial</small><strong>${intel.score}/100</strong></div>
      </div>
      <ul class="lista">
        ${pontosFaltantes.map((p) => `<li>${esc(p)}</li>`).join("")}
      </ul>
      <div class="previa-box">
        <div>
          <span class="kicker" style="margin-bottom:2px">Sua vitrine + Cartão de visita digital</span>
          <h3 style="font-size:19px;font-weight:900">${linkPrevia ? "Já montamos uma prévia exclusiva do seu novo site" : "Site sob medida com WhatsApp, Redes Sociais e Avaliação Google"}</h3>
          <p style="font-size:13.5px;color:#475569;margin-top:4px">Com fotos reais da empresa, botão direto para WhatsApp, central de redes sociais e convite para o cliente avaliar no Google Maps.</p>
        </div>
        ${linkPrevia ? `<a class="btn-cta" href="${esc(linkPrevia)}" target="_blank">Abrir prévia do site ↗</a>` : ""}
      </div>
    </div>
  </article>

  <!-- SLIDE 3: PLANOS E INVESTIMENTO -->
  <article class="slide">
    <div class="sec">
      <span class="kicker">Investimento</span>
      <h2>Escolha o plano ideal para a ${esc(ctx.nome)}</h2>
      <p class="sub">Nos planos mensais você recebe acompanhamento contínuo e relatórios de acessos/cliques todo mês. No plano Vitalício, fazemos a entrega definitiva do material para você administrar como quiser.</p>
      <div class="planos">
        ${cfg.planos
          .map(
            (p) => `<div class="plano ${p.destaque ? "destaque" : ""} ${p.id === "vitalicio" ? "vitalicio" : ""}">
          <div>
            ${p.destaque ? `<span class="badge">Mais escolhido</span>` : p.id === "vitalicio" ? `<span class="badge">Entrega definitiva</span>` : ""}
            <h3>${esc(p.nome)}</h3>
            <p class="psub">${esc(p.subtitulo)}</p>
            <div class="preco">${esc(p.preco)} <span>${esc(p.periodicidade)}</span></div>
            <ul>${p.itens.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
          </div>
        </div>`,
          )
          .join("")}
      </div>
    </div>
    <div class="cta-final">
      <div>
        <h2>Vamos colocar a ${esc(ctx.nome)} no topo da sua região?</h2>
        <p>${esc(cfg.nomeEmpresa)}${cfg.instagramContato ? ` · ${esc(cfg.instagramContato)}` : ""}${cfg.siteContato ? ` · ${esc(cfg.siteContato)}` : ""}</p>
      </div>
      ${waCta ? `<a class="btn-wa" href="${esc(waCta)}" target="_blank">Falar agora no WhatsApp ↗</a>` : ""}
    </div>
  </article>
</div>
</body></html>`;
}
