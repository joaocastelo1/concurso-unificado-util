import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { QuestionsClient } from "@/components/questions/questions-client";
import { subjects, totalQuestions } from "@/data";

export const metadata: Metadata = {
  title: "Banco de Questões",
  description: `${totalQuestions} questões únicas de Técnico em Informática com filtros por disciplina, nível, situação e comentários para revisar cada resposta.`,
};

export default function QuestoesPage() {
  return (
    <div>
      <PageHeader
        badge="Banco de questões"
        title="Pratique com questões comentadas"
        description={`${totalQuestions} questões autorais em ${subjects.length} disciplinas. Filtre o que quer revisar, responda e leia o comentário para transformar cada erro em aprendizado.`}
      />
      <QuestionsClient />
    </div>
  );
}
