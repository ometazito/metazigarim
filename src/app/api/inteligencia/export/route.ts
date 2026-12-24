import { carregarLeadsInteligencia } from "@/lib/inteligencia";
import { usuarioAtual } from "@/lib/sessao";

export const dynamic = "force-dynamic";

const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET() {
  if (!(await usuarioAtual())) {
    return new Response("Não autorizado", { status: 401 });
  }
  const { leads } = await carregarLeadsInteligencia();
  const cabecalho = [
    "Nome",
    "Score",
    "Temperatura",
    "Categoria",
    "Cidade",
    "Bairro",
    "WhatsApp",
    "Telefone",
    "Site",
    "TipoSite",
    "Instagram",
    "Nota",
    "Avaliacoes",
    "Etapa",
    "Lacunas",
    "Maps",
  ];
  const linhas = [
    cabecalho.join(","),
    ...leads.map((l) =>
      [
        l.nome,
        l.score,
        l.temperatura,
        l.categoria ?? "",
        l.cidade ?? "",
        l.bairro ?? "",
        l.whatsapp ?? "",
        l.telefone ?? "",
        l.site ?? "",
        l.tipoSite,
        l.instagram ?? "",
        l.nota ?? "",
        l.avaliacoes,
        l.etapa ?? "fora da esteira",
        l.lacunas.join(" | "),
        l.linkMaps ?? "",
      ]
        .map(csvCell)
        .join(","),
    ),
  ];

  return new Response(`\uFEFF${linhas.join("\n")}`, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="leads-garimpo.csv"`,
      "cache-control": "no-store",
    },
  });
}
