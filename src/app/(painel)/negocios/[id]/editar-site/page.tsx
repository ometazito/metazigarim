import Link from "next/link";
import { notFound } from "next/navigation";

import { EditorSite } from "@/components/editor-site";
import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";
import { lerGaleria } from "@/lib/estudio";
import { aplicarTrocas, preencher, valoresDoNegocio, type Troca } from "@/lib/modelos";
import { extrairSlotsImagem, extrairSlotsTexto, lerPersonalizacao } from "@/lib/personalizacao";
import { garantirModelosProntos } from "@/lib/semente";

export const dynamic = "force-dynamic";
export const metadata = { title: "Alterar site" };

export default async function EditarSitePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ previa?: string }>;
}) {
  await garantirModelosProntos();
  const { id } = await params;
  const { previa: previaParam } = await searchParams;

  const negocio = await db.negocio.findUnique({
    where: { id },
    include: {
      previas: {
        where: { status: { not: "DESCARTADA" } },
        orderBy: { criadoEm: "desc" },
        include: { modelo: true },
      },
    },
  });
  if (!negocio) notFound();

  const [modelos, galeria, baseUrl] = await Promise.all([
    db.modelo.findMany({ where: { ativo: true }, orderBy: { atualizadoEm: "desc" }, select: { id: true, nome: true } }),
    lerGaleria(negocio.id),
    enderecoPublico(),
  ]);

  const previaSelecionada =
    (previaParam ? negocio.previas.find((p) => p.id === previaParam) : null) ?? negocio.previas[0] ?? null;

  let previaInicial = null;
  if (previaSelecionada) {
    let extra: Record<string, unknown> = {};
    try {
      extra = JSON.parse(previaSelecionada.valores);
    } catch {
      /* ok */
    }
    const personalizacao = lerPersonalizacao(extra);
    let trocas: Troca[] = [];
    try {
      trocas = JSON.parse(previaSelecionada.modelo.trocas);
    } catch {
      /* ok */
    }
    const baseNegocio = valoresDoNegocio(negocio);
    const extrasTexto = Object.fromEntries(
      Object.entries(extra).filter(([k, v]) => k !== "__site" && typeof v === "string" && v !== "") as [string, string][],
    );
    const varsPersonalizadas = Object.fromEntries(
      Object.entries(personalizacao.variaveis ?? {}).filter(([, v]) => typeof v === "string" && v !== ""),
    );
    const valoresBase = { ...baseNegocio, ...extrasTexto };
    const htmlTemplateComTrocas = aplicarTrocas(previaSelecionada.modelo.html, trocas);
    const htmlBasePreenchido = preencher(htmlTemplateComTrocas, { ...valoresBase, ...varsPersonalizadas });

    previaInicial = {
      id: previaSelecionada.id,
      slug: previaSelecionada.slug,
      status: previaSelecionada.status,
      linkPublico: previaSelecionada.linkPublico,
      modeloId: previaSelecionada.modelo.id,
      modeloNome: previaSelecionada.modelo.nome,
      valoresBase,
      personalizacao,
      htmlTemplateComTrocas,
      slotsImagem: extrairSlotsImagem(htmlBasePreenchido),
      slotsTexto: extrairSlotsTexto(htmlBasePreenchido),
    };
  }

  const listaPrevias = negocio.previas.map((p) => ({
    id: p.id,
    slug: p.slug,
    modeloNome: p.modelo.nome,
    status: p.status,
  }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href={`/negocios/${negocio.id}`} className="inline-flex items-center gap-1 text-[13px] font-medium text-tinta-3 hover:text-tinta">
          ← Voltar para {negocio.nome}
        </Link>
      </div>
      <EditorSite
        negocio={{
          id: negocio.id,
          nome: negocio.nome,
          cidade: negocio.cidade,
          categoria: negocio.categoria,
          instagram: negocio.instagram,
          linkMaps: negocio.linkMaps,
        }}
        baseUrl={baseUrl}
        modelos={modelos}
        previas={listaPrevias}
        previaInicial={previaInicial}
        galeriaInicial={galeria}
      />
    </div>
  );
}
