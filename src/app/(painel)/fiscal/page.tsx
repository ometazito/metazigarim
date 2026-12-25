import { PainelFiscal } from "@/components/painel-fiscal";
import { Cabecalho } from "@/components/ui";
import { ativo } from "@/lib/config";
import { db } from "@/lib/db";
import { listarRegistrosFiscais, listarRelatoriosAprovacao } from "@/lib/fiscal";

export const metadata = { title: "Fiscal e pagamentos" };
export const dynamic = "force-dynamic";

const NOME_PROVEDOR: Record<string, string> = {
  mercadopago: "Mercado Pago",
  stripe: "Stripe",
  asaas: "Asaas",
  pix_manual: "Pix direto",
};

export default async function PaginaFiscal() {
  const [negocios, registros, relatorios, checkout] = await Promise.all([
    db.negocio.findMany({
      where: { etapa: { not: "DESCARTADO" } },
      orderBy: { atualizadoEm: "desc" },
      take: 150,
      select: { id: true, nome: true, cidade: true, whatsapp: true, telefone: true },
    }),
    listarRegistrosFiscais(),
    listarRelatoriosAprovacao(),
    ativo("checkout"),
  ]);

  return (
    <>
      <Cabecalho
        sobre="Dinheiro"
        titulo="Fiscal, Relatórios & Pagamentos"
        sub="Controle de pagamentos Mercado Pago (PIX, crédito e débito), solicitações de Nota Fiscal (NFS-e) ou boleto e fila de aprovação dos relatórios mensais."
      />
      <PainelFiscal
        negocios={negocios}
        registrosIniciais={registros}
        relatoriosIniciais={relatorios}
        checkoutAtivo={!!checkout}
        provedorCheckout={checkout ? NOME_PROVEDOR[checkout.id] ?? checkout.id : null}
      />
    </>
  );
}
