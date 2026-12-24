import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { gunzipSync } from "node:zlib";

import { db } from "@/lib/db";

export type MapaCategoriasModelos = {
  categorias: string[];
  porModelo: Record<string, string>; // modeloId -> nome da categoria
  porSlug?: Record<string, string>; // slug -> nome da categoria (fallback estavel)
};

const ARQUIVO = path.join(process.cwd(), "dados", "modelos-categorias.json");

export const CATEGORIAS_PADRAO_MODELOS = [
  "Saúde & Clínicas",
  "Odontologia",
  "Estética & Beleza",
  "Gastronomia & Food",
  "Serviços & Escritórios",
  "Comércio & Negócio Local",
  "Geral",
];

export function detectarCategoriaModelo(nome: string, slug = ""): string {
  const t = `${nome} ${slug}`.toLowerCase();
  if (/odonto|dentist|sorriso|ortodon/.test(t)) return "Odontologia";
  if (/cl[ií]nic|m[eé]dic|sa[uú]de|fisio|psic|hospital|laborat|vet|pet/.test(t)) return "Saúde & Clínicas";
  if (/est[eé]tic|beleza|sal[aã]o|barbear|spa|harmoniz|unha|cabelo|sobrancelh/.test(t)) return "Estética & Beleza";
  if (/restaur|hamburg|pizza|caf[eé]|padar|docer|food|a[cç]a[ií]|sushi|bar\b|gastron|bistr/.test(t)) return "Gastronomia & Food";
  if (/advog|direito|contabil|arquitet|engenh|consult|escrit[oó]rio|imobili|editorial|corporat|ag[eê]ncia/.test(t)) return "Serviços & Escritórios";
  if (/oficin|auto|mec[aâ]nic|academia|pilates|hotel|pousad|loja|mercado|bento|local|neg[oó]cio/.test(t)) return "Comércio & Negócio Local";
  return "Geral";
}

export async function lerCategoriasModelos(): Promise<MapaCategoriasModelos> {
  try {
    const raw = await readFile(ARQUIVO, "utf8");
    const parsed = JSON.parse(raw) as Partial<MapaCategoriasModelos>;
    const categorias = Array.isArray(parsed.categorias) && parsed.categorias.length ? parsed.categorias : [...CATEGORIAS_PADRAO_MODELOS];
    return {
      categorias,
      porModelo: parsed.porModelo ?? {},
      porSlug: parsed.porSlug ?? {},
    };
  } catch {
    return {
      categorias: [...CATEGORIAS_PADRAO_MODELOS],
      porModelo: {},
      porSlug: {},
    };
  }
}

export async function salvarCategoriasModelos(mapa: MapaCategoriasModelos): Promise<MapaCategoriasModelos> {
  await mkdir(path.dirname(ARQUIVO), { recursive: true });
  const unicas = [...new Set(mapa.categorias.map((c) => c.trim()).filter(Boolean))];
  const limpo: MapaCategoriasModelos = {
    categorias: unicas.length ? unicas : [...CATEGORIAS_PADRAO_MODELOS],
    porModelo: mapa.porModelo ?? {},
    porSlug: mapa.porSlug ?? {},
  };
  await writeFile(ARQUIVO, JSON.stringify(limpo, null, 2), "utf8");
  return limpo;
}

export async function definirCategoriaModelo(modeloId: string, categoria: string, slug?: string): Promise<MapaCategoriasModelos> {
  const mapa = await lerCategoriasModelos();
  const cat = categoria.trim() || "Geral";
  if (!mapa.categorias.includes(cat)) mapa.categorias.push(cat);
  mapa.porModelo[modeloId] = cat;
  if (slug) {
    mapa.porSlug = mapa.porSlug ?? {};
    mapa.porSlug[slug] = cat;
  }
  return salvarCategoriasModelos(mapa);
}

export function resolverCategoriaModelo(
  mapa: MapaCategoriasModelos,
  modelo: { id: string; nome: string; slug: string },
): string {
  return mapa.porModelo[modelo.id] || mapa.porSlug?.[modelo.slug] || detectarCategoriaModelo(modelo.nome, modelo.slug);
}

const ARQUIVO_CATALOGO = path.join(process.cwd(), "catalogo-modelos.json.gz");
const MARCA_CATALOGO = "catalogoDriveV1";
let promessaCatalogo: Promise<void> | null = null;

/** Importa automaticamente o catálogo migrado (641 modelos em 58 categorias) uma única vez por banco. */
export async function garantirCatalogoDrive(): Promise<void> {
  if (promessaCatalogo) return promessaCatalogo;
  promessaCatalogo = (async () => {
    try {
      const ja = await db.config.findUnique({ where: { chave: MARCA_CATALOGO } });
      if (ja?.valor) return;

      let gz: Buffer;
      try {
        gz = await readFile(ARQUIVO_CATALOGO);
      } catch {
        return;
      }

      const parsed = JSON.parse(gunzipSync(gz).toString("utf8")) as {
        itens?: { slug: string; nome: string; categoria: string; html: string }[];
      };
      const itens = Array.isArray(parsed.itens) ? parsed.itens : [];
      if (!itens.length) return;

      const existentes = new Set(
        (await db.modelo.findMany({ select: { slug: true } })).map((m) => m.slug),
      );

      const mapa = await lerCategoriasModelos();
      mapa.porSlug = mapa.porSlug ?? {};
      const novos: { slug: string; nome: string; html: string; ativo: boolean }[] = [];

      for (const it of itens) {
        if (!mapa.categorias.includes(it.categoria)) mapa.categorias.push(it.categoria);
        mapa.porSlug[it.slug] = it.categoria;
        if (!existentes.has(it.slug)) {
          novos.push({ slug: it.slug, nome: it.nome, html: it.html, ativo: true });
        }
      }

      // Insere em lotes de 50 para não exceder limites de bind do SQLite
      for (let i = 0; i < novos.length; i += 50) {
        await db.modelo.createMany({ data: novos.slice(i, i + 50) });
      }

      await salvarCategoriasModelos(mapa);
      await db.config.upsert({
        where: { chave: MARCA_CATALOGO },
        update: { valor: String(itens.length) },
        create: { chave: MARCA_CATALOGO, valor: String(itens.length) },
      });
    } finally {
      promessaCatalogo = null;
    }
  })();
  return promessaCatalogo;
}
