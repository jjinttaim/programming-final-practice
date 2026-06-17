"use client";

import { useMemo, useState } from "react";
import { coding } from "@/lib/content";
import { compareCode, type CompareResult } from "@/lib/compare";
import { CATEGORY_MAP } from "@/lib/categories";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import type { CategoryId } from "@/lib/types";
import { CodeEditor } from "@/components/CodeEditor";
import { CodeBlock } from "@/components/CodeBlock";
import { DiffBadge, PageHeader, Ring } from "@/components/ui";

export default function CodePage() {
  const hydrated = useHydrated();
  const [selId, setSelId] = useState(coding[0]?.id ?? "");
  const problem = useMemo(() => coding.find((c) => c.id === selId) ?? coding[0], [selId]);

  const [code, setCode] = useState(problem?.starterCode ?? "");
  const [result, setResult] = useState<CompareResult | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [runOut, setRunOut] = useState<string | null>(null);

  const select = (id: string) => {
    const p = coding.find((c) => c.id === id);
    setSelId(id);
    setCode(p?.starterCode ?? "");
    setResult(null);
    setShowAnswer(false);
    setRunOut(null);
  };

  const doCompare = () => {
    if (!problem) return;
    const r = compareCode(code, problem.referenceSolution);
    setResult(r);
    recordAttempt({
      questionId: problem.id,
      mode: "code",
      category: problem.category,
      correct: r.accuracy >= 90,
      score: r.accuracy,
    });
  };

  const doRun = () => {
    if (!problem) return;
    if (problem.expectedOutput) {
      setRunOut(
        problem.expectedOutput +
          (problem.outputNote ? `\n\n// ${problem.outputNote}` : "")
      );
    } else {
      setRunOut(
        "이 문제는 자동 실행 결과가 정해져 있지 않습니다.\n‘비교’ 버튼으로 정답 코드와 맞춰보세요."
      );
    }
  };

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;

  return (
    <>
      <PageHeader
        eyebrow="모드 1 · 코드 작성"
        title="코드 작성 모드"
        desc="문제를 보고 자바(Java) 코드를 직접 작성하세요. ‘비교’를 누르면 공백·들여쓰기·빈 줄을 무시하고 정답과 대조합니다."
      />

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        {/* 문제 목록 */}
        <div className="card max-h-[70vh] overflow-y-auto p-2">
          {coding.map((c) => (
            <button
              key={c.id}
              onClick={() => select(c.id)}
              className={`mb-1 flex w-full flex-col items-start gap-1 rounded-lg p-2.5 text-left text-sm transition ${
                c.id === selId ? "bg-brand-gradient text-white" : "hover:bg-bg-elevated"
              }`}
            >
              <span className="font-semibold leading-tight">{c.title}</span>
              <span className={`text-[11px] ${c.id === selId ? "text-white/80" : "text-ink-muted"}`}>
                {CATEGORY_MAP[c.category].short}
              </span>
            </button>
          ))}
        </div>

        {/* 작업 영역 */}
        <div className="min-w-0">
          {problem && (
            <div className="card mb-3 p-4">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h2 className="font-bold">{problem.title}</h2>
                <DiffBadge d={problem.difficulty} />
                <span className="chip">{CATEGORY_MAP[problem.category].short}</span>
                {problem.className && (
                  <span className="chip text-brand-soft">
                    클래스 이름: <code className="ml-1 font-mono">{problem.className}</code>
                  </span>
                )}
              </div>
              <p className="whitespace-pre-line text-sm leading-relaxed text-ink-soft">
                {problem.description}
              </p>
              {problem.writeScope && (
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-brand/30 bg-brand/10 p-2.5 text-sm text-ink">
                  <span className="shrink-0 font-bold text-brand-soft">✍ 작성 범위</span>
                  <span className="text-ink-soft">{problem.writeScope}</span>
                </div>
              )}
              <div className="mt-2 text-xs text-ink-muted">
                아래 에디터에는 <b>클래스 틀과 main이 이미 채워져</b> 있어요. <code>// TODO</code> 부분만 작성한 뒤
                <b className="text-ink"> 비교</b> 버튼으로 정답과 맞춰보세요.
              </div>
              {problem.hint && (
                <details className="mt-2 text-sm">
                  <summary className="cursor-pointer text-brand-soft">💡 힌트 보기</summary>
                  <p className="mt-1 text-ink-muted">{problem.hint}</p>
                </details>
              )}
            </div>
          )}

          <CodeEditor value={code} onChange={setCode} height={380} />

          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={doRun} className="btn-ghost">▷ 실행</button>
            <button onClick={doCompare} className="btn-primary">⇄ 비교</button>
            <button onClick={() => setShowAnswer((v) => !v)} className="btn-ghost">
              {showAnswer ? "정답 숨기기" : "👁 정답 보기"}
            </button>
            <button onClick={() => setCode(problem?.starterCode ?? "")} className="btn-ghost ml-auto">
              ↺ 초기화
            </button>
          </div>

          {runOut !== null && (
            <div className="mt-3">
              <div className="label mb-1">실행 결과 (예상 출력)</div>
              <pre className="codeblock text-ok">{runOut}</pre>
            </div>
          )}

          {result && (
            <div className="card mt-3 p-4">
              <div className="flex flex-wrap items-center gap-4">
                <Ring
                  value={result.accuracy}
                  size={96}
                  stroke={9}
                  sub="정답률"
                  color={result.accuracy >= 90 ? "#34d399" : result.accuracy >= 60 ? "#fbbf24" : "#f87171"}
                />
                <div className="text-sm">
                  <div className="font-bold">
                    {result.perfect ? "🎉 완벽하게 일치합니다!" : `정답 줄 ${result.matched} / ${result.refTotal}`}
                  </div>
                  <div className="mt-1 flex gap-2 text-xs">
                    <span className="chip text-ok">빠진 줄 {result.missing.length}</span>
                    <span className="chip text-bad">틀린/불필요 줄 {result.extra.length}</span>
                  </div>
                </div>
              </div>

              {result.suggestions.length > 0 && (
                <div className="mt-4">
                  <div className="label mb-2">수정 제안</div>
                  <div className="flex flex-col gap-2">
                    {result.suggestions.map((s, i) => (
                      <div key={i} className="rounded-lg border border-border bg-bg-soft/50 p-2 text-xs">
                        <div className="text-bad line-through">{s.wrong}</div>
                        <div className="text-ok">→ {s.shouldBe}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.missing.length > 0 && (
                <div className="mt-3">
                  <div className="label mb-1 text-ok">빠진 줄 (정답에 있는데 내 코드에 없음)</div>
                  <pre className="codeblock text-ok/90">{result.missing.map((m) => m.raw).join("\n")}</pre>
                </div>
              )}
              {result.extra.length > 0 && (
                <div className="mt-3">
                  <div className="label mb-1 text-bad">틀린/불필요 줄 (정답에 없음)</div>
                  <pre className="codeblock text-bad/90">{result.extra.map((m) => m.raw).join("\n")}</pre>
                </div>
              )}
            </div>
          )}

          {showAnswer && problem && (
            <div className="mt-3">
              <div className="label mb-1">정답 코드</div>
              <CodeBlock code={problem.referenceSolution} showLines />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
