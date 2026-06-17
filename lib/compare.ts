// 코드 비교 엔진 — 공백/들여쓰기/빈 줄/주석을 무시하고 줄 단위로 비교한다.

export interface NormLine {
  raw: string; // 화면 표시용 (trim된 원본)
  key: string; // 비교용 정규화 키 (공백 전부 제거)
  no: number; // 원본 줄 번호 (1-기반)
}

/** 주석 제거 + 공백 정규화 */
export function normalizeCode(code: string): NormLine[] {
  // 블록 주석 제거
  let c = code.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: NormLine[] = [];
  c.split("\n").forEach((line, i) => {
    // 라인 주석 제거
    const noComment = line.replace(/\/\/.*$/, "");
    const raw = noComment.trim();
    if (raw === "") return; // 빈 줄 무시
    const key = raw.replace(/\s+/g, ""); // 모든 공백 제거 → 들여쓰기/공백 무시
    out.push({ raw, key, no: i + 1 });
  });
  return out;
}

type Op =
  | { type: "equal"; ref: NormLine; stu: NormLine }
  | { type: "missing"; ref: NormLine } // 정답엔 있는데 학생 코드에 없음 (빠진 줄)
  | { type: "extra"; stu: NormLine }; // 학생 코드엔 있는데 정답에 없음 (틀린/불필요 줄)

export interface CompareResult {
  accuracy: number; // 0~100
  matched: number;
  refTotal: number;
  ops: Op[];
  missing: NormLine[]; // 빠진 줄
  extra: NormLine[]; // 틀린/불필요 줄
  suggestions: { wrong: string; shouldBe: string }[]; // 수정 제안
  perfect: boolean;
}

/** 최장 공통 부분 수열(LCS) 기반 줄 정렬 */
function lcsAlign(ref: NormLine[], stu: NormLine[]): Op[] {
  const n = ref.length;
  const m = stu.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    new Array(m + 1).fill(0)
  );
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] =
        ref[i].key === stu[j].key
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops: Op[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (ref[i].key === stu[j].key) {
      ops.push({ type: "equal", ref: ref[i], stu: stu[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: "missing", ref: ref[i] });
      i++;
    } else {
      ops.push({ type: "extra", stu: stu[j] });
      j++;
    }
  }
  while (i < n) ops.push({ type: "missing", ref: ref[i++] });
  while (j < m) ops.push({ type: "extra", stu: stu[j++] });
  return ops;
}

/** 두 코드 토큰 키의 유사도(0~1) — 수정 제안 짝짓기에 사용 */
function similarity(a: string, b: string): number {
  if (a === b) return 1;
  const setA = new Set(a);
  const setB = new Set(b);
  let common = 0;
  setA.forEach((ch) => {
    if (setB.has(ch)) common++;
  });
  const denom = Math.max(setA.size, setB.size) || 1;
  // 길이 비슷한지도 반영
  const lenRatio =
    Math.min(a.length, b.length) / (Math.max(a.length, b.length) || 1);
  return (common / denom) * 0.6 + lenRatio * 0.4;
}

export function compareCode(student: string, reference: string): CompareResult {
  const ref = normalizeCode(reference);
  const stu = normalizeCode(student);
  const ops = lcsAlign(ref, stu);

  const matched = ops.filter((o) => o.type === "equal").length;
  const missing = ops.flatMap((o) => (o.type === "missing" ? [o.ref] : []));
  const extra = ops.flatMap((o) => (o.type === "extra" ? [o.stu] : []));

  // 수정 제안: 틀린 줄(extra)을 가장 비슷한 빠진 줄(missing)과 짝지음
  const suggestions: { wrong: string; shouldBe: string }[] = [];
  const usedMissing = new Set<number>();
  extra.forEach((ex) => {
    let best = -1;
    let bestScore = 0.34; // 임계값: 너무 다르면 짝짓지 않음
    missing.forEach((mi, idx) => {
      if (usedMissing.has(idx)) return;
      const s = similarity(ex.key, mi.key);
      if (s > bestScore) {
        bestScore = s;
        best = idx;
      }
    });
    if (best >= 0) {
      usedMissing.add(best);
      suggestions.push({ wrong: ex.raw, shouldBe: missing[best].raw });
    }
  });

  const refTotal = ref.length || 1;
  // 정답률: 정확히 일치한 줄 비율 (불필요한 줄은 약간 감점)
  const extraPenalty = Math.min(matched, extra.length) * 0.3;
  const accuracy = Math.max(
    0,
    Math.round(((matched - extraPenalty) / refTotal) * 100)
  );

  return {
    accuracy: Math.min(100, accuracy),
    matched,
    refTotal: ref.length,
    ops,
    missing,
    extra,
    suggestions,
    perfect: missing.length === 0 && extra.length === 0,
  };
}
