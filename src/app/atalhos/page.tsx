import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui";
import { ShortcutsFromQuery } from "@/components/shortcuts/shortcuts-from-query";
import { totalShortcuts } from "@/data";

export const metadata: Metadata = {
  title: "Guia de Atalhos com Flashcards",
  description:
    "223 atalhos de Windows, Office e LibreOffice com busca, progresso, flashcards e quiz rápido para o concurso de Técnico em Informática.",
};

function ShortcutsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-2xl border border-line bg-white"
          />
        ))}
      </div>
      <div className="mt-5 h-24 animate-pulse rounded-2xl border border-line bg-white" />
      <div className="mt-6 h-14 animate-pulse rounded-2xl border border-line bg-white" />
    </div>
  );
}

export default function AtalhosPage() {
  return (
    <div>
      <PageHeader
        badge="Memorização ativa"
        title="Guia de atalhos com flashcards"
        description={`${totalShortcuts} atalhos de Windows 10/11, Microsoft Office e LibreOffice organizados por categoria. Marque o que já estudou, vire os flashcards e teste no quiz rápido.`}
      />
      <Suspense fallback={<ShortcutsSkeleton />}>
        <ShortcutsFromQuery />
      </Suspense>
    </div>
  );
}
