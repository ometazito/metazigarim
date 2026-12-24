import { configGeral, enderecoPublico } from "@/lib/config";
import { renderizarDiagnosticoHtml } from "@/lib/diagnostico";
import { paginaSimples } from "@/lib/html-seguro";
import { carregarContextoDiagnostico } from "@/lib/inteligencia";

export const dynamic = "force-dynamic";

/** Página pública/compartilhável de Diagnóstico completo (pronta para enviar ao cliente ou imprimir em PDF). */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [ctx, geral, origem] = await Promise.all([
    carregarContextoDiagnostico(id),
    configGeral(),
    enderecoPublico(),
  ]);
  if (!ctx) {
    return new Response(paginaSimples("Diagnóstico não encontrado", "Este negócio não existe ou foi removido."), {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  const html = renderizarDiagnosticoHtml({
    ...ctx,
    nomeAgencia: geral.nomeSistema || "Garimpo",
    origemPublica: origem,
  });
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}
