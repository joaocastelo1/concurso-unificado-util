import { portuguesConcepts } from "./concepts/portugues";

export const portugueseSubject = portuguesConcepts.subject;

export const portugueseGroupLabels: Record<string, string> = {
  interpretacao: "Leitura e interpretação",
  generos: "Gêneros e organização",
  coesao: "Coesão e sentido",
  recursos: "Recursos linguísticos",
  variacao: "Variação linguística",
  reescrita: "Reescrita",
  ortografia: "Ortografia e acentuação",
  pontuacao: "Pontuação",
  concordancia: "Concordância",
  crase: "Crase e regência",
};

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export type PortugueseFlashcard = {
  id: string;
  term: string;
  definition: string;
  group: string;
  groupLabel: string;
};

export const portugueseFlashcards: PortugueseFlashcard[] =
  portuguesConcepts.concepts.map((concept, index) => ({
    id: `pt-flash-${slugify(concept.name)}-${index}`,
    term: concept.name,
    definition: concept.description,
    group: concept.group,
    groupLabel: portugueseGroupLabels[concept.group] ?? concept.group,
  }));

export const portugueseGroups = Array.from(
  new Set(portugueseFlashcards.map((card) => card.group)),
).map((group) => ({
  slug: group,
  label: portugueseGroupLabels[group] ?? group,
}));
