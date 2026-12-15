import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { PortugueseStudy } from "@/components/portuguese/portuguese-study";
import { questions } from "@/data";
import { portugueseSubject } from "@/data/portugues";

const total = questions.filter(
  (question) => question.subject === portugueseSubject,
).length;

export const metadata: Metadata = {
  title: "Língua Portuguesa",
  description:
    "Questões, flashcards e quiz de Língua Portuguesa para o concurso de Técnico em Informática da COPESE: interpretação, coesão, gramática, pontuação, concordância e crase.",
};

export default function PortuguesPage() {
  return (
    <div>
      <PageHeader
        badge="Língua Portuguesa • COPESE"
        title="Português com questões, flashcards e quiz"
        description={`${total} questões autorais de interpretação, gêneros textuais, coesão, recursos linguísticos, variação, reescrita, ortografia, pontuação, concordância e crase. Estude no seu ritmo.`}
      />
      <PortugueseStudy />
    </div>
  );
}
