"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers3,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { questions, slugify, type Question } from "@/data";
import {
  portugueseFlashcards,
  portugueseGroups,
  portugueseSubject,
  type PortugueseFlashcard,
} from "@/data/portugues";
import { useProgress } from "@/lib/progress";
import { ProgressBar } from "@/components/ui";
import { QuestionOptions } from "@/components/questions/question-options";

type Tab = "flashcards" | "quiz" | "questoes";

const TABS: { id: Tab; label: string; icon: typeof Layers3 }[] = [
  { id: "flashcards", label: "Flashcards", icon: Layers3 },
  { id: "quiz", label: "Quiz rápido", icon: Sparkles },
  { id: "questoes", label: "Questões", icon: BookOpenCheck },
];

const PAGE_SIZE = 10;

function shuffle<T>(items: T[]) {
  const output = [...items];
  for (let index = output.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [output[index], output[target]] = [output[target], output[index]];
  }
  return output;
}

const portugueseQuestions = questions.filter(
  (question) => question.subject === portugueseSubject,
);

const portugueseTopicGroups = portugueseGroups.map((group) => ({
  ...group,
  count: portugueseQuestions.filter(
    (question) => slugify(question.topic) === group.slug,
  ).length,
}));

function topicLabel(topic: string) {
  const slug = slugify(topic);
  return (
    portugueseTopicGroups.find((group) => group.slug === slug)?.label ?? topic
  );
}

export function PortugueseStudy() {
  const [tab, setTab] = useState<Tab>("flashcards");

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-white p-1.5">
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? "bg-navy text-white shadow-sm"
                  : "text-slate-600 hover:bg-brand-50 hover:text-brand"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        {tab === "flashcards" ? <PortugueseFlashcards /> : null}
        {tab === "quiz" ? <PortugueseQuiz /> : null}
        {tab === "questoes" ? <PortugueseQuestions /> : null}
      </div>
    </section>
  );
}

function PortugueseFlashcards() {
  const { cards, setCardStatus } = useProgress();
  const [group, setGroup] = useState("all");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    if (group === "all") return portugueseFlashcards;
    return portugueseFlashcards.filter((card) => card.group === group);
  }, [group]);

  const safeIndex = deck.length ? index % deck.length : 0;
  const current: PortugueseFlashcard | undefined = deck[safeIndex];
  const knownInDeck = deck.filter((card) => cards[card.id] === "known").length;
  const percent = deck.length
    ? Math.round((knownInDeck / deck.length) * 100)
    : 0;

  function go(direction: 1 | -1) {
    if (!deck.length) return;
    setFlipped(false);
    setIndex((currentIndex) => {
      const next = currentIndex + direction;
      if (next < 0) return deck.length - 1;
      if (next >= deck.length) return 0;
      return next;
    });
  }

  function mark(status: "known" | "review") {
    if (!current) return;
    setCardStatus(current.id, status);
    go(1);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={group}
          onChange={(event) => {
            setGroup(event.target.value);
            setIndex(0);
            setFlipped(false);
          }}
          aria-label="Tema"
          className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 outline-none focus:border-brand-300 focus:ring-4 focus:ring-brand-50"
        >
          <option value="all">Todos os temas</option>
          {portugueseGroups.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.label}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
          <span>
            {deck.length ? safeIndex + 1 : 0} / {deck.length}
          </span>
          <span className="text-emerald-600">{knownInDeck} dominados</span>
        </div>
      </div>

      <ProgressBar value={percent} tone="green" className="mt-3" />

      {current ? (
        <div className="mt-4 rounded-3xl border border-line bg-white p-6 shadow-[0_10px_40px_rgba(23,41,79,0.06)] sm:p-8">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-dark">
              {current.groupLabel}
            </span>
            {cards[current.id] ? (
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  cards[current.id] === "known"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {cards[current.id] === "known" ? "Dominado" : "Para revisar"}
              </span>
            ) : null}
          </div>

          <div className="flex min-h-[14rem] flex-col items-center justify-center py-8 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              {flipped ? "Definição" : "Conceito"}
            </p>
            <p
              className={`mt-3 max-w-2xl text-balance ${
                flipped
                  ? "text-base font-medium leading-relaxed text-slate-700 sm:text-lg"
                  : "text-2xl font-black text-ink sm:text-3xl"
              }`}
            >
              {flipped ? current.definition : current.term}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setFlipped((value) => !value)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              <RotateCcw className="h-4 w-4" />
              {flipped ? "Ver conceito" : "Virar cartão"}
            </button>
            <button
              type="button"
              onClick={() => mark("known")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              Já sei
            </button>
            <button
              type="button"
              onClick={() => mark("review")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
            >
              <RotateCcw className="h-4 w-4" />
              Revisar
            </button>
          </div>
        </div>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Nenhum cartão neste tema.
        </p>
      )}

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(-1)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Anterior
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
        >
          Próximo
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function PortugueseQuiz() {
  const { recordAttempt } = useProgress();
  const [deck, setDeck] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  function start() {
    setDeck(shuffle(portugueseQuestions).slice(0, 10));
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setScore(0);
  }

  if (!deck) {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-[0_10px_40px_rgba(23,41,79,0.06)]">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand">
          <Sparkles className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-xl font-black text-ink">Quiz de Língua Portuguesa</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
          10 questões rápidas de interpretação, coesão, gramática, pontuação e
          crase. Responda e veja o comentário na hora.
        </p>
        <button
          type="button"
          onClick={start}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          <Shuffle className="h-4 w-4" />
          Iniciar quiz
        </button>
      </div>
    );
  }

  if (index >= deck.length) {
    const percent = Math.round((score / deck.length) * 100);
    return (
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-[0_10px_40px_rgba(23,41,79,0.06)]">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-soft text-[#8a681e]">
          <Target className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-2xl font-black text-ink">
          {score} de {deck.length} acertos
        </h2>
        <p className="mt-1 text-sm font-semibold text-slate-500">
          {percent}% de aproveitamento neste quiz.
        </p>
        <ProgressBar value={percent} tone="green" className="mx-auto mt-4 max-w-sm" />
        <button
          type="button"
          onClick={start}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          <RotateCcw className="h-4 w-4" />
          Refazer quiz
        </button>
      </div>
    );
  }

  const current = deck[index];
  const isCorrect = selected === current.correctIndex;

  function submit() {
    if (selected === null) return;
    const correct = selected === current.correctIndex;
    setSubmitted(true);
    if (correct) setScore((value) => value + 1);
    recordAttempt({
      questionId: current.id,
      subject: current.subject,
      selectedIndex: selected,
      correct,
    });
  }

  function next() {
    setIndex((value) => value + 1);
    setSelected(null);
    setSubmitted(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>
          Questão {index + 1} de {deck.length}
        </span>
        <span className="text-emerald-600">{score} acertos</span>
      </div>
      <ProgressBar value={((index + (submitted ? 1 : 0)) / deck.length) * 100} tone="brand" className="mt-2" />

      <div className="mt-4 rounded-3xl border border-line bg-white p-5 shadow-[0_10px_40px_rgba(23,41,79,0.06)] sm:p-7">
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-dark">
          {current.topic}
        </span>
        <h2 className="mt-3 text-base font-bold leading-relaxed text-ink sm:text-lg">
          {current.prompt}
        </h2>

        <QuestionOptions
          question={current}
          selected={selected}
          submitted={submitted}
          onSelect={setSelected}
          name={`quiz-${current.id}`}
        />

        {submitted ? (
          <div
            className={`mt-4 rounded-xl p-3.5 text-sm ${
              isCorrect ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"
            }`}
          >
            <p className="flex items-center gap-2 font-bold">
              {isCorrect ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <XCircle className="h-4 w-4" />
              )}
              {isCorrect ? "Resposta correta!" : "Resposta incorreta."}
            </p>
            <p className="mt-2 leading-relaxed text-slate-700">
              {current.explanation}
            </p>
          </div>
        ) : null}

        <div className="mt-4">
          {submitted ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
            >
              {index + 1 < deck.length ? "Próxima questão" : "Ver resultado"}
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={selected === null}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Responder
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

type AnswerState = { selected: number | null; submitted: boolean };

function PortugueseQuestions() {
  const { recordAttempt } = useProgress();
  const [topic, setTopic] = useState("all");
  const [page, setPage] = useState(1);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});

  const filtered =
    topic === "all"
      ? portugueseQuestions
      : portugueseQuestions.filter(
          (question) => slugify(question.topic) === topic,
        );

  const activeGroup = portugueseTopicGroups.find(
    (group) => group.slug === topic,
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function openTopic(slug: string) {
    setTopic(slug);
    setPage(1);
  }

  function select(question: Question, optionIndex: number) {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: {
        selected: optionIndex,
        submitted: previous[question.id]?.submitted ?? false,
      },
    }));
  }

  function submit(question: Question) {
    const answer = answers[question.id];
    if (!answer || answer.selected === null) return;
    setAnswers((previous) => ({
      ...previous,
      [question.id]: { ...answer, submitted: true },
    }));
    recordAttempt({
      questionId: question.id,
      subject: question.subject,
      selectedIndex: answer.selected,
      correct: answer.selected === question.correctIndex,
    });
  }

  if (topic === "all") {
    return (
      <div>
        <h2 className="text-lg font-black text-ink">Questões por assunto</h2>
        <p className="mt-1 text-xs text-slate-500">
          Escolha um assunto para abrir a janela só dele.{" "}
          {portugueseQuestions.length} questões de Língua Portuguesa no total.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {portugueseTopicGroups.map((group) => (
            <button
              key={group.slug}
              type="button"
              onClick={() => openTopic(group.slug)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 text-left shadow-[0_2px_18px_rgba(23,41,79,0.04)] transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_16px_40px_rgba(23,41,79,0.1)]"
            >
              <span className="flex items-center gap-3">
                <span className="rounded-xl bg-brand-50 p-2.5 text-brand">
                  <BookOpenCheck className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">
                    {group.label}
                  </span>
                  <span className="block text-[11px] font-semibold text-slate-500">
                    {group.count} questões
                  </span>
                </span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-brand transition group-hover:translate-x-1" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-mist p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => openTopic("all")}
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Todos os assuntos
        </button>
        <span className="text-xs font-semibold text-slate-500">
          {activeGroup?.label} • {filtered.length} questões • página {safePage} de{" "}
          {totalPages}
        </span>
      </div>

      <div className="mt-3 space-y-4">
        {visible.map((question) => {
          const answer = answers[question.id] ?? {
            selected: null,
            submitted: false,
          };
          const isCorrect = answer.selected === question.correctIndex;

          return (
            <article
              key={question.id}
              className="rounded-2xl border border-line bg-white p-4 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-dark">
                  {question.subject}
                </span>
                <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold text-slate-500">
                  {topicLabel(question.topic)}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold leading-relaxed text-ink sm:text-base">
                {question.prompt}
              </h3>

              <QuestionOptions
                question={question}
                selected={answer.selected}
                submitted={answer.submitted}
                onSelect={(optionIndex) => select(question, optionIndex)}
                name={`pt-${question.id}`}
              />

              {answer.submitted ? (
                <div
                  className={`mt-4 rounded-xl p-3.5 text-sm ${
                    isCorrect
                      ? "bg-emerald-50 text-emerald-900"
                      : "bg-rose-50 text-rose-900"
                  }`}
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
              ) : (
                <button
                  type="button"
                  onClick={() => submit(question)}
                  disabled={answer.selected === null}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Responder
                </button>
              )}
            </article>
          );
        })}
      </div>

      {totalPages > 1 ? (
        <div className="mt-5 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>
          <span className="text-xs font-bold text-slate-500">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand disabled:opacity-40"
          >
            Próxima
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
