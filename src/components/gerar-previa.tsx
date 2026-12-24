"use client";

import { useMemo, useState } from "react";

import { Enviar } from "@/components/cliente";

type ItemModelo = { id: string; nome: string; extras: string[]; categoria?: string };

/** Escolhe o modelo (com filtro por categoria/nome) e preenche as variáveis próprias dele. */
export function CamposPrevia({ modelos }: { modelos: ItemModelo[] }) {
  const [busca, setBusca] = useState("");
  const [id, setId] = useState(modelos[0]?.id ?? "");

  const filtrados = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (!q) return modelos;
    return modelos.filter((x) => `${x.nome} ${x.categoria ?? ""}`.toLowerCase().includes(q));
  }, [modelos, busca]);

  const grupos = useMemo(() => {
    const map = new Map<string, ItemModelo[]>();
    for (const item of filtrados) {
      const cat = item.categoria || "Destaques";
      const arr = map.get(cat) ?? [];
      arr.push(item);
      map.set(cat, arr);
    }
    return [...map.entries()];
  }, [filtrados]);

  const idEfetivo = filtrados.some((x) => x.id === id) ? id : filtrados[0]?.id ?? "";
  const m = filtrados.find((x) => x.id === idEfetivo);

  if (!modelos.length) return <p className="text-[14px] text-tinta-3">Nenhum modelo ainda. Importe um em Prévias e modelos.</p>;
  return (
    <div className="flex flex-col gap-3">
      {modelos.length > 8 && (
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder={`Filtrar entre ${modelos.length} modelos ou categorias...`}
          className="campo text-[13px]"
        />
      )}
      <select name="modeloId" value={idEfetivo} onChange={(e) => setId(e.target.value)} className="campo">
        {grupos.map(([cat, lista]) => (
          <optgroup key={cat} label={`${cat} (${lista.length})`}>
            {lista.map((x) => (
              <option key={x.id} value={x.id}>
                {x.nome}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {m?.extras.map((v) => (
        <label key={v} className="block">
          <span className="mb-1 block text-[13px] text-tinta-2">
            <code className="kbd">{`{{${v}}}`}</code>
          </span>
          <input name={`v_${v}`} className="campo" />
        </label>
      ))}
      <div>
        <Enviar className="btn btn-acao btn-sm">Gerar prévia</Enviar>
      </div>
    </div>
  );
}
