import { PainelMelhorias } from "@/components/painel-melhorias";
import { Cabecalho } from "@/components/ui";
import { lerConfigApresentacao } from "@/lib/apresentacao";
import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";
import { listarContratos, listarPropostasPersonalizadas } from "@/lib/melhorias";

export const metadata = { title: "Melhorias e contratos" };
export const dynamic = "force-dynamic";

export default async function PaginaMelhorias({ searchParams }: { searchParams: Promise<{ n?: string }> }) {
  const sp = await searchParams;
  const [negocios, cfg, contratos, propostas, baseUrl] = await Promise.all([
    db.negocio.findMany({
      where: { etapa: { not: "DESCARTADO" } },
      orderBy: { atualizadoEm: "desc" },
      take: 150,
      select: {
        id: true,
        nome: true,
        categoria: true,
        cidade: true,
        nota: true,
        avaliacoes: true,
        whatsapp: true,
        telefone: true,
        endereco: true,
        etapa: true,
      },
    }),
    lerConfigApresentacao(),
    listarContratos(),
    listarPropostasPersonalizadas(),
    enderecoPublico(),
  ]);

  const inicialId = sp.n && negocios.some((x) => x.id === sp.n) ? sp.n : negocios[0]?.id ?? "";

  return (
    <>
      <Cabecalho
        titulo="Melhorias & Contratos"
        sub="Ajuste valores à realidade financeira de cada estabelecimento, veja o diagnóstico preditivo de ROI e gere contratos com assinatura digital nativa."
      />
      <PainelMelhorias
        negocios={negocios.map((n) => ({ ...n, avaliacoes: n.avaliacoes ?? 0 }))}
        negocioInicialId={inicialId}
        configApresentacao={cfg}
        contratosIniciais={contratos}
        propostasCountInicial={propostas.length}
        baseUrl={baseUrl}
      />
    </>
  );
}
