---
name: 09-ciberseguranca-owasp-blindagem
description: Protocolo de cibersegurança OWASP, proteção anti-invasão, sanitização XSS/CSP, LGPD e blindagem de sites de clientes da Metazito.
---

# Cibersegurança & Blindagem Anti-Invasão (Metazito)

## Regra de Ouro
Todo site ou cartão digital entregue pela Metazito deve permanecer imune a invasões comuns (XSS, defacement, injeção de scripts, sequestro de formulários e vazamento de dados).

## Checklist Obrigatório em Toda Alteração HTML/CSS
1. **Nunca inserir scripts externos suspeitos ou `eval()`**: sites de clientes funcionam em HTML5 + CSS3 estático isolado.
2. **Bloquear XSS**: nunca gerar atributos inline `onclick=`, `onerror=`, `onload=`, `javascript:` em links ou `<iframe>` de terceiros não confiáveis.
3. **Cabeçalhos de Blindagem Ativos**:
   - `Content-Security-Policy` com `sandbox` e `object-src 'none'`, `base-uri 'none'`
   - `Strict-Transport-Security` (HTTPS forçado)
   - `X-Content-Type-Options: nosniff` e `X-Frame-Options: SAMEORIGIN`
4. **Zero Superfície de Ataque de Plugins**: diferente de sites WordPress com dezenas de plugins vulneráveis e telas `/wp-admin`, páginas estáticas geradas pela Metazito não possuem painel exposto nem banco de dados público.
5. **Privacidade e LGPD**: coletar apenas o necessário e nunca expor chaves de API, tokens, senhas ou dados pessoais sensíveis no HTML público.
