import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export type FotoGaleria = {
  id: string;
  arquivo: string;
  url: string;
  origem: "upload" | "maps" | "instagram";
  rotulo?: string;
  hash?: string;
  urlOrigem?: string;
  criadoEm: string;
};

export type AvaliacaoMaps = {
  autor: string;
  nota?: number | null;
  texto: string;
  tempo?: string | null;
};

export type PlataformaEncontrada = {
  tipo: "instagram" | "facebook" | "tiktok" | "youtube" | "linkedin" | "site" | "whatsapp" | "ifood" | "linktree" | "outro";
  rotulo: string;
  url: string;
};

export type DadosCnpj = {
  cnpj: string;
  razaoSocial: string;
  nomeFantasia?: string | null;
  situacao?: string | null;
  dataAbertura?: string | null;
  porte?: string | null;
  capitalSocial?: number | null;
  cnaePrincipal?: string | null;
  municipio?: string | null;
  uf?: string | null;
  telefone?: string | null;
  email?: string | null;
  socios?: string[];
  consultadoEm: string;
};

export type EnriquecimentoNegocio = {
  sobre?: string | null;
  horarios?: string[];
  avaliacoes?: AvaliacaoMaps[];
  instagramBio?: string | null;
  plataformas?: PlataformaEncontrada[];
  emails?: string[];
  cnpjDados?: DadosCnpj | null;
  atualizadoEm?: string;
};

export type GaleriaNegocio = {
  fotos: FotoGaleria[];
  info: EnriquecimentoNegocio;
};

const DIR_GALERIA = path.join(process.cwd(), "dados", "galeria");
const ID_SEGURO = /^[a-zA-Z0-9_-]{4,80}$/;
const ARQ_SEGURO = /^[a-zA-Z0-9._-]{3,120}\.(jpg|jpeg|png|webp|gif|avif)$/i;

const EXT_POR_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

export const MIME_POR_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export function idNegocioValido(id: string): boolean {
  return ID_SEGURO.test(id);
}

export function arquivoImagemValido(arquivo: string): boolean {
  return ARQ_SEGURO.test(arquivo) && !arquivo.includes("..");
}

function pastaNegocio(negocioId: string): string {
  if (!idNegocioValido(negocioId)) throw new Error("ID de negócio inválido.");
  return path.join(DIR_GALERIA, negocioId);
}

function caminhoMeta(negocioId: string): string {
  return path.join(pastaNegocio(negocioId), "meta.json");
}

export async function lerGaleria(negocioId: string): Promise<GaleriaNegocio> {
  if (!idNegocioValido(negocioId)) return { fotos: [], info: {} };
  try {
    const raw = await readFile(caminhoMeta(negocioId), "utf8");
    const parsed = JSON.parse(raw) as Partial<GaleriaNegocio>;
    const fotosOriginais = Array.isArray(parsed.fotos) ? parsed.fotos : [];
    // Garante que fotos duplicadas (por hash ou urlOrigem) nunca apareçam repetidas
    const vistosHash = new Set<string>();
    const vistosUrl = new Set<string>();
    const fotosUnicas: FotoGaleria[] = [];
    for (const f of fotosOriginais) {
      if (f.hash && vistosHash.has(f.hash)) continue;
      if (f.urlOrigem && vistosUrl.has(f.urlOrigem)) continue;
      if (f.hash) vistosHash.add(f.hash);
      if (f.urlOrigem) vistosUrl.add(f.urlOrigem);
      fotosUnicas.push(f);
    }
    return {
      fotos: fotosUnicas,
      info: parsed.info && typeof parsed.info === "object" ? parsed.info : {},
    };
  } catch {
    return { fotos: [], info: {} };
  }
}

export async function salvarGaleria(negocioId: string, galeria: GaleriaNegocio): Promise<void> {
  const pasta = pastaNegocio(negocioId);
  await mkdir(pasta, { recursive: true });
  await writeFile(caminhoMeta(negocioId), JSON.stringify(galeria, null, 2), "utf8");
}

function detectarExtPorBytes(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
  if (buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  if (buf.subarray(0, 3).toString("ascii") === "GIF") return "gif";
  if (buf.subarray(4, 8).toString("ascii") === "ftyp") return "avif";
  return null;
}

export async function salvarFotoGaleria(
  negocioId: string,
  dados: Buffer,
  opts: { mime?: string; origem: FotoGaleria["origem"]; rotulo?: string; urlOrigem?: string },
): Promise<FotoGaleria | null> {
  if (dados.length === 0 || dados.length > 10 * 1024 * 1024) {
    throw new Error("A imagem precisa ter entre 1 byte e 10 MB.");
  }
  const ext = detectarExtPorBytes(dados) ?? (opts.mime ? EXT_POR_MIME[opts.mime.toLowerCase().split(";")[0].trim()] : null);
  if (!ext) throw new Error("Formato de imagem não suportado. Use JPG, PNG, WebP ou GIF.");

  const hash = createHash("sha256").update(dados).digest("hex").slice(0, 24);
  const galeria = await lerGaleria(negocioId);

  // Evita salvar foto repetida (mesmo conteúdo SHA-256 ou mesma URL de origem)
  if (galeria.fotos.some((f) => f.hash === hash || (opts.urlOrigem && f.urlOrigem === opts.urlOrigem))) {
    return null;
  }

  // Também checa hashes de fotos antigas que ainda não tinham hash salvo
  for (const f of galeria.fotos) {
    if (!f.hash && arquivoImagemValido(f.arquivo)) {
      try {
        const b = await readFile(path.join(pastaNegocio(negocioId), f.arquivo));
        f.hash = createHash("sha256").update(b).digest("hex").slice(0, 24);
        if (f.hash === hash) {
          await salvarGaleria(negocioId, galeria);
          return null;
        }
      } catch {
        /* ok */
      }
    }
  }

  const pasta = pastaNegocio(negocioId);
  await mkdir(pasta, { recursive: true });

  const id = `img_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`;
  const arquivo = `${id}.${ext}`;
  await writeFile(path.join(pasta, arquivo), dados);

  const foto: FotoGaleria = {
    id,
    arquivo,
    url: `/p/midia/${encodeURIComponent(negocioId)}/${encodeURIComponent(arquivo)}`,
    origem: opts.origem,
    rotulo: opts.rotulo?.slice(0, 80),
    hash,
    urlOrigem: opts.urlOrigem,
    criadoEm: new Date().toISOString(),
  };

  galeria.fotos = [foto, ...galeria.fotos].slice(0, 60);
  await salvarGaleria(negocioId, galeria);
  return foto;
}

export async function apagarFotoGaleria(negocioId: string, fotoId: string): Promise<boolean> {
  const galeria = await lerGaleria(negocioId);
  const alvo = galeria.fotos.find((f) => f.id === fotoId);
  if (!alvo) return false;
  galeria.fotos = galeria.fotos.filter((f) => f.id !== fotoId);
  await salvarGaleria(negocioId, galeria);
  if (arquivoImagemValido(alvo.arquivo)) {
    await unlink(path.join(pastaNegocio(negocioId), alvo.arquivo)).catch(() => null);
  }
  return true;
}

export async function lerArquivoFotoGaleria(negocioId: string, arquivo: string): Promise<{ dados: Buffer; mime: string } | null> {
  if (!idNegocioValido(negocioId) || !arquivoImagemValido(arquivo)) return null;
  const full = path.join(pastaNegocio(negocioId), arquivo);
  try {
    const dados = await readFile(full);
    const ext = path.extname(arquivo).slice(1).toLowerCase();
    return { dados, mime: MIME_POR_EXT[ext] ?? "application/octet-stream" };
  } catch {
    return null;
  }
}

export async function baixarFotoParaGaleria(
  negocioId: string,
  urlRemota: string,
  origem: FotoGaleria["origem"],
  rotulo?: string,
): Promise<FotoGaleria | null> {
  if (!/^https?:\/\//i.test(urlRemota)) return null;
  const urlNorm = urlRemota.trim().split("#")[0]!;
  const galeria = await lerGaleria(negocioId);
  if (galeria.fotos.some((f) => f.urlOrigem === urlNorm)) return null;
  try {
    const r = await fetch(urlNorm, {
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    if (!r.ok) return null;
    const arr = await r.arrayBuffer();
    const buf = Buffer.from(arr);
    if (buf.length < 1500) return null; // ignora pixels/ícones minúsculos
    return await salvarFotoGaleria(negocioId, buf, { mime: r.headers.get("content-type") ?? undefined, origem, rotulo, urlOrigem: urlNorm });
  } catch {
    return null;
  }
}
