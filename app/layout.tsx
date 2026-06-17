import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "프로그래밍 기말 연습 — Java 배열(Array)",
  description:
    "고등학교 자바(Java) 배열 단원 기말고사 대비 자가 학습 플랫폼. 코드 작성·타이핑·빈칸·OX·객관식·출력 예측·디버깅·모의시험·AI 튜터.",
};

export const viewport: Viewport = {
  themeColor: "#0a0e16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
