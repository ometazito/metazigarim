"use client";

import {
  Building2,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  Flame,
  Globe,
  Loader2,
  Mail,
  MessageCircle,
  RotateCcw,
  Search,
  Star,
} from "lucide-react";
import { useState } from "react";

import type { EnriquecimentoNegocio } from "@/lib/estudio";
import type { MotivoScore, Temperatura, TipoSite } from "@/lib/inteligencia";

type Props = {
  negocioId: string;
  nome: string;
  cidade: string | null;
  categoria: string | null;
  nota: number | null;
  avaliacoes: number;
  whatsappDigitos: string | null;
  tipoSite: TipoSite;
  linkDiagnostico: string;
  linkPrevia: string | null;
  score: number;
  opp: number;
  cap: number;
  temperatura: Temperatura;
  lacunas: string[];
  motivos: MotivoScore[];
  infoInicial: EnriquecimentoNegocio;
};

function gerarAbordagemPadrao(p: Props): string {
  const notaTxt = p.nota ? ` (vi a nota ${p.nota.toFixed(1).replace(".", ",")} no Google${p.avaliacoes ? ` com ${p.avaliacoes} avaliações` : ""})` : "";
  const gancho =
    p.tipoSite !== "próprio"
      ? "reparei que vocês ainda não estão com um site próprio conectado no Google Maps"
      : "reparei em alguns pontos rápidos que podem aumentar os contatos vindos do Google";
  const oferta = p.linkPrevia
    ? `Já montei uma prévia gratuita de como pode ficar o site da ${p.nome}: ${p.linkPrevia}`
    : `Preparei um diagnóstico rápido e gratuito de presença digital da ${p.nome}: ${p.linkDiagnostico}`;
  return `Olá, tudo bem? Encontrei a ${p.nome}${p.cidade ? ` em ${p.cidade}` : ""}${notaTxt} e ${gancho}.\n\n${oferta}\n\nSe fizer sentido, posso te explicar em 2 minutos o que dá para melhorar?`;
}

export function PainelNegocioIntel(props: Props) {
  const sugestaoInicial = gerarAbordagemPadrao(props);
  const [abordagem, setAbordagem] = useState(sugestaoInicial);
  const [info, setInfo] = useState<EnriquecimentoNegocio>(props.infoInicial);
  const [copiadoTexto, setCopiadoTexto] = useState(false);
  const [copiadoDiag, setCopiadoDiag] = useState(false);
  const [puxando, setPuxando] = useState(false);
  const [erroMaps, setErroMaps] = useState<string | null>(null);
  const [okMaps, setOkMaps] = useState<string | null>(null);
  const [cnpjInput, setCnpjInput] = useState(props.infoInicial.cnpjDados?.cnpj ?? "");
  const [consultandoCnpj, setConsultandoCnpj] = useState(false);
  const [erroCnpj, setErroCnpj] = useState<string | null>(null);

  const fluxo = props.avaliacoes >= 100 ? "Alto" : props.avaliacoes >= 30 ? "Médio" : "Baixo";
  const seloTemp = props.temperatura === "quente" ? "selo-erro" : props.temperatura === "morno" ? "selo-alerta" : "";

  async function copiar(texto: string, qual: "texto" | "diag") {
    try {
      await navigator.clipboard.writeText(texto);
      if (qual === "texto") {
        setCopiadoTexto(true);
        setTimeout(() => setCopiadoTexto(false), 1800);
      } else {
        setCopiadoDiag(true);
        setTimeout(() => setCopiadoDiag(false), 1800);
      }
    } catch {
      /* ok */
    }
  }

  async function atualizarMaps() {
    setPuxando(true);
    setErroMaps(null);
    setOkMaps(null);
    try {
      const r = await fetch(`/api/estudio/${encodeURIComponent(props.negocioId)}/enriquecer`, { method: "POST" });
      const dados = (await r.json()) as {
        ok?: boolean;
        erro?: string;
        fotosAdicionadas?: number;
        galeria?: { info: EnriquecimentoNegocio };
      };
      if (dados.galeria?.info) setInfo(dados.galeria.info);
      if (!r.ok || !dados.ok) {
        setErroMaps(dados.erro || "Não foi possível consultar o Google Maps agora.");
        return;
      }
      const h = dados.galeria?.info?.horarios?.length ?? 0;
      const av = dados.galeria?.info?.avaliacoes?.length ?? 0;
      const pl = dados.galeria?.info?.plataformas?.length ?? 0;
      setOkMaps(`Pesquisa concluída: +${dados.fotosAdicionadas ?? 0} foto(s), ${pl} canal(is), ${h} horário(s) e ${av} avaliação(ões).`);
    } catch {
      setErroMaps("Erro de conexão ao consultar o Rastro.");
    } finally {
      setPuxando(false);
    }
  }

  async function consultarCnpj() {
    if (!cnpjInput.trim()) return;
    setConsultandoCnpj(true);
    setErroCnpj(null);
    try {
      const r = await fetch(`/api/estudio/${encodeURIComponent(props.negocioId)}/cnpj`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ cnpj: cnpjInput }),
      });
      const dados = (await r.json()) as { ok?: boolean; erro?: string; galeria?: { info: EnriquecimentoNegocio } };
      if (!r.ok || !dados.ok) {
        setErroCnpj(dados.erro || "Não consegui consultar esse CNPJ.");
        return;
      }
      if (dados.galeria?.info) setInfo(dados.galeria.info);
    } catch {
      setErroCnpj("Erro de conexão ao consultar CNPJ.");
    } finally {
      setConsultandoCnpj(false);
    }
  }

  const waHref = props.whatsappDigitos
    ? `https://wa.me/${props.whatsappDigitos}?text=${encodeURIComponent(abordagem)}`
    : null;

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Score, Fluxo e Diagnóstico */}
      <section className="caixa p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-[17px]">Score e diagnóstico</h2>
              <span className={`selo ${seloTemp}`}>
                {props.temperatura === "quente" && <Flame className="mr-0.5 inline h-3 w-3" />}
                {props.temperatura}
              </span>
            </div>
            <p className="mt-1 text-[13px] text-tinta-3">
              Site: <strong className="text-tinta-2">{props.tipoSite}</strong> · Fluxo de clientes:{" "}
              <strong className="text-tinta-2">{fluxo}</strong> ({props.avaliacoes} aval.)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-12 w-12 flex-col items-center justify-center rounded-2xl border border-linha bg-rebaixo/60">
              <span className="num text-[18px] font-bold leading-none">{props.score}</span>
              <span className="text-[9px] uppercase text-tinta-3">score</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-rebaixo/50 px-3.5 py-2.5">
            <span className="block text-[11px] uppercase tracking-wider text-tinta-3">Oportunidade</span>
            <strong className="num text-[20px] text-alerta">{props.opp} pts</strong>
          </div>
          <div className="rounded-xl bg-rebaixo/50 px-3.5 py-2.5">
            <span className="block text-[11px] uppercase tracking-wider text-tinta-3">Capacidade / Fluxo</span>
            <strong className="num text-[20px] text-acao">{props.cap} pts</strong>
          </div>
        </div>

        {/* Por que esse score */}
        {props.motivos.length > 0 && (
          <div className="mt-4 flex flex-col gap-1.5">
            {props.motivos.map((m, i) => (
              <div key={i} className="grid grid-cols-[1fr_76px_38px] items-center gap-2 text-[12px]">
                <span className="truncate text-tinta-2">{m.rotulo}</span>
                <span className="h-2 overflow-hidden rounded-full bg-rebaixo">
                  <span
                    className={`block h-full rounded-full ${m.grupo === "opp" ? "bg-alerta" : "bg-acao"}`}
                    style={{ width: `${Math.min(100, m.pontos * 3.2)}%` }}
                  />
                </span>
                <span className="num text-right font-semibold text-tinta-2">+{m.pontos}</span>
              </div>
            ))}
          </div>
        )}

        {/* Lacunas */}
        {props.lacunas.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {props.lacunas.map((l) => (
              <span key={l} className="rounded-lg border border-linha bg-rebaixo/50 px-2.5 py-0.5 text-[11px] font-medium text-tinta-2">
                {l}
              </span>
            ))}
          </div>
        )}

        {/* Ações do Diagnóstico completo */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-linha pt-4">
          <a href={`/diagnostico/${props.negocioId}`} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
            <FileCheck2 className="h-3.5 w-3.5" /> Abrir diagnóstico completo (PDF)
          </a>
          <button type="button" onClick={() => copiar(props.linkDiagnostico, "diag")} className="btn btn-linha btn-sm">
            {copiadoDiag ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
            {copiadoDiag ? "Link copiado" : "Copiar link"}
          </button>
        </div>
      </section>

      {/* 2. Abordagem pronta */}
      <section className="caixa p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="text-[17px]">Abordagem pronta</h2>
          <button
            type="button"
            onClick={() => setAbordagem(sugestaoInicial)}
            className="inline-flex items-center gap-1 text-[12px] text-tinta-3 hover:text-tinta"
          >
            <RotateCcw className="h-3 w-3" /> Restaurar texto
          </button>
        </div>
        <p className="mb-3 text-[12px] text-tinta-3">Texto sugerido com os dados e o link deste cliente. Edite como preferir e envie.</p>
        <textarea
          rows={5}
          value={abordagem}
          onChange={(e) => setAbordagem(e.target.value)}
          className="campo text-[13px] leading-relaxed"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => copiar(abordagem, "texto")} className="btn btn-linha btn-sm">
            {copiadoTexto ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
            {copiadoTexto ? "Texto copiado" : "Copiar abordagem"}
          </button>
          {waHref && (
            <a href={waHref} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
              <MessageCircle className="h-3.5 w-3.5" /> Abrir no WhatsApp <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </section>

      {/* 3. Pesquisa completa: Canais, Horários e Avaliações */}
      <section className="caixa p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[17px]">Pesquisa completa · Canais e Google</h2>
            <p className="mt-0.5 text-[12px] text-tinta-3">Redes, site, e-mails, fotos reais, horários (seg–dom) e avaliações.</p>
          </div>
          <button type="button" onClick={atualizarMaps} disabled={puxando} className="btn btn-acao btn-sm">
            {puxando ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
            {puxando ? "Pesquisando..." : "Pesquisar tudo"}
          </button>
        </div>

        {erroMaps && <p className="mt-3 text-[12px] text-erro">{erroMaps}</p>}
        {okMaps && <p className="mt-3 text-[12px] text-ok">{okMaps}</p>}

        {/* Plataformas encontradas */}
        <div className="mt-4">
          <h3 className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-tinta-2">
            <Globe className="h-3.5 w-3.5 text-tinta-3" /> Plataformas encontradas ({info.plataformas?.length ?? 0})
          </h3>
          {info.plataformas && info.plataformas.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {info.plataformas.map((p, i) => (
                <a
                  key={i}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-linha bg-rebaixo/40 px-2.5 py-1 text-[12px] font-medium text-tinta hover:border-acao"
                >
                  {p.rotulo} <ExternalLink className="h-3 w-3 text-tinta-3" />
                </a>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-linha px-3.5 py-2.5 text-[12px] text-tinta-3">
              Clique em <strong>Pesquisar tudo</strong> para rastrear Instagram, Facebook, TikTok, YouTube, LinkedIn, site, e-mails e fotos reais.
            </p>
          )}
          {info.emails && info.emails.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {info.emails.map((em) => (
                <a
                  key={em}
                  href={`mailto:${em}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-rebaixo/60 px-2 py-0.5 text-[11px] text-tinta-2 hover:underline"
                >
                  <Mail className="h-3 w-3" /> {em}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Horários */}
        <div className="mt-4">
          <h3 className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-tinta-2">
            <Clock className="h-3.5 w-3.5 text-tinta-3" /> Horários de atendimento
          </h3>
          {info.horarios && info.horarios.length > 0 ? (
            <ul className="divide-y divide-linha rounded-xl border border-linha bg-rebaixo/30 text-[13px]">
              {info.horarios.map((h, i) => (
                <li key={i} className="px-3.5 py-2 text-tinta-2">
                  {h}
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-linha px-3.5 py-3 text-[12px] text-tinta-3">
              Horários ainda não capturados. Clique em <strong>Puxar do Google Maps</strong> acima para carregar segunda a domingo.
            </p>
          )}
        </div>

        {info.sobre && (
          <div className="mt-4">
            <h3 className="mb-1 text-[13px] font-semibold text-tinta-2">Sobre a empresa</h3>
            <p className="rounded-xl bg-rebaixo/40 px-3.5 py-2.5 text-[13px] text-tinta-2">{info.sobre}</p>
          </div>
        )}

        {/* Avaliações recentes */}
        <div className="mt-4">
          <h3 className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-tinta-2">
            <Star className="h-3.5 w-3.5 text-alerta" /> Avaliações recentes ({info.avaliacoes?.length ?? 0})
          </h3>
          {info.avaliacoes && info.avaliacoes.length > 0 ? (
            <ul className="flex flex-col gap-2.5">
              {info.avaliacoes.map((av, i) => (
                <li key={i} className="rounded-xl border border-linha bg-rebaixo/30 p-3 text-[13px]">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-tinta">{av.autor}</strong>
                    <span className="text-[11px] text-tinta-3">
                      {av.nota ? `${"★".repeat(Math.min(5, Math.max(1, Math.round(av.nota))))} ` : ""}
                      {av.tempo ?? ""}
                    </span>
                  </div>
                  <p className="mt-1 text-tinta-2">{av.texto}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-linha px-3.5 py-3 text-[12px] text-tinta-3">
              Nenhuma avaliação detalhada carregada ainda. Clique em <strong>Pesquisar tudo</strong> para trazer os comentários recentes.
            </p>
          )}
        </div>
      </section>

      {/* 4. Consulta pública de CNPJ (Receita Federal) */}
      <section className="caixa p-5">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-tinta-3" />
          <h2 className="text-[17px]">Dados da empresa (CNPJ)</h2>
        </div>
        <p className="mt-0.5 text-[12px] text-tinta-3">
          Consulta oficial e gratuita na base pública da Receita Federal (somente CNPJ; CPF não é consultado por proteção da LGPD).
        </p>
        <div className="mt-3 flex gap-2">
          <input
            value={cnpjInput}
            onChange={(e) => setCnpjInput(e.target.value)}
            placeholder="00.000.000/0001-00"
            className="campo num h-9 flex-1 text-[13px]"
          />
          <button type="button" onClick={consultarCnpj} disabled={consultandoCnpj} className="btn btn-linha btn-sm">
            {consultandoCnpj ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
            {consultandoCnpj ? "Buscando..." : "Consultar"}
          </button>
        </div>
        {erroCnpj && <p className="mt-2 text-[12px] text-erro">{erroCnpj}</p>}

        {info.cnpjDados && (
          <dl className="mt-4 grid gap-2 rounded-xl border border-linha bg-rebaixo/30 p-3.5 text-[12px]">
            <div>
              <dt className="text-tinta-3">Razão social</dt>
              <dd className="font-semibold text-tinta">{info.cnpjDados.razaoSocial}</dd>
            </div>
            {info.cnpjDados.nomeFantasia && (
              <div>
                <dt className="text-tinta-3">Nome fantasia</dt>
                <dd className="text-tinta-2">{info.cnpjDados.nomeFantasia}</dd>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <dt className="text-tinta-3">Situação</dt>
                <dd className="font-medium text-tinta">{info.cnpjDados.situacao || "—"}</dd>
              </div>
              <div>
                <dt className="text-tinta-3">Porte</dt>
                <dd className="text-tinta-2">{info.cnpjDados.porte || "—"}</dd>
              </div>
              <div>
                <dt className="text-tinta-3">Abertura</dt>
                <dd className="num text-tinta-2">{info.cnpjDados.dataAbertura || "—"}</dd>
              </div>
              <div>
                <dt className="text-tinta-3">Capital social</dt>
                <dd className="num text-tinta-2">
                  {typeof info.cnpjDados.capitalSocial === "number"
                    ? info.cnpjDados.capitalSocial.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
                    : "—"}
                </dd>
              </div>
            </div>
            {info.cnpjDados.cnaePrincipal && (
              <div>
                <dt className="text-tinta-3">Atividade principal (CNAE)</dt>
                <dd className="text-tinta-2">{info.cnpjDados.cnaePrincipal}</dd>
              </div>
            )}
            {info.cnpjDados.socios && info.cnpjDados.socios.length > 0 && (
              <div>
                <dt className="text-tinta-3">Quadro societário</dt>
                <dd className="text-tinta-2">{info.cnpjDados.socios.join(" · ")}</dd>
              </div>
            )}
          </dl>
        )}
      </section>
    </div>
  );
}
