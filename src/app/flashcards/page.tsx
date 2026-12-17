import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { FlashcardsHub } from "@/components/flashcards/flashcards-hub";
import { flashcardDecks, totalFlashcards } from "@/data";

export const metadata: Metadata = {
  title: "Flashcards",
  description: `${totalFlashcards} flashcards de conceitos de TI, Língua Portuguesa, atalhos e bizus COPESE para memorizar com repetição ativa e acompanhar seu domínio.`,
};

export default function FlashcardsPage() {
  return (
    <div>
      <PageHeader
        badge="Memorização ativa"
        title="Flashcards de conceitos, atalhos e bizus"
        description={`${totalFlashcards} cartões em ${flashcardDecks.length} baralhos: conceitos das disciplinas de TI, Português, atalhos de Windows/Office/LibreOffice e bizus da banca COPESE. Vire, lembre e marque o que já domina.`}
      />
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <FlashcardsHub />
      </section>
    </div>
  );
}
