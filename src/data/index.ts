import shortcutsJson from "./shortcuts.json";
import prayersJson from "./prayers.json";
import { conceptSubjects } from "./concepts";
import {
  generatedQuestions,
  generatedQuestionStats,
} from "./generate-questions";
import { portugueseGroups, portugueseSubject } from "./portugues";
import type { Question } from "./types";

export type {
  Concept,
  Question,
  QuestionLevel,
  QuestionOption,
  SubjectConcepts,
} from "./types";

export {
  bancaContext,
  bancaPatterns,
  subjectMaps,
  bizus,
  strategyTips,
  studyPlan,
  preProvaChecklist,
  totalBizus,
} from "./banca";
export type { BancaPattern, SubjectMap, Bizu } from "./banca";
export {
  copeseQuestions,
  copeseSubjects,
  COPESE_SOURCE,
} from "./questoes-copese";
export {
  flashcardDecks,
  allFlashcards,
  totalFlashcards,
  flashcardGroups,
} from "./flashcards";
export type { Flashcard, FlashcardDeck } from "./flashcards";

export type ShortcutGroupData = {
  cat: string;
  items: [string, string][];
};

export type ShortcutQuizItem = {
  q: string;
  o: string[];
  a: number;
  e: string;
};

export type Shortcut = {
  id: string;
  keys: string;
  description: string;
  category: string;
  categorySlug: string;
};

export type ShortcutCategory = {
  name: string;
  slug: string;
  count: number;
};

export type PrayerKey = "procrastinacao" | "concurso" | "curta";

export type Prayer = {
  badge: string;
  titulo: string;
  subtitulo: string;
  estrofes: string[];
};

export const shortcutGroups = shortcutsJson.groups as ShortcutGroupData[];
export const shortcutQuiz = shortcutsJson.quiz as ShortcutQuizItem[];

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const shortcutCategories: ShortcutCategory[] = shortcutGroups.map(
  (group) => ({
    name: group.cat,
    slug: slugify(group.cat),
    count: group.items.length,
  }),
);

export const allShortcuts: Shortcut[] = shortcutGroups.flatMap((group) =>
  group.items.map(([keys, description], index) => ({
    id: `atalho-${slugify(group.cat)}-${index}`,
    keys,
    description,
    category: group.cat,
    categorySlug: slugify(group.cat),
  })),
);

export const shortcutsById = new Map(
  allShortcuts.map((shortcut) => [shortcut.id, shortcut]),
);

export const totalShortcuts = allShortcuts.length;

export const subjects = conceptSubjects.map((subject) => subject.subject);

export const questions: Question[] = generatedQuestions;

export const totalQuestions = questions.length;

export const questionStats = generatedQuestionStats;

export const prayers = prayersJson as Record<PrayerKey, Prayer>;

export const prayerOrder: PrayerKey[] = ["procrastinacao", "concurso", "curta"];

export const levels = ["Fácil", "Médio", "Difícil"] as const;

export type StudyArea = {
  key: string;
  label: string;
  subject: string;
  topicSlug?: string;
};

export const studyAreas: StudyArea[] = [
  ...subjects
    .filter((subject) => subject !== portugueseSubject)
    .map((subject) => ({
      key: subject,
      label: subject,
      subject,
    })),
  ...portugueseGroups.map((group) => ({
    key: `portugues:${group.slug}`,
    label: `Português • ${group.label}`,
    subject: portugueseSubject,
    topicSlug: group.slug,
  })),
];

export function questionMatchesArea(question: Question, area: StudyArea) {
  if (question.subject !== area.subject) return false;
  if (area.topicSlug && slugify(question.topic) !== area.topicSlug) return false;
  return true;
}
