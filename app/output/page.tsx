"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { filterByCat, output } from "@/lib/content";
import { useQueue } from "@/lib/queue";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import { useWeight } from "@/lib/weight";
import type { CategoryId, Difficulty } from "@/lib/types";
import { PageHeader, DiffBadge, EmptyState } from "@/components/ui";
import { QuizFilters } from "@/components/QuizFilters";
import { SessionBar, Verdict } from "@/components/Verdict";
import { CodeBlock } from "@/components/CodeBlock";

function norm(s: string) {
  return s
    .split("\n")
    .map((l) => l.replace(/\s+$/g, ""))
    .join("\n")
    .trim();
}
function loose(s: string) {
  return norm(s).replace(/[ \t]+/g, "");
}
function matches(ans: string, q: { expectedOutput: string; acceptedAnswers?: string[] }) {
  const cands = [q.expectedOutput, ...(q.acceptedAnswers ?? [])];
  return cands.some((c) => norm(ans) === norm(c) || loose(ans) === loose(c));
}

export default function OutputPage() {
  const hydrated = useHydrated();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [weakFirst, setWeakFirst] = useState(false);

  const pool = useMemo(() => filterByCat(output, cat, diff), [cat, diff]);
  const weightFn = useWeight("output", weakFirst);
  const { current, advance, reset, meta } = useQueue(pool, weightFn);

  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState<boolean | null>(null);
  const [session, setSession] = useState({ correct: 0, total: 0, streak: 0 });

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setValue("");
    setSubmitted(null);
    reset();
  }, [cat, diff, reset]);

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;

  const submit = () => {
    if (!current || submitted !== null) return;
    const correct = matches(value, current);
    setSubmitted(correct);
    setSession((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
      streak: correct ? s.streak + 1 : 0,
    }));
    recordAttempt({
      questionId: current.id,
      mode: "output",
      category: current.category,
      correct,
    });
  };

  const next = () => {
    setValue("");
    setSubmitted(null);
    advance();
  };

  return (
    <>
      <PageHeader
        eyebrow="모드 6 · 출력 예측(Output Prediction)"
        title="출력 예측"
        desc="코드를 읽고 콘솔에 찍힐 결과를 직접 입력하세요. 얕은 복사(Shallow Copy)·깊은 복사(Deep Copy) 추적 능력을 기릅니다."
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
          <CodeBlock code={current.code} showLines />

          <div className="mt-5">
            <label className="label mb-2 block">예상 출력 (콘솔에 찍히는 그대로 입력)</label>
            <textarea
              value={value}
              onChange={(e) => setValue(e.target.value)}
              disabled={submitted !== null}
              spellCheck={false}
              rows={Math.max(2, current.expectedOutput.split("\n").length)}
              placeholder="여기에 출력 결과를 입력하세요…"
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === "Enter") submit();
              }}
              className="input-base w-full resize-y font-mono"
            />
            <div className="mt-1 text-xs text-ink-faint">공백·줄바꿈 차이는 관대하게 채점합니다. (⌘/Ctrl+Enter로 제출)</div>
          </div>

          {submitted === null ? (
            <button onClick={submit} disabled={!value.trim()} className="btn-primary mt-4">
              제출하고 확인
            </button>
          ) : (
            <Verdict correct={submitted} onNext={next}>
              <div>
                <div className="mb-2">정답 출력:</div>
                <pre className="codeblock mb-2 text-ok">{current.expectedOutput}</pre>
                <p>{current.explanation}</p>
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
