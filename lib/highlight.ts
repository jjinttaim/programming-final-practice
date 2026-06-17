// 가벼운 Java 토크나이저 — 화면 표시용 구문 강조에 사용한다.
export type TokType =
  | "kw"
  | "type"
  | "str"
  | "char"
  | "comment"
  | "num"
  | "fn"
  | "punc"
  | "plain";

export interface Tok {
  type: TokType;
  text: string;
}

const KEYWORDS = new Set([
  "public", "private", "protected", "static", "final", "abstract",
  "new", "return", "if", "else", "for", "while", "do", "break",
  "continue", "class", "interface", "extends", "implements", "this",
  "super", "import", "package", "switch", "case", "default", "try",
  "catch", "finally", "throw", "throws", "instanceof", "void",
]);
const TYPES = new Set([
  "int", "double", "char", "boolean", "long", "float", "short",
  "byte", "String", "Object", "Integer", "Math", "Arrays", "System",
  "true", "false", "null",
]);

const ID = /[A-Za-z_$][A-Za-z0-9_$]*/y;
const NUM = /\d[\d._]*(?:\.\d+)?[fFdDlL]?/y;

export function tokenizeJava(code: string): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  const n = code.length;
  const push = (type: TokType, text: string) => toks.push({ type, text });

  while (i < n) {
    const c = code[i];

    // 라인 주석
    if (c === "/" && code[i + 1] === "/") {
      let j = i + 2;
      while (j < n && code[j] !== "\n") j++;
      push("comment", code.slice(i, j));
      i = j;
      continue;
    }
    // 블록 주석
    if (c === "/" && code[i + 1] === "*") {
      let j = i + 2;
      while (j < n && !(code[j] === "*" && code[j + 1] === "/")) j++;
      j = Math.min(n, j + 2);
      push("comment", code.slice(i, j));
      i = j;
      continue;
    }
    // 문자열
    if (c === '"') {
      let j = i + 1;
      while (j < n && code[j] !== '"') {
        if (code[j] === "\\") j++;
        j++;
      }
      j = Math.min(n, j + 1);
      push("str", code.slice(i, j));
      i = j;
      continue;
    }
    // 문자 리터럴
    if (c === "'") {
      let j = i + 1;
      while (j < n && code[j] !== "'") {
        if (code[j] === "\\") j++;
        j++;
      }
      j = Math.min(n, j + 1);
      push("char", code.slice(i, j));
      i = j;
      continue;
    }
    // 숫자
    NUM.lastIndex = i;
    const numM = NUM.exec(code);
    if (numM && numM.index === i) {
      push("num", numM[0]);
      i += numM[0].length;
      continue;
    }
    // 식별자/키워드
    ID.lastIndex = i;
    const idM = ID.exec(code);
    if (idM && idM.index === i) {
      const word = idM[0];
      // 메서드 호출? 다음 비공백 문자가 '('
      let k = i + word.length;
      while (k < n && (code[k] === " " || code[k] === "\t")) k++;
      const isCall = code[k] === "(";
      if (KEYWORDS.has(word)) push("kw", word);
      else if (TYPES.has(word)) push("type", word);
      else if (isCall) push("fn", word);
      else push("plain", word);
      i += word.length;
      continue;
    }
    // 공백/기타 문자
    if (/\s/.test(c)) {
      let j = i;
      while (j < n && /\s/.test(code[j])) j++;
      push("plain", code.slice(i, j));
      i = j;
      continue;
    }
    // 구두점/연산자
    push("punc", c);
    i++;
  }
  return toks;
}

export const TOK_COLOR: Record<TokType, string> = {
  kw: "#c084fc",
  type: "#38bdf8",
  str: "#86efac",
  char: "#fca5a5",
  comment: "#5b6678",
  num: "#fbbf24",
  fn: "#93c5fd",
  punc: "#9aa6bb",
  plain: "#e6edf6",
};
