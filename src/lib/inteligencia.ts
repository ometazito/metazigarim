import "server-only";

import { db } from "@/lib/db";
import { lerGaleria } from "@/lib/estudio";

export type TipoSite = "próprio" | "plataforma" | "rede social" | "nenhum";
export type Temperatura = "quente" | "morno" | "frio";

export type MotivoScore = {
  grupo: "opp" | "cap";
  rotulo: string;
  pontos: number;
};

export type LeadIntel = {
  id: string;
  origemRegistro: "negocio" | "achado";
  negocioId: string | null;
  nome: string;
  categoria: string | null;
  cidade: string | null;
  bairro: string | null;
  endereco: string | null;
  whatsapp: string | null;
  telefone: string | null;
  site: string | null;
  tipoSite: TipoSite;
  instagram: string | null;
  nota: number | null;
  avaliacoes: number;
  linkMaps: string | null;
  foto: string | null;
  etapa: string | null;
  temPrevia: boolean;
  criadoEm: string;
  score: number;
  opp: number;
  cap: number;
  temperatura: Temperatura;
  lacunas: string[];
  motivos: MotivoScore[];
};

const REDES_SOCIAIS = /(^|\.)(instagram\.com|facebook\.com|fb\.com|fb\.me|tiktok\.com|youtube\.com|youtu\.be|wa\.me|whatsapp\.com)$/i;
const PLATAFORMAS = /(^|\.)(linktr\.ee|linktree\.com|bio\.link|beacons\.ai|carrd\.co|taplink\.cc|lnk\.bio|msha\.ke|allmylinks\.com|bit\.ly|ifood\.com\.br|anota\.ai|goomer\.app|booksy\.com|trinks\.com|canva\.site|sites\.google\.com|business\.site|wixsite\.com|bestbarbers\.app|appbarber\.com\.br|linksinsta\.me|linkbio\.co|linkme\.bio|instabio\.cc)$/i;

export function classificarSite(site?: string | null): TipoSite {
  if (!site || !site.trim()) return "nenhum";
  try {
    const raw = /^https?:\/\//i.test(site.trim()) ? site.trim() : `https://${site.trim()}`;
    const host = new URL(raw).hostname.replace(/^www\./i, "");
    if (REDES_SOCIAIS.test(host)) return "rede social";
    if (PLATAFORMAS.test(host)) return "plataforma";
    return "próprio";
  } catch {
    return "nenhum";
  }
}

export function extrairBairro(endereco?: string | null, cidade?: string | null): string | null {
  if (!endereco) return cidade ?? null;
  // Padrão BR do Google Maps: "Rua X, 123 - Centro, Campinas - SP, 13000-000"
  const m = endereco.match(/\s[-–]\s([^,-]{2,40}),/);
  if (m?.[1]) {
    const b = m[1].trim();
    if (!/^\d/.test(b) && !/^[A-Z]{2}$/.test(b)) return b;
  }
  const partes = endereco.split(",").map((s) => s.trim()).filter(Boolean);
  if (partes.length >= 3) {
    const cand = partes[1]!.replace(/^\d+\s*[-–]?\s*/, "").trim();
    if (cand.length >= 2 && cand.length <= 40 && !/^\d{5}/.test(cand)) return cand;
  }
  return cidade ?? null;
}

export function limparDigitos(s?: string | null): string | null {
  if (!s) return null;
  const d = s.replace(/\D/g, "");
  if (d.length < 10) return null;
  return d.startsWith("55") ? d : `55${d}`;
}

export function calcularInteligencia(input: {
  site?: string | null;
  instagram?: string | null;
  nota?: number | null;
  avaliacoes?: number | null;
  whatsapp?: string | null;
  telefone?: string | null;
  foto?: string | null;
  endereco?: string | null;
}): {
  tipoSite: TipoSite;
  score: number;
  opp: number;
  cap: number;
  temperatura: Temperatura;
  lacunas: string[];
  motivos: MotivoScore[];
} {
  const tipoSite = classificarSite(input.site);
  const nota = typeof input.nota === "number" ? input.nota : null;
  const avaliacoes = input.avaliacoes ?? 0;
  const temWa = Boolean(limparDigitos(input.whatsapp || input.telefone));
  const temInsta = Boolean(input.instagram?.trim()) || tipoSite === "rede social";

  const motivos: MotivoScore[] = [];
  const lacunas: string[] = [];
  let opp = 0;
  let cap = 0;

  // Oportunidade (dor de marketing / site / presença)
  if (tipoSite === "nenhum") {
    opp += 32;
    motivos.push({ grupo: "opp", rotulo: "Sem site no Google", pontos: 32 });
    lacunas.push("Sem site próprio");
  } else if (tipoSite === "rede social") {
    opp += 24;
    motivos.push({ grupo: "opp", rotulo: "Link leva só para rede social", pontos: 24 });
    lacunas.push("Sem site próprio", "Só rede social / link");
  } else if (tipoSite === "plataforma") {
    opp += 18;
    motivos.push({ grupo: "opp", rotulo: "Depende de plataforma / Linktree", pontos: 18 });
    lacunas.push("Sem site próprio", "Só rede social / link");
  }

  if (!temInsta) {
    opp += 10;
    motivos.push({ grupo: "opp", rotulo: "Sem Instagram vinculado", pontos: 10 });
    lacunas.push("Sem Instagram");
  }

  if (nota !== null && nota < 4.0) {
    opp += 12;
    motivos.push({ grupo: "opp", rotulo: "Nota baixa no Google (< 4,0)", pontos: 12 });
    lacunas.push("Nota baixa");
  } else if (nota !== null && nota < 4.5) {
    opp += 6;
    motivos.push({ grupo: "opp", rotulo: "Nota mediana no Google (< 4,5)", pontos: 6 });
    lacunas.push("Nota mediana");
  }

  if (avaliacoes < 30) {
    opp += 8;
    motivos.push({ grupo: "opp", rotulo: "Poucas avaliações (< 30)", pontos: 8 });
    lacunas.push("Poucas avaliações");
  }

  if (!input.foto) {
    lacunas.push("Sem foto de capa");
  }

  // Capacidade (negócio ativo, estruturado e contatável)
  if (avaliacoes >= 100) {
    cap += 18;
    motivos.push({ grupo: "cap", rotulo: "Negócio consolidado (+100 aval.)", pontos: 18 });
  } else if (avaliacoes >= 30) {
    cap += 12;
    motivos.push({ grupo: "cap", rotulo: "Movimento recorrente (30+ aval.)", pontos: 12 });
  } else if (avaliacoes >= 5) {
    cap += 6;
    motivos.push({ grupo: "cap", rotulo: "Avaliações ativas no Google", pontos: 6 });
  }

  if (nota !== null && nota >= 4.5) {
    cap += 10;
    motivos.push({ grupo: "cap", rotulo: "Boa reputação (nota ≥ 4,5)", pontos: 10 });
  }

  if (temWa) {
    cap += 10;
    motivos.push({ grupo: "cap", rotulo: "Telefone/WhatsApp disponível", pontos: 10 });
  } else {
    lacunas.push("Sem WhatsApp");
  }

  if (input.endereco) {
    cap += 4;
    motivos.push({ grupo: "cap", rotulo: "Endereço comercial verificado", pontos: 4 });
  }

  const score = Math.max(0, Math.min(100, opp + cap));
  const temperatura: Temperatura = score >= 65 ? "quente" : score >= 45 ? "morno" : "frio";

  return { tipoSite, score, opp, cap, temperatura, lacunas, motivos };
}

export async function carregarLeadsInteligencia(): Promise<{
  leads: LeadIntel[];
  cidades: string[];
  totalBuscas: number;
}> {
  const [negocios, achados, totalBuscas] = await Promise.all([
    db.negocio.findMany({
      orderBy: { criadoEm: "desc" },
      take: 1500,
      include: { _count: { select: { previas: true } } },
    }),
    db.achado.findMany({
      where: { negocioId: null },
      orderBy: { ultimaVez: "desc" },
      take: 1500,
    }),
    db.busca.count(),
  ]);

  const placeIdsNaEsteira = new Set(negocios.map((n) => n.placeId).filter(Boolean));
  const leads: LeadIntel[] = [];

  for (const n of negocios) {
    const intel = calcularInteligencia({
      site: n.site,
      instagram: n.instagram,
      nota: n.nota,
      avaliacoes: n.avaliacoes,
      whatsapp: n.whatsapp,
      telefone: n.telefone,
      foto: n.foto,
      endereco: n.endereco,
    });
    leads.push({
      id: n.id,
      origemRegistro: "negocio",
      negocioId: n.id,
      nome: n.nome,
      categoria: n.categoria,
      cidade: n.cidade,
      bairro: extrairBairro(n.endereco, n.cidade),
      endereco: n.endereco,
      whatsapp: limparDigitos(n.whatsapp || n.telefone),
      telefone: n.telefone || n.whatsapp,
      site: n.site,
      tipoSite: intel.tipoSite,
      instagram: n.instagram,
      nota: n.nota,
      avaliacoes: n.avaliacoes ?? 0,
      linkMaps: n.linkMaps,
      foto: n.foto,
      etapa: n.etapa,
      temPrevia: n._count.previas > 0,
      criadoEm: n.criadoEm.toISOString(),
      score: intel.score,
      opp: intel.opp,
      cap: intel.cap,
      temperatura: intel.temperatura,
      lacunas: intel.lacunas,
      motivos: intel.motivos,
    });
  }

  for (const a of achados) {
    if (a.placeId && placeIdsNaEsteira.has(a.placeId)) continue;
    const intel = calcularInteligencia({
      site: a.site,
      instagram: null,
      nota: a.nota,
      avaliacoes: a.avaliacoes,
      whatsapp: null,
      telefone: a.telefone,
      foto: null,
      endereco: a.endereco,
    });
    leads.push({
      id: a.id,
      origemRegistro: "achado",
      negocioId: null,
      nome: a.nome,
      categoria: a.categoria,
      cidade: a.cidade,
      bairro: extrairBairro(a.endereco, a.cidade),
      endereco: a.endereco,
      whatsapp: limparDigitos(a.telefone),
      telefone: a.telefone,
      site: a.site,
      tipoSite: intel.tipoSite,
      instagram: null,
      nota: a.nota,
      avaliacoes: a.avaliacoes ?? 0,
      linkMaps: a.linkMaps,
      foto: null,
      etapa: null,
      temPrevia: false,
      criadoEm: a.ultimaVez.toISOString(),
      score: intel.score,
      opp: intel.opp,
      cap: intel.cap,
      temperatura: intel.temperatura,
      lacunas: intel.lacunas,
      motivos: intel.motivos,
    });
  }

  leads.sort((a, b) => b.score - a.score || b.avaliacoes - a.avaliacoes);
  const cidades = [...new Set(leads.map((l) => l.cidade).filter((c): c is string => Boolean(c)))].sort((a, b) => a.localeCompare(b));
  return { leads, cidades, totalBuscas };
}

export async function carregarContextoDiagnostico(id: string) {
  const negocio = await db.negocio.findUnique({ where: { id } });
  const achado = negocio ? null : await db.achado.findUnique({ where: { id } });
  const alvo = negocio ?? achado;
  if (!alvo) return null;

  const galeria = negocio ? await lerGaleria(negocio.id) : { fotos: [], info: {} };
  const cidade = alvo.cidade ?? "";
  const categoria = alvo.categoria ?? "";

  // Concorrentes da mesma cidade (ou categoria parecida) para o comparativo regional
  const [outrosNegocios, outrosAchados] = await Promise.all([
    db.negocio.findMany({
      where: cidade ? { cidade } : {},
      select: { id: true, nome: true, categoria: true, nota: true, avaliacoes: true },
      take: 150,
    }),
    db.achado.findMany({
      where: cidade ? { cidade, negocioId: null } : { negocioId: null },
      select: { id: true, nome: true, categoria: true, nota: true, avaliacoes: true },
      take: 150,
    }),
  ]);

  const catNorm = categoria.toLowerCase().trim();
  const todosPeers = [
    ...outrosNegocios.map((p) => ({ id: p.id, nome: p.nome, categoria: p.categoria ?? "", nota: p.nota ?? 0, avaliacoes: p.avaliacoes ?? 0 })),
    ...outrosAchados.map((p) => ({ id: p.id, nome: p.nome, categoria: p.categoria ?? "", nota: p.nota ?? 0, avaliacoes: p.avaliacoes ?? 0 })),
  ];

  const mesmaCategoria = catNorm
    ? todosPeers.filter((p) => p.categoria.toLowerCase().includes(catNorm.split(" ")[0] || catNorm))
    : [];
  const concorrentes = (mesmaCategoria.length >= 3 ? mesmaCategoria : todosPeers).filter((p) => p.avaliacoes > 0);

  return {
    id: alvo.id,
    nome: alvo.nome,
    categoria: alvo.categoria,
    cidade: alvo.cidade,
    endereco: alvo.endereco,
    site: alvo.site,
    instagram: negocio?.instagram ?? null,
    whatsapp: limparDigitos(negocio?.whatsapp || alvo.telefone),
    telefone: alvo.telefone,
    nota: alvo.nota,
    avaliacoes: alvo.avaliacoes ?? 0,
    foto: negocio?.foto || galeria.fotos[0]?.url || null,
    temHorarios: Boolean(galeria.info.horarios?.length),
    temDescricao: Boolean(galeria.info.sobre || negocio?.observacoes),
    concorrentes,
  };
}
