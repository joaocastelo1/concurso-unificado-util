"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Layers3,
  RotateCcw,
  Shuffle,
  Sparkles,
  Undo2,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  flashcardDecks,
  flashcardGroups,
  totalFlashcards,
  type Flashcard,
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

function FlashcardFace({ card }: { card: Flashcard }) {
  const isShortcut = card.subject === "Atalhos";

  return (
    <div className="my-6 text-center">
      {isShortcut ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {card.front.split(" + ").map((key, index) => (
            <span key={`${key}-${index}`} className="flex items-center gap-2">
              <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 font-mono text-base font-bold text-white sm:px-4 sm:text-lg">
                {key}
              </span>
              {index < card.front.split(" + ").length - 1 ? (
                <span className="text-lg text-slate-500">+</span>
              ) : null}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-balance text-xl font-black leading-snug text-white sm:text-2xl lg:text-3xl">
          {card.front}
        </p>
      )}
    </div>
  );
}

export function FlashcardsHub() {
  const { cards, setCardStatus, knownCount } = useProgress();
  const [deckSlug, setDeckSlug] = useState("bizus-copese");
  const [mode, setMode] = useState<FilterMode>("all");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seed, setSeed] = useState(1);

  const activeDeck = useMemo(
    () =>
      flashcardDecks.find((deck) => deck.slug === deckSlug) ??
      flashcardDecks[0],
    [deckSlug],
  );

  const deckCards = useMemo(
    () => seededShuffle(activeDeck.cards, seed),
    [activeDeck, seed],
  );

  const deck = useMemo(() => {
    if (mode === "all") return deckCards;
    if (mode === "unseen") {
      return deckCards.filter((card) => !cards[card.id]);
    }
    if (mode === "review") {
      return deckCards.filter((card) => cards[card.id] === "review");
    }
    return deckCards.filter((card) => cards[card.id] === "known");
  }, [cards, deckCards, mode]);

  const safeIndex = deck.length ? index % deck.length : 0;
  const current: Flashcard | undefined = deck[safeIndex];
  const knownInDeck = activeDeck.cards.filter(
    (card) => cards[card.id] === "known",
  ).length;
  const knownInFilter = deck.filter(
    (card) => cards[card.id] === "known",
  ).length;
  const deckPercent = deck.length
    ? Math.round((knownInFilter / deck.length) * 100)
    : 0;
  const deckMastery = activeDeck.cards.length
    ? Math.round((knownInDeck / activeDeck.cards.length) * 100)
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

  function chooseDeck(slug: string) {
    setDeckSlug(slug);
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

  function modeCount(filter: FilterMode) {
    if (filter === "all") return deckCards.length;
    if (filter === "unseen") {
      return deckCards.filter((card) => !cards[card.id]).length;
    }
    if (filter === "review") {
      return deckCards.filter((card) => cards[card.id] === "review").length;
    }
    return deckCards.filter((card) => cards[card.id] === "known").length;
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[290px_1fr]">
      <aside className="space-y-4">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
              <Layers3 className="h-4 w-4 text-brand" />
              Baralhos
            </h3>
            <span className="text-[11px] font-semibold text-slate-400">
              {totalFlashcards} cartões
            </span>
          </div>

          <div className="thin-scroll mt-3 max-h-[24rem] space-y-3 overflow-y-auto pr-1">
            {flashcardGroups.map((group) => {
              const groupDecks = flashcardDecks.filter(
                (deck) => deck.group === group,
              );
              if (!groupDecks.length) return null;
              return (
                <div key={group}>
                  <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {group}
                  </p>
                  <div className="mt-1.5 grid gap-1">
                    {groupDecks.map((deck) => (
                      <button
                        key={deck.slug}
                        type="button"
                        onClick={() => chooseDeck(deck.slug)}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                          activeDeck.slug === deck.slug
                            ? "bg-brand text-white"
                            : "text-slate-600 hover:bg-brand-50 hover:text-brand"
                        }`}
                      >
                        <span className="leading-snug">{deck.name}</span>
                        <span
                          className={`shrink-0 text-[10px] ${
                            activeDeck.slug === deck.slug
                              ? "text-white/75"
                              : "text-slate-400"
                          }`}
                        >
                          {deck.cards.length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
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
                  {modeCount(item.id)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-gradient-to-br from-brand-50 to-white p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-brand">
            Domínio neste baralho
          </p>
          <p className="mt-1 text-2xl font-black text-ink">
            {knownInDeck}
            <span className="text-sm font-semibold text-slate-400">
              {" "}
              / {activeDeck.cards.length}
            </span>
          </p>
          <ProgressBar value={deckMastery} tone="green" className="mt-2" />
          <p className="mt-3 text-[11px] font-semibold text-slate-500">
            Progresso geral
          </p>
          <p className="mt-1 text-xs font-bold text-ink">
            {knownCount} de {totalFlashcards} cartões dominados
          </p>
          <ProgressBar
            value={
              totalFlashcards ? (knownCount / totalFlashcards) * 100 : 0
            }
            tone="gold"
            className="mt-2"
          />
        </div>

        <Link
          href="/banca"
          className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-white p-4 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
        >
          <span className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-brand" />
            Ver Mapa da Banca COPESE
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </aside>

      <div>
        {current ? (
          <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_10px_40px_rgba(15,29,58,0.05)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                  {activeDeck.name}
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
                {knownInFilter} de {deck.length} dominados neste filtro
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
                className={`flip-inner min-h-80 sm:min-h-96 ${
                  flipped ? "is-flipped" : ""
                }`}
              >
                <div className="flip-face flex min-h-80 flex-col justify-between rounded-2xl bg-navy p-6 text-white sm:min-h-96 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      {current.tag ?? "Flashcard"}
                    </span>
                    <Sparkles className="h-5 w-5 text-gold" />
                  </div>
                  <FlashcardFace card={current} />
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{current.subject}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
                      Clique para revelar
                      <RotateCcw className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="flip-face flip-back flex min-h-80 flex-col justify-between overflow-y-auto rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-gold-soft/40 p-6 sm:min-h-96 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand shadow-sm">
                      Resposta
                    </span>
                    <Check className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="my-5 text-center">
                    <p className="text-balance text-base font-bold leading-relaxed text-ink sm:text-lg lg:text-xl">
                      {current.back}
                    </p>
                    {current.note ? (
                      <p className="mx-auto mt-4 max-w-xl rounded-xl border border-brand-100 bg-white/80 p-3 text-xs leading-relaxed text-slate-600">
                        {current.note}
                      </p>
                    ) : null}
                    {current.warning ? (
                      <p className="mx-auto mt-2 max-w-xl rounded-xl border border-rose-100 bg-rose-50/80 p-3 text-xs leading-relaxed text-rose-900">
                        {current.warning}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-center text-xs font-semibold text-slate-500">
                    Clique novamente para voltar à pergunta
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
              Escolha outro baralho ou marque mais cartões como “Já sei” para
              criar seu baralho de domínio.
            </p>
            <button
              type="button"
              onClick={() => {
                chooseDeck(activeDeck.slug);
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
