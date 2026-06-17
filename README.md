# 프로그래밍 기말 연습 (Programming Final Practice)

고등학교 **자바(Java) 배열(Array)** 단원 기말고사 대비 **자가 학습 플랫폼**입니다.
모든 UI는 한국어이며, 중요한 기술 용어는 `한국어(English)`로 병기합니다.

- **기술 스택**: Next.js 14 · TypeScript · Tailwind CSS · Monaco Editor · LocalStorage (백엔드 없음)
- **디자인**: 다크 테마, 백준 + LeetCode 느낌, 모바일 반응형
- **데이터**: 모든 학습 기록은 브라우저 LocalStorage에만 저장됩니다 (서버 전송 없음)

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:3000)
# 또는
npm run build && npm run start   # 프로덕션
```

> 코드 작성 모드의 Monaco 에디터는 기본적으로 CDN에서 로드됩니다(인터넷 필요).

## 9가지 학습 모드

| # | 모드 | 설명 |
|---|------|------|
| 1 | 코드 작성 | Monaco 에디터에 직접 작성 → 실행 / 비교(공백·들여쓰기·빈 줄 무시) / 정답 보기. 정답률·틀린 줄·빠진 줄·수정 제안 |
| 2 | 타이핑 연습 | 정답 코드를 똑같이 입력. 실시간 초록/빨강 피드백, 진행률·정확도·오타 |
| 3 | 빈칸 채우기 | 정답 코드에서 핵심 토큰을 자동으로 빈칸 처리 (쉬움 1 · 보통 3 · 어려움 5 · 시험 6+) |
| 4 | True / False | 개념·코드 해석·출력·오류·메모리 모델 함정 OX 무한 출제 |
| 5 | 객관식 | 개념·출력·버그·코드 완성·알고리즘 4·5지선다 무한 출제 |
| 6 | 출력 예측 | 코드를 읽고 콘솔 출력을 직접 입력 (공백 관대 채점) |
| 7 | 디버깅 | 컴파일 / 런타임 / 논리 오류 진단 |
| 8 | 시험 모드 | 5·10·20·30문항 + 30·60·90분 타이머 → 점수·취약 단원·추천 복습 |
| 9 | AI 튜터 | 개념 설명 · 코드 한 줄씩 설명 · 비슷한 문제 · 내 실수 분석 · 맞춤 퀴즈 (오프라인 규칙 기반) |

추가 페이지: **복습(간격 반복, Spaced Repetition)**, **통계**, **홈 대시보드**.

## 콘텐츠

`Array_정리노트`의 내용을 바탕으로 생성한 문제 은행:

- True/False 102 · 객관식 80 · 출력 예측 28 · 디버깅 42 · 코딩 17 (= **269문항**)
- 빈칸 채우기는 코딩 문제 × 난이도로 자동 생성 (68+ 변형)

### 문제 재생성

대량 문제는 `lib/content/_gen/*.json` 에 저장되며, 다음 명령으로 `lib/content/generated.ts` 로 합쳐집니다.

```bash
node scripts/assemble.mjs
```

손으로 작성한 시드는 `lib/content/seed-*.ts`, 코딩 문제는 `lib/content/coding.ts` 에 있습니다.

## 학습 시스템

- **간격 반복(SRS)**: SM-2 단순화. 틀린 문제·약한 개념을 자동으로 다시 출제 (`lib/srs.ts`).
- **약점 추적**: 단원별 정답률, 강점/약점 단원, 신뢰도 점수.
- **시험 예상 점수**: 정답률(60%) + 단원 폭(20%) + 학습량(20%) 가중 평균.

## 구조

```
app/            각 모드 페이지 (App Router)
components/     AppShell, CodeEditor(Monaco), CodeBlock, ui, QuizFilters, Verdict
lib/            types, storage(LocalStorage), srs, compare(코드 비교), fillblank,
                queue(무한 출제), weight(약점 가중), stats, tutor, highlight
lib/content/    coding, seed-*, generated(자동), index(병합·인덱스)
```
