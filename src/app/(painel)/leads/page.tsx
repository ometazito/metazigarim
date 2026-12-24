import { Cabecalho } from "@/components/ui";
import { PainelLeads } from "@/components/painel-leads";
import { carregarLeadsInteligencia } from "@/lib/inteligencia";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leads" };

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; lacuna?: string }>;
}) {
  const [{ leads, cidades }, filtros] = await Promise.all([carregarLeadsInteligencia(), searchParams]);
  return (
    <>
      <Cabecalho
        sobre="Operação"
        titulo="Leads"
        sub="Organize todos os contatos capturados por score de atratividade, temperatura, lacunas, WhatsApp e diagnóstico pronto."
      />
      <PainelLeads leads={leads} cidades={cidades} filtroInicial={filtros} />
    </>
  );
}
