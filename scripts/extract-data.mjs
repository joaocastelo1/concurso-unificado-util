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
// O banco de questões agora é gerado em src/data/generate-questions.ts a partir
// dos conceitos em src/data/concepts e dos atalhos extraídos acima. O antigo
// questions.json com 500 variações repetidas foi removido de propósito.

// ---------- Orações ----------
const prayerHtml = read("oração da fe.html");
const prayersRaw = extractBetween(prayerHtml, "const oracoes = ", ";\n\n    const elBadge");
const prayers = new Function(`return ${prayersRaw}`)();
fs.writeFileSync(path.join(outDir, "prayers.json"), JSON.stringify(prayers, null, 2));

console.log({
  shortcutGroups: shortcuts.length,
  shortcuts: shortcuts.reduce((n, g) => n + g.items.length, 0),
  quiz: quiz.length,
  prayers: Object.keys(prayers).length,
});
