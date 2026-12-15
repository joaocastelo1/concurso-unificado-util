"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Target,
  Timer,
  Trophy,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { questionMatchesArea, questions, studyAreas, type Question } from "@/data";
import { useProgress } from "@/lib/progress";
import { ProgressBar, StatCard } from "@/components/ui";
import { QuestionOptions } from "@/components/questions/question-options";

type RunState = {
  questions: Question[];
  answers: Record<string, number | null>;
  startedAt: number;
};

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function shuffle<T>(items: T[]) {
  const output = [...items];
  for (let index = output.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [output[index], output[target]] = [output[target], output[index]];
  }
  return output;
}

export function SimuladoClient() {
  const { recordAttempt } = useProgress();
  const [subject, setSubject] = useState("all");
  const [quantity, setQuantity] = useState(10);
  const [run, setRun] = useState<RunState | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const selectedArea =
    subject === "all"
      ? null
      : (studyAreas.find((item) => item.key === subject) ?? null);

  const pool = useMemo(
    () =>
      selectedArea
        ? questions.filter((question) => questionMatchesArea(question, selectedArea))
        : questions,
    [selectedArea],
  );

  const quantityOptions = useMemo(() => {
    const base = [10, 20, 30, 40, 50, 75, 100];
    return base.filter((value) => value < pool.length);
  }, [pool.length]);

  const safeQuantity =
    quantity === 0 || quantity >= pool.length ? 0 : quantity;
  const questionsInRun = safeQuantity === 0 ? pool.length : safeQuantity;

  useEffect(() => {
    if (!run || finished) return;

    const timer = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - run.startedAt) / 1000));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [run, finished]);

  function start() {
    if (!pool.length) return;
    const selectedQuestions = shuffle(pool).slice(0, questionsInRun);
    const answers: Record<string, number | null> = {};
    for (const question of selectedQuestions) answers[question.id] = null;

    setRun({
      questions: selectedQuestions,
      answers,
      startedAt: Date.now(),
    });
    setCurrentIndex(0);
    setElapsed(0);
    setFinished(false);
  }

  function finish() {
    if (!run) return;
    const answered = Object.values(run.answers).filter(
      (answer) => answer !== null,
    ).length;
    if (
      answered < run.questions.length &&
      !window.confirm(
        `Você respondeu ${answered} de ${run.questions.length} questões. Finalizar mesmo assim?`,
      )
    ) {
      return;
    }

    setElapsed(Math.floor((Date.now() - run.startedAt) / 1000));

    run.questions.forEach((question) => {
      const selected = run.answers[question.id];
      if (selected === null || selected === undefined) return;
      recordAttempt({
        questionId: question.id,
        subject: question.subject,
        selectedIndex: selected,
        correct: selected === question.correctIndex,
      });
    });

    setFinished(true);
  }

  function reset() {
    setRun(null);
    setFinished(false);
    setCurrentIndex(0);
    setElapsed(0);
  }

  if (!run) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-7">
            <h2 className="text-xl font-black text-ink">
              Monte seu simulado
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Escolha uma disciplina e a quantidade de questões. O cronômetro
              começa ao iniciar.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Disciplina ou assunto
                </span>
                <select
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-mist px-3 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
                >
                  <option value="all">Todas as disciplinas e assuntos</option>
                  {studyAreas.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Quantidade de questões
                </span>
                <select
                  value={safeQuantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-line bg-mist px-3 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-50"
                >
                  {quantityOptions.map((item) => (
                    <option key={item} value={item}>
                      {item} questões
                    </option>
                  ))}
                  <option value={0}>Todas ({pool.length} questões)</option>
                </select>
              </label>
            </div>

            <div className="mt-4 rounded-xl bg-brand-50 p-4 text-sm text-brand-dark">
              <p className="font-bold">
                Você vai responder {questionsInRun}{" "}
                {questionsInRun === 1 ? "questão" : "questões"} de {pool.length}{" "}
                disponíveis.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-dark/80">
                O simulado usa uma seleção aleatória. Ao finalizar, você recebe
                o resultado e pode revisar cada comentário.
              </p>
            </div>

            <button
              type="button"
              onClick={start}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark sm:w-auto"
            >
              <Play className="h-4 w-4" />
              Iniciar simulado
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <StatCard
              icon={Target}
              value={pool.length}
              label="questões disponíveis"
              hint={selectedArea ? selectedArea.label : "em todas as disciplinas"}
            />
            <StatCard
              icon={Timer}
              value="Sem limite"
              label="de tempo"
              hint="cronômetro para controle"
              tone="gold"
            />
            <div className="rounded-2xl border border-line bg-white p-5 sm:col-span-2 lg:col-span-1">
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                <Flag className="h-4 w-4 text-brand" />
                Dicas para o dia da prova
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Leia o enunciado até o fim antes de olhar as alternativas.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Marque as difíceis e volte depois, sem perder o ritmo.
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Confira o comentário mesmo quando acertar.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (finished) {
    const correctCount = run.questions.filter(
      (question) =>
        run.answers[question.id] === question.correctIndex,
    ).length;
    const answeredCount = run.questions.filter(
      (question) => run.answers[question.id] !== null,
    ).length;
    const wrongCount = answeredCount - correctCount;
    const percent = Math.round((correctCount / run.questions.length) * 100);

    return (
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                Simulado finalizado
              </p>
              <h2 className="mt-1 flex items-center gap-2 text-2xl font-black text-ink">
                <Trophy className="h-6 w-6 text-gold" />
                {correctCount} de {run.questions.length} acertos
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {percent}% de aproveitamento • {formatTime(elapsed)} de duração
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              <RotateCcw className="h-4 w-4" />
              Novo simulado
            </button>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-center">
              <p className="text-xl font-black text-emerald-700">
                {correctCount}
              </p>
              <p className="text-[11px] font-semibold text-emerald-700">
                acertos
              </p>
            </div>
            <div className="rounded-xl bg-rose-50 p-3 text-center">
              <p className="text-xl font-black text-rose-700">{wrongCount}</p>
              <p className="text-[11px] font-semibold text-rose-700">erros</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-center">
              <p className="text-xl font-black text-slate-600">
                {run.questions.length - answeredCount}
              </p>
              <p className="text-[11px] font-semibold text-slate-500">
                em branco
              </p>
            </div>
          </div>

          <ProgressBar value={percent} className="mt-4" tone="green" />
        </div>

        <h3 className="mt-8 text-lg font-black text-ink">
          Revisão comentada
        </h3>
        <div className="mt-3 space-y-4">
          {run.questions.map((question, index) => {
            const selected = run.answers[question.id];
            const isCorrect = selected === question.correctIndex;
            const isBlank = selected === null;
            return (
              <article
                key={question.id}
                className="rounded-2xl border border-line bg-white p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-xs font-black text-white">
                    {index + 1}
                  </span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-dark">
                    {question.subject}
                  </span>
                  <span
                    className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      isBlank
                        ? "bg-slate-100 text-slate-500"
                        : isCorrect
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {isBlank ? (
                      "Em branco"
                    ) : isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" /> Acertou
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" /> Errou
                      </>
                    )}
                  </span>
                </div>
                <h4 className="mt-2.5 text-sm font-bold leading-relaxed text-ink sm:text-base">
                  {question.prompt}
                </h4>
                <p className="mt-2 text-xs text-slate-500">
                  Sua resposta:{" "}
                  <b className={isCorrect ? "text-emerald-700" : "text-rose-700"}>
                    {isBlank || selected === null
                      ? "não respondida"
                      : String.fromCharCode(65 + selected)}
                  </b>{" "}
                  • Correta:{" "}
                  <b className="text-emerald-700">
                    {String.fromCharCode(65 + question.correctIndex)}
                  </b>
                </p>
                <details className="mt-2 rounded-xl bg-mist p-3 text-sm text-slate-700">
                  <summary className="cursor-pointer text-xs font-bold text-brand">
                    Ver comentário
                  </summary>
                  <p className="mt-2 leading-relaxed">{question.explanation}</p>
                </details>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  const current = run.questions[currentIndex];
  const selected = current ? (run.answers[current.id] ?? null) : null;
  const answeredCount = run.questions.filter(
    (question) => run.answers[question.id] !== null,
  ).length;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 font-mono text-sm font-bold text-brand-dark">
            <Clock className="h-4 w-4" />
            {formatTime(elapsed)}
          </span>
          <div>
            <p className="text-xs font-bold text-ink">
              {answeredCount}/{run.questions.length} respondidas
            </p>
            <p className="text-[11px] text-slate-400">
              Questão {currentIndex + 1} de {run.questions.length}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-slate-500 transition hover:text-brand"
          >
            Sair
          </button>
          <button
            type="button"
            onClick={finish}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            <Flag className="h-3.5 w-3.5" />
            Finalizar
          </button>
        </div>
      </div>

      <ProgressBar
        value={(answeredCount / run.questions.length) * 100}
        className="mt-3"
        tone="green"
      />

      {current ? (
        <div className="mt-5 rounded-2xl border border-line bg-white p-4 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-xs font-black text-white">
              {currentIndex + 1}
            </span>
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-dark">
              {current.subject}
            </span>
            <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold text-slate-500">
              {current.level}
            </span>
          </div>

          <h2 className="mt-3 text-balance text-base font-bold leading-relaxed text-ink sm:text-lg">
            {current.prompt}
          </h2>

          <QuestionOptions
            question={current}
            selected={selected}
            submitted={false}
            onSelect={(optionIndex) =>
              setRun((previous) =>
                previous
                  ? {
                      ...previous,
                      answers: {
                        ...previous.answers,
                        [current.id]: optionIndex,
                      },
                    }
                  : previous,
              )
            }
            name={`simulado-${current.id}`}
          />

          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
              disabled={currentIndex === 0}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Anterior
            </button>

            {currentIndex < run.questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((index) =>
                    Math.min(run.questions.length - 1, index + 1),
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
              >
                Próxima
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finish}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                <Flag className="h-4 w-4" />
                Finalizar simulado
              </button>
            )}
          </div>
        </div>
      ) : null}

      <div className="mt-4 rounded-2xl border border-line bg-white p-4">
        <p className="text-xs font-bold text-slate-500">
          Navegação rápida
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {run.questions.map((question, index) => {
            const answered = run.answers[question.id] !== null;
            const active = index === currentIndex;
            return (
              <button
                key={question.id}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`h-8 w-8 rounded-lg text-[11px] font-bold transition ${
                  active
                    ? "bg-navy text-white"
                    : answered
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-mist text-slate-500 hover:bg-brand-50 hover:text-brand"
                }`}
                aria-label={`Ir para a questão ${index + 1}`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <ChevronLeft className="h-3.5 w-3.5" />
          <ChevronRight className="h-3.5 w-3.5" />
          Use os botões ou a navegação rápida
        </span>
        <span>As respostas só aparecem ao finalizar</span>
      </div>
    </section>
  );
}
