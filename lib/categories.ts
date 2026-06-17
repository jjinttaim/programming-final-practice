import type { CategoryId, Difficulty, ModeId } from "./types";

export interface CategoryMeta {
  id: CategoryId;
  name: string; // 한국어(English)
  short: string; // 짧은 라벨
  desc: string;
  accent: string; // tailwind 색 클래스용 hex
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "concept",
    name: "배열 개념(Array Concept)",
    short: "개념",
    desc: "배열의 정의, 참조형(Reference Type), 자동 초기화, 길이(length)",
    accent: "#818cf8",
  },
  {
    id: "decl-def",
    name: "선언과 정의(Declaration & Definition)",
    short: "선언/정의",
    desc: "1차원 배열의 선언, 정의, 단축 초기화 문법",
    accent: "#60a5fa",
  },
  {
    id: "copy",
    name: "얕은/깊은 복사(Shallow/Deep Copy)",
    short: "복사",
    desc: "주소 복사 vs 원소 복사, 메서드 인자 전달",
    accent: "#34d399",
  },
  {
    id: "methods",
    name: "배열 메서드(Array Methods)",
    short: "메서드",
    desc: "출력, 2배, 포함 검사, 최대/최소, 원소별 합",
    accent: "#fbbf24",
  },
  {
    id: "random-sort",
    name: "랜덤/정렬/비교(Random·Sort·Compare)",
    short: "랜덤/정렬",
    desc: "중복 없는 랜덤, Arrays.sort(), 원소 구성 비교",
    accent: "#f59e0b",
  },
  {
    id: "array-2d",
    name: "2차원 배열(2D Array)",
    short: "2차원",
    desc: "배열의 배열, 선언/정의, 직사각형 행렬",
    accent: "#a78bfa",
  },
  {
    id: "jagged",
    name: "가변 배열(Jagged Array)",
    short: "가변배열",
    desc: "행마다 길이가 다른 배열, new int[3][]",
    accent: "#f472b6",
  },
  {
    id: "copy-2d",
    name: "2차원 복사(2D Copy)",
    short: "2D복사",
    desc: "바깥 배열만 복사 vs 행 배열까지 복사",
    accent: "#22d3ee",
  },
  {
    id: "applications",
    name: "응용(Applications)",
    short: "응용",
    desc: "지뢰찾기, 마방진, 행렬 회전, 가우스-조던",
    accent: "#fb7185",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryMeta>;

export function categoryName(id: CategoryId): string {
  return CATEGORY_MAP[id]?.name ?? id;
}

export const DIFFICULTY_META: Record<
  Difficulty,
  { label: string; color: string }
> = {
  easy: { label: "쉬움", color: "#34d399" },
  medium: { label: "보통", color: "#fbbf24" },
  hard: { label: "어려움", color: "#fb923c" },
  exam: { label: "시험", color: "#f87171" },
};

export const MODE_META: Record<
  ModeId,
  { label: string; href: string; icon: string }
> = {
  code: { label: "코드 작성", href: "/code", icon: "</>" },
  typing: { label: "타이핑 연습", href: "/typing", icon: "⌨" },
  "fill-blank": { label: "빈칸 채우기", href: "/fill-blank", icon: "▢" },
  "true-false": { label: "True / False", href: "/true-false", icon: "T/F" },
  "multiple-choice": { label: "객관식", href: "/multiple-choice", icon: "①" },
  output: { label: "출력 예측", href: "/output", icon: "▷" },
  debugging: { label: "디버깅", href: "/debugging", icon: "🐞" },
  exam: { label: "시험 모드", href: "/exam", icon: "✎" },
  tutor: { label: "AI 튜터", href: "/tutor", icon: "✦" },
};
