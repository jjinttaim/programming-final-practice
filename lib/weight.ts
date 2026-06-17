"use client";

import { useCallback, useRef } from "react";
import { useStore } from "./useStore";
import type { CategoryId, ModeId, StoreState } from "./types";

/**
 * 약점·복습 가중치 함수 생성.
 * - 정답률이 낮은 단원의 문제에 가중치를 더 준다.
 * - 복습 마감(due)이 지난 SRS 카드면 크게 가중.
 * - 아직 한 번도 안 본 문제는 약간 우대(폭넓게 노출).
 */
export function buildWeight(
  s: StoreState,
  mode: ModeId,
  enabled: boolean
): (item: { id: string; category: CategoryId }) => number {
  if (!enabled) return () => 1;
  const now = Date.now();
  return (item) => {
    let w = 1;
    const wk = s.weakness[item.category];
    if (wk && wk.seen > 0) {
      const acc = (wk.seen - wk.wrong) / wk.seen;
      w += (1 - acc) * 2.5; // 정답률 낮을수록 +최대 2.5
    }
    const card = s.srs[item.id];
    if (card) {
      if (card.due <= now) w += 1.5 + Math.min(2, card.lapses); // 복습 시점 지남
      if (card.lastResult === false) w += 1.2; // 최근에 틀림
    } else {
      w += 0.4; // 처음 보는 문제 살짝 우대
    }
    return w;
  };
}

/** 큐(useQueue)에 넘길 안정적 가중치 함수 — 최신 스토어를 ref로 읽는다 */
export function useWeight(mode: ModeId, weakFirst: boolean) {
  const s = useStore();
  const ref = useRef({ s, weakFirst });
  ref.current = { s, weakFirst };
  return useCallback(
    (item: { id: string; category: CategoryId }) =>
      buildWeight(ref.current.s, mode, ref.current.weakFirst)(item),
    [mode]
  );
}
