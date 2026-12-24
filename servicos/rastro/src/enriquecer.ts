/**
 * Enriquecimento de um negócio pelo Google Maps: abre a ficha do lugar no Chromium
 * e extrai fotos reais em alta resolução, horários, descrição e avaliações.
 */
import type { Page } from "playwright";
import { mapsBrowser } from "./maps/browser-manager";
import { acceptNormalConsent, actionRequiredReason } from "./maps/selectors";
import { MapsActionRequired } from "./maps/types";

export type EnriquecerInput = {
  sessionId: string;
  nome: string;
  cidade?: string | null;
  linkMaps?: string | null;
  maxFotos?: number;
};

export type AvaliacaoExtraida = {
  autor: string;
  nota: number | null;
  texto: string;
  tempo: string | null;
};

export type EnriquecerResultado = {
  fotos: string[];
  horarios: string[];
  sobre: string | null;
  avaliacoes: AvaliacaoExtraida[];
};

function melhorarResolucaoFoto(url: string): string | null {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  if (!/(googleusercontent\.com|ggpht\.com|streetviewpixels-pa\.googleapis\.com)/i.test(url)) return null;
  // Ignora avatares minúsculos de autores de avaliação (normalmente w36-h36 ou s40)
  if (/[=/](?:w|s)(?:16|24|32|36|40|44|48|56|64)\b/i.test(url)) return null;
  if (/lh3\.googleusercontent\.com\/a[-/]/i.test(url)) return null;
  // Sobe resolução das fotos do lugar para 1200px
  const limpa = url.replace(/=w\d+-h\d+[^"'&\s]*/i, "=w1200-h900-k-no").replace(/=s\d+[^"'&\s]*/i, "=s1200");
  return limpa;
}

async function coletarUrlsFotos(page: Page, limite: number): Promise<string[]> {
  const encontradas = new Set<string>();
  const puxar = async () => {
    const urls = await page.evaluate(() => {
      const lista: string[] = [];
      for (const img of Array.from(document.querySelectorAll("img"))) {
        const s = img.getAttribute("src") || "";
        if (s.startsWith("http")) lista.push(s);
      }
      for (const el of Array.from(document.querySelectorAll('[style*="background-image"]'))) {
        const bg = (el as HTMLElement).style.backgroundImage || "";
        const m = bg.match(/url\(["']?(https?:[^"')]+)["']?\)/i);
        if (m?.[1]) lista.push(m[1]);
      }
      return lista;
    }).catch(() => [] as string[]);

    for (const u of urls) {
      const hd = melhorarResolucaoFoto(u);
      if (hd) encontradas.add(hd);
      if (encontradas.size >= limite) break;
    }
  };

  await puxar();

  // Tenta abrir o painel de fotos (botão da foto de capa) para coletar mais imagens reais do local
  if (encontradas.size < limite) {
    const botaoFoto = page
      .locator('button[jsaction*="heroHeaderImage"], button[aria-label*="Foto" i], button[aria-label*="Photo" i]')
      .first();
    if (await botaoFoto.isVisible({ timeout: 2_000 }).catch(() => false)) {
      await botaoFoto.click({ timeout: 3_000 }).catch(() => undefined);
      await page.waitForTimeout(1_800);
      await puxar();
      // Rola um pouco a grade de fotos se houver
      await page.mouse.wheel(0, 900).catch(() => undefined);
      await page.waitForTimeout(1_000);
      await puxar();
      // Volta para a ficha principal do negócio
      const voltar = page.locator('button[aria-label*="Voltar" i], button[aria-label*="Back" i]').first();
      if (await voltar.isVisible({ timeout: 1_500 }).catch(() => false)) {
        await voltar.click({ timeout: 2_000 }).catch(() => undefined);
        await page.waitForTimeout(1_000);
      }
    }
  }

  return [...encontradas].slice(0, limite);
}

async function coletarHorariosESobre(page: Page): Promise<{ horarios: string[]; sobre: string | null }> {
  // Tenta expandir a tabela de horários clicando no bloco de horário se existir
  const btnHorario = page.locator('button[data-item-id="oh"], div[aria-label*="Horário" i], button[aria-label*="Horário" i]').first();
  if (await btnHorario.isVisible({ timeout: 1_500 }).catch(() => false)) {
    await btnHorario.click({ timeout: 2_000 }).catch(() => undefined);
    await page.waitForTimeout(600);
  }

  const dados = await page.evaluate(() => {
    const horarios: string[] = [];
    for (const tr of Array.from(document.querySelectorAll("table tr"))) {
      const texto = (tr.textContent || "").replace(/\s+/g, " ").trim();
      if (/(segunda|terça|quarta|quinta|sexta|sábado|domingo|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i.test(texto) && texto.length < 120) {
        if (!horarios.includes(texto)) horarios.push(texto);
      }
    }
    // Se não abriu tabela, tenta o aria-label do botão de horário
    if (!horarios.length) {
      const oh = document.querySelector('[data-item-id="oh"], [aria-label*="segunda-feira" i]');
      const label = oh?.getAttribute("aria-label") || "";
      if (label && label.length > 10) {
        for (const parte of label.split(/[.;]/).map((s) => s.trim()).filter(Boolean)) {
          if (parte.length < 100 && !/ocultar|mostrar|copiar/i.test(parte)) horarios.push(parte);
        }
      }
    }

    const sobreEl =
      document.querySelector('div[class*="PYvSYb"]') ||
      document.querySelector('button[aria-label*="Sobre" i] ~ div') ||
      document.querySelector('div[aria-label*="Descrição" i]');
    const sobre = sobreEl?.textContent?.replace(/\s+/g, " ").trim() || null;
    return { horarios: horarios.slice(0, 7), sobre: sobre && sobre.length >= 12 ? sobre.slice(0, 400) : null };
  }).catch(() => ({ horarios: [] as string[], sobre: null as string | null }));

  return dados;
}

async function coletarAvaliacoes(page: Page): Promise<AvaliacaoExtraida[]> {
  const abaAvaliacoes = page
    .locator('button[role="tab"]:has-text("Avaliações"), button[role="tab"]:has-text("Reviews"), button[aria-label*="Avaliações" i]')
    .first();
  if (!(await abaAvaliacoes.isVisible({ timeout: 2_000 }).catch(() => false))) return [];

  await abaAvaliacoes.click({ timeout: 3_000 }).catch(() => undefined);
  await page.waitForTimeout(1_800);

  // Expande botões "Mais" nas avaliações
  const maisBotoes = page.locator('button[aria-label*="Ver mais" i], button:has-text("Mais")');
  const qtdMais = Math.min(5, await maisBotoes.count().catch(() => 0));
  for (let i = 0; i < qtdMais; i++) {
    await maisBotoes.nth(i).click({ timeout: 800 }).catch(() => undefined);
  }
  await page.waitForTimeout(400);

  return page.evaluate(() => {
    const lista: AvaliacaoExtraida[] = [];
    const cards = Array.from(document.querySelectorAll("div[data-review-id]"));
    for (const card of cards) {
      const autor = card.querySelector("div[class*='d4r55'], button[class*='al6Kxe']")?.textContent?.trim() || "Cliente";
      const texto = card.querySelector("span[class*='wiI7pd']")?.textContent?.replace(/\s+/g, " ").trim() || "";
      if (texto.length < 15) continue;
      const tempo = card.querySelector("span[class*='rsqaWe']")?.textContent?.trim() || null;
      const estrelasAria = card.querySelector("span[role='img'][aria-label*='estrela' i], span[role='img'][aria-label*='star' i]")?.getAttribute("aria-label") || "";
      const notaMatch = estrelasAria.match(/(\d)/);
      const nota = notaMatch ? Number(notaMatch[1]) : 5;
      lista.push({ autor: autor.slice(0, 60), nota, texto: texto.slice(0, 360), tempo });
      if (lista.length >= 6) break;
    }
    return lista;
  }).catch(() => [] as AvaliacaoExtraida[]);
}

export async function enriquecerNegocio(input: EnriquecerInput): Promise<EnriquecerResultado> {
  const maxFotos = Math.min(10, Math.max(1, input.maxFotos ?? 8));
  const page = await mapsBrowser.page(input.sessionId);
  let retain = false;
  page.setDefaultTimeout(3_000);

  try {
    const alvo =
      input.linkMaps && /^https?:\/\/.*google\./i.test(input.linkMaps)
        ? input.linkMaps
        : `https://www.google.com/maps/search/${encodeURIComponent(`${input.nome} ${input.cidade ?? ""}`.trim())}?hl=pt-BR`;

    await page.goto(alvo, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await acceptNormalConsent(page);
    const reason = await actionRequiredReason(page);
    if (reason) {
      retain = true;
      throw new MapsActionRequired(reason);
    }

    await page.waitForTimeout(2_000);

    // Se abriu lista de busca em vez da ficha direta, clica no primeiro resultado
    if (!page.url().includes("/maps/place/")) {
      const primeiro = page.locator('a[href*="/maps/place/"]').first();
      if (await primeiro.isVisible({ timeout: 5_000 }).catch(() => false)) {
        await primeiro.click({ timeout: 4_000 }).catch(() => undefined);
        await page.waitForTimeout(2_500);
      }
    }

    await page.locator("h1").first().waitFor({ state: "visible", timeout: 10_000 }).catch(() => undefined);

    const fotos = await coletarUrlsFotos(page, maxFotos);
    const { horarios, sobre } = await coletarHorariosESobre(page);
    const avaliacoes = await coletarAvaliacoes(page);

    return { fotos, horarios, sobre, avaliacoes };
  } finally {
    await mapsBrowser.release(input.sessionId, page, retain);
  }
}
