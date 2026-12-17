import { conceptSubjects } from "./concepts";
import { portugueseFlashcards, portugueseSubject } from "./portugues";
import shortcutsJson from "./shortcuts.json";
import { bizus } from "./banca";

export type Flashcard = {
  id: string;
  front: string;
  back: string;
  subject: string;
  deck: string;
  tag?: string;
  note?: string;
  warning?: string;
};

export type FlashcardDeck = {
  slug: string;
  name: string;
  group: string;
  description: string;
  subject: string;
  cards: Flashcard[];
};

export const flashcardGroups = [
  "Disciplinas",
  "Português",
  "Bizus COPESE",
  "Atalhos",
] as const;

function toTitle(value: string) {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type RawShortcutGroup = {
  cat: string;
  items: [string, string][];
};

const rawShortcutGroups = shortcutsJson.groups as RawShortcutGroup[];

const localShortcuts = rawShortcutGroups.flatMap((group) =>
  group.items.map(([keys, description], index) => ({
    id: `atalho-${slugify(group.cat)}-${index}`,
    keys,
    description,
    category: group.cat,
    categorySlug: slugify(group.cat),
  })),
);

const localShortcutCategories = rawShortcutGroups.map((group) => ({
  name: group.cat,
  slug: slugify(group.cat),
  count: group.items.length,
}));

const conceptDecks: FlashcardDeck[] = conceptSubjects
  .filter((subjectData) => subjectData.subject !== portugueseSubject)
  .map((subjectData) => {
    const deckSlug = `materia-${slugify(subjectData.subject)}`;
    return {
      slug: deckSlug,
      name: subjectData.subject,
      group: "Disciplinas",
      description: `${subjectData.concepts.length} conceitos essenciais de ${subjectData.subject}.`,
      subject: subjectData.subject,
      cards: subjectData.concepts.map((concept, index) => ({
        id: `flash-${slugify(subjectData.subject)}-${slugify(concept.name)}-${index}`,
        front: concept.name,
        back: concept.description,
        subject: subjectData.subject,
        deck: deckSlug,
        tag: toTitle(concept.group),
      })),
    };
  });

const portugueseDeck: FlashcardDeck = {
  slug: "portugues",
  name: `Língua Portuguesa — ${portugueseFlashcards.length} cartões`,
  group: "Português",
  description:
    "Interpretação, coesão, ortografia, pontuação, concordância, crase, reescrita e variação.",
  subject: portugueseSubject,
  cards: portugueseFlashcards.map((card) => ({
    id: card.id,
    front: card.term,
    back: card.definition,
    subject: portugueseSubject,
    deck: "portugues",
    tag: card.groupLabel,
  })),
};

const bizuDeck: FlashcardDeck = {
  slug: "bizus-copese",
  name: `Bizus COPESE — ${bizus.length} cartões`,
  group: "Bizus COPESE",
  description:
    "Dicas de ouro da banca: como o conceito cai na prova e o erro que você deve evitar.",
  subject: " Bizus COPESE".trim(),
  cards: bizus.map((bizu) => ({
    id: `bizu-${bizu.id}`,
    front: bizu.title,
    back: bizu.bizu,
    subject: bizu.subject,
    deck: "bizus-copese",
    tag: bizu.subject,
    note: `Como cai: ${bizu.howItFalls}`,
    warning: `Evite: ${bizu.avoid}`,
  })),
};

const shortcutDecks: FlashcardDeck[] = localShortcutCategories.map((category) => {
  const deckSlug = `atalhos-${category.slug}`;
  const cards = localShortcuts
    .filter((shortcut) => shortcut.categorySlug === category.slug)
    .map((shortcut) => ({
      id: shortcut.id,
      front: shortcut.keys,
      back: shortcut.description,
      subject: "Atalhos",
      deck: deckSlug,
      tag: shortcut.category,
    }));

  return {
    slug: deckSlug,
    name: `Atalhos — ${category.name.replace("LibreOffice ", "LO ").replace("Microsoft ", "")}`,
    group: "Atalhos",
    description: `${category.count} atalhos de ${category.name}.`,
    subject: "Atalhos",
    cards,
  };
});

export const flashcardDecks: FlashcardDeck[] = [
  ...conceptDecks,
  portugueseDeck,
  bizuDeck,
  ...shortcutDecks,
];

export const allFlashcards: Flashcard[] = flashcardDecks.flatMap(
  (deck) => deck.cards,
);

export const totalFlashcards = allFlashcards.length;
