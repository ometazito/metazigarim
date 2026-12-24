import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { lerCategoriasModelos, salvarCategoriasModelos } from "@/lib/modelos-categorias";
import { exigirUsuario } from "@/lib/sessao";

export const dynamic = "force-dynamic";

function slugify(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/** Importa modelos HTML em lote já organizados por categoria (ex.: migração de pastas do Google Drive). */
export async function POST(req: Request) {
  await exigirUsuario();
  try {
    const body = (await req.json()) as {
      itens?: { nome: string; categoria: string; html: string; slug?: string; exemplo?: Record<string, string> }[];
    };
    if (!Array.isArray(body.itens) || !body.itens.length) {
      return NextResponse.json({ erro: "Envie ao menos um modelo em itens[]" }, { status: 400 });
    }

    const mapa = await lerCategoriasModelos();
    mapa.porSlug = mapa.porSlug ?? {};
    const criados: { id: string; nome: string; slug: string; categoria: string; atualizado: boolean }[] = [];

    for (const item of body.itens) {
      const nome = String(item.nome ?? "").trim();
      const html = String(item.html ?? "").trim();
      const categoria = String(item.categoria ?? "Geral").trim() || "Geral";
      if (!nome || !html) continue;

      const slugBase = slugify(item.slug || `${categoria}-${nome}`) || `modelo-${Date.now().toString(36)}`;
      const existente = await db.modelo.findUnique({ where: { slug: slugBase } });
      const exemploStr = item.exemplo ? JSON.stringify(item.exemplo) : undefined;

      const registro = existente
        ? await db.modelo.update({
            where: { id: existente.id },
            data: { nome, html, ativo: true, ...(exemploStr ? { exemplo: exemploStr } : {}) },
          })
        : await db.modelo.create({
            data: { nome, slug: slugBase, html, ativo: true, ...(exemploStr ? { exemplo: exemploStr } : {}) },
          });

      if (!mapa.categorias.includes(categoria)) mapa.categorias.push(categoria);
      mapa.porModelo[registro.id] = categoria;
      mapa.porSlug[registro.slug] = categoria;
      criados.push({ id: registro.id, nome: registro.nome, slug: registro.slug, categoria, atualizado: !!existente });
    }

    await salvarCategoriasModelos(mapa);
    return NextResponse.json({ ok: true, total: criados.length, itens: criados });
  } catch (e) {
    return NextResponse.json({ erro: e instanceof Error ? e.message : "Erro ao importar lote" }, { status: 500 });
  }
}
