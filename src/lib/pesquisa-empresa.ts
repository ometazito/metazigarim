import "server-only";

import type { DadosCnpj, PlataformaEncontrada } from "@/lib/estudio";

/** Consulta pública e oficial de CNPJ (BrasilAPI com fallback para publica.cnpj.ws). */
export async function consultarCnpjPublico(cnpjRaw: string): Promise<DadosCnpj> {
  const digitos = cnpjRaw.replace(/\D/g, "");
  if (digitos.length !== 14) {
    throw new Error("Informe um CNPJ válido com 14 dígitos.");
  }
  const formatado = digitos.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");

  // 1. BrasilAPI
  try {
    const r = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${digitos}`, {
      headers: { accept: "application/json", "user-agent": "Garimpo/1.0" },
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    if (r.ok) {
      const d = (await r.json()) as {
        razao_social?: string;
        nome_fantasia?: string;
        descricao_situacao_cadastral?: string;
        data_inicio_atividade?: string;
        porte?: string;
        capital_social?: number;
        cnae_fiscal_descricao?: string;
        municipio?: string;
        uf?: string;
        ddd_telefone_1?: string;
        email?: string;
        qsa?: Array<{ nome_socio?: string }>;
      };
      return {
        cnpj: formatado,
        razaoSocial: d.razao_social || "Não informado",
        nomeFantasia: d.nome_fantasia || null,
        situacao: d.descricao_situacao_cadastral || null,
        dataAbertura: d.data_inicio_atividade || null,
        porte: d.porte || null,
        capitalSocial: typeof d.capital_social === "number" ? d.capital_social : null,
        cnaePrincipal: d.cnae_fiscal_descricao || null,
        municipio: d.municipio || null,
        uf: d.uf || null,
        telefone: d.ddd_telefone_1 || null,
        email: d.email || null,
        socios: (d.qsa ?? []).map((s) => s.nome_socio).filter((s): s is string => Boolean(s)).slice(0, 6),
        consultadoEm: new Date().toISOString(),
      };
    }
    if (r.status === 404) {
      throw new Error("CNPJ não encontrado na base pública da Receita Federal.");
    }
  } catch (e) {
    if (e instanceof Error && /não encontrado|14 dígitos/i.test(e.message)) throw e;
  }

  // 2. Fallback: publica.cnpj.ws
  const r2 = await fetch(`https://publica.cnpj.ws/cnpj/${digitos}`, {
    headers: { accept: "application/json", "user-agent": "Garimpo/1.0" },
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!r2.ok) {
    throw new Error(r2.status === 404 ? "CNPJ não encontrado." : `Não foi possível consultar o CNPJ agora (${r2.status}).`);
  }
  const d2 = (await r2.json()) as {
    razao_social?: string;
    capital_social?: string;
    porte?: { descricao?: string };
    socios?: Array<{ nome?: string }>;
    estabelecimento?: {
      nome_fantasia?: string;
      situacao_cadastral?: string;
      data_inicio_atividade?: string;
      atividade_principal?: { descricao?: string };
      cidade?: { nome?: string };
      estado?: { sigla?: string };
      ddd1?: string;
      telefone1?: string;
      email?: string;
    };
  };
  const est = d2.estabelecimento;
  return {
    cnpj: formatado,
    razaoSocial: d2.razao_social || "Não informado",
    nomeFantasia: est?.nome_fantasia || null,
    situacao: est?.situacao_cadastral || null,
    dataAbertura: est?.data_inicio_atividade || null,
    porte: d2.porte?.descricao || null,
    capitalSocial: d2.capital_social ? Number(d2.capital_social) || null : null,
    cnaePrincipal: est?.atividade_principal?.descricao || null,
    municipio: est?.cidade?.nome || null,
    uf: est?.estado?.sigla || null,
    telefone: est?.ddd1 && est?.telefone1 ? `${est.ddd1}${est.telefone1}` : null,
    email: est?.email || null,
    socios: (d2.socios ?? []).map((s) => s.nome).filter((s): s is string => Boolean(s)).slice(0, 6),
    consultadoEm: new Date().toISOString(),
  };
}

function classificarUrlPlataforma(urlStr: string): PlataformaEncontrada | null {
  try {
    const u = new URL(urlStr);
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    const clean = `${u.origin}${u.pathname}`.replace(/\/+$/, "");

    if (host === "instagram.com" && !/^\/(p|reel|explore|accounts|share)\b/i.test(u.pathname)) {
      const handle = u.pathname.replace(/^\/+/, "").split("/")[0];
      if (!handle) return null;
      return { tipo: "instagram", rotulo: `Instagram (@${handle})`, url: `https://instagram.com/${handle}` };
    }
    if ((host === "facebook.com" || host === "fb.com" || host === "m.facebook.com") && !/^\/(sharer|share|login|tr)\b/i.test(u.pathname)) {
      return { tipo: "facebook", rotulo: "Facebook", url: clean };
    }
    if (host === "tiktok.com" && u.pathname.startsWith("/@")) {
      return { tipo: "tiktok", rotulo: `TikTok (${u.pathname.split("/")[1]})`, url: clean };
    }
    if (host === "youtube.com" || host === "youtu.be") {
      return { tipo: "youtube", rotulo: "YouTube", url: clean };
    }
    if (host === "linkedin.com" && /^\/(company|in)\//i.test(u.pathname)) {
      return { tipo: "linkedin", rotulo: "LinkedIn", url: clean };
    }
    if (host === "wa.me" || host === "api.whatsapp.com") {
      return { tipo: "whatsapp", rotulo: "WhatsApp", url: urlStr };
    }
    if (host === "ifood.com.br") {
      return { tipo: "ifood", rotulo: "iFood", url: clean };
    }
    if (/(linktr\.ee|linktree\.com|bio\.link|beacons\.ai|taplink\.cc|lnk\.bio)$/i.test(host)) {
      return { tipo: "linktree", rotulo: "Link na bio", url: clean };
    }
    return null;
  } catch {
    return null;
  }
}

export type DescobertaWeb = {
  plataformas: PlataformaEncontrada[];
  emails: string[];
  cnpjDetectado: string | null;
  imagensSite: string[];
};

const RE_EMAIL = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const RE_CNPJ = /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g;

function ignorarEmail(email: string): boolean {
  return /(@example\.|@sentry\.|@wixpress\.|@wordpress\.|@schema\.org|@w3\.org|\.png$|\.jpg$|\.webp$)/i.test(email);
}

/** Analisa o site oficial da empresa (se houver) e faz uma busca aberta leve para achar redes, e-mails, imagens e CNPJ. */
export async function descobrirPlataformasDaEmpresa(input: {
  nome: string;
  cidade?: string | null;
  site?: string | null;
  instagram?: string | null;
}): Promise<DescobertaWeb> {
  const plataformasMap = new Map<string, PlataformaEncontrada>();
  const emailsSet = new Set<string>();
  const imagensSite: string[] = [];
  let cnpjDetectado: string | null = null;

  const addPlat = (p: PlataformaEncontrada | null) => {
    if (!p) return;
    const chave = `${p.tipo}:${p.url.toLowerCase()}`;
    if (!plataformasMap.has(chave)) plataformasMap.set(chave, p);
  };

  if (input.instagram?.trim()) {
    const h = input.instagram.trim().replace(/^https?:\/\/(?:www\.)?instagram\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
    if (h) addPlat({ tipo: "instagram", rotulo: `Instagram (@${h})`, url: `https://instagram.com/${h}` });
  }

  // 1. Raspa o próprio site da empresa (quando existe)
  if (input.site && /^https?:\/\//i.test(input.site)) {
    const platSite = classificarUrlPlataforma(input.site);
    if (platSite) {
      addPlat(platSite);
    } else {
      addPlat({ tipo: "site", rotulo: "Site oficial", url: input.site });
    }
    try {
      const r = await fetch(input.site, {
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          "accept-language": "pt-BR,pt;q=0.9",
        },
        signal: AbortSignal.timeout(9_000),
        cache: "no-store",
      });
      if (r.ok) {
        const html = await r.text();
        // Links de redes sociais
        for (const m of html.matchAll(/href=["'](https?:\/\/[^"'#\s>]+)["']/gi)) {
          addPlat(classificarUrlPlataforma(m[1]!));
        }
        // E-mails públicos
        for (const m of html.matchAll(RE_EMAIL)) {
          const em = m[0].toLowerCase();
          if (!ignorarEmail(em)) emailsSet.add(em);
        }
        // CNPJ público no rodapé
        const cnpjs = html.match(RE_CNPJ);
        if (cnpjs?.[0]) cnpjDetectado = cnpjs[0];
        // Imagens públicas (og:image e <img> principais)
        const og = html.match(/<meta\s+(?:property|name)=["']og:image["']\s+content=["']([^"']+)["']/i)?.[1];
        if (og) {
          try {
            imagensSite.push(new URL(og, input.site).href);
          } catch {
            /* ok */
          }
        }
        for (const m of html.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
          if (imagensSite.length >= 4) break;
          const src = m[1]!;
          if (/data:|\.svg|icon|logo|pixel|spacer|avatar/i.test(src)) continue;
          try {
            const abs = new URL(src, input.site).href;
            if (!imagensSite.includes(abs)) imagensSite.push(abs);
          } catch {
            /* ok */
          }
        }
      }
    } catch {
      /* site inacessível ou lento */
    }
  }

  // 2. Busca aberta leve (DuckDuckGo HTML) para descobrir redes/plataformas públicas da empresa
  try {
    const q = `"${input.nome}" ${input.cidade ?? ""} instagram OR facebook OR linkedin OR tiktok OR youtube OR cnpj`.trim();
    const r = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}`, {
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        "accept-language": "pt-BR,pt;q=0.9",
      },
      signal: AbortSignal.timeout(9_000),
      cache: "no-store",
    });
    if (r.ok) {
      const html = await r.text();
      // Links retornados nos resultados
      for (const m of html.matchAll(/uddg=([^&"']+)/gi)) {
        try {
          const dec = decodeURIComponent(m[1]!);
          addPlat(classificarUrlPlataforma(dec));
        } catch {
          /* ok */
        }
      }
      for (const m of html.matchAll(/https?:\/\/(?:www\.)?(?:instagram\.com|facebook\.com|tiktok\.com|youtube\.com|linkedin\.com|ifood\.com\.br|linktr\.ee)\/[^\s"'<>]+/gi)) {
        addPlat(classificarUrlPlataforma(m[0]));
      }
      if (!cnpjDetectado) {
        const cnpjs = html.match(RE_CNPJ);
        if (cnpjs?.[0]) cnpjDetectado = cnpjs[0];
      }
    }
  } catch {
    /* busca externa opcional */
  }

  // 3. Busca específica de CNPJ público se ainda não encontrou no site/busca anterior
  if (!cnpjDetectado) {
    try {
      const qCnpj = `"${input.nome}" ${input.cidade ?? ""} cnpj`.trim();
      const rC = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(qCnpj)}`, {
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          "accept-language": "pt-BR,pt;q=0.9",
        },
        signal: AbortSignal.timeout(8_000),
        cache: "no-store",
      });
      if (rC.ok) {
        const htmlC = await rC.text();
        const cnpjs = htmlC.match(RE_CNPJ);
        if (cnpjs?.[0]) cnpjDetectado = cnpjs[0];
      }
    } catch {
      /* opcional */
    }
  }

  return {
    plataformas: [...plataformasMap.values()].slice(0, 12),
    emails: [...emailsSet].slice(0, 5),
    cnpjDetectado,
    imagensSite: imagensSite.slice(0, 4),
  };
}
