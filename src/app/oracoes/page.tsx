import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { PrayersClient } from "@/components/prayers/prayers-client";

export const metadata: Metadata = {
  title: "Orações Diárias",
  description:
    "Orações de fé, foco e aprovação para o concurso de Técnico em Informática. Leia, ouça, copie ou compartilhe.",
};

export default function OracoesPage() {
  return (
    <div>
      <PageHeader
        badge="Fé e constância"
        title="Orações para estudar com foco"
        description="Três orações para começar o dia, entregar a preparação e buscar calma antes da prova. Leia, ouça, copie ou compartilhe com quem também está estudando."
      />
      <PrayersClient />
    </div>
  );
}
