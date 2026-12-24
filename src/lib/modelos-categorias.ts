import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { db } from "@/lib/db";
import { CATEGORIAS_CURADAS_MODELOS, MODELOS_MODERNOS } from "@/lib/modelos-modernos";

export type MapaCategoriasModelos = {
  categorias: string[];
  porModelo: Record<string, string>; // modeloId -> nome da categoria
  porSlug?: Record<string, string>; // slug -> nome da categoria
};

const ARQUIVO = path.join(process.cwd(), "dados", "modelos-categorias.json");

export const CATEGORIAS_PADRAO_MODELOS = [...CATEGORIAS_CURADAS_MODELOS, "Geral"];

export function detectarCategoriaModelo(nome: string, slug = ""): string {
  const t = `${nome} ${slug}`.toLowerCase();
  if (/ciber|seguran|soc\b/.test(t)) return "Cibersegurança";
  if (/barbear/.test(t)) return "Barbearia";
  if (/sal[aã]o|est[eé]tic|beleza|maquiag/.test(t)) return "Beleza & Estética";
  if (/odonto|dentist/.test(t)) return "Odontologia";
  if (/cl[ií]nic|m[eé]dic|sa[uú]de|fisio|nutri|bento/.test(t)) return "Clínicas & Médicos";
  if (/hamburg|burger/.test(t)) return "Hamburgueria & Delivery";
  if (/sushi|japon/.test(t)) return "Sushi & Comida Japonesa";
  if (/restaur|bistr|gastron/.test(t)) return "Restaurantes & Bistrô";
  if (/loja|vitrine|cat[aá]logo|ecommerce/.test(t)) return "Lojas Virtuais";
  if (/fotograf|v[ií]deo|portf[oó]lio/.test(t)) return "Portfólio & Fotografia";
  if (/blog|revista|newsletter/.test(t)) return "Blogs & Revistas";
  if (/imobili|corretor|arquitet/.test(t)) return "Corretor Imobiliário";
  if (/pet|veterin/.test(t)) return "Pet Shop & Veterinário";
  if (/auto|mec[aâ]nic|garagem|oficin/.test(t)) return "Automotivo & Mecânica";
  if (/advog|jur[ií]d|editorial/.test(t)) return "Escritório e Advocacia";
  if (/contabil|finan/.test(t)) return "Contabilidade & Finanças";
  if (/hotel|pousad|turism/.test(t)) return "Hotelaria & Pousadas";
  if (/academ|fitness|pilates/.test(t)) return "Academia & Fitness";
  if (/escol|curso|educa/.test(t)) return "Educação & Cursos";
  if (/ag[eê]ncia|marketing/.test(t)) return "Agência de Sites & Marketing";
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

const MARCA_V2 = "catalogoMetazitoV7";
let promessaSync: Promise<void> | null = null;

/**
 * Sincroniza os 78 modelos modernos (3 arquiteturas completamente diferentes por pasta,
 * com fotografias reais por IA), limpa os antigos modelos temporários sem prévias
 * e preserva 100% intactos os 4 modelos originais do sistema.
 */
export async function garantirCatalogoDrive(): Promise<void> {
  if (promessaSync) return promessaSync;
  promessaSync = (async () => {
    try {
      const ja = await db.config.findUnique({ where: { chave: MARCA_V2 } });
      if (ja?.valor) return;

      const slugsNovos = new Set(MODELOS_MODERNOS.map((m) => m.slug));

      // 1. Remove antigos modelos Elementor (cat-*) e versões antigas mzt-* fora do catálogo atual (nunca toca modelos com prévias)
      await db.modelo.deleteMany({
        where: {
          OR: [
            { slug: { startsWith: "cat-" } },
            { AND: [{ slug: { startsWith: "mzt-" } }, { slug: { notIn: [...slugsNovos] } }] },
          ],
          previas: { none: {} },
        },
      });

      // 2. Reorganiza as pastas limpas (26 áreas populadas + Geral) mantendo qualquer atribuição manual dos 4 originais
      const mapaAnterior = await lerCategoriasModelos();
      const porSlug: Record<string, string> = {};
      for (const [s, c] of Object.entries(mapaAnterior.porSlug ?? {})) {
        if (!s.startsWith("cat-") && !s.startsWith("mzt-")) porSlug[s] = c;
      }

      const categorias = [...CATEGORIAS_PADRAO_MODELOS];

      for (const m of MODELOS_MODERNOS) {
        await db.modelo.upsert({
          where: { slug: m.slug },
          update: {
            nome: m.nome,
            html: m.html,
            exemplo: JSON.stringify(m.exemplo),
            ativo: true,
          },
          create: {
            slug: m.slug,
            nome: m.nome,
            html: m.html,
            exemplo: JSON.stringify(m.exemplo),
            ativo: true,
          },
        });
        if (!categorias.includes(m.categoria)) categorias.push(m.categoria);
        porSlug[m.slug] = m.categoria;
      }

      await salvarCategoriasModelos({
        categorias,
        porModelo: mapaAnterior.porModelo ?? {},
        porSlug,
      });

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
