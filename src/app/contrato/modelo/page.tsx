import { BotaoImprimir } from "@/components/botao-imprimir";
import { lerConfigApresentacao } from "@/lib/apresentacao";

export const dynamic = "force-dynamic";
export const metadata = { title: "Modelo Completo de Contrato · Metazito" };

export default async function PaginaModeloContrato({ searchParams }: { searchParams: Promise<{ plano?: string }> }) {
  const sp = await searchParams;
  const cfg = await lerConfigApresentacao();
  const planoSel = cfg.planos.find((p) => p.id === sp.plano) ?? cfg.planos[1] ?? cfg.planos[0];
  const hoje = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" }).format(new Date());

  return (
    <div className="min-h-screen bg-[#07080c] px-4 py-6 text-slate-900 print:bg-white print:p-0">
      <div className="mx-auto max-w-[880px]">
        {/* Barra superior (somente tela) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-500/35 bg-[#0e1017] px-5 py-3.5 text-slate-100 print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold uppercase tracking-wider text-orange-400">Visualizar por plano:</span>
            {cfg.planos.map((p) => (
              <a
                key={p.id}
                href={`/contrato/modelo?plano=${p.id}`}
                className={`rounded-lg px-3 py-1.5 text-[12px] font-bold transition ${
                  p.id === planoSel.id ? "bg-orange-500 text-slate-950" : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                }`}
              >
                {p.nome} ({p.preco})
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a href="/melhorias" className="rounded-xl border border-white/15 px-3.5 py-2 text-[12.5px] font-semibold text-slate-200 hover:bg-white/10">
              ← Voltar
            </a>
            <BotaoImprimir rotulo="Baixar / Imprimir PDF Completo" />
          </div>
        </div>

        {/* Documento integral do contrato */}
        <article className="overflow-hidden rounded-2xl bg-white shadow-2xl print:rounded-none print:shadow-none">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-orange-500 bg-[#07080c] px-8 py-6 text-white">
            <div className="flex items-center gap-4">
              <img src="/metazito-logo.jpg" alt={cfg.nomeEmpresa} className="h-14 w-14 rounded-xl border border-orange-500/40 object-cover" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-orange-400">CONTRATO INTEGRAL DE PRESTAÇÃO DE SERVIÇOS DIGITAIS</p>
                <h1 className="mt-1 text-[22px] font-black text-white">{cfg.nomeEmpresa}</h1>
                <p className="text-[12px] text-slate-400">{cfg.emailContato || "contato@metazito.cloud"}</p>
              </div>
            </div>
            <div className="text-right text-[12px] text-slate-300">
              <div className="font-mono text-[11px] text-orange-300">MINUTA OFICIAL REVISADA</div>
              <div className="mt-0.5">{hoje}</div>
            </div>
          </header>

          <div className="space-y-5 px-8 py-7 text-[13.5px] leading-relaxed text-slate-800">
            <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-orange-600">QUALIFICAÇÃO DAS PARTES</h2>
              <p className="mt-2">
                <strong>CONTRATADA:</strong> {cfg.nomeEmpresa}, empresa especializada em presença digital, desenvolvimento de sites e inteligência aplicada, com canal oficial de atendimento via e-mail {cfg.emailContato || "contato@metazito.cloud"} e WhatsApp comercial.
              </p>
              <p className="mt-2">
                <strong>CONTRATANTE:</strong> ___________________________________________________, inscrita no CPF/CNPJ nº _______________________, sediada em _________________________________________________________, doravante denominada simplesmente CONTRATANTE.
              </p>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 1ª — DO OBJETO E ESCOPO DO PLANO CONTRATADO</h3>
              <p className="mt-1">
                O presente contrato tem por objeto a prestação de serviços digitais na modalidade <strong>Plano {planoSel.nome} ({planoSel.preco} {planoSel.periodicidade})</strong>, compreendendo estritamente os seguintes entregáveis:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {planoSel.itens.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
              <p className="mt-2 text-[12.5px] text-slate-600">
                <strong>Parágrafo Único — Transparência de Escopo:</strong> Serviços não listados acima (como compra de mídia paga/anúncios no Google Ads ou Meta Ads, tráfego pago, produção de ensaio fotográfico presencial ou registro de marca) não integram este contrato, podendo ser contratados separadamente mediante orçamento prévio.
              </p>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 2ª — DO VALOR, PAGAMENTO (MERCADO PAGO) E EMISSÃO FISCAL</h3>
              <p className="mt-1">
                Pelos serviços contratados, a CONTRATANTE pagará o valor de <strong>{planoSel.preco} ({planoSel.periodicidade})</strong>. Os pagamentos serão realizados através de link seguro do <strong>Mercado Pago</strong>, aceitando <strong>PIX, Cartão de Crédito e Cartão de Débito</strong> (e, quando habilitado ou solicitado previamente, boleto bancário).
              </p>
              <p className="mt-1.5">
                <strong>§ 1º Emissão de Nota Fiscal:</strong> Caso a CONTRATANTE necessite de Nota Fiscal de Serviços Eletrônica (NFS-e), deverá informar os dados fiscais (Razão Social, CNPJ/CPF e endereço completo) no momento da contratação ou por WhatsApp para emissão após a compensação do pagamento.
              </p>
              <p className="mt-1.5">
                <strong>§ 2º Inadimplência:</strong> Nos planos recorrentes, atrasos superiores a 10 (dez) dias após o vencimento poderão ocasionar a suspensão temporária da hospedagem e das atualizações até a regularização, sem perda dos dados armazenados durante 30 dias.
              </p>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 3ª — PRAZOS, DEVERES DO CLIENTE E RELATÓRIOS MENSAIS</h3>
              <p className="mt-1">
                A CONTRATADA compromete-se a publicar a primeira versão do cartão digital ou site em até <strong>3 (três) dias úteis</strong> após receber as informações básicas da CONTRATANTE (nome comercial, endereço, telefone/WhatsApp, horários, fotos ou autorização de uso das fotos públicas da empresa).
              </p>
              <p className="mt-1.5">
                Nos planos <strong>Intermediário</strong> e <strong>Avançado</strong>, a CONTRATADA enviará mensalmente o relatório consolidado de acessos e cliques do site, previamente revisado e aprovado pela equipe da CONTRATADA antes do envio. No plano <strong>Avançado</strong>, a CONTRATADA entregará também orientações práticas e textos prontos elaborados internamente com suas ferramentas proprietárias, mantendo a confidencialidade dos sistemas internos da CONTRATADA.
              </p>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 4ª — VIGÊNCIA, RENOVAÇÃO E CANCELAMENTO SEM BUROCRACIA</h3>
              <p className="mt-1">
                Nos planos mensais (Básico Express, Intermediário e Avançado), o contrato vigora por prazo indeterminado ou conforme vigência acordada na proposta digital, podendo ser cancelado a qualquer momento por qualquer das partes mediante aviso formal via WhatsApp ou e-mail com <strong>15 (quinze) dias de antecedência</strong> do próximo vencimento, sem multa rescisória abusiva.
              </p>
              <p className="mt-1.5">
                Na modalidade <strong>Vitalício ({cfg.planos.find((p) => p.id === "vitalicio")?.preco ?? "R$ 790,90"} pagamento único)</strong>, após a quitação integral o site desenvolvido pertence definitivamente à CONTRATANTE sem cobrança de mensalidade obrigatória, incluindo 15 (quinze) dias de garantia para ajustes finos.
              </p>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 5ª — PROGRAMA DE INDICAÇÃO COM DESCONTO</h3>
              <p className="mt-1">
                A CONTRATANTE participa automaticamente do Programa de Indicação da {cfg.nomeEmpresa}:
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5">
                <li><strong>Planos Mensais (Básico, Intermediário e Avançado):</strong> de <strong>10% a 25% de desconto</strong> na mensalidade conforme as indicações qualificadas e fechadas.</li>
                <li><strong>Plano Vitalício:</strong> desconto especial de <strong>até 30%</strong> quando o cliente indicado fechar contrato com a {cfg.nomeEmpresa}.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 6ª — CIBERSEGURANÇA, PROTEÇÃO ANTI-INVASÃO E LGPD</h3>
              <p className="mt-1">
                A CONTRATADA adota práticas modernas de segurança da informação (arquitetura estática isolada, certificado SSL/HTTPS obrigatório, cabeçalhos Content-Security-Policy anti-XSS e sanitização de código), eliminando vetores comuns de invasão presentes em plataformas com plugins desatualizados. Ambas as partes obrigam-se ao cumprimento da <strong>Lei Geral de Proteção de Dados — LGPD (Lei nº 13.709/2018)</strong>.
              </p>
            </section>

            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-slate-950">CLÁUSULA 7ª — PROPRIEDADE INTELECTUAL, VALIDADE JURÍDICA E FORO</h3>
              <p className="mt-1">
                A CONTRATANTE declara possuir direito de uso sobre logotipos, marcas e imagens enviados à CONTRATADA. Quando firmado eletronicamente pelo sistema da {cfg.nomeEmpresa}, este contrato possui plena validade jurídica nos termos da <strong>MP nº 2.200-2/2001</strong> e da <strong>Lei nº 14.063/2020</strong> (com registro de IP, data/hora e hash criptográfico SHA-256). Fica eleito o foro da comarca da CONTRATADA para resolução de eventuais litígios.
              </p>
            </section>

            <section className="grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div className="text-center">
                <div className="mx-auto mt-8 w-64 border-b border-slate-400" />
                <p className="mt-2 font-bold text-slate-900">{cfg.nomeEmpresa}</p>
                <p className="text-[11.5px] text-slate-500">CONTRATADA</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mt-8 w-64 border-b border-slate-400" />
                <p className="mt-2 font-bold text-slate-900">CONTRATANTE</p>
                <p className="text-[11.5px] text-slate-500">Nome / CPF ou CNPJ</p>
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
