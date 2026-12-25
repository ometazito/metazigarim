import "server-only";

import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type TipoDocumentoFiscal = "NFSE" | "BOLETO" | "RECIBO";
export type StatusDocumentoFiscal = "PENDENTE" | "EMITIDO" | "DISPENSADO";

export type RegistroFiscal = {
  id: string;
  negocioId?: string;
  nomeCliente: string;
  cpfCnpj: string;
  emailCliente: string;
  tipo: TipoDocumentoFiscal;
  formaPagamento: "PIX" | "CREDITO" | "DEBITO" | "BOLETO";
  valor: number;
  competencia: string; // Ex.: 12/2026
  descricao: string;
  numeroNota?: string;
  status: StatusDocumentoFiscal;
  criadoEm: string;
  atualizadoEm: string;
};

export type StatusRelatorioAprovacao = "AGUARDANDO_APROVACAO" | "APROVADO_ENVIADO" | "PAUSADO";

export type RelatorioAprovacaoItem = {
  id: string;
  negocioId: string;
  nomeCliente: string;
  plano: "intermediario" | "avancado";
  competencia: string;
  mensagemRascunho: string;
  checklistCliente?: string;
  status: StatusRelatorioAprovacao;
  atualizadoEm: string;
  enviadoEm?: string;
};

const DIR_FISCAL = path.join(process.cwd(), "dados", "fiscal");
const ARQ_DOCS = path.join(DIR_FISCAL, "registros.json");
const ARQ_RELATORIOS = path.join(DIR_FISCAL, "relatorios-mensais.json");

export async function listarRegistrosFiscais(): Promise<RegistroFiscal[]> {
  try {
    const raw = await readFile(ARQ_DOCS, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RegistroFiscal[]) : [];
  } catch {
    return [];
  }
}

async function gravarRegistrosFiscais(lista: RegistroFiscal[]): Promise<void> {
  await mkdir(DIR_FISCAL, { recursive: true });
  await writeFile(ARQ_DOCS, JSON.stringify(lista, null, 2), "utf8");
}

export async function criarRegistroFiscal(
  entrada: Omit<RegistroFiscal, "id" | "status" | "criadoEm" | "atualizadoEm">,
): Promise<RegistroFiscal> {
  const todos = await listarRegistrosFiscais();
  const agora = new Date().toISOString();
  const novo: RegistroFiscal = {
    ...entrada,
    id: `fis_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`,
    status: "PENDENTE",
    criadoEm: agora,
    atualizadoEm: agora,
  };
  todos.unshift(novo);
  await gravarRegistrosFiscais(todos);
  return novo;
}

export async function atualizarRegistroFiscal(
  id: string,
  patch: Partial<Pick<RegistroFiscal, "status" | "numeroNota" | "descricao">>,
): Promise<RegistroFiscal | null> {
  const todos = await listarRegistrosFiscais();
  const idx = todos.findIndex((r) => r.id === id);
  if (idx < 0) return null;
  todos[idx] = { ...todos[idx], ...patch, atualizadoEm: new Date().toISOString() };
  await gravarRegistrosFiscais(todos);
  return todos[idx];
}

export async function listarRelatoriosAprovacao(): Promise<RelatorioAprovacaoItem[]> {
  try {
    const raw = await readFile(ARQ_RELATORIOS, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RelatorioAprovacaoItem[]) : [];
  } catch {
    return [];
  }
}

async function gravarRelatoriosAprovacao(lista: RelatorioAprovacaoItem[]): Promise<void> {
  await mkdir(DIR_FISCAL, { recursive: true });
  await writeFile(ARQ_RELATORIOS, JSON.stringify(lista, null, 2), "utf8");
}

export async function salvarRelatorioAprovacao(
  item: Omit<RelatorioAprovacaoItem, "id" | "atualizadoEm"> & { id?: string },
): Promise<RelatorioAprovacaoItem> {
  const todos = await listarRelatoriosAprovacao();
  const agora = new Date().toISOString();
  const existenteIdx = item.id
    ? todos.findIndex((x) => x.id === item.id)
    : todos.findIndex((x) => x.negocioId === item.negocioId && x.competencia === item.competencia);

  if (existenteIdx >= 0) {
    todos[existenteIdx] = {
      ...todos[existenteIdx],
      ...item,
      id: todos[existenteIdx].id,
      atualizadoEm: agora,
    };
    await gravarRelatoriosAprovacao(todos);
    return todos[existenteIdx];
  }

  const novo: RelatorioAprovacaoItem = {
    ...item,
    id: `rel_${Date.now().toString(36)}_${randomBytes(3).toString("hex")}`,
    atualizadoEm: agora,
  };
  todos.unshift(novo);
  await gravarRelatoriosAprovacao(todos);
  return novo;
}
