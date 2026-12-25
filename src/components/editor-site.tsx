"use client";

import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  Loader2,
  Monitor,
  Palette,
  RefreshCw,
  RotateCcw,
  Save,
  Share2,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
  Upload,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";

import type { GaleriaNegocio } from "@/lib/estudio";
import { preencher } from "@/lib/modelos";
import {
  aplicarPersonalizacao,
  extrairSlotsImagem,
  extrairSlotsTexto,
  type EstiloPersonalizado,
  type PersonalizacaoSite,
  type RedesSociaisSite,
  type SlotImagem,
  type SlotTexto,
} from "@/lib/personalizacao";

type PreviaEditor = {
  id: string;
  slug: string;
  status: string;
  linkPublico: string | null;
  modeloId: string;
  modeloNome: string;
  valoresBase: Record<string, string>;
  personalizacao: PersonalizacaoSite;
  htmlTemplateComTrocas: string;
  slotsImagem: SlotImagem[];
  slotsTexto: SlotTexto[];
};

type Props = {
  negocio: {
    id: string;
    nome: string;
    cidade: string | null;
    categoria: string | null;
    instagram: string | null;
    linkMaps: string | null;
  };
  baseUrl: string;
  modelos: { id: string; nome: string }[];
  previas: { id: string; slug: string; modeloNome: string; status: string }[];
  previaInicial: PreviaEditor | null;
  galeriaInicial: GaleriaNegocio;
};

type Aba = "fotos" | "textos" | "visual" | "redes" | "modelo";

const PALETAS = [
  { nome: "Metazito Laranja", corPrincipal: "#f97316", corEscura: "#07080c", corFundo: "#0d0f14", corTexto: "#f8fafc" },
  { nome: "Azul Clínica", corPrincipal: "#1a5cff", corEscura: "#0b2a7a", corFundo: "#ffffff", corTexto: "#0d1630" },
  { nome: "Odonto Clean", corPrincipal: "#0284c7", corEscura: "#0c4a6e", corFundo: "#f8fcff", corTexto: "#0f172a" },
  { nome: "Esmeralda Saúde", corPrincipal: "#0f766e", corEscura: "#0b3b36", corFundo: "#f8faf9", corTexto: "#102320" },
  { nome: "Estética Rosé", corPrincipal: "#be185d", corEscura: "#4c0519", corFundo: "#fff9fb", corTexto: "#2b101b" },
  { nome: "Dourado Luxo", corPrincipal: "#b8860b", corEscura: "#1a1712", corFundo: "#faf8f3", corTexto: "#1c1914" },
  { nome: "Advocacia Marinho", corPrincipal: "#1e3a8a", corEscura: "#0f172a", corFundo: "#f8f9fc", corTexto: "#0f172a" },
  { nome: "Advocacia Vinho", corPrincipal: "#881337", corEscura: "#2d0713", corFundo: "#fdf9fa", corTexto: "#1f0e14" },
  { nome: "Terracota", corPrincipal: "#c2593f", corEscura: "#3b1d16", corFundo: "#fbf7f4", corTexto: "#261612" },
  { nome: "Roxo Criativo", corPrincipal: "#7c3aed", corEscura: "#2e1065", corFundo: "#faf8ff", corTexto: "#1e1233" },
  { nome: "Grafite Minimal", corPrincipal: "#18181b", corEscura: "#09090b", corFundo: "#ffffff", corTexto: "#18181b" },
  { nome: "Laranja Energia", corPrincipal: "#ea580c", corEscura: "#431407", corFundo: "#fffaf5", corTexto: "#27140c" },
  { nome: "Pet & Vet", corPrincipal: "#16a34a", corEscura: "#14532d", corFundo: "#f7fdf9", corTexto: "#112619" },
  { nome: "Gastronomia Café", corPrincipal: "#92400e", corEscura: "#291408", corFundo: "#fcf9f5", corTexto: "#241710" },
  { nome: "Fitness Impacto", corPrincipal: "#dc2626", corEscura: "#111318", corFundo: "#fafafa", corTexto: "#111318" },
  { nome: "Tech Índigo", corPrincipal: "#4f46e5", corEscura: "#1e1b4b", corFundo: "#f8f9ff", corTexto: "#13152a" },
  { nome: "Barbearia Clássica", corPrincipal: "#a16207", corEscura: "#181410", corFundo: "#f7f4ef", corTexto: "#1c1917" },
  { nome: "Imobiliária Sóbria", corPrincipal: "#334155", corEscura: "#0f172a", corFundo: "#f8fafc", corTexto: "#0f172a" },
  { nome: "Oceano Turquesa", corPrincipal: "#0d9488", corEscura: "#134e4a", corFundo: "#f6fdfc", corTexto: "#0f2927" },
] as const;

const CAMPOS_VARIAVEIS = [
  { id: "nome", rotulo: "Nome da empresa" },
  { id: "categoria", rotulo: "Categoria / especialidade" },
  { id: "cidade", rotulo: "Cidade" },
  { id: "telefone", rotulo: "Telefone exibido" },
  { id: "endereco", rotulo: "Endereço completo" },
  { id: "instagram", rotulo: "Instagram" },
  { id: "nota", rotulo: "Nota no Google" },
  { id: "avaliacoes", rotulo: "Qtd. de avaliações" },
] as const;

export function EditorSite({ negocio, baseUrl, modelos, previas: previasIniciais, previaInicial, galeriaInicial }: Props) {
  const [aba, setAba] = useState<Aba>("fotos");
  const [previas, setPrevias] = useState(previasIniciais);
  const [previa, setPrevia] = useState<PreviaEditor | null>(previaInicial);
  const [personalizacao, setPersonalizacao] = useState<PersonalizacaoSite>(previaInicial?.personalizacao ?? {});
  const [galeria, setGaleria] = useState<GaleriaNegocio>(galeriaInicial);

  const [dispositivo, setDispositivo] = useState<"desktop" | "mobile">("desktop");
  const [slotFotoAtivo, setSlotFotoAtivo] = useState<number>(0);
  const [filtroTexto, setFiltroTexto] = useState("");
  const [modeloNovoId, setModeloNovoId] = useState(modelos[0]?.id ?? "");

  const [salvando, setSalvando] = useState(false);
  const [salvoOk, setSalvoOk] = useState(false);
  const [sujo, setSujo] = useState(false);
  const [enviandoFoto, setEnviandoFoto] = useState(false);
  const [puxandoMaps, setPuxandoMaps] = useState(false);
  const [trocandoPrevia, setTrocandoPrevia] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [aviso, setAviso] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);
  const [pedidoIa, setPedidoIa] = useState("");
  const [aplicandoIa, setAplicandoIa] = useState(false);

  const inputUploadRef = useRef<HTMLInputElement>(null);

  const htmlBaseAtual = useMemo(() => {
    if (!previa) return "";
    const vars = {
      ...previa.valoresBase,
      ...Object.fromEntries(
        Object.entries(personalizacao.variaveis ?? {}).filter(([, v]) => typeof v === "string" && v.trim() !== ""),
      ),
    };
    return preencher(previa.htmlTemplateComTrocas, vars);
  }, [previa, personalizacao.variaveis]);

  const slotsImagem = useMemo(() => (htmlBaseAtual ? extrairSlotsImagem(htmlBaseAtual) : []), [htmlBaseAtual]);
  const slotsTexto = useMemo(() => (htmlBaseAtual ? extrairSlotsTexto(htmlBaseAtual) : []), [htmlBaseAtual]);

  async function pedirAlteracaoIa(e?: React.FormEvent) {
    e?.preventDefault();
    if (!pedidoIa.trim() || aplicandoIa) return;
    setAplicandoIa(true);
    setAviso(null);
    try {
      const r = await fetch("/api/estudio/ia-editar", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          modo: "previa",
          instrucao: pedidoIa.trim(),
          nomeNegocio: negocio.nome,
          categoria: negocio.categoria,
          slotsTextoResumo: slotsTexto.slice(0, 10).map((s) => ({
            id: String(s.indice),
            tag: s.tag,
            texto: personalizacao.textos?.[String(s.indice)] ?? s.textoOriginal,
          })),
          estiloAtual: personalizacao.estilo ?? {},
        }),
      });
      const j = (await r.json()) as {
        ok?: boolean;
        resumo?: string;
        tokensUsados?: number;
        estiloPatch?: Partial<EstiloPersonalizado>;
        textosPatch?: Record<string, string>;
        cssExtra?: string;
        erro?: string;
      };
      if (!r.ok || !j.ok) {
        setAviso({ tipo: "erro", texto: j.erro || "Não foi possível aplicar a instrução." });
        return;
      }
      setPersonalizacao((old) => ({
        ...old,
        estilo: { ...(old.estilo ?? {}), ...(j.estiloPatch ?? {}) },
        textos: { ...(old.textos ?? {}), ...(j.textosPatch ?? {}) },
        cssExtra: j.cssExtra ? [old.cssExtra, j.cssExtra].filter(Boolean).join("\n") : old.cssExtra,
      }));
      setSujo(true);
      setSalvoOk(false);
      setPedidoIa("");
      const tk = j.tokensUsados ? ` (${j.tokensUsados} tokens)` : " (0 tokens)";
      setAviso({ tipo: "ok", texto: `${j.resumo || "Alteração aplicada na prévia!"}${tk} Clique em Salvar alterações para publicar.` });
    } catch {
      setAviso({ tipo: "erro", texto: "Falha de conexão com o assistente de edição." });
    } finally {
      setAplicandoIa(false);
    }
  }

  const htmlPreview = useMemo(() => {
    if (!htmlBaseAtual) return "";
    const renderizado = aplicarPersonalizacao(htmlBaseAtual, personalizacao);
    const origem = (typeof window !== "undefined" ? window.location.origin : baseUrl).replace(/\/+$/, "");
    const baseTag = `<base href="${origem}/">`;
    return /<head\b[^>]*>/i.test(renderizado)
      ? renderizado.replace(/<head\b[^>]*>/i, (m) => `${m}\n${baseTag}`)
      : `${baseTag}\n${renderizado}`;
  }, [htmlBaseAtual, personalizacao, baseUrl]);

  const linkAtual = previa ? previa.linkPublico || `${baseUrl}/p/${previa.slug}` : "";

  function atualizar(fn: (atual: PersonalizacaoSite) => PersonalizacaoSite) {
    setPersonalizacao((old) => fn(old));
    setSujo(true);
    setSalvoOk(false);
  }

  function atualizarEstilo(parcial: Partial<EstiloPersonalizado>) {
    atualizar((old) => ({ ...old, estilo: { ...(old.estilo ?? {}), ...parcial } }));
  }

  function atualizarRedes(parcial: Partial<RedesSociaisSite>) {
    atualizar((old) => ({ ...old, redes: { ...(old.redes ?? {}), ...parcial } }));
  }

  function preencherRedesDaPesquisa() {
    const plats = galeria.info.plataformas ?? [];
    const achar = (tipo: string) => plats.find((p) => p.tipo === tipo)?.url ?? "";
    atualizarRedes({
      instagram: personalizacao.redes?.instagram || achar("instagram") || negocio.instagram || "",
      facebook: personalizacao.redes?.facebook || achar("facebook") || "",
      tiktok: personalizacao.redes?.tiktok || achar("tiktok") || "",
      youtube: personalizacao.redes?.youtube || achar("youtube") || "",
      linkedin: personalizacao.redes?.linkedin || achar("linkedin") || "",
      linkAvaliarGoogle: personalizacao.redes?.linkAvaliarGoogle || negocio.linkMaps || "",
      mostrarAvaliacaoGoogle: true,
    });
    setAviso({ tipo: "ok", texto: "Redes sociais e link de avaliação do Google preenchidos automaticamente!" });
  }

  function definirImagemSlot(indice: number, url: string) {
    atualizar((old) => {
      const imagens = { ...(old.imagens ?? {}) };
      if (!url.trim()) delete imagens[String(indice)];
      else imagens[String(indice)] = url.trim();
      return { ...old, imagens };
    });
  }

  function definirTextoSlot(indice: number, valor: string, original: string) {
    atualizar((old) => {
      const textos = { ...(old.textos ?? {}) };
      if (valor === original) delete textos[String(indice)];
      else textos[String(indice)] = valor;
      return { ...old, textos };
    });
  }

  function definirVariavel(chave: string, valor: string) {
    atualizar((old) => {
      const variaveis = { ...(old.variaveis ?? {}) };
      if (!valor.trim()) delete variaveis[chave];
      else variaveis[chave] = valor;
      return { ...old, variaveis };
    });
  }

  async function salvarAlteracoes() {
    if (!previa) return;
    setSalvando(true);
    setAviso(null);
    try {
      const r = await fetch(`/api/estudio/${encodeURIComponent(negocio.id)}/previa`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ previaId: previa.id, personalizacao }),
      });
      const dados = (await r.json()) as { ok?: boolean; erro?: string; previa?: PreviaEditor };
      if (!r.ok || !dados.ok || !dados.previa) {
        setAviso({ tipo: "erro", texto: dados.erro || "Não consegui salvar as alterações." });
        return;
      }
      setPrevia(dados.previa);
      setPersonalizacao(dados.previa.personalizacao);
      setSujo(false);
      setSalvoOk(true);
      setAviso({ tipo: "ok", texto: "Alterações salvas! O link público já está atualizado." });
    } catch {
      setAviso({ tipo: "erro", texto: "Falha de conexão ao salvar." });
    } finally {
      setSalvando(false);
    }
  }

  async function carregarPrevia(previaId: string) {
    setTrocandoPrevia(true);
    setAviso(null);
    try {
      const r = await fetch(`/api/estudio/${encodeURIComponent(negocio.id)}/previa?previaId=${encodeURIComponent(previaId)}`);
      const dados = (await r.json()) as { ok?: boolean; previa?: PreviaEditor | null };
      if (dados.previa) {
        setPrevia(dados.previa);
        setPersonalizacao(dados.previa.personalizacao);
        setSujo(false);
        setSalvoOk(false);
        setSlotFotoAtivo(0);
      }
    } finally {
      setTrocandoPrevia(false);
    }
  }

  async function criarNovaPrevia() {
    if (!modeloNovoId) return;
    setTrocandoPrevia(true);
    setAviso(null);
    try {
      const r = await fetch(`/api/estudio/${encodeURIComponent(negocio.id)}/previa`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ modeloId: modeloNovoId }),
      });
      const dados = (await r.json()) as { ok?: boolean; erro?: string; previa?: PreviaEditor };
      if (!r.ok || !dados.previa) {
        setAviso({ tipo: "erro", texto: dados.erro || "Não consegui criar a prévia." });
        return;
      }
      setPrevia(dados.previa);
      setPersonalizacao(dados.previa.personalizacao);
      setPrevias((old) => [{ id: dados.previa!.id, slug: dados.previa!.slug, modeloNome: dados.previa!.modeloNome, status: dados.previa!.status }, ...old]);
      setSujo(false);
      setAba("fotos");
      setAviso({ tipo: "ok", texto: "Prévia criada! Agora você pode trocar fotos, textos e cores." });
    } finally {
      setTrocandoPrevia(false);
    }
  }

  async function enviarFotos(arquivos: FileList | null) {
    if (!arquivos?.length) return;
    setEnviandoFoto(true);
    setAviso(null);
    try {
      const form = new FormData();
      for (const arq of Array.from(arquivos)) form.append("arquivos", arq);
      const r = await fetch(`/api/estudio/${encodeURIComponent(negocio.id)}/galeria`, {
        method: "POST",
        body: form,
      });
      const dados = (await r.json()) as { ok?: boolean; erro?: string; salvas?: { url: string }[]; galeria?: GaleriaNegocio };
      if (!r.ok || !dados.galeria) {
        setAviso({ tipo: "erro", texto: dados.erro || "Não consegui enviar a imagem." });
        return;
      }
      setGaleria(dados.galeria);
      if (dados.salvas?.length && previa) {
        definirImagemSlot(slotFotoAtivo, dados.salvas[0]!.url);
        setAviso({ tipo: "ok", texto: `${dados.salvas.length} foto(s) salva(s) na galeria e aplicada(s) no espaço selecionado.` });
      }
    } catch {
      setAviso({ tipo: "erro", texto: "Erro ao enviar a foto." });
    } finally {
      setEnviandoFoto(false);
      if (inputUploadRef.current) inputUploadRef.current.value = "";
    }
  }

  async function apagarFoto(fotoId: string) {
    const r = await fetch(`/api/estudio/${encodeURIComponent(negocio.id)}/galeria?fotoId=${encodeURIComponent(fotoId)}`, {
      method: "DELETE",
    });
    const dados = (await r.json().catch(() => ({}))) as { galeria?: GaleriaNegocio };
    if (dados.galeria) setGaleria(dados.galeria);
  }

  async function puxarDoGoogleMaps() {
    setPuxandoMaps(true);
    setAviso(null);
    try {
      const r = await fetch(`/api/estudio/${encodeURIComponent(negocio.id)}/enriquecer`, { method: "POST" });
      const dados = (await r.json()) as {
        ok?: boolean;
        erro?: string;
        aviso?: string | null;
        fotosAdicionadas?: number;
        galeria?: GaleriaNegocio;
      };
      if (dados.galeria) setGaleria(dados.galeria);
      if (!r.ok || !dados.ok) {
        setAviso({ tipo: "erro", texto: dados.erro || "Não consegui puxar os dados do Google Maps agora." });
        return;
      }
      const qtdFotos = dados.fotosAdicionadas ?? 0;
      const qtdAv = dados.galeria?.info.avaliacoes?.length ?? 0;
      const qtdHor = dados.galeria?.info.horarios?.length ?? 0;
      setAviso({
        tipo: "ok",
        texto: `Google Maps sincronizado: +${qtdFotos} foto(s), ${qtdHor} horário(s) e ${qtdAv} avaliação(ões) salvas no perfil.`,
      });
    } catch {
      setAviso({ tipo: "erro", texto: "Erro ao consultar o Rastro/Google Maps." });
    } finally {
      setPuxandoMaps(false);
    }
  }

  function aplicarFotosGaleriaNoSite() {
    if (!galeria.fotos.length || !slotsImagem.length) return;
    atualizar((old) => {
      const imagens = { ...(old.imagens ?? {}) };
      slotsImagem.forEach((slot, i) => {
        const foto = galeria.fotos[i % galeria.fotos.length];
        if (foto) imagens[String(slot.indice)] = foto.url;
      });
      return { ...old, imagens };
    });
    setAviso({ tipo: "ok", texto: "Fotos reais da galeria aplicadas automaticamente no site! Clique em Salvar alterações." });
  }

  function aplicarAvaliacoesNoSite() {
    const avs = galeria.info.avaliacoes ?? [];
    if (!avs.length || !slotsTexto.length) return;
    const blocosDepo = slotsTexto.filter((s) => s.tag === "blockquote");
    const blocosAutor = slotsTexto.filter((s) => s.tag === "figcaption");
    if (!blocosDepo.length) {
      setAviso({ tipo: "erro", texto: "Este modelo não tem blocos de depoimento (blockquote) para preencher automaticamente." });
      return;
    }
    atualizar((old) => {
      const textos = { ...(old.textos ?? {}) };
      blocosDepo.forEach((slot, i) => {
        const av = avs[i];
        if (av) textos[String(slot.indice)] = `“${av.texto}”`;
      });
      blocosAutor.forEach((slot, i) => {
        const av = avs[i];
        if (av) textos[String(slot.indice)] = av.autor;
      });
      return { ...old, textos };
    });
    setAviso({ tipo: "ok", texto: "Avaliações reais do Google Maps aplicadas nos depoimentos! Clique em Salvar alterações." });
  }

  function restaurarTudo() {
    setPersonalizacao({});
    setSujo(true);
    setSalvoOk(false);
    setAviso({ tipo: "ok", texto: "Personalizações limpas na prévia. Clique em Salvar alterações para confirmar." });
  }

  async function copiarLink() {
    if (!linkAtual) return;
    try {
      await navigator.clipboard.writeText(linkAtual);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {
      /* ok */
    }
  }

  const textosFiltrados = useMemo(() => {
    const q = filtroTexto.trim().toLowerCase();
    if (!q) return slotsTexto;
    return slotsTexto.filter(
      (s) => s.textoOriginal.toLowerCase().includes(q) || s.rotulo.toLowerCase().includes(q) || (personalizacao.textos?.[String(s.indice)] ?? "").toLowerCase().includes(q),
    );
  }, [slotsTexto, filtroTexto, personalizacao.textos]);

  if (!previa) {
    return (
      <div className="caixa p-6 sm:p-8">
        <h1 className="text-[24px] font-semibold">Alterar site · {negocio.nome}</h1>
        <p className="mt-2 max-w-[60ch] text-[14px] text-tinta-3">
          Este negócio ainda não tem nenhuma prévia gerada. Escolha um modelo abaixo para criar o site e abrir o editor visual completo (fotos, textos, cores e Google Maps).
        </p>
        <div className="mt-6 flex flex-wrap items-end gap-3">
          <label className="flex min-w-[260px] flex-1 flex-col gap-1.5 text-[13px] font-medium">
            Modelo inicial
            <select value={modeloNovoId} onChange={(e) => setModeloNovoId(e.target.value)} className="campo">
              {modelos.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nome}
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={criarNovaPrevia} disabled={trocandoPrevia || !modeloNovoId} className="btn btn-acao">
            {trocandoPrevia ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Criar site e editar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Barra superior do estúdio */}
      <header className="caixa flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="truncate text-[20px] font-semibold">Alterar site · {negocio.nome}</h1>
            {sujo && <span className="selo selo-alerta">não salvo</span>}
            {salvoOk && !sujo && <span className="selo selo-ok">salvo</span>}
          </div>
          <p className="text-[12px] text-tinta-3">
            Modelo: {previa.modeloNome} · edições ficam salvas só neste cliente
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {previas.length > 1 && (
            <select
              aria-label="Escolher prévia"
              value={previa.id}
              onChange={(e) => carregarPrevia(e.target.value)}
              disabled={trocandoPrevia}
              className="campo h-9 max-w-[210px] py-1 text-[13px]"
            >
              {previas.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.modeloNome} ({p.status.toLowerCase()})
                </option>
              ))}
            </select>
          )}

          <div className="inline-flex rounded-xl border border-linha bg-rebaixo/50 p-0.5">
            <button
              type="button"
              onClick={() => setDispositivo("desktop")}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12px] font-medium ${dispositivo === "desktop" ? "bg-superficie text-tinta shadow-xs" : "text-tinta-3 hover:text-tinta"}`}
              title="Visualizar no computador"
            >
              <Monitor className="h-3.5 w-3.5" /> PC
            </button>
            <button
              type="button"
              onClick={() => setDispositivo("mobile")}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[12px] font-medium ${dispositivo === "mobile" ? "bg-superficie text-tinta shadow-xs" : "text-tinta-3 hover:text-tinta"}`}
              title="Visualizar no celular"
            >
              <Smartphone className="h-3.5 w-3.5" /> Celular
            </button>
          </div>

          <a href={`/p/${previa.slug}`} target="_blank" rel="noreferrer" className="btn btn-linha btn-sm">
            <ExternalLink className="h-3.5 w-3.5" /> Abrir site
          </a>

          <button type="button" onClick={copiarLink} className="btn btn-linha btn-sm">
            {copiado ? <Check className="h-3.5 w-3.5 text-ok" /> : <Copy className="h-3.5 w-3.5" />}
            {copiado ? "Copiado" : "Link"}
          </button>

          <button type="button" onClick={salvarAlteracoes} disabled={salvando} className="btn btn-acao btn-sm">
            {salvando ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            {salvando ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </header>

      {aviso && (
        <div
          role={aviso.tipo === "erro" ? "alert" : "status"}
          className={`rounded-xl border px-4 py-2.5 text-[13px] ${aviso.tipo === "erro" ? "border-erro/40 bg-erro/10 text-erro" : "border-ok/40 bg-ok/10 text-ok"}`}
        >
          {aviso.texto}
        </div>
      )}

      {/* Barra rápida: Pedir alteração à IA (baixo consumo de tokens) */}
      <form
        onSubmit={pedirAlteracaoIa}
        className="caixa flex flex-col gap-2 border-acao/35 px-4 py-3 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-2 text-[12.5px] font-semibold text-acao shrink-0">
          <Sparkles className="h-4 w-4" /> Pedir à IA:
        </div>
        <input
          value={pedidoIa}
          onChange={(e) => setPedidoIa(e.target.value)}
          placeholder="Ex.: Deixa dourado luxo, fonte elegante, botões arredondados ou muda o título para..."
          className="campo h-9 flex-1 text-[13px]"
        />
        <button type="submit" disabled={aplicandoIa || !pedidoIa.trim()} className="btn btn-acao btn-sm shrink-0">
          {aplicandoIa ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          {aplicandoIa ? "Aplicando..." : "Aplicar (baixo token)"}
        </button>
      </form>

      {/* Corpo dividido: painel de controle + prévia ao vivo */}
      <div className="grid gap-4 lg:grid-cols-[420px_minmax(0,1fr)] lg:items-start">
        {/* Coluna esquerda: ferramentas */}
        <aside className="caixa flex flex-col overflow-hidden">
          <nav className="grid grid-cols-5 border-b border-linha bg-rebaixo/40 text-[11px] font-semibold">
            {(
              [
                { id: "fotos", rotulo: "Fotos", icone: ImageIcon },
                { id: "textos", rotulo: "Textos", icone: Type },
                { id: "visual", rotulo: "Cores", icone: Palette },
                { id: "redes", rotulo: "Redes", icone: Share2 },
                { id: "modelo", rotulo: "Modelo", icone: Layers },
              ] as const
            ).map((item) => {
              const Icon = item.icone;
              const ativa = aba === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAba(item.id)}
                  className={`flex flex-col items-center justify-center gap-1 border-b-2 px-2 py-3 transition-colors ${ativa ? "border-acao bg-superficie text-acao" : "border-transparent text-tinta-3 hover:text-tinta"}`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.rotulo}</span>
                </button>
              );
            })}
          </nav>

          <div className="max-h-[calc(100vh-230px)] overflow-y-auto p-4">
            {/* ABA 1: FOTOS & GOOGLE MAPS */}
            {aba === "fotos" && (
              <div className="flex flex-col gap-5">
                {/* Banco do Google Maps + Upload */}
                <div className="rounded-xl border border-linha bg-rebaixo/30 p-3.5">
                  <p className="text-[13px] font-semibold">Banco de imagens e dados do cliente</p>
                  <p className="mt-0.5 text-[12px] text-tinta-3">
                    Puxe fotos reais e avaliações do Google Maps ou envie fotos que o cliente mandou no WhatsApp.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={puxarDoGoogleMaps} disabled={puxandoMaps} className="btn btn-acao btn-sm flex-1">
                      {puxandoMaps ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                      {puxandoMaps ? "Buscando no Maps..." : "Puxar do Google Maps"}
                    </button>
                    <button
                      type="button"
                      onClick={() => inputUploadRef.current?.click()}
                      disabled={enviandoFoto}
                      className="btn btn-linha btn-sm"
                    >
                      {enviandoFoto ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                      Subir foto
                    </button>
                    <input
                      ref={inputUploadRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => enviarFotos(e.target.files)}
                    />
                  </div>
                </div>

                {/* Espaços de foto no site */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold">1. Escolha qual foto do site trocar ({slotsImagem.length})</p>
                    {galeria.fotos.length > 0 && slotsImagem.length > 0 && (
                      <button type="button" onClick={aplicarFotosGaleriaNoSite} className="link text-[12px] font-semibold">
                        Aplicar todas
                      </button>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    {slotsImagem.map((slot) => {
                      const atual = personalizacao.imagens?.[String(slot.indice)] || slot.srcAtual;
                      const selecionada = slotFotoAtivo === slot.indice;
                      const trocada = Boolean(personalizacao.imagens?.[String(slot.indice)]);
                      return (
                        <div
                          key={slot.indice}
                          onClick={() => setSlotFotoAtivo(slot.indice)}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-2 transition-colors ${selecionada ? "border-acao bg-acao-suave/50" : "border-linha hover:border-linha-forte"}`}
                        >
                          <img
                            src={atual}
                            alt={slot.rotulo}
                            className="h-12 w-12 shrink-0 rounded-lg border border-linha bg-rebaixo object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-medium">
                              #{slot.indice + 1} · {slot.rotulo}
                            </p>
                            <input
                              type="url"
                              value={personalizacao.imagens?.[String(slot.indice)] ?? ""}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => definirImagemSlot(slot.indice, e.target.value)}
                              placeholder="Cole uma URL ou clique na galeria abaixo"
                              className="mt-1 w-full rounded-lg border border-linha bg-superficie px-2 py-1 text-[11px]"
                            />
                          </div>
                          {trocada && (
                            <button
                              type="button"
                              title="Voltar foto original"
                              onClick={(e) => {
                                e.stopPropagation();
                                definirImagemSlot(slot.indice, "");
                              }}
                              className="rounded-lg p-1.5 text-tinta-3 hover:bg-rebaixo hover:text-tinta"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {!slotsImagem.length && (
                      <p className="text-[12px] text-tinta-3">Este modelo não possui tags &lt;img&gt; configuradas.</p>
                    )}
                  </div>
                </div>

                {/* Galeria salva do negócio */}
                <div>
                  <p className="mb-2 text-[13px] font-semibold">
                    2. Clique numa foto da galeria para colocar no espaço #{slotFotoAtivo + 1} ({galeria.fotos.length})
                  </p>
                  {galeria.fotos.length ? (
                    <div className="grid grid-cols-3 gap-2">
                      {galeria.fotos.map((f) => {
                        const emUso = personalizacao.imagens?.[String(slotFotoAtivo)] === f.url;
                        return (
                          <div
                            key={f.id}
                            className={`group relative overflow-hidden rounded-xl border ${emUso ? "border-acao ring-2 ring-acao/30" : "border-linha"}`}
                          >
                            <button
                              type="button"
                              onClick={() => definirImagemSlot(slotFotoAtivo, f.url)}
                              className="block aspect-square w-full overflow-hidden bg-rebaixo"
                              title={`Aplicar "${f.rotulo ?? f.origem}" no espaço #${slotFotoAtivo + 1}`}
                            >
                              <img src={f.url} alt={f.rotulo ?? ""} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                            </button>
                            <span className="pointer-events-none absolute bottom-1 left-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
                              {f.origem === "maps" ? "Maps" : f.origem === "instagram" ? "IG" : "PC"}
                            </span>
                            <button
                              type="button"
                              onClick={() => apagarFoto(f.id)}
                              title="Remover da galeria"
                              className="absolute right-1 top-1 rounded-md bg-black/70 p-1 text-white opacity-0 transition-opacity hover:bg-erro group-hover:opacity-100"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-dashed border-linha p-4 text-center text-[12px] text-tinta-3">
                      Nenhuma foto na galeria ainda. Clique em <strong>Puxar do Google Maps</strong> ou <strong>Subir foto</strong> acima.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* ABA 2: TEXTOS E DADOS DO NEGÓCIO */}
            {aba === "textos" && (
              <div className="flex flex-col gap-5">
                {/* Dados reais capturados do Maps */}
                {(galeria.info.horarios?.length || galeria.info.avaliacoes?.length || galeria.info.sobre) && (
                  <div className="rounded-xl border border-linha bg-rebaixo/30 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13px] font-semibold">Dados capturados do Google Maps</p>
                      {galeria.info.avaliacoes && galeria.info.avaliacoes.length > 0 && (
                        <button type="button" onClick={aplicarAvaliacoesNoSite} className="link text-[12px] font-semibold">
                          Aplicar depoimentos
                        </button>
                      )}
                    </div>
                    {galeria.info.sobre && <p className="mt-1.5 text-[12px] text-tinta-2">{galeria.info.sobre}</p>}
                    {galeria.info.horarios && galeria.info.horarios.length > 0 && (
                      <p className="mt-2 text-[11px] text-tinta-3">
                        <strong>Horários:</strong> {galeria.info.horarios.slice(0, 3).join(" · ")}
                      </p>
                    )}
                    {galeria.info.avaliacoes && galeria.info.avaliacoes.length > 0 && (
                      <p className="mt-1 text-[11px] text-tinta-3">
                        <strong>{galeria.info.avaliacoes.length} avaliações reais</strong> prontas para aplicar no site.
                      </p>
                    )}
                  </div>
                )}

                {/* Variáveis principais */}
                <div>
                  <p className="mb-2 text-[13px] font-semibold">Dados da empresa neste site</p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {CAMPOS_VARIAVEIS.map((c) => (
                      <label key={c.id} className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                        {c.rotulo}
                        <input
                          className="campo h-9 text-[13px]"
                          value={personalizacao.variaveis?.[c.id] ?? previa.valoresBase[c.id] ?? ""}
                          onChange={(e) => definirVariavel(c.id, e.target.value)}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Blocos de texto da página */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold">Textos da página ({slotsTexto.length})</p>
                  </div>
                  <input
                    type="search"
                    value={filtroTexto}
                    onChange={(e) => setFiltroTexto(e.target.value)}
                    placeholder="Buscar um texto da página para editar..."
                    className="campo mb-3 h-9 text-[13px]"
                  />
                  <div className="flex flex-col gap-2.5">
                    {textosFiltrados.map((slot) => {
                      const valorAtual = personalizacao.textos?.[String(slot.indice)] ?? slot.textoOriginal;
                      const editado = personalizacao.textos?.[String(slot.indice)] !== undefined;
                      const longo = slot.textoOriginal.length > 65;
                      return (
                        <div key={slot.indice} className="rounded-xl border border-linha p-2.5">
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-tinta-3">
                              {slot.rotulo} #{slot.indice + 1}
                            </span>
                            {editado && (
                              <button
                                type="button"
                                onClick={() => definirTextoSlot(slot.indice, slot.textoOriginal, slot.textoOriginal)}
                                className="inline-flex items-center gap-1 text-[11px] text-tinta-3 hover:text-tinta"
                              >
                                <RotateCcw className="h-3 w-3" /> original
                              </button>
                            )}
                          </div>
                          {longo ? (
                            <textarea
                              rows={2}
                              value={valorAtual}
                              onChange={(e) => definirTextoSlot(slot.indice, e.target.value, slot.textoOriginal)}
                              className="campo text-[13px]"
                            />
                          ) : (
                            <input
                              value={valorAtual}
                              onChange={(e) => definirTextoSlot(slot.indice, e.target.value, slot.textoOriginal)}
                              className="campo h-9 text-[13px]"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ABA 3: CORES, FONTE E FORMATO */}
            {aba === "visual" && (
              <div className="flex flex-col gap-5">
                <div>
                  <p className="mb-2 text-[13px] font-semibold">Paletas prontas (1 clique)</p>
                  <div className="grid grid-cols-2 gap-2">
                    {PALETAS.map((pal) => (
                      <button
                        key={pal.nome}
                        type="button"
                        onClick={() =>
                          atualizarEstilo({
                            corPrincipal: pal.corPrincipal,
                            corEscura: pal.corEscura,
                            corFundo: pal.corFundo,
                            corTexto: pal.corTexto,
                          })
                        }
                        className="flex items-center gap-2 rounded-xl border border-linha px-3 py-2 text-left text-[12px] font-medium hover:border-acao"
                      >
                        <span className="flex shrink-0 -space-x-1">
                          <span className="h-4 w-4 rounded-full border border-white/50" style={{ background: pal.corPrincipal }} />
                          <span className="h-4 w-4 rounded-full border border-white/50" style={{ background: pal.corEscura }} />
                        </span>
                        <span className="truncate">{pal.nome}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[13px] font-semibold">Cores personalizadas</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { chave: "corPrincipal", rotulo: "Cor principal", padrao: "#1a5cff" },
                        { chave: "corEscura", rotulo: "Cor escura / destaque", padrao: "#0b2a7a" },
                        { chave: "corFundo", rotulo: "Cor de fundo", padrao: "#ffffff" },
                        { chave: "corTexto", rotulo: "Cor do texto", padrao: "#0d1630" },
                      ] as const
                    ).map((c) => {
                      const atual = personalizacao.estilo?.[c.chave] ?? "";
                      return (
                        <label key={c.chave} className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                          {c.rotulo}
                          <div className="flex items-center gap-2 rounded-xl border border-linha bg-superficie px-2 py-1.5">
                            <input
                              type="color"
                              value={atual || c.padrao}
                              onChange={(e) => atualizarEstilo({ [c.chave]: e.target.value })}
                              className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
                            />
                            <input
                              value={atual}
                              onChange={(e) => atualizarEstilo({ [c.chave]: e.target.value })}
                              placeholder="Padrão"
                              className="min-w-0 flex-1 bg-transparent text-[12px] outline-none"
                            />
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-3">
                  <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                    Estilo da fonte
                    <select
                      value={personalizacao.estilo?.fonte ?? "padrao"}
                      onChange={(e) => atualizarEstilo({ fonte: e.target.value as EstiloPersonalizado["fonte"] })}
                      className="campo h-9 text-[13px]"
                    >
                      <option value="padrao">Padrão do modelo</option>
                      <option value="moderna">Moderna (Inter / Sans)</option>
                      <option value="elegante">Elegante (Serifa clássica)</option>
                      <option value="arredondada">Arredondada e amigável</option>
                      <option value="mono">Técnica (Monoespaçada)</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                    Formato dos botões e cartões
                    <select
                      value={personalizacao.estilo?.arredondamento ?? "padrao"}
                      onChange={(e) => atualizarEstilo({ arredondamento: e.target.value as EstiloPersonalizado["arredondamento"] })}
                      className="campo h-9 text-[13px]"
                    >
                      <option value="padrao">Padrão do modelo</option>
                      <option value="pilula">Pílula (bem arredondado)</option>
                      <option value="suave">Suave (cantos médios)</option>
                      <option value="quadrado">Reto / quadrado</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                    Tamanho geral do texto
                    <select
                      value={personalizacao.estilo?.escalaTexto ?? "normal"}
                      onChange={(e) => atualizarEstilo({ escalaTexto: e.target.value as EstiloPersonalizado["escalaTexto"] })}
                      className="campo h-9 text-[13px]"
                    >
                      <option value="compacto">Compacto</option>
                      <option value="normal">Normal</option>
                      <option value="grande">Grande (mais leitura)</option>
                    </select>
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => atualizar((old) => ({ ...old, estilo: undefined }))}
                  className="btn btn-linha btn-sm self-start"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Restaurar cores e fontes originais
                </button>
              </div>
            )}

            {/* ABA 4: REDES SOCIAIS & AVALIAÇÃO GOOGLE (CARTÃO DIGITAL) */}
            {aba === "redes" && (
              <div className="flex flex-col gap-4">
                <div className="rounded-xl border border-linha bg-rebaixo/30 p-3.5">
                  <p className="text-[13px] font-semibold">Redes sociais e Avaliação no Google</p>
                  <p className="mt-0.5 text-[12px] text-tinta-3">
                    Transforme o site num cartão de visita digital completo e incentive clientes a avaliarem a empresa no Google Maps.
                  </p>
                  <button type="button" onClick={preencherRedesDaPesquisa} className="btn btn-acao btn-sm mt-3">
                    <Sparkles className="h-3.5 w-3.5" /> Puxar links encontrados
                  </button>
                </div>

                <label className="flex items-center gap-2.5 rounded-xl border border-linha px-3.5 py-2.5 text-[13px] font-medium">
                  <input
                    type="checkbox"
                    checked={personalizacao.redes?.mostrarAvaliacaoGoogle !== false}
                    onChange={(e) => atualizarRedes({ mostrarAvaliacaoGoogle: e.target.checked })}
                    className="h-4 w-4 accent-[var(--acao)]"
                  />
                  Mostrar bloco &quot;Avaliar no Google ★&quot; no site
                </label>

                <label className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                  Link do Google Maps / Avaliação
                  <input
                    value={personalizacao.redes?.linkAvaliarGoogle ?? ""}
                    onChange={(e) => atualizarRedes({ linkAvaliarGoogle: e.target.value })}
                    placeholder={negocio.linkMaps || "https://g.page/r/.../review"}
                    className="campo h-9 text-[13px]"
                  />
                </label>

                {(
                  [
                    { chave: "instagram", rotulo: "Instagram", ph: "@empresa ou https://instagram.com/..." },
                    { chave: "facebook", rotulo: "Facebook", ph: "https://facebook.com/..." },
                    { chave: "tiktok", rotulo: "TikTok", ph: "@empresa ou https://tiktok.com/@..." },
                    { chave: "youtube", rotulo: "YouTube", ph: "https://youtube.com/@..." },
                    { chave: "linkedin", rotulo: "LinkedIn", ph: "https://linkedin.com/company/..." },
                  ] as const
                ).map((r) => (
                  <label key={r.chave} className="flex flex-col gap-1 text-[12px] font-medium text-tinta-2">
                    {r.rotulo}
                    <input
                      value={personalizacao.redes?.[r.chave] ?? ""}
                      onChange={(e) => atualizarRedes({ [r.chave]: e.target.value })}
                      placeholder={r.ph}
                      className="campo h-9 text-[13px]"
                    />
                  </label>
                ))}
              </div>
            )}

            {/* ABA 5: MODELO / NOVA PRÉVIA / AVANÇADO */}
            {aba === "modelo" && (
              <div className="flex flex-col gap-5">
                <div className="rounded-xl border border-linha bg-rebaixo/30 p-3.5">
                  <p className="text-[13px] font-semibold">Testar outro modelo de site</p>
                  <p className="mt-0.5 text-[12px] text-tinta-3">
                    Gera uma nova prévia com outro layout mantendo a galeria de fotos e os dados do cliente.
                  </p>
                  <div className="mt-3 flex flex-col gap-2">
                    <select value={modeloNovoId} onChange={(e) => setModeloNovoId(e.target.value)} className="campo h-9 text-[13px]">
                      {modelos.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.nome}
                        </option>
                      ))}
                    </select>
                    <button type="button" onClick={criarNovaPrevia} disabled={trocandoPrevia} className="btn btn-linha btn-sm">
                      {trocandoPrevia ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
                      Gerar prévia com este modelo
                    </button>
                  </div>
                </div>

                <label className="flex flex-col gap-1.5 text-[12px] font-medium text-tinta-2">
                  CSS personalizado (opcional / avançado)
                  <textarea
                    rows={5}
                    value={personalizacao.cssExtra ?? ""}
                    onChange={(e) => atualizar((old) => ({ ...old, cssExtra: e.target.value }))}
                    placeholder=".cl-hero { padding-top: 100px; }"
                    className="campo font-mono text-[12px]"
                  />
                </label>

                <button type="button" onClick={restaurarTudo} className="btn btn-linha btn-sm text-erro">
                  <RotateCcw className="h-3.5 w-3.5" /> Restaurar tudo ao padrão original
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Coluna direita: pré-visualização ao vivo */}
        <section className="caixa flex flex-col overflow-hidden bg-rebaixo/40">
          <div className="flex items-center justify-between border-b border-linha bg-superficie px-4 py-2 text-[12px] text-tinta-3">
            <span className="truncate font-mono">{linkAtual}</span>
            <span>Pré-visualização ao vivo</span>
          </div>
          <div className="flex justify-center overflow-auto p-3 sm:p-4">
            <iframe
              title={`Prévia ao vivo de ${negocio.nome}`}
              srcDoc={htmlPreview}
              sandbox="allow-scripts allow-popups"
              className={`rounded-xl border border-linha bg-white shadow-sm transition-all ${dispositivo === "mobile" ? "h-[740px] w-[390px]" : "h-[calc(100vh-230px)] min-h-[640px] w-full"}`}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
