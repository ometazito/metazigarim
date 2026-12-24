import { renderizarApresentacaoComercial } from "@/lib/apresentacao";
import { paginaSimples } from "@/lib/html-seguro";

export const dynamic = "force-dynamic";

/** Apresentação comercial completa em HTML/PDF personalizada para o cliente. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const modo = new URL(req.url).searchParams.get("modo") === "aplicacao" ? "aplicacao" : "comercial";
  const html = await renderizarApresentacaoComercial(id, modo);
  if (!html) {
    return new Response(paginaSimples("Apresentação não encontrada", "Este negócio não existe ou foi removido."), {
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
