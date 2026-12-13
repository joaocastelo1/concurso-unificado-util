import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({
  badge,
  title,
  description,
  children,
}: {
  badge: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 dot-grid opacity-20" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-28 left-1/4 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {badge}
          </span>
          <h1 className="mt-4 text-balance text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
          {children ? <div className="mt-6">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}

export function StatCard({
  icon: Icon,
  value,
  label,
  hint,
  tone = "brand",
}: {
  icon: LucideIcon;
  value: string | number;
  label: string;
  hint?: string;
  tone?: "brand" | "gold" | "green" | "slate";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand",
    gold: "bg-gold-soft text-[#8a681e]",
    green: "bg-emerald-50 text-emerald-700",
    slate: "bg-slate-100 text-slate-600",
  }[tone];

  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_2px_18px_rgba(23,41,79,0.04)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
            {value}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
          {hint ? <p className="mt-0.5 text-xs text-slate-400">{hint}</p> : null}
        </div>
        <span className={`rounded-xl p-2.5 ${tones}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}

export function ProgressBar({
  value,
  className = "",
  tone = "brand",
}: {
  value: number;
  className?: string;
  tone?: "brand" | "green" | "gold";
}) {
  const colors = {
    brand: "bg-brand",
    green: "bg-emerald-500",
    gold: "bg-gold",
  }[tone];

  return (
    <div
      className={`h-2 overflow-hidden rounded-full bg-slate-100 ${className}`}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${colors}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center">
      <p className="text-base font-bold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">{description}</p>
    </div>
  );
}
