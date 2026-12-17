import shortcutsJson from "./shortcuts.json";
import { conceptSubjects } from "./concepts";
import { copeseQuestions } from "./questoes-copese";
import type {
  Concept,
  Question,
  QuestionLevel,
  QuestionOption,
  SubjectConcepts,
} from "./types";

type RawShortcutGroup = {
  cat: string;
  items: [string, string][];
};

type ShortcutFact = {
  keys: string;
  action: string;
  category: string;
  index: number;
};

const rawGroups = shortcutsJson.groups as RawShortcutGroup[];

const shortcutContext: Record<string, string> = {
  "Atalhos gerais": "em programas compatíveis",
  "Windows 10 e 11": "no Windows 10/11",
  "Explorador de Arquivos": "no Explorador de Arquivos",
  "Edição e formatação": "em ferramentas de edição e formatação",
  "Microsoft Word": "no Microsoft Word",
  "Microsoft Excel": "no Microsoft Excel",
  "Microsoft PowerPoint": "no Microsoft PowerPoint",
  "LibreOffice geral": "no LibreOffice",
  "LibreOffice Writer": "no LibreOffice Writer",
  "LibreOffice Calc": "no LibreOffice Calc",
  "LibreOffice Impress": "no LibreOffice Impress",
};

const shortcutSubject: Record<string, string> = {
  "Atalhos gerais": "Sistemas Operacionais Windows e Linux",
  "Windows 10 e 11": "Sistemas Operacionais Windows e Linux",
  "Explorador de Arquivos": "Sistemas Operacionais Windows e Linux",
  "Edição e formatação": "Aplicativos de Escritório",
  "Microsoft Word": "Aplicativos de Escritório",
  "Microsoft Excel": "Aplicativos de Escritório",
  "Microsoft PowerPoint": "Aplicativos de Escritório",
  "LibreOffice geral": "Aplicativos de Escritório",
  "LibreOffice Writer": "Aplicativos de Escritório",
  "LibreOffice Calc": "Aplicativos de Escritório",
  "LibreOffice Impress": "Aplicativos de Escritório",
};

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function slugify(value: string) {
  return normalize(value).replace(/\s+/g, "-");
}

function hashString(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number) {
  let state = seed;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithSeed<T>(items: T[], seed: number) {
  const result = [...items];
  const random = mulberry32(seed);
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function pickDistractors(
  pool: string[],
  correct: string,
  seed: number,
  count = 4,
) {
  const correctKey = normalize(correct);
  const seen = new Set<string>([correctKey]);
  const picked: string[] = [];

  for (const item of shuffleWithSeed(pool, seed)) {
    const key = normalize(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    picked.push(item);
    if (picked.length === count) break;
  }

  return picked;
}

function toOptions(correct: string, distractors: string[], seed: number) {
  const items = shuffleWithSeed([correct, ...distractors], seed);
  const options: QuestionOption[] = items.map((text, index) => ({
    letter: String.fromCharCode(65 + index),
    text,
  }));
  return {
    options,
    correctIndex: options.findIndex((option) => option.text === correct),
  };
}

function conceptLevel(index: number): QuestionLevel {
  if (index < 13) return "Fácil";
  if (index < 27) return "Médio";
  return "Difícil";
}

function shortcutLevel(fact: ShortcutFact): QuestionLevel {
  const hardGroups = new Set([
    "LibreOffice geral",
    "LibreOffice Writer",
    "LibreOffice Calc",
    "LibreOffice Impress",
  ]);
  const hardTerms =
    /(macro|mestre|grupo|quebra|secao|seção|hiperlink|comentario|comentário|controle|registro|indice|índice|sumario|sumário|revisao|revisão|formatacao condicional|formatação condicional|tabela dinamica|tabela dinâmica|validacao|validação|referencia|referência|agrupamento|colar especial)/i;

  if (hardGroups.has(fact.category) || hardTerms.test(fact.action)) {
    return "Difícil";
  }

  if (
    fact.category === "Atalhos gerais" ||
    fact.category === "Windows 10 e 11" ||
    fact.category === "Explorador de Arquivos"
  ) {
    return "Fácil";
  }

  return "Médio";
}

function topicFromGroup(group: string) {
  return group
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function buildConceptQuestions() {
  const questions: Question[] = [];

  for (const subjectData of conceptSubjects as SubjectConcepts[]) {
    const groups = new Map<string, Concept[]>();
    for (const concept of subjectData.concepts) {
      const list = groups.get(concept.group) ?? [];
      list.push(concept);
      groups.set(concept.group, list);
    }

    subjectData.concepts.forEach((concept, index) => {
      const id = `conceito-${slugify(subjectData.subject)}-${slugify(concept.name)}-${index}`;
      const seed = hashString(`${id}-${concept.name}-${concept.description}`);
      const nameFirst = index % 2 === 0;
      const groupPool = groups.get(concept.group) ?? subjectData.concepts;
      const pool = groupPool.length >= 5 ? groupPool : subjectData.concepts;

      if (nameFirst) {
        const templates = [
          `Qual conceito corresponde à descrição: “${concept.description}”?`,
          `A definição “${concept.description}” refere-se a qual conceito?`,
          `Assinale o conceito que corresponde a: “${concept.description}”.`,
        ];
        const prompt = templates[seed % templates.length];
        const distractors = pickDistractors(
          pool.map((item) => item.name),
          concept.name,
          seed,
        );
        const { options, correctIndex } = toOptions(
          concept.name,
          distractors,
          seed,
        );

        questions.push({
          id,
          subject: subjectData.subject,
          topic: topicFromGroup(concept.group),
          prompt,
          options,
          correctIndex,
          explanation: `${concept.name} é ${concept.description}.`,
          level: conceptLevel(index),
          source: "Banco único — conceitos do edital COPESE",
        });
      } else {
        const templates = [
          `Qual descrição define corretamente ${concept.name}?`,
          `O que é ${concept.name}?`,
          `Assinale a alternativa que descreve ${concept.name}.`,
        ];
        const prompt = templates[seed % templates.length];
        const distractors = pickDistractors(
          pool.map((item) => item.description),
          concept.description,
          seed,
        );
        const { options, correctIndex } = toOptions(
          concept.description,
          distractors,
          seed,
        );

        questions.push({
          id,
          subject: subjectData.subject,
          topic: topicFromGroup(concept.group),
          prompt,
          options,
          correctIndex,
          explanation: `${concept.name} é ${concept.description}.`,
          level: conceptLevel(index),
          source: "Banco único — conceitos do edital COPESE",
        });
      }
    });
  }

  return questions;
}

function buildShortcutQuestions() {
  const facts: ShortcutFact[] = rawGroups.flatMap((group) =>
    group.items.map(([keys, action], index) => ({
      keys,
      action,
      category: group.cat,
      index,
    })),
  );

  const seenActions = new Set<string>();
  const uniqueFacts = facts.filter((fact) => {
    const key = normalize(fact.action);
    if (seenActions.has(key)) return false;
    seenActions.add(key);
    return true;
  });

  const allActions = uniqueFacts.map((fact) => fact.action);

  return uniqueFacts.map((fact, index) => {
    const context =
      shortcutContext[fact.category] ?? `em ${fact.category.toLowerCase()}`;
    const id = `atalho-${slugify(fact.category)}-${slugify(fact.keys)}-${index}`;
    const seed = hashString(`${id}-${fact.action}`);
    const templates = [
      `O que acontece ao pressionar ${fact.keys} ${context}?`,
      `Qual é a função do atalho ${fact.keys} ${context}?`,
      `Ao usar ${fact.keys} ${context}, qual ação é executada?`,
    ];
    const prompt = templates[seed % templates.length];
    const sameCategory = uniqueFacts
      .filter((item) => item.category === fact.category)
      .map((item) => item.action);
    const pool = sameCategory.length >= 5 ? sameCategory : allActions;
    const distractors = pickDistractors(pool, fact.action, seed);
    const { options, correctIndex } = toOptions(
      fact.action,
      distractors,
      seed,
    );

    return {
      id,
      subject:
        shortcutSubject[fact.category] ??
        "Sistemas Operacionais Windows e Linux",
      topic: fact.category,
      prompt,
      options,
      correctIndex,
      explanation: `O atalho ${fact.keys} ${context} executa a ação: ${fact.action}.`,
      level: shortcutLevel(fact),
      source: "Banco único — atalhos do edital COPESE",
    } satisfies Question;
  });
}

function dedupeQuestions(questions: Question[]) {
  const seenAnswers = new Set<string>();
  const seenPrompts = new Set<string>();
  const result: Question[] = [];

  for (const question of questions) {
    const answer = question.options[question.correctIndex]?.text ?? "";
    const answerKey = normalize(answer);
    const promptKey = normalize(question.prompt);

    if (!answerKey || !promptKey) continue;
    if (seenAnswers.has(answerKey) || seenPrompts.has(promptKey)) continue;

    seenAnswers.add(answerKey);
    seenPrompts.add(promptKey);
    result.push(question);
  }

  return result;
}

const baseQuestions = dedupeQuestions([
  ...buildConceptQuestions(),
  ...buildShortcutQuestions(),
]);

const seenPrompts = new Set(
  baseQuestions.map((question) => normalize(question.prompt)),
);

const curatedQuestions = copeseQuestions.filter((question) => {
  const promptKey = normalize(question.prompt);
  if (!promptKey || seenPrompts.has(promptKey)) return false;
  seenPrompts.add(promptKey);
  return true;
});

export const generatedQuestions = shuffleWithSeed(
  [...baseQuestions, ...curatedQuestions],
  20261212,
);

export const generatedQuestionStats = {
  total: generatedQuestions.length,
  easy: generatedQuestions.filter((question) => question.level === "Fácil")
    .length,
  medium: generatedQuestions.filter((question) => question.level === "Médio")
    .length,
  hard: generatedQuestions.filter((question) => question.level === "Difícil")
    .length,
  concepts: generatedQuestions.filter((question) =>
    question.id.startsWith("conceito-"),
  ).length,
  shortcuts: generatedQuestions.filter((question) =>
    question.id.startsWith("atalho-"),
  ).length,
  copese: generatedQuestions.filter((question) =>
    question.id.startsWith("copese-"),
  ).length,
};
