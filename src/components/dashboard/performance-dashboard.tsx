"use client";

import {
  BarChart3,
  BookOpenCheck,
  CheckCircle2,
  Clapperboard,
  Compass,
  Languages,
  Layers3,
  Target,
  Trophy,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import {
  questionMatchesArea,
  questions,
  studyAreas,
  totalFlashcards,
  totalQuestions,
  totalShortcuts,
} from "@/data";
import { useProgress } from "@/lib/progress";
import { ProgressBar, StatCard } from "@/components/ui";
import { ResetProgress } from "@/components/reset-progress";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

export function PerformanceDashboard() {
  const { attempts, cards, knownCount, studiedCount } = useProgress();

  const data = useMemo(() => {
    const answeredIds = new Set(attempts.map((attempt) => attempt.questionId));
    const correct = attempts.filter((attempt) => attempt.correct).length;
    const accuracy = attempts.length
      ? Math.round((correct / attempts.length) * 100)
      : 0;
    const reviewCount = Object.values(cards).filter(
      (status) => status === "review",
    ).length;

    const byArea = studyAreas.map((area) => {
      const areaQuestions = questions.filter((question) =>
        questionMatchesArea(question, area),
      );
      const areaIds = new Set(areaQuestions.map((question) => question.id));
      const areaAttempts = attempts.filter((attempt) =>
        areaIds.has(attempt.questionId),
      );
      const answered = new Set(
        areaAttempts.map((attempt) => attempt.questionId),
      ).size;
      const areaCorrect = areaAttempts.filter(
        (attempt) => attempt.correct,
      ).length;

      return {
        key: area.key,
        label: area.label,
        total: areaQuestions.length,
        answered,
        attempts: areaAttempts.length,
        accuracy: areaAttempts.length
          ? Math.round((areaCorrect / areaAttempts.length) * 100)
          : 0,
        coverage: areaQuestions.length
          ? Math.round((answered / areaQuestions.length) * 100)
          : 0,
      };
    });

    const recent = attempts.slice(0, 8).map((attempt) => ({
      ...attempt,
      question: questions.find((question) => question.id === attempt.questionId),
    }));

    return {
      answeredUnique: answeredIds.size,
      correct,
      wrong: attempts.length - correct,
      accuracy,
      reviewCount,
      byArea,
      recent,
    };
  }, [attempts, cards]);

  const questionCoverage = totalQuestions
    ? Math.round((data.answeredUnique / totalQuestions) * 100)
    : 0;
  const shortcutCoverage = totalShortcuts
    ? Math.round((studiedCount / totalShortcuts) * 100)
    : 0;
  const flashcardMastery = totalFlashcards
    ? Math.round((knownCount / totalFlashcards) * 100)
    : 0;

  const progressItems = [
    {
      label: "Cobertura do banco de questões",
      value: questionCoverage,
      detail: `${data.answeredUnique} de ${totalQuestions} questões únicas`,
      tone: "brand" as const,
    },
    {
      label: "Atalhos estudados",
      value: shortcutCoverage,
      detail: `${studiedCount} de ${totalShortcuts} atalhos`,
      tone: "green" as const,
    },
    {
      label: "Flashcards dominados",
      value: flashcardMastery,
      detail: `${knownCount} de ${totalFlashcards} cartões`,
      tone: "gold" as const,
    },
  ];

  const quickActions = [
    { href: "/portugues", label: "Português", icon: Languages },
    { href: "/atalhos", label: "Atalhos", icon: Layers3 },
    { href: "/flashcards", label: "Flashcards", icon: Layers3 },
    { href: "/questoes", label: "Questões", icon: BookOpenCheck },
    { href: "/banca", label: "Mapa da banca", icon: Compass },
    { href: "/simulado", label: "Simulado", icon: Clapperboard },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-ink">Continuar estudando</p>
          <p className="text-xs text-slate-500">
            Escolha um módulo e siga de onde parou.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-mist px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand"
              >
                <Icon className="h-3.5 w-3.5" />
                {action.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard
          icon={BookOpenCheck}
          value={data.answeredUnique}
          label="questões respondidas"
          hint={`${attempts.length} tentativas registradas`}
        />
        <StatCard
          icon={Target}
          value={`${data.accuracy}%`}
          label="taxa de acerto"
          hint={`${data.correct} acertos • ${data.wrong} erros`}
          tone="green"
        />
        <StatCard
          icon={Layers3}
          value={studiedCount}
          label="atalhos estudados"
          hint={`de ${totalShortcuts} atalhos`}
          tone="slate"
        />
        <StatCard
          icon={Trophy}
          value={knownCount}
          label="flashcards dominados"
          hint={`${data.reviewCount} em revisão`}
          tone="gold"
        />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
          <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
            <BarChart3 className="h-4 w-4 text-brand" />
            Progresso geral
          </h2>
          <div className="mt-5 space-y-5">
            {progressItems.map((item) => (
              <div key={item.label}>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-ink">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </div>
                  <span className="text-lg font-black text-ink">
                    {item.value}%
                  </span>
                </div>
                <ProgressBar
                  value={item.value}
                  tone={item.tone}
                  className="mt-2"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Resumo do estudo
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">Tentativas registradas</dt>
                <dd className="font-bold text-ink">{attempts.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">Acertos</dt>
                <dd className="font-bold text-emerald-600">{data.correct}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">Erros</dt>
                <dd className="font-bold text-rose-600">{data.wrong}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-500">Cartões em revisão</dt>
                <dd className="font-bold text-amber-600">{data.reviewCount}</dd>
              </div>
            </dl>
          </div>
          <ResetProgress variant="light" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
        <h2 className="text-sm font-bold text-ink">
          Desempenho por disciplina e assunto
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Acompanhe quantas questões você já respondeu e sua taxa de acerto em
          cada disciplina e em cada assunto de Português.
        </p>

        <div className="mt-5 space-y-4">
          {data.byArea.map((item) => (
            <div
              key={item.key}
              className="rounded-xl border border-line bg-mist/60 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-ink">{item.label}</p>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    item.attempts === 0
                      ? "bg-slate-100 text-slate-500"
                      : item.accuracy >= 70
                        ? "bg-emerald-50 text-emerald-700"
                        : item.accuracy >= 50
                          ? "bg-amber-50 text-amber-700"
                          : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {item.attempts === 0
                    ? "Não iniciado"
                    : `${item.accuracy}% de acerto`}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                <span>
                  {item.answered} de {item.total} questões vistas
                </span>
                <span>{item.coverage}%</span>
              </div>
              <ProgressBar value={item.coverage} tone="brand" className="mt-1.5" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
        <h2 className="text-sm font-bold text-ink">Últimas respostas</h2>

        {data.recent.length ? (
          <ul className="mt-4 divide-y divide-line">
            {data.recent.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span
                  className={`mt-0.5 rounded-lg p-1.5 ${
                    item.correct
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-rose-50 text-rose-600"
                  }`}
                >
                  {item.correct ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">
                    {item.question?.prompt ?? "Questão respondida"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {item.subject} • {dateFormatter.format(new Date(item.createdAt))}
                  </p>
                </div>
                <span
                  className={`self-center text-[11px] font-bold ${
                    item.correct ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {item.correct ? "Acerto" : "Erro"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-mist/60 px-6 py-10 text-center">
            <BarChart3 className="mx-auto h-7 w-7 text-slate-300" />
            <p className="mt-3 text-sm font-bold text-ink">
              Seu histórico ainda está vazio
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Responda questões no banco ou faça um simulado para começar a
              acompanhar seu progresso.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
