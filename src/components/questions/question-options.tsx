"use client";

import { Check, X } from "lucide-react";
import type { Question } from "@/data";

export function QuestionOptions({
  question,
  selected,
  submitted,
  onSelect,
  name,
}: {
  question: Question;
  selected: number | null;
  submitted: boolean;
  onSelect: (index: number) => void;
  name: string;
}) {
  return (
    <fieldset className="mt-4 grid gap-2" disabled={submitted}>
      <legend className="sr-only">Alternativas</legend>
      {question.options.map((option, index) => {
        const picked = selected === index;
        const correct = question.correctIndex === index;
        const showCorrect = submitted && correct;
        const showWrong = submitted && picked && !correct;

        let className =
          "border-line bg-white hover:border-brand-200 hover:bg-brand-50/40";
        if (showCorrect) className = "border-emerald-300 bg-emerald-50";
        else if (showWrong) className = "border-rose-300 bg-rose-50";
        else if (picked) className = "border-brand bg-brand-50";

        return (
          <label
            key={`${question.id}-${option.letter}`}
            className={`flex items-start gap-3 rounded-xl border p-3 transition sm:p-3.5 ${className} ${
              submitted ? "cursor-default" : "cursor-pointer"
            }`}
          >
            <input
              type="radio"
              name={name}
              checked={picked}
              onChange={() => onSelect(index)}
              className="sr-only"
            />
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                showCorrect
                  ? "bg-emerald-600 text-white"
                  : showWrong
                    ? "bg-rose-600 text-white"
                    : picked
                      ? "bg-brand text-white"
                      : "bg-mist text-slate-500"
              }`}
            >
              {showCorrect ? (
                <Check className="h-4 w-4" />
              ) : showWrong ? (
                <X className="h-4 w-4" />
              ) : (
                option.letter
              )}
            </span>
            <span className="pt-0.5 text-sm leading-relaxed text-slate-700">
              {option.text}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
