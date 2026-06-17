"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { coding } from "@/lib/content";
import { CATEGORY_MAP } from "@/lib/categories";
import { recordAttempt } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import { DiffBadge, PageHeader, ProgressBar } from "@/components/ui";

export default function TypingPage() {
  const hydrated = useHydrated();
  const [selId, setSelId] = useState(coding[0]?.id ?? "");
  const problem = useMemo(() => coding.find((c) => c.id === selId) ?? coding[0], [selId]);
  const target = useMemo(() => (problem?.referenceSolution ?? "").replace(/[ \t]+$/gm, ""), [problem]);

  const [input, setInput] = useState("");
  const [recorded, setRecorded] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const select = (id: string) => {
    setSelId(id);
    setInput("");
    setRecorded(false);
    setTimeout(() => taRef.current?.focus(), 0);
  };

  // 통계 계산
  let correctChars = 0;
  const wrongIdx: number[] = [];
  for (let i = 0; i < input.length; i++) {
    if (i < target.length && input[i] === target[i]) correctChars++;
    else wrongIdx.push(i);
  }
  const typed = input.length;
  const accuracy = typed > 0 ? Math.round((correctChars / typed) * 100) : 100;
  const progress = target.length > 0 ? Math.round((Math.min(typed, target.length) / target.length) * 100) : 0;
  const done = typed >= target.length && target.length > 0;
  const perfect = accuracy >= 98 && wrongIdx.length === 0;

  useEffect(() => {
    if (done && !recorded && problem) {
      setRecorded(true);
      recordAttempt({
        questionId: problem.id,
        mode: "typing",
        category: problem.category,
        correct: perfect,
        score: accuracy,
      });
    }
  }, [done, recorded, problem, perfect, accuracy]);

  const onChange = (v: string) => {
    if (recorded) return;
    setInput(v);
  };

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;

  return (
    <>
      <PageHeader
        eyebrow="모드 2 · 타이핑 연습"
        title="타이핑 연습 모드"
        desc="정답 코드를 한 글자도 틀리지 않게 똑같이 입력하세요. 맞으면 초록색, 틀리면 빨간색으로 실시간 표시됩니다."
      />

      <div className="card mb-4 flex flex-wrap items-center gap-3 p-3">
        <span className="label">문제</span>
        <select value={selId} onChange={(e) => select(e.target.value)} className="input-base max-w-xs">
          {coding.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
        {problem && <DiffBadge d={problem.difficulty} />}
        {problem && <span className="chip">{CATEGORY_MAP[problem.category].short}</span>}
      </div>

      {/* 진행 지표 */}
      <div className="mb-4 grid grid-cols-3 gap-3">
        <div className="card p-3 text-center">
          <div className="label">진행률</div>
          <div className="text-xl font-extrabold text-brand-soft">{progress}%</div>
        </div>
        <div className="card p-3 text-center">
          <div className="label">정확도</div>
          <div className={`text-xl font-extrabold ${accuracy >= 95 ? "text-ok" : "text-warn"}`}>{accuracy}%</div>
        </div>
        <div className="card p-3 text-center">
          <div className="label">오타</div>
          <div className={`text-xl font-extrabold ${wrongIdx.length ? "text-bad" : "text-ok"}`}>{wrongIdx.length}개</div>
        </div>
      </div>
      <ProgressBar value={progress} className="mb-4" />

      {/* 타이핑 영역 */}
      <div
        className="relative cursor-text"
        onClick={() => taRef.current?.focus()}
      >
        <pre className="codeblock min-h-[320px] whitespace-pre-wrap break-words text-[14px]">
          {target.split("").map((ch, i) => {
            let cls = "tok-pending";
            if (i < input.length) cls = input[i] === ch ? "tok-ok" : "tok-bad";
            const isCursor = i === input.length;
            return (
              <span key={i} className={`${cls} ${isCursor ? "tok-cursor" : ""}`}>
                {ch === "\n" ? (ch && input[i] !== undefined && input[i] !== "\n" ? "↵\n" : "\n") : ch}
              </span>
            );
          })}
          {input.length >= target.length && <span className="tok-cursor"> </span>}
        </pre>

        <textarea
          ref={taRef}
          value={input}
          onChange={(e) => onChange(e.target.value)}
          disabled={recorded}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault();
              const el = e.currentTarget;
              const start = el.selectionStart;
              const end = el.selectionEnd;
              const v = input.slice(0, start) + "    " + input.slice(end);
              onChange(v);
              requestAnimationFrame(() => {
                el.selectionStart = el.selectionEnd = start + 4;
              });
            }
          }}
          className="absolute inset-0 h-full w-full resize-none rounded-xl bg-transparent p-4 font-mono text-[14px] text-transparent caret-brand outline-none"
          style={{ caretColor: "#818cf8" }}
        />
      </div>

      {done && (
        <div className={`mt-4 animate-pop rounded-2xl border p-4 ${accuracy >= 98 && wrongIdx.length === 0 ? "border-ok-dim/40 bg-ok-bg" : "border-warn/40 bg-warn/5"}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-extrabold">
              {accuracy >= 98 && wrongIdx.length === 0 ? "🎉 완벽하게 입력했습니다!" : `완료 · 정확도 ${accuracy}% · 오타 ${wrongIdx.length}개`}
            </div>
            <div className="flex gap-2">
              <button onClick={() => select(selId)} className="btn-ghost">↺ 다시</button>
              <button
                onClick={() => {
                  const i = coding.findIndex((c) => c.id === selId);
                  select(coding[(i + 1) % coding.length].id);
                }}
                className="btn-primary"
              >
                다음 문제 →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
