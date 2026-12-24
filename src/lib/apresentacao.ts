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

export type SlideExtra = {
  id: string;
  titulo: string;
  destaque: string;
  subtitulo: string;
  pontos: string[];
};

export type ConfigApresentacao = {
  nomeEmpresa: string;
  subtituloEmpresa?: string;
  slogan: string;
  fraseRodapeCapa?: string;
  quemSomos: string;
  oQueEntregamos: string;
  emailContato?: string;
  whatsappContato: string;
  instagramContato: string;
  siteContato: string;
  programaIndicacao?: string;
  slidesAtivos?: {
    presenca?: boolean;
    mentoriaIa?: boolean;
    planos?: boolean;
    contato?: boolean;
  };
  slidesExtras?: SlideExtra[];
  planos: PlanoApresentacao[];
};

const ARQUIVO = path.join(process.cwd(), "dados", "apresentacao-config.json");

export const CONFIG_APRESENTACAO_PADRAO: ConfigApresentacao = {
  nomeEmpresa: "METAZITO",
  subtituloEmpresa: "CONSULTORIA EM MARKETING E IA",
  slogan: "Decole seu negócio com presença digital e inteligência artificial.",
  fraseRodapeCapa: "Simplificamos a tecnologia para acelerar o crescimento da sua empresa.",
  quemSomos:
    "Sua empresa no mapa e ao alcance de novos clientes em tempo recorde — unindo site express com IA, Google Meu Negócio otimizado e automação prática.",
  oQueEntregamos:
    "Entregamos a estrutura completa pronta para você focar no atendimento e na conversão, com acompanhamento mensal de acessos, cliques e contatos reais.",
  emailContato: "contato@metazito.cloud",
  whatsappContato: "",
  instagramContato: "@ometazito",
  siteContato: "",
  programaIndicacao:
    "Indique empresas parceiras para a Metazito e ganhe desconto real: 10% de desconto por indicação qualificada e até 25% de desconto na mensalidade para cada negócio indicado que fechar contrato.",
  planos: [
    {
      id: "basico",
      nome: "Básico",
      subtitulo: "Presença digital rápida para começar a captar no Google",
      preco: "R$ 130",
      periodicidade: "/mês",
      itens: [
        "Site Express moderno otimizado para celular",
        "Cartão de visita digital com WhatsApp e redes sociais",
        "Bloco de incentivo para avaliações no Google Maps",
        "Hospedagem, SSL e manutenção inclusos",
        "Relatório mensal de acessos e cliques",
      ],
    },
    {
      id: "intermediario",
      nome: "Intermediário",
      subtitulo: "Crescimento constante no Google e imagem profissional",
      preco: "R$ 180",
      periodicidade: "/mês",
      itens: [
        "Tudo do plano Básico",
        "Google Meu Negócio otimizado para buscas locais",
        "Atualizações mensais de fotos, ofertas e textos do site",
        "Relatório detalhado de acessos, cliques e contatos no WhatsApp",
        "Acompanhamento contínuo de reputação e avaliações",
      ],
    },
    {
      id: "avancado",
      nome: "Avançado",
      subtitulo: "Presença digital + Mentoria e Automação com IA",
      preco: "R$ 210",
      periodicidade: "/mês",
      destaque: true,
      itens: [
        "Tudo do plano Intermediário",
        "Implementação prática de IA e automação de rotinas",
        "Roteiro mensal de melhorias e campanhas de conversão",
        "Relatório executivo completo de resultados e ROI",
        "Atendimento prioritário e reunião de alinhamento",
      ],
    },
    {
      id: "vitalicio",
      nome: "Vitalício",
      subtitulo: "Pagamento único com entrega definitiva do material",
      preco: "R$ 800",
      periodicidade: "pagamento único",
      itens: [
        "Site Express personalizado + identidade digital completa",
        "Cartão de visita digital com redes sociais e avaliação no Google",
        "Entrega definitiva dos arquivos e acessos para o cliente",
        "Sem mensalidade: sua empresa fica com 100% do material",
        "Ideal para quem prefere continuar a gestão por conta própria",
      ],
    },
  ],
  slidesAtivos: { presenca: true, mentoriaIa: true, planos: true, contato: true },
  slidesExtras: [],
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

const LOGO_METAZITO_HTML = `<img src="/metazito-logo.jpg" alt="Metazito" style="width:110px;height:110px;border-radius:20px;object-fit:cover;border:1px solid rgba(249,115,22,.4);box-shadow:0 12px 32px rgba(249,115,22,.22)"/>`;

export async function renderizarApresentacaoComercial(negocioId: string, modo: "comercial" | "aplicacao" = "comercial"): Promise<string | null> {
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
  const waFull = waDigits ? (waDigits.startsWith("55") ? waDigits : `55${waDigits}`) : "";
  const waCta = waFull
    ? `https://wa.me/${waFull}?text=${encodeURIComponent(`Olá! Vi a apresentação da ${cfg.nomeEmpresa} para a ${ctx.nome} e quero começar.`)}`
    : null;
  const subtituloMarca = cfg.subtituloEmpresa || "CONSULTORIA EM MARKETING E IA";
  const fraseCapa = cfg.fraseRodapeCapa || "Simplificamos a tecnologia para acelerar o crescimento da sua empresa.";
  const emailExib = cfg.emailContato || "contato@metazito.cloud";
  const foneExib = cfg.whatsappContato || cfg.instagramContato || "Fale pelo WhatsApp";
  const textoIndicacao =
    cfg.programaIndicacao ||
    "Indique empresas parceiras para a Metazito e ganhe desconto real: 10% de desconto por indicação qualificada e até 25% de desconto na mensalidade para cada negócio indicado que fechar contrato.";

  const impactoRedes = ctx.instagram ? 80 : 25;
  const impactoGoogle = Math.min(100, Math.round(((ctx.nota ?? 3.5) / 5) * 55 + (ctx.avaliacoes >= 100 ? 45 : ctx.avaliacoes >= 30 ? 25 : 10)));
  const impactoSite = intel.tipoSite === "próprio" ? 85 : intel.tipoSite === "plataforma" ? 40 : intel.tipoSite === "rede social" ? 25 : 10;

  if (modo === "aplicacao") {
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Plano de Aplicação · ${esc(ctx.nome)} · ${esc(cfg.nomeEmpresa)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:#f8fafc;background:#030407;line-height:1.55}
.barra{max-width:960px;margin:14px auto 0;padding:0 12px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.barra button,.barra a{border:1px solid rgba(249,115,22,.4);background:#0f1117;color:#f8fafc;font-weight:700;font-size:13px;padding:9px 16px;border-radius:10px;cursor:pointer;text-decoration:none}
.barra button.prim{background:#f97316;color:#07080b;border-color:#f97316}
.deck{max-width:960px;margin:14px auto 40px;display:flex;flex-direction:column;gap:20px}
.slide{background:#07080c;border:1px solid rgba(255,255,255,.08);border-radius:22px;overflow:hidden;padding:44px 48px;page-break-after:always;break-after:page}
.slide:last-child{page-break-after:auto;break-after:auto}
.h-titulo{font-size:30px;line-height:1.12;font-weight:900;text-transform:uppercase;color:#fff}
.h-titulo span{display:block;color:#f97316}
.sub{margin-top:10px;font-size:15px;color:#cbd5e1;max-width:64ch}
.etapas{display:grid;gap:14px;margin-top:26px}
.etapa{display:flex;gap:18px;align-items:flex-start;padding:20px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.09)}
.num{flex:none;width:52px;height:52px;border-radius:14px;background:rgba(249,115,22,.16);border:1px solid rgba(249,115,22,.45);display:grid;place-items:center;color:#f97316;font-weight:900;font-size:18px}
.etapa h3{font-size:16px;font-weight:800;color:#fff;text-transform:uppercase}
.etapa p{margin-top:5px;font-size:14px;color:#94a3b8}
.bonus{margin-top:24px;padding:22px;border-radius:18px;background:linear-gradient(135deg,rgba(249,115,22,.16),rgba(234,179,8,.08));border:1px solid rgba(249,115,22,.45)}
.bonus h3{font-size:16px;font-weight:900;color:#fb923c;text-transform:uppercase}
.bonus p{margin-top:6px;font-size:14px;color:#f1f5f9}
.rodape{margin-top:28px;padding-top:18px;border-top:1px solid rgba(249,115,22,.3);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13px;color:#cbd5e1}
@media (max-width:740px){.slide{padding:26px 20px}.h-titulo{font-size:23px}}
@page{size:A4;margin:6mm}@media print{.barra{display:none}body{background:#07080c}.deck{max-width:none;margin:0;gap:0}.slide{border:none;border-radius:0}}
</style></head><body>
<div class="barra">
  <a href="${esc(`${baseUrl}/apresentacao/${negocioId}`)}">Ver Proposta Comercial</a>
  <button type="button" class="prim" onclick="window.print()">Salvar Material em PDF</button>
</div>
<div class="deck">
  <article class="slide">
    <div style="display:flex;align-items:center;gap:18px;margin-bottom:24px">
      ${LOGO_METAZITO_HTML}
      <div>
        <div style="font-size:12px;font-weight:800;letter-spacing:.12em;color:#f97316;text-transform:uppercase">${esc(cfg.nomeEmpresa)} · ROTEIRO DE APLICAÇÃO</div>
        <h1 class="h-titulo" style="margin-top:4px">COMO APLICAMOS NA <span>${esc(ctx.nome)}</span></h1>
      </div>
    </div>
    <p class="sub">Material prático para alinharmos na reunião online cada procedimento de implementação, prazo e entregas reais.</p>
    <div class="etapas">
      <div class="etapa"><div class="num">01</div><div><h3>Alinhamento &amp; Coleta (Reunião de 15 min)</h3><p>Validamos seus diferenciais, serviços principais, fotos reais da empresa, horários de funcionamento (seg–dom) e canais de atendimento.</p></div></div>
      <div class="etapa"><div class="num">02</div><div><h3>Site Express + Cartão de Visita Digital</h3><p>Publicamos o site rápido para celular com identidade da ${esc(ctx.nome)}, botão direto de WhatsApp, barra de redes sociais (Instagram, Facebook, TikTok, YouTube) e bloco de avaliação 5 estrelas no Google Maps.</p></div></div>
      <div class="etapa"><div class="num">03</div><div><h3>Otimização no Google Meu Negócio &amp; Buscas por IA</h3><p>Estruturamos textos, categorias, horários e links para que o Google Maps e o ChatGPT recomendem sua empresa quando clientes da região pesquisarem.</p></div></div>
      <div class="etapa"><div class="num">04</div><div><h3>Acompanhamento Mensal &amp; Melhoria Contínua</h3><p>Todo fim de mês entregamos o relatório de acessos, cliques no WhatsApp e evolução real, ajustando ofertas, fotos e estratégias conforme a demanda.</p></div></div>
    </div>
    <div class="bonus">
      <h3>🎁 Programa de Indicação com Desconto</h3>
      <p>${esc(textoIndicacao)}</p>
    </div>
    <div class="rodape">
      <span>${esc(cfg.nomeEmpresa)} · ${esc(emailExib)}</span>
      <span>${esc(foneExib)} · ${hoje}</span>
    </div>
  </article>
</div></body></html>`;
  }

  const pontosFaltantes: string[] = [];
  if (intel.tipoSite !== "próprio") pontosFaltantes.push("Site Express próprio e rápido no celular conectado ao Google");
  if (!ctx.instagram) pontosFaltantes.push("Cartão de visita digital integrando Instagram e redes sociais");
  if ((ctx.avaliacoes ?? 0) < 100 || (ctx.nota ?? 0) < 4.5) pontosFaltantes.push("Estratégia de avaliações 5 estrelas no Google Maps direto pelo site");
  if (!ctx.temHorarios) pontosFaltantes.push("Perfil completo no Google Meu Negócio (horários, fotos e descrição)");
  pontosFaltantes.push("Relatório mensal de acessos, cliques e novos contatos no WhatsApp");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Apresentação · ${esc(ctx.nome)} · ${esc(cfg.nomeEmpresa)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:#f8fafc;background:#030407;line-height:1.5}
.barra{max-width:960px;margin:14px auto 0;padding:0 12px;display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.barra button,.barra a{border:1px solid rgba(249,115,22,.4);background:#0f1117;color:#f8fafc;font-weight:700;font-size:13px;padding:9px 16px;border-radius:10px;cursor:pointer;text-decoration:none}
.barra button.prim{background:#f97316;color:#07080b;border-color:#f97316}
.deck{max-width:960px;margin:14px auto 40px;display:flex;flex-direction:column;gap:20px}
.slide{position:relative;background:#07080c;border:1px solid rgba(255,255,255,.08);border-radius:22px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6);page-break-after:always;break-after:page}
.slide:last-child{page-break-after:auto;break-after:auto}

/* Slide 1: Capa estilo Metazito */
.capa{position:relative;padding:64px 52px 52px;background:radial-gradient(640px 260px at 78% 92%,rgba(249,115,22,.42),transparent 70%),radial-gradient(460px 240px at 22% 100%,rgba(249,115,22,.18),transparent 72%),#06070a}
.capa-top{display:flex;align-items:center;gap:28px;flex-wrap:wrap}
.capa-sep{width:2px;height:108px;background:linear-gradient(180deg,transparent,#f97316,transparent)}
.marca-nome{font-size:46px;font-weight:900;letter-spacing:.04em;line-height:1;color:#fff}
.marca-sub{margin-top:6px;font-size:18px;font-weight:800;letter-spacing:.08em;color:#f97316;text-transform:uppercase}
.capa-lead{margin-top:16px;font-size:17px;color:#cbd5e1;max-width:44ch}
.cliente-pill{display:inline-flex;align-items:center;gap:8px;margin-top:26px;padding:8px 16px;border-radius:99px;background:rgba(249,115,22,.14);border:1px solid rgba(249,115,22,.4);font-size:13px;font-weight:700;color:#fed7aa}
.horizonte{margin-top:44px;padding-top:24px;border-top:1px solid rgba(249,115,22,.35);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:15px;color:#e2e8f0}
.horizonte b{color:#fb923c}

/* Seções internas dark + laranja */
.sec{padding:44px 48px;background:radial-gradient(520px 320px at 96% 10%,rgba(249,115,22,.12),transparent 70%),#07080c}
.h-titulo{font-size:32px;line-height:1.1;font-weight:900;letter-spacing:-.02em;text-transform:uppercase;color:#fff}
.h-titulo span{display:block;color:#f97316}
.sub{margin-top:10px;font-size:15px;color:#cbd5e1;max-width:62ch}

.split{display:grid;grid-template-columns:1.15fr .85fr;gap:26px;margin-top:26px;align-items:start}
.lista-cards{display:grid;gap:14px}
.icard{display:flex;gap:16px;align-items:flex-start;padding:18px 20px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08)}
.iico{flex:none;width:46px;height:46px;border-radius:12px;background:rgba(249,115,22,.12);border:1px solid rgba(249,115,22,.35);display:grid;place-items:center;color:#f97316;font-size:20px;font-weight:800}
.icard h3{font-size:15px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;color:#fff}
.icard p{margin-top:4px;font-size:13.5px;color:#94a3b8}

/* Box de Raio-X do Cliente */
.raiox{border-radius:18px;padding:22px;background:linear-gradient(180deg,rgba(249,115,22,.1),rgba(255,255,255,.02));border:1px solid rgba(249,115,22,.35)}
.raiox h4{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#fb923c}
.raiox .rnome{margin-top:6px;font-size:20px;font-weight:900;color:#fff}
.rmets{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.rmet{border-radius:12px;padding:12px;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.08)}
.rmet small{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8}
.rmet strong{display:block;font-size:22px;font-weight:900;color:#fff;margin-top:2px}
.rlista{list-style:none;margin-top:14px;display:grid;gap:8px}
.rlista li{font-size:12.5px;color:#e2e8f0;padding-left:18px;position:relative}
.rlista li::before{content:"→";position:absolute;left:0;color:#f97316;font-weight:900}
.btn-laranja{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:16px;width:100%;padding:12px 18px;border-radius:12px;background:#f97316;color:#07080b;font-weight:800;font-size:14px;text-decoration:none}

/* Planos */
.planos{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:24px}
.plano{border-radius:18px;padding:22px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;justify-content:space-between}
.plano.destaque{border-color:#f97316;background:linear-gradient(180deg,rgba(249,115,22,.14),rgba(255,255,255,.02));box-shadow:0 0 0 1px rgba(249,115,22,.25)}
.plano.vitalicio{border-color:#eab308;background:linear-gradient(180deg,rgba(234,179,8,.12),rgba(255,255,255,.02))}
.badge{display:inline-block;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;padding:3px 10px;border-radius:99px;background:#f97316;color:#07080b;margin-bottom:8px}
.plano.vitalicio .badge{background:#eab308}
.plano h3{font-size:20px;font-weight:900;color:#fff}
.plano .psub{font-size:12.5px;color:#94a3b8;margin-top:2px}
.preco{margin:14px 0;font-size:32px;font-weight:900;color:#fff;letter-spacing:-.02em}
.preco span{font-size:13px;font-weight:600;color:#94a3b8}
.plano ul{list-style:none;display:grid;gap:7px;margin-top:8px}
.plano li{font-size:13px;color:#cbd5e1;padding-left:18px;position:relative}
.plano li::before{content:"✓";position:absolute;left:0;color:#f97316;font-weight:900}

/* Slide final: Pronto para acelerar */
.final{padding:52px 48px 34px;text-align:center;background:radial-gradient(540px 260px at 50% 0%,rgba(249,115,22,.18),transparent 70%),#07080c}
.canais3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:30px}
.ccard{padding:26px 20px;border-radius:18px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.09);text-decoration:none;color:inherit;display:block}
.ccard:hover{border-color:#f97316}
.ccard .cico{font-size:30px;margin-bottom:12px}
.ccard h3{font-size:15px;font-weight:800;text-transform:uppercase;color:#fff}
.ccard p{margin-top:8px;font-size:13px;color:#94a3b8}
.rodape-contato{margin-top:34px;padding-top:20px;border-top:1px solid rgba(249,115,22,.28);display:flex;justify-content:center;flex-wrap:wrap;gap:28px;font-size:13.5px;color:#e2e8f0}
.rodape-contato b{color:#f97316}

@media (max-width:740px){.capa,.sec,.final{padding:28px 20px}.capa-sep{display:none}.marca-nome{font-size:34px}.h-titulo{font-size:24px}.split,.planos,.canais3{grid-template-columns:1fr}}
@page{size:A4;margin:6mm}
@media print{.barra{display:none}body{background:#07080c}.deck{max-width:none;margin:0;gap:0}.slide{border-radius:0;box-shadow:none;border:none}}
</style></head><body>
<div class="barra">
  <a href="${esc(`${baseUrl}/apresentacao/${negocioId}?modo=aplicacao`)}" target="_blank">Material de Aplicação (Reunião)</a>
  <a href="${esc(linkDiagnostico)}" target="_blank">Ver Diagnóstico</a>
  <a href="${esc(linkRelatorio)}" target="_blank">Ver Relatório</a>
  <button type="button" class="prim" onclick="window.print()">Salvar Apresentação em PDF</button>
</div>

<div class="deck">
  <!-- SLIDE 1: CAPA METAZITO -->
  <article class="slide">
    <div class="capa">
      <div class="capa-top">
        ${LOGO_METAZITO_HTML}
        <div class="capa-sep"></div>
        <div>
          <div class="marca-nome">${esc(cfg.nomeEmpresa)}</div>
          <div class="marca-sub">${esc(subtituloMarca)}</div>
          <p class="capa-lead">${esc(cfg.slogan)}</p>
        </div>
      </div>
      <div class="cliente-pill">Proposta exclusiva preparada para ${esc(ctx.nome)}${ctx.cidade ? ` · ${esc(ctx.cidade)}` : ""}</div>
      <div class="horizonte">
        <span>🚀 <b>${esc(fraseCapa)}</b></span>
        <span>${hoje}</span>
      </div>
    </div>
  </article>

  ${
    cfg.slidesAtivos?.presenca !== false
      ? `<!-- SLIDE 2: PACOTE DE PRESENÇA DIGITAL RÁPIDA + RAIO-X DO CLIENTE -->
  <article class="slide">
    <div class="sec">
      <h2 class="h-titulo">PACOTE DE <span>PRESENÇA DIGITAL RÁPIDA</span></h2>
      <p class="sub">${esc(cfg.quemSomos)}</p>
      <div class="split">
        <div class="lista-cards">
          <div class="icard">
            <div class="iico">🌐</div>
            <div>
              <h3>Site Express com IA</h3>
              <p>Desenvolvimento ágil de um site institucional moderno, cartão de visita digital, redes sociais, botão de avaliação no Google e canais diretos de contato.</p>
            </div>
          </div>
          <div class="icard">
            <div class="iico">📍</div>
            <div>
              <h3>Google Meu Negócio Otimizado</h3>
              <p>Cadastro e otimização estratégica para que a ${esc(ctx.nome)} seja encontrada facilmente no Google Maps, nas pesquisas locais e no ChatGPT.</p>
            </div>
          </div>
          <div class="icard">
            <div class="iico">⚡</div>
            <div>
              <h3>Praticidade Total</h3>
              <p>${esc(cfg.oQueEntregamos)}</p>
            </div>
          </div>
        </div>

        <aside class="raiox">
          <h4>Raio-X Atual da Empresa</h4>
          <div class="rnome">${esc(ctx.nome)}</div>
          <div class="rmets">
            <div class="rmet"><small>Nota Google</small><strong>${ctx.nota ? `★ ${ctx.nota.toFixed(1).replace(".", ",")}` : "—"}</strong></div>
            <div class="rmet"><small>Avaliações</small><strong>${ctx.avaliacoes}</strong></div>
            <div class="rmet"><small>Site atual</small><strong>${esc(intel.tipoSite)}</strong></div>
            <div class="rmet"><small>Potencial</small><strong>${intel.score}/100</strong></div>
          </div>
          <div style="margin-top:14px;display:grid;gap:8px">
            <div style="font-size:11.5px;color:#cbd5e1"><div style="display:flex;justify-content:space-between"><span>Impacto no Google Maps</span><b>${impactoGoogle}%</b></div><div style="height:6px;background:rgba(255,255,255,.1);border-radius:99px;margin-top:3px"><div style="height:100%;width:${impactoGoogle}%;background:#f97316;border-radius:99px"></div></div></div>
            <div style="font-size:11.5px;color:#cbd5e1"><div style="display:flex;justify-content:space-between"><span>Presença em Site Próprio</span><b>${impactoSite}%</b></div><div style="height:6px;background:rgba(255,255,255,.1);border-radius:99px;margin-top:3px"><div style="height:100%;width:${impactoSite}%;background:#f97316;border-radius:99px"></div></div></div>
            <div style="font-size:11.5px;color:#cbd5e1"><div style="display:flex;justify-content:space-between"><span>Conexão Redes Sociais</span><b>${impactoRedes}%</b></div><div style="height:6px;background:rgba(255,255,255,.1);border-radius:99px;margin-top:3px"><div style="height:100%;width:${impactoRedes}%;background:#f97316;border-radius:99px"></div></div></div>
          </div>
          <ul class="rlista">
            ${pontosFaltantes.map((p) => `<li>${esc(p)}</li>`).join("")}
          </ul>
          ${linkPrevia ? `<a class="btn-laranja" href="${esc(linkPrevia)}" target="_blank">Abrir prévia do novo site ↗</a>` : ""}
        </aside>
      </div>
    </div>
  </article>`
      : ""
  }

  ${
    cfg.slidesAtivos?.mentoriaIa !== false
      ? `<!-- SLIDE 3: MENTORIA DE INTELIGÊNCIA ARTIFICIAL & RESULTADOS -->
  <article class="slide">
    <div class="sec">
      <h2 class="h-titulo">MENTORIA DE <span>INTELIGÊNCIA ARTIFICIAL</span></h2>
      <p class="sub">A tecnologia como sua principal aliada para automatizar o que é repetitivo, mensurar cada clique e focar no que traz lucro.</p>
      <div class="split">
        <div class="lista-cards">
          <div class="icard">
            <div class="iico">🧠</div>
            <div>
              <h3>Implementação Prática de IA</h3>
              <p>Transforme o uso da inteligência artificial no atendimento e marketing da ${esc(ctx.nome)} em um processo simples e direto.</p>
            </div>
          </div>
          <div class="icard">
            <div class="iico">⚙️</div>
            <div>
              <h3>Automação de Rotinas</h3>
              <p>Poupe horas de trabalho automatizando processos administrativos, captação de avaliações no Google e triagem de clientes.</p>
            </div>
          </div>
          <div class="icard">
            <div class="iico">📈</div>
            <div>
              <h3>Crescimento Escalonável &amp; Relatórios</h3>
              <p>Acompanhamento mensal real mostrando quantas pessoas acessaram o site, onde clicaram e quantos clientes chamaram no WhatsApp.</p>
            </div>
          </div>
        </div>
        <aside class="raiox">
          <h4>Prova Real Todo Mês</h4>
          <div class="rnome">Relatório de Resultados</div>
          <p style="margin-top:8px;font-size:13.5px;color:#cbd5e1">Nos planos mensais você recebe um resumo claro com números reais do seu site — sem achismo:</p>
          <ul class="rlista">
            <li>Total de acessos únicos dia a dia</li>
            <li>Cliques nos botões de WhatsApp e telefone</li>
            <li>Cliques em “Como chegar” no Google Maps</li>
            <li>Tempo médio de leitura e acesso por celular vs PC</li>
          </ul>
        </aside>
      </div>
    </div>
  </article>`
      : ""
  }

  ${(cfg.slidesExtras ?? [])
    .map(
      (sx) => `<!-- SLIDE EXTRA PERSONALIZADO -->
  <article class="slide">
    <div class="sec">
      <h2 class="h-titulo">${esc(sx.titulo)} <span>${esc(sx.destaque)}</span></h2>
      <p class="sub">${esc(sx.subtitulo)}</p>
      <div class="lista-cards" style="margin-top:24px">
        ${sx.pontos
          .map(
            (pt, i) => `<div class="icard"><div class="iico">0${i + 1}</div><div><h3>Destaque ${i + 1}</h3><p>${esc(pt)}</p></div></div>`,
          )
          .join("")}
      </div>
    </div>
  </article>`,
    )
    .join("")}

  ${
    cfg.slidesAtivos?.planos !== false
      ? `<!-- SLIDE 4: PLANOS E INVESTIMENTO -->
  <article class="slide">
    <div class="sec">
      <h2 class="h-titulo">INVESTIMENTO <span>ESCOLHA SEU PLANO</span></h2>
      <p class="sub">Planos mensais com acompanhamento contínuo e relatórios de desempenho, ou plano Vitalício com entrega definitiva do material.</p>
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
      <div style="margin-top:18px;padding:18px 20px;border-radius:16px;background:linear-gradient(135deg,rgba(249,115,22,.16),rgba(234,179,8,.08));border:1px solid rgba(249,115,22,.4)">
        <div style="font-size:12px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#fb923c">🎁 Programa de Indicação com Desconto</div>
        <p style="margin-top:6px;font-size:13.5px;color:#f1f5f9">${esc(textoIndicacao)}</p>
      </div>
    </div>
  </article>`
      : ""
  }

  ${
    cfg.slidesAtivos?.contato !== false
      ? `<!-- SLIDE 5: PRONTO PARA ACELERAR? -->
  <article class="slide">
    <div class="final">
      <h2 class="h-titulo">PRONTO PARA ACELERAR? <span>FALE COMIGO COMO PREFERIR</span></h2>
      <p class="sub" style="margin:12px auto 0">Tecnologia e estratégia sem complicações. Escolha o melhor formato para começarmos.</p>
      <div class="canais3">
        <a class="ccard" ${waCta ? `href="${esc(waCta)}" target="_blank"` : ""}>
          <div class="cico">💬</div>
          <h3>Mensagem de Texto</h3>
          <p>Envie seus dados e o seu maior desafio atual direto no WhatsApp.</p>
        </a>
        <a class="ccard" ${waCta ? `href="${esc(waCta)}" target="_blank"` : ""}>
          <div class="cico">🎤</div>
          <h3>Áudio ou Dúvida Rápida</h3>
          <p>Deixe uma mensagem rápida explicando o que a ${esc(ctx.nome)} precisa.</p>
        </a>
        <a class="ccard" ${waCta ? `href="${esc(waCta)}" target="_blank"` : ""}>
          <div class="cico">📅</div>
          <h3>Reunião de Alinhamento (15 min)</h3>
          <p>Agende uma conversa objetiva para traçarmos o seu plano de ação.</p>
        </a>
      </div>
      <div class="rodape-contato">
        <span>✉️ <b>CONTATO:</b> ${esc(emailExib)}</span>
        <span>💬 <b>WHATSAPP / REDES:</b> ${esc(foneExib)}${cfg.instagramContato && cfg.whatsappContato ? ` · ${esc(cfg.instagramContato)}` : ""}</span>
      </div>
    </div>
  </article>`
      : ""
  }
</div>
</body></html>`;
}
