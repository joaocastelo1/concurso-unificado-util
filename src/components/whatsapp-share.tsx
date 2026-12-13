"use client";

import { MessageCircle } from "lucide-react";
import { totalQuestions } from "@/data";

const DEFAULT_TEXT = `Estou estudando para o Concurso Unificado do Piauí (Técnico em Informática). Atalhos, flashcards, ${totalQuestions} questões e orações em um só lugar:`;

export function WhatsAppShare({
  text = DEFAULT_TEXT,
  compact = false,
  className = "",
}: {
  text?: string;
  compact?: boolean;
  className?: string;
}) {
  function share() {
    const base =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      window.location.origin;
    const message = `${text} ${base}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={share}
        title="Compartilhar no WhatsApp"
        aria-label="Compartilhar no WhatsApp"
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-100 ${className}`}
      >
        <MessageCircle className="h-4.5 w-4.5" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={share}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-2.5 text-sm font-bold text-[#073b1d] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1fbe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${className}`}
    >
      <MessageCircle className="h-4 w-4" />
      Compartilhar no WhatsApp
    </button>
  );
}
