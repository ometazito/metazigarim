import { PainelCategorias } from "@/components/painel-categorias";
import { Cabecalho } from "@/components/ui";
import { lerCategorias } from "@/lib/categorias";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Categorias" };

export default async function CategoriasPage() {
  const [categorias, negocios] = await Promise.all([
    lerCategorias(),
    db.negocio.findMany({
      orderBy: { criadoEm: "desc" },
      take: 1000,
      include: { _count: { select: { previas: true } } },
    }),
  ]);

  const lista = negocios.map((n) => ({
    id: n.id,
    nome: n.nome,
    categoria: n.categoria,
    cidade: n.cidade,
    etapa: n.etapa,
    contatadoEm: n.contatadoEm?.toISOString() ?? null,
    whatsapp: n.whatsapp,
    nota: n.nota,
    avaliacoes: n.avaliacoes,
    temPrevia: n._count.previas > 0,
  }));

  return (
    <>
      <Cabecalho
        sobre="Operação"
        titulo="Categorias"
        sub="Separe sua prospecção por nichos personalizados, acompanhe metas diárias de propostas e filtre quem já entrou em contato."
      />
      <PainelCategorias categoriasIniciais={categorias} negocios={lista} />
    </>
  );
}
