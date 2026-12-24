"use client";

import { ExternalLink, FileCheck2, FolderPlus, MessageCircle, Paintbrush, Presentation, Trash2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { CategoriaCustom } from "@/lib/categorias";

export type NegocioCategoria = {
  id: string;
  nome: string;
  categoria: string | null;
  cidade: string | null;
  etapa: string;
  contatadoEm: string | null;
  whatsapp: string | null;
  nota: number | null;
  avaliacoes: number | null;
  temPrevia: boolean;
};

type Props = {
  categoriasIniciais: CategoriaCustom[];
  negocios: NegocioCategoria[];
};

const CORES_CAT = ["#0284c7", "#ea580c", "#be185d", "#0f766e", "#7c3aed", "#16a34a", "#b8860b", "#dc2626"];

function pertence(n: NegocioCategoria, cat: CategoriaCustom): boolean {
  const texto = `${n.categoria ?? ""} ${n.nome}`.toLowerCase();
  return cat.palavrasChave.some((k) => texto.includes(k.toLowerCase()));
}

function ehHoje(iso: string | null): boolean {
  if (!iso) return false;
  const d = new Date(iso);
  const h = new Date();
  return d.getFullYear() === h.getFullYear() && d.getMonth() === h.getMonth() && d.getDate() === h.getDate();
}

export function PainelCategorias({ categoriasIniciais, negocios }: Props) {
  const [categorias, setCategorias] = useState(categoriasIniciais);
  const [selecionadaId, setSelecionadaId] = useState<string>(categoriasIniciais[0]?.id ?? "todas");
  const [filtroContato, setFiltroContato] = useState<"todos" | "contatados" | "pendentes">("todos");

  const [criando, setCriando] = useState(false);
  const [novoNome, setNovoNome] = useState("");
  const [novosTermos, setNovosTermos] = useState("");
  const [novaMeta, setNovaMeta] = useState("10");
  const [novaCor, setNovaCor] = useState(CORES_CAT[0]!);
  const [salvando, setSalvando] = useState(false);

  const resumoPorCat = useMemo(() => {
    return categorias.map((c) => {
      const lista = negocios.filter((n) => pertence(n, c));
      const contatados = lista.filter((n) => Boolean(n.contatadoEm) || ["CONTATADO", "RESPONDEU", "FECHADO"].includes(n.etapa));
      const hoje = lista.filter((n) => ehHoje(n.contatadoEm)).length;
      const fechados = lista.filter((n) => n.etapa === "FECHADO").length;
      return { cat: c, lista, contatados: contatados.length, hoje, fechados };
    });
  }, [categorias, negocios]);

  const listaAtiva = useMemo(() => {
    const base =
      selecionadaId === "todas"
        ? negocios
        : resumoPorCat.find((r) => r.cat.id === selecionadaId)?.lista ?? [];
    if (filtroContato === "contatados") {
      return base.filter((n) => Boolean(n.contatadoEm) || ["CONTATADO", "RESPONDEU", "FECHADO"].includes(n.etapa));
    }
    if (filtroContato === "pendentes") {
      return base.filter((n) => !n.contatadoEm && !["CONTATADO", "RESPONDEU", "FECHADO"].includes(n.etapa));
    }
    return base;
  }, [selecionadaId, negocios, resumoPorCat, filtroContato]);

  async function adicionarCategoria(e: React.FormEvent) {
    e.preventDefault();
    if (!novoNome.trim()) return;
    setSalvando(true);
    try {
      const r = await fetch("/api/categorias", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          nome: novoNome,
          palavrasChave: novosTermos || novoNome,
          metaDiaria: Number(novaMeta) || 10,
          cor: novaCor,
        }),
      });
      const dados = (await r.json()) as { ok?: boolean; categorias?: CategoriaCustom[] };
      if (dados.ok && dados.categorias) {
        setCategorias(dados.categorias);
        setSelecionadaId(dados.categorias[dados.categorias.length - 1]!.id);
        setNovoNome("");
        setNovosTermos("");
        setCriando(false);
      }
    } finally {
      setSalvando(false);
    }
  }

  async function removerCategoria(id: string) {
    const r = await fetch(`/api/categorias?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const dados = (await r.json()) as { ok?: boolean; categorias?: CategoriaCustom[] };
    if (dados.ok && dados.categorias) {
      setCategorias(dados.categorias);
      if (selecionadaId === id) setSelecionadaId("todas");
    }
  }

  const catAtual = categorias.find((c) => c.id === selecionadaId);

  return (
    <div className="flex flex-col gap-6">
      {/* Topo + botão criar categoria */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelecionadaId("todas")}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-semibold ${selecionadaId === "todas" ? "border-acao bg-acao text-acao-texto" : "border-linha bg-superficie text-tinta-2"}`}
          >
            Todos os nichos ({negocios.length})
          </button>
        </div>
        <button type="button" onClick={() => setCriando((v) => !v)} className="btn btn-acao btn-sm">
          <FolderPlus className="h-4 w-4" /> {criando ? "Fechar" : "Nova categoria"}
        </button>
      </div>

      {/* Formulário de nova categoria */}
      {criando && (
        <form onSubmit={adicionarCategoria} className="caixa grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
            Nome da categoria / nicho
            <input
              required
              value={novoNome}
              onChange={(e) => setNovoNome(e.target.value)}
              placeholder="Ex.: Clínicas Veterinárias"
              className="campo h-9 text-[13px]"
            />
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
            Palavras-chave (separadas por vírgula)
            <input
              value={novosTermos}
              onChange={(e) => setNovosTermos(e.target.value)}
              placeholder="Ex.: pet, vet, veterinár"
              className="campo h-9 text-[13px]"
            />
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
            Meta diária de propostas
            <input
              type="number"
              min={1}
              max={200}
              value={novaMeta}
              onChange={(e) => setNovaMeta(e.target.value)}
              className="campo num h-9 text-[13px]"
            />
          </label>
          <div className="flex flex-col justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {CORES_CAT.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setNovaCor(c)}
                  className={`h-6 w-6 rounded-full border-2 ${novaCor === c ? "border-tinta scale-110" : "border-transparent"}`}
                  style={{ background: c }}
                />
              ))}
            </div>
            <button type="submit" disabled={salvando} className="btn btn-acao btn-sm">
              {salvando ? "Salvando..." : "Criar categoria"}
            </button>
          </div>
        </form>
      )}

      {/* Cards dos nichos com progresso diário */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {resumoPorCat.map(({ cat, lista, contatados, hoje, fechados }) => {
          const ativa = selecionadaId === cat.id;
          const pct = Math.min(100, Math.round((100 * hoje) / Math.max(1, cat.metaDiaria)));
          return (
            <div
              key={cat.id}
              onClick={() => setSelecionadaId(cat.id)}
              className={`caixa group relative cursor-pointer p-4 transition-all ${ativa ? "border-acao ring-2 ring-acao/25" : "hover:border-linha-forte"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: cat.cor }} />
                  <h3 className="truncate text-[15px] font-semibold">{cat.nome}</h3>
                </div>
                <button
                  type="button"
                  title="Remover categoria"
                  onClick={(e) => {
                    e.stopPropagation();
                    removerCategoria(cat.id);
                  }}
                  className="rounded-md p-1 text-tinta-3 opacity-0 hover:bg-rebaixo hover:text-erro group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1 truncate text-[11px] text-tinta-3">Filtros: {cat.palavrasChave.join(", ")}</p>

              <div className="mt-3 flex items-baseline justify-between text-[12px]">
                <span className="text-tinta-3">Meta hoje</span>
                <strong className="num text-tinta">
                  {hoje} / {cat.metaDiaria} propostas
                </strong>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-rebaixo">
                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: cat.cor }} />
              </div>

              <div className="mt-3 flex items-center justify-between text-[12px] text-tinta-3">
                <span>{lista.length} empresas</span>
                <span>{contatados} contatadas</span>
                <span className="font-semibold text-ok">{fechados} fech.</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lista de empresas filtradas pela categoria selecionada */}
      <section className="caixa overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linha px-5 py-4">
          <div>
            <h2 className="text-[17px] font-semibold">
              {catAtual ? `Empresas em ${catAtual.nome}` : "Todas as empresas na esteira"} ({listaAtiva.length})
            </h2>
            <p className="text-[12px] text-tinta-3">Acompanhe quem já recebeu contato e abra site, diagnóstico ou apresentação em 1 clique.</p>
          </div>
          <div className="inline-flex rounded-xl border border-linha bg-rebaixo/40 p-0.5 text-[12px] font-semibold">
            {(
              [
                ["todos", "Todas"],
                ["contatados", "Já contatadas"],
                ["pendentes", "Falta contatar"],
              ] as const
            ).map(([id, rot]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFiltroContato(id)}
                className={`rounded-lg px-3 py-1.5 ${filtroContato === id ? "bg-superficie text-tinta shadow-xs" : "text-tinta-3 hover:text-tinta"}`}
              >
                {rot}
              </button>
            ))}
          </div>
        </div>

        {listaAtiva.length ? (
          <div className="overflow-x-auto">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Empresa</th>
                  <th>Cidade / Categoria</th>
                  <th>Etapa</th>
                  <th>Avaliação</th>
                  <th className="text-right">Ações rápidas</th>
                </tr>
              </thead>
              <tbody>
                {listaAtiva.map((n) => (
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
                      <span className={`selo ${n.etapa === "FECHADO" ? "selo-ok" : n.etapa === "CONTATADO" || n.etapa === "RESPONDEU" ? "selo-info" : ""}`}>
                        {n.etapa.toLowerCase().replace("_", " ")}
                      </span>
                    </td>
                    <td className="num text-[13px] text-tinta-2">
                      {n.nota ? `★ ${n.nota.toFixed(1).replace(".", ",")} (${n.avaliacoes ?? 0})` : "—"}
                    </td>
                    <td className="text-right">
                      <span className="inline-flex flex-wrap justify-end gap-1.5">
                        <Link href={`/conversas?n=${n.id}`} className="btn btn-linha btn-sm" title="Conversar">
                          <MessageCircle className="h-3.5 w-3.5" />
                        </Link>
                        <Link href={`/negocios/${n.id}/editar-site`} className="btn btn-linha btn-sm" title="Alterar site">
                          <Paintbrush className="h-3.5 w-3.5" />
                        </Link>
                        <a href={`/diagnostico/${n.id}`} target="_blank" rel="noreferrer" className="btn btn-linha btn-sm" title="Diagnóstico PDF">
                          <FileCheck2 className="h-3.5 w-3.5" />
                        </a>
                        <a href={`/apresentacao/${n.id}`} target="_blank" rel="noreferrer" className="btn btn-acao btn-sm" title="Apresentação Comercial PDF">
                          <Presentation className="h-3.5 w-3.5" /> PDF <ExternalLink className="h-3 w-3" />
                        </a>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-6 text-center text-[14px] text-tinta-3">
            Nenhuma empresa encontrada nesta categoria com esse filtro. Use o Rastro para prospectar esse nicho!
          </p>
        )}
      </section>
    </div>
  );
}
