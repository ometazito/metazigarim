import { paginaSimples } from "@/lib/html-seguro";
import { renderizarRelatorioMensal } from "@/lib/relatorio";

export const dynamic = "force-dynamic";

/** Relatório mensal de acessos, cliques e contatos do site para enviar ao cliente (web + PDF). */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mes = new URL(req.url).searchParams.get("mes");
  const html = await renderizarRelatorioMensal(id, mes);
  if (!html) {
    return new Response(paginaSimples("Relatório não encontrado", "Este negócio não existe ou foi removido."), {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}
