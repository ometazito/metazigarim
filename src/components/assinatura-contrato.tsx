"use client";

import { CheckCircle2, Eraser, FileSignature, Loader2, Printer, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { ContratoDigital } from "@/lib/melhorias";

export function AssinaturaContrato({ contratoInicial }: { contratoInicial: ContratoDigital }) {
  const [contrato, setContrato] = useState<ContratoDigital>(contratoInicial);
  const [nomeAssinante, setNomeAssinante] = useState("");
  const [documentoAssinante, setDocumentoAssinante] = useState(contratoInicial.cnpjCliente || "");
  const [cargoAssinante, setCargoAssinante] = useState("Sócio / Responsável Legal");
  const [aceitouTermos, setAceitouTermos] = useState(false);
  const [desenhando, setDesenhando] = useState(false);
  const [temTraco, setTemTraco] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  function ponto(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  }

  function iniciarTraco(e: React.PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = ponto(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    setDesenhando(true);
    setTemTraco(true);
  }

  function moverTraco(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!desenhando) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = ponto(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function finalizarTraco() {
    setDesenhando(false);
  }

  function limparAssinatura() {
    const c = canvasRef.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, c.width, c.height);
    setTemTraco(false);
  }

  async function assinar(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    if (!temTraco || !canvasRef.current) {
      setErro("Desenhe sua assinatura no quadro branco antes de confirmar.");
      return;
    }
    setEnviando(true);
    try {
      const assinaturaDataUrl = canvasRef.current.toDataURL("image/png");
      const r = await fetch(`/api/contratos/${encodeURIComponent(contrato.token)}/assinar`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nomeAssinante,
          documentoAssinante,
          cargoAssinante,
          assinaturaDataUrl,
          aceitouTermos,
        }),
      });
      const j = (await r.json()) as { ok?: boolean; contrato?: ContratoDigital; erro?: string };
      if (!r.ok || !j.contrato) {
        setErro(j.erro || "Não foi possível registrar a assinatura.");
        return;
      }
      setContrato(j.contrato);
    } catch {
      setErro("Falha de conexão ao registrar assinatura. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  const assinado = contrato.status === "ASSINADO" && !!contrato.assinatura;
  const cancelado = contrato.status === "CANCELADO";
  const temCentavos = Math.abs(contrato.valorContrato - Math.round(contrato.valorContrato)) > 0.004;
  const valorFormatado = `R$ ${contrato.valorContrato.toLocaleString("pt-BR", {
    minimumFractionDigits: temCentavos ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
  const dataCriacao = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date(contrato.criadoEm));

  return (
    <div className="min-h-screen bg-[#07080c] px-4 py-6 text-slate-900 print:bg-white print:p-0">
      <div className="mx-auto max-w-[860px]">
        {/* Barra de ações (somente tela) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-500/30 bg-[#0e1017] px-5 py-3 text-slate-100 print:hidden">
          <div className="flex items-center gap-3">
            <img src="/metazito-logo.jpg" alt={contrato.nomeEmpresaContratada} className="h-9 w-9 rounded-lg border border-orange-500/40 object-cover" />
            <div>
              <div className="text-[13px] font-bold tracking-wide text-orange-400">{contrato.nomeEmpresaContratada} · CONTRATO DIGITAL</div>
              <div className="text-[12px] text-slate-400">
                Status:{" "}
                <strong className={assinado ? "text-emerald-400" : cancelado ? "text-rose-400" : "text-amber-300"}>
                  {assinado ? "ASSINADO DIGITALMENTE" : cancelado ? "CANCELADO" : "AGUARDANDO ASSINATURA"}
                </strong>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-[13px] font-bold text-slate-950 hover:bg-orange-400"
          >
            <Printer className="h-4 w-4" /> Baixar / Imprimir PDF
          </button>
        </div>

        {/* Documento do Contrato */}
        <article className="overflow-hidden rounded-2xl bg-white shadow-2xl print:rounded-none print:shadow-none">
          {/* Cabeçalho institucional Metazito */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-orange-500 bg-[#07080c] px-8 py-6 text-white">
            <div className="flex items-center gap-4">
              <img src="/metazito-logo.jpg" alt={contrato.nomeEmpresaContratada} className="h-14 w-14 rounded-xl border border-orange-500/40 object-cover" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-400">CONTRATO DE PRESTAÇÃO DE SERVIÇOS DIGITAIS</p>
                <h1 className="mt-1 text-[22px] font-black tracking-tight text-white">{contrato.nomeEmpresaContratada}</h1>
                <p className="text-[12px] text-slate-400">{contrato.emailContratada}{contrato.whatsappContratada ? ` · ${contrato.whatsappContratada}` : ""}</p>
              </div>
            </div>
            <div className="text-right text-[12px] text-slate-300">
              <div className="font-mono text-[11px] text-slate-400">Nº {contrato.id.toUpperCase()}</div>
              <div className="mt-0.5 font-semibold">{dataCriacao}</div>
            </div>
          </header>

          <div className="space-y-6 px-8 py-7 text-[14px] leading-relaxed text-slate-800">
            {/* Quadro Resumo das Partes e Investimento */}
            <section className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
              <div>
                <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-orange-600">CONTRATANTE</h2>
                <p className="mt-1 text-[16px] font-bold text-slate-950">{contrato.nomeCliente}</p>
                {contrato.cnpjCliente && <p className="text-[13px] text-slate-600">CPF/CNPJ: {contrato.cnpjCliente}</p>}
                {contrato.enderecoCliente && <p className="text-[13px] text-slate-600">{contrato.enderecoCliente}</p>}
                {contrato.cidadeCliente && <p className="text-[13px] text-slate-600">{contrato.cidadeCliente}</p>}
                {contrato.telefoneCliente && <p className="text-[13px] text-slate-600">Tel/WhatsApp: {contrato.telefoneCliente}</p>}
                {contrato.emailCliente && <p className="text-[13px] text-slate-600">E-mail: {contrato.emailCliente}</p>}
              </div>
              <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4">
                <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-orange-700">PLANO &amp; INVESTIMENTO ACORDADO</h2>
                <p className="mt-1 text-[18px] font-black text-slate-950">Plano {contrato.planoNome}</p>
                <p className="mt-1 text-[26px] font-black text-orange-600">
                  {valorFormatado} <span className="text-[13px] font-semibold text-slate-600">{contrato.periodicidade}</span>
                </p>
                <div className="mt-2 space-y-0.5 text-[12.5px] text-slate-700">
                  {contrato.descontoPercent > 0 && (
                    <p>Condição personalizada aplicada: <strong>{contrato.descontoPercent}% de desconto</strong> sobre a tabela padrão.</p>
                  )}
                  {contrato.taxaSetup > 0 ? (
                    <p>Taxa única de implantação: <strong>R$ {contrato.taxaSetup.toLocaleString("pt-BR")}</strong>.</p>
                  ) : (
                    <p>Implantação inicial: <strong>Isenta (R$ 0)</strong>.</p>
                  )}
                  {contrato.prazoMeses > 0 ? (
                    <p>Vencimento todo dia <strong>{contrato.diaVencimento}</strong> · Vigência inicial de <strong>{contrato.prazoMeses} meses</strong>.</p>
                  ) : (
                    <p>Modalidade: <strong>Pagamento único com entrega definitiva</strong>.</p>
                  )}
                </div>
              </div>
            </section>

            {/* Cláusulas */}
            <section className="space-y-4">
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">1. DO OBJETO E ENTREGÁVEIS</h3>
                <p className="mt-1 text-slate-700">
                  Pelo presente instrumento, a CONTRATADA (<strong>{contrato.nomeEmpresaContratada}</strong>) compromete-se a prestar à CONTRATANTE os serviços digitais do <strong>Plano {contrato.planoNome}</strong>, compreendendo:
                </p>
                <ul className="mt-2 grid gap-1.5 pl-5 text-slate-800 list-disc">
                  {contrato.entregaveis.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">2. DO INVESTIMENTO E CONDIÇÕES DE PAGAMENTO</h3>
                <p className="mt-1 text-slate-700">
                  Pelos serviços descritos na Cláusula 1, a CONTRATANTE pagará à CONTRATADA o valor de <strong>{valorFormatado} ({contrato.periodicidade})</strong>
                  {contrato.taxaSetup > 0 ? `, acrescido de taxa única de implantação no valor de R$ ${contrato.taxaSetup.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` : ""}.
                  {contrato.prazoMeses > 0
                    ? ` Os pagamentos mensais vencerão todo dia ${contrato.diaVencimento} de cada mês por meio do link seguro do Mercado Pago (PIX, cartão de crédito ou cartão de débito), podendo ser disponibilizados boleto bancário ou emissão de Nota Fiscal de Serviços (NFS-e) mediante solicitação prévia da CONTRATANTE.`
                    : ` Por tratar-se de modalidade Vitalícia (pagamento único via Mercado Pago — PIX, cartão de crédito ou débito), após a quitação integral a CONTRATANTE passa a deter o site publicado de forma definitiva, sem mensalidade obrigatória, podendo solicitar emissão de Nota Fiscal (NFS-e) ou boleto conforme necessidade.`}
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">3. OBRIGAÇÕES DAS PARTES, PRAZOS E CANCELAMENTO</h3>
                <p className="mt-1 text-slate-700">
                  A CONTRATANTE compromete-se a fornecer informações verídicas, fotos, horários e aprovações necessárias para a execução dos serviços. A CONTRATADA entregará a versão inicial em até 3 (três) dias úteis após o recebimento dos dados.
                  {contrato.prazoMeses > 0
                    ? ` Este contrato tem vigência inicial de ${contrato.prazoMeses} meses a contar da assinatura, com renovação automática mensal, podendo ser cancelado por qualquer das partes mediante aviso por WhatsApp ou e-mail com antecedência mínima de 15 (quinze) dias, sem multas ocultas.`
                    : ` Na modalidade Vitalícia, inclui-se 15 (quinze) dias corridos de garantia para ajustes finos de texto, cores e imagens após a entrega.`}
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">4. PROGRAMA DE INDICAÇÃO COM DESCONTO</h3>
                <p className="mt-1 text-slate-700">
                  {contrato.clausulaIndicacao ||
                    "A CONTRATANTE poderá indicar outras empresas para a CONTRATADA e receber de 10% a 25% de desconto nos planos mensais, ou até 30% de desconto no plano Vitalício caso o cliente indicado efetive a contratação."}
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">5. SEGURANÇA CIBERNÉTICA, DISPONIBILIDADE E PROPRIEDADE INTELECTUAL</h3>
                <p className="mt-1 text-slate-700">
                  Os sites e cartões digitais publicados pela CONTRATADA operam em arquitetura estática isolada, com certificado HTTPS/SSL, cabeçalhos de segurança anti-XSS (Content Security Policy) e sem bancos de dados ou plugins vulneráveis expostos, reduzindo drasticamente o risco de invasão. Os materiais, marcas e fotos fornecidos pela CONTRATANTE permanecem de sua exclusiva titularidade.
                </p>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">6. CONFIDENCIALIDADE, LGPD, VALIDADE JURÍDICA E FORO</h3>
                <p className="mt-1 text-slate-700">
                  As partes obrigam-se ao sigilo comercial e ao cumprimento integral da Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Este instrumento é firmado eletronicamente nos termos da Medida Provisória nº 2.200-2/2001 e da Lei nº 14.063/2020, com plena validade jurídica mediante registro de data, hora, endereço IP, identificação do signatário e hash criptográfico SHA-256. Fica eleito o foro da comarca da CONTRATADA para dirimir eventuais controvérsias.
                </p>
              </div>

              {contrato.clausulasExtras && (
                <div>
                  <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">7. CONDIÇÕES ESPECÍFICAS ACORDADAS</h3>
                  <p className="mt-1 whitespace-pre-line text-slate-700">{contrato.clausulasExtras}</p>
                </div>
              )}
            </section>

            {/* Bloco de Assinatura Digital */}
            {assinado && contrato.assinatura ? (
              <section className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-50/70 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <ShieldCheck className="h-5 w-5" />
                    <h3 className="text-[15px] font-black uppercase tracking-wide">Certificado de Assinatura Digital Validado</h3>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" /> ASSINADO
                  </span>
                </div>

                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Assinatura do Contratante</p>
                    <img
                      src={contrato.assinatura.assinaturaDataUrl}
                      alt="Assinatura digital"
                      className="mt-2 h-24 w-full object-contain"
                    />
                    <div className="mt-2 border-t border-slate-200 pt-2 text-[12.5px]">
                      <p className="font-bold text-slate-950">{contrato.assinatura.nomeAssinante}</p>
                      <p className="text-slate-600">CPF/CNPJ: {contrato.assinatura.documentoAssinante}</p>
                      {contrato.assinatura.cargoAssinante && <p className="text-slate-500">{contrato.assinatura.cargoAssinante}</p>}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-white p-4 text-[12px] text-slate-700">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Registro de Integridade</p>
                      <p className="mt-2">
                        <strong>Data e hora:</strong>{" "}
                        {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "medium", timeZone: "America/Sao_Paulo" }).format(
                          new Date(contrato.assinatura.assinadoEm),
                        )}{" "}
                        (Horário de Brasília)
                      </p>
                      <p className="mt-1"><strong>IP de origem:</strong> {contrato.assinatura.ip}</p>
                      <p className="mt-1 break-all font-mono text-[10.5px] text-slate-600">
                        <strong>SHA-256:</strong> {contrato.assinatura.hashSha256}
                      </p>
                    </div>
                    <div className="mt-3 border-t border-slate-200 pt-2">
                      <p className="font-bold text-slate-900">{contrato.nomeEmpresaContratada}</p>
                      <p className="text-[11px] text-slate-500">Contratada · Emissão eletrônica verificada</p>
                    </div>
                  </div>
                </div>
              </section>
            ) : cancelado ? (
              <section className="rounded-2xl border border-rose-300 bg-rose-50 p-6 text-center text-rose-800">
                <p className="text-[15px] font-bold">Este contrato foi cancelado pela contratada.</p>
                <p className="mt-1 text-[13px]">Entre em contato com {contrato.nomeEmpresaContratada} caso precise de uma nova proposta.</p>
              </section>
            ) : (
              <form onSubmit={assinar} className="rounded-2xl border-2 border-orange-500/50 bg-slate-50 p-6 print:hidden">
                <div className="flex items-center gap-2 text-slate-950">
                  <FileSignature className="h-5 w-5 text-orange-600" />
                  <h3 className="text-[16px] font-black uppercase tracking-wide">Assinatura Digital do Contratante</h3>
                </div>
                <p className="mt-1 text-[13px] text-slate-600">
                  Preencha seus dados abaixo, assine com o mouse ou com o dedo na tela e confirme para validar o contrato na hora.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <label className="block">
                    <span className="text-[12px] font-bold text-slate-700">Nome completo *</span>
                    <input
                      type="text"
                      required
                      value={nomeAssinante}
                      onChange={(e) => setNomeAssinante(e.target.value)}
                      placeholder="Ex.: João da Silva"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[14px] text-slate-950 focus:border-orange-500 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-bold text-slate-700">CPF ou CNPJ *</span>
                    <input
                      type="text"
                      required
                      value={documentoAssinante}
                      onChange={(e) => setDocumentoAssinante(e.target.value)}
                      placeholder="000.000.000-00 ou CNPJ"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[14px] text-slate-950 focus:border-orange-500 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-bold text-slate-700">Cargo / Vínculo</span>
                    <input
                      type="text"
                      value={cargoAssinante}
                      onChange={(e) => setCargoAssinante(e.target.value)}
                      placeholder="Proprietário / Sócio"
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[14px] text-slate-950 focus:border-orange-500 focus:outline-none"
                    />
                  </label>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[12px] font-bold text-slate-700">Desenhe sua assinatura abaixo *</span>
                    <button
                      type="button"
                      onClick={limparAssinatura}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[12px] font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Eraser className="h-3.5 w-3.5" /> Limpar
                    </button>
                  </div>
                  <canvas
                    ref={canvasRef}
                    width={760}
                    height={180}
                    onPointerDown={iniciarTraco}
                    onPointerMove={moverTraco}
                    onPointerUp={finalizarTraco}
                    onPointerLeave={finalizarTraco}
                    className="w-full touch-none rounded-xl border-2 border-dashed border-slate-300 bg-white cursor-crosshair"
                  />
                </div>

                <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[13px] text-slate-700">
                  <input
                    type="checkbox"
                    checked={aceitouTermos}
                    onChange={(e) => setAceitouTermos(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-orange-500"
                  />
                  <span>
                    Declaro que li integralmente este contrato, concordo com os valores, prazos e entregáveis acordados e autorizo o registro eletrônico da minha assinatura (MP 2.200-2/2001).
                  </span>
                </label>

                {erro && <p className="mt-3 rounded-xl bg-rose-100 px-3.5 py-2 text-[13px] font-semibold text-rose-700">{erro}</p>}

                <button
                  type="submit"
                  disabled={enviando}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-[15px] font-black text-slate-950 shadow-lg hover:bg-orange-400 disabled:opacity-60"
                >
                  {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
                  {enviando ? "Registrando assinatura..." : "Assinar Contrato Digitalmente"}
                </button>
              </form>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
