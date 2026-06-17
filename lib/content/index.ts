import type {
  CategoryId,
  CodingProblem,
  DebuggingQuestion,
  Difficulty,
  MultipleChoiceQuestion,
  OutputQuestion,
  TrueFalseQuestion,
} from "../types";
import { CODING } from "./coding";
import { SEED_TF } from "./seed-tf";
import { SEED_MCQ } from "./seed-mcq";
import { SEED_OUTPUT } from "./seed-output";
import { SEED_DEBUG } from "./seed-debug";
import { GEN_DEBUG, GEN_MCQ, GEN_OUTPUT, GEN_TF } from "./generated";

function dedupe<T extends { id: string }>(arr: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of arr) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}

export const trueFalse: TrueFalseQuestion[] = dedupe([...SEED_TF, ...GEN_TF]);
export const multipleChoice: MultipleChoiceQuestion[] = dedupe([
  ...SEED_MCQ,
  ...GEN_MCQ,
]);
export const output: OutputQuestion[] = dedupe([...SEED_OUTPUT, ...GEN_OUTPUT]);
export const debugging: DebuggingQuestion[] = dedupe([
  ...SEED_DEBUG,
  ...GEN_DEBUG,
]);
export const coding: CodingProblem[] = dedupe(CODING);

export const ALL_BY_ID = new Map<string, { category: CategoryId; difficulty: Difficulty }>();
[
  ...trueFalse,
  ...multipleChoice,
  ...output,
  ...debugging,
  ...coding,
].forEach((q) => ALL_BY_ID.set(q.id, { category: q.category, difficulty: q.difficulty }));

// id → 짧은 라벨 (대시보드/복습 목록 표시용)
export const LABELS = new Map<string, string>();
trueFalse.forEach((q) => LABELS.set(q.id, q.statement));
multipleChoice.forEach((q) => LABELS.set(q.id, q.prompt));
output.forEach((q) => LABELS.set(q.id, q.prompt + " (출력 예측)"));
debugging.forEach((q) => LABELS.set(q.id, q.prompt + " (디버깅)"));
coding.forEach((q) => LABELS.set(q.id, q.title));

export function questionLabel(id: string): string {
  return LABELS.get(id) ?? id;
}

// 복습(간격 반복)에서 id로 원문제를 찾기 위한 통합 인덱스
export type AnyQuestion =
  | { kind: "tf"; q: TrueFalseQuestion }
  | { kind: "mc"; q: MultipleChoiceQuestion }
  | { kind: "out"; q: OutputQuestion }
  | { kind: "dbg"; q: DebuggingQuestion };

export const Q_INDEX = new Map<string, AnyQuestion>();
trueFalse.forEach((q) => Q_INDEX.set(q.id, { kind: "tf", q }));
multipleChoice.forEach((q) => Q_INDEX.set(q.id, { kind: "mc", q }));
output.forEach((q) => Q_INDEX.set(q.id, { kind: "out", q }));
debugging.forEach((q) => Q_INDEX.set(q.id, { kind: "dbg", q }));

export function countByCategory() {
  const counts: Record<string, number> = {};
  ALL_BY_ID.forEach((v) => {
    counts[v.category] = (counts[v.category] || 0) + 1;
  });
  return counts;
}

export const CONTENT_TOTAL =
  trueFalse.length +
  multipleChoice.length +
  output.length +
  debugging.length +
  coding.length;

export const COUNTS = {
  trueFalse: trueFalse.length,
  multipleChoice: multipleChoice.length,
  output: output.length,
  debugging: debugging.length,
  coding: coding.length,
};

// 단원 + 난이도 필터 헬퍼
export function filterByCat<T extends { category: CategoryId; difficulty: Difficulty }>(
  arr: T[],
  cat: CategoryId | "all",
  diff: Difficulty | "all"
): T[] {
  return arr.filter(
    (q) => (cat === "all" || q.category === cat) && (diff === "all" || q.difficulty === diff)
  );
}
