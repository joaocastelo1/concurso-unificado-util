import { HeartHandshake, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { ResetProgress } from "@/components/reset-progress";
import { WhatsAppShare } from "@/components/whatsapp-share";

const columns = [
  {
    title: "Estudar",
    links: [
      { href: "/portugues", label: "Língua Portuguesa" },
      { href: "/atalhos", label: "Guia de atalhos" },
      { href: "/flashcards", label: "Flashcards" },
      { href: "/questoes", label: "Banco de questões" },
      { href: "/banca", label: "Mapa da Banca COPESE" },
      { href: "/simulado", label: "Simulado" },
      { href: "/desempenho", label: "Meu desempenho" },
    ],
  },
  {
    title: "Fé e foco",
    links: [
      { href: "/oracoes", label: "Orações diárias" },
      { href: "/jornada", label: "Jornada de fé" },
      { href: "/jornada#declaracao", label: "Declaração de fé" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="[&_span.text-ink]:text-white [&_span.text-slate-500]:text-slate-400">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Um espaço gratuito de revisão para o Concurso Unificado do Piauí,
              cargo de Técnico em Informática. Conteúdo autoral de estudo, sem
              vínculo oficial com a COPESE.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-300 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <HeartHandshake className="h-4 w-4 text-gold" />
              Compartilhe com quem estuda
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Envie o link pelo WhatsApp. O cartão de compartilhamento já leva
              a logo do projeto.
            </p>
            <WhatsAppShare className="mt-4 w-full" />
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
              <MessageCircle className="h-3.5 w-3.5" />
              Link com prévia e logo no WhatsApp
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>© 2026 Concurso TI PI. Feito para estudar com foco.</p>
            <p className="text-slate-500">
              João Castelo • Pedro II – PI • Conteúdo de revisão
            </p>
          </div>
          <ResetProgress />
        </div>
      </div>
    </footer>
  );
}
