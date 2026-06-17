// AI 튜터의 지식 베이스 (백엔드 없이 동작하는 규칙 기반 설명기)
import type { CategoryId } from "./types";

export interface Concept {
  key: string;
  title: string;
  category: CategoryId;
  body: string;
  example?: string;
}

export const CONCEPTS: Concept[] = [
  {
    key: "reference",
    title: "배열은 참조형(Reference Type)",
    category: "concept",
    body: "기본형(Primitive Type) 변수에는 값이 직접 들어있지만, 배열 변수에는 데이터가 저장된 곳의 '주소'가 들어있어요. 그래서 배열을 다른 변수에 대입하면 주소가 복사되어 같은 배열을 가리키게 됩니다. 이것이 얕은 복사(Shallow Copy)의 출발점이에요.",
    example: "int x = 5;            // x 칸에 진짜 5가 들어있음\nint[] a = new int[5]; // a 칸에는 배열의 '주소'가 들어있음",
  },
  {
    key: "decl-def",
    title: "선언과 정의는 다르다",
    category: "decl-def",
    body: "선언(int[] a;)은 '이런 변수를 쓰겠다'고 말만 한 상태로, 아직 메모리가 없고 a는 null입니다. 정의(a = new int[5];)를 해야 실제 메모리가 잡히고 원소에 접근할 수 있어요. 선언만 하고 a[0]=1; 하면 NullPointerException이 납니다.",
    example: "int[] a;          // 선언 — a는 null\na = new int[5];   // 정의 — 이제 0,0,0,0,0",
  },
  {
    key: "init",
    title: "자동 초기화",
    category: "concept",
    body: "배열을 정의(new)하면 모든 칸이 자동으로 기본값으로 채워집니다. int→0, double→0.0, boolean→false, 객체→null. 우리가 따로 0을 넣지 않아도 돼요.",
  },
  {
    key: "length",
    title: "길이(length)는 상수다",
    category: "concept",
    body: "배열을 정의하면 a.length 라는 크기 값이 자동으로 만들어집니다. 이건 메서드가 아니라 상수(필드)라서 괄호 없이 a.length 로 씁니다. a.length()처럼 괄호를 붙이면 컴파일 에러예요. (문자열의 length()와 헷갈리지 마세요!)",
  },
  {
    key: "shortcut",
    title: "{ } 단축 초기화는 선언할 때만",
    category: "decl-def",
    body: "int[] a = {1,2,3}; 처럼 중괄호 단축형은 '선언과 동시에' 초기화할 때만 됩니다. 나중에 a = {1,2,3}; 으로 대입하면 컴파일 에러! 그때는 a = new int[]{1,2,3}; 으로 써야 해요.",
  },
  {
    key: "shallow",
    title: "얕은 복사(Shallow Copy)",
    category: "copy",
    body: "int[] b = a; 는 주소만 복사합니다. a와 b는 같은 배열을 가리켜서 b[0]을 바꾸면 a[0]도 바뀝니다. 메서드에 배열을 넘기는 것도 얕은 복사라서, 메서드 안에서 원소를 바꾸면 원본도 바뀌어요. 이건 단점이 아니라 doubleArray(arr) 같은 게 동작하는 원리랍니다.",
    example: "int[] a = {1,2,3};\nint[] b = a;\nb[0] = 99;\nSystem.out.println(a[0]); // 99 (!)",
  },
  {
    key: "deep",
    title: "깊은 복사(Deep Copy)",
    category: "copy",
    body: "진짜 독립된 배열을 원하면 새 배열을 만들고 원소를 하나씩 옮겨야 합니다. 그러면 한쪽을 바꿔도 다른 쪽은 그대로예요.",
    example: "int[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) c[i] = a[i];",
  },
  {
    key: "minmax",
    title: "최대/최소 초깃값은 arr[0]",
    category: "methods",
    body: "최댓값·최솟값을 구할 때 min/max를 0으로 시작하면, 모든 원소가 음수일 때 max가 0으로 남아 틀립니다. 첫 원소 arr[0]을 기준점으로 잡아야 안전해요.",
  },
  {
    key: "random",
    title: "Math.random()으로 1~45 만들기",
    category: "random-sort",
    body: "Math.random()은 0.0 이상 1.0 미만이에요. ×45 하면 0~45 미만, (int)로 버리면 0~44, 거기에 +1 하면 1~45가 됩니다. 중복을 피하려면 do-while로 '이미 있으면 다시 뽑기'를 반복해요.",
    example: "value = (int)(Math.random() * 45) + 1; // 1~45",
  },
  {
    key: "sort",
    title: "Arrays.sort()는 원본을 바꾼다",
    category: "random-sort",
    body: "Arrays.sort(a)는 새 배열을 반환하지 않고(void), 인자로 받은 배열 자체를 오름차순으로 직접 정렬합니다(in-place). Arrays.toString(a)는 \"[1, 2, 3]\" 형태의 문자열로 만들어줘요.",
  },
  {
    key: "2d",
    title: "2차원 배열 = 배열의 배열",
    category: "array-2d",
    body: "Java의 2차원 배열은 바깥 배열의 각 칸이 1차원 배열(행)의 주소를 담는 구조예요. a.length는 행 개수, a[i].length는 i번째 행의 열 개수입니다.",
    example: "int[][] a = { {1,2,3}, {4,5,6} };\na.length    // 2 (행)\na[0].length // 3 (열)",
  },
  {
    key: "jagged",
    title: "가변 배열(Jagged Array)",
    category: "jagged",
    body: "new int[3][] 은 바깥 배열(행)만 만들고 각 행은 null입니다. 그래서 a[0]=new int[1]; 처럼 행마다 길이를 다르게 만들 수 있어요. 행을 만들기 전에 a[0][0]에 접근하면 NullPointerException!",
  },
  {
    key: "copy2d",
    title: "2차원 깊은 복사는 행까지 새로",
    category: "copy-2d",
    body: "바깥 배열만 새로 만들면 행 배열은 여전히 공유됩니다(얕은 복사). 완전히 독립시키려면 바깥 배열도, 각 행 배열도 새로 만들고 원소를 복사해야 해요.",
  },
  {
    key: "mines",
    title: "지뢰찾기 8방향 탐색",
    category: "applications",
    body: "dr, dc를 각각 -1,0,1로 돌리면 9칸이 나오고, (0,0)은 자기 자신이라 continue로 건너뜁니다. 그러면 주변 8칸만 검사하게 돼요. 보드 경계를 벗어나지 않는지 확인하는 것도 잊지 마세요.",
  },
  {
    key: "rotate",
    title: "시계방향 90도 회전",
    category: "applications",
    body: "전치(transpose) 후 각 행을 좌우 반전하면 시계방향 90도 회전이 됩니다. (r,c)→전치(c,r)→좌우반전(c, n-1-r). 전치할 때 안쪽 반복을 col=row+1부터 시작해야 같은 쌍을 두 번 바꿔 제자리로 돌아오는 걸 막아요.",
  },
  {
    key: "gauss",
    title: "가우스-조던 + 부분 피벗팅",
    category: "applications",
    body: "확장 행렬 [A|I]를 만들고 A를 단위행렬로 바꾸면 오른쪽이 역행렬이 됩니다. 이때 절댓값이 가장 큰 행을 피벗으로 고르는데(부분 피벗팅), 작은 수로 나누면 부동소수점 오차가 커지기 때문이에요.",
  },
];

export function conceptsFor(cat: CategoryId): Concept[] {
  return CONCEPTS.filter((c) => c.category === cat);
}

/** 한 줄짜리 Java 코드를 휴리스틱으로 설명한다. */
export function explainLine(raw: string): string {
  const line = raw.trim();
  if (line === "" ) return "빈 줄입니다.";
  if (line === "}" || line === "{") return "블록(코드 묶음)의 시작/끝을 나타내는 중괄호입니다.";
  if (/^\/\//.test(line) || /^\/\*/.test(line)) return "주석입니다. 실행에는 영향을 주지 않고 설명을 다는 줄이에요.";

  const checks: [RegExp, (m: RegExpMatchArray) => string][] = [
    [/for\s*\(\s*\w+\s+(\w+)\s*:\s*(\w+)/, (m) => `향상된 for문(for-each)입니다. 배열 ${m[2]}의 원소를 앞에서부터 ${m[1]}에 하나씩 꺼내 반복해요. 인덱스가 필요 없을 때 깔끔합니다.`],
    [/for\s*\(.*?(\w+)\s*=\s*0;.*?<\s*([\w.]+).*?\)/, (m) => `인덱스 기반 for문입니다. ${m[1]}을 0부터 ${m[2]} 직전까지 1씩 늘리며 반복해요. 원소를 수정해야 할 때 이 형태를 씁니다.`],
    [/while\s*\((.*)\)/, (m) => `while 반복문입니다. 조건(${m[1].trim()})이 참인 동안 계속 반복해요.`],
    [/do\s*\{/, () => "do-while문의 시작입니다. 몸체를 먼저 한 번 실행한 뒤 조건을 검사하므로 최소 한 번은 실행됩니다."],
    [/(\w+)\s*\[\s*\]\s*(\w+)\s*=\s*new\s+\w+\s*\[\s*([\w.]+)\s*\]/, (m) => `크기 ${m[3]}짜리 배열 ${m[2]}을(를) 새로 만듭니다. 모든 칸은 자동으로 0(기본값)으로 초기화돼요.`],
    [/new\s+\w+\s*\[\s*\]\s*\{/, () => "중괄호 안의 원소들로 배열을 즉석에서 만듭니다. 크기는 원소 개수로 자동 결정돼요."],
    [/new\s+\w+\s*\[\s*([\w.]+)\s*\]\s*\[\s*\]/, (m) => `바깥 배열(행 ${m[1]}개)만 만드는 가변 배열(Jagged Array) 정의입니다. 각 행은 아직 null이라 따로 만들어야 해요.`],
    [/System\.out\.println\s*\((.*)\)/, (m) => `${m[1].trim() || "빈 줄"}을(를) 콘솔에 출력하고 줄을 바꿉니다.`],
    [/System\.out\.print\s*\((.*)\)/, (m) => `${m[1].trim()}을(를) 출력합니다(줄바꿈 없음).`],
    [/Arrays\.sort\s*\((\w+)\)/, (m) => `${m[1]} 배열을 오름차순으로 직접 정렬합니다(원본이 바뀜, 반환값 없음).`],
    [/Arrays\.toString\s*\((.*)\)/, (m) => `${m[1].trim()} 배열을 "[1, 2, 3]" 형태의 보기 좋은 문자열로 바꿉니다.`],
    [/\(int\)\s*\(\s*Math\.random\(\)\s*\*\s*(\d+)\s*\)\s*\+\s*1/, (m) => `1부터 ${m[1]}까지의 정수 난수를 만듭니다. (0~${Number(m[1]) - 1}에 +1)`],
    [/\(char\)\s*\(\s*'0'\s*\+\s*(\w+)/, (m) => `정수 ${m[1]}을(를) 자릿수 문자로 바꿉니다. '0'(ASCII 48)에 더해 (char)로 변환해요.`],
    [/(\w+(?:\[[^\]]*\])*)\s*\*=\s*(.+);/, (m) => `${m[1]}에 ${m[2].trim()}을(를) 곱해서 다시 저장합니다 (${m[1]} = ${m[1]} * ${m[2].trim()}).`],
    [/if\s*\((.*)\)/, (m) => `조건문입니다. (${m[1].trim()})이 참일 때만 아래 블록을 실행해요.`],
    [/return\s+(.*);/, (m) => `${m[1].trim()} 값을 반환하고 메서드를 끝냅니다.`],
    [/return\s*;/, () => "메서드 실행을 여기서 끝냅니다(반환값 없음)."],
    [/continue\s*;/, () => "이번 반복을 건너뛰고 다음 반복으로 넘어갑니다."],
    [/break\s*;/, () => "반복문을 즉시 빠져나갑니다."],
    [/(\w+)\s*=\s*(\w+)\s*;/, (m) => `${m[2]}의 값(배열이면 주소)을 ${m[1]}에 대입합니다. 배열이라면 같은 배열을 가리키는 얕은 복사예요.`],
    [/(?:public|private|protected).*?\b(\w+)\s*\(/, (m) => `메서드 ${m[1]}의 정의 부분입니다. 괄호 안은 받는 값(매개변수)이에요.`],
    [/int\s+(\w+)\s*=\s*(.+);/, (m) => `정수 변수 ${m[1]}을(를) ${m[2].trim()}(으)로 초기화합니다.`],
  ];

  for (const [re, fn] of checks) {
    const m = line.match(re);
    if (m) return fn(m);
  }
  return "이 줄은 위 패턴에 정확히 들어맞지 않아요. 변수 대입·연산 등을 수행하는 문장으로 보입니다.";
}
