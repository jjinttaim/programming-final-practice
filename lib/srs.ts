// 간격 반복 시스템(Spaced Repetition System) — SM-2 단순화 버전
import type { CategoryId, ModeId, SRSCard } from "./types";

const DAY = 24 * 60 * 60 * 1000;

export function applyReview(
  prev: SRSCard | undefined,
  correct: boolean,
  meta: { id: string; mode: ModeId; category: CategoryId }
): SRSCard {
  const now = Date.now();
  const base: SRSCard =
    prev ?? {
      id: meta.id,
      mode: meta.mode,
      category: meta.category,
      ease: 2.5,
      interval: 0,
      due: now,
      reps: 0,
      lapses: 0,
      lastResult: false,
      lastSeen: now,
    };

  let { ease, interval, reps, lapses } = base;

  if (correct) {
    reps += 1;
    ease = Math.min(3.2, ease + 0.06);
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 3;
    else interval = Math.round(interval * ease) || 1;
  } else {
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.25);
    interval = 0; // 즉시(오늘) 다시 등장
  }

  return {
    ...base,
    ease,
    interval,
    reps,
    lapses,
    lastResult: correct,
    lastSeen: now,
    due: now + interval * DAY,
  };
}

/** 지금 복습 대상인 카드 (마감일이 지난 것) — 급한 순으로 정렬 */
export function dueCards(srs: Record<string, SRSCard>, mode?: ModeId): SRSCard[] {
  const now = Date.now();
  return Object.values(srs)
    .filter((c) => (mode ? c.mode === mode : true))
    .filter((c) => c.due <= now && (c.lapses > 0 || c.reps < 3))
    .sort((a, b) => {
      // 틀린 횟수 많고, 마감 지난 지 오래된 것 우선
      if (b.lapses !== a.lapses) return b.lapses - a.lapses;
      return a.due - b.due;
    });
}

/** 신뢰도 점수 0~100 (reps↑ ease↑ → 높음, lapses↑ → 낮음) */
export function confidence(card: SRSCard): number {
  const repScore = Math.min(1, card.reps / 4);
  const easeScore = (card.ease - 1.3) / (3.2 - 1.3);
  const lapsePenalty = Math.min(0.5, card.lapses * 0.12);
  return Math.round(Math.max(0, (repScore * 0.5 + easeScore * 0.5 - lapsePenalty)) * 100);
}
