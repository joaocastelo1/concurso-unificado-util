"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Layers3,
  RotateCcw,
  Shuffle,
  Sparkles,
  Undo2,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  allShortcuts,
  shortcutCategories,
  type Shortcut,
} from "@/data";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ui";

type FilterMode = "all" | "unseen" | "review" | "known";

function seededShuffle<T>(items: T[], seed: number): T[] {
  const output = [...items];
  let state = seed || 1;

  function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  }

  for (let index = output.length - 1; index > 0; index -= 1) {
    const target = Math.floor(next() * (index + 1));
    [output[index], output[target]] = [output[target], output[index]];
  }

  return output;
}

const modes: { id: FilterMode; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "unseen", label: "Não vistos" },
  { id: "review", label: "Para revisar" },
  { id: "known", label: "Dominados" },
];

function KeyCap({ keys }: { keys: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {keys.split(" + ").map((key, index) => (
        <span key={`${key}-${index}`} className="flex items-center gap-2">
          <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 font-mono text-sm font-bold text-white sm:px-4 sm:text-base">
            {key}
          </span>
          {index < keys.split(" + ").length - 1 ? (
            <span className="text-lg text-slate-500">+</span>
          ) : null}
        </span>
      ))}
    </div>
  );
}

export function Flashcards() {
  const { cards, setCardStatus, knownCount } = useProgress();
  const [category, setCategory] = useState("all");
  const [mode, setMode] = useState<FilterMode>("all");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seed, setSeed] = useState(1);

  const categoryCards = useMemo(() => {
    const filtered =
      category === "all"
        ? allShortcuts
        : allShortcuts.filter((shortcut) => shortcut.categorySlug === category);
    return seededShuffle(filtered, seed);
  }, [category, seed]);

  const deck = useMemo(() => {
    if (mode === "all") return categoryCards;
    if (mode === "unseen") {
      return categoryCards.filter((shortcut) => !cards[shortcut.id]);
    }
    if (mode === "review") {
      return categoryCards.filter(
        (shortcut) => cards[shortcut.id] === "review",
      );
    }
    return categoryCards.filter((shortcut) => cards[shortcut.id] === "known");
  }, [categoryCards, cards, mode]);

  const safeIndex = deck.length ? index % deck.length : 0;
  const current: Shortcut | undefined = deck[safeIndex];
  const totalKnownInDeck = deck.filter(
    (shortcut) => cards[shortcut.id] === "known",
  ).length;
  const deckPercent = deck.length
    ? Math.round((totalKnownInDeck / deck.length) * 100)
    : 0;

  function resetPosition(nextIndex = 0) {
    setIndex(nextIndex);
    setFlipped(false);
  }

  function go(direction: 1 | -1) {
    if (!deck.length) return;
    setFlipped(false);
    setIndex((currentIndex) => {
      const nextIndex = currentIndex + direction;
      if (nextIndex < 0) return deck.length - 1;
      if (nextIndex >= deck.length) return 0;
      return nextIndex;
    });
  }

  function chooseCategory(slug: string) {
    setCategory(slug);
    resetPosition();
  }

  function chooseMode(nextMode: FilterMode) {
    setMode(nextMode);
    resetPosition();
  }

  function mark(status: "known" | "review") {
    if (!current) return;
    setCardStatus(current.id, status);
    setTimeout(() => go(1), 140);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-4">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
              <Layers3 className="h-4 w-4 text-brand" />
              Baralho
            </h3>
            <span className="text-[11px] font-semibold text-slate-400">
              {allShortcuts.length} cartões
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => chooseCategory("all")}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                category === "all"
                  ? "bg-brand text-white"
                  : "bg-mist text-slate-600 hover:bg-brand-50 hover:text-brand"
              }`}
            >
              Todas
            </button>
            {shortcutCategories.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => chooseCategory(item.slug)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  category === item.slug
                    ? "bg-brand text-white"
                    : "bg-mist text-slate-600 hover:bg-brand-50 hover:text-brand"
                }`}
              >
                {item.name.replace("LibreOffice ", "LO ").replace("Microsoft ", "")}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <h3 className="text-sm font-bold text-ink">Filtrar cartões</h3>
          <div className="mt-3 grid gap-1.5">
            {modes.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseMode(item.id)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                  mode === item.id
                    ? "bg-brand-50 text-brand-dark"
                    : "text-slate-600 hover:bg-mist"
                }`}
              >
                {item.label}
                <span className="text-[10px] text-slate-400">
                  {item.id === "all"
                    ? categoryCards.length
                    : item.id === "unseen"
                      ? categoryCards.filter((shortcut) => !cards[shortcut.id])
                          .length
                      : item.id === "review"
                        ? categoryCards.filter(
                            (shortcut) => cards[shortcut.id] === "review",
                          ).length
                        : categoryCards.filter(
                            (shortcut) => cards[shortcut.id] === "known",
                          ).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-gradient-to-br from-brand-50 to-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-brand">
            Seu domínio
          </p>
          <p className="mt-1 text-2xl font-black text-ink">
            {knownCount}
            <span className="text-sm font-semibold text-slate-400">
              {" "}
              / {allShortcuts.length}
            </span>
          </p>
          <ProgressBar
            value={(knownCount / allShortcuts.length) * 100}
            tone="green"
            className="mt-2"
          />
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            Marque “Já sei” quando lembrar sem olhar a resposta.
          </p>
        </div>
      </aside>

      <div>
        {current ? (
          <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_10px_40px_rgba(15,29,58,0.05)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                  {current.category}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Cartão {safeIndex + 1} de {deck.length} •{" "}
                  {cards[current.id] === "known"
                    ? "Dominado"
                    : cards[current.id] === "review"
                      ? "Para revisar"
                      : "Não visto"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSeed((value) => value + 1);
                  resetPosition();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11px] font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Embaralhar
              </button>
            </div>

            <div className="mt-4">
              <ProgressBar value={deckPercent} tone="gold" />
              <p className="mt-1.5 text-right text-[10px] font-semibold text-slate-400">
                {totalKnownInDeck} de {deck.length} dominados neste filtro
              </p>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((value) => !value)}
              className="flip-scene mt-2 block w-full rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              aria-label={
                flipped
                  ? "Ocultar resposta do flashcard"
                  : "Revelar resposta do flashcard"
              }
            >
              <div
                className={`flip-inner min-h-72 sm:min-h-80 ${flipped ? "is-flipped" : ""}`}
              >
                <div className="flip-face flex min-h-72 flex-col justify-between rounded-2xl bg-navy p-6 text-white sm:min-h-80 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      Atalho
                    </span>
                    <Sparkles className="h-5 w-5 text-gold" />
                  </div>
                  <div className="my-6">
                    <KeyCap keys={current.keys} />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{current.category}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
                      Clique para revelar
                      <RotateCcw className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="flip-face flip-back flex min-h-72 flex-col justify-between rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-gold-soft/40 p-6 sm:min-h-80 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand shadow-sm">
                      Função
                    </span>
                    <Check className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="my-6 text-center">
                    <p className="text-balance text-xl font-black leading-snug text-ink sm:text-2xl">
                      {current.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                      {current.keys.split(" + ").map((key, keyIndex) => (
                        <span key={`${key}-${keyIndex}`} className="kbd">
                          {key}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-center text-xs font-semibold text-slate-500">
                    Clique novamente para voltar ao atalho
                  </p>
                </div>
              </div>
            </button>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand sm:flex-none"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand sm:flex-none"
                >
                  Próximo
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => mark("review")}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-700 transition hover:bg-amber-100 sm:flex-none"
                >
                  <Undo2 className="h-4 w-4" />
                  Revisar
                </button>
                <button
                  type="button"
                  onClick={() => mark("known")}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 sm:flex-none"
                >
                  <Check className="h-4 w-4" />
                  Já sei
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Layers3 className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-3 text-base font-bold text-ink">
              Nenhum cartão neste filtro
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
              Escolha outra categoria ou marque mais atalhos como “Já sei” para
              criar seu baralho de domínio.
            </p>
            <button
              type="button"
              onClick={() => {
                chooseCategory("all");
                chooseMode("all");
              }}
              className="mt-4 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white"
            >
              Mostrar todos os cartões
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
