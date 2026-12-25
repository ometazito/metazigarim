import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";
import { calcularInteligencia, carregarContextoDiagnostico } from "@/lib/inteligencia";
import { lerPropostaPersonalizada } from "@/lib/melhorias";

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
  subtituloEmpresa: "CONSULTORIA EM PRESENÇA DIGITAL E IA",
  slogan: "Sua empresa bem apresentada no celular, pronta para converter clientes pelo WhatsApp.",
  fraseRodapeCapa: "Entregamos tudo pronto e organizado para você focar no atendimento e nas vendas.",
  quemSomos:
    "Criamos e mantemos sua página profissional, cartão de visita digital e canais de contato no ar em tempo recorde — sem complicação técnica para você.",
  oQueEntregamos:
    "Você não precisa mexer em tecnologia: nossa equipe cuida da publicação, dos ajustes mensais e entrega relatórios claros de acessos e cliques no WhatsApp.",
  emailContato: "contato@metazito.cloud",
  whatsappContato: "",
  instagramContato: "@ometazito",
  siteContato: "",
  programaIndicacao:
    "Indique empresas parceiras para a Metazito e ganhe desconto real: de 10% a 25% de desconto nos planos mensais — e até 30% de desconto no plano Vitalício quando o cliente indicado fechar contrato.",
  planos: [
    {
      id: "basico",
      nome: "Básico Express",
      subtitulo: "Cartão de visita digital rápido para começar a atender melhor",
      preco: "R$ 89,90",
      periodicidade: "/mês",
      itens: [
        "Cartão de visita digital profissional otimizado para celular",
        "Botão direto para WhatsApp, telefone e localização no mapa",
        "Barra de redes sociais (Instagram, Facebook, TikTok ou YouTube)",
        "Link direto para o cliente avaliar sua empresa no Google",
        "Hospedagem segura, cadeado HTTPS e ajustes rápidos sob demanda",
      ],
    },
    {
      id: "intermediario",
      nome: "Intermediário",
      subtitulo: "Site completo + relatório mensal de resultados e atualizações",
      preco: "R$ 159,90",
      periodicidade: "/mês",
      itens: [
        "Tudo do plano Básico Express",
        "Site Profissional Completo personalizado com fotos e serviços",
        "Diagnóstico Digital inicial em PDF com pontos de melhoria",
        "Relatório mensal de acessos, cliques e desempenho enviado todo mês",
        "Atualizações mensais de fotos, promoções e informações do site",
      ],
    },
    {
      id: "avancado",
      nome: "Avançado",
      subtitulo: "Acompanhamento completo, pesquisas e inteligência aplicada",
      preco: "R$ 249,90",
      periodicidade: "/mês",
      destaque: true,
      itens: [
        "Tudo do plano Intermediário",
        "Pesquisa mensal de mercado e posicionamento da concorrência local",
        "Roteiro prático com o que enviar ou ajustar para vender mais",
        "Textos prontos de divulgação e respostas para avaliações de clientes",
        "Atualizações prioritárias ilimitadas no site + suporte dedicado",
      ],
    },
    {
      id: "vitalicio",
      nome: "Vitalício",
      subtitulo: "O site completo é seu em pagamento único, sem mensalidade",
      preco: "R$ 790,90",
      periodicidade: "pagamento único",
      itens: [
        "Site Profissional Completo personalizado com a identidade da empresa",
        "Cartão de visita digital com WhatsApp, redes sociais e avaliação Google",
        "Diagnóstico Digital inicial completo entregue em PDF",
        "Entrega definitiva no ar — pague uma única vez, sem mensalidade obrigatória",
        "Desconto especial de até 30% no programa de indicação ao fechar contrato",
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
    const planosSalvos = Array.isArray(parsed.planos) && parsed.planos.length === 4 ? parsed.planos : null;
    // Atualiza automaticamente da tabela antiga (130/180/210/800) para a nova tabela realista (89,90/159,90/249,90/790,90)
    const tabelaAntiga =
      planosSalvos &&
      planosSalvos.some((p) => p.id === "basico" && /130/.test(p.preco)) &&
      planosSalvos.some((p) => p.id === "vitalicio" && /800/.test(p.preco));
    return {
      ...CONFIG_APRESENTACAO_PADRAO,
      ...parsed,
      programaIndicacao: tabelaAntiga ? CONFIG_APRESENTACAO_PADRAO.programaIndicacao : parsed.programaIndicacao || CONFIG_APRESENTACAO_PADRAO.programaIndicacao,
      planos: planosSalvos && !tabelaAntiga ? planosSalvos : CONFIG_APRESENTACAO_PADRAO.planos,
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

const LOGO_CAPA_HTML = `<img src="/metazito-logo.jpg" alt="Metazito" style="width:132px;height:132px;border-radius:24px;object-fit:cover;border:1px solid rgba(249,115,22,.45);box-shadow:0 16px 40px rgba(249,115,22,.28)"/>`;
const LOGO_PEQUENO_HTML = `<img src="/metazito-logo.jpg" alt="Metazito" style="width:68px;height:68px;border-radius:16px;object-fit:cover;border:1px solid rgba(249,115,22,.45);box-shadow:0 10px 24px rgba(249,115,22,.22)"/>`;
const LOGO_MINI_HTML = `<img src="/metazito-logo.jpg" alt="Metazito" style="width:26px;height:26px;border-radius:7px;object-fit:cover;border:1px solid rgba(249,115,22,.4)"/>`;

const CSS_DECK_16X9 = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Inter,-apple-system,"Segoe UI",Roboto,sans-serif;color:#f8fafc;background:#020306;line-height:1.45}

/* Barra de ações (somente tela) */
.barra{position:sticky;top:0;z-index:40;background:rgba(6,7,10,.9);backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.08);padding:10px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.barra-esq{display:flex;align-items:center;gap:10px;font-size:12.5px;color:#cbd5e1}
.pill-formato{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:99px;background:rgba(249,115,22,.14);border:1px solid rgba(249,115,22,.4);color:#fed7aa;font-weight:800;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase}
.barra-dir{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.barra button,.barra a{border:1px solid rgba(249,115,22,.4);background:#0f1117;color:#f8fafc;font-weight:700;font-size:12.5px;padding:8px 14px;border-radius:9px;cursor:pointer;text-decoration:none;transition:all .15s}
.barra button:hover,.barra a:hover{border-color:#f97316;background:#171a23}
.barra button.prim{background:#f97316;color:#07080b;border-color:#f97316}
.barra button.prim:hover{background:#fb923c}

/* Palco 16:9 estilo PowerPoint */
.deck{padding:24px 16px 48px;display:flex;flex-direction:column;align-items:center;gap:24px}
.slide-stage{position:relative;width:1280px;height:720px;flex:none}
.slide{position:relative;width:1280px;height:720px;transform-origin:top left;background:#07080c;border:1px solid rgba(255,255,255,.1);border-radius:18px;overflow:hidden;box-shadow:0 28px 70px rgba(0,0,0,.72);display:flex;flex-direction:column;justify-content:space-between}

/* Modo Apresentação Tela Cheia (F5) */
body.apresentando{overflow:hidden;background:#000}
body.apresentando .barra{display:none}
body.apresentando .deck{padding:0;gap:0;width:100vw;height:100vh;justify-content:center;align-items:center}
body.apresentando .slide-stage{display:none}
body.apresentando .slide-stage.ativo{display:block}
body.apresentando .slide{border-radius:0;border:none;box-shadow:none}
.controles-f5{display:none;position:fixed;bottom:16px;right:20px;z-index:60;gap:8px;align-items:center;background:rgba(10,12,18,.86);border:1px solid rgba(249,115,22,.45);padding:6px 10px;border-radius:99px;backdrop-filter:blur(8px)}
body.apresentando .controles-f5{display:flex}
.controles-f5 button{background:rgba(255,255,255,.08);color:#fff;border:none;border-radius:99px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer}
.controles-f5 button:hover{background:#f97316;color:#07080b}
.controles-f5 span{font-size:12px;font-weight:800;color:#fed7aa;padding:0 6px}

/* Cabeçalho e rodapé fixos de cada slide */
.sl-body{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:38px 54px 20px;min-height:0}
.sl-eyebrow{font-size:11.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#f97316;margin-bottom:6px}
.h-titulo{font-size:34px;line-height:1.06;font-weight:900;letter-spacing:-.02em;text-transform:uppercase;color:#fff}
.h-titulo span{color:#f97316}
.h-titulo.quebra span{display:block}
.sub{margin-top:8px;font-size:14.5px;color:#cbd5e1;max-width:78ch}
.sl-foot{flex:none;height:44px;padding:0 54px;border-top:1px solid rgba(249,115,22,.22);background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#94a3b8}
.sl-foot-l{display:flex;align-items:center;gap:10px;font-weight:700;color:#cbd5e1}
.sl-num{font-weight:900;letter-spacing:.08em;color:#f97316}

/* Slide 1: Capa horizontal 16:9 Metazito */
.slide-capa{background:radial-gradient(760px 340px at 78% 96%,rgba(249,115,22,.46),transparent 70%),radial-gradient(540px 280px at 18% 100%,rgba(249,115,22,.2),transparent 72%),radial-gradient(520px 260px at 85% 12%,rgba(249,115,22,.12),transparent 70%),#06070a}
.capa-wrap{flex:1;padding:44px 64px 28px;display:flex;flex-direction:column;justify-content:space-between}
.capa-meta{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fb923c}
.capa-centro{display:flex;align-items:center;gap:34px;margin:auto 0}
.capa-sep{width:3px;height:142px;border-radius:99px;background:linear-gradient(180deg,transparent,#f97316,transparent)}
.marca-nome{font-size:66px;font-weight:900;letter-spacing:.04em;line-height:.96;color:#fff}
.marca-sub{margin-top:8px;font-size:20px;font-weight:800;letter-spacing:.12em;color:#f97316;text-transform:uppercase}
.capa-lead{margin-top:14px;font-size:19px;color:#cbd5e1;max-width:46ch}
.cliente-pill{display:inline-flex;align-items:center;gap:10px;margin-top:22px;padding:9px 18px;border-radius:99px;background:rgba(249,115,22,.16);border:1px solid rgba(249,115,22,.45);font-size:14px;font-weight:700;color:#fed7aa}
.horizonte{padding-top:20px;border-top:1px solid rgba(249,115,22,.35);display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:15px;color:#e2e8f0}
.horizonte b{color:#fb923c}

/* Slides internos */
.slide-interno{background:radial-gradient(560px 320px at 96% 8%,rgba(249,115,22,.14),transparent 70%),radial-gradient(460px 260px at 4% 92%,rgba(249,115,22,.08),transparent 72%),#07080c}
.split{display:grid;grid-template-columns:1.08fr .92fr;gap:26px;margin-top:18px;align-items:stretch;flex:1;min-height:0}
.lista-cards{display:grid;gap:13px;align-content:center}
.icard{display:flex;gap:16px;align-items:flex-start;padding:16px 18px;border-radius:15px;background:rgba(255,255,255,.032);border:1px solid rgba(255,255,255,.09)}
.iico{flex:none;width:46px;height:46px;border-radius:12px;background:rgba(249,115,22,.14);border:1px solid rgba(249,115,22,.4);display:grid;place-items:center;color:#f97316;font-size:20px;font-weight:900}
.icard h3{font-size:15px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;color:#fff}
.icard p{margin-top:4px;font-size:13.2px;color:#94a3b8;line-height:1.42}

/* Raio-X lateral */
.raiox{border-radius:18px;padding:20px 22px;background:linear-gradient(180deg,rgba(249,115,22,.12),rgba(255,255,255,.02));border:1px solid rgba(249,115,22,.38);display:flex;flex-direction:column;justify-content:space-between}
.raiox h4{font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#fb923c}
.raiox .rnome{margin-top:4px;font-size:20px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rmets{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
.rmet{border-radius:11px;padding:9px 10px;background:rgba(0,0,0,.48);border:1px solid rgba(255,255,255,.08)}
.rmet small{display:block;font-size:9.5px;text-transform:uppercase;letter-spacing:.07em;color:#94a3b8}
.rmet strong{display:block;font-size:17px;font-weight:900;color:#fff;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.barras-imp{margin-top:12px;display:grid;gap:7px}
.bimp{font-size:11.5px;color:#cbd5e1}
.bimp-top{display:flex;justify-content:space-between;align-items:center}
.bimp-trilha{height:6px;background:rgba(255,255,255,.1);border-radius:99px;margin-top:3px;overflow:hidden}
.bimp-fill{height:100%;background:linear-gradient(90deg,#f97316,#fb923c);border-radius:99px}
.rlista{list-style:none;margin-top:12px;display:grid;gap:6px}
.rlista li{font-size:12.5px;color:#e2e8f0;padding-left:16px;position:relative;line-height:1.35}
.rlista li::before{content:"→";position:absolute;left:0;color:#f97316;font-weight:900}
.btn-laranja{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;width:100%;padding:10px 16px;border-radius:11px;background:#f97316;color:#07080b;font-weight:800;font-size:13px;text-decoration:none}

/* Planos lado a lado (4 colunas widescreen!) */
.planos4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px;flex:1;min-height:0}
.plano{border-radius:16px;padding:16px 16px 14px;background:rgba(255,255,255,.032);border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;justify-content:space-between}
.plano.destaque{border-color:#f97316;background:linear-gradient(180deg,rgba(249,115,22,.16),rgba(255,255,255,.02));box-shadow:0 0 0 1px rgba(249,115,22,.28)}
.plano.vitalicio{border-color:#eab308;background:linear-gradient(180deg,rgba(234,179,8,.13),rgba(255,255,255,.02))}
.badge{display:inline-block;font-size:9.5px;font-weight:900;text-transform:uppercase;letter-spacing:.1em;padding:3px 9px;border-radius:99px;background:#f97316;color:#07080b;margin-bottom:6px}
.plano.vitalicio .badge{background:#eab308}
.plano h3{font-size:18px;font-weight:900;color:#fff}
.plano .psub{font-size:11.5px;color:#94a3b8;margin-top:2px;min-height:30px;line-height:1.3}
.preco{margin:10px 0 8px;font-size:28px;font-weight:900;color:#fff;letter-spacing:-.02em;line-height:1}
.preco span{display:block;margin-top:3px;font-size:11.5px;font-weight:600;color:#94a3b8}
.plano ul{list-style:none;display:grid;gap:5.5px;margin-top:6px}
.plano li{font-size:11.8px;color:#cbd5e1;padding-left:15px;position:relative;line-height:1.3}
.plano li::before{content:"✓";position:absolute;left:0;color:#f97316;font-weight:900}
.faixa-indicacao{margin-top:14px;padding:12px 18px;border-radius:14px;background:linear-gradient(135deg,rgba(249,115,22,.16),rgba(234,179,8,.09));border:1px solid rgba(249,115,22,.42);display:flex;align-items:center;gap:14px}
.faixa-indicacao strong{flex:none;font-size:11.5px;font-weight:900;letter-spacing:.09em;text-transform:uppercase;color:#fb923c}
.faixa-indicacao p{font-size:12.5px;color:#f1f5f9;line-height:1.35}

/* Slide final 16:9 */
.slide-final{background:radial-gradient(640px 300px at 50% 0%,rgba(249,115,22,.22),transparent 70%),radial-gradient(460px 240px at 50% 100%,rgba(249,115,22,.14),transparent 70%),#07080c}
.final-wrap{flex:1;padding:48px 64px 26px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.canais3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:32px;width:100%}
.ccard{padding:28px 24px;border-radius:18px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.1);text-decoration:none;color:inherit;display:flex;flex-direction:column;align-items:center;text-align:center}
.ccard:hover{border-color:#f97316}
.ccard .cico{width:58px;height:58px;border-radius:16px;background:rgba(249,115,22,.14);border:1px solid rgba(249,115,22,.4);display:grid;place-items:center;font-size:28px;margin-bottom:14px}
.ccard h3{font-size:16px;font-weight:900;text-transform:uppercase;color:#fff}
.ccard p{margin-top:8px;font-size:13.5px;color:#94a3b8;line-height:1.45}
.rodape-contato{margin-top:34px;padding:14px 26px;border-radius:99px;background:rgba(255,255,255,.04);border:1px solid rgba(249,115,22,.32);display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:26px;font-size:14px;color:#e2e8f0}
.rodape-contato b{color:#f97316}

/* Grade 2x2 para Roteiro de Aplicação e Slides Extras */
.grid2{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:18px;flex:1;align-content:center}
.etapa{display:flex;gap:16px;align-items:flex-start;padding:20px;border-radius:16px;background:rgba(255,255,255,.034);border:1px solid rgba(255,255,255,.09)}
.num{flex:none;width:48px;height:48px;border-radius:13px;background:rgba(249,115,22,.16);border:1px solid rgba(249,115,22,.45);display:grid;place-items:center;color:#f97316;font-weight:900;font-size:18px}
.etapa h3{font-size:15.5px;font-weight:800;color:#fff;text-transform:uppercase}
.etapa p{margin-top:6px;font-size:13.5px;color:#94a3b8;line-height:1.42}

/* PDF 16:9 HORIZONTAL EXATO (PowerPoint Widescreen 13.333in x 7.5in = 338.67mm x 190.5mm) */
@page{size:338.67mm 190.5mm;margin:0}
@media print{
  html,body{background:#07080c !important;width:1280px !important;margin:0 !important;padding:0 !important;overflow:visible !important}
  .barra,.controles-f5{display:none !important}
  .deck{padding:0 !important;margin:0 !important;gap:0 !important;display:block !important;width:1280px !important}
  .slide-stage{display:block !important;width:1280px !important;height:719px !important;margin:0 !important;padding:0 !important;page-break-after:always;break-after:page;overflow:hidden !important}
  .slide-stage:last-child{page-break-after:auto;break-after:auto}
  .slide{transform:none !important;width:1280px !important;height:719px !important;border:none !important;border-radius:0 !important;box-shadow:none !important}
}
`;

const SCRIPT_DECK_16X9 = `<script>
(function(){
  var atual = 0;
  var stages = Array.prototype.slice.call(document.querySelectorAll('.slide-stage'));
  var ind = document.getElementById('f5-ind');

  function ajustarEscala(){
    var f5 = document.body.classList.contains('apresentando');
    var padW = f5 ? 0 : 32;
    var padH = f5 ? 0 : 0;
    var scaleW = (window.innerWidth - padW) / 1280;
    var scale = f5 ? Math.min(window.innerWidth / 1280, window.innerHeight / 720) : Math.min(1, Math.max(0.24, scaleW));
    stages.forEach(function(st){
      var sl = st.querySelector('.slide');
      if(!sl) return;
      sl.style.transform = 'scale(' + scale + ')';
      st.style.width = Math.round(1280 * scale) + 'px';
      st.style.height = Math.round(720 * scale) + 'px';
    });
  }

  function mostrar(i){
    atual = Math.max(0, Math.min(stages.length - 1, i));
    stages.forEach(function(st, idx){ st.classList.toggle('ativo', idx === atual); });
    if(ind) ind.textContent = String(atual + 1).padStart(2, '0') + ' / ' + String(stages.length).padStart(2, '0');
  }

  window.alternarApresentacao = function(){
    var ativar = !document.body.classList.contains('apresentando');
    document.body.classList.toggle('apresentando', ativar);
    mostrar(atual);
    ajustarEscala();
    if(ativar && document.documentElement.requestFullscreen){
      document.documentElement.requestFullscreen().catch(function(){});
    } else if(!ativar && document.fullscreenElement && document.exitFullscreen){
      document.exitFullscreen().catch(function(){});
    }
  };

  window.moverSlide = function(delta){ mostrar(atual + delta); };

  window.addEventListener('keydown', function(e){
    if(!document.body.classList.contains('apresentando')) return;
    if(e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown'){ e.preventDefault(); moverSlide(1); }
    else if(e.key === 'ArrowLeft' || e.key === 'PageUp'){ e.preventDefault(); moverSlide(-1); }
    else if(e.key === 'Escape'){ window.alternarApresentacao(); }
  });

  document.addEventListener('fullscreenchange', function(){
    if(!document.fullscreenElement && document.body.classList.contains('apresentando')){
      document.body.classList.remove('apresentando');
      ajustarEscala();
    }
  });

  window.addEventListener('beforeprint', function(){
    stages.forEach(function(st){
      var sl = st.querySelector('.slide');
      if(sl) sl.style.transform = 'none';
      st.style.width = '1280px';
      st.style.height = '719px';
    });
  });
  window.addEventListener('afterprint', ajustarEscala);
  window.addEventListener('resize', ajustarEscala);
  mostrar(0);
  ajustarEscala();
})();
</script>`;

function envolverSlide(
  conteudoInterno: string,
  classeSlide: string,
  rodapeEsquerda: string,
  indice: number,
  total: number,
  semRodapePadrao = false,
): string {
  const numStr = `${String(indice).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  return `<div class="slide-stage">
  <article class="slide ${classeSlide}">
    ${conteudoInterno}
    ${
      semRodapePadrao
        ? ""
        : `<footer class="sl-foot">
      <div class="sl-foot-l">${LOGO_MINI_HTML}<span>${rodapeEsquerda}</span></div>
      <span class="sl-num">${numStr}</span>
    </footer>`
    }
  </article>
</div>`;
}

export async function renderizarApresentacaoComercial(negocioId: string, modo: "comercial" | "aplicacao" = "comercial"): Promise<string | null> {
  const [ctx, cfg, baseUrl, previa, propostaSobMedida] = await Promise.all([
    carregarContextoDiagnostico(negocioId),
    lerConfigApresentacao(),
    enderecoPublico(),
    db.previa.findFirst({
      where: { negocioId, status: { not: "DESCARTADA" } },
      orderBy: { criadoEm: "desc" },
      select: { slug: true, linkPublico: true },
    }),
    lerPropostaPersonalizada(negocioId),
  ]);
  if (!ctx) return null;
  const planosExibicao =
    propostaSobMedida?.planosAjustados && propostaSobMedida.planosAjustados.length === 4
      ? propostaSobMedida.planosAjustados
      : cfg.planos;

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
    "Indique empresas parceiras para a Metazito e ganhe desconto real: de 10% a 25% de desconto nos planos mensais — e até 30% de desconto no plano Vitalício quando o cliente indicado fechar contrato.";

  const impactoRedes = ctx.instagram ? 80 : 25;
  const impactoGoogle = Math.min(100, Math.round(((ctx.nota ?? 3.5) / 5) * 55 + (ctx.avaliacoes >= 100 ? 45 : ctx.avaliacoes >= 30 ? 25 : 10)));
  const impactoSite = intel.tipoSite === "próprio" ? 85 : intel.tipoSite === "plataforma" ? 40 : intel.tipoSite === "rede social" ? 25 : 10;
  const rodapeComum = `${esc(cfg.nomeEmpresa)} · ${esc(ctx.nome)}`;

  if (modo === "aplicacao") {
    const slideAplicacao = envolverSlide(
      `<div class="sl-body">
        <div style="display:flex;align-items:center;gap:18px">
          ${LOGO_PEQUENO_HTML}
          <div>
            <div class="sl-eyebrow">${esc(cfg.nomeEmpresa)} · ROTEIRO DE APLICAÇÃO (REUNIÃO ONLINE)</div>
            <h1 class="h-titulo">COMO APLICAMOS NA <span>${esc(ctx.nome)}</span></h1>
            <p class="sub" style="margin-top:4px">Plano prático em 4 etapas para alinhar cada entrega, prazo e procedimento de implementação.</p>
          </div>
        </div>
        <div class="grid2">
          <div class="etapa"><div class="num">01</div><div><h3>Alinhamento &amp; Coleta (Reunião de 15 min)</h3><p>Validamos diferenciais, serviços principais, fotos reais da empresa, horários de funcionamento (seg–dom) e canais de atendimento.</p></div></div>
          <div class="etapa"><div class="num">02</div><div><h3>Cartão Digital &amp; Site Blindado</h3><p>Publicamos sua página rápida e segura (HTTPS, sem vulnerabilidades de plugins) com botão de WhatsApp, redes sociais e link de avaliação no Google.</p></div></div>
          <div class="etapa"><div class="num">03</div><div><h3>Pesquisa, Conteúdo &amp; Reputação</h3><p>Entregamos o roteiro pronto do que você precisa enviar, sugestões de textos e ações simples para fortalecer a imagem da ${esc(ctx.nome)} na região.</p></div></div>
          <div class="etapa"><div class="num">04</div><div><h3>Acompanhamento Mensal &amp; Melhoria</h3><p>Todo fim de mês entregamos o relatório real de acessos, cliques no WhatsApp e evolução, ajustando ofertas e fotos conforme a demanda.</p></div></div>
        </div>
        <div class="faixa-indicacao">
          <strong>🎁 Programa de Indicação</strong>
          <p>${esc(textoIndicacao)}</p>
        </div>
      </div>`,
      "slide-interno",
      `${esc(cfg.nomeEmpresa)} · ${esc(emailExib)} · ${esc(foneExib)} · ${hoje}`,
      1,
      1,
    );

    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Plano de Aplicação · ${esc(ctx.nome)} · ${esc(cfg.nomeEmpresa)}</title>
<style>${CSS_DECK_16X9}</style></head><body>
<div class="barra">
  <div class="barra-esq">
    <span class="pill-formato">Slides 16:9 Horizontal</span>
    <span>Formato PowerPoint · 1 slide</span>
  </div>
  <div class="barra-dir">
    <button type="button" onclick="alternarApresentacao()">Tela Cheia</button>
    <a href="${esc(`${baseUrl}/apresentacao/${negocioId}`)}">Ver Proposta Comercial</a>
    <button type="button" class="prim" onclick="window.print()">Salvar Material em PDF (16:9)</button>
  </div>
</div>
<div class="deck">${slideAplicacao}</div>
<div class="controles-f5">
  <span id="f5-ind">01 / 01</span>
  <button type="button" onclick="alternarApresentacao()">Sair (Esc)</button>
</div>
${SCRIPT_DECK_16X9}
</body></html>`;
  }

  const pontosFaltantes: string[] = [];
  if (intel.tipoSite !== "próprio") pontosFaltantes.push("Site Express próprio e rápido no celular conectado ao Google");
  if (!ctx.instagram) pontosFaltantes.push("Cartão de visita digital integrando Instagram e redes sociais");
  if ((ctx.avaliacoes ?? 0) < 100 || (ctx.nota ?? 0) < 4.5) pontosFaltantes.push("Estratégia de avaliações 5 estrelas no Google Maps direto pelo site");
  if (!ctx.temHorarios) pontosFaltantes.push("Perfil completo no Google Meu Negócio (horários, fotos e descrição)");
  pontosFaltantes.push("Relatório mensal de acessos, cliques e novos contatos no WhatsApp");

  type SlideDef = { classe: string; html: string; semRodapePadrao?: boolean };
  const slidesDefs: SlideDef[] = [];

  // SLIDE 1: CAPA 16:9 METAZITO
  slidesDefs.push({
    classe: "slide-capa",
    semRodapePadrao: true,
    html: `<div class="capa-wrap">
      <div class="capa-meta">
        <span>PROPOSTA COMERCIAL PERSONALIZADA</span>
        <span>${hoje}</span>
      </div>
      <div class="capa-centro">
        ${LOGO_CAPA_HTML}
        <div class="capa-sep"></div>
        <div>
          <div class="marca-nome">${esc(cfg.nomeEmpresa)}</div>
          <div class="marca-sub">${esc(subtituloMarca)}</div>
          <p class="capa-lead">${esc(cfg.slogan)}</p>
          <div class="cliente-pill">Proposta exclusiva preparada para ${esc(ctx.nome)}${ctx.cidade ? ` · ${esc(ctx.cidade)}` : ""}</div>
        </div>
      </div>
      <div class="horizonte">
        <span>🚀 <b>${esc(fraseCapa)}</b></span>
        <span>${esc(emailExib)}</span>
      </div>
    </div>`,
  });

  // SLIDE 2: PACOTE DE PRESENÇA DIGITAL RÁPIDA + RAIO-X DO CLIENTE
  if (cfg.slidesAtivos?.presenca !== false) {
    slidesDefs.push({
      classe: "slide-interno",
      html: `<div class="sl-body">
        <div>
          <div class="sl-eyebrow">DIAGNÓSTICO &amp; SOLUÇÃO</div>
          <h2 class="h-titulo">PACOTE DE <span>PRESENÇA DIGITAL RÁPIDA</span></h2>
          <p class="sub">${esc(cfg.quemSomos)}</p>
        </div>
        <div class="split">
          <div class="lista-cards">
            <div class="icard">
              <div class="iico">🌐</div>
              <div>
                <h3>Cartão Digital &amp; Site Profissional</h3>
                <p>Página rápida e blindada no celular com identidade própria, botão direto para WhatsApp, redes sociais e botão de avaliação 5 estrelas no Google.</p>
              </div>
            </div>
            <div class="icard">
              <div class="iico">🔒</div>
              <div>
                <h3>Segurança &amp; Zero Dor de Cabeça</h3>
                <p>Estrutura moderna com certificado HTTPS e proteção anti-invasão — sem sistemas lentos ou vulneráveis para a ${esc(ctx.nome)} se preocupar.</p>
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
            <div>
              <h4>Raio-X Atual da Empresa</h4>
              <div class="rnome">${esc(ctx.nome)}</div>
              <div class="rmets">
                <div class="rmet"><small>Nota Google</small><strong>${ctx.nota ? `★ ${ctx.nota.toFixed(1).replace(".", ",")}` : "—"}</strong></div>
                <div class="rmet"><small>Avaliações</small><strong>${ctx.avaliacoes}</strong></div>
                <div class="rmet"><small>Site atual</small><strong>${esc(intel.tipoSite)}</strong></div>
                <div class="rmet"><small>Potencial</small><strong>${intel.score}/100</strong></div>
              </div>
              <div class="barras-imp">
                <div class="bimp"><div class="bimp-top"><span>Impacto no Google Maps</span><b>${impactoGoogle}%</b></div><div class="bimp-trilha"><div class="bimp-fill" style="width:${impactoGoogle}%"></div></div></div>
                <div class="bimp"><div class="bimp-top"><span>Presença em Site Próprio</span><b>${impactoSite}%</b></div><div class="bimp-trilha"><div class="bimp-fill" style="width:${impactoSite}%"></div></div></div>
                <div class="bimp"><div class="bimp-top"><span>Conexão Redes Sociais</span><b>${impactoRedes}%</b></div><div class="bimp-trilha"><div class="bimp-fill" style="width:${impactoRedes}%"></div></div></div>
              </div>
              <ul class="rlista">
                ${pontosFaltantes.slice(0, 4).map((p) => `<li>${esc(p)}</li>`).join("")}
              </ul>
            </div>
            ${linkPrevia ? `<a class="btn-laranja" href="${esc(linkPrevia)}" target="_blank">Abrir prévia do novo site ↗</a>` : ""}
          </aside>
        </div>
      </div>`,
    });
  }

  // SLIDE 3: MENTORIA DE INTELIGÊNCIA ARTIFICIAL & RESULTADOS
  if (cfg.slidesAtivos?.mentoriaIa !== false) {
    slidesDefs.push({
      classe: "slide-interno",
      html: `<div class="sl-body">
        <div>
          <div class="sl-eyebrow">ACOMPANHAMENTO &amp; INTELIGÊNCIA</div>
          <h2 class="h-titulo">GESTÃO COMPLETA E <span>RESULTADOS MENSAIS</span></h2>
          <p class="sub">Nossa equipe cuida da pesquisa, das atualizações e dos relatórios — você recebe tudo mastigado e pronto para focar nos seus clientes.</p>
        </div>
        <div class="split">
          <div class="lista-cards">
            <div class="icard">
              <div class="iico">📊</div>
              <div>
                <h3>Relatório Mensal de Desempenho</h3>
                <p>Todo mês você recebe o resumo claro de acessos, cliques no WhatsApp e evolução digital da ${esc(ctx.nome)}, sem complicação.</p>
              </div>
            </div>
            <div class="icard">
              <div class="iico">🧭</div>
              <div>
                <h3>Pesquisa Regional &amp; Roteiro Prático</h3>
                <p>Analisamos seu mercado na região e enviamos orientações prontas de fotos, promoções e respostas para multiplicar avaliações e contatos.</p>
              </div>
            </div>
            <div class="icard">
              <div class="iico">🚀</div>
              <div>
                <h3>Atualizações Ágeis no WhatsApp</h3>
                <p>Mudou preço, horário, foto ou lançou uma oferta? Basta mandar no WhatsApp da Metazito que atualizamos seu site rapidamente.</p>
              </div>
            </div>
          </div>

          <aside class="raiox">
            <div>
              <h4>Prova Real Todo Mês</h4>
              <div class="rnome">Relatório de Resultados</div>
              <p style="margin-top:8px;font-size:13px;color:#cbd5e1">Nos planos mensais você recebe um resumo executivo com os números reais do seu site — sem achismo:</p>
              <div class="rmets" style="grid-template-columns:1fr 1fr;margin-top:14px">
                <div class="rmet"><small>Tráfego</small><strong>Acessos diários</strong></div>
                <div class="rmet"><small>Conversão</small><strong>Cliques WhatsApp</strong></div>
                <div class="rmet"><small>Localização</small><strong>Rotas no Maps</strong></div>
                <div class="rmet"><small>Dispositivos</small><strong>Celular vs PC</strong></div>
              </div>
              <ul class="rlista" style="margin-top:14px">
                <li>Total de acessos únicos acompanhados dia a dia</li>
                <li>Cliques diretos nos botões de WhatsApp e telefone</li>
                <li>Cliques em “Como chegar” no Google Maps</li>
                <li>Ajustes mensais de fotos, ofertas e campanhas</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>`,
    });
  }

  // SLIDES EXTRAS PERSONALIZADOS
  for (const sx of cfg.slidesExtras ?? []) {
    slidesDefs.push({
      classe: "slide-interno",
      html: `<div class="sl-body">
        <div>
          <div class="sl-eyebrow">SOLUÇÃO PERSONALIZADA</div>
          <h2 class="h-titulo">${esc(sx.titulo)} <span>${esc(sx.destaque)}</span></h2>
          <p class="sub">${esc(sx.subtitulo)}</p>
        </div>
        <div class="grid2">
          ${sx.pontos
            .slice(0, 6)
            .map(
              (pt, i) => `<div class="etapa"><div class="num">0${i + 1}</div><div><h3>Destaque ${i + 1}</h3><p>${esc(pt)}</p></div></div>`,
            )
            .join("")}
        </div>
      </div>`,
    });
  }

  // SLIDE 4: PLANOS E INVESTIMENTO (4 COLUNAS LADO A LADO)
  if (cfg.slidesAtivos?.planos !== false) {
    slidesDefs.push({
      classe: "slide-interno",
      html: `<div class="sl-body">
        <div>
          <div class="sl-eyebrow">INVESTIMENTO · ${esc(ctx.nome)}${propostaSobMedida ? ` · CONDIÇÃO PERSONALIZADA${propostaSobMedida.descontoPercent > 0 ? ` (${propostaSobMedida.descontoPercent}% OFF)` : ""}` : ""}</div>
          <h2 class="h-titulo">ESCOLHA O PLANO <span>IDEAL</span></h2>
          <p class="sub">${
            propostaSobMedida
              ? `Valores calibrados sob medida para a realidade da ${esc(ctx.nome)}, com acompanhamento contínuo ou entrega vitalícia.${propostaSobMedida.taxaSetup > 0 ? ` Taxa única de implantação: R$ ${propostaSobMedida.taxaSetup.toLocaleString("pt-BR")}.` : ""}`
              : "Planos mensais com acompanhamento contínuo e relatórios de desempenho, ou plano Vitalício com entrega definitiva do material."
          }</p>
        </div>
        <div class="planos4">
          ${planosExibicao
            .map(
              (p) => `<div class="plano ${p.destaque ? "destaque" : ""} ${p.id === "vitalicio" ? "vitalicio" : ""}">
            <div>
              ${p.destaque ? `<span class="badge">Mais escolhido</span>` : p.id === "vitalicio" ? `<span class="badge">Entrega definitiva</span>` : `<span style="display:inline-block;height:22px"></span>`}
              <h3>${esc(p.nome)}</h3>
              <p class="psub">${esc(p.subtitulo)}</p>
              <div class="preco">${esc(p.preco)} <span>${esc(p.periodicidade)}</span></div>
              <ul>${p.itens.slice(0, 5).map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
            </div>
          </div>`,
            )
            .join("")}
        </div>
        <div class="faixa-indicacao">
          <strong>🎁 Programa de Indicação</strong>
          <p>${esc(textoIndicacao)}</p>
        </div>
      </div>`,
    });
  }

  // SLIDE 5: PRONTO PARA ACELERAR? (CONTATO)
  if (cfg.slidesAtivos?.contato !== false) {
    slidesDefs.push({
      classe: "slide-final",
      html: `<div class="final-wrap">
        <div class="sl-eyebrow">PRÓXIMO PASSO</div>
        <h2 class="h-titulo quebra" style="font-size:40px">PRONTO PARA ACELERAR? <span>FALE COMIGO COMO PREFERIR</span></h2>
        <p class="sub" style="margin-top:10px">Tecnologia e estratégia sem complicações. Escolha o melhor formato para começarmos hoje mesmo.</p>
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
      </div>`,
    });
  }

  const totalSlides = slidesDefs.length;
  const slidesHtml = slidesDefs
    .map((s, idx) => envolverSlide(s.html, s.classe, rodapeComum, idx + 1, totalSlides, s.semRodapePadrao))
    .join("\n");

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><title>Apresentação · ${esc(ctx.nome)} · ${esc(cfg.nomeEmpresa)}</title>
<style>${CSS_DECK_16X9}</style></head><body>
<div class="barra">
  <div class="barra-esq">
    <span class="pill-formato">Slides 16:9 Horizontal</span>
    <span>Formato PowerPoint · ${totalSlides} slides · Dica: mantenha “Gráficos de segundo plano” ligado ao salvar PDF</span>
  </div>
  <div class="barra-dir">
    <button type="button" onclick="alternarApresentacao()">Apresentar (Tela Cheia)</button>
    <a href="${esc(`${baseUrl}/apresentacao/${negocioId}?modo=aplicacao`)}" target="_blank">Material de Aplicação</a>
    <a href="${esc(linkDiagnostico)}" target="_blank">Diagnóstico</a>
    <a href="${esc(linkRelatorio)}" target="_blank">Relatório</a>
    <button type="button" class="prim" onclick="window.print()">Salvar PDF Horizontal (16:9)</button>
  </div>
</div>

<div class="deck">
${slidesHtml}
</div>

<div class="controles-f5">
  <button type="button" onclick="moverSlide(-1)">◀ Anterior</button>
  <span id="f5-ind">01 / ${String(totalSlides).padStart(2, "0")}</span>
  <button type="button" onclick="moverSlide(1)">Próximo ▶</button>
  <button type="button" onclick="alternarApresentacao()">Sair (Esc)</button>
</div>
${SCRIPT_DECK_16X9}
</body></html>`;
}
