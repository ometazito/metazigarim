"use client";

import { Printer } from "lucide-react";

export function BotaoImprimir({ rotulo = "Salvar manual em PDF" }: { rotulo?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-acao">
      <Printer className="h-4 w-4" /> {rotulo}
    </button>
  );
}
