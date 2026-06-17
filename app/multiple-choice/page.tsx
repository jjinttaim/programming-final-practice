"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { filterByCat, multipleChoice } from "@/lib/content";
import { useQueue } from "@/lib/queue";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import { useWeight } from "@/lib/weight";
import type { CategoryId, Difficulty } from "@/lib/types";
import { PageHeader, DiffBadge, EmptyState } from "@/components/ui";
import { QuizFilters } from "@/components/QuizFilters";
import { SessionBar, Verdict } from "@/components/Verdict";
import { CodeBlock } from "@/components/CodeBlock";

const MC_TYPE_LABEL: Record<string, string> = {
  concept: "개념 이해",
  output: "출력 예측",
  bug: "버그 찾기",
  completion: "코드 완성",
  algorithm: "알고리즘 이해",
};
const LETTERS = ["A", "B", "C", "D", "E", "F"];

export default function MultipleChoicePage() {
  const hydrated = useHydrated();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [weakFirst, setWeakFirst] = useState(false);

  const pool = useMemo(() => filterByCat(multipleChoice, cat, diff), [cat, diff]);
  const weightFn = useWeight("multiple-choice", weakFirst);
  const { current, advance, reset, meta } = useQueue(pool, weightFn);

  const [chosen, setChosen] = useState<number | null>(null);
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

  const answer = (idx: number) => {
    if (!current || chosen !== null) return;
    const correct = idx === current.answerIndex;
    setChosen(idx);
    setSession((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
      streak: correct ? s.streak + 1 : 0,
    }));
    recordAttempt({
      questionId: current.id,
      mode: "multiple-choice",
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
        eyebrow="모드 5 · 객관식(Multiple Choice)"
        title="객관식 무한 출제"
        desc="개념·출력 예측·버그 찾기·코드 완성·알고리즘 이해 유형의 4·5지선다를 무한 출제합니다."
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
            <div className="flex items-center gap-2">
              <span className="chip text-brand-soft">{MC_TYPE_LABEL[current.mcType] ?? current.mcType}</span>
              <DiffBadge d={current.difficulty} />
            </div>
          </div>

          <p className="whitespace-pre-line text-base font-semibold leading-relaxed text-ink">
            {current.prompt}
          </p>

          {current.code && <CodeBlock code={current.code} className="my-4" showLines />}

          <div className="mt-4 flex flex-col gap-2">
            {current.choices.map((choice, idx) => {
              const isCorrect = idx === current.answerIndex;
              const isChosen = idx === chosen;
              let cls =
                "border-border bg-bg-soft/60 hover:border-border-strong hover:bg-bg-elevated";
              if (chosen !== null) {
                if (isCorrect) cls = "border-ok bg-ok-bg text-ok";
                else if (isChosen) cls = "border-bad bg-bad-bg text-bad";
                else cls = "border-border bg-bg-soft/40 opacity-60";
              }
              return (
                <button
                  key={idx}
                  onClick={() => answer(idx)}
                  disabled={chosen !== null}
                  className={`flex items-start gap-3 rounded-xl border-2 p-3 text-left text-sm transition-all ${cls}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-bg-elevated text-xs font-bold">
                    {LETTERS[idx]}
                  </span>
                  <span className="whitespace-pre-wrap pt-0.5 font-mono">{choice}</span>
                </button>
              );
            })}
          </div>

          {chosen !== null && (
            <Verdict correct={chosen === current.answerIndex} onNext={next}>
              <p>
                정답은 <b className="text-ok">{LETTERS[current.answerIndex]}</b> 입니다. {current.explanation}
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
