// _gen/*.json 을 검증·정제하여 lib/content/generated.ts 로 합친다.
import fs from "fs";
import path from "path";

const ROOT = path.resolve(process.cwd());
const GEN = path.join(ROOT, "lib/content/_gen");
const OUT = path.join(ROOT, "lib/content/generated.ts");

const CATS = new Set([
  "concept", "decl-def", "copy", "methods", "random-sort",
  "array-2d", "jagged", "copy-2d", "applications",
]);
const DIFFS = new Set(["easy", "medium", "hard", "exam"]);
const MCTYPES = new Set(["concept", "output", "bug", "completion", "algorithm"]);
const ERRTYPES = new Set(["compile", "runtime", "logic", "none"]);

function clean(s) {
  if (typeof s !== "string") return s;
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");
}
const str = (s) => (typeof s === "string" ? clean(s) : "");
const diff = (d) => (DIFFS.has(d) ? d : "medium");

function readItems(file) {
  const j = JSON.parse(fs.readFileSync(file, "utf8"));
  return Array.isArray(j) ? j : j.items || [];
}

function loadType(prefix) {
  const files = fs
    .readdirSync(GEN)
    .filter((f) => f.startsWith(prefix) && f.endsWith(".json"))
    .sort();
  return files.flatMap((f) => readItems(path.join(GEN, f)));
}

const dropped = { tf: 0, mc: 0, out: 0, dbg: 0 };

// True/False
let tfN = 0;
const tf = loadType("tf-")
  .filter((it) => CATS.has(it.category) && typeof it.answer === "boolean" && it.statement)
  .map((it) => ({
    id: `tf-g-${++tfN}`,
    category: it.category,
    difficulty: diff(it.difficulty),
    statement: str(it.statement),
    answer: !!it.answer,
    explanation: str(it.explanation),
    relatedConcept: str(it.relatedConcept) || "배열(Array)",
  }));
dropped.tf = loadType("tf-").length - tf.length;

// Multiple Choice
let mcN = 0;
const mc = loadType("mc-")
  .filter(
    (it) =>
      CATS.has(it.category) &&
      Array.isArray(it.choices) &&
      it.choices.length >= 2 &&
      Number.isInteger(it.answerIndex) &&
      it.answerIndex >= 0 &&
      it.answerIndex < it.choices.length &&
      it.prompt
  )
  .map((it) => {
    const o = {
      id: `mc-g-${++mcN}`,
      category: it.category,
      difficulty: diff(it.difficulty),
      mcType: MCTYPES.has(it.mcType) ? it.mcType : "concept",
      prompt: str(it.prompt),
      choices: it.choices.map(str),
      answerIndex: it.answerIndex,
      explanation: str(it.explanation),
    };
    const code = str(it.code);
    if (code) o.code = code;
    return o;
  });
dropped.mc = loadType("mc-").length - mc.length;

// Output Prediction
let outN = 0;
const out = loadType("out-")
  .filter((it) => CATS.has(it.category) && it.code && typeof it.expectedOutput === "string")
  .map((it) => {
    const o = {
      id: `out-g-${++outN}`,
      category: it.category,
      difficulty: diff(it.difficulty),
      prompt: str(it.prompt) || "다음 코드의 출력을 예측하라.",
      code: str(it.code),
      expectedOutput: str(it.expectedOutput),
      explanation: str(it.explanation),
    };
    if (Array.isArray(it.acceptedAnswers) && it.acceptedAnswers.length)
      o.acceptedAnswers = it.acceptedAnswers.map(str);
    return o;
  });
dropped.out = loadType("out-").length - out.length;

// Debugging
let dbgN = 0;
const dbg = loadType("dbg-")
  .filter((it) => CATS.has(it.category) && it.code && ERRTYPES.has(it.errorType))
  .map((it) => {
    const o = {
      id: `dbg-g-${++dbgN}`,
      category: it.category,
      difficulty: diff(it.difficulty),
      prompt: str(it.prompt) || "이 코드의 오류 종류와 원인을 찾아라.",
      code: str(it.code),
      errorType: it.errorType,
      description: str(it.description),
      fix: str(it.fix),
      explanation: str(it.explanation),
    };
    if (Number.isInteger(it.buggyLine) && it.buggyLine > 0) o.buggyLine = it.buggyLine;
    return o;
  });
dropped.dbg = loadType("dbg-").length - dbg.length;

const header = `import type {
  DebuggingQuestion,
  MultipleChoiceQuestion,
  OutputQuestion,
  TrueFalseQuestion,
} from "../types";

// ⚙️ 자동 생성 파일 — scripts/assemble.mjs 가 _gen/*.json 을 합쳐 만든다.
// 직접 수정하지 말 것.
`;

const body =
  `export const GEN_TF: TrueFalseQuestion[] = ${JSON.stringify(tf, null, 2)};\n\n` +
  `export const GEN_MCQ: MultipleChoiceQuestion[] = ${JSON.stringify(mc, null, 2)};\n\n` +
  `export const GEN_OUTPUT: OutputQuestion[] = ${JSON.stringify(out, null, 2)};\n\n` +
  `export const GEN_DEBUG: DebuggingQuestion[] = ${JSON.stringify(dbg, null, 2)};\n`;

fs.writeFileSync(OUT, header + "\n" + body);

console.log("생성 완료:");
console.log("  T/F :", tf.length, "(drop", dropped.tf + ")");
console.log("  MCQ :", mc.length, "(drop", dropped.mc + ")");
console.log("  OUT :", out.length, "(drop", dropped.out + ")");
console.log("  DBG :", dbg.length, "(drop", dropped.dbg + ")");
console.log("  합계:", tf.length + mc.length + out.length + dbg.length);
