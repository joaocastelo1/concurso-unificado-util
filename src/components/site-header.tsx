"use client";

import {
  BarChart3,
  BookOpenCheck,
  BrainCircuit,
  Clapperboard,
  Compass,
  HandHeart,
  Home,
  Languages,
  Layers3,
  Menu,
  Sparkles,
  X,
  Cloud,
  CloudOff,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { WhatsAppShare } from "@/components/whatsapp-share";
import { useProgress } from "@/lib/progress";

const links = [
  { href: "/", label: "Início", icon: Home },
  { href: "/portugues", label: "Português", icon: Languages },
  { href: "/atalhos", label: "Atalhos", icon: Sparkles },
  { href: "/flashcards", label: "Flashcards", icon: Layers3 },
  { href: "/questoes", label: "Questões", icon: BookOpenCheck },
  { href: "/banca", label: "Banca", icon: Compass },
  { href: "/simulado", label: "Simulado", icon: Clapperboard },
  { href: "/desempenho", label: "Desempenho", icon: BarChart3 },
  { href: "/oracoes", label: "Orações", icon: HandHeart },
];

function SyncBadge() {
  const { syncState } = useProgress();

  const config = {
    local: {
      label: "Progresso local",
      icon: CloudOff,
      className: "border-slate-200 bg-white text-slate-500",
    },
    syncing: {
      label: "Sincronizando",
      icon: RefreshCw,
      className: "border-brand-200 bg-brand-50 text-brand-dark",
    },
    online: {
      label: "Progresso online",
      icon: Cloud,
      className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
    error: {
      label: "Modo local",
      icon: CloudOff,
      className: "border-amber-200 bg-amber-50 text-amber-700",
    },
  }[syncState];

  const Icon = config.icon;

  return (
    <span
      className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold 2xl:inline-flex ${config.className}`}
      title={
        syncState === "online"
          ? "Seu progresso está sincronizado com o Supabase"
          : "Seu progresso está salvo neste navegador"
      }
    >
      <Icon
        className={`h-3.5 w-3.5 ${syncState === "syncing" ? "animate-spin" : ""}`}
      />
      {config.label}
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Ir para a página inicial" onClick={() => setOpen(false)}>
          <Logo compact />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navegação principal">
          {links.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "bg-brand text-white shadow-sm"
                    : "text-slate-600 hover:bg-brand-50 hover:text-brand-dark"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <SyncBadge />
          <WhatsAppShare compact className="hidden sm:inline-flex" />
          <Link
            href="/simulado"
            className="hidden items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white transition hover:bg-navy-soft md:inline-flex"
          >
            <BrainCircuit className="h-4 w-4" />
            Treinar agora
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="border-t border-line bg-white px-4 pb-4 pt-3 shadow-lg xl:hidden"
        >
          <nav className="grid gap-1" aria-label="Navegação móvel">
            {links.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-brand-50 text-brand-dark"
                      : "text-slate-600 hover:bg-mist"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center gap-2">
            <WhatsAppShare className="flex-1" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
