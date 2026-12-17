"use client";

import {
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Search,
  Target,
  X,
  XCircle,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import {
  levels,
  questionMatchesArea,
  questionStats,
  questions,
  slugify,
  studyAreas,
  totalQuestions,
  type Question,
} from "@/data";
import { portugueseGroupLabels } from "@/data/portugues";
import { useProgress } from "@/lib/progress";
import { ProgressBar, StatCard } from "@/components/ui";
import { QuestionOptions } from "@/components/questions/question-options";

type ResponseState = {
  selected: number | null;
  submitted: boolean;
};

type SourceFilter = "all" | "conceitos" | "atalhos" | "copese";
type StatusFilter = "all" | "novas" | "erradas" | "acertadas";

const PAGE_SIZE = 10;

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function topicLabel(topic: string) {
  return portugueseGroupLabels[slugify(topic)] ?? topic;
}

function pageList(current: number, total: number) {
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
  const output: (number | "gap")[] = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) output.push("gap");
    output.push(page);
  });

  return output;
}

export function QuestionsClient() {
  const { attempts, recordAttempt } = useProgress();
  const [subject, setSubject] = useState("all");
  const [level, setLevel] = useState("all");
  const [source, setSource] = useState<SourceFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [responses, setResponses] = useState<Record<string, ResponseState>>({});
  const listTopRef = useRef<HTMLDivElement>(null);

  const latestByQuestion = useMemo(() => {
    const map = new Map<string, (typeof attempts)[number]>();
    for (const attempt of attempts) {
      if (!map.has(attempt.questionId)) {
        map.set(attempt.questionId, attempt);
      }
    }
    return map;
  }, [attempts]);

  const answeredCount = useMemo(() => {
    const ids = new Set<string>();
    for (const attempt of attempts) ids.add(attempt.questionId);
    return ids.size;
  }, [attempts]);

  const accuracy = attempts.length
    ? Math.round(
        (attempts.filter((attempt) => attempt.correct).length /
          attempts.length) *
          100,
      )
    : 0;

  const filtered = useMemo(() => {
    const normalizedQuery = normalize(query.trim());
    const area =
      subject === "all"
        ? null
        : (studyAreas.find((item) => item.key === subject) ?? null);

    return questions.filter((question) => {
      if (area && !questionMatchesArea(question, area)) return false;
      if (level !== "all" && question.level !== level) return false;

      const isConcept = question.id.startsWith("conceito-");
      const isShortcut = question.id.startsWith("atalho-");
      const isCopese = question.id.startsWith("copese-");
      if (source === "conceitos" && !isConcept) return false;
      if (source === "atalhos" && !isShortcut) return false;
      if (source === "copese" && !isCopese) return false;

      const latest = latestByQuestion.get(question.id);
      if (status === "novas" && latest) return false;
      if (status === "acertadas" && !latest?.correct) return false;
      if (status === "erradas" && (!latest || latest.correct)) return false;

      if (normalizedQuery) {
        const haystack = normalize(
          `${question.prompt} ${question.topic} ${question.subject}`,
        );
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });
  }, [subject, level, source, status, query, latestByQuestion]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleQuestions = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function changeFilter(callback: () => void) {
    callback();
    setPage(1);
  }

  function goToPage(nextPage: number) {
    setPage(nextPage);
    listTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetFilters() {
    setSubject("all");
    setLevel("all");
    setSource("all");
    setStatus("all");
    setQuery("");
    setPage(1);
  }

  function selectOption(question: Question, index: number) {
    setResponses((previous) => ({
      ...previous,
      [question.id]: {
        selected: index,
        submitted: previous[question.id]?.submitted ?? false,
      },
    }));
  }

  function submitQuestion(question: Question) {
    const response = responses[question.id];
    if (!response || response.selected === null) return;

    setResponses((previous) => ({
      ...previous,
      [question.id]: { ...response, submitted: true },
    }));

    recordAttempt({
      questionId: question.id,
      subject: question.subject,
      selectedIndex: response.selected,
      correct: response.selected === question.correctIndex,
    });
  }

  function resetQuestion(question: Question) {
    setResponses((previous) => ({
      ...previous,
      [question.id]: { selected: null, submitted: false },
    }));
  }

  const filtersActive =
    subject !== "all" ||
    level !== "all" ||
    source !== "all" ||
    status !== "all" ||
    query.trim() !== "";

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={BookOpenCheck}
          value={totalQuestions}
          label="questões no banco"
          hint={`${questionStats.concepts} conceitos + ${questionStats.shortcuts} atalhos + ${questionStats.copese} estilo COPESE`}
        />
        <StatCard
          icon={Target}
          value={answeredCount}
          label="questões respondidas"
          hint="no seu histórico"
          tone="green"
        />
        <StatCard
          icon={CheckCircle2}
          value={`${accuracy}%`}
          label="taxa de acerto"
          hint={`${attempts.length} tentativas registradas`}
          tone="gold"
        />
        <StatCard
          icon={Filter}
          value={filtered.length}
          label="resultados no filtro"
          hint="atualiza em tempo real"
          tone="slate"
        />
      </div>

      <div className="mt-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <p className="leading-relaxed">
          <b>Banco único e sem repetições:</b> são {totalQuestions} questões
          diferentes, com resposta correta exclusiva cada uma. O conteúdo cobre
          conceitos de TI, atalhos e Língua Portuguesa alinhados ao edital da
          COPESE e é material autoral de revisão, não questões oficiais.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-ink">Filtrar questões</h2>
          {filtersActive ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand hover:text-brand-dark"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Limpar filtros
            </button>
          ) : null}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="relative sm:col-span-2 lg:col-span-1">
            <span className="sr-only">Buscar questão</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) =>
                changeFilter(() => setQuery(event.target.value))
              }
              placeholder="Buscar enunciado ou assunto..."
              className="w-full rounded-xl border border-line bg-mist py-2.5 pl-9 pr-8 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
            />
            {query ? (
              <button
                type="button"
                onClick={() => changeFilter(() => setQuery(""))}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Limpar busca"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </label>

          <select
            value={subject}
            onChange={(event) =>
              changeFilter(() => setSubject(event.target.value))
            }
            aria-label="Disciplina ou assunto"
            className="rounded-xl border border-line bg-mist px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
          >
            <option value="all">Todas as disciplinas e assuntos</option>
            {studyAreas.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={level}
            onChange={(event) => changeFilter(() => setLevel(event.target.value))}
            aria-label="Nível"
            className="rounded-xl border border-line bg-mist px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
          >
            <option value="all">Todos os níveis</option>
            {levels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(event) =>
              changeFilter(() => setStatus(event.target.value as StatusFilter))
            }
            aria-label="Situação"
            className="rounded-xl border border-line bg-mist px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
          >
            <option value="all">Todas as situações</option>
            <option value="novas">Ainda não respondidas</option>
            <option value="erradas">Já errei</option>
            <option value="acertadas">Já acertei</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: `Todas (${questions.length})` },
              {
                id: "conceitos",
                label: `Conceitos (${questionStats.concepts})`,
              },
              {
                id: "atalhos",
                label: `Atalhos (${questionStats.shortcuts})`,
              },
              {
                id: "copese",
                label: `Estilo COPESE (${questionStats.copese})`,
              },
            ] as { id: SourceFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => changeFilter(() => setSource(item.id))}
              className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                source === item.id
                  ? "bg-navy text-white"
                  : "bg-mist text-slate-600 hover:bg-brand-50 hover:text-brand"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div ref={listTopRef} className="mt-6 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-500">
            Mostrando {visibleQuestions.length} de {filtered.length} quest
            {filtered.length === 1 ? "ão" : "ões"}
          </p>
          <p className="text-xs font-semibold text-slate-400">
            Página {safePage} de {totalPages}
          </p>
        </div>

        {visibleQuestions.length ? (
          <div className="mt-3 space-y-4">
            {visibleQuestions.map((question, index) => {
              const response = responses[question.id] ?? {
                selected: null,
                submitted: false,
              };
              const isCorrect =
                response.selected === question.correctIndex;
              const number = (safePage - 1) * PAGE_SIZE + index + 1;

              return (
                <article
                  key={question.id}
                  className="rounded-2xl border border-line bg-white p-4 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-xs font-black text-white">
                      {number}
                    </span>
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-dark">
                      {question.subject}
                    </span>
                    <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold text-slate-500">
                      {topicLabel(question.topic)}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        question.level === "Fácil"
                          ? "bg-emerald-50 text-emerald-700"
                          : question.level === "Difícil"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {question.level}
                    </span>
                    {latestByQuestion.has(question.id) ? (
                      <span className="ml-auto text-[10px] font-semibold text-slate-400">
                        Última tentativa:{" "}
                        {latestByQuestion.get(question.id)?.correct
                          ? "acerto"
                          : "erro"}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-balance text-sm font-bold leading-relaxed text-ink sm:text-base">
                    {question.prompt}
                  </h3>

                  <QuestionOptions
                    question={question}
                    selected={response.selected}
                    submitted={response.submitted}
                    onSelect={(optionIndex) =>
                      selectOption(question, optionIndex)
                    }
                    name={`questao-${question.id}`}
                  />

                  {response.submitted ? (
                    <div
                      className={`mt-4 rounded-xl p-3.5 text-sm ${
                        isCorrect
                          ? "bg-emerald-50 text-emerald-900"
                          : "bg-rose-50 text-rose-900"
                      }`}
                      aria-live="polite"
                    >
                      <p className="flex items-center gap-2 font-bold">
                        {isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        {isCorrect
                          ? "Resposta correta!"
                          : `Resposta correta: ${String.fromCharCode(65 + question.correctIndex)}`}
                      </p>
                      <p className="mt-2 leading-relaxed text-slate-700">
                        {question.explanation}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {!response.submitted ? (
                      <button
                        type="button"
                        onClick={() => submitQuestion(question)}
                        disabled={response.selected === null}
                        className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Responder
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => resetQuestion(question)}
                        className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Refazer
                      </button>
                    )}
                    <span className="self-center text-[11px] font-semibold text-slate-400">
                      {question.source}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Search className="mx-auto h-7 w-7 text-slate-300" />
            <p className="mt-3 text-sm font-bold text-ink">
              Nenhuma questão encontrada
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Ajuste a busca ou limpe os filtros para ver o banco completo.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      {totalPages > 1 ? (
        <nav
          className="mt-6 flex flex-wrap items-center justify-center gap-1.5"
          aria-label="Paginação das questões"
        >
          <button
            type="button"
            onClick={() => goToPage(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>

          {pageList(safePage, totalPages).map((item, index) =>
            item === "gap" ? (
              <span key={`gap-${index}`} className="px-1 text-slate-400">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => goToPage(item)}
                aria-current={item === safePage ? "page" : undefined}
                className={`h-9 min-w-9 rounded-lg px-2 text-xs font-bold transition ${
                  item === safePage
                    ? "bg-brand text-white"
                    : "border border-line bg-white text-slate-600 hover:border-brand-200 hover:text-brand"
                }`}
              >
                {item}
              </button>
            ),
          )}

          <button
            type="button"
            onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
          >
            Próxima
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      ) : null}

      <ProgressBar
        value={(filtered.length / questions.length) * 100}
        className="mt-6"
        tone="brand"
      />
    </section>
  );
}
