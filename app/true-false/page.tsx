"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { filterByCat, trueFalse } from "@/lib/content";
import { useQueue } from "@/lib/queue";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import { useWeight } from "@/lib/weight";
import type { CategoryId, Difficulty } from "@/lib/types";
import { PageHeader, DiffBadge, EmptyState } from "@/components/ui";
import { QuizFilters } from "@/components/QuizFilters";
import { SessionBar, Verdict } from "@/components/Verdict";

export default function TrueFalsePage() {
  const hydrated = useHydrated();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [weakFirst, setWeakFirst] = useState(false);

  const pool = useMemo(() => filterByCat(trueFalse, cat, diff), [cat, diff]);
  const weightFn = useWeight("true-false", weakFirst);
  const { current, advance, reset, meta } = useQueue(pool, weightFn);

  const [chosen, setChosen] = useState<boolean | null>(null);
  const [session, setSession] = useState({ correct: 0, total: 0, streak: 0 });

  // 필터 변경 시 큐 리셋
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

  const answer = (val: boolean) => {
    if (!current || chosen !== null) return;
    const correct = val === current.answer;
    setChosen(val);
    setSession((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
      streak: correct ? s.streak + 1 : 0,
    }));
    recordAttempt({
      questionId: current.id,
      mode: "true-false",
      category: current.category,
      correct,
    });
  };

  const next = () => {
    setChosen(null);
    advance();
  };

  return (
    <>
      <PageHeader
        eyebrow="모드 4 · True / False"
        title="OX 마스터 모드"
        desc="개념·코드 해석·출력·오류·메모리 모델을 다루는 참/거짓 문제를 무한 출제합니다. 틀린 개념은 자동으로 다시 등장합니다."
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

          <div className="my-6 min-h-[80px] text-center">
            <div className="label mb-3">다음 진술은 참일까요, 거짓일까요?</div>
            <p className="mx-auto max-w-2xl text-lg font-semibold leading-relaxed text-ink sm:text-xl">
              “{current.statement}”
            </p>
          </div>

          <div className="mx-auto flex max-w-md gap-3">
            <button
              onClick={() => answer(true)}
              disabled={chosen !== null}
              className={`flex-1 rounded-2xl border-2 py-5 text-lg font-extrabold transition-all ${
                chosen === null
                  ? "border-ok-dim/40 bg-ok-dim/10 text-ok hover:bg-ok-dim/20"
                  : current.answer === true
                  ? "border-ok bg-ok-bg text-ok"
                  : chosen === true
                  ? "border-bad bg-bad-bg text-bad opacity-90"
                  : "border-border bg-bg-soft text-ink-muted opacity-50"
              }`}
            >
              ✓ 참 (True)
            </button>
            <button
              onClick={() => answer(false)}
              disabled={chosen !== null}
              className={`flex-1 rounded-2xl border-2 py-5 text-lg font-extrabold transition-all ${
                chosen === null
                  ? "border-bad-dim/40 bg-bad-dim/10 text-bad hover:bg-bad-dim/20"
                  : current.answer === false
                  ? "border-ok bg-ok-bg text-ok"
                  : chosen === false
                  ? "border-bad bg-bad-bg text-bad opacity-90"
                  : "border-border bg-bg-soft text-ink-muted opacity-50"
              }`}
            >
              ✗ 거짓 (False)
            </button>
          </div>

          {chosen !== null && (
            <Verdict
              correct={chosen === current.answer}
              relatedConcept={current.relatedConcept}
              onNext={next}
            >
              <p>
                정답은 <b className={current.answer ? "text-ok" : "text-bad"}>{current.answer ? "참(True)" : "거짓(False)"}</b> 입니다. {current.explanation}
              </p>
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
