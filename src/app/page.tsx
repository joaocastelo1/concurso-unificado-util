import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  BrainCircuit,
  CheckCircle2,
  Clapperboard,
  Cloud,
  Compass,
  GraduationCap,
  HandHeart,
  Languages,
  Layers3,
  Sparkles,
  Star,
  Target,
  Timer,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { WhatsAppShare } from "@/components/whatsapp-share";
import {
  bancaPatterns,
  prayers,
  studyAreas,
  subjects,
  totalBizus,
  totalFlashcards,
  totalQuestions,
  totalShortcuts,
} from "@/data";

const modules = [
  {
    href: "/portugues",
    icon: Languages,
    title: "Língua Portuguesa",
    description:
      "Questões, flashcards e quiz de interpretação, coesão, gramática, pontuação, concordância e crase para a prova da COPESE.",
    tag: "Leitura • Gramática",
    color: "bg-rose-50 text-rose-700",
  },
  {
    href: "/atalhos",
    icon: Sparkles,
    title: "Guia de atalhos",
    description:
      "223 atalhos de Windows, Office e LibreOffice com busca, progresso e flashcards para memorizar de verdade.",
    tag: "Windows • Office • LibreOffice",
    color: "bg-brand-50 text-brand",
  },
  {
    href: "/banca",
    icon: Compass,
    title: "Mapa da Banca COPESE",
    description: `Perfil da banca, ${bancaPatterns.length} padrões de enunciado, temas quentes por disciplina e ${totalBizus} bizus para gabaritar a prova.`,
    tag: "Estratégia • Bizus",
    color: "bg-sky-50 text-sky-700",
  },
  {
    href: "/flashcards",
    icon: Layers3,
    title: "Flashcards",
    description: `${totalFlashcards} cartões de conceitos de TI, Português, atalhos e bizus. Vire o cartão, tente lembrar e marque o que já domina.`,
    tag: "Memorização ativa",
    color: "bg-gold-soft text-[#8a681e]",
  },
  {
    href: "/questoes",
    icon: BookOpenCheck,
    title: "Banco de questões",
    description: `${totalQuestions} questões únicas de Técnico em Informática, com filtros, comentários e acompanhamento de acertos.`,
    tag: `${studyAreas.length} disciplinas e assuntos`,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    href: "/simulado",
    icon: Clapperboard,
    title: "Simulado cronometrado",
    description:
      "Monte um simulado por disciplina, responda no ritmo da prova e confira o resultado comentado no final.",
    tag: "Treino de prova",
    color: "bg-violet-50 text-violet-700",
  },
  {
    href: "/desempenho",
    icon: BarChart3,
    title: "Meu desempenho",
    description:
      "Acompanhe seu progresso: questões respondidas, taxa de acerto, atalhos estudados e flashcards dominados por disciplina.",
    tag: "Painel do estudante",
    color: "bg-rose-50 text-rose-700",
  },
  {
    href: "/oracoes",
    icon: HandHeart,
    title: "Orações diárias",
    description:
      "Três orações para foco, disciplina e aprovação. Leia, ouça ou copie para levar com você.",
    tag: "Fé e constância",
    color: "bg-amber-50 text-amber-700",
  },
  {
    href: "/jornada",
    icon: GraduationCap,
    title: "Jornada de fé",
    description:
      "Oração profética, palavra e declaração de fé para lembrar por que você começou e continuar firme.",
    tag: "Propósito",
    color: "bg-sky-50 text-sky-700",
  },
];

const steps = [
  {
    icon: Layers3,
    title: "1. Memorize",
    text: "Use os flashcards dos atalhos para fixar as combinações mais cobradas.",
  },
  {
    icon: Target,
    title: "2. Pratique",
    text: "Resolva questões por disciplina e use o comentário para entender o erro.",
  },
  {
    icon: Timer,
    title: "3. Simule",
    text: "Faça um simulado cronometrado e acompanhe sua evolução até a prova.",
  },
];

export default function Home() {
  const prayerCount = Object.keys(prayers).length;

  return (
    <div>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 dot-grid opacity-20" aria-hidden="true" />
        <div
          className="absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-brand/35 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 left-1/3 h-[24rem] w-[24rem] rounded-full bg-gold/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:px-8 lg:pb-24 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              <Star className="h-3.5 w-3.5 fill-gold" />
              Concurso Unificado do Piauí • COPESE
            </span>

            <h1 className="mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Sua preparação para{" "}
              <span className="text-[#9daeff]">Técnico em Informática</span> em
              um só lugar.
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg">
              Flashcards de conceitos, atalhos e bizus, {totalQuestions}{" "}
              questões comentadas, simulados e orações para estudar com técnica,
              constância e fé — da primeira revisão até o dia da prova.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/flashcards"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-brand-50"
              >
                <Layers3 className="h-4 w-4" />
                Começar pelos flashcards
              </Link>
              <Link
                href="/simulado"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <BrainCircuit className="h-4 w-4 text-gold" />
                Fazer um simulado
              </Link>
              <Link
                href="/desempenho"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <BarChart3 className="h-4 w-4 text-emerald-300" />
                Meu painel
              </Link>
              <WhatsAppShare className="sm:ml-1" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                100% gratuito
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cloud className="h-4 w-4 text-sky-400" />
                Sem tela de login
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-gold" />
                Conteúdo autoral de revisão
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -left-4 top-8 h-28 w-28 rotate-6 rounded-2xl border border-white/10 bg-white/5" />
            <div className="absolute -right-3 bottom-10 h-24 w-24 -rotate-6 rounded-2xl border border-white/10 bg-white/5" />

            <div className="animate-float-in relative rounded-3xl border border-white/15 bg-white p-5 text-ink shadow-2xl shadow-black/30">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand">
                  Flashcard
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  1 / 223
                </span>
              </div>
              <div className="mt-6 rounded-2xl bg-navy px-5 py-8 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Qual é o atalho?
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-sm font-bold text-white">
                    Ctrl
                  </span>
                  <span className="text-slate-500">+</span>
                  <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-sm font-bold text-white">
                    Shift
                  </span>
                  <span className="text-slate-500">+</span>
                  <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-sm font-bold text-white">
                    Esc
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-line bg-mist px-4 py-3">
                <div>
                  <p className="text-xs font-bold text-ink">
                    Gerenciador de Tarefas
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Windows • Sistema
                  </p>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                  Já sei
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-50 py-2 text-[11px] font-bold text-brand">
                  <ArrowRight className="h-3.5 w-3.5" />
                  Virar cartão
                </span>
                <span className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gold-soft py-2 text-[11px] font-bold text-[#8a681e]">
                  <Star className="h-3.5 w-3.5" />
                  Revisar
                </span>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-4 hidden w-64 rounded-2xl border border-line bg-white p-4 text-ink shadow-xl shadow-black/20 sm:block">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                  <BookOpenCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    Questão respondida
                  </p>
                  <p className="text-sm font-bold text-ink">Acertou! +1</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-4/5 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {[
            { value: totalShortcuts, label: "atalhos organizados", icon: Sparkles },
            { value: totalQuestions, label: "questões comentadas", icon: BookOpenCheck },
            { value: subjects.length, label: "disciplinas", icon: Target },
            { value: prayerCount, label: "orações de foco", icon: HandHeart },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-line bg-white p-4 shadow-[0_8px_30px_rgba(15,29,58,0.06)] sm:p-5"
              >
                <div className="flex items-center gap-2 text-brand">
                  <Icon className="h-4 w-4" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Conteúdo
                  </span>
                </div>
                <p className="mt-3 text-3xl font-black tracking-tight text-ink">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Tudo em um só lugar
          </span>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Escolha por onde estudar hoje
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Cada módulo funciona no celular e no computador. Seu progresso fica
            salvo e, com o Supabase configurado, sincroniza na nuvem.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                key={module.href}
                href={module.href}
                className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[0_2px_18px_rgba(23,41,79,0.04)] transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_16px_40px_rgba(23,41,79,0.1)]"
              >
                <span className={`w-fit rounded-xl p-2.5 ${module.color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  {module.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {module.description}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    {module.tag}
                  </span>
                  <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
              Método simples
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
              Memorizar, praticar e simular
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
              Um ciclo curto que cabe na rotina: cinco minutos de flashcards,
              uma rodada de questões e um simulado por semana.
            </p>

            <div className="mt-8 space-y-4">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-line bg-mist p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-9">
            <div
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/40 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                <HandHeart className="h-3.5 w-3.5" />
                Fé e foco
              </span>
              <blockquote className="mt-5 text-balance text-2xl font-bold leading-snug sm:text-3xl">
                “Posso todas as coisas naquele que me fortalece.”
              </blockquote>
              <p className="mt-3 text-sm font-semibold text-gold">
                Filipenses 4:13
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                Antes de abrir o caderno, respire, ore e escolha uma tarefa.
                Comece pequeno. Continue firme. A constância de hoje é a
                aprovação de amanhã.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/oracoes"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-bold text-navy transition hover:bg-[#e6c47d]"
                >
                  <HandHeart className="h-4 w-4" />
                  Ler as orações
                </Link>
                <Link
                  href="/jornada"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <GraduationCap className="h-4 w-4" />
                  Minha jornada de fé
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 sm:p-9 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Compartilhe com quem também está na luta
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Envie pelo WhatsApp: o link abre com a logo e a descrição do
              projeto no cartão de prévia. Estudar junto também é estratégia.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppShare />
            <Link
              href="/questoes"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:border-brand-200 hover:text-brand"
            >
              Ver questões
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
