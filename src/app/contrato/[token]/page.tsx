import { notFound } from "next/navigation";

import { AssinaturaContrato } from "@/components/assinatura-contrato";
import { buscarContratoPorToken } from "@/lib/melhorias";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const c = await buscarContratoPorToken(token);
  return {
    title: c ? `Contrato · ${c.nomeCliente} · ${c.nomeEmpresaContratada}` : "Contrato não encontrado",
    robots: { index: false, follow: false },
  };
}

export default async function PaginaContratoPublico({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const contrato = await buscarContratoPorToken(token);
  if (!contrato) notFound();
  return <AssinaturaContrato contratoInicial={contrato} />;
}
