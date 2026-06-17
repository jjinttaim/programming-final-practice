"use client";

import { CATEGORY_MAP, MODE_META } from "@/lib/categories";
import { CONTENT_TOTAL, countByCategory } from "@/lib/content";
import {
  avgConfidence,
  categoryAchievements,
  estimatedScore,
  modeAccuracy,
  overallAccuracy,
  overallProgress,
  readinessLabel,
  strongestWeakest,
} from "@/lib/stats";
import { resetAll } from "@/lib/storage";
import { useHydrated, useStore } from "@/lib/useStore";
import type { ModeId } from "@/lib/types";
import { PageHeader, ProgressBar, Ring, StatCard } from "@/components/ui";

const MODES: ModeId[] = [
  "code", "typing", "fill-blank", "true-false",
  "multiple-choice", "output", "debugging", "exam",
];

export default function StatsPage() {
  const hydrated = useHydrated();
  const s = useStore();

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;

  const score = estimatedScore(s);
  const rl = readinessLabel(score);
  const achs = categoryAchievements(s);
  const totals = countByCategory();
  const { strongest, weakest } = strongestWeakest(s);

  const reset = () => {
    if (confirm("모든 학습 기록을 삭제할까요? 되돌릴 수 없습니다.")) resetAll();
  };

  return (
    <>
      <PageHeader
        eyebrow="통계"
        title="학습 통계"
        desc="모든 기록은 이 브라우저(LocalStorage)에만 저장됩니다."
        right={<button onClick={reset} className="btn-bad">전체 초기화</button>}
      />

      <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
        <div className="card flex flex-col items-center gap-2 p-6">
          <Ring value={score} size={140} stroke={12} color={rl.color} sub="시험 예상 점수" />
          <span className="rounded-full px-3 py-1 text-sm font-semibold" style={{ color: rl.color, background: `${rl.color}1c` }}>
            {rl.label}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard label="총 풀이 수" value={s.totals.solved} accent="#818cf8" icon="∑" />
          <StatCard label="전체 정답률" value={`${overallAccuracy(s)}%`} accent="#34d399" icon="◎" />
          <StatCard label="전체 진도율" value={`${overallProgress(s)}%`} sub={`/${CONTENT_TOTAL}`} accent="#38bdf8" icon="◧" />
          <StatCard label="연속 학습일" value={`${s.streak.count}일`} accent="#fbbf24" icon="🔥" />
          <StatCard label="평균 신뢰도" value={`${avgConfidence(s)}%`} sub="간격 반복 기준" accent="#a78bfa" icon="✓" />
          <StatCard label="모의시험" value={`${s.exams.length}회`} accent="#fb7185" icon="✎" />
        </div>
      </div>

      {/* 강점/약점 */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="card p-4">
          <div className="label mb-1">가장 강한 단원</div>
          {strongest ? (
            <div className="text-lg font-bold text-ok">{CATEGORY_MAP[strongest.category].short} · {strongest.accuracy}%</div>
          ) : (
            <div className="text-sm text-ink-muted">데이터 부족 (3회 이상 풀이 필요)</div>
          )}
        </div>
        <div className="card p-4">
          <div className="label mb-1">가장 약한 단원</div>
          {weakest ? (
            <div className="text-lg font-bold text-bad">{CATEGORY_MAP[weakest.category].short} · {weakest.accuracy}%</div>
          ) : (
            <div className="text-sm text-ink-muted">데이터 부족 (3회 이상 풀이 필요)</div>
          )}
        </div>
      </div>

      {/* 모드별 정확도 */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 font-bold">모드별 정확도</h2>
          <div className="space-y-3">
            {MODES.map((m) => {
              const md = s.totals.byMode[m];
              const acc = modeAccuracy(s, m);
              return (
                <div key={m}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-ink-soft">{MODE_META[m].label}</span>
                    <span className="text-ink-muted">{md ? `${acc}% · ${md.solved}회` : "미학습"}</span>
                  </div>
                  <ProgressBar value={md ? acc : 0} gradient={false} color={acc >= 80 ? "#34d399" : acc >= 50 ? "#fbbf24" : md ? "#f87171" : "#3b4a68"} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-bold">단원별 성취도</h2>
          <div className="space-y-3">
            {achs.map((a) => (
              <div key={a.category}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-ink-soft">{CATEGORY_MAP[a.category].short}</span>
                  <span className="text-ink-muted">
                    {a.seen === 0 ? "미학습" : `${a.accuracy}%`} · 보유 {totals[a.category] ?? 0}문항
                  </span>
                </div>
                <ProgressBar value={a.seen === 0 ? 0 : a.accuracy} gradient={false} color={a.accuracy >= 80 ? "#34d399" : a.accuracy >= 50 ? "#fbbf24" : a.seen ? "#f87171" : "#3b4a68"} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 모의시험 이력 */}
      {s.exams.length > 0 && (
        <div className="card mt-4 p-5">
          <h2 className="mb-3 font-bold">모의시험 이력</h2>
          <div className="space-y-2">
            {s.exams.slice(0, 10).map((e, i) => {
              const sc = Math.round((e.correct / e.total) * 100);
              const d = new Date(e.ts);
              return (
                <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-bg-soft/50 p-3 text-sm">
                  <span className="text-ink-muted">{d.getMonth() + 1}/{d.getDate()} {String(d.getHours()).padStart(2, "0")}:{String(d.getMinutes()).padStart(2, "0")}</span>
                  <span>{e.correct}/{e.total}문항</span>
                  <span className={`font-bold ${sc >= 80 ? "text-ok" : sc >= 60 ? "text-warn" : "text-bad"}`}>{sc}점</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
