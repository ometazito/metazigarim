import { PainelApresentacao } from "@/components/painel-apresentacao";
import { Cabecalho } from "@/components/ui";
import { lerConfigApresentacao } from "@/lib/apresentacao";
import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Apresentação" };

export default async function ApresentacaoPage() {
  const [config, baseUrl, negocios] = await Promise.all([
    lerConfigApresentacao(),
    enderecoPublico(),
    db.negocio.findMany({
      orderBy: { criadoEm: "desc" },
      take: 200,
      select: { id: true, nome: true, cidade: true, categoria: true, etapa: true },
    }),
  ]);

  return (
    <>
      <Cabecalho
        sobre="Material"
        titulo="Apresentação"
        sub="Monte e personalize sua proposta comercial em PDF com diagnóstico do cliente, prévia do site e planos Básico, Intermediário, Avançado e Vitalício."
      />
      <PainelApresentacao configInicial={config} baseUrl={baseUrl} negocios={negocios} />
    </>
  );
}
