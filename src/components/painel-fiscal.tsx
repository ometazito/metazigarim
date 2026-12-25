"use client";

import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  FileCheck2,
  Loader2,
  MessageCircle,
  QrCode,
  Receipt,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { RegistroFiscal, RelatorioAprovacaoItem, StatusDocumentoFiscal, TipoDocumentoFiscal } from "@/lib/fiscal";

type NegocioItem = {
  id: string;
  nome: string;
  cidade: string | null;
  whatsapp: string | null;
  telefone: string | null;
};

function waUrl(fone: string | null | undefined, texto: string): string | null {
  const d = String(fone ?? "").replace(/\D/g, "");
  if (d.length < 10) return null;
  const full = d.startsWith("55") ? d : `55${d}`;
  return `https://wa.me/${full}?text=${encodeURIComponent(texto)}`;
}

export function PainelFiscal({
  negocios,
  registrosIniciais,
  relatoriosIniciais,
  checkoutAtivo,
  provedorCheckout,
}: {
  negocios: NegocioItem[];
  registrosIniciais: RegistroFiscal[];
  relatoriosIniciais: RelatorioAprovacaoItem[];
  checkoutAtivo: boolean;
  provedorCheckout: string | null;
}) {
  const [registros, setRegistros] = useState<RegistroFiscal[]>(registrosIniciais);
  const [relatorios, setRelatorios] = useState<RelatorioAprovacaoItem[]>(relatoriosIniciais);

  // Novo registro fiscal / boleto
  const [negocioFiscalId, setNegocioFiscalId] = useState(negocios[0]?.id ?? "");
  const [nomeCliente, setNomeCliente] = useState(negocios[0]?.nome ?? "");
  const [cpfCnpj, setCpfCnpj] = useState("");
  const [emailCliente, setEmailCliente] = useState("");
  const [tipoDoc, setTipoDoc] = useState<TipoDocumentoFiscal>("NFSE");
  const [formaPag, setFormaPag] = useState<"PIX" | "CREDITO" | "DEBITO" | "BOLETO">("PIX");
  const [valorStr, setValorStr] = useState("159,90");
  const [competencia, setCompetencia] = useState(() => {
    const d = new Date();
    return `${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
  });
  const [descricao, setDescricao] = useState("Serviços digitais Metazito — Plano Intermediário");
  const [salvandoFiscal, setSalvandoFiscal] = useState(false);

  // Fila de Aprovação de Relatório Mensal (Intermediário / Avançado)
  const [negocioRelId, setNegocioRelId] = useState(negocios[0]?.id ?? "");
  const [planoRel, setPlanoRel] = useState<"intermediario" | "avancado">("intermediario");
  const [gerandoRel, setGerandoRel] = useState(false);
  const [editandoTexto, setEditandoTexto] = useState<Record<string, string>>({});
  const [enviandoId, setEnviandoId] = useState<string | null>(null);
  const [avisoRel, setAvisoRel] = useState<string | null>(null);
  const [copiado, setCopiado] = useState<string | null>(null);

  const negociosPorId = useMemo(() => new Map(negocios.map((n) => [n.id, n])), [negocios]);

  async function copiar(chave: string, texto: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(chave);
      setTimeout(() => setCopiado(null), 1800);
    } catch {
      /* ok */
    }
  }

  async function registrarFiscal(e: React.FormEvent) {
    e.preventDefault();
    const valorNum = Number.parseFloat(valorStr.replace(/\./g, "").replace(",", "."));
    if (!nomeCliente.trim() || !Number.isFinite(valorNum) || valorNum <= 0) return;
    setSalvandoFiscal(true);
    try {
      const r = await fetch("/api/fiscal", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          acao: "criar_fiscal",
          negocioId: negocioFiscalId || undefined,
          nomeCliente,
          cpfCnpj,
          emailCliente,
          tipo: tipoDoc,
          formaPagamento: formaPag,
          valor: valorNum,
          competencia,
          descricao,
        }),
      });
      const j = (await r.json()) as { ok?: boolean; registro?: RegistroFiscal };
      if (r.ok && j.registro) {
        setRegistros((old) => [j.registro!, ...old]);
        setCpfCnpj("");
        setEmailCliente("");
      }
    } finally {
      setSalvandoFiscal(false);
    }
  }

  async function mudarStatusFiscal(id: string, status: StatusDocumentoFiscal) {
    const numeroNota = status === "EMITIDO" ? window.prompt("Número da NFS-e / Boleto (opcional):") ?? "" : undefined;
    const r = await fetch("/api/fiscal", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, status, numeroNota }),
    });
    const j = (await r.json()) as { ok?: boolean; registro?: RegistroFiscal };
    if (r.ok && j.registro) {
      setRegistros((old) => old.map((x) => (x.id === id ? j.registro! : x)));
    }
  }

  async function gerarRascunhoMensal() {
    if (!negocioRelId) return;
    setGerandoRel(true);
    setAvisoRel(null);
    try {
      const r = await fetch("/api/fiscal", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ acao: "gerar_relatorio", negocioId: negocioRelId, plano: planoRel }),
      });
      const j = (await r.json()) as { ok?: boolean; relatorio?: RelatorioAprovacaoItem; erro?: string };
      if (r.ok && j.relatorio) {
        setRelatorios((old) => [j.relatorio!, ...old.filter((x) => x.id !== j.relatorio!.id)]);
        setEditandoTexto((old) => ({ ...old, [j.relatorio!.id]: j.relatorio!.mensagemRascunho }));
        setAvisoRel("Rascunho mensal gerado! Revise abaixo e clique em Aprovar e Enviar quando estiver tudo certo.");
      } else {
        setAvisoRel(j.erro || "Não foi possível gerar o rascunho.");
      }
    } finally {
      setGerandoRel(false);
    }
  }

  async function aprovarEEnviar(item: RelatorioAprovacaoItem, enviarViaApi: boolean) {
    const mensagemFinal = editandoTexto[item.id] ?? item.mensagemRascunho;
    setEnviandoId(item.id);
    setAvisoRel(null);
    try {
      const r = await fetch("/api/fiscal", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          acao: "aprovar_enviar",
          id: item.id,
          negocioId: item.negocioId,
          mensagemFinal,
          enviarViaApi,
        }),
      });
      const j = (await r.json()) as {
        ok?: boolean;
        relatorio?: RelatorioAprovacaoItem;
        enviadoViaApi?: boolean;
        avisoApi?: string | null;
      };
      if (r.ok && j.relatorio) {
        setRelatorios((old) => old.map((x) => (x.id === item.id ? j.relatorio! : x)));
        if (j.enviadoViaApi) {
          setAvisoRel(`Relatório mensal de ${item.nomeCliente} aprovado e enviado direto pelo WhatsApp conectado!`);
        } else {
          setAvisoRel(
            j.avisoApi
              ? `Relatório marcado como aprovado. (${j.avisoApi})`
              : `Relatório de ${item.nomeCliente} aprovado! Você também pode abrir no WhatsApp Web pelo botão ao lado.`,
          );
        }
      }
    } finally {
      setEnviandoId(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* 1. RESUMO MERCADO PAGO + FORMAS DE PAGAMENTO */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="caixa p-5">
          <div className="flex items-center justify-between">
            <span className="rotulo">Pagamentos Diretos</span>
            <span className={`selo ${checkoutAtivo ? "selo-ok" : "selo-alerta"}`}>
              {checkoutAtivo ? `${provedorCheckout || "Mercado Pago"} ativo` : "Conectar Checkout"}
            </span>
          </div>
          <p className="mt-2 text-[18px] font-bold">PIX · Crédito · Débito</p>
          <p className="mt-1 text-[13px] text-tinta-3">
            Comece recebendo na hora via Mercado Pago sem burocracia. Boleto fica opcional sob demanda.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/cobrancas" className="btn btn-acao btn-sm">
              <QrCode className="h-3.5 w-3.5" /> Gerar Link PIX/Cartão
            </Link>
            <Link href="/conexoes?g=checkout" className="btn btn-linha btn-sm">
              Configurar MP
            </Link>
          </div>
        </div>

        <div className="caixa p-5">
          <div className="flex items-center justify-between">
            <span className="rotulo">Nota Fiscal (NFS-e)</span>
            <Receipt className="h-4 w-4 text-acao" />
          </div>
          <p className="mt-2 text-[18px] font-bold">
            {registros.filter((r) => r.tipo === "NFSE" && r.status === "PENDENTE").length} pendente(s)
          </p>
          <p className="mt-1 text-[13px] text-tinta-3">
            Registre aqui apenas quando um cliente pedir NF-e/NFS-e ou boleto, e emita pelo Portal Nacional NFS-e (MEI/Simples).
          </p>
          <a
            href="https://www.nfse.gov.br/EmissorNacional"
            target="_blank"
            rel="noreferrer"
            className="btn btn-linha btn-sm mt-3"
          >
            Abrir Emissor Nacional NFS-e <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="caixa p-5">
          <div className="flex items-center justify-between">
            <span className="rotulo">Relatórios com Aprovação</span>
            <ShieldCheck className="h-4 w-4 text-ok" />
          </div>
          <p className="mt-2 text-[18px] font-bold">
            {relatorios.filter((r) => r.status === "AGUARDANDO_APROVACAO").length} aguardando revisão
          </p>
          <p className="mt-1 text-[13px] text-tinta-3">
            A IA monta o relatório mensal (Intermediário) e o roteiro de ações (Avançado), mas nada sai sem a sua aprovação.
          </p>
          <a href="/contrato/modelo" target="_blank" rel="noreferrer" className="btn btn-linha btn-sm mt-3">
            <FileCheck2 className="h-3.5 w-3.5" /> Ler Contrato Completo (PDF)
          </a>
        </div>
      </section>

      {/* 2. FILA DE APROVAÇÃO DE RELATÓRIOS MENSAIS (INTERMEDIÁRIO & AVANÇADO) */}
      <section className="caixa p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha pb-4">
          <div>
            <h2 className="flex items-center gap-2 text-[18px] font-semibold">
              <Sparkles className="h-5 w-5 text-acao" /> Fila de Aprovação — Relatórios Mensais &amp; Roteiro Avançado
            </h2>
            <p className="mt-0.5 text-[13px] text-tinta-3">
              Gere o relatório mensal pronto em 1 clique (sem mencionar IA ao cliente), revise o texto e clique em <strong>Aprovar e Enviar</strong>.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={negocioRelId}
              onChange={(e) => setNegocioRelId(e.target.value)}
              className="campo h-9 text-[13px]"
            >
              {negocios.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.nome}
                </option>
              ))}
            </select>
            <select
              value={planoRel}
              onChange={(e) => setPlanoRel(e.target.value as "intermediario" | "avancado")}
              className="campo h-9 text-[13px]"
            >
              <option value="intermediario">Plano Intermediário (R$ 159,90)</option>
              <option value="avancado">Plano Avançado (R$ 249,90 + Roteiro)</option>
            </select>
            <button type="button" onClick={gerarRascunhoMensal} disabled={gerandoRel || !negocioRelId} className="btn btn-acao btn-sm">
              {gerandoRel ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Montar relatório do mês
            </button>
          </div>
        </div>

        {avisoRel && <p className="mt-3 rounded-xl border border-ok/35 bg-ok/10 px-4 py-2.5 text-[13px] text-ok">{avisoRel}</p>}

        {relatorios.length ? (
          <div className="mt-4 flex flex-col gap-4">
            {relatorios.map((item) => {
              const neg = negociosPorId.get(item.negocioId);
              const texto = editandoTexto[item.id] ?? item.mensagemRascunho;
              const linkWa = waUrl(neg?.whatsapp || neg?.telefone, texto);
              const aprovado = item.status === "APROVADO_ENVIADO";
              return (
                <div key={item.id} className="rounded-xl border border-linha p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold">{item.nomeCliente}</span>{" "}
                      <span className="selo ml-1">{item.plano === "avancado" ? "Avançado" : "Intermediário"}</span>
                      <span className="ml-2 text-[12px] text-tinta-3">Competência {item.competencia}</span>
                    </div>
                    <span className={`selo ${aprovado ? "selo-ok" : "selo-alerta"}`}>
                      {aprovado ? "Aprovado e Enviado" : "Aguardando sua aprovação"}
                    </span>
                  </div>

                  <textarea
                    rows={7}
                    value={texto}
                    onChange={(e) => setEditandoTexto((old) => ({ ...old, [item.id]: e.target.value }))}
                    className="campo mt-3 text-[13px] leading-relaxed"
                  />

                  {item.checklistCliente && (
                    <div className="mt-2.5 rounded-lg border border-acao/30 bg-acao/5 p-3 text-[12.5px]">
                      <div className="font-bold text-acao">Checklist interno do que pedir/alinhar com o cliente (Plano Avançado):</div>
                      <pre className="mt-1 whitespace-pre-wrap font-sans text-tinta-2">{item.checklistCliente}</pre>
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={enviandoId === item.id}
                      onClick={() => aprovarEEnviar(item, true)}
                      className="btn btn-acao btn-sm"
                    >
                      {enviandoId === item.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                      Aprovar e Enviar pelo WhatsApp Conectado
                    </button>
                    {linkWa && (
                      <a
                        href={linkWa}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => aprovarEEnviar(item, false)}
                        className="btn btn-linha btn-sm"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> Aprovar e Abrir WhatsApp Web
                      </a>
                    )}
                    <button type="button" onClick={() => copiar(`rel-${item.id}`, texto)} className="btn btn-linha btn-sm">
                      {copiado === `rel-${item.id}` ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiado === `rel-${item.id}` ? "Copiado" : "Copiar texto"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-4 text-[13.5px] text-tinta-3">
            Selecione um cliente acima e clique em <strong>Montar relatório do mês</strong> para preparar o envio mensal com sua aprovação.
          </p>
        )}
      </section>

      {/* 3. CONTROLE DE NOTAS FISCAIS (NFS-e) & BOLETOS SOB DEMANDA */}
      <div className="grid gap-6 lg:grid-cols-[400px_minmax(0,1fr)]">
        <form onSubmit={registrarFiscal} className="caixa flex flex-col gap-3 p-5">
          <div className="border-b border-linha pb-3">
            <h2 className="flex items-center gap-2 text-[17px] font-semibold">
              <CreditCard className="h-4 w-4 text-acao" /> Registrar Pedido de NF-e ou Boleto
            </h2>
            <p className="mt-0.5 text-[12.5px] text-tinta-3">
              Organize solicitações fiscais e boletos avulsos sem misturar com cobranças PIX/Cartão.
            </p>
          </div>

          <label className="block">
            <span className="text-[12px] font-semibold">Cliente cadastrado (opcional)</span>
            <select
              value={negocioFiscalId}
              onChange={(e) => {
                setNegocioFiscalId(e.target.value);
                const n = negocios.find((x) => x.id === e.target.value);
                if (n) setNomeCliente(n.nome);
              }}
              className="campo mt-1 text-[13px]"
            >
              <option value="">Outro / Digitar manualmente</option>
              {negocios.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.nome}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-[12px] font-semibold">Razão Social / Nome do cliente</span>
            <input value={nomeCliente} onChange={(e) => setNomeCliente(e.target.value)} required className="campo mt-1" />
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="text-[12px] font-semibold">CNPJ ou CPF</span>
              <input value={cpfCnpj} onChange={(e) => setCpfCnpj(e.target.value)} placeholder="00.000.000/0001-00" className="campo mt-1" />
            </label>
            <label className="block">
              <span className="text-[12px] font-semibold">Valor (R$)</span>
              <input value={valorStr} onChange={(e) => setValorStr(e.target.value)} required className="campo num mt-1" />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="block">
              <span className="text-[12px] font-semibold">Documento</span>
              <select value={tipoDoc} onChange={(e) => setTipoDoc(e.target.value as TipoDocumentoFiscal)} className="campo mt-1 text-[12.5px]">
                <option value="NFSE">Nota Fiscal</option>
                <option value="BOLETO">Boleto</option>
                <option value="RECIBO">Recibo</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[12px] font-semibold">Pagamento</span>
              <select
                value={formaPag}
                onChange={(e) => setFormaPag(e.target.value as "PIX" | "CREDITO" | "DEBITO" | "BOLETO")}
                className="campo mt-1 text-[12.5px]"
              >
                <option value="PIX">PIX (MP)</option>
                <option value="CREDITO">Crédito (MP)</option>
                <option value="DEBITO">Débito (MP)</option>
                <option value="BOLETO">Boleto</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[12px] font-semibold">Mês/Ano</span>
              <input value={competencia} onChange={(e) => setCompetencia(e.target.value)} className="campo num mt-1 text-[12.5px]" />
            </label>
          </div>

          <label className="block">
            <span className="text-[12px] font-semibold">E-mail para envio (opcional)</span>
            <input type="email" value={emailCliente} onChange={(e) => setEmailCliente(e.target.value)} className="campo mt-1" />
          </label>

          <label className="block">
            <span className="text-[12px] font-semibold">Descrição do serviço</span>
            <input value={descricao} onChange={(e) => setDescricao(e.target.value)} className="campo mt-1" />
          </label>

          <button type="submit" disabled={salvandoFiscal} className="btn btn-acao mt-1">
            {salvandoFiscal ? <Loader2 className="h-4 w-4 animate-spin" /> : <Receipt className="h-4 w-4" />}
            Registrar Controle Fiscal
          </button>
        </form>

        <section className="caixa overflow-hidden">
          <div className="border-b border-linha px-5 py-4">
            <h2 className="text-[17px] font-semibold">Histórico de Notas Fiscais, Boletos &amp; Recibos</h2>
            <p className="mt-0.5 text-[12.5px] text-tinta-3">
              Quando emitir no Portal Nacional NFS-e ou no Mercado Pago, marque como <strong>Emitido</strong> e guarde o número aqui.
            </p>
          </div>
          {registros.length ? (
            <div className="overflow-x-auto">
              <table className="tabela">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Tipo / Pagamento</th>
                    <th>Valor</th>
                    <th>Status</th>
                    <th className="text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {registros.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div className="font-semibold">{r.nomeCliente}</div>
                        <div className="text-[11.5px] text-tinta-3">
                          {r.cpfCnpj || "Sem CNPJ"} · {r.competencia}
                          {r.numeroNota ? ` · Nº ${r.numeroNota}` : ""}
                        </div>
                      </td>
                      <td className="text-[12.5px]">
                        <strong>{r.tipo === "NFSE" ? "Nota Fiscal" : r.tipo === "BOLETO" ? "Boleto" : "Recibo"}</strong>
                        <div className="text-tinta-3">{r.formaPagamento}</div>
                      </td>
                      <td className="num font-semibold">
                        R$ {r.valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td>
                        <span className={`selo ${r.status === "EMITIDO" ? "selo-ok" : r.status === "DISPENSADO" ? "" : "selo-alerta"}`}>
                          {r.status === "EMITIDO" ? "Emitido" : r.status === "DISPENSADO" ? "Dispensado" : "Pendente"}
                        </span>
                      </td>
                      <td className="text-right">
                        {r.status === "PENDENTE" && (
                          <span className="inline-flex gap-1.5">
                            <button type="button" onClick={() => mudarStatusFiscal(r.id, "EMITIDO")} className="btn btn-acao btn-sm">
                              <CheckCircle2 className="h-3.5 w-3.5" /> Emitida
                            </button>
                            <button type="button" onClick={() => mudarStatusFiscal(r.id, "DISPENSADO")} className="btn btn-linha btn-sm">
                              Dispensar
                            </button>
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-5 py-8 text-center text-[13.5px] text-tinta-3">
              Nenhum pedido de nota fiscal ou boleto registrado ainda. Por padrão, suas cobranças iniciam com <strong>Mercado Pago (PIX, Crédito e Débito)</strong> na aba Cobranças.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
