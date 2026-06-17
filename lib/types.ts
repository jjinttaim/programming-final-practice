// 프로그래밍 기말 연습 — 핵심 타입 정의
// 모든 학습 콘텐츠와 통계가 이 타입들을 기반으로 동작한다.

/** 단원(카테고리) 식별자 — Array 정리 노트의 목차 기반 */
export type CategoryId =
  | "concept" // 배열(Array) 개념과 특징
  | "decl-def" // 1차원 배열 선언/정의
  | "copy" // 얕은 복사(Shallow Copy) / 깊은 복사(Deep Copy)
  | "methods" // 배열 라이브러리 메서드
  | "random-sort" // 중복 없는 랜덤 / 정렬(sort) / 비교
  | "array-2d" // 2차원 배열
  | "jagged" // 가변 배열(Jagged Array)
  | "copy-2d" // 2차원 배열 복사
  | "applications"; // 응용(지뢰찾기 / 마방진 / 회전 / 가우스-조던)

export type Difficulty = "easy" | "medium" | "hard" | "exam";

/** 모든 문제 종류가 공유하는 메타데이터 */
export interface BaseQuestion {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
}

/** 모드 4 — True/False */
export interface TrueFalseQuestion extends BaseQuestion {
  statement: string; // 한국어 진술문 (영문 용어는 괄호 병기)
  answer: boolean; // 참(true) / 거짓(false)
  explanation: string; // 상세 해설
  relatedConcept: string; // 관련 개념 한 줄
}

/** 모드 5 — 객관식(Multiple Choice) */
export type MCType =
  | "concept" // 개념 이해
  | "output" // 출력 예측
  | "bug" // 버그 찾기
  | "completion" // 코드 완성
  | "algorithm"; // 알고리즘 이해

export interface MultipleChoiceQuestion extends BaseQuestion {
  mcType: MCType;
  prompt: string;
  code?: string; // 선택적 코드 스니펫
  choices: string[]; // 4지 또는 5지선다
  answerIndex: number; // 정답 인덱스
  explanation: string;
}

/** 모드 6 — 출력 예측(Output Prediction) */
export interface OutputQuestion extends BaseQuestion {
  prompt: string;
  code: string;
  expectedOutput: string; // 정답 출력(여러 줄 가능)
  explanation: string;
  acceptedAnswers?: string[]; // 동등하게 인정되는 다른 표기
}

/** 모드 7 — 디버깅(Debugging) */
export type ErrorType = "compile" | "runtime" | "logic" | "none";

export interface DebuggingQuestion extends BaseQuestion {
  prompt: string;
  code: string;
  errorType: ErrorType; // 컴파일 / 런타임 / 논리 / 없음
  buggyLine?: number; // 1-기반 줄 번호 (해당될 경우)
  description: string; // 무엇이 문제인지
  fix: string; // 어떻게 고치는지
  explanation: string;
}

/** 모드 1·2·3 — 코딩 / 타이핑 / 빈칸 채우기의 원본 */
export interface CodingProblem extends BaseQuestion {
  title: string;
  description: string; // 문제 설명 (한국어)
  className?: string; // 작성해야 할 public class 이름
  writeScope?: string; // 어느 부분을 작성하는지 안내 (예: "메서드 본문만")
  starterCode?: string; // 코드 작성 모드 시작 코드(스켈레톤)
  referenceSolution: string; // 정답 코드 (타이핑/비교/빈칸의 원본, 완성된 전체 코드)
  expectedOutput?: string; // 실행 시 예상 출력 (시뮬레이션용)
  outputNote?: string; // 출력 관련 부가 설명 (예: 랜덤이라 매번 다름)
  hint?: string;
  lineNotes?: { line: number; note: string }[]; // 줄별 해설(AI 튜터용)
}

/** 빈칸 채우기는 CodingProblem에서 자동 생성된다 */
export interface Blank {
  token: string; // 정답 토큰
  start: number; // 원본 코드 내 시작 인덱스
  end: number; // 끝 인덱스
  hint?: string;
}

export interface FillBlankProblem {
  id: string;
  sourceId: string;
  category: CategoryId;
  difficulty: Difficulty;
  title: string;
  template: string; // 빈칸이 __1__ 형태로 들어간 코드
  blanks: { index: number; answer: string; hint?: string }[];
}

/** 전체 콘텐츠 번들 */
export interface ContentBundle {
  trueFalse: TrueFalseQuestion[];
  multipleChoice: MultipleChoiceQuestion[];
  output: OutputQuestion[];
  debugging: DebuggingQuestion[];
  coding: CodingProblem[];
}

// ────────────────────────────────────────────────────────────
//  통계 / 저장 상태 (LocalStorage)
// ────────────────────────────────────────────────────────────

export type ModeId =
  | "code"
  | "typing"
  | "fill-blank"
  | "true-false"
  | "multiple-choice"
  | "output"
  | "debugging"
  | "exam"
  | "tutor";

/** 한 문제를 풀었을 때 남기는 기록 */
export interface Attempt {
  questionId: string;
  mode: ModeId;
  category: CategoryId;
  correct: boolean;
  ts: number; // timestamp (ms)
  score?: number; // 0~100 (코딩/타이핑/빈칸의 정확도)
}

/** 간격 반복(Spaced Repetition)용 카드 상태 (SM-2 lite) */
export interface SRSCard {
  id: string; // questionId
  mode: ModeId;
  category: CategoryId;
  ease: number; // 용이도 계수
  interval: number; // 다음 복습까지 일(day)
  due: number; // 다음 복습 예정 timestamp
  reps: number; // 정답 연속 횟수
  lapses: number; // 틀린 누적 횟수
  lastResult: boolean;
  lastSeen: number;
}

/** 개념별 약점 추적 */
export interface ConceptWeakness {
  category: CategoryId;
  seen: number;
  wrong: number;
}

export interface ExamRecord {
  ts: number;
  total: number;
  correct: number;
  durationSec: number;
  byCategory: Record<string, { seen: number; correct: number }>;
}

export interface StoreState {
  version: number;
  attempts: Attempt[]; // 최근 N개만 유지
  srs: Record<string, SRSCard>;
  weakness: Record<string, ConceptWeakness>;
  exams: ExamRecord[];
  seenIds: Record<ModeId, string[]>; // 모드별 이미 본 문제 id (무한 생성용)
  streak: { lastDay: string; count: number };
  totals: {
    solved: number;
    correct: number;
    byMode: Record<string, { solved: number; correct: number }>;
  };
  createdAt: number;
}
