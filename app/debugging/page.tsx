"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { debugging, filterByCat } from "@/lib/content";
import { useQueue } from "@/lib/queue";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import { useWeight } from "@/lib/weight";
import type { CategoryId, Difficulty, ErrorType } from "@/lib/types";
import { PageHeader, DiffBadge, EmptyState } from "@/components/ui";
import { QuizFilters } from "@/components/QuizFilters";
import { SessionBar, Verdict } from "@/components/Verdict";
import { CodeBlock } from "@/components/CodeBlock";

const ERR: { value: ErrorType; label: string; desc: string; color: string }[] = [
  { value: "compile", label: "컴파일 오류", desc: "문법 오류 — 빌드 실패", color: "#fb923c" },
  { value: "runtime", label: "런타임 오류", desc: "실행 중 예외 발생", color: "#f87171" },
  { value: "logic", label: "논리 오류", desc: "실행은 되나 결과가 틀림", color: "#fbbf24" },
  { value: "none", label: "오류 없음", desc: "정상 동작", color: "#34d399" },
];

export default function DebuggingPage() {
  const hydrated = useHydrated();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [weakFirst, setWeakFirst] = useState(false);

  const pool = useMemo(() => filterByCat(debugging, cat, diff), [cat, diff]);
  const weightFn = useWeight("debugging", weakFirst);
  const { current, advance, reset, meta } = useQueue(pool, weightFn);

  const [chosen, setChosen] = useState<ErrorType | null>(null);
  const [session, setSession] = useState({ correct: 0, total: 0, streak: 0 });

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setChosen(null);
    reset();
  }, [cat, diff, reset]);

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;

  const answer = (val: ErrorType) => {
    if (!current || chosen !== null) return;
    const correct = val === current.errorType;
    setChosen(val);
    setSession((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
      streak: correct ? s.streak + 1 : 0,
    }));
    recordAttempt({
      questionId: current.id,
      mode: "debugging",
      category: current.category,
      correct,
    });
  };

  const next = () => {
    setChosen(null);
    advance();
  };

  const highlight =
    chosen !== null && current?.buggyLine
      ? ({ [current.buggyLine]: "extra" } as Record<number, "extra">)
      : undefined;

  return (
    <>
      <PageHeader
        eyebrow="모드 7 · 디버깅(Debugging)"
        title="오류 찾기"
        desc="잘못된 코드를 보고 오류의 종류를 진단하세요. 컴파일·런타임·논리 오류를 구분하는 눈을 기릅니다."
      />
      <QuizFilters
        cat={cat}
        setCat={setCat}
        diff={diff}
        setDiff={setDiff}
        weakFirst={weakFirst}
        setWeakFirst={setWeakFirst}
        poolSize={pool.length}
      />

      {!current ? (
        <EmptyState>이 조건에 맞는 문제가 없습니다. 필터를 바꿔보세요.</EmptyState>
      ) : (
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <SessionBar {...session} />
            <DiffBadge d={current.difficulty} />
          </div>

          <p className="mb-3 font-semibold text-ink">{current.prompt}</p>
          <CodeBlock code={current.code} showLines highlightLines={highlight} />

          <div className="mt-2 text-xs text-ink-muted">이 코드의 오류 종류는?</div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ERR.map((e) => {
              const isCorrect = e.value === current.errorType;
              const isChosen = e.value === chosen;
              let cls = "border-border bg-bg-soft/60 hover:border-border-strong";
              if (chosen !== null) {
                if (isCorrect) cls = "border-ok bg-ok-bg";
                else if (isChosen) cls = "border-bad bg-bad-bg";
                else cls = "border-border opacity-50";
              }
              return (
                <button
                  key={e.value}
                  onClick={() => answer(e.value)}
                  disabled={chosen !== null}
                  className={`rounded-xl border-2 p-3 text-left transition-all ${cls}`}
                >
                  <div className="text-sm font-bold" style={{ color: e.color }}>
                    {e.label}
                  </div>
                  <div className="text-[11px] text-ink-muted">{e.desc}</div>
                </button>
              );
            })}
          </div>

          {chosen !== null && (
            <Verdict correct={chosen === current.errorType} onNext={next}>
              <div className="space-y-2">
                <p>
                  정답: <b className="text-ok">{ERR.find((e) => e.value === current.errorType)?.label}</b>
                  {current.buggyLine ? ` · 문제 줄: ${current.buggyLine}번` : ""}
                </p>
                <p><b className="text-ink">무엇이 문제?</b> {current.description}</p>
                <p><b className="text-ok">고치는 법:</b> {current.fix}</p>
                <p className="text-ink-soft">{current.explanation}</p>
              </div>
            </Verdict>
          )}

          <div className="mt-4 text-center text-xs text-ink-faint">
            이번 회차 {meta.shown}/{meta.total} · {meta.cycle}회차
          </div>
        </div>
      )}
    </>
  );
}
