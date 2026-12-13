"use client";

import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { useState } from "react";
import { shortcutQuiz } from "@/data";
import { useProgress } from "@/lib/progress";

export function ShortcutQuiz() {
  const { recordAttempt } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const score = shortcutQuiz.reduce(
    (total, question, index) =>
      total + (answers[index] === question.a ? 1 : 0),
    0,
  );

  function submit() {
    setSubmitted(true);
    shortcutQuiz.forEach((question, index) => {
      const selected = answers[index];
      if (selected === undefined) return;
      recordAttempt({
        questionId: `atalho-quiz-${index + 1}`,
        subject: "Atalhos de Informática",
        selectedIndex: selected,
        correct: selected === question.a,
      });
    });
  }

  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
            <Trophy className="h-5 w-5 text-gold" />
            Simulado rápido de atalhos
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {shortcutQuiz.length} perguntas • responda e confira o comentário.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-mist px-3 py-2 text-xs font-bold text-slate-600">
            {answeredCount}/{shortcutQuiz.length} respondidas
          </span>
          {submitted ? (
            <span
              className={`rounded-xl px-3 py-2 text-xs font-bold ${
                score >= shortcutQuiz.length * 0.7
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {score} de {shortcutQuiz.length} acertos
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {shortcutQuiz.map((question, questionIndex) => {
          const selected = answers[questionIndex];
          const isCorrect = selected === question.a;

          return (
            <article
              key={question.q}
              className="rounded-2xl border border-line bg-white p-4 sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-black text-brand">
                  {questionIndex + 1}
                </span>
                <h3 className="pt-0.5 text-sm font-bold leading-relaxed text-ink sm:text-base">
                  {question.q}
                </h3>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {question.o.map((option, optionIndex) => {
                  const picked = selected === optionIndex;
                  const correct = question.a === optionIndex;
                  let stateClass =
                    "border-line bg-white hover:border-brand-200 hover:bg-brand-50/50";
                  if (submitted && correct) {
                    stateClass = "border-emerald-300 bg-emerald-50";
                  } else if (submitted && picked && !correct) {
                    stateClass = "border-rose-300 bg-rose-50";
                  } else if (picked) {
                    stateClass = "border-brand bg-brand-50";
                  }

                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm transition ${stateClass} ${
                        submitted ? "cursor-default" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={`atalho-q-${questionIndex}`}
                        checked={picked ?? false}
                        disabled={submitted}
                        onChange={() =>
                          setAnswers((previous) => ({
                            ...previous,
                            [questionIndex]: optionIndex,
                          }))
                        }
                        className="mt-0.5 h-4 w-4 accent-brand"
                      />
                      <span className="leading-relaxed text-slate-700">
                        <b className="text-ink">
                          {String.fromCharCode(65 + optionIndex)})
                        </b>{" "}
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>

              {submitted ? (
                <div
                  className={`mt-3 flex gap-2 rounded-xl p-3 text-sm ${
                    isCorrect
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-rose-50 text-rose-800"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <p className="font-bold">
                      {isCorrect
                        ? "Correto!"
                        : selected === undefined
                          ? "Não respondida."
                          : `Resposta correta: ${String.fromCharCode(65 + question.a)}`}
                    </p>
                    <p className="mt-1 leading-relaxed">{question.e}</p>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={submit}
          disabled={submitted}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCircle2 className="h-4 w-4" />
          Corrigir respostas
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
        >
          <RotateCcw className="h-4 w-4" />
          Refazer simulado
        </button>
      </div>
    </div>
  );
}
