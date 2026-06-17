"use client";

import type {
  Attempt,
  CategoryId,
  ModeId,
  StoreState,
} from "./types";
import { applyReview } from "./srs";

const KEY = "pfp-store-v1";
const STORE_VERSION = 1;
const MAX_ATTEMPTS = 1000;

function todayKey(ts = Date.now()): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function emptyState(): StoreState {
  return {
    version: STORE_VERSION,
    attempts: [],
    srs: {},
    weakness: {},
    exams: [],
    seenIds: {
      code: [],
      typing: [],
      "fill-blank": [],
      "true-false": [],
      "multiple-choice": [],
      output: [],
      debugging: [],
      exam: [],
      tutor: [],
    },
    streak: { lastDay: "", count: 0 },
    totals: { solved: 0, correct: 0, byMode: {} },
    createdAt: Date.now(),
  };
}

// ── 모듈 단위 싱글톤 스토어 + 구독 ──────────────────────────
let state: StoreState = emptyState();
let hydrated = false;
const listeners = new Set<() => void>();

function load() {
  if (hydrated || typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoreState;
      state = { ...emptyState(), ...parsed };
      // seenIds 누락 모드 보정
      const empty = emptyState().seenIds;
      state.seenIds = { ...empty, ...(state.seenIds || {}) };
    }
  } catch {
    state = emptyState();
  }
  hydrated = true;
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* 저장 실패는 무시 (용량 초과 등) */
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function set(mut: (s: StoreState) => void) {
  load();
  // 불변성 유지를 위해 얕은 복제 후 변형
  const next: StoreState = JSON.parse(JSON.stringify(state));
  mut(next);
  state = next;
  persist();
  emit();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): StoreState {
  load();
  return state;
}

export function getServerSnapshot(): StoreState {
  return emptyStateRef;
}
const emptyStateRef = emptyState();

// ── 기록 API ────────────────────────────────────────────────

export interface RecordOpts {
  questionId: string;
  mode: ModeId;
  category: CategoryId;
  correct: boolean;
  score?: number;
  markSeen?: boolean;
}

export function recordAttempt(opts: RecordOpts) {
  set((s) => {
    const attempt: Attempt = {
      questionId: opts.questionId,
      mode: opts.mode,
      category: opts.category,
      correct: opts.correct,
      ts: Date.now(),
      score: opts.score,
    };
    s.attempts.unshift(attempt);
    if (s.attempts.length > MAX_ATTEMPTS) s.attempts.length = MAX_ATTEMPTS;

    // 합계
    s.totals.solved += 1;
    if (opts.correct) s.totals.correct += 1;
    const m = (s.totals.byMode[opts.mode] ||= { solved: 0, correct: 0 });
    m.solved += 1;
    if (opts.correct) m.correct += 1;

    // 약점 추적
    const w = (s.weakness[opts.category] ||= {
      category: opts.category,
      seen: 0,
      wrong: 0,
    });
    w.seen += 1;
    if (!opts.correct) w.wrong += 1;

    // 간격 반복(SRS) 갱신
    const card = s.srs[opts.questionId];
    s.srs[opts.questionId] = applyReview(card, opts.correct, {
      id: opts.questionId,
      mode: opts.mode,
      category: opts.category,
    });

    // 본 문제 표시 (무한 생성용)
    if (opts.markSeen !== false) {
      const list = s.seenIds[opts.mode];
      if (list && !list.includes(opts.questionId)) list.push(opts.questionId);
    }

    // 연속 학습일(streak)
    const tk = todayKey();
    if (s.streak.lastDay !== tk) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yk = todayKey(y.getTime());
      s.streak.count = s.streak.lastDay === yk ? s.streak.count + 1 : 1;
      s.streak.lastDay = tk;
    }
  });
}

export function recordExam(rec: import("./types").ExamRecord) {
  set((s) => {
    s.exams.unshift(rec);
    if (s.exams.length > 50) s.exams.length = 50;
  });
}

export function markSeen(mode: ModeId, id: string) {
  set((s) => {
    const list = s.seenIds[mode];
    if (list && !list.includes(id)) list.push(id);
  });
}

export function resetSeen(mode: ModeId) {
  set((s) => {
    s.seenIds[mode] = [];
  });
}

export function resetAll() {
  set((s) => {
    const fresh = emptyState();
    Object.assign(s, fresh);
  });
}

export function isToday(ts: number): boolean {
  return todayKey(ts) === todayKey();
}
