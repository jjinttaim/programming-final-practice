"use client";

import Link from "next/link";
import { CONTENT_TOTAL, COUNTS, questionLabel } from "@/lib/content";
import { CATEGORY_MAP, MODE_META } from "@/lib/categories";
import { dueCards } from "@/lib/srs";
import {
  categoryAchievements,
  estimatedScore,
  overallAccuracy,
  overallProgress,
  readinessLabel,
  recentWrong,
  strongestWeakest,
  todayStats,
} from "@/lib/stats";
import { useHydrated, useStore } from "@/lib/useStore";
import { PageHeader, ProgressBar, Ring, StatCard } from "@/components/ui";

const MODE_LINKS: { href: string; label: string; icon: string; desc: string }[] = [
  { href: "/code", label: "코드 작성", icon: "</>", desc: "직접 타이핑 후 정답과 비교" },
  { href: "/typing", label: "타이핑 연습", icon: "⌨", desc: "정답 코드를 똑같이 입력" },
  { href: "/fill-blank", label: "빈칸 채우기", icon: "▢", desc: "핵심 토큰을 빈칸으로" },
  { href: "/true-false", label: "True / False", icon: "✓✗", desc: "개념 함정 OX 무한 출제" },
  { href: "/multiple-choice", label: "객관식", icon: "①", desc: "4·5지선다 무한 출제" },
  { href: "/output", label: "출력 예측", icon: "▷", desc: "실행 결과 맞히기" },
  { href: "/debugging", label: "디버깅", icon: "⚠", desc: "오류 종류·원인 찾기" },
  { href: "/exam", label: "시험 모드", icon: "✎", desc: "모의고사 + 타이머" },
  { href: "/tutor", label: "AI 튜터", icon: "✦", desc: "개념·코드 설명, 맞춤 문제" },
];

function Dash() {
  const s = useStore();

  const progress = overallProgress(s);
  const today = todayStats(s);
  const score = estimatedScore(s);
  const rl = readinessLabel(score);
  const accuracy = overallAccuracy(s);
  const achs = categoryAchievements(s);
  const wrong = recentWrong(s, 6);
  const { strongest, weakest } = strongestWeakest(s);
  const due = dueCards(s.srs);

  return (
    <>
      <PageHeader
        eyebrow="홈 대시보드"
        title="프로그래밍 기말 연습"
        desc="고등학교 자바(Java) 배열(Array) 단원 완전 정복. 9가지 모드로 개념부터 코드까지."
        right={
          <Link href="/exam" className="btn-primary">
            ✎ 모의시험 시작
          </Link>
        }
      />

      {/* 상단: 준비도 링 + 통계 */}
      <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
        <div className="card flex flex-col items-center justify-center gap-3 p-6">
          <Ring value={score} size={150} stroke={12} color={rl.color} sub="시험 예상 점수" />
          <span
            className="rounded-full px-3 py-1 text-sm font-semibold"
            style={{ color: rl.color, background: `${rl.color}1c` }}
          >
            {rl.label}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
          <StatCard
            label="전체 진도율"
            value={`${progress}%`}
            sub={`전체 ${CONTENT_TOTAL}문항 기준`}
            accent="#818cf8"
            icon="◧"
          />
          <StatCard
            label="오늘 학습량"
            value={`${today.solved}문제`}
            sub={`정답 ${today.correct} · 오답 ${today.solved - today.correct}`}
            accent="#34d399"
            icon="☀"
          />
          <StatCard
            label="연속 학습일"
            value={`${s.streak.count}일`}
            sub={s.streak.count > 0 ? "내일도 이어가세요" : "오늘 시작해 보세요"}
            accent="#fbbf24"
            icon="🔥"
          />
          <StatCard
            label="전체 정답률"
            value={`${accuracy}%`}
            sub={`총 ${s.totals.solved}문제 풀이`}
            accent="#38bdf8"
            icon="◎"
          />
        </div>
      </div>

      {/* 복습 알림 */}
      {due.length > 0 && (
        <Link
          href="/review"
          className="card card-hover mt-4 flex items-center justify-between gap-4 border-warn/40 bg-warn/5 p-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-warn/15 text-warn">
              ↻
            </span>
            <div>
              <div className="font-semibold">복습할 문제가 {due.length}개 있어요</div>
              <div className="text-xs text-ink-muted">
                간격 반복(Spaced Repetition)으로 틀렸던 개념을 다시 만나보세요.
              </div>
            </div>
          </div>
          <span className="btn-ghost">복습하기 →</span>
        </Link>
      )}

      {/* 카테고리 성취도 + 최근 틀린 문제 */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold">카테고리별 성취도</h2>
            <Link href="/stats" className="text-xs text-brand-soft hover:underline">
              통계 자세히 →
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {achs.map((a) => {
              const c = CATEGORY_MAP[a.category];
              const color =
                a.seen === 0
                  ? "#3b4a68"
                  : a.accuracy >= 80
                  ? "#34d399"
                  : a.accuracy >= 50
                  ? "#fbbf24"
                  : "#f87171";
              return (
                <div key={a.category}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-soft">{c.short}</span>
                    <span className="tabular-nums text-ink-muted">
                      {a.seen === 0 ? "미학습" : `${a.accuracy}% · ${a.seen}회`}
                    </span>
                  </div>
                  <ProgressBar value={a.seen === 0 ? 0 : a.accuracy} gradient={false} color={color} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <h2 className="mb-4 font-bold">최근 틀린 문제</h2>
          {wrong.length === 0 ? (
            <div className="flex h-40 flex-col items-center justify-center gap-1 text-sm text-ink-muted">
              <span className="text-2xl">🎯</span>
              아직 틀린 문제가 없어요. 문제를 풀어보세요!
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {wrong.map((a, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-border bg-bg-soft/50 p-3 text-sm"
                >
                  <span className="mt-0.5 flex h-5 shrink-0 items-center rounded bg-bad-dim/15 px-1.5 text-[10px] font-bold text-bad">
                    {MODE_META[a.mode]?.label ?? a.mode}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-ink-soft">{questionLabel(a.questionId)}</div>
                    <div className="text-[11px] text-ink-muted">
                      {CATEGORY_MAP[a.category]?.short}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {(strongest || weakest) && (
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {strongest && (
                <div className="rounded-lg border border-ok-dim/30 bg-ok-dim/10 p-2">
                  <div className="text-ink-muted">강한 단원</div>
                  <div className="font-semibold text-ok">{CATEGORY_MAP[strongest.category].short} · {strongest.accuracy}%</div>
                </div>
              )}
              {weakest && (
                <div className="rounded-lg border border-bad-dim/30 bg-bad-dim/10 p-2">
                  <div className="text-ink-muted">약한 단원</div>
                  <div className="font-semibold text-bad">{CATEGORY_MAP[weakest.category].short} · {weakest.accuracy}%</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 학습 모드 바로가기 */}
      <h2 className="mb-3 mt-8 font-bold">학습 모드</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MODE_LINKS.map((m) => (
          <Link key={m.href} href={m.href} className="card card-hover group flex flex-col gap-2 p-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-bg-elevated text-sm font-bold text-brand-soft group-hover:bg-brand-gradient group-hover:text-white">
              {m.icon}
            </span>
            <div className="font-semibold">{m.label}</div>
            <div className="text-xs text-ink-muted">{m.desc}</div>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 text-center text-xs text-ink-muted sm:grid-cols-5">
        <span className="chip justify-center">OX {COUNTS.trueFalse}</span>
        <span className="chip justify-center">객관식 {COUNTS.multipleChoice}</span>
        <span className="chip justify-center">출력 {COUNTS.output}</span>
        <span className="chip justify-center">디버깅 {COUNTS.debugging}</span>
        <span className="chip justify-center">코딩 {COUNTS.coding}</span>
      </div>
    </>
  );
}

export default function HomePage() {
  const hydrated = useHydrated();
  if (!hydrated) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-ink-muted">
        불러오는 중…
      </div>
    );
  }
  return <Dash />;
}
