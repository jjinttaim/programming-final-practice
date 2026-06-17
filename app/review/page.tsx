"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { type AnyQuestion, Q_INDEX } from "@/lib/content";
import { CATEGORY_MAP } from "@/lib/categories";
import { dueCards } from "@/lib/srs";
import { recordAttempt } from "@/lib/storage";
import { useHydrated, useStore } from "@/lib/useStore";
import type { ErrorType } from "@/lib/types";
import { CodeBlock } from "@/components/CodeBlock";
import { PageHeader, ProgressBar } from "@/components/ui";
import { Verdict } from "@/components/Verdict";

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const ERR_LABEL: Record<ErrorType, string> = {
  compile: "컴파일 오류", runtime: "런타임 오류", logic: "논리 오류", none: "오류 없음",
};
const KIND_LABEL = { tf: "OX", mc: "객관식", out: "출력 예측", dbg: "디버깅" };

function normOut(s: string) {
  return s.split("\n").map((l) => l.replace(/\s+$/g, "")).join("\n").trim();
}
function outMatch(ans: string, q: { expectedOutput: string; acceptedAnswers?: string[] }) {
  const cands = [q.expectedOutput, ...(q.acceptedAnswers ?? [])];
  const loose = (x: string) => normOut(x).replace(/[ \t]+/g, "");
  return cands.some((c) => normOut(ans) === normOut(c) || loose(ans) === loose(c));
}

export default function ReviewPage() {
  const hydrated = useHydrated();
  const s = useStore();
  const [items, setItems] = useState<AnyQuestion[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState({ correct: 0, total: 0 });
  const [ans, setAns] = useState<any>(null);
  const [revealed, setRevealed] = useState(false);

  // 마운트 시 1회만 복습 대상 큐 구성
  useEffect(() => {
    if (hydrated && items === null) {
      const due = dueCards(s.srs);
      const list = due
        .map((c) => Q_INDEX.get(c.id))
        .filter((x): x is AnyQuestion => !!x);
      setItems(list);
    }
  }, [hydrated, items, s.srs]);

  if (!hydrated || items === null) return <div className="text-ink-muted">불러오는 중…</div>;

  if (items.length === 0) {
    return (
      <>
        <PageHeader eyebrow="복습 · 간격 반복(Spaced Repetition)" title="복습 모드" />
        <div className="card flex flex-col items-center gap-3 p-10 text-center">
          <span className="text-4xl">🎉</span>
          <div className="font-bold">지금 복습할 문제가 없어요!</div>
          <p className="max-w-md text-sm text-ink-muted">
            틀린 문제와 아직 익숙하지 않은 문제는 간격 반복 알고리즘에 따라 시간이 지나면 다시 이곳에 나타납니다.
            먼저 다른 모드에서 문제를 풀어보세요.
          </p>
          <div className="flex gap-2">
            <Link href="/true-false" className="btn-primary">OX 풀기</Link>
            <Link href="/" className="btn-ghost">홈으로</Link>
          </div>
        </div>
      </>
    );
  }

  const finished = idx >= items.length;
  if (finished) {
    const acc = done.total ? Math.round((done.correct / done.total) * 100) : 0;
    return (
      <>
        <PageHeader eyebrow="복습 완료" title="복습 모드" />
        <div className="card flex flex-col items-center gap-3 p-10 text-center">
          <span className="text-4xl">✅</span>
          <div className="text-lg font-bold">복습 {done.total}문제 완료!</div>
          <p className="text-sm text-ink-soft">정답 {done.correct} · 정확도 {acc}%</p>
          <p className="max-w-md text-xs text-ink-muted">
            정답을 맞힌 문제는 복습 간격이 늘어나고, 틀린 문제는 곧 다시 등장합니다.
          </p>
          <div className="flex gap-2">
            <button onClick={() => { setItems(null); setIdx(0); setDone({ correct: 0, total: 0 }); }} className="btn-primary">
              새로고침 (남은 복습 확인)
            </button>
            <Link href="/stats" className="btn-ghost">통계 보기</Link>
          </div>
        </div>
      </>
    );
  }

  const item = items[idx];
  const q = item.q;

  const submit = (value: any) => {
    if (revealed) return;
    let correct = false;
    if (item.kind === "tf") correct = value === item.q.answer;
    else if (item.kind === "mc") correct = value === item.q.answerIndex;
    else if (item.kind === "dbg") correct = value === item.q.errorType;
    else if (item.kind === "out") correct = outMatch(String(value), item.q);
    setAns(value);
    setRevealed(true);
    setDone((d) => ({ correct: d.correct + (correct ? 1 : 0), total: d.total + 1 }));
    recordAttempt({ questionId: q.id, mode: item.kind === "tf" ? "true-false" : item.kind === "mc" ? "multiple-choice" : item.kind === "out" ? "output" : "debugging", category: q.category, correct });
  };

  const next = () => {
    setAns(null);
    setRevealed(false);
    setIdx((i) => i + 1);
  };

  const correct =
    item.kind === "tf" ? ans === item.q.answer
    : item.kind === "mc" ? ans === item.q.answerIndex
    : item.kind === "dbg" ? ans === item.q.errorType
    : outMatch(String(ans), item.q);

  return (
    <>
      <PageHeader eyebrow="복습 · 간격 반복(Spaced Repetition)" title="복습 모드" desc="예전에 틀렸거나 아직 약한 문제를 다시 풀어요." />
      <div className="mb-3 flex items-center justify-between">
        <span className="chip">{idx + 1} / {items.length}</span>
        <div className="flex items-center gap-2">
          <span className="chip text-brand-soft">{KIND_LABEL[item.kind]}</span>
          <span className="chip">{CATEGORY_MAP[q.category]?.short}</span>
        </div>
      </div>
      <ProgressBar value={(idx / items.length) * 100} className="mb-4" />

      <div className="card p-6">
        {item.kind === "tf" && (
          <>
            <p className="mb-5 text-lg font-semibold">“{item.q.statement}”</p>
            <div className="flex gap-3">
              {[true, false].map((v) => (
                <button key={String(v)} onClick={() => submit(v)} disabled={revealed}
                  className={`flex-1 rounded-xl border-2 py-4 font-bold ${revealed ? (item.q.answer === v ? "border-ok bg-ok-bg text-ok" : ans === v ? "border-bad bg-bad-bg text-bad" : "border-border opacity-50") : "border-border bg-bg-soft hover:border-border-strong"}`}>
                  {v ? "✓ 참 (True)" : "✗ 거짓 (False)"}
                </button>
              ))}
            </div>
          </>
        )}
        {item.kind === "mc" && (
          <>
            <p className="mb-3 whitespace-pre-line font-semibold">{item.q.prompt}</p>
            {item.q.code && <CodeBlock code={item.q.code} className="mb-3" showLines />}
            <div className="flex flex-col gap-2">
              {item.q.choices.map((c, i) => (
                <button key={i} onClick={() => submit(i)} disabled={revealed}
                  className={`flex items-start gap-3 rounded-xl border-2 p-3 text-left text-sm ${revealed ? (i === item.q.answerIndex ? "border-ok bg-ok-bg" : ans === i ? "border-bad bg-bad-bg" : "border-border opacity-50") : "border-border bg-bg-soft hover:border-border-strong"}`}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-bg-elevated text-xs font-bold">{LETTERS[i]}</span>
                  <span className="whitespace-pre-wrap pt-0.5 font-mono">{c}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {item.kind === "dbg" && (
          <>
            <p className="mb-3 font-semibold">{item.q.prompt}</p>
            <CodeBlock code={item.q.code} showLines highlightLines={revealed && item.q.buggyLine ? { [item.q.buggyLine]: "extra" } : undefined} />
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(Object.keys(ERR_LABEL) as ErrorType[]).map((e) => (
                <button key={e} onClick={() => submit(e)} disabled={revealed}
                  className={`rounded-xl border-2 p-2.5 text-sm font-semibold ${revealed ? (e === item.q.errorType ? "border-ok bg-ok-bg" : ans === e ? "border-bad bg-bad-bg" : "border-border opacity-50") : "border-border bg-bg-soft hover:border-border-strong"}`}>
                  {ERR_LABEL[e]}
                </button>
              ))}
            </div>
          </>
        )}
        {item.kind === "out" && (
          <OutReview q={item.q} revealed={revealed} onSubmit={submit} />
        )}

        {revealed && (
          <Verdict correct={correct} onNext={next} nextLabel={idx === items.length - 1 ? "복습 마치기 →" : "다음 →"}>
            {item.kind === "tf" && <p>정답: <b className={item.q.answer ? "text-ok" : "text-bad"}>{item.q.answer ? "참" : "거짓"}</b>. {item.q.explanation}</p>}
            {item.kind === "mc" && <p>정답: <b className="text-ok">{LETTERS[item.q.answerIndex]}</b>. {item.q.explanation}</p>}
            {item.kind === "dbg" && <p>정답: <b className="text-ok">{ERR_LABEL[item.q.errorType]}</b>. {item.q.fix} {item.q.explanation}</p>}
            {item.kind === "out" && <div><pre className="codeblock mb-2 text-ok">{item.q.expectedOutput}</pre><p>{item.q.explanation}</p></div>}
          </Verdict>
        )}
      </div>
    </>
  );
}

function OutReview({ q, revealed, onSubmit }: { q: any; revealed: boolean; onSubmit: (v: string) => void }) {
  const [v, setV] = useState("");
  return (
    <>
      <p className="mb-3 font-semibold">{q.prompt}</p>
      <CodeBlock code={q.code} showLines />
      <textarea value={v} onChange={(e) => setV(e.target.value)} disabled={revealed} spellCheck={false} rows={3}
        placeholder="예상 출력을 입력하세요…" className="input-base mt-3 w-full resize-y font-mono" />
      {!revealed && <button onClick={() => onSubmit(v)} disabled={!v.trim()} className="btn-primary mt-3">제출</button>}
    </>
  );
}
