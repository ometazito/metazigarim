import { MapaVisaoGeral } from "@/components/mapa-visao-geral";
import { PainelVisaoGeral } from "@/components/visao-geral";
import { configOferta } from "@/lib/config";
import { pesoDoSite } from "@/lib/oferta";
import { carregarOportunidades } from "@/lib/oportunidades";
import { exigirUsuario } from "@/lib/sessao";

export const metadata = { title: "Visão geral" };
export const dynamic = "force-dynamic";

export default async function VisaoGeral({ searchParams }: { searchParams: Promise<{ aba?: string; n?: string }> }) {
  const [sp, eu, oportunidades, oferta] = await Promise.all([
    searchParams,
    exigirUsuario(),
    carregarOportunidades(),
    configOferta(),
  ]);
  return (
    <>
      <PainelVisaoGeral nome={eu.nome} aba={sp.aba} n={sp.n} />
      <MapaVisaoGeral pistas={oportunidades.pistas} total={oportunidades.total} pesoSite={pesoDoSite(oferta.tipo)} />
    </>
  );
}
