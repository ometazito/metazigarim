import Link from "next/link";

import { Copiar } from "@/components/cliente";
import { GaleriaModelos } from "@/components/galeria-modelos";
import { Icone } from "@/components/icones";
import { Cabecalho, Caixa, quando, Vazio } from "@/components/ui";
import { enderecoPublico } from "@/lib/config";
import { db } from "@/lib/db";
import { garantirCatalogoDrive, lerCategoriasModelos, resolverCategoriaModelo } from "@/lib/modelos-categorias";
import { garantirModelosProntos } from "@/lib/semente";

export const metadata = { title: "Prévias e modelos" };

export default async function Previas() {
  await garantirModelosProntos();
  await garantirCatalogoDrive();
  const [modelos, previas, base, mapaCategorias] = await Promise.all([
    db.modelo.findMany({
      orderBy: { atualizadoEm: "desc" },
      select: { id: true, nome: true, slug: true, ativo: true, _count: { select: { previas: true } } },
    }),
    db.previa.findMany({ orderBy: { criadoEm: "desc" }, take: 40, include: { negocio: { select: { id: true, nome: true } }, modelo: { select: { nome: true } } } }),
    enderecoPublico(),
    lerCategoriasModelos(),
  ]);
  const modelosCards = modelos.map((m) => ({
    id: m.id,
    nome: m.nome,
    slug: m.slug,
    ativo: m.ativo,
    previasCount: m._count.previas,
    categoria: resolverCategoriaModelo(mapaCategorias, m),
    destaque: !m.slug.startsWith("cat-") && !m.slug.startsWith("mzt-"),
  }));
  return (
    <>
      <Cabecalho sobre="Material" titulo="Prévias e modelos" sub="Qualquer página HTML vira modelo. Cada prévia é o modelo preenchido com os dados de um negócio, num link próprio." acoes={<Link href="/previas/modelos/novo" className="btn btn-acao"><Icone nome="upload" /> Importar modelo</Link>} />

      <h2 className="mb-4 text-[19px]">Modelos por categoria</h2>
      {modelosCards.length ? (
        <GaleriaModelos modelosIniciais={modelosCards} categoriasIniciais={mapaCategorias.categorias} />
      ) : (
        <Vazio titulo="Nenhum modelo" texto="Importe o .html de uma página que você já fez. O sistema acha nome, telefone e endereço e transforma em variáveis." acao={<Link href="/previas/modelos/novo" className="btn btn-acao btn-sm">Importar modelo</Link>} />
      )}

      <h2 className="mb-4 mt-12 text-[19px]">Prévias geradas</h2>
      <Caixa corpo="overflow-x-auto">
        {previas.length ? (
          <table className="tabela min-w-[720px]">
            <thead>
              <tr>
                <th>Negócio</th>
                <th>Modelo</th>
                <th>Status</th>
                <th>Visitas</th>
                <th>Criada</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {previas.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link href={`/negocios/${p.negocio.id}`} className="font-medium hover:underline">
                      {p.negocio.nome}
                    </Link>
                  </td>
                  <td className="text-tinta-2">{p.modelo.nome}</td>
                  <td>
                    <span className={`selo ${p.status === "APROVADA" ? "selo-ok" : p.status === "ENVIADA" ? "selo-info" : p.status === "DESCARTADA" || p.expiraEm < new Date() ? "selo-erro" : ""}`}>{p.expiraEm < new Date() ? "vencida" : p.status.toLowerCase()}</span>
                  </td>
                  <td className="num">{p.visitas}</td>
                  <td className="text-tinta-3">{quando(p.criadoEm)}</td>
                  <td className="text-right">
                    <span className="inline-flex gap-2">
                      <a href={`/p/${p.slug}`} target="_blank" rel="noreferrer" className="btn btn-linha btn-sm">
                        Abrir
                      </a>
                      <Copiar texto={p.linkPublico || `${base}/p/${p.slug}`} rotulo={p.linkPublico ? "Link (Cloudflare)" : "Link"} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-4 text-[14px] text-tinta-3 sm:p-5">Gere a primeira prévia dentro de um negócio da esteira.</p>
        )}
      </Caixa>
    </>
  );
}
