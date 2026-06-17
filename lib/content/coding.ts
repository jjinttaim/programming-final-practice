import type { CodingProblem } from "../types";

// Array 정리 노트의 코드를 그대로 옮긴 코딩 문제 모음
// (코드 작성 / 타이핑 / 빈칸 채우기 모드의 원본이 된다)
export const CODING: CodingProblem[] = [
  {
    id: "c-printarray",
    category: "methods",
    difficulty: "easy",
    title: "PrintArray — 배열의 모든 원소 출력",
    description:
      "정수 배열을 인자로 받아 한 줄에 하나씩 출력하는 메서드를 작성하라. 향상된 for문(for-each)을 사용한다.",
    referenceSolution: `public class PrintArray {
    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.println(value);
        }
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        printArray(arr);
    }
}`,
    expectedOutput: "1\n2\n3\n4\n5",
    hint: "인덱스가 필요 없으면 for-each(for (int value : arr))가 깔끔하다.",
    lineNotes: [
      { line: 2, note: "public(어디서나 호출), static(객체 없이), void(반환 없음). int[] arr 정수 배열을 받는다." },
      { line: 3, note: "향상된 for문 — arr의 원소를 앞에서부터 value에 하나씩 꺼낸다." },
    ],
  },
  {
    id: "c-doublearray",
    category: "methods",
    difficulty: "medium",
    title: "DoubleArray — 모든 원소를 2배로",
    description:
      "배열을 받아 모든 원소를 2배로 바꾸는 메서드. 메서드에 넘긴 원본 배열이 그대로 수정됨(얕은 복사(Shallow Copy) 원리)을 확인하라.",
    referenceSolution: `public static void doubleArray(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        arr[i] *= 2;
    }
}

// 사용
int[] arr = {1, 2, 3, 4, 5};
doubleArray(arr);
System.out.println(Arrays.toString(arr)); // [2, 4, 6, 8, 10]`,
    expectedOutput: "[2, 4, 6, 8, 10]",
    hint: "원소를 수정하므로 for-each가 아니라 인덱스 기반 for문을 쓴다.",
    lineNotes: [
      { line: 3, note: "arr[i] *= 2 는 arr[i] = arr[i] * 2 와 같다. 현재 칸을 2배로 덮어쓴다." },
    ],
  },
  {
    id: "c-contains",
    category: "methods",
    difficulty: "easy",
    title: "ContainsNumber — 특정 숫자 포함 검사",
    description:
      "배열과 찾을 숫자를 받아, 하나라도 있으면 즉시 true, 끝까지 없으면 false를 반환한다.",
    referenceSolution: `public static boolean containsNumber(int[] arr, int number) {
    for (int value : arr) {
        if (value == number) {
            return true;
        }
    }
    return false;
}`,
    hint: "찾자마자 return true 하면 불필요한 비교를 줄일 수 있다.",
  },
  {
    id: "c-minmax",
    category: "methods",
    difficulty: "medium",
    title: "MinMaxArray — 최댓값·최솟값 동시 반환",
    description:
      "Java 메서드는 값 하나만 반환하므로, 최댓값과 최솟값을 길이 2짜리 배열 {max, min}으로 묶어 반환한다.",
    referenceSolution: `public static int[] getMinMax(int[] arr) {
    int min = arr[0];
    int max = arr[0];
    for (int value : arr) {
        if (value < min) min = value;
        if (value > max) max = value;
    }
    return new int[]{max, min};
}`,
    hint: "초깃값은 0이 아니라 arr[0]으로. 모든 원소가 음수일 때 0으로 시작하면 max가 갱신되지 못한다.",
    lineNotes: [
      { line: 2, note: "초깃값을 arr[0]으로 잡아야 음수만 있는 배열도 안전하다." },
      { line: 7, note: "new int[]{max, min} — 변수 없이 즉석에서 배열을 만들어 반환." },
    ],
  },
  {
    id: "c-sumarrays",
    category: "methods",
    difficulty: "medium",
    title: "SumArrays — 두 배열의 원소별 합",
    description:
      "{1,2,3} + {10,20,30} = {11,22,33} 처럼 같은 자리끼리 더한 새 배열을 반환한다. 두 배열 길이는 같다고 가정.",
    referenceSolution: `public static int[] sumArrays(int[] arr1, int[] arr2) {
    int[] result = new int[arr1.length];
    for (int i = 0; i < arr1.length; i++) {
        result[i] = arr1[i] + arr2[i];
    }
    return result;
}`,
    hint: "결과를 담을 새 배열을 같은 길이로 먼저 만든다.",
  },
  {
    id: "c-shallow-deep-1d",
    category: "copy",
    difficulty: "medium",
    title: "Shallow vs Deep Copy — 1차원 배열",
    description:
      "얕은 복사(b = a)와 깊은 복사(원소를 하나씩 옮김)의 차이를 코드로 보여라. 출력으로 차이를 확인한다.",
    referenceSolution: `int[] a = {1, 2, 3};
int[] b = a;            // 얕은 복사: a와 b는 같은 배열
b[0] = 99;
System.out.println(a[0]); // 99 — a도 같이 바뀜

int[] c = new int[a.length]; // 깊은 복사: 새 배열
for (int i = 0; i < a.length; i++) {
    c[i] = a[i];
}
c[0] = 7;
System.out.println(a[0]); // 99 — a는 그대로`,
    expectedOutput: "99\n99",
    hint: "= 는 주소 복사다. 독립된 배열을 원하면 new + for문으로 원소를 옮긴다.",
  },
  {
    id: "c-lotto",
    category: "random-sort",
    difficulty: "hard",
    title: "UniqueRandomArray — 중복 없는 로또 6개",
    description:
      "1~45 중 중복 없는 6개의 수를 뽑는다. 이미 뽑은 수면 다시 뽑도록 do-while과 contains()를 사용한다.",
    referenceSolution: `int[] numbers = new int[6];
for (int i = 0; i < numbers.length; i++) {
    int value;
    do {
        value = (int)(Math.random() * 45) + 1;
    } while (contains(numbers, i, value));
    numbers[i] = value;
}

public static boolean contains(int[] arr, int length, int value) {
    for (int i = 0; i < length; i++) {
        if (arr[i] == value) return true;
    }
    return false;
}`,
    hint: "contains는 arr.length가 아니라 지금까지 채운 length까지만 검사해야 한다(뒤쪽 0 오판 방지).",
    lineNotes: [
      { line: 5, note: "(int)(Math.random() * 45) + 1 → 1~45 중 하나." },
      { line: 6, note: "do-while: 적어도 한 번 뽑고, 이미 있으면 다시 뽑는다." },
    ],
  },
  {
    id: "c-samelements",
    category: "random-sort",
    difficulty: "hard",
    title: "CompareArrays — 순서 달라도 같은 원소면 OK",
    description:
      "{1,2,3,4,5,6}과 {6,5,4,3,2,1}은 '같다'고 판정한다. used[]로 중복 매칭을 막는다.",
    referenceSolution: `public static boolean hasSameElements(int[] arr1, int[] arr2) {
    if (arr1.length != arr2.length) return false;
    boolean[] used = new boolean[arr2.length];
    for (int i = 0; i < arr1.length; i++) {
        boolean found = false;
        for (int j = 0; j < arr2.length; j++) {
            if (!used[j] && arr1[i] == arr2[j]) {
                used[j] = true;
                found = true;
                break;
            }
        }
        if (!found) return false;
    }
    return true;
}`,
    hint: "used[]가 없으면 {1,1,2}와 {1,2,3}이 잘못 '같다'고 나온다.",
  },
  {
    id: "c-print2d",
    category: "array-2d",
    difficulty: "easy",
    title: "Print2DArray — 2차원 배열 행 단위 출력",
    description:
      "2차원 배열을 받아 각 행을 [1, 2, 3] 형태로 한 줄씩 출력한다. array.length는 행 개수다.",
    referenceSolution: `public static void printArray(int[][] array) {
    for (int i = 0; i < array.length; i++) {
        System.out.println(Arrays.toString(array[i]));
    }
}

// 사용
int[][] a = { {1,2,3}, {4,5,6} };
printArray(a);`,
    expectedOutput: "[1, 2, 3]\n[4, 5, 6]",
    hint: "array[i]는 i번째 행(1차원 배열). Arrays.toString으로 한 행을 보기 좋게.",
  },
  {
    id: "c-jagged",
    category: "jagged",
    difficulty: "medium",
    title: "JaggedArray — 행마다 다른 길이",
    description:
      "1행 길이 1, 2행 길이 2, 3행 길이 3인 가변 배열(Jagged Array)을 단계별로 만든다.",
    referenceSolution: `int[][] a = new int[3][];   // 행 개수만 정함
a[0] = new int[1];          // 1행: 길이 1
a[1] = new int[2];          // 2행: 길이 2
a[2] = new int[3];          // 3행: 길이 3
a[0][0] = 1;
a[1][0] = 2; a[1][1] = 3;
a[2][0] = 4; a[2][1] = 5; a[2][2] = 6;`,
    hint: "new int[3][] 은 바깥 배열만 만든다. 각 행은 따로 new int[..]로 만들어야 한다.",
  },
  {
    id: "c-deepcopy2d",
    category: "copy-2d",
    difficulty: "hard",
    title: "DeepCopy2D — 행 배열까지 새로 만들기",
    description:
      "2차원 배열을 완전히 독립적으로 복사한다. 바깥 배열과 각 행 배열을 모두 새로 만들어야 한다.",
    referenceSolution: `public static int[][] deepCopy(int[][] array) {
    int[][] copied = new int[array.length][];
    for (int row = 0; row < array.length; row++) {
        copied[row] = new int[array[row].length];
        for (int col = 0; col < array[row].length; col++) {
            copied[row][col] = array[row][col];
        }
    }
    return copied;
}`,
    hint: "바깥 배열 new + 각 행 new + 안쪽 for로 원소 복사. 세 가지가 다 필요하다.",
  },
  {
    id: "c-shallowcopy2d",
    category: "copy-2d",
    difficulty: "medium",
    title: "ShallowCopy2D — 바깥 배열만 복사",
    description:
      "바깥 배열만 새로 만들고 각 행은 주소만 복사한다. 행 배열은 원본과 공유된다.",
    referenceSolution: `public static int[][] shallowCopy(int[][] array) {
    int[][] copied = new int[array.length][];
    for (int row = 0; row < array.length; row++) {
        copied[row] = array[row]; // 행 배열의 주소만 복사
    }
    return copied;
}`,
    hint: "copied[row] = array[row] 는 행 주소 복사. array[0][0]을 바꾸면 copied[0][0]도 바뀐다.",
  },
  {
    id: "c-deepcopyrows",
    category: "copy-2d",
    difficulty: "medium",
    title: "DeepCopyRows — 1차원 3개를 2차원에 깊은 복사",
    description:
      "1차원 배열 r1, r2, r3를 각각 새 배열로 복사해 2차원 배열의 행으로 넣는다.",
    referenceSolution: `public static int[][] deepCopyRows(int[] r1, int[] r2, int[] r3) {
    int[][] copied = new int[3][];
    copied[0] = new int[r1.length];
    for (int i = 0; i < r1.length; i++) copied[0][i] = r1[i];
    copied[1] = new int[r2.length];
    for (int i = 0; i < r2.length; i++) copied[1][i] = r2[i];
    copied[2] = new int[r3.length];
    for (int i = 0; i < r3.length; i++) copied[2][i] = r3[i];
    return copied;
}`,
    hint: "각 행을 new로 만든 뒤 원소를 옮겨야 r1을 바꿔도 copied[0]은 그대로다.",
  },
  {
    id: "c-countmines",
    category: "applications",
    difficulty: "hard",
    title: "countNearMines — 지뢰찾기 8방향 탐색",
    description:
      "(row, col) 주변 8칸의 지뢰('*') 개수를 센다. 자기 자신은 제외하고, 보드 밖 인덱스는 건너뛴다.",
    referenceSolution: `public static int countNearMines(char[][] board, int row, int col) {
    int count = 0;
    for (int dr = -1; dr <= 1; dr++) {
        for (int dc = -1; dc <= 1; dc++) {
            if (dr == 0 && dc == 0) continue; // 자기 자신 제외
            int nr = row + dr, nc = col + dc;
            if (nr >= 0 && nr < board.length
                    && nc >= 0 && nc < board.length
                    && board[nr][nc] == '*') count++;
        }
    }
    return count;
}`,
    hint: "dr, dc 가 각각 -1,0,1 이면 9칸. (0,0)만 continue로 빼면 주변 8칸.",
    lineNotes: [
      { line: 5, note: "(0,0)은 자기 자신이라 제외 → 주변 8칸만 검사." },
      { line: 7, note: "보드 경계 확인으로 모서리/구석 칸을 안전하게 처리." },
    ],
  },
  {
    id: "c-magicsquare",
    category: "applications",
    difficulty: "exam",
    title: "OddMagicSquare — 홀수 마방진(Siamese method)",
    description:
      "N이 홀수일 때, 가로·세로·대각선 합이 모두 같은 마방진을 만든다. 맨 윗줄 가운데에서 시작해 우상향으로 채운다.",
    referenceSolution: `int row = 0, col = n / 2;
for (int number = 1; number <= n * n; number++) {
    square[row][col] = number;
    int nextRow = (row - 1 + n) % n;
    int nextCol = (col + 1) % n;
    if (square[nextRow][nextCol] != 0) {
        row = (row + 1) % n;
    } else {
        row = nextRow;
        col = nextCol;
    }
}`,
    hint: "(row - 1 + n) % n 은 음수 인덱스 방지 트릭. 이미 차있으면(!= 0) 바로 아래로 내려간다.",
  },
  {
    id: "c-rotate90",
    category: "applications",
    difficulty: "hard",
    title: "Rotate90 — 행렬 시계방향 90도 회전",
    description:
      "전치(transpose) 후 각 행을 좌우 반전하면 시계방향 90도 회전이 된다. 두 단계로 구현하라.",
    referenceSolution: `// 1단계: 주대각선 기준 전치
for (int row = 0; row < n; row++) {
    for (int col = row + 1; col < n; col++) {
        int temp = matrix[row][col];
        matrix[row][col] = matrix[col][row];
        matrix[col][row] = temp;
    }
}
// 2단계: 각 행을 좌우 반전
for (int row = 0; row < n; row++) {
    for (int col = 0; col < n / 2; col++) {
        int temp = matrix[row][col];
        matrix[row][col] = matrix[row][n - 1 - col];
        matrix[row][n - 1 - col] = temp;
    }
}`,
    hint: "전치에서 col = row+1 부터 시작해야 두 번 바꿔 원위치되는 걸 막는다.",
  },
  {
    id: "c-findpivot",
    category: "applications",
    difficulty: "exam",
    title: "findPivotRow — 부분 피벗팅(Partial Pivoting)",
    description:
      "가우스-조던 소거법에서 수치적 안정성을 위해, 현재 열에서 절댓값이 가장 큰 행을 피벗 행으로 고른다.",
    referenceSolution: `public static int findPivotRow(double[][] array, int pivot) {
    int pivotRow = pivot;
    for (int row = pivot + 1; row < array.length; row++) {
        if (Math.abs(array[row][pivot]) > Math.abs(array[pivotRow][pivot])) {
            pivotRow = row;
        }
    }
    return pivotRow;
}`,
    hint: "작은 수로 나누면 오차가 커진다. 절댓값이 큰 행을 골라야 부동소수점 오차가 줄어든다.",
  },
];
