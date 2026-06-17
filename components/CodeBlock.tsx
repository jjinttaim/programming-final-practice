"use client";

import { TOK_COLOR, tokenizeJava } from "@/lib/highlight";
import { useMemo } from "react";

interface Props {
  code: string;
  showLines?: boolean;
  highlightLines?: Record<number, "missing" | "extra" | "ok">;
  className?: string;
  fontSize?: number;
}

export function CodeBlock({
  code,
  showLines = false,
  highlightLines,
  className = "",
  fontSize = 13,
}: Props) {
  const lines = useMemo(() => code.replace(/\n$/, "").split("\n"), [code]);

  return (
    <div
      className={`overflow-x-auto rounded-xl border border-border bg-[#0b101b] ${className}`}
    >
      <pre className="font-mono leading-relaxed" style={{ fontSize }}>
        <code>
          {lines.map((line, i) => {
            const hl = highlightLines?.[i + 1];
            const bg =
              hl === "missing"
                ? "rgba(52,211,153,0.12)"
                : hl === "extra"
                ? "rgba(248,113,113,0.12)"
                : undefined;
            const bar =
              hl === "missing" ? "#34d399" : hl === "extra" ? "#f87171" : "transparent";
            return (
              <div
                key={i}
                className="flex"
                style={{ background: bg, borderLeft: `3px solid ${bar}` }}
              >
                {showLines && (
                  <span className="select-none px-3 text-right text-ink-faint" style={{ minWidth: 44 }}>
                    {i + 1}
                  </span>
                )}
                <span className="flex-1 whitespace-pre px-3">
                  {tokenizeJava(line).map((t, j) => (
                    <span key={j} style={{ color: TOK_COLOR[t.type] }}>
                      {t.text}
                    </span>
                  ))}
                  {line === "" ? " " : ""}
                </span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
