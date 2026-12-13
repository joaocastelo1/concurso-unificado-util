import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd(), "..");
const outDir = path.resolve(process.cwd(), "src", "data");
fs.mkdirSync(outDir, { recursive: true });

function read(name) {
  return fs.readFileSync(path.join(root, name), "utf8");
}

function extractBetween(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  if (start < 0) throw new Error(`Marcador não encontrado: ${startMarker}`);
  const from = start + startMarker.length;
  const end = source.indexOf(endMarker, from);
  if (end < 0) throw new Error(`Fim não encontrado: ${endMarker}`);
  return source.slice(from, end);
}

// ---------- Atalhos ----------
const guideHtml = read("guia_atalhos_informatica.html");
const shortcutsRaw = extractBetween(guideHtml, "const data = ", ";\nconst quiz");
const quizRaw = extractBetween(guideHtml, "const quiz=", ";\nconst learned");
const shortcuts = new Function(`return ${shortcutsRaw}`)();
const quiz = new Function(`return ${quizRaw}`)();
fs.writeFileSync(path.join(outDir, "shortcuts.json"), JSON.stringify({ groups: shortcuts, quiz }, null, 2));

// ---------- Questões ----------
const questionsHtml = read("treino_copese_tecnico_informatica_500.html");
const subjectsRaw = extractBetween(questionsHtml, "const MATERIAS = ", ";");
const subjects = new Function(`return ${subjectsRaw}`)();
const inicialRaw = extractBetween(questionsHtml, "const iniciais=[", "];\n\nconst bancoExpandido");
const inicial = new Function(`return [${inicialRaw}]`)();
const bancoRaw = extractBetween(questionsHtml, "const bancoExpandido = ", "];\n\nlet dados");
const banco = new Function(`return ${bancoRaw}]`)();

const initialQuestions = inicial.map((q, i) => ({
  id: `inicial-${i + 1}`,
  subject: subjects[q.materia],
  topic: q.assunto,
  prompt: q.enunciado,
  options: q.op.map((text, index) => ({ letter: "ABCDE"[index], text })),
  correctIndex: q.correta,
  explanation: q.comentario,
  level: "Médio",
  source: "Questão autoral de revisão",
}));

const expandedQuestions = banco.map((q) => ({
  id: q.id,
  subject: subjects[q.materia],
  topic: q.assunto,
  prompt: q.enunciado,
  options: q.opcoes.map((option) => ({
    letter: option.letra || "ABCDE"[q.opcoes.indexOf(option)],
    text: option.texto,
  })),
  correctIndex: q.correta,
  explanation: q.comentario,
  level: q.nivel,
  source: q.origem,
}));

const all = [...initialQuestions, ...expandedQuestions];
fs.writeFileSync(path.join(outDir, "questions.json"), JSON.stringify({ subjects, questions: all }, null, 2));

// ---------- Orações ----------
const prayerHtml = read("oração da fe.html");
const prayersRaw = extractBetween(prayerHtml, "const oracoes = ", ";\n\n    const elBadge");
const prayers = new Function(`return ${prayersRaw}`)();
fs.writeFileSync(path.join(outDir, "prayers.json"), JSON.stringify(prayers, null, 2));

console.log({
  shortcutGroups: shortcuts.length,
  shortcuts: shortcuts.reduce((n, g) => n + g.items.length, 0),
  quiz: quiz.length,
  subjects: subjects.length,
  initialQuestions: initialQuestions.length,
  expandedQuestions: expandedQuestions.length,
  questions: all.length,
  prayers: Object.keys(prayers).length,
});
