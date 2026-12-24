"use client";

import { Download, ExternalLink, FileCheck2, Flame, MapPin, MessageCircle, Paintbrush, Search, Star } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { LeadIntel } from "@/lib/inteligencia";

type Props = {
  leads: LeadIntel[];
  cidades: string[];
  filtroInicial?: { q?: string; lacuna?: string };
};

type FiltroRapido = "todos" | "quente" | "morno" | "frio" | "sem_site" | "com_wa" | "esteira" | "virgem";
type Ordem = "score" | "avaliacoes" | "nota" | "nome";

export function PainelLeads({ leads, cidades, filtroInicial }: Props) {
  const [busca, setBusca] = useState(filtroInicial?.q ?? "");
  const [cidade, setCidade] = useState("");
  const [lacuna, setLacuna] = useState(filtroInicial?.lacuna ?? "");
  const [filtro, setFiltro] = useState<FiltroRapido>("todos");
  const [ordem, setOrdem] = useState<Ordem>("score");

  const todasLacunas = useMemo(() => {
    const s = new Set<string>();
    for (const l of leads) for (const x of l.lacunas) s.add(x);
    return [...s].sort();
  }, [leads]);

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    const res = leads.filter((l) => {
      if (cidade && l.cidade !== cidade) return false;
      if (lacuna && !l.lacunas.includes(lacuna)) return false;
      if (filtro === "quente" && l.temperatura !== "quente") return false;
      if (filtro === "morno" && l.temperatura !== "morno") return false;
      if (filtro === "frio" && l.temperatura !== "frio") return false;
      if (filtro === "sem_site" && l.tipoSite === "próprio") return false;
      if (filtro === "com_wa" && !l.whatsapp) return false;
      if (filtro === "esteira" && !l.negocioId) return false;
      if (filtro === "virgem" && l.negocioId) return false;
      if (q) {
        const alvo = `${l.nome} ${l.categoria ?? ""} ${l.cidade ?? ""} ${l.bairro ?? ""} ${l.telefone ?? ""} ${l.endereco ?? ""}`.toLowerCase();
        if (!alvo.includes(q)) return false;
      }
      return true;
    });

    res.sort((a, b) => {
      if (ordem === "avaliacoes") return b.avaliacoes - a.avaliacoes || b.score - a.score;
      if (ordem === "nota") return (b.nota ?? 0) - (a.nota ?? 0) || b.avaliacoes - a.avaliacoes;
      if (ordem === "nome") return a.nome.localeCompare(b.nome);
      return b.score - a.score || b.avaliacoes - a.avaliacoes;
    });
    return res;
  }, [leads, busca, cidade, lacuna, filtro, ordem]);

  const cont = useMemo(
    () => ({
      todos: leads.length,
      quente: leads.filter((l) => l.temperatura === "quente").length,
      sem_site: leads.filter((l) => l.tipoSite !== "próprio").length,
      com_wa: leads.filter((l) => Boolean(l.whatsapp)).length,
      esteira: leads.filter((l) => Boolean(l.negocioId)).length,
    }),
    [leads],
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Barra de filtros */}
      <div className="caixa flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-3" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar nome, bairro, cidade, categoria ou telefone..."
              className="campo h-9 pl-9 text-[13px]"
            />
          </div>

          <select value={cidade} onChange={(e) => setCidade(e.target.value)} className="campo h-9 text-[13px]">
            <option value="">Todas as cidades</option>
            {cidades.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select value={lacuna} onChange={(e) => setLacuna(e.target.value)} className="campo h-9 text-[13px]">
            <option value="">Todas as lacunas</option>
            {todasLacunas.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>

          <select value={ordem} onChange={(e) => setOrdem(e.target.value as Ordem)} className="campo h-9 text-[13px]">
            <option value="score">Ordenar: Maior score</option>
            <option value="avaliacoes">Ordenar: Mais avaliações</option>
            <option value="nota">Ordenar: Melhor nota</option>
            <option value="nome">Ordenar: A–Z</option>
          </select>

          <a href="/api/inteligencia/export" className="btn btn-linha btn-sm">
            <Download className="h-3.5 w-3.5" /> CSV
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ["todos", `Todos (${cont.todos})`],
              ["quente", `Quentes (${cont.quente})`],
              ["morno", "Mornos"],
              ["frio", "Frios"],
              ["sem_site", `Sem site (${cont.sem_site})`],
              ["com_wa", `Com WhatsApp (${cont.com_wa})`],
              ["esteira", `Na esteira (${cont.esteira})`],
              ["virgem", "Fora da esteira"],
            ] as [FiltroRapido, string][]
          ).map(([id, rot]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFiltro(id)}
              className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${
                filtro === id ? "border-acao bg-acao text-acao-texto" : "border-linha bg-rebaixo/40 text-tinta-2 hover:text-tinta"
              }`}
            >
              {rot}
            </button>
          ))}
        </div>
      </div>

      {/* Grade de leads */}
      {filtrados.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtrados.slice(0, 120).map((l) => {
            const corTemp =
              l.temperatura === "quente" ? "selo-erro" : l.temperatura === "morno" ? "selo-alerta" : "";
            const textoWa = encodeURIComponent(
              `Olá! Vi o perfil da ${l.nome} no Google${l.nota ? ` (nota ${l.nota.toFixed(1).replace(".", ",")})` : ""} e preparei um diagnóstico rápido de presença digital para vocês. Posso te enviar por aqui?`,
            );
            return (
              <article key={l.id} className="caixa flex flex-col justify-between gap-4 p-4">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`selo ${corTemp}`}>
                          {l.temperatura === "quente" && <Flame className="mr-0.5 inline h-3 w-3" />}
                          {l.temperatura} · {l.score}
                        </span>
                        {l.etapa ? (
                          <span className="selo selo-info">{l.etapa.toLowerCase().replace("_", " ")}</span>
                        ) : (
                          <span className="selo">achado</span>
                        )}
                      </div>
                      <h3 className="mt-2 truncate text-[16px] font-semibold" title={l.nome}>
                        {l.negocioId ? (
                          <Link href={`/negocios/${l.negocioId}`} className="hover:underline">
                            {l.nome}
                          </Link>
                        ) : (
                          l.nome
                        )}
                      </h3>
                      <p className="mt-0.5 truncate text-[12px] text-tinta-3">
                        {l.categoria || "Negócio local"}
                        {l.bairro || l.cidade ? ` · ${l.bairro || l.cidade}` : ""}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl border border-linha bg-rebaixo/60">
                      <span className="num text-[17px] font-bold leading-none">{l.score}</span>
                      <span className="text-[9px] uppercase text-tinta-3">score</span>
                    </div>
                  </div>

                  {/* Métricas rápidas */}
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-tinta-2">
                    {l.nota !== null && (
                      <span className="num inline-flex items-center gap-1 font-medium">
                        <Star className="h-3.5 w-3.5 fill-current text-alerta" />
                        {l.nota.toFixed(1).replace(".", ",")} ({l.avaliacoes})
                      </span>
                    )}
                    <span className="text-tinta-3">
                      Fluxo: <strong className="text-tinta-2">{l.avaliacoes >= 100 ? "alto" : l.avaliacoes >= 30 ? "médio" : "baixo"}</strong>
                    </span>
                    <span className="text-tinta-3">
                      Site: <strong className="text-tinta-2">{l.tipoSite}</strong>
                    </span>
                  </div>

                  {/* Lacunas */}
                  {l.lacunas.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {l.lacunas.slice(0, 4).map((tag) => (
                        <span key={tag} className="rounded-lg border border-linha bg-rebaixo/50 px-2 py-0.5 text-[11px] text-tinta-2">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Ações rápidas */}
                <div className="flex flex-wrap gap-1.5 border-t border-linha pt-3">
                  {l.negocioId && (
                    <Link href={`/negocios/${l.negocioId}`} className="btn btn-acao btn-sm">
                      Abrir
                    </Link>
                  )}
                  {l.negocioId && (
                    <Link href={`/negocios/${l.negocioId}/editar-site`} className="btn btn-linha btn-sm">
                      <Paintbrush className="h-3.5 w-3.5" /> Site
                    </Link>
                  )}
                  <a href={`/diagnostico/${l.id}`} target="_blank" rel="noreferrer" className="btn btn-linha btn-sm">
                    <FileCheck2 className="h-3.5 w-3.5" /> Diagnóstico
                  </a>
                  {l.whatsapp && (
                    <a
                      href={`https://wa.me/${l.whatsapp}?text=${textoWa}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-linha btn-sm"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  )}
                  {l.linkMaps && (
                    <a href={l.linkMaps} target="_blank" rel="noreferrer" className="btn btn-fantasma btn-sm" title="Abrir no Google Maps">
                      <MapPin className="h-3.5 w-3.5" />
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="caixa p-8 text-center text-[14px] text-tinta-3">
          Nenhum lead encontrado com esses filtros.
        </div>
      )}
    </div>
  );
}
