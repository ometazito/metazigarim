"use client";

import {
  Calculator,
  Check,
  Copy,
  ExternalLink,
  FileSignature,
  Loader2,
  MessageCircle,
  Presentation,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import type { ConfigApresentacao, PlanoApresentacao } from "@/lib/apresentacao";
import type { DadosCnpj } from "@/lib/estudio";
import type { AnaliseRealidade, ContratoDigital, PorteEstabelecimento, PropostaPersonalizada } from "@/lib/melhorias";

type NegocioResumo = {
  id: string;
  nome: string;
  categoria: string | null;
  cidade: string | null;
  nota: number | null;
  avaliacoes: number;
  whatsapp: string | null;
  telefone: string | null;
  endereco: string | null;
  etapa: string;
};

const PORTES: { id: PorteEstabelecimento; rotulo: string; mult: number; faixa: string; dica: string }[] = [
  { id: "micro", rotulo: "Micro / Autônomo", mult: 0.75, faixa: "R$ 3k–10k/mês", dica: "Preço acessível (−25%) para facilitar entrada" },
  { id: "pequeno", rotulo: "Pequeno Porte", mult: 1.0, faixa: "R$ 10k–35k/mês", dica: "Tabela padrão equilibrada (1,0×)" },
  { id: "medio", rotulo: "Médio Porte", mult: 1.35, faixa: "R$ 35k–100k/mês", dica: "Escopo corporativo (+35%)" },
  { id: "alto_padrao", rotulo: "Alto Padrão / Clínica", mult: 1.75, faixa: "R$ 100k+/mês", dica: "Atendimento premium + IA (+75%)" },
];

function parseReais(txt: string): number {
  const n = Number.parseFloat(
    String(txt ?? "")
      .replace(/[^\d.,]/g, "")
      .replace(/\.(?=\d{3}(?:\D|$))/g, "")
      .replace(",", "."),
  );
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function fmtReais(v: number): string {
  const temCentavos = Math.abs(v - Math.round(v)) > 0.004;
  return `R$ ${v.toLocaleString("pt-BR", {
    minimumFractionDigits: temCentavos ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

function recalcularPlanos(
  basePlanos: PlanoApresentacao[],
  porte: PorteEstabelecimento,
  descontoPercent: number,
  recomendado: PlanoApresentacao["id"],
): PlanoApresentacao[] {
  const mult = PORTES.find((p) => p.id === porte)?.mult ?? 1;
  const fator = mult * (1 - Math.max(0, Math.min(40, descontoPercent)) / 100);
  return basePlanos.map((p) => {
    const base =
      parseReais(p.preco) ||
      (p.id === "basico" ? 89.9 : p.id === "intermediario" ? 159.9 : p.id === "avancado" ? 249.9 : 790.9);
    const val =
      Math.abs(fator - 1) < 0.001
        ? base
        : Math.max(p.id === "vitalicio" ? 490.9 : 69.9, Math.round((base * fator) / 5) * 5 - 0.1);
    return {
      ...p,
      preco: fmtReais(val),
      destaque: p.id === recomendado,
    };
  });
}

function waLink(fone: string | null | undefined, texto: string): string | null {
  const d = String(fone ?? "").replace(/\D/g, "");
  if (d.length < 10) return null;
  const full = d.startsWith("55") ? d : `55${d}`;
  return `https://wa.me/${full}?text=${encodeURIComponent(texto)}`;
}

export function PainelMelhorias({
  negocios,
  negocioInicialId,
  configApresentacao,
  contratosIniciais,
  propostasCountInicial,
  baseUrl,
}: {
  negocios: NegocioResumo[];
  negocioInicialId: string;
  configApresentacao: ConfigApresentacao;
  contratosIniciais: ContratoDigital[];
  propostasCountInicial: number;
  baseUrl: string;
}) {
  const [negocioId, setNegocioId] = useState(negocioInicialId || negocios[0]?.id || "");
  const [carregando, setCarregando] = useState(false);
  const [analise, setAnalise] = useState<AnaliseRealidade | null>(null);
  const [cnpjDados, setCnpjDados] = useState<DadosCnpj | null>(null);
  const [propostaSalva, setPropostaSalva] = useState<PropostaPersonalizada | null>(null);

  // Estado do calculador dinâmico
  const [porte, setPorte] = useState<PorteEstabelecimento>("pequeno");
  const [descontoPercent, setDescontoPercent] = useState(0);
  const [taxaSetup, setTaxaSetup] = useState(0);
  const [planoRecomendado, setPlanoRecomendado] = useState<PlanoApresentacao["id"]>("intermediario");
  const [observacoes, setObservacoes] = useState("");
  const [planos, setPlanos] = useState<PlanoApresentacao[]>(configApresentacao.planos);
  const [salvandoProposta, setSalvandoProposta] = useState(false);
  const [msgProposta, setMsgProposta] = useState<string | null>(null);
  const [propostasCount, setPropostasCount] = useState(propostasCountInicial);

  // Estado do gerador de contrato
  const [contratos, setContratos] = useState<ContratoDigital[]>(contratosIniciais);
  const [planoContratoId, setPlanoContratoId] = useState<PlanoApresentacao["id"]>("intermediario");
  const [diaVencimento, setDiaVencimento] = useState(10);
  const [prazoMeses, setPrazoMeses] = useState(6);
  const [cnpjContrato, setCnpjContrato] = useState("");
  const [emailContrato, setEmailContrato] = useState("");
  const [enderecoContrato, setEnderecoContrato] = useState("");
  const [clausulasExtras, setClausulasExtras] = useState("");
  const [gerandoContrato, setGerandoContrato] = useState(false);
  const [ultimoLinkContrato, setUltimoLinkContrato] = useState<string | null>(null);
  const [copiadoChave, setCopiadoChave] = useState<string | null>(null);

  const negocioAtual = useMemo(() => negocios.find((n) => n.id === negocioId) ?? null, [negocios, negocioId]);

  useEffect(() => {
    if (!negocioId) return;
    let cancelado = false;
    setCarregando(true);
    setMsgProposta(null);
    setUltimoLinkContrato(null);
    fetch(`/api/melhorias/proposta?negocioId=${encodeURIComponent(negocioId)}`)
      .then((r) => r.json())
      .then((j: { ok?: boolean; analise?: AnaliseRealidade; propostaSalva?: PropostaPersonalizada | null; planosSugeridos?: PlanoApresentacao[]; cnpjDados?: DadosCnpj | null }) => {
        if (cancelado || !j.ok || !j.analise) return;
        setAnalise(j.analise);
        setCnpjDados(j.cnpjDados ?? null);
        setPropostaSalva(j.propostaSalva ?? null);

        const neg = negocios.find((x) => x.id === negocioId);
        setCnpjContrato(j.cnpjDados?.cnpj ?? "");
        setEmailContrato(j.cnpjDados?.email ?? "");
        setEnderecoContrato(neg?.endereco ?? "");

        if (j.propostaSalva) {
          setPorte(j.propostaSalva.porte);
          setDescontoPercent(j.propostaSalva.descontoPercent);
          setTaxaSetup(j.propostaSalva.taxaSetup);
          setPlanoRecomendado(j.propostaSalva.planoRecomendado);
          setObservacoes(j.propostaSalva.observacoes || "");
          setPlanos(j.propostaSalva.planosAjustados);
          setPlanoContratoId(j.propostaSalva.planoRecomendado);
        } else {
          setPorte(j.analise.porteSugerido);
          setDescontoPercent(0);
          setTaxaSetup(0);
          setPlanoRecomendado(j.analise.planoRecomendado);
          setObservacoes("");
          setPlanos(j.planosSugeridos ?? recalcularPlanos(configApresentacao.planos, j.analise.porteSugerido, 0, j.analise.planoRecomendado));
          setPlanoContratoId(j.analise.planoRecomendado);
        }
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });
    return () => {
      cancelado = true;
    };
  }, [negocioId, configApresentacao.planos, negocios]);

  function aplicarPorteEDesconto(novoPorte: PorteEstabelecimento, novoDesconto: number, novoRec = planoRecomendado) {
    setPorte(novoPorte);
    setDescontoPercent(novoDesconto);
    setPlanoRecomendado(novoRec);
    setPlanos(recalcularPlanos(configApresentacao.planos, novoPorte, novoDesconto, novoRec));
  }

  function editarPrecoManual(idx: number, novoPreco: string) {
    setPlanos((old) => old.map((p, i) => (i === idx ? { ...p, preco: novoPreco } : p)));
  }

  async function salvarProposta() {
    if (!negocioId) return;
    setSalvandoProposta(true);
    setMsgProposta(null);
    try {
      const r = await fetch("/api/melhorias/proposta", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          negocioId,
          porte,
          descontoPercent,
          taxaSetup,
          planoRecomendado,
          observacoes,
          planosAjustados: planos,
        }),
      });
      const j = (await r.json()) as { ok?: boolean; proposta?: PropostaPersonalizada; erro?: string };
      if (r.ok && j.proposta) {
        if (!propostaSalva) setPropostasCount((c) => c + 1);
        setPropostaSalva(j.proposta);
        setMsgProposta("Proposta personalizada salva! A Apresentação PDF 16:9 deste cliente já usa exatamente estes valores.");
      } else {
        setMsgProposta(j.erro || "Erro ao salvar proposta.");
      }
    } finally {
      setSalvandoProposta(false);
    }
  }

  async function restaurarPadrao() {
    if (!negocioId) return;
    setSalvandoProposta(true);
    try {
      await fetch(`/api/melhorias/proposta?negocioId=${encodeURIComponent(negocioId)}`, { method: "DELETE" });
      if (propostaSalva) setPropostasCount((c) => Math.max(0, c - 1));
      setPropostaSalva(null);
      setDescontoPercent(0);
      setTaxaSetup(0);
      setPorte(analise?.porteSugerido ?? "pequeno");
      setPlanos(configApresentacao.planos);
      setMsgProposta("Preços restaurados para a tabela global padrão.");
    } finally {
      setSalvandoProposta(false);
    }
  }

  const planoSelecionadoContrato = useMemo(
    () => planos.find((p) => p.id === planoContratoId) ?? planos[1] ?? planos[0],
    [planos, planoContratoId],
  );

  async function gerarContrato(e: React.FormEvent) {
    e.preventDefault();
    if (!negocioAtual || !planoSelecionadoContrato) return;
    setGerandoContrato(true);
    try {
      const valorNum = parseReais(planoSelecionadoContrato.preco);
      const r = await fetch("/api/melhorias/contratos", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          negocioId: negocioAtual.id,
          planoId: planoSelecionadoContrato.id,
          planoNome: planoSelecionadoContrato.nome,
          valorContrato: valorNum,
          periodicidade: planoSelecionadoContrato.periodicidade,
          descontoPercent,
          taxaSetup,
          diaVencimento,
          prazoMeses: planoSelecionadoContrato.id === "vitalicio" ? 0 : prazoMeses,
          cnpjCliente: cnpjContrato,
          enderecoCliente: enderecoContrato,
          emailCliente: emailContrato,
          entregaveis: planoSelecionadoContrato.itens,
          clausulasExtras,
        }),
      });
      const j = (await r.json()) as { ok?: boolean; contrato?: ContratoDigital; linkAssinatura?: string };
      if (r.ok && j.contrato) {
        setContratos((old) => [j.contrato!, ...old]);
        setUltimoLinkContrato(j.linkAssinatura ?? `${baseUrl}/contrato/${j.contrato.token}`);
      }
    } finally {
      setGerandoContrato(false);
    }
  }

  async function mudarStatusContrato(id: string, status: ContratoDigital["status"]) {
    const r = await fetch("/api/melhorias/contratos", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const j = (await r.json()) as { ok?: boolean; contrato?: ContratoDigital };
    if (r.ok && j.contrato) {
      setContratos((old) => old.map((c) => (c.id === id ? j.contrato! : c)));
    }
  }

  async function copiar(chave: string, texto: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiadoChave(chave);
      setTimeout(() => setCopiadoChave(null), 1800);
    } catch {
      /* ok */
    }
  }

  // KPIs
  const contratosAssinados = contratos.filter((c) => c.status === "ASSINADO");
  const contratosAbertos = contratos.filter((c) => c.status === "ENVIADO" || c.status === "RASCUNHO");
  const receitaContratada = contratosAssinados.reduce((s, c) => s + (c.valorContrato || 0), 0);

  // Contrato mais recente do cliente selecionado
  const contratoRecenteCliente = useMemo(
    () => contratos.find((c) => c.negocioId === negocioId && c.status !== "CANCELADO") ?? null,
    [contratos, negocioId],
  );

  const linkApresentacaoCliente = negocioId ? `${baseUrl}/apresentacao/${negocioId}` : "";
  const linkContratoCliente = ultimoLinkContrato || (contratoRecenteCliente ? `${baseUrl}/contrato/${contratoRecenteCliente.token}` : "");

  // Follow-ups inteligentes
  const scriptsFollowUp = useMemo(() => {
    if (!negocioAtual || !planoSelecionadoContrato) return [];
    const nome = negocioAtual.nome;
    const roiPrincipal = analise?.melhoriasRoi[0]?.titulo ?? "Site Express + Google Meu Negócio";
    return [
      {
        id: "proposta",
        titulo: "1. Enviar Proposta Sob Medida (16:9)",
        dica: "Manda a apresentação com os valores ajustados à realidade do cliente.",
        texto: `Olá! Preparei uma proposta exclusiva para a ${nome} focada em ${roiPrincipal}, já ajustada para a realidade da empresa (a partir de ${planos[0]?.preco}/mês). Dá uma olhada nos slides: ${linkApresentacaoCliente}`,
      },
      {
        id: "contrato",
        titulo: "2. Enviar Link do Contrato Digital",
        dica: "O cliente lê e assina direto pelo celular com validade jurídica.",
        texto: linkContratoCliente
          ? `Perfeito! Já gerei o contrato digital do Plano ${planoSelecionadoContrato.nome} (${planoSelecionadoContrato.preco} ${planoSelecionadoContrato.periodicidade}) para a ${nome}. Você pode revisar e assinar direto pelo celular neste link seguro: ${linkContratoCliente}`
          : `Gere o contrato digital abaixo primeiro para incluir o link de assinatura automaticamente nesta mensagem.`,
      },
      {
        id: "followup",
        titulo: "3. Follow-up Inteligente + Bônus Indicação",
        dica: "Quebra objeção de preço usando o desconto por indicação.",
        texto: `Oi! Passando para saber o que achou da proposta da ${nome}. Lembrando que fechando esta semana você já entra no nosso Programa de Indicação: cada empresa parceira que indicar e fechar gera até 25% de desconto na sua mensalidade! Quer fazer uma call rápida de 15 min hoje?`,
      },
      {
        id: "pos-assinatura",
        titulo: "4. Boas-vindas Pós-Assinatura",
        dica: "Envia o roteiro de aplicação após o cliente assinar.",
        texto: `Bem-vindos à Metazito! 🚀 Recebemos a assinatura do contrato da ${nome}. Aqui está nosso roteiro prático de aplicação para começarmos a colocar tudo no ar: ${baseUrl}/apresentacao/${negocioAtual.id}?modo=aplicacao`,
      },
    ];
  }, [negocioAtual, planoSelecionadoContrato, analise, planos, linkApresentacaoCliente, linkContratoCliente, baseUrl]);

  return (
    <div className="flex flex-col gap-6">
      {/* KPIs superiores */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="caixa p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-tinta-3">Propostas sob medida</div>
          <div className="num mt-1 text-[26px] font-bold">{propostasCount}</div>
          <div className="text-[12px] text-tinta-3">Clientes com tabela própria</div>
        </div>
        <div className="caixa p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-tinta-3">Aguardando assinatura</div>
          <div className="num mt-1 text-[26px] font-bold text-alerta">{contratosAbertos.length}</div>
          <div className="text-[12px] text-tinta-3">Links enviados ativos</div>
        </div>
        <div className="caixa p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-tinta-3">Contratos assinados</div>
          <div className="num mt-1 text-[26px] font-bold text-ok">{contratosAssinados.length}</div>
          <div className="text-[12px] text-tinta-3">Validados com SHA-256</div>
        </div>
        <div className="caixa p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-tinta-3">Valor contratado</div>
          <div className="num mt-1 text-[26px] font-bold text-acao">{fmtReais(receitaContratada)}</div>
          <div className="text-[12px] text-tinta-3">Soma dos contratos fechados</div>
        </div>
      </div>

      {/* Seletor de Cliente */}
      <section className="caixa p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-[260px] flex-1">
            <label className="block text-[12px] font-semibold uppercase tracking-wider text-tinta-3">
              Selecionar estabelecimento / cliente
            </label>
            <select
              value={negocioId}
              onChange={(e) => setNegocioId(e.target.value)}
              className="campo mt-1.5 text-[14px] font-medium"
            >
              {negocios.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.nome}
                  {n.categoria ? ` · ${n.categoria}` : ""}
                  {n.cidade ? ` (${n.cidade})` : ""}
                </option>
              ))}
            </select>
          </div>
          {negocioAtual && (
            <div className="flex flex-wrap gap-2">
              <Link href={`/negocios/${negocioAtual.id}`} className="btn btn-linha btn-sm">
                Abrir negócio
              </Link>
              <a href={`/apresentacao/${negocioAtual.id}`} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
                <Presentation className="h-3.5 w-3.5" /> Apresentação 16:9 <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>

        {carregando && (
          <div className="mt-4 flex items-center gap-2 text-[13px] text-tinta-3">
            <Loader2 className="h-4 w-4 animate-spin" /> Analisando porte, score e potencial de ROI deste estabelecimento...
          </div>
        )}

        {!carregando && analise && negocioAtual && (
          <div className="mt-5 grid gap-3 rounded-xl border border-linha bg-fundo-2/60 p-4 sm:grid-cols-4">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-tinta-3">Porte detectado</div>
              <div className="mt-0.5 text-[15px] font-bold text-acao">{analise.infoPorte.rotulo}</div>
              <div className="text-[11.5px] text-tinta-3">{analise.infoPorte.faturamentoFaixa}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-tinta-3">Score Garimpo</div>
              <div className="num mt-0.5 text-[15px] font-bold">{analise.score}/100</div>
              <div className="text-[11.5px] text-tinta-3">Site atual: {analise.tipoSite}</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-tinta-3">Capacidade sugerida</div>
              <div className="num mt-0.5 text-[15px] font-bold text-ok">
                {fmtReais(analise.capacidadeMensalMin)} – {fmtReais(analise.capacidadeMensalMax)}/mês
              </div>
              <div className="text-[11.5px] text-tinta-3">
                {cnpjDados?.porte ? `CNPJ: ${cnpjDados.porte}` : `${negocioAtual.avaliacoes} avaliações no Google`}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-tinta-3">Plano ideal sugerido</div>
              <div className="mt-0.5 text-[15px] font-bold capitalize">{analise.planoRecomendado}</div>
              <div className="text-[11.5px] text-tinta-3">{propostaSalva ? "Tabela personalizada ativa" : "Usando sugestão automática"}</div>
            </div>
            <p className="sm:col-span-4 border-t border-linha pt-2.5 text-[12.5px] text-tinta-2">
              <strong>Leitura do estabelecimento:</strong> {analise.motivoPorte} {analise.motivoPlano}
            </p>
          </div>
        )}
      </section>

      {negocioAtual && analise && (
        <>
          {/* 1. CALCULADOR DE PROPOSTA DINÂMICA */}
          <section className="caixa p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-linha pb-4">
              <div>
                <h2 className="flex items-center gap-2 text-[18px] font-semibold">
                  <Calculator className="h-5 w-5 text-acao" /> Calculador de Proposta Dinâmica
                </h2>
                <p className="mt-0.5 text-[13px] text-tinta-3">
                  Ajuste o porte, o desconto ou edite o valor de cada plano para a realidade da <strong>{negocioAtual.nome}</strong>. Ao salvar, a Apresentação 16:9 desse cliente atualiza automaticamente.
                </p>
              </div>
              {propostaSalva && (
                <button type="button" onClick={restaurarPadrao} disabled={salvandoProposta} className="btn btn-linha btn-sm">
                  <RotateCcw className="h-3.5 w-3.5" /> Restaurar tabela global
                </button>
              )}
            </div>

            {/* Seleção de Porte (1 clique) */}
            <div className="mt-4">
              <div className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-tinta-3">
                1. Realidade / Porte do Estabelecimento
              </div>
              <div className="grid gap-2.5 sm:grid-cols-4">
                {PORTES.map((p) => {
                  const ativo = porte === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => aplicarPorteEDesconto(p.id, descontoPercent)}
                      className={`rounded-xl border p-3 text-left transition ${
                        ativo ? "border-acao bg-acao-suave" : "border-linha hover:border-tinta-3"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13.5px] font-bold">{p.rotulo}</span>
                        <span className="num rounded-full bg-fundo-2 px-2 py-0.5 text-[11px] font-bold">{p.mult.toFixed(2).replace(".", ",")}×</span>
                      </div>
                      <div className="mt-1 text-[11.5px] font-medium text-tinta-2">{p.faixa}</div>
                      <div className="mt-0.5 text-[11px] text-tinta-3">{p.dica}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Controles de Desconto, Setup e Plano Recomendado */}
            <div className="mt-4 grid gap-4 rounded-xl border border-linha bg-fundo-2/40 p-4 sm:grid-cols-3">
              <div>
                <div className="flex items-center justify-between text-[12px] font-semibold">
                  <span>Desconto comercial / volume</span>
                  <span className="num text-acao">{descontoPercent}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={5}
                  value={descontoPercent}
                  onChange={(e) => aplicarPorteEDesconto(porte, Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--acao)]"
                />
                <div className="mt-1 flex justify-between text-[11px] text-tinta-3">
                  <span>0%</span>
                  <span>15%</span>
                  <span>25%</span>
                  <span>40%</span>
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold">Taxa de implantação / setup (R$)</label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={taxaSetup}
                  onChange={(e) => setTaxaSetup(Number(e.target.value) || 0)}
                  className="campo num mt-1.5"
                  placeholder="0 (isento)"
                />
              </div>
              <div>
                <label className="block text-[12px] font-semibold">Destacar como “Mais escolhido”</label>
                <select
                  value={planoRecomendado}
                  onChange={(e) => {
                    const novoRec = e.target.value as PlanoApresentacao["id"];
                    setPlanoRecomendado(novoRec);
                    setPlanos((old) => old.map((p) => ({ ...p, destaque: p.id === novoRec })));
                    setPlanoContratoId(novoRec);
                  }}
                  className="campo mt-1.5"
                >
                  <option value="basico">Básico</option>
                  <option value="intermediario">Intermediário</option>
                  <option value="avancado">Avançado</option>
                  <option value="vitalicio">Vitalício</option>
                </select>
              </div>
            </div>

            {/* 4 Planos Ajustáveis */}
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              {planos.map((p, idx) => (
                <div
                  key={p.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 ${
                    p.destaque ? "border-acao bg-acao-suave/50" : "border-linha"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold">{p.nome}</span>
                      {p.destaque && <span className="rounded-full bg-acao px-2 py-0.5 text-[10px] font-bold text-white">Recomendado</span>}
                    </div>
                    <p className="mt-1 text-[11.5px] text-tinta-3">{p.subtitulo}</p>
                    <label className="mt-3 block">
                      <span className="text-[11px] font-semibold text-tinta-3">Valor ajustado ({p.periodicidade})</span>
                      <input
                        type="text"
                        value={p.preco}
                        onChange={(e) => editarPrecoManual(idx, e.target.value)}
                        className="campo num mt-1 text-[16px] font-bold"
                      />
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlanoContratoId(p.id)}
                    className={`mt-3 w-full rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition ${
                      planoContratoId === p.id ? "bg-acao text-white" : "border border-linha text-tinta-2 hover:border-acao"
                    }`}
                  >
                    {planoContratoId === p.id ? "Selecionado p/ contrato" : "Usar no contrato"}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-[13px] text-ok">{msgProposta}</div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={salvarProposta} disabled={salvandoProposta} className="btn btn-acao">
                  {salvandoProposta ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Salvar preços para {negocioAtual.nome}
                </button>
                <a href={`/apresentacao/${negocioAtual.id}`} target="_blank" rel="noreferrer" className="btn btn-linha">
                  <Presentation className="h-4 w-4" /> Ver Apresentação 16:9
                </a>
              </div>
            </div>
          </section>

          {/* 2. DIAGNÓSTICO PREDITIVO DE ROI */}
          <section className="caixa p-5">
            <div className="border-b border-linha pb-4">
              <h2 className="flex items-center gap-2 text-[18px] font-semibold">
                <TrendingUp className="h-5 w-5 text-ok" /> Diagnóstico Preditivo de ROI — O que traz mais retorno imediato
              </h2>
              <p className="mt-0.5 text-[13px] text-tinta-3">
                Prioridades ranqueadas com base nos dados reais de Google Maps, site, redes e nicho de <strong>{negocioAtual.nome}</strong>.
              </p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {analise.melhoriasRoi.map((m, i) => (
                <div key={m.id} className="rounded-xl border border-linha p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-tinta-3">Prioridade #{i + 1} · {m.servico}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                        m.impacto === "MUITO ALTO"
                          ? "bg-ok/15 text-ok"
                          : m.impacto === "ALTO"
                            ? "bg-acao-suave text-acao"
                            : "bg-fundo-2 text-tinta-2"
                      }`}
                    >
                      ROI {m.impacto}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[15px] font-bold">{m.titulo}</h3>
                  <p className="mt-1 text-[13px] text-tinta-2">{m.motivo}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-linha pt-2.5 text-[12px]">
                    <span className="font-semibold text-ok">↗ {m.retornoEstimado}</span>
                    <span className="text-tinta-3">⏱ {m.prazo}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. CONTRATO COM ASSINATURA DIGITAL + FOLLOW-UP WHATSAPP */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Gerador de Contrato */}
            <form onSubmit={gerarContrato} className="caixa flex flex-col gap-4 p-5">
              <div className="border-b border-linha pb-3">
                <h2 className="flex items-center gap-2 text-[18px] font-semibold">
                  <FileSignature className="h-5 w-5 text-acao" /> Gerar Contrato com Assinatura Digital
                </h2>
                <p className="mt-0.5 text-[13px] text-tinta-3">
                  Cria um link público exclusivo em <strong>{baseUrl.replace(/^https?:\/\//, "")}/contrato/...</strong> para o cliente assinar direto no celular.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[12px] font-semibold">Plano do contrato</span>
                  <select
                    value={planoContratoId}
                    onChange={(e) => setPlanoContratoId(e.target.value as PlanoApresentacao["id"])}
                    className="campo mt-1"
                  >
                    {planos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nome} — {p.preco} {p.periodicidade}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[12px] font-semibold">CPF ou CNPJ do cliente</span>
                  <input
                    type="text"
                    value={cnpjContrato}
                    onChange={(e) => setCnpjContrato(e.target.value)}
                    placeholder="Opcional (o cliente preenche ao assinar)"
                    className="campo mt-1"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="text-[12px] font-semibold">Dia de vencimento</span>
                  <input
                    type="number"
                    min={1}
                    max={28}
                    value={diaVencimento}
                    onChange={(e) => setDiaVencimento(Number(e.target.value) || 10)}
                    className="campo num mt-1"
                    disabled={planoContratoId === "vitalicio"}
                  />
                </label>
                <label className="block">
                  <span className="text-[12px] font-semibold">Vigência (meses)</span>
                  <input
                    type="number"
                    min={1}
                    max={36}
                    value={planoContratoId === "vitalicio" ? 0 : prazoMeses}
                    onChange={(e) => setPrazoMeses(Number(e.target.value) || 6)}
                    className="campo num mt-1"
                    disabled={planoContratoId === "vitalicio"}
                  />
                </label>
                <label className="block">
                  <span className="text-[12px] font-semibold">E-mail do cliente</span>
                  <input
                    type="email"
                    value={emailContrato}
                    onChange={(e) => setEmailContrato(e.target.value)}
                    placeholder="contato@empresa.com"
                    className="campo mt-1"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-[12px] font-semibold">Endereço do estabelecimento</span>
                <input
                  type="text"
                  value={enderecoContrato}
                  onChange={(e) => setEnderecoContrato(e.target.value)}
                  className="campo mt-1"
                />
              </label>

              <label className="block">
                <span className="text-[12px] font-semibold">Cláusulas extras ou combinados específicos (opcional)</span>
                <textarea
                  rows={2}
                  value={clausulasExtras}
                  onChange={(e) => setClausulasExtras(e.target.value)}
                  placeholder="Ex.: Inclui sessão extra de alinhamento de 30 min + integração de botão de agendamento..."
                  className="campo mt-1"
                />
              </label>

              <button type="submit" disabled={gerandoContrato} className="btn btn-acao btn-lg">
                {gerandoContrato ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                Gerar Contrato &amp; Link de Assinatura
              </button>

              {ultimoLinkContrato && (
                <div className="rounded-xl border border-ok/40 bg-ok/10 p-3.5 text-[13px]">
                  <div className="font-bold text-ok">Contrato pronto para assinatura digital!</div>
                  <div className="mt-1 break-all font-mono text-[12px]">{ultimoLinkContrato}</div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button type="button" onClick={() => copiar("novo-ctr", ultimoLinkContrato)} className="btn btn-linha btn-sm">
                      {copiadoChave === "novo-ctr" ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiadoChave === "novo-ctr" ? "Copiado!" : "Copiar link"}
                    </button>
                    <a href={ultimoLinkContrato} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
                      Abrir contrato <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </form>

            {/* Follow-up Inteligente WhatsApp */}
            <section className="caixa flex flex-col gap-3 p-5">
              <div className="border-b border-linha pb-3">
                <h2 className="flex items-center gap-2 text-[18px] font-semibold">
                  <Sparkles className="h-5 w-5 text-acao" /> Follow-up Inteligente (WhatsApp)
                </h2>
                <p className="mt-0.5 text-[13px] text-tinta-3">
                  Mensagens prontas e personalizadas com o diagnóstico, a proposta 16:9 e o link de assinatura de <strong>{negocioAtual.nome}</strong>.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {scriptsFollowUp.map((s) => {
                  const hrefWa = waLink(negocioAtual.whatsapp || negocioAtual.telefone, s.texto);
                  return (
                    <div key={s.id} className="rounded-xl border border-linha p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13.5px] font-bold">{s.titulo}</span>
                        <div className="flex gap-1.5">
                          <button type="button" onClick={() => copiar(`fu-${s.id}`, s.texto)} className="btn btn-linha btn-sm">
                            {copiadoChave === `fu-${s.id}` ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
                            {copiadoChave === `fu-${s.id}` ? "Copiado" : "Copiar"}
                          </button>
                          {hrefWa && (
                            <a href={hrefWa} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
                              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 text-[11.5px] text-tinta-3">{s.dica}</p>
                      <p className="mt-2 rounded-lg bg-fundo-2/70 p-2.5 text-[12.5px] text-tinta-2">{s.texto}</p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </>
      )}

      {/* 4. GESTÃO DE CONTRATOS DIGITAIS */}
      <section className="caixa overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha px-5 py-4">
          <div>
            <h2 className="text-[18px] font-semibold">Gestão de Contratos Digitais</h2>
            <p className="mt-0.5 text-[13px] text-tinta-3">
              Leia e baixe a minuta integral revisada em PDF, copie links de assinatura e acompanhe contratos assinados.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/contrato/modelo" target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
              <FileSignature className="h-4 w-4" /> Ler &amp; Baixar Contrato Completo (PDF) <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link href="/fiscal" className="btn btn-linha btn-sm">
              Fiscal, Relatórios &amp; Pagamentos →
            </Link>
          </div>
        </div>
        {contratos.length ? (
          <div className="overflow-x-auto">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Plano &amp; Valor</th>
                  <th>Status</th>
                  <th>Assinatura</th>
                  <th className="text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {contratos.map((c) => {
                  const url = `${baseUrl}/contrato/${c.token}`;
                  return (
                    <tr key={c.id}>
                      <td>
                        <Link href={`/negocios/${c.negocioId}`} className="font-semibold hover:underline">
                          {c.nomeCliente}
                        </Link>
                        {c.cnpjCliente && <div className="text-[11.5px] text-tinta-3">{c.cnpjCliente}</div>}
                      </td>
                      <td>
                        <div className="font-medium">
                          {c.planoNome} · <span className="num font-bold">{fmtReais(c.valorContrato)}</span>{" "}
                          <span className="text-[12px] text-tinta-3">{c.periodicidade}</span>
                        </div>
                        {c.descontoPercent > 0 && <div className="text-[11.5px] text-ok">{c.descontoPercent}% desc. aplicado</div>}
                      </td>
                      <td>
                        <span
                          className={`selo ${
                            c.status === "ASSINADO"
                              ? "!bg-ok/15 !text-ok"
                              : c.status === "CANCELADO"
                                ? "!bg-erro/15 !text-erro"
                                : "!bg-alerta/15 !text-alerta"
                          }`}
                        >
                          {c.status === "ASSINADO" ? "Assinado" : c.status === "CANCELADO" ? "Cancelado" : "Aguardando"}
                        </span>
                      </td>
                      <td className="text-[12.5px] text-tinta-2">
                        {c.assinatura ? (
                          <div>
                            <div className="font-semibold text-ok">{c.assinatura.nomeAssinante}</div>
                            <div className="font-mono text-[11px] text-tinta-3">SHA-256: {c.assinatura.hashSha256.slice(0, 12)}…</div>
                          </div>
                        ) : (
                          <span className="text-tinta-3">Pendente</span>
                        )}
                      </td>
                      <td className="text-right">
                        <span className="inline-flex flex-wrap justify-end gap-1.5">
                          <a href={url} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
                            {c.status === "ASSINADO" ? "Ver PDF Assinado" : "Abrir Contrato"} <ExternalLink className="h-3 w-3" />
                          </a>
                          <button type="button" onClick={() => copiar(`ctr-${c.id}`, url)} className="btn btn-linha btn-sm">
                            {copiadoChave === `ctr-${c.id}` ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
                            {copiadoChave === `ctr-${c.id}` ? "Copiado" : "Link"}
                          </button>
                          {c.status !== "ASSINADO" && c.status !== "CANCELADO" && (
                            <button type="button" onClick={() => mudarStatusContrato(c.id, "CANCELADO")} className="btn btn-linha btn-sm text-erro">
                              Cancelar
                            </button>
                          )}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-8 text-center text-[13.5px] text-tinta-3">
            Nenhum contrato gerado ainda. Selecione um estabelecimento acima, ajuste os valores ideais e clique em <strong>Gerar Contrato &amp; Link de Assinatura</strong>.
          </div>
        )}
      </section>
    </div>
  );
}
