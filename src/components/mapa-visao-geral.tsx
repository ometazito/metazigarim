"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";

import { adicionarLugar, marcarStatusNoMapa } from "@/acoes/operacao";
import { idLugar, MapaRastro, type LugarBusca, type StatusOverride } from "@/components/mapa-rastro";
import type { Pista } from "@/lib/oportunidades";

type Props = {
  pistas: Pista[];
  total: number;
  pesoSite: "forte" | "medio" | "neutro";
};

export function MapaVisaoGeral({ pistas, total, pesoSite }: Props) {
  const [selecionadoId, setSelecionadoId] = useState<string | null>(null);
  const [destacadoId, setDestacadoId] = useState<string | null>(null);
  const [adicionados, setAdicionados] = useState<Record<string, string>>({});
  const [overrides, setOverrides] = useState<Record<string, StatusOverride>>({});
  const [adicionandoId, setAdicionandoId] = useState<string | null>(null);
  const [marcandoId, setMarcandoId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const lugares = useMemo<LugarBusca[]>(
    () =>
      pistas
        .filter((p) => typeof p.latitude === "number" && typeof p.longitude === "number")
        .slice(0, 700)
        .map((p) => ({
          id: p.id,
          placeId: p.placeId,
          nome: p.nome,
          endereco: p.endereco,
          nota: p.nota,
          totalAvaliacoes: p.totalAvaliacoes,
          site: p.site,
          telefone: p.telefone,
          linkMaps: p.linkMaps,
          categoria: p.categoria,
          latitude: p.latitude,
          longitude: p.longitude,
          fontes: p.fontes,
          jaTem: Boolean(p.negocioId),
          negocioId: p.negocioId ?? undefined,
          etapa: p.etapa,
          contatadoEm: p.contatadoEm,
          etapaEm: p.etapaEm,
        })),
    [pistas],
  );

  function handleAdicionar(lugar: LugarBusca) {
    const id = idLugar(lugar);
    setAdicionandoId(id);
    startTransition(async () => {
      try {
        const res = await adicionarLugar(lugar, "");
        const novoId = typeof res?.dados?.id === "string" ? res.dados.id : null;
        if (novoId) {
          setAdicionados((old) => ({ ...old, [id]: novoId }));
        }
      } finally {
        setAdicionandoId(null);
      }
    });
  }

  function handleMarcarStatus(
    lugar: LugarBusca,
    etapa: "ENCONTRADO" | "CONTATADO" | "RESPONDEU" | "FECHADO" | "DESCARTADO",
  ) {
    const id = idLugar(lugar);
    setMarcandoId(id);
    startTransition(async () => {
      try {
        const res = await marcarStatusNoMapa(lugar, "", etapa);
        const novoId = typeof res?.dados?.id === "string" ? res.dados.id : undefined;
        if (res?.ok) {
          setOverrides((old) => ({
            ...old,
            [id]: {
              negocioId: novoId ?? old[id]?.negocioId,
              etapa,
              contatadoEm: etapa === "CONTATADO" ? new Date().toISOString() : old[id]?.contatadoEm ?? null,
              etapaEm: new Date().toISOString(),
            },
          }));
        }
      } finally {
        setMarcandoId(null);
      }
    });
  }

  return (
    <section className="mt-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[19px] font-semibold">Mapa regional das pesquisas</h2>
          <p className="text-[13px] text-tinta-3">
            {lugares.length > 0
              ? `${total.toLocaleString("pt-BR")} negócios mapeados nas regiões já pesquisadas. Clique nos pontos para abrir ou adicionar na esteira.`
              : "Faça sua primeira busca no Rastro para visualizar todas as regiões pesquisadas no mapa de calor."}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/oportunidades" className="btn btn-linha btn-sm">
            Mapa completo
          </Link>
          <Link href="/rastro" className="btn btn-acao btn-sm">
            Nova busca
          </Link>
        </div>
      </div>

      <MapaRastro
        lugares={lugares}
        selecionadoId={selecionadoId}
        destacadoId={destacadoId}
        adicionados={adicionados}
        statusOverrides={overrides}
        adicionandoId={adicionandoId}
        marcandoId={marcandoId}
        aoSelecionar={setSelecionadoId}
        aoDestacar={setDestacadoId}
        aoAdicionar={handleAdicionar}
        aoMarcarStatus={handleMarcarStatus}
        alturaClass="h-[440px] lg:h-[500px]"
        pesoSite={pesoSite}
      />
    </section>
  );
}
