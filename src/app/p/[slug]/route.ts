import { paginaSimples, respostaHtmlIsolada, sanitizarHtmlCliente } from "@/lib/html-seguro";
import { renderizarPrevia } from "@/lib/previas";
import { comRastreio, scriptRastreio } from "@/lib/rastreamento";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

/** Prévia pública blindada. Visita de quem está logado no painel não conta. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Quem está logado no painel não conta visita nem entra no rastreamento.
  const visitante = !(await usuarioAtual());
  const htmlBruto = await renderizarPrevia(slug, visitante);
  if (htmlBruto === null) return respostaHtmlIsolada(paginaSimples("Página não encontrada", "Este link não existe ou foi retirado."), 404);
  if (htmlBruto === "expirada") return respostaHtmlIsolada(paginaSimples("Prévia expirada", "Esta prévia ficou no ar pelo tempo combinado. Peça um link novo."), 410);
  const htmlLimpo = sanitizarHtmlCliente(htmlBruto);
  return respostaHtmlIsolada(visitante ? comRastreio(htmlLimpo, scriptRastreio(`/p/${encodeURIComponent(slug)}/evento`, "painel")) : htmlLimpo);
}
