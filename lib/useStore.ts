"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, subscribe } from "./storage";
import type { StoreState } from "./types";

/** 컴포넌트에서 스토어 상태를 구독한다 (SSR 안전) */
export function useStore(): StoreState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** 마운트 이후에만 true — 하이드레이션 불일치 방지용 */
import { useEffect, useState } from "react";
export function useHydrated(): boolean {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}
