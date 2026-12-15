"use client";

import {
  BookOpen,
  Check,
  ClipboardCopy,
  HandHeart,
  Headphones,
  MessageCircle,
  PauseCircle,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { prayerOrder, prayers, type PrayerKey } from "@/data";

const tabLabels: Record<PrayerKey, { label: string; hint: string }> = {
  procrastinacao: {
    label: "Fé e foco",
    hint: "Disciplina e constância",
  },
  concurso: {
    label: "Aprovação",
    hint: "Concurso TI • COPESE",
  },
  curta: {
    label: "Pré-prova",
    hint: "Leitura rápida",
  },
};

export function PrayersClient() {
  const [active, setActive] = useState<PrayerKey>("procrastinacao");
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const prayer = prayers[active];

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  async function copyPrayer() {
    const text = `${prayer.titulo}\n\n${prayer.estrofes.join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.alert(
        "Não foi possível copiar automaticamente. Selecione o texto manualmente.",
      );
    }
  }

  function speakPrayer() {
    if (typeof window.speechSynthesis === "undefined") {
      window.alert("Seu navegador não suporta leitura de voz.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${prayer.titulo}. ${prayer.estrofes.join(" ")}`,
    );
    utterance.lang = "pt-BR";
    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  function sharePrayer() {
    const base =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      window.location.origin;
    const text = `🙏 ${prayer.titulo} — ${prayer.subtitulo}. Leia no Concurso TI PI: ${base}/oracoes`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {prayerOrder.map((key) => {
          const selected = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActive(key);
                setCopied(false);
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                selected
                  ? "border-navy bg-navy text-white shadow-lg shadow-navy/10"
                  : "border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand-200"
              }`}
            >
              <span
                className={`inline-flex rounded-lg p-2 ${
                  selected
                    ? "bg-white/10 text-gold"
                    : "bg-gold-soft text-[#8a681e]"
                }`}
              >
                <HandHeart className="h-4 w-4" />
              </span>
              <p className="mt-3 text-sm font-bold">{tabLabels[key].label}</p>
              <p
                className={`mt-0.5 text-[11px] ${
                  selected ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {tabLabels[key].hint}
              </p>
            </button>
          );
        })}
      </div>

      <article className="mt-6 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_50px_rgba(15,29,58,0.06)]">
        <div className="relative overflow-hidden bg-gradient-to-br from-navy via-[#13244a] to-[#1d3364] px-5 py-7 text-white sm:px-8 sm:py-9">
          <div
            className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-gold/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              {prayer.badge}
            </span>
            <h2 className="mt-4 text-balance text-2xl font-black leading-tight sm:text-3xl">
              {prayer.titulo}
            </h2>
            <p className="mt-2 text-sm text-slate-300">{prayer.subtitulo}</p>
          </div>
        </div>

        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <div className="space-y-4 text-[15px] leading-8 text-slate-700">
            {prayer.estrofes.map((paragraph, index) => (
              <p key={index} className="first-letter:font-bold first-letter:text-brand">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={copyPrayer}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-brand text-white hover:bg-brand-dark"
              }`}
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <ClipboardCopy className="h-4 w-4" />
              )}
              {copied ? "Copiada!" : "Copiar oração"}
            </button>

            <button
              type="button"
              onClick={speakPrayer}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-brand-200 hover:text-brand"
            >
              {speaking ? (
                <PauseCircle className="h-4 w-4" />
              ) : (
                <Headphones className="h-4 w-4" />
              )}
              {speaking ? "Parar áudio" : "Ouvir oração"}
            </button>

            <button
              type="button"
              onClick={sharePrayer}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-2.5 text-sm font-bold text-[#073b1d] transition hover:bg-[#1fbe5b]"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar no WhatsApp
            </button>
          </div>
        </div>
      </article>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gold/30 bg-gold-soft/50 p-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#8a681e]">
            <BookOpen className="h-4 w-4" />
            Palavra para o dia
          </p>
          <blockquote className="mt-3 text-lg font-bold leading-snug text-ink">
            “Posso todas as coisas naquele que me fortalece.”
          </blockquote>
          <p className="mt-2 text-sm font-semibold text-[#8a681e]">
            Filipenses 4:13
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand">
            <HandHeart className="h-4 w-4" />
            Como usar
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Leia pela manhã para começar com foco, antes de estudar para acalmar
            a mente ou no dia da prova para lembrar que você não está sozinho.
            Você também pode ouvir e levar o texto no celular.
          </p>
        </div>
      </div>
    </section>
  );
}
