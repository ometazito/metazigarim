import { Cabecalho } from "@/components/ui";
import { PainelInteligencia } from "@/components/painel-inteligencia";
import { carregarLeadsInteligencia } from "@/lib/inteligencia";

export const dynamic = "force-dynamic";
export const metadata = { title: "Inteligência" };

export default async function InteligenciaPage() {
  const { leads, cidades, totalBuscas } = await carregarLeadsInteligencia();
  return (
    <>
      <Cabecalho
        sobre="Operação"
        titulo="Inteligência"
        sub="Análise regional das suas buscas: score de atratividade, demanda por site, lacunas do mercado e ranking de bairros."
      />
      <PainelInteligencia leads={leads} cidades={cidades} totalBuscas={totalBuscas} />
    </>
  );
}
