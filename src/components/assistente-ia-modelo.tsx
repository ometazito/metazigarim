"use client";

import { Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const EXEMPLOS = [
  "Deixa o fundo dark luxo com detalhes dourados e fonte elegante",
  "Muda para estilo claro clean azul confiança com botões arredondados",
  "Destaca mais o título principal e deixa o visual mais compacto",
];

export function AssistenteIaModelo({ modeloId }: { modeloId: string }) {
  const router = useRouter();
  const [instrucao, setInstrucao] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [feedback, setFeedback] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);

  async function aplicar(e?: React.FormEvent) {
    e?.preventDefault();
    if (!instrucao.trim() || carregando) return;
    setCarregando(true);
    setFeedback(null);
    try {
      const r = await fetch("/api/estudio/ia-editar", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ modo: "modelo", modeloId, instrucao: instrucao.trim() }),
      });
      const j = (await r.json()) as { ok?: boolean; resumo?: string; tokensUsados?: number; erro?: string };
      if (!r.ok || !j.ok) {
        setFeedback({ tipo: "erro", texto: j.erro || "Não foi possível aplicar o ajuste." });
        return;
      }
      const infoToken = j.tokensUsados ? ` (${j.tokensUsados} tokens)` : " (0 tokens)";
      setFeedback({ tipo: "ok", texto: `${j.resumo || "Modelo atualizado!"}${infoToken}` });
      setInstrucao("");
      router.refresh();
    } catch {
      setFeedback({ tipo: "erro", texto: "Falha de conexão ao aplicar alteração." });
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="caixa border-acao/35 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold">
          <Sparkles className="h-4 w-4 text-acao" /> Pedir alteração à IA neste modelo (baixo consumo)
        </h2>
        <span className="selo">Econômico</span>
      </div>
      <p className="mt-1 text-[12.5px] text-tinta-3">
        Escreva o que deseja mudar nas cores, fonte, espaçamento ou título — aplicamos um patch cirúrgico mantendo todas as variáveis intactas.
      </p>

      <form onSubmit={aplicar} className="mt-3 flex flex-col gap-2.5 sm:flex-row">
        <input
          value={instrucao}
          onChange={(e) => setInstrucao(e.target.value)}
          placeholder="Ex.: Deixa o visual dark elegante dourado e arredonda os botões..."
          className="campo flex-1 text-[13px]"
        />
        <button type="submit" disabled={carregando || !instrucao.trim()} className="btn btn-acao btn-sm shrink-0">
          {carregando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {carregando ? "Aplicando..." : "Alterar com IA"}
        </button>
      </form>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {EXEMPLOS.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setInstrucao(ex)}
            className="rounded-full border border-linha px-2.5 py-1 text-[11px] text-tinta-3 transition hover:border-acao/50 hover:text-tinta"
          >
            {ex}
          </button>
        ))}
      </div>

      {feedback && (
        <p className={`mt-2.5 text-[12.5px] ${feedback.tipo === "ok" ? "text-ok" : "text-erro"}`}>{feedback.texto}</p>
      )}
    </section>
  );
}
