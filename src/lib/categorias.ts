import "server-only";

import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type CategoriaCustom = {
  id: string;
  nome: string;
  palavrasChave: string[];
  metaDiaria: number;
  cor: string;
  criadaEm: string;
};

const ARQUIVO = path.join(process.cwd(), "dados", "categorias.json");

const PADRAO: CategoriaCustom[] = [
  { id: "cat_dentistas", nome: "Dentistas e Odonto", palavrasChave: ["dentist", "odonto", "ortodon"], metaDiaria: 10, cor: "#0284c7", criadaEm: new Date(0).toISOString() },
  { id: "cat_gastronomia", nome: "Hamburguerias e Restaurantes", palavrasChave: ["hamburg", "burger", "restaur", "pizz", "lanch", "caf"], metaDiaria: 10, cor: "#ea580c", criadaEm: new Date(0).toISOString() },
  { id: "cat_estetica", nome: "Estética e Beleza", palavrasChave: ["estét", "estet", "salão", "salao", "barbear", "beleza", "clínica"], metaDiaria: 10, cor: "#be185d", criadaEm: new Date(0).toISOString() },
  { id: "cat_hotelaria", nome: "Hotelaria e Pousadas", palavrasChave: ["hotel", "pousada", "hostel", "resort"], metaDiaria: 10, cor: "#0f766e", criadaEm: new Date(0).toISOString() },
];

export async function lerCategorias(): Promise<CategoriaCustom[]> {
  try {
    const raw = await readFile(ARQUIVO, "utf8");
    const parsed = JSON.parse(raw) as CategoriaCustom[];
    return Array.isArray(parsed) && parsed.length ? parsed : PADRAO;
  } catch {
    return PADRAO;
  }
}

export async function salvarCategorias(lista: CategoriaCustom[]): Promise<void> {
  await mkdir(path.dirname(ARQUIVO), { recursive: true });
  await writeFile(ARQUIVO, JSON.stringify(lista, null, 2), "utf8");
}

export async function criarCategoria(input: { nome: string; palavrasChave: string[]; metaDiaria: number; cor?: string }): Promise<CategoriaCustom[]> {
  const atual = await lerCategorias();
  const nova: CategoriaCustom = {
    id: `cat_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`,
    nome: input.nome.trim().slice(0, 60),
    palavrasChave: input.palavrasChave.map((s) => s.trim().toLowerCase()).filter(Boolean).slice(0, 15),
    metaDiaria: Math.max(1, Math.min(200, Math.round(input.metaDiaria || 10))),
    cor: input.cor && /^#[0-9a-fA-F]{6}$/.test(input.cor) ? input.cor : "#1a5cff",
    criadaEm: new Date().toISOString(),
  };
  const proxima = [...atual, nova];
  await salvarCategorias(proxima);
  return proxima;
}

export async function apagarCategoria(id: string): Promise<CategoriaCustom[]> {
  const atual = await lerCategorias();
  const proxima = atual.filter((c) => c.id !== id);
  await salvarCategorias(proxima);
  return proxima;
}
