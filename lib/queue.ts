"use client";

import { useCallback, useMemo, useRef, useState } from "react";

export interface QueueMeta {
  shown: number; // 이번 사이클에서 보여준 개수
  total: number; // 풀 크기
  cycle: number; // 몇 번째 사이클인지
}

/**
 * 무한 출제 + 사이클 내 중복 없음 + 가중치(약점/복습) 기반 선택.
 * weightFn이 큰 항목일수록 먼저 자주 등장한다.
 */
export function useQueue<T extends { id: string }>(
  pool: T[],
  weightFn?: (item: T) => number
) {
  const poolRef = useRef(pool);
  poolRef.current = pool;

  const pick = useCallback(
    (remaining: T[]): T | null => {
      if (remaining.length === 0) return null;
      const wf = weightFn ?? (() => 1);
      const weights = remaining.map((it) => Math.max(0.05, wf(it)));
      const sum = weights.reduce((a, b) => a + b, 0);
      let r = Math.random() * sum;
      for (let i = 0; i < remaining.length; i++) {
        r -= weights[i];
        if (r <= 0) return remaining[i];
      }
      return remaining[remaining.length - 1];
    },
    [weightFn]
  );

  const [state, setState] = useState<{
    current: T | null;
    remaining: T[];
    shown: number;
    cycle: number;
  }>(() => {
    const rem = [...pool];
    const first = rem.length ? pick(rem) : null;
    const remaining = first ? rem.filter((x) => x.id !== first.id) : rem;
    return { current: first, remaining, shown: first ? 1 : 0, cycle: 1 };
  });

  const advance = useCallback(() => {
    setState((s) => {
      let rem = s.remaining;
      let cycle = s.cycle;
      let shown = s.shown;
      if (rem.length === 0) {
        rem = [...poolRef.current];
        cycle += 1;
        shown = 0;
      }
      const next = pick(rem);
      const remaining = next ? rem.filter((x) => x.id !== next.id) : rem;
      return { current: next, remaining, shown: shown + (next ? 1 : 0), cycle };
    });
  }, [pick]);

  const reset = useCallback(() => {
    const rem = [...poolRef.current];
    const first = pick(rem);
    const remaining = first ? rem.filter((x) => x.id !== first.id) : rem;
    setState({ current: first, remaining, shown: first ? 1 : 0, cycle: 1 });
  }, [pick]);

  const meta: QueueMeta = useMemo(
    () => ({ shown: state.shown, total: pool.length, cycle: state.cycle }),
    [state.shown, state.cycle, pool.length]
  );

  return { current: state.current, advance, reset, meta };
}
