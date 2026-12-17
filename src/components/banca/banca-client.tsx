"use client";

import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  BrainCircuit,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  Layers3,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  bancaContext,
  bancaPatterns,
  bizus,
  preProvaChecklist,
  strategyTips,
  studyPlan,
  subjectMaps,
  totalBizus,
} from "@/data";

type Tab = "mapa" | "bizus" | "padroes" | "plano";

const tabs: { id: Tab; label: string; icon: typeof Compass }[] = [
  { id: "mapa", label: "Mapa da banca", icon: Compass },
  { id: "bizus", label: `Bizus (${totalBizus})`, icon: Lightbulb },
  { id: "padroes", label: `Padrões (${bancaPatterns.length})`, icon: Sparkles },
  { id: "plano", label: "Plano de prova", icon: Calendar },
];

const weightStyles: Record<string, string> = {
  Alta: "bg-rose-50 text-rose-700",
  Média: "bg-amber-50 text-amber-700",
  Estratégica: "bg-violet-50 text-violet-700",
};

export function BancaClient() {
  const [tab, setTab] = useState<Tab>("mapa");
  const [subject, setSubject] = useState("all");
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const bizuSubjects = useMemo(
    () => Array.from(new Set(bizus.map((bizu) => bizu.subject))),
    [],
  );

  const visibleBizus = useMemo(
    () =>
      subject === "all"
        ? bizus
        : bizus.filter((bizu) => bizu.subject === subject),
    [subject],
  );

  function toggleChecked(index: number) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition ${
                active
                  ? "bg-navy text-white shadow-sm"
                  : "border border-line bg-white text-slate-600 hover:border-brand-200 hover:text-brand"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-100 bg-gradient-to-r from-brand-50 via-white to-gold-soft/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-white p-2.5 text-brand shadow-sm">
            <BrainCircuit className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-ink">
              Estude com a cabeça da banca
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
              Combine o mapa da COPESE com {totalBizus} bizus, flashcards e as
              questões autorais no estilo da prova.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/flashcards"
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-dark"
          >
            <Layers3 className="h-4 w-4" />
            Flashcards
          </Link>
          <Link
            href="/questoes"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-brand-200 hover:text-brand"
          >
            <BookOpenCheck className="h-4 w-4" />
            Questões estilo COPESE
          </Link>
        </div>
      </div>

      {tab === "mapa" ? (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <Compass className="h-4 w-4 text-brand" />
                Quem é a banca
              </h2>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                {[
                  { label: "Banca", value: bancaContext.banca },
                  { label: "Certame", value: bancaContext.certame },
                  { label: "Cargo", value: bancaContext.cargo },
                  { label: "Formato", value: bancaContext.formato },
                  { label: "Provas", value: bancaContext.provas },
                  { label: "Nível", value: bancaContext.nivel },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-line bg-mist/60 p-3"
                  >
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold leading-relaxed text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-5 text-sm font-bold text-ink">
                Perfil da banca em prova
              </h3>
              <ul className="mt-3 space-y-2">
                {bancaContext.perfil.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-relaxed text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-navy p-5 text-white shadow-[0_2px_18px_rgba(23,41,79,0.08)] sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-bold">
                  <Target className="h-4 w-4 text-gold" />
                  Dados que orientam o chute
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {bancaContext.dados.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/5 p-3"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-300">
                  Com 5 alternativas e uma correta, eliminar 2 distratores já
                  eleva seu chute de 20% para 33%. Nunca deixe questão em branco
                  sem antes eliminar o que for claramente impossível.
                </p>
              </div>

              <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p className="text-xs leading-relaxed">{bancaContext.disclaimer}</p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-lg font-black tracking-tight text-ink">
                  Mapa por disciplina
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Peso estratégico, temas quentes, como a banca costuma cobrar e
                  as trocas que ela adora testar.
                </p>
              </div>
              <span className="rounded-full bg-mist px-3 py-1 text-[11px] font-bold text-slate-500">
                {subjectMaps.length} disciplinas
              </span>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {subjectMaps.map((map) => (
                <article
                  key={map.subject}
                  className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-ink">
                      {map.subject}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        weightStyles[map.weight] ?? "bg-mist text-slate-600"
                      }`}
                    >
                      Peso {map.weight}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    <span className="font-bold text-ink">Como cai: </span>
                    {map.howCopeseCobra}
                  </p>

                  <div className="mt-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Temas quentes
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {map.hotTopics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-lg bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-dark"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-rose-100 bg-rose-50/60 p-3">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-rose-700">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Pegadinhas clássicas
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {map.traps.map((trap) => (
                        <li
                          key={trap}
                          className="flex gap-2 text-xs leading-relaxed text-rose-900"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rose-400" />
                          <span>{trap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {tab === "bizus" ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubject("all")}
              className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                subject === "all"
                  ? "bg-brand text-white"
                  : "bg-mist text-slate-600 hover:bg-brand-50 hover:text-brand"
              }`}
            >
              Todos ({bizus.length})
            </button>
            {bizuSubjects.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSubject(item)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                  subject === item
                    ? "bg-brand text-white"
                    : "bg-mist text-slate-600 hover:bg-brand-50 hover:text-brand"
                }`}
              >
                {item} ({bizus.filter((bizu) => bizu.subject === item).length})
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs font-semibold text-slate-500">
            Mostrando {visibleBizus.length} de {bizus.length} bizus. Use também o
            baralho “Bizus COPESE” nos flashcards para revisar virando os
            cartões.
          </p>

          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {visibleBizus.map((bizu) => (
              <article
                key={bizu.id}
                className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-lg bg-gold-soft p-2 text-[#8a681e]">
                    <Lightbulb className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold text-slate-500">
                    {bizu.subject}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-ink">
                  {bizu.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {bizu.bizu}
                </p>
                <div className="mt-4 space-y-2">
                  <p className="rounded-xl border border-brand-100 bg-brand-50/70 p-3 text-xs leading-relaxed text-brand-dark">
                    <span className="font-bold">Como cai: </span>
                    {bizu.howItFalls}
                  </p>
                  <p className="rounded-xl border border-rose-100 bg-rose-50/60 p-3 text-xs leading-relaxed text-rose-900">
                    <span className="font-bold">Evite: </span>
                    {bizu.avoid}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "padroes" ? (
        <div className="mt-6">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            A COPESE gosta de enunciados claros, mas com comandos variados. Estes
            são os {bancaPatterns.length} formatos que mais aparecem — treine
            reconhecer cada um e mude a forma de responder conforme o comando.
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {bancaPatterns.map((pattern, index) => (
              <article
                key={pattern.id}
                className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy text-xs font-black text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-bold text-ink">
                    {pattern.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  <span className="font-bold text-ink">Como aparece: </span>
                  {pattern.howItLooks}
                </p>
                <p className="mt-3 rounded-xl border border-line bg-mist p-3 text-xs italic leading-relaxed text-slate-600">
                  {pattern.example}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  <span className="font-bold text-brand">Como resolver: </span>
                  {pattern.howToSolve}
                </p>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "plano" ? (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                <Calendar className="h-4 w-4 text-brand" />
                Plano de 7 dias até a prova
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Um ciclo enxuto para revisar todas as disciplinas e chegar afiado
                no dia da prova.
              </p>
              <div className="mt-4 space-y-3">
                {studyPlan.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-xl border border-line bg-mist/60 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-lg bg-navy px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        {day.day}
                      </span>
                      <span className="text-sm font-bold text-ink">
                        {day.focus}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {day.tasks.map((task) => (
                        <li
                          key={task}
                          className="flex gap-2 text-xs leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                  <Clock className="h-4 w-4 text-brand" />
                  Estratégia na hora da prova
                </h2>
                <div className="mt-4 space-y-3">
                  {strategyTips.map((tip) => (
                    <div
                      key={tip.title}
                      className="rounded-xl border border-line bg-mist/60 p-3"
                    >
                      <p className="text-sm font-bold text-ink">{tip.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {tip.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-ink">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Checklist pré-prova
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  {checked.size} de {preProvaChecklist.length} itens conferidos.
                </p>
                <ul className="mt-3 space-y-2">
                  {preProvaChecklist.map((item, index) => (
                    <li key={item}>
                      <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-white/70 p-3 text-xs leading-relaxed text-slate-700 transition hover:bg-white">
                        <input
                          type="checkbox"
                          checked={checked.has(index)}
                          onChange={() => toggleChecked(index)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                        />
                        <span>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-navy p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-sm font-bold">Próximo passo</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Revise os bizus no baralho de flashcards e teste-se nas questões
                autorais no estilo COPESE.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/flashcards"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold px-4 py-2.5 text-xs font-bold text-navy transition hover:bg-[#e6c47d]"
              >
                <Layers3 className="h-4 w-4" />
                Abrir flashcards
              </Link>
              <Link
                href="/questoes"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
              >
                Treinar questões
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
