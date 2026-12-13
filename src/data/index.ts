import shortcutsJson from "./shortcuts.json";
import questionsJson from "./questions.json";
import prayersJson from "./prayers.json";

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

export type QuestionOption = {
  letter: string;
  text: string;
};

export type Question = {
  id: string;
  subject: string;
  topic: string;
  prompt: string;
  options: QuestionOption[];
  correctIndex: number;
  explanation: string;
  level: "Fácil" | "Médio" | "Difícil";
  source: string;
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

export const subjects = questionsJson.subjects as string[];

export const questions = questionsJson.questions as Question[];

export const totalQuestions = questions.length;

export const curatedQuestions = questions.filter((question) =>
  question.id.startsWith("inicial-"),
);

export const expandedQuestions = questions.filter(
  (question) => !question.id.startsWith("inicial-"),
);

export const prayers = prayersJson as Record<PrayerKey, Prayer>;

export const prayerOrder: PrayerKey[] = ["procrastinacao", "concurso", "curta"];

export const levels = ["Fácil", "Médio", "Difícil"] as const;
