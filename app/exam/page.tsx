"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { debugging, multipleChoice, output, trueFalse } from "@/lib/content";
import { CATEGORY_MAP } from "@/lib/categories";
import { recordAttempt, recordExam } from "@/lib/storage";
import { useHydrated } from "@/lib/useStore";
import type {
  CategoryId,
  DebuggingQuestion,
  ErrorType,
  MultipleChoiceQuestion,
  OutputQuestion,
  TrueFalseQuestion,
} from "@/lib/types";
import { CodeBlock } from "@/components/CodeBlock";
import { PageHeader, Ring, Segmented } from "@/components/ui";

type ExamItem =
  | { kind: "tf"; q: TrueFalseQuestion }
  | { kind: "mc"; q: MultipleChoiceQuestion }
  | { kind: "out"; q: OutputQuestion }
  | { kind: "dbg"; q: DebuggingQuestion };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildExam(count: number): ExamItem[] {
  const want = {
    tf: Math.round(count * 0.4),
    mc: Math.round(count * 0.3),
    out: Math.round(count * 0.15),
  };
  const dbgN = count - want.tf - want.mc - want.out;
  const items: ExamItem[] = [
    ...shuffle(trueFalse).slice(0, want.tf).map((q) => ({ kind: "tf" as const, q })),
    ...shuffle(multipleChoice).slice(0, want.mc).map((q) => ({ kind: "mc" as const, q })),
    ...shuffle(output).slice(0, want.out).map((q) => ({ kind: "out" as const, q })),
    ...shuffle(debugging).slice(0, dbgN).map((q) => ({ kind: "dbg" as const, q })),
  ];
  return shuffle(items).slice(0, count);
}

function normOut(s: string) {
  return s.split("\n").map((l) => l.replace(/\s+$/g, "")).join("\n").trim();
}
function outMatch(ans: string, q: OutputQuestion) {
  const cands = [q.expectedOutput, ...(q.acceptedAnswers ?? [])];
  const loose = (x: string) => normOut(x).replace(/[ \t]+/g, "");
  return cands.some((c) => normOut(ans) === normOut(c) || loose(ans) === loose(c));
}
function isCorrect(item: ExamItem, ans: any): boolean {
  if (ans === undefined || ans === null || ans === "") return false;
  switch (item.kind) {
    case "tf": return ans === item.q.answer;
    case "mc": return ans === item.q.answerIndex;
    case "out": return outMatch(String(ans), item.q);
    case "dbg": return ans === item.q.errorType;
  }
}

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const ERR_LABEL: Record<ErrorType, string> = {
  compile: "컴파일 오류",
  runtime: "런타임 오류",
  logic: "논리 오류",
  none: "오류 없음",
};
const KIND_LABEL = { tf: "OX", mc: "객관식", out: "출력 예측", dbg: "디버깅" };

export default function ExamPage() {
  const hydrated = useHydrated();
  const [count, setCount] = useState(10);
  const [minutes, setMinutes] = useState(30);
  const [phase, setPhase] = useState<"setup" | "run" | "result">("setup");

  const [items, setItems] = useState<ExamItem[]>([]);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [cur, setCur] = useState(0);
  const [remain, setRemain] = useState(0);
  const [graded, setGraded] = useState<{
    correct: number;
    byCat: Record<string, { seen: number; correct: number }>;
    durationSec: number;
  } | null>(null);

  // 타이머
  useEffect(() => {
    if (phase !== "run") return;
    if (remain <= 0) {
      finish();
      return;
    }
    const t = setInterval(() => setRemain((r) => r - 1), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, remain]);

  const start = () => {
    setItems(buildExam(count));
    setAnswers({});
    setCur(0);
    setRemain(minutes * 60);
    setGraded(null);
    setPhase("run");
  };

  const finish = () => {
    let correct = 0;
    const byCat: Record<string, { seen: number; correct: number }> = {};
    items.forEach((it, i) => {
      const ok = isCorrect(it, answers[i]);
      if (ok) correct++;
      const cat = it.q.category as CategoryId;
      const c = (byCat[cat] ||= { seen: 0, correct: 0 });
      c.seen++;
      if (ok) c.correct++;
      recordAttempt({ questionId: it.q.id, mode: "exam", category: cat, correct: ok });
    });
    const durationSec = minutes * 60 - remain;
    recordExam({ ts: Date.now(), total: items.length, correct, durationSec, byCategory: byCat });
    setGraded({ correct, byCat, durationSec });
    setPhase("result");
  };

  const answered = Object.keys(answers).length;

  if (!hydrated) return <div className="text-ink-muted">불러오는 중…</div>;

  // ── 설정 화면 ──
  if (phase === "setup") {
    return (
      <>
        <PageHeader eyebrow="모드 8 · 시험 모드(Exam Mode)" title="모의시험" desc="실제 시험처럼 여러 유형을 섞어 출제하고 타이머를 잰 뒤, 점수·취약 단원·추천 복습을 알려줍니다." />
        <div className="card mx-auto max-w-xl p-6">
          <div className="mb-5">
            <div className="label mb-2">문항 수</div>
            <Segmented<string>
              value={String(count)}
              onChange={(v) => setCount(Number(v))}
              options={[
                { value: "5", label: "5문항" },
                { value: "10", label: "10문항" },
                { value: "20", label: "20문항" },
                { value: "30", label: "30문항" },
              ]}
            />
          </div>
          <div className="mb-6">
            <div className="label mb-2">제한 시간</div>
            <Segmented<string>
              value={String(minutes)}
              onChange={(v) => setMinutes(Number(v))}
              options={[
                { value: "30", label: "30분" },
                { value: "60", label: "60분" },
                { value: "90", label: "90분" },
              ]}
            />
          </div>
          <div className="mb-6 rounded-xl border border-border bg-bg-soft/50 p-3 text-sm text-ink-soft">
            구성: True/False 40% · 객관식 30% · 출력 예측 15% · 디버깅 15% (무작위 추출)
          </div>
          <button onClick={start} className="btn-primary w-full py-3 text-base">
            시험 시작 →
          </button>
        </div>
      </>
    );
  }

  // ── 결과 화면 ──
  if (phase === "result" && graded) {
    const score = items.length ? Math.round((graded.correct / items.length) * 100) : 0;
    const catRows = Object.entries(graded.byCat)
      .map(([cat, v]) => ({ cat, ...v, acc: Math.round((v.correct / v.seen) * 100) }))
      .sort((a, b) => a.acc - b.acc);
    const weak = catRows.filter((r) => r.acc < 70);
    const wrongItems = items
      .map((it, i) => ({ it, i }))
      .filter(({ it, i }) => !isCorrect(it, answers[i]));
    const mm = Math.floor(graded.durationSec / 60);
    const ss = graded.durationSec % 60;

    return (
      <>
        <PageHeader eyebrow="시험 결과" title="채점 완료" />
        <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
          <div className="card flex flex-col items-center gap-3 p-6">
            <Ring value={score} size={150} stroke={12} color={score >= 80 ? "#34d399" : score >= 60 ? "#fbbf24" : "#f87171"} sub="점수" />
            <div className="text-sm text-ink-soft">
              {graded.correct} / {items.length} 정답 · 소요 {mm}분 {ss}초
            </div>
          </div>
          <div className="card p-5">
            <h2 className="mb-3 font-bold">단원별 성취도</h2>
            <div className="flex flex-col gap-2">
              {catRows.map((r) => (
                <div key={r.cat} className="flex items-center justify-between text-sm">
                  <span className="text-ink-soft">{CATEGORY_MAP[r.cat as CategoryId]?.short}</span>
                  <span className={`tabular-nums font-semibold ${r.acc >= 70 ? "text-ok" : "text-bad"}`}>
                    {r.correct}/{r.seen} · {r.acc}%
                  </span>
                </div>
              ))}
            </div>
            {weak.length > 0 && (
              <div className="mt-4 rounded-xl border border-bad-dim/30 bg-bad-dim/10 p-3 text-sm">
                <div className="mb-1 font-semibold text-bad">취약 단원</div>
                <div className="text-ink-soft">
                  {weak.map((w) => CATEGORY_MAP[w.cat as CategoryId]?.short).join(", ")} — 집중 복습을 추천해요.
                </div>
              </div>
            )}
          </div>
        </div>

        {wrongItems.length > 0 && (
          <div className="card mt-4 p-5">
            <h2 className="mb-3 font-bold">추천 복습 문제 ({wrongItems.length})</h2>
            <div className="flex flex-col gap-2">
              {wrongItems.map(({ it, i }) => (
                <div key={i} className="rounded-lg border border-border bg-bg-soft/50 p-3 text-sm">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="chip text-bad">{KIND_LABEL[it.kind]}</span>
                    <span className="chip">{CATEGORY_MAP[it.q.category]?.short}</span>
                  </div>
                  <div className="text-ink-soft">
                    {it.kind === "tf" ? it.q.statement : it.kind === "mc" ? it.q.prompt : it.q.prompt}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex gap-2">
          <button onClick={() => setPhase("setup")} className="btn-primary">새 시험</button>
          <Link href="/review" className="btn-ghost">복습 모드로 →</Link>
        </div>
      </>
    );
  }

  // ── 시험 진행 화면 ──
  const item = items[cur];
  const mm = Math.floor(remain / 60);
  const ss = remain % 60;
  const setAns = (v: any) => setAnswers((a) => ({ ...a, [cur]: v }));

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="chip">{cur + 1} / {items.length}</span>
          <span className="chip text-brand-soft">{KIND_LABEL[item.kind]}</span>
        </div>
        <div className={`rounded-lg px-3 py-1.5 font-mono font-bold ${remain < 60 ? "bg-bad-bg text-bad animate-pulse" : "bg-bg-elevated text-ink"}`}>
          ⏱ {mm}:{String(ss).padStart(2, "0")}
        </div>
      </div>

      {/* 문항 팔레트 */}
      <div className="mb-4 flex flex-wrap gap-1">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCur(i)}
            className={`h-7 w-7 rounded text-xs font-bold transition ${
              i === cur
                ? "bg-brand-gradient text-white"
                : answers[i] !== undefined
                ? "bg-ok-dim/20 text-ok"
                : "bg-bg-elevated text-ink-muted"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="card p-6">
        {item.kind === "tf" && (
          <>
            <p className="mb-5 text-lg font-semibold">“{item.q.statement}”</p>
            <div className="flex gap-3">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  onClick={() => setAns(v)}
                  className={`flex-1 rounded-xl border-2 py-4 font-bold ${
                    answers[cur] === v ? "border-brand bg-brand/15 text-white" : "border-border bg-bg-soft hover:border-border-strong"
                  }`}
                >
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
              {item.q.choices.map((c, idx) => (
                <button
                  key={idx}
                  onClick={() => setAns(idx)}
                  className={`flex items-start gap-3 rounded-xl border-2 p-3 text-left text-sm ${
                    answers[cur] === idx ? "border-brand bg-brand/15" : "border-border bg-bg-soft hover:border-border-strong"
                  }`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-bg-elevated text-xs font-bold">{LETTERS[idx]}</span>
                  <span className="whitespace-pre-wrap pt-0.5 font-mono">{c}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {item.kind === "out" && (
          <>
            <p className="mb-3 font-semibold">{item.q.prompt}</p>
            <CodeBlock code={item.q.code} showLines />
            <textarea
              value={answers[cur] ?? ""}
              onChange={(e) => setAns(e.target.value)}
              spellCheck={false}
              rows={3}
              placeholder="예상 출력을 입력하세요…"
              className="input-base mt-3 w-full resize-y font-mono"
            />
          </>
        )}

        {item.kind === "dbg" && (
          <>
            <p className="mb-3 font-semibold">{item.q.prompt}</p>
            <CodeBlock code={item.q.code} showLines />
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(Object.keys(ERR_LABEL) as ErrorType[]).map((e) => (
                <button
                  key={e}
                  onClick={() => setAns(e)}
                  className={`rounded-xl border-2 p-2.5 text-sm font-semibold ${
                    answers[cur] === e ? "border-brand bg-brand/15" : "border-border bg-bg-soft hover:border-border-strong"
                  }`}
                >
                  {ERR_LABEL[e]}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button onClick={() => setCur((c) => Math.max(0, c - 1))} disabled={cur === 0} className="btn-ghost">← 이전</button>
        <span className="text-xs text-ink-muted">{answered} / {items.length} 응답</span>
        {cur < items.length - 1 ? (
          <button onClick={() => setCur((c) => c + 1)} className="btn-ghost">다음 →</button>
        ) : (
          <button onClick={finish} className="btn-primary">제출하고 채점 →</button>
        )}
      </div>

      <div className="mt-3 text-center">
        <button onClick={finish} className="text-xs text-ink-muted hover:text-bad">시험 종료하고 제출</button>
      </div>
    </>
  );
}
