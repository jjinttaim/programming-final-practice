// 빈칸 채우기(Fill-in-the-Blank) 자동 생성기
// CodingProblem의 정답 코드에서 의미 있는 토큰을 골라 빈칸으로 만든다.
import type { CodingProblem, Difficulty, FillBlankProblem } from "./types";

interface Candidate {
  start: number;
  end: number;
  text: string;
  priority: number;
  hint: string;
}

// 안정적 의사난수 (문제 id 기반) — 같은 문제는 항상 같은 빈칸
function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Rule {
  re: RegExp;
  priority: number;
  hint: string;
}

const RULES: Rule[] = [
  { re: /(==|!=|<=|>=|&&|\|\||\*=|\+=|-=|\/=|%=|\+\+|--)/g, priority: 6, hint: "연산자" },
  { re: /\.length\b/g, priority: 5, hint: "배열 길이(length)" },
  { re: /\bnew\b/g, priority: 5, hint: "키워드" },
  { re: /\bMath\.random\b|\bMath\.abs\b/g, priority: 5, hint: "Math 메서드" },
  { re: /\bArrays\.(sort|toString)\b/g, priority: 5, hint: "Arrays 메서드" },
  { re: /\b(return|continue|break)\b/g, priority: 4, hint: "제어 키워드" },
  { re: /\b(true|false|null)\b/g, priority: 4, hint: "리터럴" },
  { re: /\b(int|double|char|boolean|String|long|float)\b/g, priority: 3, hint: "자료형" },
  { re: /(?<![<>=!])([<>])(?![<>=])/g, priority: 3, hint: "비교 연산자" },
  { re: /\b\d+\b/g, priority: 2, hint: "숫자 리터럴" },
];

function inRanges(start: number, end: number, ranges: [number, number][]): boolean {
  return ranges.some(([s, e]) => start < e && end > s);
}

// 문자열/문자 리터럴 영역 — 이 안의 토큰은 빈칸으로 만들지 않는다
function literalRanges(code: string): [number, number][] {
  const ranges: [number, number][] = [];
  const re = /"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) ranges.push([m.index, m.index + m[0].length]);
  return ranges;
}

function blankCount(d: Difficulty): number {
  switch (d) {
    case "easy":
      return 1;
    case "medium":
      return 3;
    case "hard":
      return 5;
    case "exam":
      return 6;
  }
}

export function generateFillBlank(
  problem: CodingProblem,
  difficulty: Difficulty
): FillBlankProblem {
  const code = problem.referenceSolution;
  const skip = literalRanges(code);
  const cands: Candidate[] = [];

  for (const rule of RULES) {
    rule.re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = rule.re.exec(code))) {
      const start = m.index;
      const end = start + m[0].length;
      if (inRanges(start, end, skip)) continue;
      cands.push({ start, end, text: m[0], priority: rule.priority, hint: rule.hint });
    }
  }

  // 우선순위 + 안정 난수로 정렬
  const rand = mulberry32(hashSeed(problem.id + difficulty));
  const ranked = cands
    .map((c) => ({ c, score: c.priority + rand() }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.c);

  // 겹치지 않게 N개 선택
  const want = blankCount(difficulty);
  const chosen: Candidate[] = [];
  for (const c of ranked) {
    if (chosen.length >= want) break;
    if (chosen.some((x) => c.start < x.end && c.end > x.start)) continue;
    chosen.push(c);
  }
  chosen.sort((a, b) => a.start - b.start);

  // 템플릿 생성
  let template = "";
  let cursor = 0;
  const blanks: { index: number; answer: string; hint?: string }[] = [];
  chosen.forEach((c, i) => {
    template += code.slice(cursor, c.start);
    template += `__${i + 1}__`;
    blanks.push({ index: i + 1, answer: c.text, hint: c.hint });
    cursor = c.end;
  });
  template += code.slice(cursor);

  return {
    id: `${problem.id}-fb-${difficulty}`,
    sourceId: problem.id,
    category: problem.category,
    difficulty,
    title: problem.title,
    template,
    blanks,
  };
}

/** 학생 답 채점 — 공백 무시, 대소문자 구분 */
export function checkBlank(answer: string, correct: string): boolean {
  const norm = (s: string) => s.replace(/\s+/g, "");
  return norm(answer) === norm(correct);
}
