"use client";

import { ArrowDownAZ, ArrowLeft, ArrowUpZA, Check, ExternalLink, Folder, FolderOpen, FolderPlus, Pencil, Search, Sparkles, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export type ModeloCardItem = {
  id: string;
  nome: string;
  slug: string;
  ativo: boolean;
  previasCount: number;
  categoria: string;
  destaque?: boolean;
};

type OrdemPastas = "az" | "za" | "qtd";

const POR_PAGINA = 12;

export function GaleriaModelos({
  modelosIniciais,
  categoriasIniciais,
}: {
  modelosIniciais: ModeloCardItem[];
  categoriasIniciais: string[];
}) {
  const [modelos, setModelos] = useState<ModeloCardItem[]>(modelosIniciais);
  const [categorias, setCategorias] = useState<string[]>(categoriasIniciais);
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>("PASTAS");
  const [ordem, setOrdem] = useState<OrdemPastas>("az");
  const [busca, setBusca] = useState("");
  const [limite, setLimite] = useState(POR_PAGINA);
  const [criandoCat, setCriandoCat] = useState(false);
  const [novaCat, setNovaCat] = useState("");
  const [editandoCat, setEditandoCat] = useState<string | null>(null);
  const [nomeEditado, setNomeEditado] = useState("");
  const [confirmandoExcluir, setConfirmandoExcluir] = useState<string | null>(null);
  const [salvandoId, setSalvandoId] = useState<string | null>(null);

  const todasCategorias = useMemo(() => {
    const set = new Set<string>(categorias);
    for (const m of modelos) set.add(m.categoria);
    return [...set].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [categorias, modelos]);

  const contagemPorCategoria = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of modelos) map.set(m.categoria, (map.get(m.categoria) ?? 0) + 1);
    return map;
  }, [modelos]);

  const destaques = useMemo(() => modelos.filter((m) => m.destaque), [modelos]);

  const pastasOrdenadas = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const lista = todasCategorias
      .map((cat) => ({ nome: cat, qtd: contagemPorCategoria.get(cat) ?? 0 }))
      .filter((c) => !q || c.nome.toLowerCase().includes(q));

    if (ordem === "az") lista.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    else if (ordem === "za") lista.sort((a, b) => b.nome.localeCompare(a.nome, "pt-BR"));
    else lista.sort((a, b) => b.qtd - a.qtd || a.nome.localeCompare(b.nome, "pt-BR"));
    return lista;
  }, [todasCategorias, contagemPorCategoria, busca, ordem]);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (categoriaAtiva === "PASTAS" && !q) return [];
    const lista = modelos.filter((m) => {
      if (categoriaAtiva !== "PASTAS" && categoriaAtiva !== "TODAS" && m.categoria !== categoriaAtiva) return false;
      if (q && !`${m.nome} ${m.categoria}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (ordem === "az") return [...lista].sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    if (ordem === "za") return [...lista].sort((a, b) => b.nome.localeCompare(a.nome, "pt-BR"));
    return lista;
  }, [modelos, categoriaAtiva, busca, ordem]);

  function abrirCategoria(cat: string) {
    setCategoriaAtiva(cat);
    setLimite(POR_PAGINA);
  }

  async function mudarCategoria(m: ModeloCardItem, novaCategoria: string) {
    setSalvandoId(m.id);
    setModelos((old) => old.map((x) => (x.id === m.id ? { ...x, categoria: novaCategoria } : x)));
    try {
      await fetch("/api/modelos/categorias", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ modeloId: m.id, slug: m.slug, categoria: novaCategoria }),
      });
    } finally {
      setSalvandoId(null);
    }
  }

  async function adicionarCategoria(e: React.FormEvent) {
    e.preventDefault();
    const nome = novaCat.trim();
    if (!nome) return;
    if (!categorias.includes(nome)) setCategorias((old) => [...old, nome]);
    setNovaCat("");
    setCriandoCat(false);
    await fetch("/api/modelos/categorias", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ nome }),
    });
  }

  async function salvarRenomear(antigo: string) {
    const novo = nomeEditado.trim();
    setEditandoCat(null);
    if (!novo || novo === antigo) return;
    setCategorias((old) => [...new Set(old.map((c) => (c === antigo ? novo : c)))]);
    setModelos((old) => old.map((m) => (m.categoria === antigo ? { ...m, categoria: novo } : m)));
    if (categoriaAtiva === antigo) setCategoriaAtiva(novo);
    await fetch("/api/modelos/categorias", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ de: antigo, para: novo }),
    });
  }

  async function confirmarExclusaoPasta(nome: string) {
    setConfirmandoExcluir(null);
    if (nome === "Geral") return;
    setCategorias((old) => {
      const rest = old.filter((c) => c !== nome);
      return rest.includes("Geral") ? rest : [...rest, "Geral"];
    });
    setModelos((old) => old.map((m) => (m.categoria === nome ? { ...m, categoria: "Geral" } : m)));
    if (categoriaAtiva === nome) setCategoriaAtiva("PASTAS");
    await fetch(`/api/modelos/categorias?nome=${encodeURIComponent(nome)}`, { method: "DELETE" });
  }

  function renderCard(m: ModeloCardItem) {
    return (
      <li key={m.id} className="caixa caixa-viva relative flex flex-col overflow-hidden">
        <div className="relative h-[195px] overflow-hidden border-b border-linha bg-[#0b0f19]">
          <iframe
            src={`/ver-modelo/${m.id}`}
            title={`Miniatura de ${m.nome}`}
            sandbox=""
            loading="lazy"
            tabIndex={-1}
            className="pointer-events-none absolute left-0 top-0 h-[720px] w-[1440px] origin-top-left scale-[0.27] border-0 bg-white"
          />
          <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
            <Folder className="h-3 w-3 text-orange-400" /> {m.categoria}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-2 p-4">
          <div>
            <Link href={`/previas/modelos/${m.id}`} className="display block text-[16px] leading-snug hover:text-acao">
              {m.nome}
            </Link>
            <p className="mt-0.5 text-[12.5px] text-tinta-3">
              {m.previasCount} {m.previasCount === 1 ? "prévia gerada" : "prévias geradas"}
              {!m.ativo && " · desligado"}
            </p>
          </div>
          <div className="relative z-10 flex items-center justify-between gap-2 border-t border-linha pt-2.5">
            <select
              value={m.categoria}
              disabled={salvandoId === m.id}
              onChange={(e) => mudarCategoria(m, e.target.value)}
              aria-label={`Pasta de ${m.nome}`}
              className="campo !h-7 min-w-0 flex-1 !py-0 text-[12px]"
            >
              {todasCategorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <a href={`/ver-modelo/${m.id}`} target="_blank" rel="noreferrer" className="btn btn-linha btn-sm" title="Ver em tela cheia">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link href={`/previas/modelos/${m.id}`} className="btn btn-acao btn-sm">
              Editar
            </Link>
          </div>
        </div>
      </li>
    );
  }

  const mostrandoPastas = categoriaAtiva === "PASTAS" && !busca.trim();
  const visiveis = filtrados.slice(0, limite);

  return (
    <div className="flex flex-col gap-6">
      {/* Barra superior: busca, ordenação A–Z e criar pasta */}
      <div className="caixa flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-3" />
            <input
              type="search"
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value);
                setLimite(POR_PAGINA);
              }}
              placeholder={`Buscar entre ${modelos.length} modelos em ${todasCategorias.length} pastas (ex.: lojas, portfólio, clínicas, dark)...`}
              className="campo pl-9 text-[13.5px]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex overflow-hidden rounded-xl border border-linha">
              <button
                type="button"
                onClick={() => setOrdem("az")}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[12px] font-semibold ${
                  ordem === "az" ? "bg-acao text-white" : "text-tinta-2 hover:bg-fundo-2"
                }`}
                title="Ordenar de A a Z"
              >
                <ArrowDownAZ className="h-3.5 w-3.5" /> A–Z
              </button>
              <button
                type="button"
                onClick={() => setOrdem("za")}
                className={`inline-flex items-center gap-1 border-l border-linha px-2.5 py-1.5 text-[12px] font-semibold ${
                  ordem === "za" ? "bg-acao text-white" : "text-tinta-2 hover:bg-fundo-2"
                }`}
                title="Ordenar de Z a A"
              >
                <ArrowUpZA className="h-3.5 w-3.5" /> Z–A
              </button>
              <button
                type="button"
                onClick={() => setOrdem("qtd")}
                className={`border-l border-linha px-2.5 py-1.5 text-[12px] font-semibold ${
                  ordem === "qtd" ? "bg-acao text-white" : "text-tinta-2 hover:bg-fundo-2"
                }`}
                title="Ordenar por pastas com mais modelos"
              >
                Mais modelos
              </button>
            </div>
            {categoriaAtiva !== "PASTAS" && (
              <button type="button" onClick={() => abrirCategoria("PASTAS")} className="btn btn-linha btn-sm">
                <ArrowLeft className="h-3.5 w-3.5" /> Pastas ({todasCategorias.length})
              </button>
            )}
            <button type="button" onClick={() => setCriandoCat((v) => !v)} className="btn btn-acao btn-sm">
              <FolderPlus className="h-3.5 w-3.5" /> Nova pasta
            </button>
          </div>
        </div>

        {criandoCat && (
          <form onSubmit={adicionarCategoria} className="flex flex-wrap items-center gap-2 border-t border-linha pt-3">
            <input
              type="text"
              value={novaCat}
              onChange={(e) => setNovaCat(e.target.value)}
              placeholder="Nome da nova pasta (ex.: Odontologia, Pizzaria, Hotelaria...)"
              className="campo min-w-[240px] flex-1 text-[13.5px]"
              autoFocus
            />
            <button type="submit" className="btn btn-acao btn-sm">
              Criar pasta
            </button>
            <button type="button" onClick={() => setCriandoCat(false)} className="btn btn-linha btn-sm">
              Cancelar
            </button>
          </form>
        )}
      </div>

      {/* Visão inicial: 4 Modelos Originais + Pastas Gerenciáveis (Criar, Renomear, Excluir, A–Z) */}
      {mostrandoPastas ? (
        <>
          {destaques.length > 0 && (
            <section>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-[17px] font-bold">
                  <Sparkles className="h-4 w-4 text-acao" /> Modelos originais em destaque
                </h3>
                <span className="num text-[12.5px] text-tinta-3">{destaques.length} modelos</span>
              </div>
              <ul className="escalonado grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{destaques.map(renderCard)}</ul>
            </section>
          )}

          <section>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-[17px] font-bold">
                <FolderOpen className="h-4 w-4 text-acao" /> Pastas por Categoria ({pastasOrdenadas.length} pastas · {modelos.length} modelos)
              </h3>
              <span className="text-[12.5px] text-tinta-3">
                Clique na pasta para abrir os modelos · use os ícones para renomear ou excluir pastas
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {pastasOrdenadas.map((cat) => {
                const editando = editandoCat === cat.nome;
                const confirmando = confirmandoExcluir === cat.nome;
                return (
                  <div
                    key={cat.nome}
                    className="caixa caixa-viva flex items-center justify-between gap-2 p-3 transition hover:border-acao"
                  >
                    {editando ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          salvarRenomear(cat.nome);
                        }}
                        className="flex flex-1 items-center gap-1.5"
                      >
                        <input
                          type="text"
                          value={nomeEditado}
                          onChange={(e) => setNomeEditado(e.target.value)}
                          className="campo !h-8 min-w-0 flex-1 text-[13px]"
                          autoFocus
                        />
                        <button type="submit" className="btn btn-acao btn-sm !px-2" title="Salvar nome">
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button type="button" onClick={() => setEditandoCat(null)} className="btn btn-linha btn-sm !px-2" title="Cancelar">
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    ) : confirmando ? (
                      <div className="flex flex-1 items-center justify-between gap-2 text-[12px]">
                        <span className="truncate font-semibold text-erro">Excluir “{cat.nome}”?</span>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => confirmarExclusaoPasta(cat.nome)} className="btn btn-sm bg-erro text-white">
                            Sim
                          </button>
                          <button type="button" onClick={() => setConfirmandoExcluir(null)} className="btn btn-linha btn-sm">
                            Não
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => abrirCategoria(cat.nome)}
                          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                        >
                          <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-acao-suave text-acao">
                            <Folder className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-[14px] font-semibold">{cat.nome}</span>
                            <span className="num block text-[11.5px] text-tinta-3">
                              {cat.qtd} {cat.qtd === 1 ? "modelo" : "modelos"}
                            </span>
                          </span>
                        </button>
                        <div className="flex flex-none items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmandoExcluir(null);
                              setEditandoCat(cat.nome);
                              setNomeEditado(cat.nome);
                            }}
                            className="rounded-lg p-1.5 text-tinta-3 hover:bg-fundo-2 hover:text-tinta"
                            title="Renomear pasta"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          {cat.nome !== "Geral" && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditandoCat(null);
                                setConfirmandoExcluir(cat.nome);
                              }}
                              className="rounded-lg p-1.5 text-tinta-3 hover:bg-erro/15 hover:text-erro"
                              title="Excluir pasta (modelos vão para Geral)"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </>
      ) : (
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-linha pb-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setBusca("");
                  abrirCategoria("PASTAS");
                }}
                className="btn btn-linha btn-sm"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Voltar às pastas
              </button>
              <h3 className="flex items-center gap-2 text-[18px] font-bold">
                <FolderOpen className="h-5 w-5 text-acao" />
                {categoriaAtiva === "PASTAS" ? `Resultados para “${busca}”` : categoriaAtiva}
              </h3>
            </div>
            <span className="num text-[13px] text-tinta-3">
              Mostrando {visiveis.length} de {filtrados.length} {filtrados.length === 1 ? "modelo" : "modelos"}
            </span>
          </div>

          {visiveis.length ? (
            <>
              <ul className="escalonado grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visiveis.map(renderCard)}</ul>
              {visiveis.length < filtrados.length && (
                <div className="mt-6 flex justify-center">
                  <button type="button" onClick={() => setLimite((l) => l + POR_PAGINA)} className="btn btn-acao">
                    Carregar mais modelos ({filtrados.length - visiveis.length} restantes)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="caixa p-8 text-center text-[14px] text-tinta-3">
              Esta pasta ainda está vazia. Importe um modelo novo ou mova qualquer modelo para cá pelo seletor de pasta.
            </div>
          )}
        </section>
      )}
    </div>
  );
}
