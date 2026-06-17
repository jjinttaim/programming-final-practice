"use client";

import { CATEGORIES } from "@/lib/categories";
import type { CategoryId, Difficulty } from "@/lib/types";
import { Segmented } from "./ui";

export function QuizFilters({
  cat,
  setCat,
  diff,
  setDiff,
  weakFirst,
  setWeakFirst,
  poolSize,
}: {
  cat: CategoryId | "all";
  setCat: (c: CategoryId | "all") => void;
  diff: Difficulty | "all";
  setDiff: (d: Difficulty | "all") => void;
  weakFirst?: boolean;
  setWeakFirst?: (b: boolean) => void;
  poolSize: number;
}) {
  return (
    <div className="card mb-5 flex flex-wrap items-center gap-3 p-3">
      <div className="flex items-center gap-2">
        <span className="label">단원</span>
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value as CategoryId | "all")}
          className="input-base max-w-[200px]"
        >
          <option value="all">전체 단원</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.short} · {c.name.replace(/\(.*\)/, "")}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <span className="label">난이도</span>
        <Segmented<Difficulty | "all">
          size="sm"
          value={diff}
          onChange={setDiff}
          options={[
            { value: "all", label: "전체" },
            { value: "easy", label: "쉬움" },
            { value: "medium", label: "보통" },
            { value: "hard", label: "어려움" },
            { value: "exam", label: "시험" },
          ]}
        />
      </div>

      {setWeakFirst && (
        <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
          <input
            type="checkbox"
            checked={!!weakFirst}
            onChange={(e) => setWeakFirst(e.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          약점·복습 우선
        </label>
      )}

      <span className="ml-auto chip">출제 가능 {poolSize}문항</span>
    </div>
  );
}
