"use client";

export function Verdict({
  correct,
  children,
  relatedConcept,
  onNext,
  nextLabel = "다음 문제 →",
}: {
  correct: boolean;
  children?: React.ReactNode;
  relatedConcept?: string;
  onNext: () => void;
  nextLabel?: string;
}) {
  return (
    <div
      className={`mt-4 animate-pop rounded-2xl border p-4 ${
        correct ? "border-ok-dim/40 bg-ok-bg" : "border-bad-dim/40 bg-bad-bg"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className={`flex items-center gap-2 text-lg font-extrabold ${correct ? "text-ok" : "text-bad"}`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: correct ? "#34d39922" : "#f8717122" }}>
            {correct ? "✓" : "✗"}
          </span>
          {correct ? "정답입니다!" : "오답입니다"}
        </div>
        <button onClick={onNext} className="btn-primary" autoFocus>
          {nextLabel}
        </button>
      </div>

      {children && (
        <div className="mt-3 rounded-xl border border-border bg-bg-soft/60 p-3 text-sm leading-relaxed text-ink-soft">
          <div className="label mb-1">상세 해설</div>
          {children}
        </div>
      )}

      {relatedConcept && (
        <div className="mt-2 flex items-center gap-2 text-xs text-ink-muted">
          <span className="label">관련 개념</span>
          <span className="chip text-brand-soft">{relatedConcept}</span>
        </div>
      )}
    </div>
  );
}

export function SessionBar({
  correct,
  total,
  streak,
}: {
  correct: number;
  total: number;
  streak: number;
}) {
  const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="chip">이번 세션 {total}문제</span>
      <span className="chip text-ok">정답 {correct}</span>
      <span className="chip text-bad">오답 {total - correct}</span>
      <span className="chip">정확도 {acc}%</span>
      {streak > 1 && <span className="chip text-warn">🔥 {streak}연속 정답</span>}
    </div>
  );
}
