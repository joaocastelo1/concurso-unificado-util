export type QuestionLevel = "Fácil" | "Médio" | "Difícil";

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
  level: QuestionLevel;
  source: string;
};

export type Concept = {
  name: string;
  description: string;
  group: string;
  level?: QuestionLevel;
};

export type SubjectConcepts = {
  subject: string;
  concepts: Concept[];
};
