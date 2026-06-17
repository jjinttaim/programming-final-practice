import type { CodingProblem } from "../types";

// Array 정리 노트의 코드를 기반으로 한 코딩 문제 모음.
// 각 문제는 "완성된 전체 코드(referenceSolution)"와 "빈칸이 있는 스켈레톤(starterCode)"을
// 함께 제공한다. 클래스 틀과 main은 미리 주어지고, 학생은 TODO 부분만 채우면 된다.
// (코드 작성 / 타이핑 / 빈칸 채우기 모드의 원본)
export const CODING: CodingProblem[] = [
  {
    id: "c-printarray",
    category: "methods",
    difficulty: "easy",
    title: "PrintArray — 배열의 모든 원소 출력",
    description:
      "정수 배열을 받아 한 줄에 하나씩 출력하는 메서드를 완성하세요. 인덱스가 필요 없으니 향상된 for문(for-each)을 쓰면 깔끔합니다.",
    className: "PrintArray",
    writeScope: "printArray 메서드의 본문(반복문)만 작성 — 클래스와 main은 이미 주어져 있어요.",
    starterCode: `public class PrintArray {

    // 정수 배열의 모든 원소를 한 줄에 하나씩 출력한다.
    public static void printArray(int[] arr) {
        // TODO: 향상된 for문(for-each)으로 원소를 하나씩 출력하세요.

    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        printArray(arr);
    }
}`,
    referenceSolution: `public class PrintArray {

    // 정수 배열의 모든 원소를 한 줄에 하나씩 출력한다.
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
    hint: "for (int value : arr) { System.out.println(value); } 형태예요.",
  },
  {
    id: "c-doublearray",
    category: "methods",
    difficulty: "medium",
    title: "DoubleArray — 모든 원소를 2배로",
    description:
      "배열의 모든 원소를 2배로 바꾸는 메서드를 완성하세요. 메서드에 넘긴 원본 배열이 그대로 수정되는 것이 핵심입니다(얕은 복사(Shallow Copy) 원리). 원소를 수정해야 하므로 인덱스 기반 for문을 씁니다.",
    className: "DoubleArray",
    writeScope: "doubleArray 메서드의 본문만 작성 — 클래스·main·출력은 주어져 있어요.",
    starterCode: `import java.util.Arrays;

public class DoubleArray {

    // 배열의 모든 원소를 2배로 바꾼다 (원본을 직접 수정).
    public static void doubleArray(int[] arr) {
        // TODO: 인덱스 for문으로 각 칸을 2배로 만드세요. (arr[i] *= 2)

    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        doubleArray(arr);
        System.out.println(Arrays.toString(arr)); // [2, 4, 6, 8, 10]
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class DoubleArray {

    // 배열의 모든 원소를 2배로 바꾼다 (원본을 직접 수정).
    public static void doubleArray(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            arr[i] *= 2;
        }
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        doubleArray(arr);
        System.out.println(Arrays.toString(arr)); // [2, 4, 6, 8, 10]
    }
}`,
    expectedOutput: "[2, 4, 6, 8, 10]",
    hint: "arr[i] *= 2 는 arr[i] = arr[i] * 2 와 같아요. for-each로는 원본이 안 바뀝니다.",
  },
  {
    id: "c-contains",
    category: "methods",
    difficulty: "easy",
    title: "ContainsNumber — 특정 숫자 포함 검사",
    description:
      "배열과 찾을 숫자를 받아, 하나라도 있으면 true, 끝까지 없으면 false를 반환하는 메서드를 완성하세요. 찾자마자 return하면 더 효율적입니다.",
    className: "ContainsNumber",
    writeScope: "containsNumber 메서드의 본문만 작성하세요.",
    starterCode: `public class ContainsNumber {

    // arr 안에 number가 있으면 true, 없으면 false를 반환한다.
    public static boolean containsNumber(int[] arr, int number) {
        // TODO: 하나라도 찾으면 즉시 return true, 끝까지 못 찾으면 return false.

    }

    public static void main(String[] args) {
        int[] arr = {3, 8, 1, 9, 4};
        System.out.println(containsNumber(arr, 9)); // true
        System.out.println(containsNumber(arr, 5)); // false
    }
}`,
    referenceSolution: `public class ContainsNumber {

    // arr 안에 number가 있으면 true, 없으면 false를 반환한다.
    public static boolean containsNumber(int[] arr, int number) {
        for (int value : arr) {
            if (value == number) {
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        int[] arr = {3, 8, 1, 9, 4};
        System.out.println(containsNumber(arr, 9)); // true
        System.out.println(containsNumber(arr, 5)); // false
    }
}`,
    expectedOutput: "true\nfalse",
    hint: "반복 안에서 value == number 면 return true; 반복이 끝나면 return false.",
  },
  {
    id: "c-minmax",
    category: "methods",
    difficulty: "medium",
    title: "MinMaxArray — 최댓값·최솟값 동시 반환",
    description:
      "Java 메서드는 값 하나만 반환하므로, 최댓값과 최솟값을 길이 2짜리 배열 {최댓값, 최솟값}으로 묶어 반환하세요. 초깃값은 0이 아니라 arr[0]으로 잡아야 모든 원소가 음수여도 안전합니다.",
    className: "MinMaxArray",
    writeScope: "getMinMax 메서드의 본문만 작성하세요.",
    starterCode: `import java.util.Arrays;

public class MinMaxArray {

    // 배열의 [최댓값, 최솟값]을 길이 2짜리 배열로 반환한다.
    public static int[] getMinMax(int[] arr) {
        // TODO: min, max를 arr[0]으로 초기화한 뒤 반복하며 갱신하고,
        //       return new int[]{max, min}; 으로 반환하세요.

    }

    public static void main(String[] args) {
        int[] arr = {5, 2, 9, 1, 7};
        System.out.println(Arrays.toString(getMinMax(arr))); // [9, 1]
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class MinMaxArray {

    // 배열의 [최댓값, 최솟값]을 길이 2짜리 배열로 반환한다.
    public static int[] getMinMax(int[] arr) {
        int min = arr[0];
        int max = arr[0];
        for (int value : arr) {
            if (value < min) min = value;
            if (value > max) max = value;
        }
        return new int[]{max, min};
    }

    public static void main(String[] args) {
        int[] arr = {5, 2, 9, 1, 7};
        System.out.println(Arrays.toString(getMinMax(arr))); // [9, 1]
    }
}`,
    expectedOutput: "[9, 1]",
    hint: "new int[]{max, min} 처럼 변수 없이 즉석에서 배열을 만들어 반환할 수 있어요.",
  },
  {
    id: "c-sumarrays",
    category: "methods",
    difficulty: "medium",
    title: "SumArrays — 두 배열의 원소별 합",
    description:
      "{1,2,3} + {10,20,30} = {11,22,33} 처럼 같은 자리끼리 더한 새 배열을 반환하는 메서드를 완성하세요. 두 배열 길이는 같다고 가정합니다.",
    className: "SumArrays",
    writeScope: "sumArrays 메서드의 본문만 작성하세요.",
    starterCode: `import java.util.Arrays;

public class SumArrays {

    // 두 배열의 같은 자리끼리 더한 새 배열을 반환한다 (길이는 같다고 가정).
    public static int[] sumArrays(int[] arr1, int[] arr2) {
        // TODO: 같은 길이의 새 배열 result를 만들고 result[i] = arr1[i] + arr2[i];

    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {10, 20, 30};
        System.out.println(Arrays.toString(sumArrays(a, b))); // [11, 22, 33]
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class SumArrays {

    // 두 배열의 같은 자리끼리 더한 새 배열을 반환한다 (길이는 같다고 가정).
    public static int[] sumArrays(int[] arr1, int[] arr2) {
        int[] result = new int[arr1.length];
        for (int i = 0; i < arr1.length; i++) {
            result[i] = arr1[i] + arr2[i];
        }
        return result;
    }

    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {10, 20, 30};
        System.out.println(Arrays.toString(sumArrays(a, b))); // [11, 22, 33]
    }
}`,
    expectedOutput: "[11, 22, 33]",
    hint: "결과를 담을 새 배열을 arr1.length 길이로 먼저 만든 뒤 채우세요.",
  },
  {
    id: "c-shallow-deep-1d",
    category: "copy",
    difficulty: "medium",
    title: "ShallowDeepCopy — 얕은 복사 vs 깊은 복사",
    description:
      "main 안에서 얕은 복사(Shallow Copy)와 깊은 복사(Deep Copy)의 차이를 직접 만들어 출력으로 확인하세요. 얕은 복사(b = a)는 같은 배열을 가리켜 원본도 바뀌고, 깊은 복사(new + for)는 독립적이라 원본이 안 바뀝니다.",
    className: "ShallowDeepCopy",
    writeScope: "main 메서드 안의 TODO 두 군데를 작성하세요.",
    starterCode: `public class ShallowDeepCopy {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};

        // TODO 1: 얕은 복사 b를 만들고 b[0] = 99; 한 뒤 a[0]을 출력하세요.

        // TODO 2: 깊은 복사 c를 만들고(new + for로 원소 복사) c[0] = 7; 한 뒤 a[0]을 출력하세요.

    }
}`,
    referenceSolution: `public class ShallowDeepCopy {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};

        int[] b = a;              // 얕은 복사: a와 b는 같은 배열
        b[0] = 99;
        System.out.println(a[0]); // 99 — a도 같이 바뀜

        int[] c = new int[a.length]; // 깊은 복사: 새 배열
        for (int i = 0; i < a.length; i++) {
            c[i] = a[i];
        }
        c[0] = 7;
        System.out.println(a[0]); // 99 — a는 그대로(c만 바뀜)
    }
}`,
    expectedOutput: "99\n99",
    hint: "= 는 주소만 복사해요. 독립된 배열은 new로 만들고 for문으로 원소를 옮겨야 합니다.",
  },
  {
    id: "c-lotto",
    category: "random-sort",
    difficulty: "hard",
    title: "UniqueRandomArray — 중복 없는 로또 6개",
    description:
      "1~45 중 중복 없는 6개의 수를 뽑아 numbers 배열에 채우세요. 이미 뽑은 수면 다시 뽑도록 do-while과 contains()를 사용합니다. contains는 채운 곳(length)까지만 검사하는 점에 주의하세요.",
    className: "UniqueRandomArray",
    writeScope: "main의 추첨 로직(반복문)만 작성 — contains 메서드는 이미 주어져 있어요.",
    starterCode: `import java.util.Arrays;

public class UniqueRandomArray {

    // arr의 [0, length) 범위에 value가 있으면 true.
    public static boolean contains(int[] arr, int length, int value) {
        for (int i = 0; i < length; i++) {
            if (arr[i] == value) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        int[] numbers = new int[6];
        // TODO: 1~45 중 중복 없는 6개를 뽑아 numbers에 채우세요.
        //       (바깥 for + do-while로 이미 있으면 다시 뽑기)

        Arrays.sort(numbers);
        System.out.println(Arrays.toString(numbers));
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class UniqueRandomArray {

    // arr의 [0, length) 범위에 value가 있으면 true.
    public static boolean contains(int[] arr, int length, int value) {
        for (int i = 0; i < length; i++) {
            if (arr[i] == value) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        int[] numbers = new int[6];
        for (int i = 0; i < numbers.length; i++) {
            int value;
            do {
                value = (int)(Math.random() * 45) + 1;
            } while (contains(numbers, i, value));
            numbers[i] = value;
        }
        Arrays.sort(numbers);
        System.out.println(Arrays.toString(numbers));
    }
}`,
    expectedOutput: "[3, 11, 17, 24, 38, 45]",
    outputNote: "랜덤이라 실행할 때마다 결과가 달라집니다. (위는 예시)",
    hint: "(int)(Math.random() * 45) + 1 → 1~45. do-while은 최소 한 번 뽑은 뒤 중복이면 다시 뽑아요.",
  },
  {
    id: "c-samelements",
    category: "random-sort",
    difficulty: "hard",
    title: "CompareArrays — 순서 달라도 같은 원소면 OK",
    description:
      "{1,2,3,4,5,6}과 {6,5,4,3,2,1}처럼 순서는 달라도 원소 구성이 같으면 true를 반환하는 메서드를 완성하세요. boolean[] used로 이미 짝지은 원소를 표시해 중복 매칭을 막는 것이 핵심입니다.",
    className: "CompareArrays",
    writeScope: "hasSameElements 메서드의 본문만 작성하세요.",
    starterCode: `public class CompareArrays {

    // 순서가 달라도 원소 구성이 같으면 true.
    public static boolean hasSameElements(int[] arr1, int[] arr2) {
        // TODO: 1) 길이가 다르면 false
        //       2) boolean[] used = new boolean[arr2.length];
        //       3) arr1의 각 원소마다 arr2에서 아직 안 쓴 짝을 찾고 used 표시
        //       4) 짝을 못 찾으면 false, 끝까지 찾으면 true

    }

    public static void main(String[] args) {
        System.out.println(hasSameElements(new int[]{1, 2, 3, 4, 5, 6}, new int[]{6, 5, 4, 3, 2, 1})); // true
        System.out.println(hasSameElements(new int[]{1, 1, 2}, new int[]{1, 2, 2}));                   // false
    }
}`,
    referenceSolution: `public class CompareArrays {

    // 순서가 달라도 원소 구성이 같으면 true.
    public static boolean hasSameElements(int[] arr1, int[] arr2) {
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
    }

    public static void main(String[] args) {
        System.out.println(hasSameElements(new int[]{1, 2, 3, 4, 5, 6}, new int[]{6, 5, 4, 3, 2, 1})); // true
        System.out.println(hasSameElements(new int[]{1, 1, 2}, new int[]{1, 2, 2}));                   // false
    }
}`,
    expectedOutput: "true\nfalse",
    hint: "used[]가 없으면 {1,1,2}와 {1,2,2}처럼 개수가 다른 경우를 잘못 판정해요.",
  },
  {
    id: "c-print2d",
    category: "array-2d",
    difficulty: "easy",
    title: "Print2DArray — 2차원 배열 행 단위 출력",
    description:
      "2차원 배열을 받아 각 행을 [1, 2, 3] 형태로 한 줄씩 출력하는 메서드를 완성하세요. array.length는 행 개수, array[i]는 i번째 행(1차원 배열)입니다.",
    className: "Print2DArray",
    writeScope: "printArray 메서드의 본문만 작성하세요.",
    starterCode: `import java.util.Arrays;

public class Print2DArray {

    // 2차원 배열을 행 단위로 [1, 2, 3] 형태로 출력한다.
    public static void printArray(int[][] array) {
        // TODO: 행 개수만큼 반복하며 Arrays.toString(array[i])를 출력하세요.

    }

    public static void main(String[] args) {
        int[][] a = { {1, 2, 3}, {4, 5, 6} };
        printArray(a);
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class Print2DArray {

    // 2차원 배열을 행 단위로 [1, 2, 3] 형태로 출력한다.
    public static void printArray(int[][] array) {
        for (int i = 0; i < array.length; i++) {
            System.out.println(Arrays.toString(array[i]));
        }
    }

    public static void main(String[] args) {
        int[][] a = { {1, 2, 3}, {4, 5, 6} };
        printArray(a);
    }
}`,
    expectedOutput: "[1, 2, 3]\n[4, 5, 6]",
    hint: "array[i]가 한 행(1차원 배열)이고, Arrays.toString으로 보기 좋게 출력해요.",
  },
  {
    id: "c-jagged",
    category: "jagged",
    difficulty: "medium",
    title: "JaggedArray — 행마다 다른 길이",
    description:
      "1행 길이 1, 2행 길이 2, 3행 길이 3인 가변 배열(Jagged Array)을 만들고 값 1~6을 차례로 채우세요. new int[3][] 은 바깥 배열만 만들고 각 행은 따로 new로 만들어야 합니다.",
    className: "JaggedArray",
    writeScope: "main 안의 TODO(각 행 만들기 + 값 채우기)만 작성하세요.",
    starterCode: `import java.util.Arrays;

public class JaggedArray {
    public static void main(String[] args) {
        int[][] a = new int[3][]; // 행 개수만 정함, 각 행은 아직 null

        // TODO: a[0]은 길이 1, a[1]은 길이 2, a[2]는 길이 3으로 만들고
        //       1행 [1], 2행 [2,3], 3행 [4,5,6] 이 되도록 값을 채우세요.

        for (int[] row : a) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class JaggedArray {
    public static void main(String[] args) {
        int[][] a = new int[3][]; // 행 개수만 정함, 각 행은 아직 null

        a[0] = new int[1];
        a[1] = new int[2];
        a[2] = new int[3];
        a[0][0] = 1;
        a[1][0] = 2; a[1][1] = 3;
        a[2][0] = 4; a[2][1] = 5; a[2][2] = 6;

        for (int[] row : a) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
    expectedOutput: "[1]\n[2, 3]\n[4, 5, 6]",
    hint: "행을 만들기 전에 a[0][0]에 접근하면 NullPointerException이 나요.",
  },
  {
    id: "c-deepcopy2d",
    category: "copy-2d",
    difficulty: "hard",
    title: "DeepCopy2D — 행 배열까지 새로 만들기",
    description:
      "2차원 배열을 완전히 독립적으로 복사해 반환하는 메서드를 완성하세요. 바깥 배열과 각 행 배열을 모두 새로 만들고 원소를 복사해야 원본을 바꿔도 복사본이 영향받지 않습니다.",
    className: "DeepCopy2D",
    writeScope: "deepCopy 메서드의 본문만 작성하세요.",
    starterCode: `public class DeepCopy2D {

    // 2차원 배열을 완전히 독립적으로 복사한다.
    public static int[][] deepCopy(int[][] array) {
        // TODO: 바깥 배열 new → 각 행 new → 안쪽 for로 원소 복사

    }

    public static void main(String[] args) {
        int[][] a = { {1, 2}, {3, 4} };
        int[][] b = deepCopy(a);
        b[0][0] = 99;
        System.out.println(a[0][0]); // 1 (독립이라 원본 불변)
    }
}`,
    referenceSolution: `public class DeepCopy2D {

    // 2차원 배열을 완전히 독립적으로 복사한다.
    public static int[][] deepCopy(int[][] array) {
        int[][] copied = new int[array.length][];
        for (int row = 0; row < array.length; row++) {
            copied[row] = new int[array[row].length];
            for (int col = 0; col < array[row].length; col++) {
                copied[row][col] = array[row][col];
            }
        }
        return copied;
    }

    public static void main(String[] args) {
        int[][] a = { {1, 2}, {3, 4} };
        int[][] b = deepCopy(a);
        b[0][0] = 99;
        System.out.println(a[0][0]); // 1 (독립이라 원본 불변)
    }
}`,
    expectedOutput: "1",
    hint: "바깥 배열 new, 각 행 new, 원소 복사 — 세 가지가 모두 필요해요.",
  },
  {
    id: "c-shallowcopy2d",
    category: "copy-2d",
    difficulty: "medium",
    title: "ShallowCopy2D — 바깥 배열만 복사",
    description:
      "바깥 배열만 새로 만들고 각 행은 주소만 복사하는 얕은 복사 메서드를 완성하세요. 행 배열이 원본과 공유되므로 b[0][0]을 바꾸면 원본 a[0][0]도 바뀝니다.",
    className: "ShallowCopy2D",
    writeScope: "shallowCopy 메서드의 본문만 작성하세요.",
    starterCode: `public class ShallowCopy2D {

    // 바깥 배열만 새로 만들고 각 행은 주소만 복사한다 (행 공유).
    public static int[][] shallowCopy(int[][] array) {
        // TODO: 바깥 배열 new → copied[row] = array[row]; (행 주소만 복사)

    }

    public static void main(String[] args) {
        int[][] a = { {1, 2}, {3, 4} };
        int[][] b = shallowCopy(a);
        b[0][0] = 99;
        System.out.println(a[0][0]); // 99 (행을 공유하므로 함께 바뀜)
    }
}`,
    referenceSolution: `public class ShallowCopy2D {

    // 바깥 배열만 새로 만들고 각 행은 주소만 복사한다 (행 공유).
    public static int[][] shallowCopy(int[][] array) {
        int[][] copied = new int[array.length][];
        for (int row = 0; row < array.length; row++) {
            copied[row] = array[row]; // 행 배열의 주소만 복사
        }
        return copied;
    }

    public static void main(String[] args) {
        int[][] a = { {1, 2}, {3, 4} };
        int[][] b = shallowCopy(a);
        b[0][0] = 99;
        System.out.println(a[0][0]); // 99 (행을 공유하므로 함께 바뀜)
    }
}`,
    expectedOutput: "99",
    hint: "copied[row] = array[row] 는 행 배열의 주소를 복사하는 것이라 같은 행을 가리켜요.",
  },
  {
    id: "c-deepcopyrows",
    category: "copy-2d",
    difficulty: "medium",
    title: "DeepCopyRows — 1차원 배열을 2차원에 깊은 복사",
    description:
      "1차원 배열 r1, r2, r3를 각각 새 배열로 복사해 2차원 배열의 행으로 넣는 메서드를 완성하세요. 각 행을 new로 만들어 원소를 옮기면, 원본 r1을 바꿔도 복사본은 그대로입니다.",
    className: "DeepCopyRows",
    writeScope: "deepCopyRows 메서드의 본문만 작성하세요.",
    starterCode: `public class DeepCopyRows {

    // 1차원 배열 3개를 각각 새 배열로 복사해 2차원 배열의 행으로 넣는다.
    public static int[][] deepCopyRows(int[] r1, int[] r2, int[] r3) {
        // TODO: copied = new int[3][]; 각 행을 new int[..]로 만들고 원소를 복사하세요.

    }

    public static void main(String[] args) {
        int[] r1 = {1, 2};
        int[][] copied = deepCopyRows(r1, new int[]{3, 4, 5}, new int[]{6});
        r1[0] = 99;                        // 원본 r1을 바꿔도
        System.out.println(copied[0][0]);  // 1 (깊은 복사라 영향 없음)
    }
}`,
    referenceSolution: `public class DeepCopyRows {

    // 1차원 배열 3개를 각각 새 배열로 복사해 2차원 배열의 행으로 넣는다.
    public static int[][] deepCopyRows(int[] r1, int[] r2, int[] r3) {
        int[][] copied = new int[3][];
        copied[0] = new int[r1.length];
        for (int i = 0; i < r1.length; i++) copied[0][i] = r1[i];
        copied[1] = new int[r2.length];
        for (int i = 0; i < r2.length; i++) copied[1][i] = r2[i];
        copied[2] = new int[r3.length];
        for (int i = 0; i < r3.length; i++) copied[2][i] = r3[i];
        return copied;
    }

    public static void main(String[] args) {
        int[] r1 = {1, 2};
        int[][] copied = deepCopyRows(r1, new int[]{3, 4, 5}, new int[]{6});
        r1[0] = 99;                        // 원본 r1을 바꿔도
        System.out.println(copied[0][0]);  // 1 (깊은 복사라 영향 없음)
    }
}`,
    expectedOutput: "1",
    hint: "행을 new로 새로 만들지 않고 copied[0]=r1 처럼 대입하면 얕은 복사가 돼요.",
  },
  {
    id: "c-countmines",
    category: "applications",
    difficulty: "hard",
    title: "countNearMines — 지뢰찾기 8방향 탐색",
    description:
      "(row, col) 주변 8칸의 지뢰('*') 개수를 세는 메서드를 완성하세요. dr, dc를 각각 -1~1로 돌리면 9칸이 되고, (0,0)은 자기 자신이라 건너뜁니다. 보드 밖 인덱스는 검사하지 않도록 경계 검사가 필요합니다.",
    className: "MineBoard",
    writeScope: "countNearMines 메서드의 본문만 작성 — 보드와 main은 주어져 있어요.",
    starterCode: `public class MineBoard {

    // (row, col) 주변 8칸의 지뢰('*') 개수를 센다.
    public static int countNearMines(char[][] board, int row, int col) {
        // TODO: dr, dc를 -1~1로 돌리며 (0,0)은 continue로 제외,
        //       경계 안에 있고 board[nr][nc]=='*' 이면 count++.

    }

    public static void main(String[] args) {
        char[][] board = {
            {'*', '0', '0'},
            {'0', '0', '*'},
            {'*', '0', '0'}
        };
        System.out.println(countNearMines(board, 1, 1)); // 3
    }
}`,
    referenceSolution: `public class MineBoard {

    // (row, col) 주변 8칸의 지뢰('*') 개수를 센다.
    public static int countNearMines(char[][] board, int row, int col) {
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
    }

    public static void main(String[] args) {
        char[][] board = {
            {'*', '0', '0'},
            {'0', '0', '*'},
            {'*', '0', '0'}
        };
        System.out.println(countNearMines(board, 1, 1)); // 3
    }
}`,
    expectedOutput: "3",
    hint: "(dr,dc)가 (0,0)일 때만 continue 하면 정확히 주변 8칸만 검사돼요.",
  },
  {
    id: "c-magicsquare",
    category: "applications",
    difficulty: "exam",
    title: "OddMagicSquare — 홀수 마방진(Siamese method)",
    description:
      "홀수 n차 마방진을 만들어 반환하는 메서드를 완성하세요. 맨 윗줄 가운데에서 시작해 1부터 n*n까지 우상향으로 채우고, 칸이 이미 차있으면 바로 아래로 내려갑니다. (row-1+n)%n 은 음수 인덱스를 막는 트릭입니다.",
    className: "OddMagicSquare",
    writeScope: "makeMagicSquare 안의 채우기 반복문만 작성 — 시작 위치와 main은 주어져 있어요.",
    starterCode: `import java.util.Arrays;

public class OddMagicSquare {

    // 홀수 n차 마방진을 만들어 반환한다 (Siamese method).
    public static int[][] makeMagicSquare(int n) {
        int[][] square = new int[n][n];
        int row = 0, col = n / 2; // 시작: 맨 윗줄 가운데
        // TODO: number를 1부터 n*n까지 놓으세요.
        //       다음 칸은 우상향((row-1+n)%n, (col+1)%n),
        //       이미 차있으면 row=(row+1)%n (바로 아래).

        return square;
    }

    public static void main(String[] args) {
        int[][] s = makeMagicSquare(3);
        for (int[] r : s) {
            System.out.println(Arrays.toString(r));
        }
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class OddMagicSquare {

    // 홀수 n차 마방진을 만들어 반환한다 (Siamese method).
    public static int[][] makeMagicSquare(int n) {
        int[][] square = new int[n][n];
        int row = 0, col = n / 2; // 시작: 맨 윗줄 가운데
        for (int number = 1; number <= n * n; number++) {
            square[row][col] = number;
            int nextRow = (row - 1 + n) % n;
            int nextCol = (col + 1) % n;
            if (square[nextRow][nextCol] != 0) {
                row = (row + 1) % n; // 이미 차있으면 바로 아래로
            } else {
                row = nextRow;       // 비었으면 우상향 이동
                col = nextCol;
            }
        }
        return square;
    }

    public static void main(String[] args) {
        int[][] s = makeMagicSquare(3);
        for (int[] r : s) {
            System.out.println(Arrays.toString(r));
        }
    }
}`,
    expectedOutput: "[8, 1, 6]\n[3, 5, 7]\n[4, 9, 2]",
    hint: "0은 '아직 안 채움' 신호예요. square[nextRow][nextCol] != 0 이면 이미 숫자가 있다는 뜻.",
  },
  {
    id: "c-rotate90",
    category: "applications",
    difficulty: "hard",
    title: "Rotate90 — 행렬 시계방향 90도 회전",
    description:
      "정사각 행렬을 시계방향으로 90도 회전시키는 메서드를 완성하세요. 전치(transpose) 후 각 행을 좌우 반전하면 됩니다. 전치는 안쪽 for를 col=row+1부터 시작해야 두 번 swap돼 제자리로 돌아오는 것을 막습니다.",
    className: "Rotate90",
    writeScope: "rotate 메서드의 본문(전치 + 좌우 반전)만 작성하세요.",
    starterCode: `import java.util.Arrays;

public class Rotate90 {

    // 정사각 행렬을 시계방향 90도 회전한다 (원본을 직접 수정).
    public static void rotate(int[][] matrix) {
        int n = matrix.length;
        // TODO 1: 주대각선 기준 전치 (안쪽 for는 col = row + 1 부터)
        // TODO 2: 각 행을 좌우 반전 (col < n / 2)

    }

    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        rotate(m);
        for (int[] r : m) {
            System.out.println(Arrays.toString(r));
        }
    }
}`,
    referenceSolution: `import java.util.Arrays;

public class Rotate90 {

    // 정사각 행렬을 시계방향 90도 회전한다 (원본을 직접 수정).
    public static void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int row = 0; row < n; row++) {
            for (int col = row + 1; col < n; col++) {
                int temp = matrix[row][col];
                matrix[row][col] = matrix[col][row];
                matrix[col][row] = temp;
            }
        }
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n / 2; col++) {
                int temp = matrix[row][col];
                matrix[row][col] = matrix[row][n - 1 - col];
                matrix[row][n - 1 - col] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        rotate(m);
        for (int[] r : m) {
            System.out.println(Arrays.toString(r));
        }
    }
}`,
    expectedOutput: "[7, 4, 1]\n[8, 5, 2]\n[9, 6, 3]",
    hint: "임의의 칸 (r,c)은 전치로 (c,r), 좌우 반전으로 (c, n-1-r)로 이동해요.",
  },
  {
    id: "c-findpivot",
    category: "applications",
    difficulty: "exam",
    title: "findPivotRow — 부분 피벗팅(Partial Pivoting)",
    description:
      "가우스-조던 소거법에서 수치적 안정성을 위해, pivot 열에서 절댓값이 가장 큰 값을 가진 행의 인덱스를 반환하는 메서드를 완성하세요. 작은 수로 나누면 부동소수점 오차가 커지므로 큰 수를 고릅니다.",
    className: "GaussJordan",
    writeScope: "findPivotRow 메서드의 본문만 작성하세요.",
    starterCode: `public class GaussJordan {

    // pivot 열에서 절댓값이 가장 큰 행의 인덱스를 반환한다 (부분 피벗팅).
    public static int findPivotRow(double[][] array, int pivot) {
        // TODO: pivotRow를 pivot으로 두고, pivot+1행부터 끝까지 보며
        //       |array[row][pivot]| 가 더 크면 pivotRow를 갱신하세요.

    }

    public static void main(String[] args) {
        double[][] a = {
            {1, 2, 3},
            {9, 1, 1},
            {4, 5, 6}
        };
        System.out.println(findPivotRow(a, 0)); // 1 (0열에서 |9|가 최대 → 1행)
    }
}`,
    referenceSolution: `public class GaussJordan {

    // pivot 열에서 절댓값이 가장 큰 행의 인덱스를 반환한다 (부분 피벗팅).
    public static int findPivotRow(double[][] array, int pivot) {
        int pivotRow = pivot;
        for (int row = pivot + 1; row < array.length; row++) {
            if (Math.abs(array[row][pivot]) > Math.abs(array[pivotRow][pivot])) {
                pivotRow = row;
            }
        }
        return pivotRow;
    }

    public static void main(String[] args) {
        double[][] a = {
            {1, 2, 3},
            {9, 1, 1},
            {4, 5, 6}
        };
        System.out.println(findPivotRow(a, 0)); // 1 (0열에서 |9|가 최대 → 1행)
    }
}`,
    expectedOutput: "1",
    hint: "Math.abs로 절댓값을 비교하고, 더 큰 값을 만나면 pivotRow를 그 행으로 바꿔요.",
  },
];
