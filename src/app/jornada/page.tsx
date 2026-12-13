import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { JourneyClient } from "@/components/journey/journey-client";

export const metadata: Metadata = {
  title: "Jornada de Fé",
  description:
    "Oração profética, palavra e declaração de fé para a caminhada rumo à aprovação no Concurso Unificado do Piauí.",
};

export default function JornadaPage() {
  return (
    <div>
      <PageHeader
        badge="Propósito e perseverança"
        title="Minha jornada de fé"
        description="Uma caminhada de fé, perseverança e conquista. Leia, ouça ou imprima a oração e a declaração para lembrar do propósito nos dias difíceis."
      />
      <JourneyClient />
    </div>
  );
}
