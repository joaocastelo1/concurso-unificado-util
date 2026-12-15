import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { PerformanceDashboard } from "@/components/dashboard/performance-dashboard";

export const metadata: Metadata = {
  title: "Meu desempenho",
  description:
    "Painel com seu progresso de estudo: questões respondidas, taxa de acerto, atalhos estudados, flashcards dominados e desempenho por disciplina.",
};

export default function DesempenhoPage() {
  return (
    <div>
      <PageHeader
        badge="Painel do estudante"
        title="Seu desempenho e progresso"
        description="Acompanhe em um só lugar quantas questões já respondeu, sua taxa de acerto, os atalhos estudados e os flashcards dominados em cada disciplina."
      />
      <PerformanceDashboard />
    </div>
  );
}
