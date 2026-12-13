"use client";

import {
  BookOpen,
  Check,
  ClipboardCopy,
  Headphones,
  MessageCircle,
  PauseCircle,
  Printer,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { faith, type FaithParagraph } from "@/data/faith";

function Paragraphs({ paragraphs }: { paragraphs: FaithParagraph[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-8 text-slate-700">
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className={
            paragraph.highlight
              ? "rounded-xl bg-gold-soft/60 px-3 py-2 font-semibold text-[#6f5214]"
              : ""
          }
        >
          {paragraph.text}
        </p>
      ))}
    </div>
  );
}

export function JourneyClient() {
  const [copied, setCopied] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  async function copyDeclaration() {
    const text = `${faith.declarationTitle}\n\n${faith.declaration
      .map((paragraph) => paragraph.text)
      .join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.alert("Não foi possível copiar. Selecione o texto manualmente.");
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
      `${faith.prayerTitle}. ${faith.prayer
        .map((paragraph) => paragraph.text)
        .join(" ")}`,
    );
    utterance.lang = "pt-BR";
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  function share() {
    const base =
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
      window.location.origin;
    const text = `🙏 Minha jornada de fé rumo à aprovação no Concurso TI do Piauí. Leia as orações: ${base}/jornada`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
              Propósito
            </p>
            <h2 className="mt-0.5 text-lg font-black text-ink">{faith.name}</h2>
            <p className="text-xs text-slate-500">
              {faith.goal} • {faith.city}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={speakPrayer}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-brand-200 hover:text-brand"
          >
            {speaking ? (
              <PauseCircle className="h-4 w-4" />
            ) : (
              <Headphones className="h-4 w-4" />
            )}
            {speaking ? "Parar" : "Ouvir"}
          </button>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#25d366] px-3.5 py-2.5 text-xs font-bold text-[#073b1d] transition hover:bg-[#1fbe5b]"
          >
            <MessageCircle className="h-4 w-4" />
            Compartilhar
          </button>
        </div>
      </div>

      <article className="print-card mt-6 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_10px_50px_rgba(15,29,58,0.06)]">
        <div className="relative overflow-hidden bg-gradient-to-br from-navy via-[#13244a] to-[#1d3364] px-5 py-7 text-white sm:px-8">
          <div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              Fé que sustenta
            </span>
            <h1 className="mt-4 text-balance text-2xl font-black leading-tight sm:text-3xl">
              {faith.prayerTitle}
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Uma caminhada de fé, perseverança e conquista.
            </p>
          </div>
        </div>

        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <Paragraphs paragraphs={faith.prayer} />

          <div className="no-print mt-6 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={speakPrayer}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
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
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-brand-200 hover:text-brand"
            >
              <Printer className="h-4 w-4" />
              Imprimir oração
            </button>
          </div>
        </div>
      </article>

      <article className="print-card mt-6 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-gold-soft/70 to-cream p-6 text-center sm:p-9">
        <Quote className="mx-auto h-7 w-7 text-[#b08b3e]" />
        <blockquote className="mx-auto mt-3 max-w-2xl text-balance text-xl font-black leading-snug text-ink sm:text-2xl">
          “{faith.verse.text}”
        </blockquote>
        <p className="mt-3 text-sm font-bold text-[#8a681e]">
          {faith.verse.reference}
        </p>
      </article>

      <article
        id="declaracao"
        className="print-card mt-6 scroll-mt-24 rounded-3xl border border-line bg-white p-5 shadow-[0_10px_50px_rgba(15,29,58,0.06)] sm:p-8"
      >
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-brand-50 p-2 text-brand">
            <BookOpen className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
              Declaração
            </p>
            <h2 className="text-xl font-black text-ink">
              {faith.declarationTitle}
            </h2>
          </div>
        </div>

        <div className="mt-5">
          <Paragraphs paragraphs={faith.declaration} />
        </div>

        <div className="no-print mt-6 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row">
          <button
            type="button"
            onClick={copyDeclaration}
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
            {copied ? "Declaração copiada!" : "Copiar declaração"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-brand-200 hover:text-brand"
          >
            <Printer className="h-4 w-4" />
            Imprimir
          </button>
        </div>
      </article>

      <p className="mt-6 text-center text-xs text-slate-400">
        🙏 Fé, perseverança e confiança em Deus. • {faith.name} • {faith.city}
      </p>
    </section>
  );
}
