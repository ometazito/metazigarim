export function sanitizarHtmlCliente(html: string): string {
  return String(html ?? "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<(iframe|object|embed|applet|base|meta[^>]+http-equiv=["']?refresh)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<(iframe|object|embed|applet|base)\b[^>]*\/?>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src|action)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html):[\s\S]*?\2/gi, '$1="#"');
}

/**
 * Prévias e modelos são HTML de terceiros servidos no mesmo domínio do painel.
 * Blindagem de cibersegurança:
 * - "sandbox" isola a origem (nenhum script acessa cookies ou API do painel)
 * - CSP bloqueia object/base/inline-eval e uploads maliciosos
 * - Cabeçalhos anti-sniffing, anti-clickjacking e Permissions-Policy
 */
export function respostaHtmlIsolada(html: string, status = 200) {
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy":
        "sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation; object-src 'none'; base-uri 'none'; frame-ancestors 'self'",
      "x-content-type-options": "nosniff",
      "x-frame-options": "SAMEORIGIN",
      "referrer-policy": "no-referrer",
      "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
      "cross-origin-opener-policy": "same-origin",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

export const paginaSimples = (titulo: string, texto: string) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 system-ui,sans-serif;background:#f1f2ee;color:#121513}main{max-width:420px;padding:24px;text-align:center}h1{font-size:22px;margin:0 0 8px}p{color:#69716b;margin:0}</style></head><body><main><h1>${titulo}</h1><p>${texto}</p></main></body></html>`;
