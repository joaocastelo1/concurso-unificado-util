import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { BancaClient } from "@/components/banca/banca-client";
import { bancaPatterns, subjectMaps, totalBizus } from "@/data";

export const metadata: Metadata = {
  title: "Mapa da Banca COPESE",
  description: `Mapa da banca COPESE/UFPI para Técnico em Informática: perfil, padrões de questão, ${subjectMaps.length} disciplinas, ${totalBizus} bizus e plano de prova.`,
};

export default function BancaPage() {
  return (
    <div>
      <PageHeader
        badge="Banca COPESE • UFPI"
        title="Mapa da banca para gabaritar a prova"
        description={`Entenda como a COPESE/UFPI cobra cada disciplina, os ${bancaPatterns.length} padrões de enunciado que mais aparecem e ${totalBizus} bizus diretos para acertar mais e cair menos em pegadinha.`}
      />
      <BancaClient />
    </div>
  );
}
