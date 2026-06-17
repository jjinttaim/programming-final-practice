import { CATEGORIES } from "./categories";
import { CONTENT_TOTAL, countByCategory } from "./content";
import { confidence } from "./srs";
import type { Attempt, CategoryId, StoreState } from "./types";

function isToday(ts: number): boolean {
  const d = new Date(ts);
  const n = new Date();
  return (
    d.getFullYear() === n.getFullYear() &&
    d.getMonth() === n.getMonth() &&
    d.getDate() === n.getDate()
  );
}

/** 전체 진도율(%) — 풀어본 고유 문제 / 전체 콘텐츠 */
export function overallProgress(s: StoreState): number {
  const ids = new Set(s.attempts.map((a) => a.questionId));
  Object.values(s.seenIds).forEach((list) => list.forEach((id) => ids.add(id)));
  if (CONTENT_TOTAL === 0) return 0;
  return Math.min(100, Math.round((ids.size / CONTENT_TOTAL) * 100));
}

/** 오늘 학습량 */
export function todayStats(s: StoreState) {
  const today = s.attempts.filter((a) => isToday(a.ts));
  const correct = today.filter((a) => a.correct).length;
  return { solved: today.length, correct };
}

/** 카테고리별 성취도 */
export interface CategoryAchievement {
  category: CategoryId;
  name: string;
  seen: number;
  wrong: number;
  accuracy: number; // 0~100
  total: number; // 해당 단원 콘텐츠 수
}

export function categoryAchievements(s: StoreState): CategoryAchievement[] {
  const totals = countByCategory();
  return CATEGORIES.map((c) => {
    const w = s.weakness[c.id];
    const seen = w?.seen ?? 0;
    const wrong = w?.wrong ?? 0;
    const accuracy = seen > 0 ? Math.round(((seen - wrong) / seen) * 100) : 0;
    return {
      category: c.id,
      name: c.name,
      seen,
      wrong,
      accuracy,
      total: totals[c.id] ?? 0,
    };
  });
}

/** 최근 틀린 문제 */
export function recentWrong(s: StoreState, n = 8): Attempt[] {
  return s.attempts.filter((a) => !a.correct).slice(0, n);
}

/** 모드별 정확도 */
export function modeAccuracy(s: StoreState, mode: string): number {
  const m = s.totals.byMode[mode];
  if (!m || m.solved === 0) return 0;
  return Math.round((m.correct / m.solved) * 100);
}

export function overallAccuracy(s: StoreState): number {
  if (s.totals.solved === 0) return 0;
  return Math.round((s.totals.correct / s.totals.solved) * 100);
}

/** 강점/약점 단원 */
export function strongestWeakest(s: StoreState) {
  const achs = categoryAchievements(s).filter((a) => a.seen >= 3);
  if (achs.length === 0) return { strongest: null, weakest: null };
  const sorted = [...achs].sort((a, b) => b.accuracy - a.accuracy);
  return { strongest: sorted[0], weakest: sorted[sorted.length - 1] };
}

/** 평균 신뢰도(%) — SRS 카드 기반 */
export function avgConfidence(s: StoreState): number {
  const cards = Object.values(s.srs);
  if (cards.length === 0) return 0;
  const sum = cards.reduce((acc, c) => acc + confidence(c), 0);
  return Math.round(sum / cards.length);
}

/**
 * 시험 예상 점수 / 합격 준비도(%)
 * 정확도(60%) + 단원 폭(20%) + 학습량(20%) 의 가중 평균.
 */
export function estimatedScore(s: StoreState): number {
  const achs = categoryAchievements(s).filter((a) => a.seen > 0);
  const avgAcc =
    achs.length > 0
      ? achs.reduce((acc, a) => acc + a.accuracy, 0) / achs.length / 100
      : 0;
  const breadth = achs.length / CATEGORIES.length; // 연습한 단원 비율
  const volume = Math.min(1, s.totals.solved / 150); // 충분한 양 연습?
  const score = avgAcc * 0.6 + breadth * 0.2 + volume * 0.2;
  return Math.round(score * 100);
}

export function readinessLabel(score: number): { label: string; color: string } {
  if (score >= 85) return { label: "시험 준비 완료", color: "#34d399" };
  if (score >= 70) return { label: "양호 — 마무리 점검", color: "#a3e635" };
  if (score >= 50) return { label: "보통 — 더 연습 필요", color: "#fbbf24" };
  if (score >= 25) return { label: "취약 — 집중 학습", color: "#fb923c" };
  return { label: "시작 단계", color: "#f87171" };
}
