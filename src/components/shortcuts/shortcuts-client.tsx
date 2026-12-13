"use client";

import {
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Layers3,
  Search,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  shortcutCategories,
  shortcutGroups,
  totalShortcuts,
} from "@/data";
import { useProgress } from "@/lib/progress";
import { ProgressBar, StatCard } from "@/components/ui";
import { Flashcards } from "@/components/shortcuts/flashcards";
import { ShortcutQuiz } from "@/components/shortcuts/shortcut-quiz";

type View = "atalhos" | "flashcards" | "quiz";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

const tabs: { id: View; label: string; icon: typeof Sparkles }[] = [
  { id: "atalhos", label: "Tabela de atalhos", icon: Sparkles },
  { id: "flashcards", label: "Flashcards", icon: Layers3 },
  { id: "quiz", label: "Quiz rápido", icon: BookOpenCheck },
];

export function ShortcutsClient({
  initialView = "atalhos",
}: {
  initialView?: View;
}) {
  const { studied, studiedCount, toggleStudied } = useProgress();
  const [view, setView] = useState<View>(initialView);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const percent = Math.round((studiedCount / totalShortcuts) * 100);

  const filteredGroups = useMemo(() => {
    const normalizedQuery = normalize(query.trim());

    return shortcutGroups
      .filter((group) => category === "all" || group.cat === category)
      .map((group) => ({
        ...group,
        items: group.items
          .map(([keys, description], index) => {
            const slug = shortcutCategories.find(
              (item) => item.name === group.cat,
            )?.slug;
            return {
              keys,
              description,
              id: `atalho-${slug}-${index}`,
            };
          })
          .filter((item) => {
            if (!normalizedQuery) return true;
            return normalize(
              `${item.keys} ${item.description} ${group.cat}`,
            ).includes(normalizedQuery);
          }),
      }))
      .filter((group) => group.items.length > 0);
  }, [category, query]);

  const visibleCount = filteredGroups.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={Sparkles}
          value={totalShortcuts}
          label="atalhos no guia"
          hint={`${shortcutCategories.length} categorias`}
        />
        <StatCard
          icon={CheckCircle2}
          value={studiedCount}
          label="marcados como estudados"
          hint="seu progresso"
          tone="green"
        />
        <StatCard
          icon={Trophy}
          value={`${percent}%`}
          label="do guia concluído"
          hint="atualiza automaticamente"
          tone="gold"
        />
        <StatCard
          icon={Layers3}
          value={totalShortcuts}
          label="flashcards disponíveis"
          hint="memorização ativa"
          tone="brand"
        />
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-ink">Seu progresso no guia</p>
          <p className="text-xs font-semibold text-slate-500">
            {studiedCount} de {totalShortcuts} atalhos • {percent}%
          </p>
        </div>
        <ProgressBar value={percent} className="mt-3" tone="green" />
      </div>

      <div className="mt-6 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1.5 thin-scroll">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`inline-flex flex-1 shrink-0 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? "bg-brand text-white shadow-sm"
                  : "text-slate-600 hover:bg-mist"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {view === "atalhos" ? (
          <div>
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:p-5">
              <label className="relative flex-1">
                <span className="sr-only">Pesquisar atalho</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Pesquisar atalho, tecla ou função..."
                  className="w-full rounded-xl border border-line bg-mist py-2.5 pl-9 pr-9 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    aria-label="Limpar pesquisa"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="rounded-xl border border-line bg-mist px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none transition focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50 sm:w-64"
                aria-label="Filtrar por categoria"
              >
                <option value="all">Todas as categorias</option>
                {shortcutCategories.map((item) => (
                  <option key={item.slug} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 thin-scroll">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] font-bold transition ${
                  category === "all"
                    ? "bg-navy text-white"
                    : "bg-white text-slate-600 ring-1 ring-line hover:text-brand"
                }`}
              >
                Todas
              </button>
              {shortcutCategories.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setCategory(item.name)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] font-bold transition ${
                    category === item.name
                      ? "bg-navy text-white"
                      : "bg-white text-slate-600 ring-1 ring-line hover:text-brand"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs font-semibold text-slate-500">
              {visibleCount} atalho{visibleCount === 1 ? "" : "s"} encontrado
              {visibleCount === 1 ? "" : "s"}
              {query ? ` para “${query}”` : ""}
            </p>

            {filteredGroups.length ? (
              <div className="mt-3 space-y-4">
                {filteredGroups.map((group) => (
                  <article
                    key={group.cat}
                    className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_18px_rgba(23,41,79,0.04)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-mist/70 px-4 py-3 sm:px-5">
                      <h2 className="text-sm font-bold text-ink sm:text-base">
                        {group.cat}
                      </h2>
                      <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-500 ring-1 ring-line">
                        {group.items.length} atalhos
                      </span>
                    </div>
                    <ul className="divide-y divide-line">
                      {group.items.map((item) => {
                        const isStudied = Boolean(studied[item.id]);
                        return (
                          <li
                            key={item.id}
                            className="flex flex-col gap-2.5 px-4 py-3 transition hover:bg-brand-50/30 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
                          >
                            <div className="sm:w-[36%] sm:shrink-0">
                              <kbd className="max-w-full whitespace-normal text-left">
                                {item.keys}
                              </kbd>
                            </div>
                            <p className="flex-1 text-sm leading-relaxed text-slate-600">
                              {item.description}
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleStudied(item.id)}
                              aria-pressed={isStudied}
                              aria-label={
                                isStudied
                                  ? `Desmarcar ${item.keys} como estudado`
                                  : `Marcar ${item.keys} como estudado`
                              }
                              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                                isStudied
                                  ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                  : "bg-mist text-slate-500 hover:bg-brand-50 hover:text-brand"
                              }`}
                            >
                              {isStudied ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : (
                                <Circle className="h-4 w-4" />
                              )}
                              {isStudied ? "Estudado" : "Marcar"}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <Search className="mx-auto h-7 w-7 text-slate-300" />
                <p className="mt-3 text-sm font-bold text-ink">
                  Nenhum atalho encontrado
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Tente outra palavra ou selecione “Todas as categorias”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                  className="mt-4 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        ) : null}

        {view === "flashcards" ? <Flashcards /> : null}
        {view === "quiz" ? <ShortcutQuiz /> : null}
      </div>
    </section>
  );
}
