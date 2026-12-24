import Link from "next/link";

import { BotaoImprimir } from "@/components/botao-imprimir";
import { Cabecalho } from "@/components/ui";

export const metadata = { title: "Tutorial" };

const SECOES = [
  {
    id: "fluxo",
    titulo: "1. Visão geral do fluxo diário (do zero ao fechamento)",
    passos: [
      "Comece no Rastro escolhendo um nicho e uma cidade. Ligue os filtros 'Só sem site', 'Sem Instagram' ou 'Com celular' para achar os melhores alvos.",
      "Abra Inteligência ou Leads para enxergar quais negócios têm maior score (quentes ≥ 65) e onde há mais demanda na região.",
      "Em Categorias, organize seus nichos (ex.: Dentistas, Hamburguerias, Hotelaria) e acompanhe sua meta diária de propostas (ex.: 10 por dia).",
      "Dentro do negócio na Esteira, clique em 'Pesquisar tudo' para puxar fotos reais, redes sociais, horários (seg–dom), avaliações recentes e CNPJ.",
      "Gere a prévia do site e clique em 'Alterar site' para aplicar as fotos reais, escolher uma das 18 paletas, editar textos e ativar redes sociais + botão 'Avaliar no Google'.",
      "Envie a Abordagem pronta + link da Prévia / Diagnóstico / Apresentação (PDF) pelo WhatsApp e acompanhe cliques em Rastreamento e no Relatório mensal.",
    ],
  },
  {
    id: "rastro",
    titulo: "2. Rastro, Oportunidades e Categorias",
    passos: [
      "Rastro (/rastro): faz buscas em tempo real no Google Maps (e outras fontes ligadas em Conexões). Use 'Só sem site' e 'Sem Instagram' para encontrar empresas com alta chance de compra.",
      "Oportunidades (/oportunidades): mapa de calor de tudo que já foi garimpado. Clique num ponto para usar 'Garimpar ao redor' (raio de 5 a 50 km).",
      "Categorias (/categorias): crie filtros personalizados por nicho com palavras-chave e meta diária de propostas. Permite filtrar rapidamente quem já foi contatado e quem ainda falta abordar.",
    ],
  },
  {
    id: "comercial",
    titulo: "3. Leads, Inteligência, Conversas e Travas",
    passos: [
      "Leads (/leads): lista completa de todos os contatos com score 0–100, temperatura (quente/morno/frio), fluxo estimado, filtro por lacuna e botão de exportar CSV.",
      "Inteligência (/inteligencia): painel estratégico com potencial de faturamento, distribuição de score, lacunas do mercado, mapa Avaliações × Nota (Joias Escondidas, Gigantes, Reputação em Risco) e ranking de bairros.",
      "Conversas (/conversas): central de WhatsApp (API oficial da Meta ou Baileys por QR code) com transcrição de áudio, resposta por voz e IA.",
      "Travas (/travas): define limites diários, horário comercial, modo teste e teto de gasto para manter sua conta segura.",
    ],
  },
  {
    id: "perfil-negocio",
    titulo: "4. Perfil do Negócio, Pesquisa Completa e CNPJ",
    passos: [
      "Botão 'Pesquisar tudo': varre Google Maps + site oficial + web aberta para encontrar Instagram, Facebook, TikTok, YouTube, LinkedIn, e-mails, horários de atendimento (seg–dom), avaliações recentes e fotos reais (sem duplicar fotos repetidas na galeria).",
      "Dados da empresa (CNPJ): quando o CNPJ é encontrado automaticamente ou digitado no campo, o sistema consulta a Receita Federal gratuitamente (Razão Social, Situação, Porte, Abertura, Capital Social, CNAE e Sócios).",
      "Botão 'Notas': registre rapidamente detalhes da conversa, promessas e datas de retorno.",
      "Abordagem pronta: mensagem personalizada gerada com os dados e link do cliente, pronta para copiar ou abrir direto no WhatsApp.",
    ],
  },
  {
    id: "alterar-site",
    titulo: "5. Editor Visual 'Alterar site' e Prévias",
    passos: [
      "Aba Fotos: puxe fotos do Google Maps ou suba fotos enviadas pelo cliente no WhatsApp. Escolha o espaço da foto no site e clique numa imagem da galeria (ou clique em 'Aplicar todas').",
      "Aba Textos: altere nome, telefone, endereço, qualquer título/parágrafo da página e use 'Aplicar depoimentos' para usar avaliações reais do Google Maps.",
      "Aba Cores: escolha uma das 18 paletas prontas ou ajuste cor principal, escura, fundo, texto, fonte e formato dos botões. No celular, os títulos se adaptam automaticamente sem cortar.",
      "Aba Redes: preencha Instagram, Facebook, TikTok, YouTube, LinkedIn e o link de 'Avaliar no Google' para transformar o site num cartão de visita digital completo. Todos os sites levam a assinatura oficial 'Site criado por Metazito'.",
    ],
  },
  {
    id: "pdfs",
    titulo: "6. Diagnóstico, Apresentação Comercial e Relatório Mensal (PDF)",
    passos: [
      "Diagnóstico (/diagnostico/[id]): raio-x completo do que o cliente já tem e o que falta implementar no Google, site, Instagram e buscas por IA, com comparativo regional. Clique em 'Salvar PDF / Imprimir'.",
      "Apresentação (/apresentacao): configure o perfil da Metazito e os 4 planos de preço (Básico, Intermediário, Avançado e Vitalício). Gere uma proposta comercial personalizada em PDF para qualquer cliente.",
      "Relatório mensal (/relatorio/[id]): resumo mensal real com quantidade de acessos, cliques totais, cliques no WhatsApp/contato, dispositivo (celular/PC) e mensagem pronta para copiar e enviar no fim do mês provando que o site gera resultados.",
    ],
  },
  {
    id: "atualizacoes",
    titulo: "7. Como atualizar o sistema na Hostinger sem perder nada",
    passos: [
      "Seu código vive no fork GitHub ometazito/metazigarim e seus dados (banco SQLite, fotos, sessões) ficam protegidos nos volumes Docker da Hostinger.",
      "Quando sair versão nova oficial do Garimpo: abra o repositório no GitHub → clique em 'Sync fork' → aguarde o build ficar verde na aba Actions (~2 min).",
      "No Gerenciador Docker da Hostinger, clique nos 3 pontinhos do projeto garimpo → 'Atualizar'. Em segundos o sistema reinicia atualizado mantendo todas as funções exclusivas e seus dados intactos.",
    ],
  },
];

export default function TutorialPage() {
  return (
    <>
      <Cabecalho
        sobre="Sistema"
        titulo="Tutorial completo"
        sub="Guia passo a passo de todas as funções do sistema. Você também pode salvar este manual inteiro em PDF."
        acoes={<BotaoImprimir />}
      />

      <nav className="caixa mb-6 flex flex-wrap gap-2 p-4 print:hidden" aria-label="Índice do tutorial">
        {SECOES.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full border border-linha bg-rebaixo/40 px-3 py-1 text-[12px] font-semibold text-tinta-2 hover:border-acao hover:text-acao">
            {s.titulo}
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-5">
        {SECOES.map((sec) => (
          <section key={sec.id} id={sec.id} className="caixa p-5 sm:p-6">
            <h2 className="text-[19px] font-semibold text-tinta">{sec.titulo}</h2>
            <ol className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-tinta-2">
              {sec.passos.map((passo, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-acao-suave text-[12px] font-bold text-acao">
                    {idx + 1}
                  </span>
                  <span>{passo}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <div className="caixa flex flex-wrap items-center justify-between gap-3 p-5 print:hidden">
          <div>
            <p className="font-semibold">Pronto para começar?</p>
            <p className="text-[13px] text-tinta-3">Acesse o Rastro ou configure seus planos na aba Apresentação.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/rastro" className="btn btn-acao btn-sm">
              Abrir Rastro
            </Link>
            <Link href="/apresentacao" className="btn btn-linha btn-sm">
              Configurar Apresentação
            </Link>
            <Link href="/categorias" className="btn btn-linha btn-sm">
              Abrir Categorias
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
