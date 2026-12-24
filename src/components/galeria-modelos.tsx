"use client";

import { ArrowLeft, ExternalLink, Folder, FolderOpen, FolderPlus, Search, Sparkles } from "lucide-react";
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
  const [busca, setBusca] = useState("");
  const [limite, setLimite] = useState(POR_PAGINA);
  const [criandoCat, setCriandoCat] = useState(false);
  const [novaCat, setNovaCat] = useState("");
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

  const pastasComContagem = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return todasCategorias
      .map((cat) => ({ nome: cat, qtd: contagemPorCategoria.get(cat) ?? 0 }))
      .filter((c) => c.qtd > 0 || categorias.includes(c.nome))
      .filter((c) => !q || c.nome.toLowerCase().includes(q));
  }, [todasCategorias, contagemPorCategoria, categorias, busca]);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (categoriaAtiva === "PASTAS" && !q) return [];
    return modelos.filter((m) => {
      if (categoriaAtiva !== "PASTAS" && categoriaAtiva !== "TODAS" && m.categoria !== categoriaAtiva) return false;
      if (q && !`${m.nome} ${m.categoria}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [modelos, categoriaAtiva, busca]);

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
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ novaCategoria: nome }),
    });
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
      {/* Barra superior: busca, resumo e ações */}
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
              placeholder={`Buscar entre ${modelos.length} modelos em ${pastasComContagem.length} categorias (ex.: barbearia, médicos, sushi, hamburgueria)...`}
              className="campo pl-9 text-[13.5px]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categoriaAtiva !== "PASTAS" && (
              <button type="button" onClick={() => abrirCategoria("PASTAS")} className="btn btn-linha btn-sm">
                <ArrowLeft className="h-3.5 w-3.5" /> Todas as pastas ({todasCategorias.length})
              </button>
            )}
            <button type="button" onClick={() => setCriandoCat((v) => !v)} className="btn btn-linha btn-sm">
              <FolderPlus className="h-3.5 w-3.5" /> Nova categoria
            </button>
          </div>
        </div>

        {criandoCat && (
          <form onSubmit={adicionarCategoria} className="flex flex-wrap items-center gap-2 border-t border-linha pt-3">
            <input
              type="text"
              value={novaCat}
              onChange={(e) => setNovaCat(e.target.value)}
              placeholder="Nome da nova categoria (ex.: Odontologia Premium, Pizzaria...)"
              className="campo min-w-[240px] flex-1 text-[13.5px]"
              autoFocus
            />
            <button type="submit" className="btn btn-acao btn-sm">
              Criar pasta
            </button>
          </form>
        )}
      </div>

      {/* Visão inicial: 4 Modelos em Destaque + Grade Visual de Pastas por Área */}
      {mostrandoPastas ? (
        <>
          {destaques.length > 0 && (
            <section>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-[17px] font-bold">
                  <Sparkles className="h-4 w-4 text-acao" /> Modelos em destaque (Prontos da Metazito)
                </h3>
                <span className="num text-[12.5px] text-tinta-3">{destaques.length} modelos</span>
              </div>
              <ul className="escalonado grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{destaques.map(renderCard)}</ul>
            </section>
          )}

          <section>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-[17px] font-bold">
                <FolderOpen className="h-4 w-4 text-acao" /> Categorias de Sites por Área ({pastasComContagem.length} pastas · {modelos.length} modelos)
              </h3>
              <span className="text-[12.5px] text-tinta-3">Clique em qualquer pasta para visualizar os modelos da área</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {pastasComContagem.map((cat) => (
                <button
                  key={cat.nome}
                  type="button"
                  onClick={() => abrirCategoria(cat.nome)}
                  className="caixa caixa-viva flex items-center justify-between gap-3 p-3.5 text-left transition hover:border-acao"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-acao-suave text-acao">
                      <Folder className="h-4 w-4" />
                    </span>
                    <span className="truncate text-[14px] font-semibold">{cat.nome}</span>
                  </span>
                  <span className="num flex-none rounded-full border border-linha px-2.5 py-0.5 text-[12px] font-bold text-tinta-2">
                    {cat.qtd}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-linha pb-3">
            <div className="flex items-center gap-2.5">
              <button type="button" onClick={() => { setBusca(""); abrirCategoria("PASTAS"); }} className="btn btn-linha btn-sm">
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
              Nenhum modelo encontrado para esse filtro.
            </div>
          )}
        </section>
      )}
    </div>
  );
}
