"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface NavItem {
  href: string;
  label: string;
  icon: string;
  desc?: string;
}

const NAV_MAIN: NavItem[] = [
  { href: "/", label: "홈 대시보드", icon: "◧" },
];

const NAV_MODES: NavItem[] = [
  { href: "/code", label: "코드 작성", icon: "</>" },
  { href: "/typing", label: "타이핑 연습", icon: "⌨" },
  { href: "/fill-blank", label: "빈칸 채우기", icon: "▢" },
  { href: "/true-false", label: "True / False", icon: "✓✗" },
  { href: "/multiple-choice", label: "객관식", icon: "①" },
  { href: "/output", label: "출력 예측", icon: "▷" },
  { href: "/debugging", label: "디버깅", icon: "⚠" },
  { href: "/exam", label: "시험 모드", icon: "✎" },
  { href: "/tutor", label: "AI 튜터", icon: "✦" },
];

const NAV_ANALYZE: NavItem[] = [
  { href: "/review", label: "복습 (간격 반복)", icon: "↻" },
  { href: "/stats", label: "통계", icon: "▤" },
];

function NavLink({
  item,
  active,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
        active
          ? "bg-brand-gradient text-white shadow-glow"
          : "text-ink-soft hover:bg-bg-elevated hover:text-ink"
      }`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
          active ? "bg-white/20" : "bg-bg-elevated text-ink-muted group-hover:text-brand-soft"
        }`}
      >
        {item.icon}
      </span>
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // 라우트 이동 시 모바일 메뉴 닫기
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const sidebar = (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
      <Link href="/" className="flex items-center gap-3 px-2 pt-1">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-lg font-black text-white shadow-glow">
          ▦
        </div>
        <div className="leading-tight">
          <div className="text-sm font-extrabold tracking-tight">프로그래밍 기말</div>
          <div className="text-[11px] text-ink-muted">Java 배열(Array) 연습</div>
        </div>
      </Link>

      <nav className="flex flex-col gap-1">
        {NAV_MAIN.map((n) => (
          <NavLink key={n.href} item={n} active={isActive(n.href)} onClick={() => setOpen(false)} />
        ))}
      </nav>

      <div className="flex flex-col gap-1">
        <div className="label px-3 pb-1">학습 모드</div>
        {NAV_MODES.map((n) => (
          <NavLink key={n.href} item={n} active={isActive(n.href)} onClick={() => setOpen(false)} />
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <div className="label px-3 pb-1">분석 · 복습</div>
        {NAV_ANALYZE.map((n) => (
          <NavLink key={n.href} item={n} active={isActive(n.href)} onClick={() => setOpen(false)} />
        ))}
      </div>

      <div className="mt-auto rounded-xl border border-border bg-bg-soft/60 p-3 text-[11px] leading-relaxed text-ink-muted">
        모든 학습 기록은 이 브라우저에만 저장됩니다 (LocalStorage). 서버로 전송되지 않습니다.
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* 데스크톱 사이드바 */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border bg-bg-soft/70 backdrop-blur lg:block">
        {sidebar}
      </aside>

      {/* 모바일 헤더 */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-bg-soft/90 px-4 py-3 backdrop-blur lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-sm font-black text-white">
              ▦
            </div>
            <span className="text-sm font-extrabold">프로그래밍 기말</span>
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="btn-ghost px-3 py-1.5"
            aria-label="메뉴 열기"
          >
            ☰ 메뉴
          </button>
        </header>

        {/* 모바일 드로어 */}
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-72 border-r border-border bg-bg-soft shadow-2xl animate-fade-in">
              {sidebar}
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
