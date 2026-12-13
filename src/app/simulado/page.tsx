import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { SimuladoClient } from "@/components/simulado/simulado-client";

export const metadata: Metadata = {
  title: "Simulado",
  description:
    "Monte um simulado de Técnico em Informática por disciplina, responda com cronômetro e receba o resultado comentado.",
};

export default function SimuladoPage() {
  return (
    <div>
      <PageHeader
        badge="Treino de prova"
        title="Simulado cronometrado"
        description="Escolha a disciplina e a quantidade de questões, responda no ritmo da prova e revise o comentário de cada alternativa no resultado."
      />
      <SimuladoClient />
    </div>
  );
}
