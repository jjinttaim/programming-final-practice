"use client";

import { DIFFICULTY_META } from "@/lib/categories";
import type { Difficulty } from "@/lib/types";

export function ProgressBar({
  value,
  className = "",
  gradient = true,
  color,
}: {
  value: number; // 0~100
  className?: string;
  gradient?: boolean;
  color?: string;
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-bg-elevated ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ${
          gradient && !color ? "bg-brand-gradient" : ""
        }`}
        style={{ width: `${v}%`, background: color }}
      />
    </div>
  );
}

export function Ring({
  value,
  size = 120,
  stroke = 10,
  label,
  sub,
  color = "#818cf8",
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  sub?: string;
  color?: string;
}) {
  const v = Math.max(0, Math.min(100, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (v / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1a2233" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={off}
          style={{ transition: "stroke-dashoffset 0.7s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold tabular-nums">{label ?? `${Math.round(v)}%`}</span>
        {sub && <span className="text-[11px] text-ink-muted">{sub}</span>}
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  sub,
  accent = "#818cf8",
  icon,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  accent?: string;
  icon?: string;
}) {
  return (
    <div className="card card-hover p-4">
      <div className="flex items-center justify-between">
        <span className="label">{label}</span>
        {icon && (
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-sm"
            style={{ background: `${accent}22`, color: accent }}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="mt-2 text-2xl font-extrabold tabular-nums" style={{ color: accent }}>
        {value}
      </div>
      {sub && <div className="mt-1 text-xs text-ink-muted">{sub}</div>}
    </div>
  );
}

export function DiffBadge({ d }: { d: Difficulty }) {
  const m = DIFFICULTY_META[d];
  return (
    <span
      className="chip"
      style={{ color: m.color, borderColor: `${m.color}55`, background: `${m.color}14` }}
    >
      {m.label}
    </span>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = "md",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-bg-soft p-1">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={`pill-tab ${size === "sm" ? "px-2.5 py-1 text-xs" : ""} ${
            value === o.value
              ? "bg-brand-gradient text-white shadow"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="label mb-1 text-brand-soft">{eyebrow}</div>}
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        {desc && <p className="mt-1 max-w-2xl text-sm text-ink-soft">{desc}</p>}
      </div>
      {right}
    </div>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-2 p-10 text-center text-ink-muted">
      {children}
    </div>
  );
}
