import "server-only";

import { MODELOS_COMERCIO_FOOD } from "@/lib/modelos-nichos/comercio-food";
import { MODELOS_CORPORATIVO_CRIATIVO } from "@/lib/modelos-nichos/corporativo-criativo";
import { MODELOS_SAUDE_BELEZA_LOCAL } from "@/lib/modelos-nichos/saude-beleza-local";

export type ModeloModernoDef = {
  slug: string;
  nome: string;
  categoria: string;
  exemplo: Record<string, string>;
  html: string;
};

export const MODELOS_MODERNOS: ModeloModernoDef[] = [
  ...MODELOS_COMERCIO_FOOD,
  ...MODELOS_SAUDE_BELEZA_LOCAL,
  ...MODELOS_CORPORATIVO_CRIATIVO,
];

export const CATEGORIAS_CURADAS_MODELOS: string[] = [
  ...new Set(MODELOS_MODERNOS.map((m) => m.categoria)),
].sort((a, b) => a.localeCompare(b, "pt-BR"));
