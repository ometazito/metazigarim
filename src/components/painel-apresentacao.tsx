"use client";

import { Check, Copy, ExternalLink, Loader2, Plus, Presentation, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { ConfigApresentacao, PlanoApresentacao, SlideExtra } from "@/lib/apresentacao";

type Props = {
  configInicial: ConfigApresentacao;
  baseUrl: string;
  negocios: { id: string; nome: string; cidade: string | null; categoria: string | null; etapa: string }[];
};

export function PainelApresentacao({ configInicial, baseUrl, negocios }: Props) {
  const [cfg, setCfg] = useState<ConfigApresentacao>(configInicial);
  const [salvando, setSalvando] = useState(false);
  const [salvoMsg, setSalvoMsg] = useState<string | null>(null);
  const [copiadoId, setCopiadoId] = useState<string | null>(null);

  function atualizarPlano(idx: number, patch: Partial<PlanoApresentacao>) {
    setCfg((old) => ({
      ...old,
      planos: old.planos.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    }));
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setSalvando(true);
    setSalvoMsg(null);
    try {
      const r = await fetch("/api/apresentacao/config", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(cfg),
      });
      if (r.ok) setSalvoMsg("Configurações e preços salvos! Todas as apresentações PDF já usam os novos valores.");
    } finally {
      setSalvando(false);
    }
  }

  async function copiarLink(id: string) {
    try {
      await navigator.clipboard.writeText(`${baseUrl}/apresentacao/${id}`);
      setCopiadoId(id);
      setTimeout(() => setCopiadoId(null), 1800);
    } catch {
      /* ok */
    }
  }

  function adicionarSlideExtra() {
    const novo: SlideExtra = {
      id: `sl_${Date.now().toString(36)}`,
      titulo: "SOLUÇÃO SOB MEDIDA",
      destaque: "PARA O SEU NICHO",
      subtitulo: "Descreva como a Metazito resolve o problema específico deste tipo de empresa.",
      pontos: ["Diferencial 1 para o cliente", "Diferencial 2 com foco em conversão", "Diferencial 3 com resultados mensuráveis"],
    };
    setCfg((old) => ({ ...old, slidesExtras: [...(old.slidesExtras ?? []), novo] }));
  }

  function atualizarSlideExtra(idx: number, patch: Partial<SlideExtra>) {
    setCfg((old) => ({
      ...old,
      slidesExtras: (old.slidesExtras ?? []).map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  }

  function removerSlideExtra(idx: number) {
    setCfg((old) => ({
      ...old,
      slidesExtras: (old.slidesExtras ?? []).filter((_, i) => i !== idx),
    }));
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Gerar Apresentação por cliente */}
      <section className="caixa overflow-hidden">
        <div className="border-b border-linha px-5 py-4">
          <h2 className="text-[18px] font-semibold">Gerar Apresentação Comercial (PDF) por cliente</h2>
          <p className="mt-0.5 text-[13px] text-tinta-3">
            Cada PDF já sai personalizado com os dados do cliente, diagnóstico do Google, prévia do site e seus 4 planos de investimento.
          </p>
        </div>
        {negocios.length ? (
          <div className="overflow-x-auto">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Categoria / Cidade</th>
                  <th>Etapa</th>
                  <th className="text-right">Apresentação</th>
                </tr>
              </thead>
              <tbody>
                {negocios.map((n) => (
                  <tr key={n.id}>
                    <td className="font-medium">
                      <Link href={`/negocios/${n.id}`} className="hover:underline">
                        {n.nome}
                      </Link>
                    </td>
                    <td className="text-[13px] text-tinta-3">
                      {n.categoria || "—"}
                      {n.cidade ? ` · ${n.cidade}` : ""}
                    </td>
                    <td>
                      <span className="selo">{n.etapa.toLowerCase().replace("_", " ")}</span>
                    </td>
                    <td className="text-right">
                      <span className="inline-flex flex-wrap justify-end gap-2">
                        <a href={`/apresentacao/${n.id}`} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm">
                          <Presentation className="h-3.5 w-3.5" /> Proposta PDF <ExternalLink className="h-3 w-3" />
                        </a>
                        <a href={`/apresentacao/${n.id}?modo=aplicacao`} target="_blank" rel="noreferrer" className="btn btn-linha btn-sm">
                          Aplicação PDF <ExternalLink className="h-3 w-3" />
                        </a>
                        <button type="button" onClick={() => copiarLink(n.id)} className="btn btn-linha btn-sm">
                          {copiadoId === n.id ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiadoId === n.id ? "Copiado" : "Link"}
                        </button>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-center text-[14px] text-tinta-3">
            Adicione um negócio na Esteira para gerar a primeira apresentação comercial personalizada.
          </p>
        )}
      </section>

      {/* Editor dos dados da empresa + 4 planos (Básico, Intermediário, Avançado e Vitalício) */}
      <form onSubmit={salvar} className="flex flex-col gap-6">
        <section className="caixa p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[18px] font-semibold">Identidade da sua empresa (capa e institucional)</h2>
              <p className="mt-0.5 text-[13px] text-tinta-3">Aparece em todas as apresentações enviadas aos clientes.</p>
            </div>
            <button type="submit" disabled={salvando} className="btn btn-acao btn-sm">
              {salvando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {salvando ? "Salvando..." : "Salvar apresentação"}
            </button>
          </div>
          {salvoMsg && <p className="mt-3 text-[13px] text-ok">{salvoMsg}</p>}

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              Nome da agência / empresa
              <input value={cfg.nomeEmpresa} onChange={(e) => setCfg({ ...cfg, nomeEmpresa: e.target.value })} className="campo h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              Subtítulo da marca (ex.: Consultoria em Marketing e IA)
              <input value={cfg.subtituloEmpresa ?? ""} onChange={(e) => setCfg({ ...cfg, subtituloEmpresa: e.target.value })} className="campo h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              E-mail de contato (rodapé do PDF)
              <input type="email" value={cfg.emailContato ?? ""} onChange={(e) => setCfg({ ...cfg, emailContato: e.target.value })} placeholder="contato@metazito.cloud" className="campo h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              WhatsApp de contato (com DDD)
              <input value={cfg.whatsappContato} onChange={(e) => setCfg({ ...cfg, whatsappContato: e.target.value })} placeholder="5511999999999" className="campo num h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              Instagram da agência
              <input value={cfg.instagramContato} onChange={(e) => setCfg({ ...cfg, instagramContato: e.target.value })} placeholder="@ometazito" className="campo h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              Site da agência (opcional)
              <input value={cfg.siteContato} onChange={(e) => setCfg({ ...cfg, siteContato: e.target.value })} placeholder="https://metazito.cloud" className="campo h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2 sm:col-span-2">
              Slogan / promessa principal (capa)
              <input value={cfg.slogan} onChange={(e) => setCfg({ ...cfg, slogan: e.target.value })} className="campo h-9 text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              Quem somos
              <textarea rows={3} value={cfg.quemSomos} onChange={(e) => setCfg({ ...cfg, quemSomos: e.target.value })} className="campo text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
              O que fornecemos
              <textarea rows={3} value={cfg.oQueEntregamos} onChange={(e) => setCfg({ ...cfg, oQueEntregamos: e.target.value })} className="campo text-[13px]" />
            </label>
            <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2 sm:col-span-2">
              Programa de indicação com desconto (aparece nos planos e no material de aplicação)
              <textarea rows={2} value={cfg.programaIndicacao ?? ""} onChange={(e) => setCfg({ ...cfg, programaIndicacao: e.target.value })} className="campo text-[13px]" />
            </label>
          </div>
        </section>

        <section className="caixa p-5 sm:p-6">
          <h2 className="text-[18px] font-semibold">Planos e preços (Básico, Intermediário, Avançado e Vitalício)</h2>
          <p className="mt-0.5 text-[13px] text-tinta-3">Ajuste os valores e entregas (1 item por linha) quando quiser.</p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {cfg.planos.map((plano, idx) => (
              <div key={plano.id} className="rounded-xl border border-linha bg-rebaixo/30 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                    Nome do plano
                    <input value={plano.nome} onChange={(e) => atualizarPlano(idx, { nome: e.target.value })} className="campo h-9 text-[13px]" />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                      Valor
                      <input value={plano.preco} onChange={(e) => atualizarPlano(idx, { preco: e.target.value })} className="campo num h-9 text-[13px]" />
                    </label>
                    <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                      Cobrança
                      <input value={plano.periodicidade} onChange={(e) => atualizarPlano(idx, { periodicidade: e.target.value })} className="campo h-9 text-[13px]" />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2 sm:col-span-2">
                    Descrição curta
                    <input value={plano.subtitulo} onChange={(e) => atualizarPlano(idx, { subtitulo: e.target.value })} className="campo h-9 text-[13px]" />
                  </label>
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2 sm:col-span-2">
                    O que está incluso (1 item por linha)
                    <textarea
                      rows={5}
                      value={plano.itens.join("\n")}
                      onChange={(e) => atualizarPlano(idx, { itens: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })}
                      className="campo text-[12px]"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <button type="submit" disabled={salvando} className="btn btn-acao">
              {salvando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Salvar todos os planos
            </button>
          </div>
        </section>

        {/* Slides modulares + Slides extras personalizáveis */}
        <section className="caixa p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[18px] font-semibold">Slides modulares (personalize para cada nicho)</h2>
              <p className="mt-0.5 text-[13px] text-tinta-3">Ligue ou desligue blocos padrão e adicione slides extras sob medida.</p>
            </div>
            <button type="button" onClick={adicionarSlideExtra} className="btn btn-linha btn-sm">
              <Plus className="h-4 w-4" /> Adicionar slide extra
            </button>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["presenca", "Pacote Presença Digital + Raio-X"],
                ["mentoriaIa", "Mentoria de IA + Relatórios"],
                ["planos", "Investimento (4 Planos)"],
                ["contato", "Pronto para Acelerar (Contato)"],
              ] as const
            ).map(([chave, rotulo]) => (
              <label key={chave} className="flex cursor-pointer items-center gap-2 rounded-xl border border-linha bg-rebaixo/30 px-3 py-2.5 text-[12px] font-medium">
                <input
                  type="checkbox"
                  checked={cfg.slidesAtivos?.[chave] !== false}
                  onChange={(e) =>
                    setCfg((old) => ({
                      ...old,
                      slidesAtivos: { ...(old.slidesAtivos ?? {}), [chave]: e.target.checked },
                    }))
                  }
                  className="h-4 w-4 accent-[var(--acao)]"
                />
                {rotulo}
              </label>
            ))}
          </div>

          {(cfg.slidesExtras ?? []).length > 0 && (
            <div className="mt-4 flex flex-col gap-3">
              {(cfg.slidesExtras ?? []).map((sl, idx) => (
                <div key={sl.id} className="rounded-xl border border-linha bg-rebaixo/30 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <strong className="text-[13px]">Slide extra #{idx + 1}</strong>
                    <button type="button" onClick={() => removerSlideExtra(idx)} className="text-tinta-3 hover:text-erro" title="Remover slide">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                      Título (branco)
                      <input value={sl.titulo} onChange={(e) => atualizarSlideExtra(idx, { titulo: e.target.value })} className="campo h-9 text-[13px]" />
                    </label>
                    <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                      Destaque (laranja)
                      <input value={sl.destaque} onChange={(e) => atualizarSlideExtra(idx, { destaque: e.target.value })} className="campo h-9 text-[13px]" />
                    </label>
                    <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2 sm:col-span-2">
                      Subtítulo
                      <input value={sl.subtitulo} onChange={(e) => atualizarSlideExtra(idx, { subtitulo: e.target.value })} className="campo h-9 text-[13px]" />
                    </label>
                    <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2 sm:col-span-2">
                      Tópicos do slide (1 por linha)
                      <textarea
                        rows={3}
                        value={sl.pontos.join("\n")}
                        onChange={(e) => atualizarSlideExtra(idx, { pontos: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean) })}
                        className="campo text-[12px]"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex justify-end">
            <button type="submit" disabled={salvando} className="btn btn-acao btn-sm">
              {salvando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Salvar slides e apresentação
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
