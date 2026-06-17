"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { coding, multipleChoice, trueFalse } from "@/lib/content";
import { CATEGORIES, CATEGORY_MAP } from "@/lib/categories";
import { CONCEPTS, conceptsFor, explainLine } from "@/lib/tutor";
import { categoryAchievements, recentWrong } from "@/lib/stats";
import { questionLabel } from "@/lib/content";
import { useHydrated, useStore } from "@/lib/useStore";
import type { CategoryId } from "@/lib/types";
import { CodeBlock } from "@/components/CodeBlock";
import { PageHeader, Segmented } from "@/components/ui";

type Tab = "concept" | "code" | "similar" | "mistakes" | "quiz";

export default function TutorPage() {
  const hydrated = useHydrated();
  const [tab, setTab] = useState<Tab>("concept");

  return (
    <>
      <PageHeader
        eyebrow="모드 9 · AI 튜터"
        title="AI 튜터"
        desc="개념을 쉽게 풀어주고, 코드를 한 줄씩 설명하고, 비슷한 문제를 만들고, 내 실수를 분석해 맞춤 학습을 추천합니다. (모두 한국어 · 오프라인 동작)"
      />
      <div className="mb-5 overflow-x-auto">
        <Segmented<Tab>
          value={tab}
          onChange={setTab}
          options={[
            { value: "concept", label: "개념 설명" },
            { value: "code", label: "코드 한 줄씩" },
            { value: "similar", label: "비슷한 문제" },
            { value: "mistakes", label: "내 실수 분석" },
            { value: "quiz", label: "맞춤 퀴즈" },
          ]}
        />
      </div>

      {tab === "concept" && <ConceptTab />}
      {tab === "code" && <CodeTab />}
      {tab === "similar" && <SimilarTab />}
      {tab === "mistakes" && (hydrated ? <MistakesTab /> : <Loading />)}
      {tab === "quiz" && (hydrated ? <QuizTab /> : <Loading />)}
    </>
  );
}

function Loading() {
  return <div className="text-ink-muted">불러오는 중…</div>;
}

function ConceptTab() {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(CONCEPTS[0].key);
  const filtered = CONCEPTS.filter(
    (c) => c.title.includes(q) || c.body.includes(q)
  );
  const concept = CONCEPTS.find((c) => c.key === sel) ?? CONCEPTS[0];
  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <div className="card p-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="개념 검색…"
          className="input-base mb-2 w-full"
        />
        <div className="max-h-[60vh] overflow-y-auto">
          {filtered.map((c) => (
            <button
              key={c.key}
              onClick={() => setSel(c.key)}
              className={`mb-1 block w-full rounded-lg p-2 text-left text-sm ${
                c.key === sel ? "bg-brand-gradient text-white" : "hover:bg-bg-elevated"
              }`}
            >
              {c.title}
            </button>
          ))}
          {filtered.length === 0 && <div className="p-2 text-xs text-ink-muted">검색 결과 없음</div>}
        </div>
      </div>
      <div className="card p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient text-sm text-white">✦</span>
          <h2 className="text-lg font-bold">{concept.title}</h2>
        </div>
        <span className="chip mb-3">{CATEGORY_MAP[concept.category].short}</span>
        <p className="leading-relaxed text-ink-soft">{concept.body}</p>
        {concept.example && (
          <div className="mt-4">
            <div className="label mb-1">예시</div>
            <CodeBlock code={concept.example} />
          </div>
        )}
      </div>
    </div>
  );
}

function CodeTab() {
  const [selId, setSelId] = useState(coding[0].id);
  const problem = useMemo(() => coding.find((c) => c.id === selId)!, [selId]);
  const [code, setCode] = useState(problem.referenceSolution);
  const [explained, setExplained] = useState<{ line: string; note: string }[] | null>(null);

  const onSelect = (id: string) => {
    const p = coding.find((c) => c.id === id)!;
    setSelId(id);
    setCode(p.referenceSolution);
    setExplained(null);
  };

  const explain = () => {
    const noteMap = new Map((problem.lineNotes ?? []).map((n) => [n.line, n.note]));
    const lines = code.replace(/\n$/, "").split("\n");
    setExplained(
      lines.map((line, i) => ({
        line,
        note: noteMap.get(i + 1) ?? explainLine(line),
      }))
    );
  };

  return (
    <div>
      <div className="card mb-3 flex flex-wrap items-center gap-3 p-3">
        <span className="label">예제 코드</span>
        <select value={selId} onChange={(e) => onSelect(e.target.value)} className="input-base max-w-xs">
          {coding.map((c) => (
            <option key={c.id} value={c.id}>{c.title}</option>
          ))}
        </select>
        <button onClick={explain} className="btn-primary ml-auto">한 줄씩 설명하기 ✦</button>
      </div>
      <textarea
        value={code}
        onChange={(e) => { setCode(e.target.value); setExplained(null); }}
        spellCheck={false}
        rows={Math.min(20, code.split("\n").length + 1)}
        className="input-base w-full resize-y font-mono text-[13px]"
      />
      {explained && (
        <div className="card mt-4 overflow-hidden">
          {explained.map((row, i) => (
            <div key={i} className="flex gap-3 border-b border-border-soft px-4 py-2.5 last:border-0">
              <span className="w-8 shrink-0 text-right text-xs text-ink-faint">{i + 1}</span>
              <code className="w-1/2 shrink-0 whitespace-pre-wrap font-mono text-[12.5px] text-ink">{row.line || " "}</code>
              <span className="flex-1 text-sm text-ink-soft">{row.note}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SimilarTab() {
  const [cat, setCat] = useState<CategoryId>("copy");
  const [seed, setSeed] = useState(0);
  const picks = useMemo(() => {
    void seed;
    const sh = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
    const tf = sh(trueFalse.filter((q) => q.category === cat)).slice(0, 2);
    const mc = sh(multipleChoice.filter((q) => q.category === cat)).slice(0, 2);
    return { tf, mc };
  }, [cat, seed]);

  return (
    <div>
      <div className="card mb-3 flex flex-wrap items-center gap-3 p-3">
        <span className="label">단원</span>
        <select value={cat} onChange={(e) => setCat(e.target.value as CategoryId)} className="input-base">
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.name.replace(/\(.*\)/, "")}</option>
          ))}
        </select>
        <button onClick={() => setSeed((s) => s + 1)} className="btn-ghost ml-auto">↻ 새로 뽑기</button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {picks.tf.map((q) => (
          <details key={q.id} className="card p-4">
            <summary className="cursor-pointer font-semibold">[OX] {q.statement}</summary>
            <p className="mt-2 text-sm">
              정답: <b className={q.answer ? "text-ok" : "text-bad"}>{q.answer ? "참" : "거짓"}</b> — {q.explanation}
            </p>
          </details>
        ))}
        {picks.mc.map((q) => (
          <details key={q.id} className="card p-4">
            <summary className="cursor-pointer font-semibold">[객관식] {q.prompt}</summary>
            {q.code && <CodeBlock code={q.code} className="my-2" />}
            <ul className="mt-2 text-sm">
              {q.choices.map((c, i) => (
                <li key={i} className={i === q.answerIndex ? "text-ok" : "text-ink-soft"}>
                  {String.fromCharCode(65 + i)}. {c} {i === q.answerIndex && "✓"}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-ink-muted">{q.explanation}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function MistakesTab() {
  const s = useStore();
  const achs = categoryAchievements(s).filter((a) => a.seen > 0);
  const weak = [...achs].sort((a, b) => a.accuracy - b.accuracy).filter((a) => a.accuracy < 80);
  const wrong = recentWrong(s, 8);

  if (s.totals.solved === 0) {
    return (
      <div className="card p-6 text-center text-ink-muted">
        아직 푼 문제가 없어요. 먼저 문제를 풀면, 어떤 개념이 약한지 분석해 드릴게요.
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card p-5">
        <h2 className="mb-3 font-bold">약한 개념 진단</h2>
        {weak.length === 0 ? (
          <p className="text-sm text-ink-soft">모든 단원 정답률이 80% 이상이에요. 아주 잘하고 있습니다! 👏</p>
        ) : (
          <div className="space-y-4">
            {weak.slice(0, 4).map((w) => {
              const cs = conceptsFor(w.category);
              return (
                <div key={w.category}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{CATEGORY_MAP[w.category].short}</span>
                    <span className="text-sm text-bad">{w.accuracy}% · {w.wrong}회 오답</span>
                  </div>
                  {cs[0] && (
                    <p className="mt-1 text-sm text-ink-soft">
                      💡 {cs[0].title}: {cs[0].body.slice(0, 80)}…
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="card p-5">
        <h2 className="mb-3 font-bold">최근 틀린 문제 복기</h2>
        {wrong.length === 0 ? (
          <p className="text-sm text-ink-soft">최근 틀린 문제가 없어요.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {wrong.map((a, i) => (
              <li key={i} className="rounded-lg border border-border bg-bg-soft/50 p-2.5">
                <span className="text-ink-soft">{questionLabel(a.questionId)}</span>
                <div className="text-[11px] text-ink-muted">{CATEGORY_MAP[a.category]?.short}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function QuizTab() {
  const s = useStore();
  const achs = categoryAchievements(s);
  const ranked = [...achs].sort((a, b) => {
    // 안 풀었거나 정답률 낮은 단원 우선
    const score = (x: typeof a) => (x.seen === 0 ? 50 : x.accuracy);
    return score(a) - score(b);
  });
  const targets = ranked.slice(0, 3);

  const MODES = [
    { href: "/true-false", label: "True/False" },
    { href: "/multiple-choice", label: "객관식" },
    { href: "/output", label: "출력 예측" },
    { href: "/debugging", label: "디버깅" },
  ];

  return (
    <div className="card p-5">
      <h2 className="mb-1 font-bold">맞춤 학습 추천</h2>
      <p className="mb-4 text-sm text-ink-muted">
        지금 가장 보강이 필요한 단원이에요. 각 모드의 ‘약점·복습 우선’을 켜면 이 단원 문제가 더 자주 나옵니다.
      </p>
      <div className="space-y-3">
        {targets.map((t) => (
          <div key={t.category} className="rounded-xl border border-border bg-bg-soft/50 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-semibold">{CATEGORY_MAP[t.category].name}</span>
              <span className="text-sm text-ink-muted">
                {t.seen === 0 ? "미학습" : `정답률 ${t.accuracy}%`}
              </span>
            </div>
            <p className="mb-3 text-sm text-ink-soft">{CATEGORY_MAP[t.category].desc}</p>
            <div className="flex flex-wrap gap-2">
              {MODES.map((m) => (
                <Link key={m.href} href={m.href} className="btn-ghost px-3 py-1.5 text-xs">
                  {m.label} 풀기 →
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Link href="/exam" className="btn-primary mt-4">모의시험으로 종합 점검 →</Link>
    </div>
  );
}
