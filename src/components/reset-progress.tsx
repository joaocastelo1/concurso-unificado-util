"use client";

import { CheckCircle2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useProgress } from "@/lib/progress";

export function ResetProgress() {
  const { attempts, clearProgress, knownCount, studiedCount } = useProgress();
  const [feedback, setFeedback] = useState<string | null>(null);

  const total = studiedCount + knownCount + attempts.length;

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 5000);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  function handleReset() {
    if (total === 0) {
      setFeedback("Nenhum progresso salvo para apagar.");
      return;
    }

    const confirmed = window.confirm(
      "Isso vai apagar os atalhos estudados, os flashcards marcados e todo o histórico de questões deste navegador. Essa ação não pode ser desfeita. Deseja continuar?",
    );
    if (!confirmed) return;

    clearProgress();
    setFeedback("Progresso apagado com sucesso.");
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <button
        type="button"
        onClick={handleReset}
        className="inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-200 transition hover:border-rose-400 hover:bg-rose-500/20 hover:text-white"
      >
        <Trash2 className="h-3.5 w-3.5" />
        Resetar todo o progresso
      </button>
      {feedback ? (
        <span
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400"
          aria-live="polite"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          {feedback}
        </span>
      ) : (
        <span className="text-[11px] text-slate-500">
          Apaga atalhos, flashcards e histórico
        </span>
      )}
    </div>
  );
}
