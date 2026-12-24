"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { LeadIntel } from "@/lib/inteligencia";

type Props = {
  leads: LeadIntel[];
  cidades: string[];
  totalBuscas: number;
};

type ColunaOrdenacao = "regiao" | "total" | "quentes" | "scoreMedio" | "semSitePct" | "comWa";

const TEMP_COR = {
  quente: "#ef4444",
  morno: "#f59e0b",
  frio: "#64748b",
} as const;

const fmtNum = (n: number) => n.toLocaleString("pt-BR");

export function PainelInteligencia({ leads, cidades, totalBuscas }: Props) {
  const [cidade, setCidade] = useState("");
  const [ticket, setTicket] = useState(800);
  const [ordenarPor, setOrdenarPor] = useState<ColunaOrdenacao>("quentes");
  const [hoverLead, setHoverLead] = useState<LeadIntel | null>(null);

  const filtrados = useMemo(
    () => (cidade ? leads.filter((l) => l.cidade === cidade) : leads),
    [leads, cidade],
  );

  const stats = useMemo(() => {
    const n = filtrados.length || 1;
    const quentes = filtrados.filter((l) => l.temperatura === "quente");
    const mornos = filtrados.filter((l) => l.temperatura === "morno");
    const semSite = filtrados.filter((l) => l.tipoSite !== "próprio");
    const semInsta = filtrados.filter((l) => l.lacunas.includes("Sem Instagram"));
    const reputacao = filtrados.filter((l) => l.lacunas.includes("Nota baixa") || l.lacunas.includes("Nota mediana"));

    // Histograma 0-100 em 10 faixas
    const faixas = Array.from({ length: 10 }, (_, i) => ({ faixa: i, qtd: 0 }));
    for (const l of filtrados) {
      faixas[Math.min(9, Math.floor(l.score / 10))]!.qtd++;
    }

    // Lacunas do mercado
    const mapaLacunas = new Map<string, number>();
    for (const l of filtrados) {
      for (const lac of l.lacunas) {
        mapaLacunas.set(lac, (mapaLacunas.get(lac) ?? 0) + 1);
      }
    }
    const lacunas = [...mapaLacunas.entries()]
      .map(([nome, qtd]) => ({ nome, qtd, pct: Math.round((100 * qtd) / n) }))
      .sort((a, b) => b.qtd - a.qtd)
      .slice(0, 8);

    // Top categorias
    const mapaCat = new Map<string, { qtd: number; quentes: number }>();
    for (const l of filtrados) {
      const k = l.categoria?.trim() || "Sem categoria";
      const cur = mapaCat.get(k) ?? { qtd: 0, quentes: 0 };
      cur.qtd++;
      if (l.temperatura === "quente") cur.quentes++;
      mapaCat.set(k, cur);
    }
    const categorias = [...mapaCat.entries()]
      .map(([nome, d]) => ({ nome, ...d }))
      .sort((a, b) => b.qtd - a.qtd)
      .slice(0, 8);

    // Ranking por bairro/cidade
    const mapaReg = new Map<
      string,
      { regiao: string; total: number; quentes: number; somaScore: number; semSite: number; comWa: number }
    >();
    for (const l of filtrados) {
      const reg = l.bairro || l.cidade || "Sem região";
      const cur = mapaReg.get(reg) ?? { regiao: reg, total: 0, quentes: 0, somaScore: 0, semSite: 0, comWa: 0 };
      cur.total++;
      cur.somaScore += l.score;
      if (l.temperatura === "quente") cur.quentes++;
      if (l.tipoSite !== "próprio") cur.semSite++;
      if (l.whatsapp) cur.comWa++;
      mapaReg.set(reg, cur);
    }
    const regioes = [...mapaReg.values()].map((r) => ({
      ...r,
      scoreMedio: Math.round(r.somaScore / r.total),
      semSitePct: Math.round((100 * r.semSite) / r.total),
    }));

    regioes.sort((a, b) =>
      ordenarPor === "regiao"
        ? a.regiao.localeCompare(b.regiao)
        : (b[ordenarPor] - a[ordenarPor]) || b.total - a.total,
    );

    const comAvaliacoes = filtrados.filter((l) => l.avaliacoes > 0 && l.nota !== null);

    return {
      total: filtrados.length,
      quentes: quentes.length,
      mornos: mornos.length,
      semSitePct: Math.round((100 * semSite.length) / n),
      semInsta: semInsta.length,
      reputacao: reputacao.length,
      potencial: quentes.length * ticket,
      faixas,
      lacunas,
      categorias,
      regioes,
      comAvaliacoes,
    };
  }, [filtrados, ticket, ordenarPor]);

  if (!leads.length) {
    return (
      <div className="caixa p-8 text-center">
        <h2 className="text-[18px] font-semibold">Sem dados regionais ainda</h2>
        <p className="mt-1 text-[14px] text-tinta-3">
          Rode uma busca no Rastro para gerar o mapa de inteligência, lacunas do mercado e ranking de regiões.
        </p>
        <Link href="/rastro" className="btn btn-acao mt-4">
          Ir para o Rastro
        </Link>
      </div>
    );
  }

  // Escala do gráfico de dispersão (Avaliações × Nota)
  const SW = 760;
  const SH = 320;
  const pad = 42;
  const maxR = Math.max(120, ...stats.comAvaliacoes.map((l) => l.avaliacoes)) * 1.15;
  const minNota = Math.min(4, Math.floor(Math.min(5, ...stats.comAvaliacoes.map((l) => l.nota ?? 5)) * 2) / 2);
  const maxNota = 5.05;
  const lx = (v: number) => pad + ((SW - pad - 16) * Math.log10(Math.max(1, v))) / Math.log10(maxR);
  const ly = (v: number) => 36 + ((SH - 74) * (maxNota - Math.max(minNota, v))) / (maxNota - minNota);
  const mx = lx(100);
  const my = ly(4.3);
  const maxFaixa = Math.max(1, ...stats.faixas.map((f) => f.qtd));
  const maxLacuna = Math.max(1, ...stats.lacunas.map((l) => l.qtd));
  const maxCat = Math.max(1, ...stats.categorias.map((c) => c.qtd));

  return (
    <div className="flex flex-col gap-6">
      {/* Filtros superiores */}
      <div className="caixa flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-[13px] font-medium text-tinta-2">
            Região:
            <select value={cidade} onChange={(e) => setCidade(e.target.value)} className="campo h-9 text-[13px]">
              <option value="">Todas as cidades ({leads.length})</option>
              {cidades.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-[13px] font-medium text-tinta-2">
            Ticket médio (R$):
            <input
              type="number"
              min={100}
              step={100}
              value={ticket}
              onChange={(e) => setTicket(Math.max(100, Number(e.target.value) || 800))}
              className="campo num h-9 w-28 text-[13px]"
            />
          </label>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-tinta-3">
          <span>{totalBuscas} buscas registradas</span>
          <span>·</span>
          <Link href="/leads" className="link font-semibold">
            Ver todos os leads →
          </Link>
        </div>
      </div>

      {/* Resumo de oportunidade */}
      <section className="caixa grid gap-5 p-5 sm:grid-cols-[200px_1fr] sm:items-center sm:p-6">
        <div className="flex flex-col items-start border-b border-linha pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5">
          <span className="num text-[44px] font-bold leading-none text-acao">{stats.quentes}</span>
          <span className="mt-1.5 text-[12px] font-semibold uppercase tracking-wider text-tinta-3">Leads quentes (≥ 65)</span>
          <span className="mt-1 text-[12px] text-tinta-3">
            de {stats.total} analisados · {stats.mornos} mornos
          </span>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-xl bg-rebaixo/50 p-3.5">
            <strong className="num block text-[22px] text-tinta">{stats.semSitePct}%</strong>
            <span className="text-[12px] text-tinta-3">não têm site próprio: forte demanda de site/landing</span>
          </li>
          <li className="rounded-xl bg-rebaixo/50 p-3.5">
            <strong className="num block text-[22px] text-tinta">{stats.semInsta}</strong>
            <span className="text-[12px] text-tinta-3">sem Instagram vinculado ao perfil</span>
          </li>
          <li className="rounded-xl bg-rebaixo/50 p-3.5">
            <strong className="num block text-[22px] text-tinta">{stats.reputacao}</strong>
            <span className="text-[12px] text-tinta-3">precisam de gestão de reputação / nota</span>
          </li>
          <li className="rounded-xl bg-rebaixo/50 p-3.5">
            <strong className="num block text-[22px] text-ok">R$ {fmtNum(stats.potencial)}</strong>
            <span className="text-[12px] text-tinta-3">potencial fechando os quentes a R$ {fmtNum(ticket)}</span>
          </li>
        </ul>
      </section>

      {/* Linha 1 de gráficos: Distribuição de score + Lacunas do mercado */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="caixa p-5">
          <h2 className="text-[17px] font-semibold">Distribuição de score</h2>
          <p className="mt-0.5 text-[13px] text-tinta-3">A partir de 65 o lead é quente (atrativo para fechar); de 45 a 64, morno.</p>
          <svg viewBox="0 0 520 185" className="mt-4 w-full">
            {[0, 0.5, 1].map((g) => (
              <line key={g} x1={0} x2={520} y1={155 - 135 * g} y2={155 - 135 * g} stroke="currentColor" strokeOpacity={0.08} />
            ))}
            {stats.faixas.map((f) => {
              const w = 44;
              const x = f.faixa * 52 + 4;
              const h = f.qtd ? Math.max(6, (130 * f.qtd) / maxFaixa) : 0;
              const cor = f.faixa >= 7 ? TEMP_COR.quente : f.faixa >= 5 ? TEMP_COR.morno : TEMP_COR.frio;
              return (
                <g key={f.faixa}>
                  <rect x={x} y={155 - h} width={w} height={h} rx={5} fill={cor} opacity={0.9} />
                  {f.qtd > 0 && (
                    <text x={x + w / 2} y={149 - h} textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
                      {f.qtd}
                    </text>
                  )}
                  <text x={x + w / 2} y={174} textAnchor="middle" fontSize="11" fill="currentColor" opacity={0.55}>
                    {f.faixa * 10}
                  </text>
                </g>
              );
            })}
          </svg>
        </section>

        <section className="caixa p-5">
          <h2 className="text-[17px] font-semibold">Lacunas do mercado</h2>
          <p className="mt-0.5 text-[13px] text-tinta-3">O que mais falta nesses negócios. Clique numa barra para filtrar em Leads.</p>
          <div className="mt-4 flex flex-col gap-2.5">
            {stats.lacunas.map((lac) => (
              <Link
                key={lac.nome}
                href={`/leads?lacuna=${encodeURIComponent(lac.nome)}`}
                className="group grid grid-cols-[155px_1fr_52px] items-center gap-3 text-[13px] hover:opacity-90"
              >
                <span className="truncate text-tinta-2 group-hover:text-tinta">{lac.nome}</span>
                <span className="h-3 overflow-hidden rounded-full bg-rebaixo">
                  <span className="block h-full rounded-full bg-alerta" style={{ width: `${Math.max(4, (100 * lac.qtd) / maxLacuna)}%` }} />
                </span>
                <span className="num text-right font-semibold text-tinta">{lac.pct}%</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Mapa de Oportunidade: Avaliações x Nota */}
      <section className="caixa p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[17px] font-semibold">Mapa de oportunidade · avaliações × nota</h2>
            <p className="mt-0.5 text-[13px] text-tinta-3">
              Cada ponto é um negócio colorido pela temperatura (🔥 quente · morno · frio). Passe o mouse para ver detalhes ou clique para abrir.
            </p>
          </div>
          {hoverLead && (
            <div className="rounded-xl border border-linha bg-rebaixo/70 px-3 py-1.5 text-[12px]">
              <strong>{hoverLead.nome}</strong> · ★ {hoverLead.nota?.toFixed(1)} · {hoverLead.avaliacoes} aval. · score {hoverLead.score}
            </div>
          )}
        </div>

        <svg viewBox={`0 0 ${SW} ${SH}`} className="mt-4 w-full">
          <rect x={mx} y={36} width={SW - mx - 16} height={my - 36} fill="#22c55e" fillOpacity={0.05} />
          <rect x={pad} y={36} width={mx - pad} height={my - 36} fill="#eab308" fillOpacity={0.06} />
          <rect x={mx} y={my} width={SW - mx - 16} height={SH - 38 - my} fill="#ef4444" fillOpacity={0.06} />
          <line x1={mx} x2={mx} y1={36} y2={SH - 38} stroke="currentColor" strokeOpacity={0.18} strokeDasharray="4 4" />
          <line x1={pad} x2={SW - 16} y1={my} y2={my} stroke="currentColor" strokeOpacity={0.18} strokeDasharray="4 4" />

          <text x={pad + 4} y={18} fontSize="11" fontWeight="700" fill="#d97706">
            JOIAS ESCONDIDAS · nota boa, pouca visibilidade
          </text>
          <text x={SW - 16} y={18} textAnchor="end" fontSize="11" fontWeight="700" fill="#16a34a">
            GIGANTES · fluxo alto, pagam bem
          </text>
          <text x={SW - 16} y={SH - 6} textAnchor="end" fontSize="11" fontWeight="700" fill="#ef4444">
            REPUTAÇÃO EM RISCO · muito movimento, nota baixa
          </text>
          <text x={pad + 4} y={SH - 6} fontSize="11" fill="currentColor" opacity={0.55}>
            INICIANTES
          </text>

          {[minNota, (minNota + 5) / 2, 5].map((v) => (
            <g key={v}>
              <text x={pad - 8} y={ly(v) + 4} textAnchor="end" fontSize="11" fill="currentColor" opacity={0.55}>
                {v.toFixed(1)}
              </text>
              <line x1={pad} x2={SW - 16} y1={ly(v)} y2={ly(v)} stroke="currentColor" strokeOpacity={0.06} />
            </g>
          ))}

          {[1, 10, 100, 1000, 10000]
            .filter((v) => v < maxR)
            .map((v) => (
              <text key={v} x={lx(v)} y={SH - 22} textAnchor="middle" fontSize="11" fill="currentColor" opacity={0.55}>
                {fmtNum(v)}
              </text>
            ))}

          {stats.comAvaliacoes.map((l) => (
            <a key={l.id} href={l.negocioId ? `/negocios/${l.negocioId}` : `/diagnostico/${l.id}`} target={l.negocioId ? undefined : "_blank"}>
              <circle
                cx={lx(l.avaliacoes)}
                cy={ly(l.nota ?? 4)}
                r={4.5 + l.score / 22}
                fill={TEMP_COR[l.temperatura]}
                fillOpacity={0.88}
                stroke="#ffffff"
                strokeWidth={1.5}
                className="cursor-pointer transition-opacity hover:opacity-100"
                onMouseEnter={() => setHoverLead(l)}
                onMouseLeave={() => setHoverLead(null)}
              />
            </a>
          ))}
        </svg>
      </section>

      {/* Linha 2: Categorias + Ranking de bairros/regiões */}
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <section className="caixa p-5">
          <h2 className="text-[17px] font-semibold">Top categorias</h2>
          <p className="mt-0.5 text-[13px] text-tinta-3">Nichos mais presentes nas suas buscas.</p>
          <div className="mt-4 flex flex-col gap-2.5">
            {stats.categorias.map((c) => (
              <div key={c.nome} className="grid grid-cols-[150px_1fr_56px] items-center gap-3 text-[13px]">
                <span className="truncate text-tinta-2" title={c.nome}>
                  {c.nome}
                </span>
                <span className="h-3 overflow-hidden rounded-full bg-rebaixo">
                  <span className="block h-full rounded-full bg-acao" style={{ width: `${Math.max(4, (100 * c.qtd) / maxCat)}%` }} />
                </span>
                <span className="num text-right text-tinta-2">{c.qtd}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="caixa overflow-hidden">
          <div className="border-b border-linha px-5 py-4">
            <h2 className="text-[17px] font-semibold">Ranking de regiões / bairros</h2>
            <p className="mt-0.5 text-[13px] text-tinta-3">Onde vale mais a pena prospectar. Clique nos títulos para ordenar.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="tabela">
              <thead>
                <tr>
                  {(
                    [
                      ["regiao", "Região"],
                      ["total", "Leads"],
                      ["quentes", "Quentes"],
                      ["scoreMedio", "Score"],
                      ["semSitePct", "Sem site"],
                      ["comWa", "WhatsApp"],
                    ] as [ColunaOrdenacao, string][]
                  ).map(([col, rot]) => (
                    <th key={col}>
                      <button
                        type="button"
                        onClick={() => setOrdenarPor(col)}
                        className={`font-semibold hover:text-tinta ${ordenarPor === col ? "text-acao" : ""}`}
                      >
                        {rot} {ordenarPor === col ? "↓" : ""}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats.regioes.slice(0, 25).map((r) => (
                  <tr key={r.regiao}>
                    <td className="font-medium">
                      <Link href={`/leads?q=${encodeURIComponent(r.regiao)}`} className="hover:underline">
                        {r.regiao}
                      </Link>
                    </td>
                    <td className="num">{r.total}</td>
                    <td className="num font-semibold text-erro">{r.quentes}</td>
                    <td className="num">{r.scoreMedio}</td>
                    <td className="num">{r.semSitePct}%</td>
                    <td className="num">{r.comWa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
