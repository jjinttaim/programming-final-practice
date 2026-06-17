"use client";

import { useMemo, useState } from "react";
import { coding } from "@/lib/content";
import { checkBlank, generateFillBlank } from "@/lib/fillblank";
import { CATEGORY_MAP } from "@/lib/categories";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import type { Difficulty } from "@/lib/types";
import { DiffBadge, PageHeader, Ring } from "@/components/ui";
import { Segmented } from "@/components/ui";

export default function FillBlankPage() {
  const hydrated = useHydrated();
  const [selId, setSelId] = useState(coding[0]?.id ?? "");
  const [diff, setDiff] = useState<Difficulty>("medium");
  const problem = useMemo(() => coding.find((c) => c.id === selId) ?? coding[0], [selId]);
  const fb = useMemo(
    () => (problem ? generateFillBlank(problem, diff) : null),
    [problem, diff]
  );

  const [vals, setVals] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const reset = (id = selId, d = diff) => {
    setSelId(id);
    setDiff(d);
    setVals({});
    setSubmitted(false);
  };

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;
  if (!fb) return <div className="text-ink-muted">문제가 없습니다.</div>;

  const blankMap = new Map(fb.blanks.map((b) => [b.index, b]));
  const correctCount = fb.blanks.filter((b) => checkBlank(vals[b.index] ?? "", b.answer)).length;
  const score = fb.blanks.length ? Math.round((correctCount / fb.blanks.length) * 100) : 0;

  const submit = () => {
    if (submitted || !problem) return;
    setSubmitted(true);
    recordAttempt({
      questionId: fb.id,
      mode: "fill-blank",
      category: problem.category,
      correct: fb.blanks.length > 0 && correctCount === fb.blanks.length,
      score,
    });
  };

  // 템플릿을 텍스트/빈칸 토큰으로 분해
  const parts = fb.template.split(/(__\d+__)/g);

  return (
    <>
      <PageHeader
        eyebrow="모드 3 · 빈칸 채우기(Fill-in-the-Blank)"
        title="빈칸 채우기"
        desc="정답 코드의 핵심 토큰이 빈칸으로 바뀝니다. 난이도가 올라갈수록 빈칸이 많아집니다 (쉬움 1 · 보통 3 · 어려움 5 · 시험 6+)."
      />

      <div className="card mb-4 flex flex-wrap items-center gap-3 p-3">
        <span className="label">문제</span>
        <select value={selId} onChange={(e) => reset(e.target.value, diff)} className="input-base max-w-xs">
          {coding.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
        <Segmented<Difficulty>
          size="sm"
          value={diff}
          onChange={(d) => reset(selId, d)}
          options={[
            { value: "easy", label: "쉬움 1칸" },
            { value: "medium", label: "보통 3칸" },
            { value: "hard", label: "어려움 5칸" },
            { value: "exam", label: "시험 6칸" },
          ]}
        />
        {problem && <span className="chip ml-auto">{CATEGORY_MAP[problem.category].short}</span>}
        {problem && <DiffBadge d={problem.difficulty} />}
      </div>

      <div className="card p-5">
        <div className="overflow-x-auto rounded-xl border border-border bg-[#0b101b] p-4">
          <pre className="whitespace-pre-wrap break-words font-mono text-[13.5px] leading-[2.1]">
            {parts.map((part, i) => {
              const m = part.match(/^__(\d+)__$/);
              if (m) {
                const idx = Number(m[1]);
                const b = blankMap.get(idx);
                const ok = submitted && checkBlank(vals[idx] ?? "", b?.answer ?? "");
                const bad = submitted && !ok;
                return (
                  <input
                    key={i}
                    value={vals[idx] ?? ""}
                    onChange={(e) => setVals((v) => ({ ...v, [idx]: e.target.value }))}
                    disabled={submitted}
                    spellCheck={false}
                    placeholder={`${idx}`}
                    style={{ width: `${Math.max(4, (b?.answer.length ?? 4) + 2)}ch` }}
                    className={`mx-0.5 inline-block rounded border-b-2 bg-bg-elevated px-1 text-center font-mono text-[13.5px] outline-none ${
                      ok
                        ? "border-ok text-ok"
                        : bad
                        ? "border-bad text-bad"
                        : "border-brand text-ink focus:bg-bg-soft"
                    }`}
                  />
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </pre>
        </div>

        {/* 힌트 (제출 전) */}
        {!submitted && (
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {fb.blanks.map((b) => (
              <span key={b.index} className="chip">
                {b.index}번: {b.hint}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex gap-2">
          {!submitted ? (
            <button onClick={submit} className="btn-primary">채점하기</button>
          ) : (
            <button onClick={() => reset()} className="btn-ghost">↺ 다시 풀기</button>
          )}
        </div>

        {submitted && (
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-bg-soft/50 p-4">
            <Ring
              value={score}
              size={88}
              stroke={8}
              sub="정답률"
              color={score === 100 ? "#34d399" : score >= 50 ? "#fbbf24" : "#f87171"}
            />
            <div className="text-sm">
              <div className="font-bold">{correctCount} / {fb.blanks.length} 정답</div>
              <div className="mt-2 flex flex-col gap-1">
                {fb.blanks.map((b) => {
                  const ok = checkBlank(vals[b.index] ?? "", b.answer);
                  return (
                    <div key={b.index} className="text-xs">
                      <span className="text-ink-muted">{b.index}번:</span>{" "}
                      {ok ? (
                        <span className="text-ok">정답 ({b.answer})</span>
                      ) : (
                        <span>
                          <span className="text-bad line-through">{vals[b.index] || "(빈칸)"}</span>{" "}
                          <span className="text-ok">→ {b.answer}</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
