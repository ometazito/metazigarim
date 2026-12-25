---
name: 10-design-sites-baixo-token
description: Edição cirúrgica de layout, cores, tipografia e textos em sites e modelos com consumo mínimo de tokens e visual profissional responsivo.
---

# Design de Sites & Edição Cirúrgica (Baixo Consumo de Tokens)

## Objetivo
Aplicar alterações visuais e textuais de alto impacto nos sites de clientes e modelos gastando **menos de 600 tokens por pedido**, sem reescrever o HTML inteiro.

## Protocolo Econômico de Edição
1. **Patch Estruturado Primeiro**: altere apenas variáveis de cor (`corPrincipal`, `corEscura`, `corFundo`, `corTexto`), tipografia (`fonte`), raio de borda (`raio`), CSS mínimo direcionado (`cssExtra`) e overrides pontuais de títulos/CTAs.
2. **Hierarquia Visual Clara**:
   - Primeira dobra com título objetivo (4–8 palavras), subtítulo de benefício e botão de WhatsApp de alto contraste.
   - Mobile-first real: usar `clamp()` em títulos para nunca estourar a tela do celular.
   - Contraste WCAG AA mínimo (nunca texto claro em fundo claro nem escuro em escuro).
3. **Preservar Variáveis do Sistema**: nunca quebrar `{{nome}}`, `{{cidade}}`, `{{endereco}}`, `{{foto}}`, `{{nota}}`, `{{avaliacoes}}` ou `{{whatsapp_link}}`.
4. **Sem Fotos Repetidas**: evitar clonar a mesma imagem 4 vezes em sequência; combinar 1 foto focal real com cards tipográficos limpos.
