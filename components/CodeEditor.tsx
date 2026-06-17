"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import type { editor } from "monaco-editor";

// Monaco는 SSR이 불가능하므로 동적 import
const Monaco = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#0b101b] text-sm text-ink-muted">
      에디터 불러오는 중…
    </div>
  ),
});

const THEME = "pfp-dark";

export function CodeEditor({
  value,
  onChange,
  readOnly = false,
  height = 420,
  language = "java",
}: {
  value: string;
  onChange?: (v: string) => void;
  readOnly?: boolean;
  height?: number | string;
  language?: string;
}) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  return (
    <div className="overflow-hidden rounded-xl border border-border" style={{ height }}>
      <Monaco
        height="100%"
        defaultLanguage={language}
        language={language}
        theme={THEME}
        value={value}
        onChange={(v) => onChange?.(v ?? "")}
        beforeMount={(monaco) => {
          monaco.editor.defineTheme(THEME, {
            base: "vs-dark",
            inherit: true,
            rules: [
              { token: "keyword", foreground: "c084fc" },
              { token: "type", foreground: "38bdf8" },
              { token: "string", foreground: "86efac" },
              { token: "number", foreground: "fbbf24" },
              { token: "comment", foreground: "5b6678", fontStyle: "italic" },
            ],
            colors: {
              "editor.background": "#0b101b",
              "editor.lineHighlightBackground": "#131a2a",
              "editorLineNumber.foreground": "#3b4a68",
              "editorGutter.background": "#0b101b",
              "editor.selectionBackground": "#2e3a5288",
            },
          });
        }}
        onMount={(ed) => {
          editorRef.current = ed;
        }}
        options={{
          readOnly,
          fontSize: 14,
          fontFamily: "JetBrains Mono, Menlo, Consolas, monospace",
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          tabSize: 4,
          insertSpaces: true,
          automaticLayout: true,
          padding: { top: 14, bottom: 14 },
          renderLineHighlight: "line",
          scrollbar: { verticalScrollbarSize: 10, horizontalScrollbarSize: 10 },
          lineNumbersMinChars: 3,
          overviewRulerLanes: 0,
        }}
      />
    </div>
  );
}
