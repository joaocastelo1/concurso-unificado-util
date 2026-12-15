"use client";

import { CheckCircle2, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useProgress } from "@/lib/progress";

export function ResetProgress({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const { attempts, clearProgress, knownCount, studiedCount } = useProgress();
  const [feedback, setFeedback] = useState<string | null>(null);

  const total = studiedCount + knownCount + attempts.length;
  const isLight = variant === "light";

  const buttonTone = isLight
    ? "border-rose-300 bg-rose-50 text-rose-600 hover:border-rose-400 hover:bg-rose-100"
    : "border-rose-400/40 bg-rose-500/10 text-rose-200 hover:border-rose-400 hover:bg-rose-500/20 hover:text-white";
  const helperTone = isLight ? "text-slate-500" : "text-slate-400";
  const iconTone = isLight ? "text-emerald-600" : "text-emerald-400";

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
        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${buttonTone}`}
      >
        <Trash2 className="h-3.5 w-3.5" />
        Resetar todo o progresso
      </button>
      {feedback ? (
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${helperTone}`}
          aria-live="polite"
        >
          <CheckCircle2 className={`h-3.5 w-3.5 ${iconTone}`} />
          {feedback}
        </span>
      ) : (
        <span className={`text-[11px] ${helperTone}`}>
          Apaga atalhos, flashcards e histórico
        </span>
      )}
    </div>
  );
}
