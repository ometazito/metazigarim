import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { db } from "@/lib/db";
import { MODELOS_MODERNOS } from "@/lib/modelos-modernos";

export type MapaCategoriasModelos = {
  categorias: string[];
  porModelo: Record<string, string>; // modeloId -> nome da categoria
  porSlug?: Record<string, string>; // slug -> nome da categoria
};

const ARQUIVO = path.join(process.cwd(), "dados", "modelos-categorias.json");

export const CATEGORIAS_PADRAO_MODELOS = [
  "Agências & Marketing",
  "Automotivo & Mecânica",
  "Beleza & Barbearia",
  "Blogs",
  "Clínicas & Saúde",
  "Contabilidade & Finanças",
  "Educação & Cursos",
  "Eventos & Fotografia",
  "Fitness & Academia",
  "Geral",
  "Hotelaria & Turismo",
  "Imobiliária & Arquitetura",
  "Lojas Virtuais",
  "Negócios e Serviços",
  "Pet Shop & Veterinária",
  "Portfólio",
  "Restaurantes & Gastronomia",
];

export function detectarCategoriaModelo(nome: string, slug = ""): string {
  const t = `${nome} ${slug}`.toLowerCase();
  if (/loja|vitrine|cat[aá]logo|ecommerce|store/.test(t)) return "Lojas Virtuais";
  if (/portf[oó]lio|fotograf|criador|studio/.test(t)) return "Portfólio";
  if (/blog|revista|newsletter|artigo/.test(t)) return "Blogs";
  if (/cl[ií]nic|odonto|dentist|m[eé]dic|sa[uú]de|fisio|nutri|bento/.test(t)) return "Clínicas & Saúde";
  if (/restaur|hamburg|burger|bistr|pizza|sushi|padar|sorvet|gastron/.test(t)) return "Restaurantes & Gastronomia";
  if (/barbear|sal[aã]o|est[eé]tic|beleza|maquiag/.test(t)) return "Beleza & Barbearia";
  if (/imobili|corretor|arquitet/.test(t)) return "Imobiliária & Arquitetura";
  if (/pet|veterin/.test(t)) return "Pet Shop & Veterinária";
  if (/auto|mec[aâ]nic|garagem|oficin/.test(t)) return "Automotivo & Mecânica";
  if (/advog|consult|servi[cç]|editorial|neg[oó]cio|contabil/.test(t)) return "Negócios e Serviços";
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

export async function criarCategoriaModelo(nome: string): Promise<MapaCategoriasModelos> {
  const mapa = await lerCategoriasModelos();
  const limpo = nome.trim().slice(0, 60);
  if (limpo && !mapa.categorias.includes(limpo)) mapa.categorias.push(limpo);
  return salvarCategoriasModelos(mapa);
}

export async function renomearCategoriaModelo(de: string, para: string): Promise<MapaCategoriasModelos> {
  const mapa = await lerCategoriasModelos();
  const antigo = de.trim();
  const novo = para.trim().slice(0, 60);
  if (!antigo || !novo || antigo === novo) return mapa;

  mapa.categorias = mapa.categorias.map((c) => (c === antigo ? novo : c));
  if (!mapa.categorias.includes(novo)) mapa.categorias.push(novo);

  for (const [k, v] of Object.entries(mapa.porModelo)) {
    if (v === antigo) mapa.porModelo[k] = novo;
  }
  mapa.porSlug = mapa.porSlug ?? {};
  for (const [k, v] of Object.entries(mapa.porSlug)) {
    if (v === antigo) mapa.porSlug[k] = novo;
  }

  return salvarCategoriasModelos(mapa);
}

export async function excluirCategoriaModelo(nome: string): Promise<MapaCategoriasModelos> {
  const mapa = await lerCategoriasModelos();
  const alvo = nome.trim();
  if (!alvo || alvo === "Geral") return mapa;

  mapa.categorias = mapa.categorias.filter((c) => c !== alvo);
  if (!mapa.categorias.includes("Geral")) mapa.categorias.push("Geral");

  for (const [k, v] of Object.entries(mapa.porModelo)) {
    if (v === alvo) mapa.porModelo[k] = "Geral";
  }
  mapa.porSlug = mapa.porSlug ?? {};
  for (const [k, v] of Object.entries(mapa.porSlug)) {
    if (v === alvo) mapa.porSlug[k] = "Geral";
  }

  return salvarCategoriasModelos(mapa);
}

export async function definirCategoriaModelo(modeloId: string, categoria: string, slug?: string): Promise<MapaCategoriasModelos> {
  const mapa = await lerCategoriasModelos();
  const cat = categoria.trim().slice(0, 60) || "Geral";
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

const MARCA_V2 = "catalogoMetazitoV3";
let promessaSync: Promise<void> | null = null;

/**
 * Remove os antigos modelos JSON convertidos (`cat-*` sem prévias ativas),
 * mantém as pastas de categorias (editáveis) e instala os 16 modelos modernos
 * inspirados nas coleções Hostinger (Negócios, Lojas, Portfólio, Blogs, etc.).
 */
export async function garantirCatalogoDrive(): Promise<void> {
  if (promessaSync) return promessaSync;
  promessaSync = (async () => {
    try {
      const ja = await db.config.findUnique({ where: { chave: MARCA_V2 } });
      if (ja?.valor) return;

      // 1. Remove apenas os modelos Elementor antigos (cat-*) que não têm prévias geradas
      await db.modelo.deleteMany({
        where: {
          slug: { startsWith: "cat-" },
          previas: { none: {} },
        },
      });

      // 2. Insere os 14 novos modelos modernos de alta conversão sem duplicar
      const mapa = await lerCategoriasModelos();
      mapa.porSlug = mapa.porSlug ?? {};

      // Limpa referências antigas de cat-* do mapa de slugs mantendo as pastas intactas
      for (const slug of Object.keys(mapa.porSlug)) {
        if (slug.startsWith("cat-")) delete mapa.porSlug[slug];
      }

      for (const catPadrao of CATEGORIAS_PADRAO_MODELOS) {
        if (!mapa.categorias.includes(catPadrao)) mapa.categorias.unshift(catPadrao);
      }

      for (const m of MODELOS_MODERNOS) {
        const existe = await db.modelo.findUnique({ where: { slug: m.slug }, select: { id: true } });
        if (!existe) {
          await db.modelo.create({
            data: {
              slug: m.slug,
              nome: m.nome,
              html: m.html,
              exemplo: JSON.stringify(m.exemplo),
              ativo: true,
            },
          });
        }
        if (!mapa.categorias.includes(m.categoria)) mapa.categorias.push(m.categoria);
        mapa.porSlug[m.slug] = m.categoria;
      }

      await salvarCategoriasModelos(mapa);
      await db.config.upsert({
        where: { chave: MARCA_V2 },
        update: { valor: String(MODELOS_MODERNOS.length) },
        create: { chave: MARCA_V2, valor: String(MODELOS_MODERNOS.length) },
      });
    } finally {
      promessaSync = null;
    }
  })();
  return promessaSync;
}
