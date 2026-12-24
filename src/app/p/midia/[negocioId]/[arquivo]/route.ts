import { lerArquivoFotoGaleria } from "@/lib/estudio";

export const dynamic = "force-dynamic";

/** Fotos da galeria do negócio (usadas nas prévias públicas em /p/{slug}). */
export async function GET(_: Request, { params }: { params: Promise<{ negocioId: string; arquivo: string }> }) {
  const { negocioId, arquivo } = await params;
  const img = await lerArquivoFotoGaleria(negocioId, arquivo);
  if (!img) {
    return new Response("Imagem não encontrada.", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new Response(new Uint8Array(img.dados), {
    status: 200,
    headers: {
      "content-type": img.mime,
      "content-length": String(img.dados.length),
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
    },
  });
}
