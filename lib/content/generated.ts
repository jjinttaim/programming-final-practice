import type {
  DebuggingQuestion,
  MultipleChoiceQuestion,
  OutputQuestion,
  TrueFalseQuestion,
} from "../types";

// ⚙️ 자동 생성 파일 — scripts/assemble.mjs 가 _gen/*.json 을 합쳐 만든다.
// 직접 수정하지 말 것.

export const GEN_TF: TrueFalseQuestion[] = [
  {
    "id": "tf-g-1",
    "category": "concept",
    "difficulty": "easy",
    "statement": "배열(Array)은 같은 자료형(데이터 타입)의 값들을 묶어서 저장하는 자료구조이다.",
    "answer": true,
    "explanation": "배열(Array)은 동일한 자료형의 값들을 하나로 묶어 관리하는 자료구조이다. 예를 들어 int[] 배열에는 정수 값만, double[] 배열에는 실수 값만 저장할 수 있다.",
    "relatedConcept": "배열(Array)의 정의"
  },
  {
    "id": "tf-g-2",
    "category": "concept",
    "difficulty": "easy",
    "statement": "배열(Array)은 기본형(Primitive Type)이며, 배열 변수 안에는 데이터 값이 직접 들어있다.",
    "answer": false,
    "explanation": "배열(Array)은 참조형(Reference Type)이다. 따라서 배열 변수 안에는 데이터 값이 아니라 실제 배열이 저장된 메모리의 '주소'가 들어있다.",
    "relatedConcept": "참조형(Reference Type)과 기본형(Primitive Type)"
  },
  {
    "id": "tf-g-3",
    "category": "concept",
    "difficulty": "medium",
    "statement": "배열(Array) 변수에는 실제 데이터가 아니라 배열이 저장된 메모리의 주소가 들어있다.",
    "answer": true,
    "explanation": "배열은 참조형(Reference Type)이므로 변수에는 주소(참조 값)가 저장된다. 그래서 배열 변수끼리 대입하면 데이터 전체가 아니라 주소만 복사된다.",
    "relatedConcept": "참조형(Reference Type)의 주소 저장"
  },
  {
    "id": "tf-g-4",
    "category": "concept",
    "difficulty": "easy",
    "statement": "int 배열을 new int[5]로 정의하면 모든 칸이 자동으로 0으로 초기화된다.",
    "answer": true,
    "explanation": "new로 배열을 정의하면 각 자료형의 기본값으로 자동 초기화된다. int는 0으로 초기화되므로 new int[5]의 다섯 칸은 모두 0이 된다.",
    "relatedConcept": "자동 초기화"
  },
  {
    "id": "tf-g-5",
    "category": "concept",
    "difficulty": "medium",
    "statement": "boolean 배열을 new로 정의하면 모든 원소가 자동으로 true로 초기화된다.",
    "answer": false,
    "explanation": "boolean의 기본값은 false이다. 따라서 new boolean[n]으로 정의된 배열의 모든 원소는 true가 아니라 false로 자동 초기화된다.",
    "relatedConcept": "자동 초기화(boolean→false)"
  },
  {
    "id": "tf-g-6",
    "category": "concept",
    "difficulty": "medium",
    "statement": "double 배열을 new로 정의하면 모든 원소가 0.0으로, 객체 배열은 모든 원소가 null로 자동 초기화된다.",
    "answer": true,
    "explanation": "자동 초기화 시 자료형별 기본값이 적용된다. double은 0.0, 객체(참조형)는 null로 초기화된다.",
    "relatedConcept": "자동 초기화(double→0.0, 객체→null)"
  },
  {
    "id": "tf-g-7",
    "category": "concept",
    "difficulty": "medium",
    "statement": "배열의 길이(length)는 메서드이므로 a.length() 형태로 괄호를 붙여 호출해야 한다.",
    "answer": false,
    "explanation": "length는 메서드가 아니라 배열에 자동 생성되는 상수 필드이다. 따라서 괄호 없이 a.length로 사용하며, a.length()처럼 괄호를 붙이면 컴파일 에러가 난다.",
    "relatedConcept": "길이(length)는 필드"
  },
  {
    "id": "tf-g-8",
    "category": "concept",
    "difficulty": "hard",
    "statement": "배열을 정의하면 길이(length)라는 상수 필드가 자동으로 생성되어 a.length처럼 괄호 없이 접근한다.",
    "answer": true,
    "explanation": "배열을 new로 정의하면 그 크기를 나타내는 length 상수 필드가 자동으로 만들어진다. 이는 메서드가 아닌 필드이므로 괄호 없이 a.length로 접근한다.",
    "relatedConcept": "길이(length) 자동 생성"
  },
  {
    "id": "tf-g-9",
    "category": "concept",
    "difficulty": "medium",
    "statement": "배열의 원소들은 메모리에 연속으로 저장되어 인덱스를 이용한 접근이 빠르다.",
    "answer": true,
    "explanation": "배열의 원소는 메모리에 연속적으로 배치된다. 덕분에 인덱스만 알면 해당 위치를 바로 계산해 접근할 수 있어 인덱스 접근 속도가 빠르다.",
    "relatedConcept": "연속 저장과 인덱스 접근"
  },
  {
    "id": "tf-g-10",
    "category": "concept",
    "difficulty": "medium",
    "statement": "int[] b = a; 처럼 배열을 대입하면 원소가 하나씩 새 배열로 복사되어 a와 b는 서로 독립적인 배열이 된다.",
    "answer": false,
    "explanation": "int[] b = a;는 주소만 복사하는 얕은 복사(Shallow Copy)이다. b와 a는 같은 배열을 가리키므로 b[0]을 바꾸면 a[0]도 함께 바뀌어 독립적이지 않다.",
    "relatedConcept": "얕은 복사(Shallow Copy)"
  },
  {
    "id": "tf-g-11",
    "category": "concept",
    "difficulty": "hard",
    "statement": "얕은 복사(Shallow Copy)로 만든 배열 b의 b[0]을 변경하면 원본 배열 a의 a[0] 값도 함께 변경된다.",
    "answer": true,
    "explanation": "int[] b = a;는 주소만 복사하므로 a와 b는 동일한 배열을 참조한다. 따라서 b[0]을 변경하면 같은 배열을 가리키는 a[0]도 동일하게 변경된다.",
    "relatedConcept": "얕은 복사(Shallow Copy)의 공유"
  },
  {
    "id": "tf-g-12",
    "category": "concept",
    "difficulty": "hard",
    "statement": "메서드에 배열을 넘기면 주소가 전달되는 얕은 복사(Shallow Copy)이므로, 메서드 안에서 배열 원소를 바꾸면 원본 배열도 바뀐다.",
    "answer": true,
    "explanation": "배열을 메서드에 전달하면 주소가 복사되어 전달된다. 메서드는 원본과 같은 배열을 가리키므로, 메서드 내부에서 원소를 변경하면 원본 배열도 함께 변경된다.",
    "relatedConcept": "배열 인자 전달과 얕은 복사(Shallow Copy)"
  },
  {
    "id": "tf-g-13",
    "category": "concept",
    "difficulty": "hard",
    "statement": "깊은 복사(Deep Copy)는 new로 새 배열을 만들고 for문으로 원소를 하나씩 복사하여 원본과 완전히 독립된 배열을 만든다.",
    "answer": true,
    "explanation": "깊은 복사(Deep Copy)는 새 배열을 new로 만든 뒤 반복문으로 원소 값을 하나씩 옮긴다. 그 결과 두 배열은 서로 다른 주소를 가지므로 한쪽을 바꿔도 다른 쪽에 영향이 없다.",
    "relatedConcept": "깊은 복사(Deep Copy)"
  },
  {
    "id": "tf-g-14",
    "category": "decl-def",
    "difficulty": "easy",
    "statement": "int[] a; 라고만 작성하면 배열이 아직 정의되지 않아 a의 값은 null이다.",
    "answer": true,
    "explanation": "int[] a;는 선언만 한 상태로 실제 배열은 만들어지지 않았다. 따라서 a에는 가리킬 배열이 없어 null 값을 가진다.",
    "relatedConcept": "선언과 null"
  },
  {
    "id": "tf-g-15",
    "category": "decl-def",
    "difficulty": "medium",
    "statement": "Java에서는 int[] a; 형식만 허용되며 int a[]; 와 같은 C 스타일 선언은 컴파일 에러가 난다.",
    "answer": false,
    "explanation": "Java는 int[] a;와 int a[]; 두 가지 선언 스타일을 모두 허용한다. 다만 권장되는 표기는 int[] a; 형식이다.",
    "relatedConcept": "선언 스타일(int[] a / int a[])"
  },
  {
    "id": "tf-g-16",
    "category": "decl-def",
    "difficulty": "hard",
    "statement": "int[] a = {1,2,3}; 처럼 선언과 동시에 사용하는 단축형은 가능하지만, a = {4,5,6}; 처럼 나중에 따로 대입하면 컴파일 에러가 난다.",
    "answer": true,
    "explanation": "중괄호 단축형 {1,2,3}은 선언과 동시에 초기화할 때만 사용할 수 있다. 이미 선언된 변수에 a = {4,5,6};처럼 대입하면 컴파일 에러이며, 이 경우 a = new int[]{4,5,6};만 허용된다.",
    "relatedConcept": "단축형 초기화의 제약"
  },
  {
    "id": "tf-g-17",
    "category": "decl-def",
    "difficulty": "medium",
    "statement": "이미 선언된 배열 변수 a에 새 값을 넣을 때 a = new int[]{1,2,3}; 형태는 정상적으로 사용할 수 있다.",
    "answer": true,
    "explanation": "new int[]{...} 형태는 선언 이후에도 배열을 생성해 대입할 수 있는 정식 문법이다. 단축형 {1,2,3}과 달리 나중 대입에서도 컴파일 에러 없이 동작한다.",
    "relatedConcept": "new int[]{...} 대입"
  },
  {
    "id": "tf-g-18",
    "category": "decl-def",
    "difficulty": "exam",
    "statement": "a = new int[5];로 정의한 배열과 a = new int[]{1,2,3};로 정의한 배열은 모두 정상적인 정의 방법이며, 전자는 모든 칸이 0이고 후자는 1,2,3으로 초기화된다.",
    "answer": true,
    "explanation": "new int[5]는 크기만 지정해 모든 칸을 기본값 0으로 정의하고, new int[]{1,2,3}은 주어진 값으로 길이 3의 배열을 정의한다. 두 방식 모두 올바른 배열 정의 방법이다.",
    "relatedConcept": "배열 정의 방법(new int[n] / new int[]{...})"
  },
  {
    "id": "tf-g-19",
    "category": "copy",
    "difficulty": "easy",
    "statement": "int[] b = a; 처럼 배열을 = 연산자로 대입하면 a의 모든 원소가 새로운 배열로 복사되어 a와 b는 완전히 독립적인 배열이 된다.",
    "answer": false,
    "explanation": "= 연산자는 배열의 주소(참조, Reference)만 복사하는 얕은 복사(Shallow Copy)입니다. 따라서 a와 b는 같은 배열을 가리키며, 원소가 복사되어 독립적인 배열이 되는 것이 아닙니다. b[0]을 바꾸면 a[0]도 함께 바뀝니다.",
    "relatedConcept": "= 연산자는 항상 주소(참조)만 복사한다."
  },
  {
    "id": "tf-g-20",
    "category": "copy",
    "difficulty": "easy",
    "statement": "int[] b = a; 로 대입한 뒤 b[0] = 99; 를 실행하면 a[0]의 값도 99로 바뀐다.",
    "answer": true,
    "explanation": "int[] b = a; 는 얕은 복사(Shallow Copy)로 주소만 복사되어 a와 b가 같은 배열을 가리킵니다. 따라서 b[0]을 바꾸면 같은 배열의 a[0]도 함께 99가 됩니다.",
    "relatedConcept": "얕은 복사(Shallow Copy)에서는 두 변수가 같은 배열을 공유한다."
  },
  {
    "id": "tf-g-21",
    "category": "copy",
    "difficulty": "medium",
    "statement": "int[] c = new int[a.length]; 로 새 배열을 만든 뒤 for 반복문으로 c[i] = a[i]; 하여 원소를 모두 복사하면, 이후 c[0]을 바꿔도 a[0]은 그대로 유지된다.",
    "answer": true,
    "explanation": "new 로 새 배열을 만들고 원소를 하나씩 복사하는 것은 깊은 복사(Deep Copy)입니다. c와 a는 서로 다른 배열이므로 c[0]을 바꿔도 a[0]은 영향을 받지 않습니다.",
    "relatedConcept": "깊은 복사(Deep Copy)는 새 배열을 만들고 원소를 복사하여 독립적인 배열을 만든다."
  },
  {
    "id": "tf-g-22",
    "category": "copy",
    "difficulty": "easy",
    "statement": "깊은 복사(Deep Copy)를 하려면 new 로 새 배열을 만든 뒤 원소들을 하나씩 복사해 넣어야 한다.",
    "answer": true,
    "explanation": "깊은 복사(Deep Copy)는 new 로 새 배열을 만들고 for 등을 이용해 원소를 하나씩 복사하는 방식입니다. 그래야 원본과 독립적인 별도의 배열이 됩니다.",
    "relatedConcept": "깊은 복사(Deep Copy)는 새 배열 생성 + 원소 복사가 필요하다."
  },
  {
    "id": "tf-g-23",
    "category": "copy",
    "difficulty": "medium",
    "statement": "메서드에 배열을 인자로 전달하면 Java는 항상 깊은 복사(Deep Copy)를 하므로, 메서드 안에서 배열 원소를 바꿔도 원본 배열은 절대 바뀌지 않는다.",
    "answer": false,
    "explanation": "메서드에 배열을 전달하는 것은 주소(참조)를 전달하는 얕은 복사(Shallow Copy)입니다. 따라서 doubleArray(arr)처럼 메서드 안에서 원소를 바꾸면 원본 배열도 함께 바뀝니다. 만약 항상 깊은 복사였다면 메서드가 원본을 바꿀 수 없었을 것입니다.",
    "relatedConcept": "배열을 메서드 인자로 전달하는 것은 주소를 전달하는 얕은 복사이다."
  },
  {
    "id": "tf-g-24",
    "category": "copy",
    "difficulty": "medium",
    "statement": "doubleArray(arr) 메서드가 내부에서 arr의 각 원소를 2배로 바꾸면, 메서드 호출이 끝난 뒤 원본 arr의 원소도 2배로 바뀌어 있다.",
    "answer": true,
    "explanation": "배열을 메서드에 전달하면 주소가 전달되는 얕은 복사(Shallow Copy)이므로, 메서드 안에서 원소를 바꾸면 같은 배열인 원본 arr도 바뀝니다.",
    "relatedConcept": "메서드 인자로 전달된 배열은 원본과 같은 배열을 가리킨다."
  },
  {
    "id": "tf-g-25",
    "category": "copy",
    "difficulty": "hard",
    "statement": "Java가 배열을 메서드에 전달할 때 항상 깊은 복사를 했다면, 메서드 안에서 원소를 변경해도 원본 배열은 바뀌지 않았을 것이다.",
    "answer": true,
    "explanation": "가정대로 항상 깊은 복사(Deep Copy)였다면 메서드는 원본과 별개의 복사본을 받게 되어 원본을 바꿀 수 없습니다. 실제 Java는 주소를 전달하는 얕은 복사를 하므로 원본이 바뀌는 것입니다.",
    "relatedConcept": "원본 변경 가능 여부로 얕은 복사와 깊은 복사를 구분할 수 있다."
  },
  {
    "id": "tf-g-26",
    "category": "copy",
    "difficulty": "hard",
    "statement": "= 연산자는 상황에 따라 어떤 때는 주소를 복사하고 어떤 때는 원소 전체를 복사하는 깊은 복사를 자동으로 수행한다.",
    "answer": false,
    "explanation": "= 연산자는 상황과 관계없이 항상 주소(참조)만 복사합니다. 원소 전체를 복사하는 깊은 복사(Deep Copy)는 = 연산자만으로는 절대 일어나지 않으며, new 와 반복문 등을 직접 작성해야 합니다.",
    "relatedConcept": "= 연산자는 예외 없이 항상 주소만 복사한다."
  },
  {
    "id": "tf-g-27",
    "category": "copy",
    "difficulty": "exam",
    "statement": "깊은 복사(Deep Copy)로 만든 배열 c는 원본 a와 원소 값은 같지만 서로 다른 배열이므로, c를 변경해도 a에는 영향이 없다.",
    "answer": true,
    "explanation": "깊은 복사는 원소 값을 똑같이 복사하되 별도의 새 배열을 만들기 때문에, 값은 같아도 서로 다른 배열입니다. 따라서 한쪽을 바꿔도 다른 쪽은 영향을 받지 않습니다.",
    "relatedConcept": "깊은 복사된 배열은 값이 같아도 독립적인 별개의 배열이다."
  },
  {
    "id": "tf-g-28",
    "category": "copy",
    "difficulty": "easy",
    "statement": "얕은 복사(Shallow Copy)된 두 배열 변수 a, b 중 한쪽만 원소를 바꾸면 다른 쪽은 바뀌지 않는다.",
    "answer": false,
    "explanation": "얕은 복사에서는 a와 b가 같은 배열을 가리키므로, 한쪽에서 원소를 바꾸면 다른 쪽에서도 같은 배열이라 똑같이 바뀐 것이 보입니다. 한쪽만 바뀌는 것은 깊은 복사일 때의 특징입니다.",
    "relatedConcept": "얕은 복사에서는 같은 배열을 공유하므로 변경이 양쪽에 나타난다."
  },
  {
    "id": "tf-g-29",
    "category": "copy-2d",
    "difficulty": "hard",
    "statement": "2차원 배열의 깊은 복사(Deep Copy)를 하려면 바깥 배열을 new 로 만들고, 각 행(row)도 new 로 만든 뒤, 원소까지 복사해야 한다.",
    "answer": true,
    "explanation": "2차원 배열의 깊은 복사는 바깥 배열 new, 각 행 배열 new, 원소 복사의 세 가지가 모두 필요합니다. 셋 중 하나라도 빠지면 행이 공유되어 완전한 깊은 복사가 되지 않습니다.",
    "relatedConcept": "2차원 깊은 복사는 바깥 배열 + 각 행 + 원소 복사가 모두 필요하다."
  },
  {
    "id": "tf-g-30",
    "category": "copy-2d",
    "difficulty": "medium",
    "statement": "2차원 배열에서 바깥 배열만 new 로 새로 만들고 copied[r] = array[r]; 처럼 행을 대입하면 완전한 깊은 복사(Deep Copy)가 된다.",
    "answer": false,
    "explanation": "바깥 배열만 새로 만들어도 copied[r] = array[r]; 는 행 배열의 주소만 복사하는 얕은 복사(Shallow Copy)입니다. 행이 공유되므로 copied[0][0]을 바꾸면 원본 array[0][0]도 바뀝니다. 각 행도 new 로 만들고 원소까지 복사해야 깊은 복사입니다.",
    "relatedConcept": "바깥 배열만 새로 만드는 것으로는 2차원 깊은 복사가 되지 않는다."
  },
  {
    "id": "tf-g-31",
    "category": "copy-2d",
    "difficulty": "hard",
    "statement": "copied = new int[행수][]; 로 바깥 배열을 만든 뒤 copied[r] = array[r]; 로 각 행을 대입하면, copied[0][0]을 바꿀 때 원본 array[0][0]도 함께 바뀐다.",
    "answer": true,
    "explanation": "copied[r] = array[r]; 는 행 배열의 주소만 복사하는 얕은 복사(Shallow Copy)이므로 두 배열은 같은 행을 공유합니다. 따라서 copied[0][0]을 바꾸면 같은 행을 가리키는 원본 array[0][0]도 바뀝니다.",
    "relatedConcept": "행 주소를 대입하면 행이 공유되어 변경이 원본에 반영된다."
  },
  {
    "id": "tf-g-32",
    "category": "copy-2d",
    "difficulty": "exam",
    "statement": "2차원 얕은 복사에서 바깥 배열 copied 자체는 원본 array와 다른 새 배열일 수 있지만, 각 행은 원본과 같은 배열을 공유한다.",
    "answer": true,
    "explanation": "copied = new int[행수][]; 처럼 바깥 배열을 새로 만들면 copied 자체는 원본과 다른 배열입니다. 그러나 copied[r] = array[r]; 로 행 주소만 복사하면 각 행은 원본과 공유되므로 원소를 바꾸면 양쪽 모두 바뀝니다.",
    "relatedConcept": "2차원 얕은 복사는 바깥 배열은 별개여도 행은 공유될 수 있다."
  },
  {
    "id": "tf-g-33",
    "category": "copy-2d",
    "difficulty": "medium",
    "statement": "1차원 배열 r1로부터 deepCopyRows 방식으로 각 행을 new 로 만들고 원소를 복사하면, 이후 r1을 수정해도 복사본 copied[0]은 바뀌지 않는다.",
    "answer": true,
    "explanation": "deepCopyRows는 각 행을 new 로 새로 만들고 원소를 복사하는 깊은 복사(Deep Copy)이므로, 복사본 행은 원본 r1과 독립적입니다. 따라서 r1을 수정해도 copied[0]은 그대로입니다.",
    "relatedConcept": "각 행을 new로 만들어 원소를 복사하면 행이 독립적이 된다."
  },
  {
    "id": "tf-g-34",
    "category": "copy-2d",
    "difficulty": "hard",
    "statement": "1차원 배열 r1을 shallowCopyRows 방식으로 copied[i] = r1; 처럼 주소만 복사하면, r1[0]을 수정할 때 copied[0][0]도 함께 바뀐다.",
    "answer": true,
    "explanation": "shallowCopyRows는 copied[i] = ri; 처럼 행의 주소만 복사하는 얕은 복사(Shallow Copy)입니다. copied[0]과 r1은 같은 배열을 가리키므로 r1[0]을 수정하면 copied[0][0]도 함께 바뀝니다.",
    "relatedConcept": "행 주소를 복사하면 원본과 복사본이 같은 행을 공유한다."
  },
  {
    "id": "tf-g-35",
    "category": "copy-2d",
    "difficulty": "exam",
    "statement": "2차원 배열에서 바깥 배열과 각 행을 모두 new 로 만들었더라도 원소를 복사하는 단계를 빠뜨리면 깊은 복사(Deep Copy)가 완성되지 않는다.",
    "answer": true,
    "explanation": "2차원 깊은 복사는 바깥 배열 new, 각 행 new, 원소 복사 세 가지가 모두 필요합니다. 원소 복사를 빠뜨리면 새 행에는 원본 값이 채워지지 않으므로 의도한 깊은 복사가 완성되지 않습니다. 세 단계 모두 필요합니다.",
    "relatedConcept": "2차원 깊은 복사는 세 단계가 모두 갖춰져야 완성된다."
  },
  {
    "id": "tf-g-36",
    "category": "copy-2d",
    "difficulty": "medium",
    "statement": "2차원 배열을 int[][] b = a; 로 대입하면 바깥 배열과 모든 행이 새로 복사되어 a와 b는 완전히 독립적인 배열이 된다.",
    "answer": false,
    "explanation": "int[][] b = a; 역시 = 연산자이므로 바깥 배열의 주소만 복사하는 얕은 복사(Shallow Copy)입니다. a와 b는 같은 바깥 배열을 가리키고 행도 모두 공유하므로, b의 원소를 바꾸면 a도 바뀝니다. 새 배열이 만들어지지 않습니다.",
    "relatedConcept": "= 연산자는 2차원 배열에서도 주소만 복사한다."
  },
  {
    "id": "tf-g-37",
    "category": "methods",
    "difficulty": "medium",
    "statement": "doubleArray 메서드에서 일반 인덱스 for문으로 arr[i] *= 2; 를 수행하면 배열(Array)의 원본 값이 변경된다.",
    "answer": true,
    "explanation": "인덱스 for문은 arr[i]에 직접 접근해 값을 바꾸므로 원본 배열의 요소가 실제로 두 배가 됩니다.",
    "relatedConcept": "배열 원본 수정 (인덱스 for)"
  },
  {
    "id": "tf-g-38",
    "category": "methods",
    "difficulty": "medium",
    "statement": "for-each 문에서 지역변수(예: x)에 x *= 2; 를 하면 배열(Array)의 원본 값도 함께 변경된다.",
    "answer": false,
    "explanation": "for-each의 변수는 요소 값을 복사한 지역변수이므로, 거기에 *= 2 를 해도 원본 배열은 바뀌지 않습니다.",
    "relatedConcept": "for-each 지역변수 복사"
  },
  {
    "id": "tf-g-39",
    "category": "methods",
    "difficulty": "easy",
    "statement": "printArray 메서드는 for-each 문을 사용해 배열(Array)의 모든 요소를 출력할 수 있다.",
    "answer": true,
    "explanation": "printArray는 for-each로 각 요소를 순회하며 출력하므로 인덱스 없이도 전체 출력이 가능합니다.",
    "relatedConcept": "for-each 출력"
  },
  {
    "id": "tf-g-40",
    "category": "methods",
    "difficulty": "easy",
    "statement": "containsNumber 메서드는 찾는 값을 발견하면 즉시 return true 로 종료하여, 끝까지 다 돌지 않고 효율적으로 끝낼 수 있다.",
    "answer": true,
    "explanation": "찾는 즉시 return true 하므로 불필요한 반복을 건너뜁니다. 끝까지 없으면 false를 반환합니다.",
    "relatedConcept": "조기 반환(early return)"
  },
  {
    "id": "tf-g-41",
    "category": "methods",
    "difficulty": "medium",
    "statement": "containsNumber 메서드는 찾는 값이 배열(Array)에 없을 때만 false를 반환하므로, 첫 요소에서 일치하더라도 반드시 끝까지 순회해야 한다.",
    "answer": false,
    "explanation": "일치하는 순간 즉시 return true 하므로 끝까지 순회하지 않습니다. 끝까지 순회는 값이 없을 때만 일어납니다.",
    "relatedConcept": "조기 반환(early return)"
  },
  {
    "id": "tf-g-42",
    "category": "methods",
    "difficulty": "hard",
    "statement": "getMinMax 메서드에서 min, max를 0이 아니라 arr[0]으로 초기화하는 이유는, 배열(Array) 요소가 모두 음수일 때 max가 0으로 잘못 나오는 것을 막기 위해서다.",
    "answer": true,
    "explanation": "초깃값을 0으로 두면 모든 값이 음수일 때 0보다 큰 값이 없어 max가 0으로 틀리게 됩니다. arr[0]으로 시작하면 안전합니다.",
    "relatedConcept": "최댓값 초기화 함정"
  },
  {
    "id": "tf-g-43",
    "category": "methods",
    "difficulty": "medium",
    "statement": "getMinMax 메서드가 return new int[]{max, min}; 으로 반환하면, 반환 배열(Array)의 0번 인덱스에는 최댓값이, 1번 인덱스에는 최솟값이 들어간다.",
    "answer": true,
    "explanation": "{max, min} 순서로 담았으므로 인덱스 0은 max, 인덱스 1은 min이 됩니다.",
    "relatedConcept": "배열 반환 순서"
  },
  {
    "id": "tf-g-44",
    "category": "methods",
    "difficulty": "medium",
    "statement": "sumArrays 메서드는 result = new int[arr1.length]; 로 새 배열(Array)을 만들고 result[i] = arr1[i] + arr2[i]; 로 두 배열의 같은 위치 합을 저장한다.",
    "answer": true,
    "explanation": "arr1 길이만큼 결과 배열을 만들고 같은 인덱스끼리 더해 저장하는 것이 sumArrays의 동작입니다.",
    "relatedConcept": "배열 요소별 합"
  },
  {
    "id": "tf-g-45",
    "category": "methods",
    "difficulty": "hard",
    "statement": "sumArrays 메서드에서 arr1과 arr2의 길이(length)가 다르면 항상 컴파일 오류가 발생한다.",
    "answer": false,
    "explanation": "길이가 달라도 컴파일은 되며, 실행 중 더 짧은 배열 범위를 벗어날 때 ArrayIndexOutOfBoundsException(런타임 예외)이 발생합니다.",
    "relatedConcept": "ArrayIndexOutOfBoundsException"
  },
  {
    "id": "tf-g-46",
    "category": "random-sort",
    "difficulty": "medium",
    "statement": "(int)(Math.random() * 45) + 1 은 1부터 45까지의 정수를 만든다.",
    "answer": true,
    "explanation": "Math.random()*45는 0~44 정수가 되고 여기에 +1 을 하면 1~45가 됩니다.",
    "relatedConcept": "Math.random 범위"
  },
  {
    "id": "tf-g-47",
    "category": "random-sort",
    "difficulty": "medium",
    "statement": "(int)(Math.random() * 45) 는 1부터 45까지의 정수를 만든다.",
    "answer": false,
    "explanation": "+1 이 없으면 0~44 범위가 됩니다. 1~45를 만들려면 +1 이 필요합니다.",
    "relatedConcept": "Math.random 범위"
  },
  {
    "id": "tf-g-48",
    "category": "random-sort",
    "difficulty": "hard",
    "statement": "중복 없는 로또 번호를 뽑을 때, contains(arr, length, value)에서 arr.length가 아니라 실제 채운 length까지만 검사하는 이유는, 아직 채우지 않은 0(기본값)을 이미 뽑힌 번호로 오판하지 않기 위해서다.",
    "answer": true,
    "explanation": "int 배열의 미채운 칸은 0이므로 arr.length 전체를 검사하면 0을 '존재하는 값'으로 잘못 판단합니다. 채운 length까지만 검사해야 정확합니다.",
    "relatedConcept": "채운 길이까지 검사"
  },
  {
    "id": "tf-g-49",
    "category": "random-sort",
    "difficulty": "easy",
    "statement": "중복 없는 랜덤 추첨에서 새로 뽑은 값이 이미 배열(Array)에 있으면, do-while 등으로 다시 뽑아 중복을 방지한다.",
    "answer": true,
    "explanation": "이미 있는 값이면 재추첨(do-while 반복)하여 중복 없이 채워 나갑니다.",
    "relatedConcept": "중복 방지 재추첨"
  },
  {
    "id": "tf-g-50",
    "category": "random-sort",
    "difficulty": "easy",
    "statement": "Arrays.sort(a)는 정렬된 새 배열(Array)을 반환(return)하며, 원본 배열 a는 그대로 유지된다.",
    "answer": false,
    "explanation": "Arrays.sort는 반환값이 void이며, 원본 배열을 제자리(in-place)에서 오름차순으로 정렬합니다. 새 배열을 만들지 않습니다.",
    "relatedConcept": "Arrays.sort in-place"
  },
  {
    "id": "tf-g-51",
    "category": "random-sort",
    "difficulty": "medium",
    "statement": "Arrays.sort(a)는 원본 배열(Array)을 오름차순으로 제자리 정렬하고 반환형은 void이다.",
    "answer": true,
    "explanation": "Arrays.sort는 원본을 그대로 오름차순 정렬하며 아무것도 반환하지 않습니다(void).",
    "relatedConcept": "Arrays.sort in-place"
  },
  {
    "id": "tf-g-52",
    "category": "random-sort",
    "difficulty": "easy",
    "statement": "Arrays.toString(a)는 배열(Array)의 내용을 \"[1, 2, 3]\"과 같은 문자열 형식으로 만들어 준다.",
    "answer": true,
    "explanation": "Arrays.toString은 대괄호와 쉼표로 구분된 \"[1, 2, 3]\" 형태의 문자열을 반환합니다.",
    "relatedConcept": "Arrays.toString 형식"
  },
  {
    "id": "tf-g-53",
    "category": "random-sort",
    "difficulty": "hard",
    "statement": "hasSameElements 메서드에서 boolean[] used로 매칭 여부를 표시하지 않으면, {1, 1, 2}와 {1, 2, 3}을 같은 구성으로 잘못 판단할 수 있다.",
    "answer": true,
    "explanation": "used 없이 단순 포함 검사만 하면 {1,1,2}의 두 1이 {1,2,3}의 같은 1에 중복 매칭되어 잘못 true가 나올 수 있습니다. used로 이미 쓴 요소를 막아야 합니다.",
    "relatedConcept": "중복 매칭 방지(used)"
  },
  {
    "id": "tf-g-54",
    "category": "array-2d",
    "difficulty": "easy",
    "statement": "int[][] a = new int[3][4]; 로 만든 2차원 배열(2D Array)에서 a.length는 4(열 개수)이다.",
    "answer": false,
    "explanation": "a.length는 행(row) 개수인 3입니다. 열 개수 4는 a[i].length로 구합니다. new int[3][4]는 3행 4열입니다.",
    "relatedConcept": "2차원 배열 행/열 length"
  },
  {
    "id": "tf-g-55",
    "category": "jagged",
    "difficulty": "easy",
    "statement": "int[][] a = new int[3][]; 를 실행하면 바깥 배열(행)만 생성되고 a[0], a[1], a[2]는 모두 null이다.",
    "answer": true,
    "explanation": "new int[3][] 은 행을 담을 바깥 배열만 생성하며, 각 행을 가리키는 참조는 아직 객체가 없으므로 null이다. 각 행은 따로 new로 생성해야 한다.",
    "relatedConcept": "가변 배열(Jagged Array)의 행 미생성"
  },
  {
    "id": "tf-g-56",
    "category": "jagged",
    "difficulty": "easy",
    "statement": "int[][] a = new int[3][]; 직후 a[0][0] = 5; 를 실행해도 a[0]이 자동으로 만들어지므로 오류 없이 실행된다.",
    "answer": false,
    "explanation": "new int[3][] 직후 a[0]은 null이므로, a[0][0]에 접근하면 null 참조에 대한 인덱싱이 되어 NullPointerException이 발생한다. 자동 생성되지 않는다.",
    "relatedConcept": "가변 배열(Jagged Array)과 NullPointerException"
  },
  {
    "id": "tf-g-57",
    "category": "jagged",
    "difficulty": "medium",
    "statement": "가변 배열(Jagged Array)에서는 a[0] = new int[1]; a[1] = new int[5]; 처럼 행마다 길이를 다르게 지정할 수 있다.",
    "answer": true,
    "explanation": "자바의 2차원 배열은 '배열의 배열'이므로 각 행이 독립적인 1차원 배열 객체다. 따라서 행마다 길이를 다르게 만들 수 있다.",
    "relatedConcept": "가변 배열(Jagged Array)의 행별 길이"
  },
  {
    "id": "tf-g-58",
    "category": "jagged",
    "difficulty": "medium",
    "statement": "자바에서 2차원 배열이 사실은 '배열을 원소로 갖는 배열(배열의 배열)'이기 때문에 가변 배열(Jagged Array)이 가능하다.",
    "answer": true,
    "explanation": "자바의 다차원 배열은 진정한 직사각형 메모리 블록이 아니라 1차원 배열들을 참조하는 배열이다. 이 구조 덕분에 각 행의 길이를 다르게 만드는 가변 배열이 가능하다.",
    "relatedConcept": "가변 배열(Jagged Array)이 가능한 이유"
  },
  {
    "id": "tf-g-59",
    "category": "jagged",
    "difficulty": "hard",
    "statement": "new int[3][] 처럼 바깥 길이만 지정하고 안쪽 길이를 비워 두는 것은 컴파일 오류이며, 반드시 new int[3][4] 처럼 안쪽 길이도 함께 지정해야 한다.",
    "answer": false,
    "explanation": "안쪽 길이를 비우는 new int[3][] 는 합법적인 문법으로, 가변 배열(Jagged Array)을 만들기 위한 표준 방식이다. 행을 나중에 개별 생성하기 위해 사용한다.",
    "relatedConcept": "가변 배열(Jagged Array) 선언 문법"
  },
  {
    "id": "tf-g-60",
    "category": "jagged",
    "difficulty": "exam",
    "statement": "int[][] a = new int[3][]; a[0] = new int[2]; 를 실행한 뒤 a.length는 3, a[0].length는 2이지만 a[1]은 여전히 null이므로 a[1].length에 접근하면 NullPointerException이 발생한다.",
    "answer": true,
    "explanation": "바깥 배열 길이 a.length는 3으로 고정되고, 생성한 a[0].length는 2다. 그러나 a[1]은 생성하지 않아 null이므로 a[1].length 접근 시 NullPointerException이 난다.",
    "relatedConcept": "가변 배열(Jagged Array)의 length와 null 행"
  },
  {
    "id": "tf-g-61",
    "category": "applications",
    "difficulty": "easy",
    "statement": "지뢰찾기에서 8방향 탐색을 위해 dr, dc를 -1, 0, 1로 순회하되 (dr==0 && dc==0)일 때 continue 하는 이유는 자기 자신 칸을 세지 않고 주변 8칸만 보기 위해서다.",
    "answer": true,
    "explanation": "dr, dc가 각각 {-1,0,1}이면 총 9개 조합이 나오는데, (0,0)은 자기 자신이므로 continue로 건너뛰어야 주변 8칸만 검사한다.",
    "relatedConcept": "지뢰찾기 8방향 탐색"
  },
  {
    "id": "tf-g-62",
    "category": "applications",
    "difficulty": "medium",
    "statement": "지뢰찾기에서 인접한 지뢰 수 count를 문자로 바꿀 때 (char)('0' + count) 를 쓰며, '0'의 ASCII 값은 48이므로 count가 3이면 '3'(ASCII 51)이 된다.",
    "answer": true,
    "explanation": "'0'은 아스키 48이고 숫자 문자들이 연속이므로 '0'+count는 해당 숫자의 문자가 된다. count=3이면 48+3=51로 '3'이 된다.",
    "relatedConcept": "지뢰찾기 숫자-문자 변환"
  },
  {
    "id": "tf-g-63",
    "category": "applications",
    "difficulty": "hard",
    "statement": "지뢰찾기에서 주변 칸을 검사할 때 nr, nc가 배열 범위를 벗어나는지 확인하는 경계검사를 생략해도 board[nr][nc]=='*' 비교가 항상 안전하게 동작한다.",
    "answer": false,
    "explanation": "경계검사를 생략하면 nr 또는 nc가 0 미만이거나 행/열 길이 이상이 되어 board[nr][nc] 접근 시 ArrayIndexOutOfBoundsException이 발생한다. 경계검사는 필수다.",
    "relatedConcept": "지뢰찾기 경계검사"
  },
  {
    "id": "tf-g-64",
    "category": "applications",
    "difficulty": "medium",
    "statement": "홀수 마방진(Siamese) 알고리즘은 시작 위치를 row=0, col=n/2(가운데 위쪽)로 잡는다.",
    "answer": true,
    "explanation": "샴 방식 홀수 마방진은 1을 첫 행의 가운데 칸(row=0, col=n/2)에 놓고 시작한다.",
    "relatedConcept": "홀수 마방진(Siamese)의 시작 위치"
  },
  {
    "id": "tf-g-65",
    "category": "applications",
    "difficulty": "hard",
    "statement": "홀수 마방진(Siamese)에서 다음 위치를 nextRow=(row-1+n)%n 로 계산할 때 +n을 더하는 이유는 row가 0일 때 (0-1)이 음수 인덱스가 되는 것을 막기 위해서다.",
    "answer": true,
    "explanation": "row=0에서 한 칸 위로 가면 -1이 되어 음수 인덱스가 된다. +n을 더한 뒤 %n을 하면 n-1로 감싸져(wrap-around) 올바른 위쪽 끝 행을 가리킨다.",
    "relatedConcept": "홀수 마방진(Siamese)의 음수 인덱스 방지"
  },
  {
    "id": "tf-g-66",
    "category": "applications",
    "difficulty": "exam",
    "statement": "홀수 마방진(Siamese)에서 우상향(오른쪽 위) 이동 후 그 칸이 이미 채워져 있으면(값이 0이 아니면) row=(row+1)%n 로 원래 칸 바로 아래로 이동해 다음 수를 넣는다.",
    "answer": true,
    "explanation": "우상향 칸이 이미 0이 아니면(채워졌으면) 충돌이므로, 직전 칸 기준 바로 아래 칸으로 내려가 채운다. 값 0은 '아직 안 채움' 신호로 사용한다.",
    "relatedConcept": "홀수 마방진(Siamese)의 충돌 처리"
  },
  {
    "id": "tf-g-67",
    "category": "applications",
    "difficulty": "easy",
    "statement": "홀수 마방진(Siamese)에서 배열의 값 0은 '이미 채워진 칸'을 의미하는 신호로 사용된다.",
    "answer": false,
    "explanation": "0은 '아직 채우지 않은 칸'을 의미하는 신호다. 이동한 칸의 값이 0이 아니면 이미 채워진 것으로 판단해 충돌 처리를 한다.",
    "relatedConcept": "홀수 마방진(Siamese)의 0의 의미"
  },
  {
    "id": "tf-g-68",
    "category": "applications",
    "difficulty": "hard",
    "statement": "정사각 행렬을 시계방향 90도 회전하려면 전치(Transpose) 후 각 행을 좌우 반전하면 되며, 이는 원소 (r,c)가 (c,n-1-r) 위치로 가게 한다.",
    "answer": true,
    "explanation": "전치는 (r,c)를 (c,r)로 보내고, 이어 각 행 좌우 반전이 (c,r)을 (c,n-1-r)로 보낸다. 결과적으로 (r,c)→(c,n-1-r)이 되어 시계방향 90도 회전이 된다.",
    "relatedConcept": "전치(Transpose) 후 좌우 반전과 시계방향 회전"
  },
  {
    "id": "tf-g-69",
    "category": "applications",
    "difficulty": "exam",
    "statement": "전치(Transpose)를 구현할 때 안쪽 for를 col=0부터 시작해 swap하면, 같은 쌍이 두 번 교환되어 결국 원래 행렬로 되돌아간다.",
    "answer": true,
    "explanation": "col=0부터 돌면 (r,c)와 (c,r)을 한 번 교환한 뒤 나중에 (c,r) 차례에서 다시 교환해 원위치된다. 따라서 안쪽 for는 col=row+1부터 시작해 각 쌍을 한 번만 swap해야 한다.",
    "relatedConcept": "전치(Transpose)의 이중 swap 함정"
  },
  {
    "id": "tf-g-70",
    "category": "applications",
    "difficulty": "exam",
    "statement": "정사각 행렬에서 전치(Transpose) 후 각 행을 좌우 반전하면 반시계방향 90도 회전 결과가 나온다.",
    "answer": false,
    "explanation": "전치 후 좌우 반전은 시계방향 90도 회전이다. 반시계방향 90도는 전치 후 각 열을 상하 반전하거나, 각 행을 먼저 좌우 반전한 뒤 전치해야 얻는다.",
    "relatedConcept": "전치(Transpose) 후 좌우 반전의 회전 방향 함정"
  },
  {
    "id": "tf-g-71",
    "category": "applications",
    "difficulty": "hard",
    "statement": "가우스-조던 소거법의 부분 피벗팅(Partial Pivoting)에서는 절댓값이 가장 작은 값을 피벗으로 선택해야 수치 오차가 줄어든다.",
    "answer": false,
    "explanation": "부분 피벗팅은 절댓값이 가장 큰 행을 피벗으로 선택한다. 작은 수로 나누면 오차가 크게 증폭되므로, 큰 수를 피벗으로 써야 수치적으로 안정적이다.",
    "relatedConcept": "부분 피벗팅(Partial Pivoting)의 피벗 선택"
  },
  {
    "id": "tf-g-72",
    "category": "applications",
    "difficulty": "exam",
    "statement": "가우스-조던 소거법에서 선택한 피벗의 절댓값이 1e-7보다 작으면 특이행렬(역행렬 없음)로 판단해 null을 반환하며, [A|I] 형태로 소거하면 역행렬을, [A|b] 형태로 소거하면 마지막 열에서 연립방정식의 해를 얻는다.",
    "answer": true,
    "explanation": "피벗 절댓값이 1e-7 미만이면 사실상 0으로 보아 특이행렬로 판정하고 null을 반환한다. 증강행렬을 [A|I]로 두면 오른쪽이 역행렬이 되고, [A|b]로 두면 소거 후 마지막 열이 해가 된다.",
    "relatedConcept": "가우스-조던과 부분 피벗팅(Partial Pivoting)의 특이행렬 판정 및 증강행렬"
  }
];

export const GEN_MCQ: MultipleChoiceQuestion[] = [
  {
    "id": "mc-g-1",
    "category": "concept",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "자바(Java)에서 배열(Array)의 자료형 분류로 옳은 것은?",
    "choices": [
      "기본형(Primitive Type)이다",
      "참조형(Reference Type)이며 변수에는 주소가 저장된다",
      "기본형이면서 값 자체가 변수에 저장된다",
      "상황에 따라 기본형과 참조형을 모두 가진다"
    ],
    "answerIndex": 1,
    "explanation": "배열(Array)은 참조형(Reference Type)으로, 배열 변수에는 실제 데이터가 아니라 배열 객체가 저장된 메모리 주소가 저장된다. int, double 같은 기본형(Primitive Type)과 달리 변수가 값을 직접 담지 않는다."
  },
  {
    "id": "mc-g-2",
    "category": "decl-def",
    "difficulty": "easy",
    "mcType": "output",
    "prompt": "다음 코드를 실행했을 때 출력 결과는?",
    "choices": [
      "0",
      "null",
      "쓰레기값(임의의 정수)",
      "컴파일 에러"
    ],
    "answerIndex": 0,
    "explanation": "new int[5]로 정의하면 모든 원소가 기본값으로 자동 초기화된다. int형 배열의 기본값은 0이므로 a[2]는 0이 출력된다.",
    "code": "int[] a = new int[5];\nSystem.out.println(a[2]);"
  },
  {
    "id": "mc-g-3",
    "category": "decl-def",
    "difficulty": "medium",
    "mcType": "bug",
    "prompt": "다음 코드에서 발생하는 문제는?",
    "choices": [
      "정상 실행되어 1이 출력된다",
      "0이 출력된다",
      "NullPointerException(널 포인터 예외)이 발생한다",
      "ArrayIndexOutOfBoundsException이 발생한다"
    ],
    "answerIndex": 2,
    "explanation": "int[] a; 는 선언만 한 상태로 a는 null이다. 배열 객체를 new로 정의하지 않았기 때문에 a[0]=1처럼 원소에 접근하면 실행 시 NullPointerException(널 포인터 예외)이 발생한다.",
    "code": "int[] a;\na[0] = 1;\nSystem.out.println(a[0]);"
  },
  {
    "id": "mc-g-4",
    "category": "decl-def",
    "difficulty": "medium",
    "mcType": "bug",
    "prompt": "다음 코드 중 컴파일 에러가 발생하는 줄은?",
    "choices": [
      "(1)번 줄",
      "(2)번 줄",
      "(3)번 줄",
      "(4)번 줄"
    ],
    "answerIndex": 3,
    "explanation": "단축형 중괄호 표기 {7, 8, 9}는 선언과 동시에 초기화할 때만 사용할 수 있다. 이미 선언된 변수에 b = {7, 8, 9};처럼 나중에 대입하면 컴파일 에러가 발생한다. 대신 b = new int[]{7, 8, 9};를 써야 한다.",
    "code": "int[] a = {1, 2, 3};   // (1)\nint[] b;               // (2)\nb = new int[]{4, 5, 6}; // (3)\nb = {7, 8, 9};         // (4)"
  },
  {
    "id": "mc-g-5",
    "category": "concept",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "배열(Array)의 길이(length)를 구하는 올바른 표현은?",
    "choices": [
      "a.length()",
      "a.length",
      "a.size",
      "length(a)"
    ],
    "answerIndex": 1,
    "explanation": "배열의 길이(length)는 메서드가 아니라 상수 필드이므로 괄호 없이 a.length로 접근한다. a.length()는 메서드 호출 형태라 컴파일 에러가 발생한다. size()는 컬렉션(List 등)에서 쓰는 방식이다.",
    "code": "int[] a = new int[5];"
  },
  {
    "id": "mc-g-6",
    "category": "decl-def",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "0",
      "3",
      "30",
      "컴파일 에러"
    ],
    "answerIndex": 1,
    "explanation": "new int[]{10, 20, 30}은 중괄호 안의 원소 개수로 배열의 크기가 자동 결정된다. 원소가 3개이므로 길이(length)는 3이다.",
    "code": "int[] a = new int[]{10, 20, 30};\nSystem.out.println(a.length);"
  },
  {
    "id": "mc-g-7",
    "category": "concept",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "기본형(Primitive Type) 배열을 정의했을 때 각 원소의 자동 초기화 값으로 옳지 않은 것은?",
    "choices": [
      "int → 0",
      "double → 0.0",
      "boolean → false",
      "객체(참조형) → 0"
    ],
    "answerIndex": 3,
    "explanation": "배열을 new로 정의하면 원소가 자동 초기화된다. int는 0, double은 0.0, boolean은 false로 초기화된다. 그러나 객체(참조형) 배열의 원소는 0이 아니라 null로 초기화되므로 4번이 틀렸다."
  },
  {
    "id": "mc-g-8",
    "category": "decl-def",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "다음 코드에서 실행 시 예외가 발생하는 부분은?",
    "choices": [
      "정상적으로 0이 출력된다",
      "빈 문자열이 출력된다",
      "NullPointerException(널 포인터 예외)이 발생한다",
      "ArrayIndexOutOfBoundsException이 발생한다"
    ],
    "answerIndex": 2,
    "explanation": "String은 참조형(Reference Type)이므로 new String[3]로 정의하면 각 원소가 null로 초기화된다. s[0]이 null인 상태에서 s[0].length()처럼 메서드를 호출하면 NullPointerException(널 포인터 예외)이 발생한다.",
    "code": "String[] s = new String[3];\nSystem.out.println(s[0].length());"
  },
  {
    "id": "mc-g-9",
    "category": "concept",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "배열(Array)의 원소가 메모리에 연속적으로 저장됨으로써 얻는 가장 큰 장점은?",
    "choices": [
      "원소를 인덱스로 빠르게 접근할 수 있다",
      "배열의 크기를 실행 중에 자유롭게 늘릴 수 있다",
      "서로 다른 자료형을 한 배열에 섞어 담을 수 있다",
      "원소 삽입과 삭제가 항상 매우 빠르다"
    ],
    "answerIndex": 0,
    "explanation": "배열의 원소는 메모리에 연속적으로 저장되므로 인덱스를 이용해 원하는 위치의 원소에 빠르게(상수 시간) 접근할 수 있다. 다만 크기는 한 번 정해지면 변경할 수 없고, 한 배열에는 동일한 자료형만 담을 수 있다."
  },
  {
    "id": "mc-g-10",
    "category": "decl-def",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "다음 중 선언과 동시에 초기화할 때만 허용되는 단축형 표기는?",
    "choices": [
      "int[] a = new int[5];",
      "int[] a = {1, 2, 3};",
      "int[] a = new int[]{1, 2, 3};",
      "int[] a;"
    ],
    "answerIndex": 1,
    "explanation": "중괄호만 사용하는 단축형 표기 {1, 2, 3}은 선언과 동시에 초기화할 때만 쓸 수 있다. new int[]{...} 형태는 선언 시점이 아니더라도 사용할 수 있어 단축형의 제약을 받지 않는다."
  },
  {
    "id": "mc-g-11",
    "category": "decl-def",
    "difficulty": "hard",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "1",
      "99",
      "0",
      "컴파일 에러"
    ],
    "answerIndex": 1,
    "explanation": "배열(Array)은 참조형(Reference Type)이라 b = a는 같은 배열 객체의 주소를 복사한다. 따라서 a와 b는 동일한 배열을 가리키며, b[0]을 99로 바꾸면 a[0]도 99가 된다.",
    "code": "int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 99;\nSystem.out.println(a[0]);"
  },
  {
    "id": "mc-g-12",
    "category": "decl-def",
    "difficulty": "exam",
    "mcType": "completion",
    "prompt": "길이(length)가 5이고 모든 원소가 0인 정수 배열을 만들려고 한다. 빈칸에 들어갈 코드로 옳은 것은?",
    "choices": [
      "{0, 0, 0, 0, 0, 0}",
      "new int[5]",
      "new int(5)",
      "int[5]"
    ],
    "answerIndex": 1,
    "explanation": "new int[5]는 길이(length) 5인 int 배열을 생성하며 모든 원소가 0으로 자동 초기화된다. 1번은 원소가 6개라 길이가 다르고, new int(5)와 int[5]는 문법 오류다.",
    "code": "int[] a = ________;\n// a의 모든 원소는 0이어야 한다"
  },
  {
    "id": "mc-g-13",
    "category": "concept",
    "difficulty": "hard",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "0",
      "3",
      "6",
      "NullPointerException"
    ],
    "answerIndex": 0,
    "explanation": "new int[3]로 정의된 배열의 모든 원소는 0으로 자동 초기화된다. 0 + 0 + 0 이므로 total은 0이 출력된다.",
    "code": "int[] a = new int[3];\nint total = 0;\nfor (int i = 0; i < a.length; i++) {\n    total += a[i];\n}\nSystem.out.println(total);"
  },
  {
    "id": "mc-g-14",
    "category": "decl-def",
    "difficulty": "exam",
    "mcType": "bug",
    "prompt": "다음 코드를 실행했을 때의 결과로 옳은 것은?",
    "choices": [
      "3이 출력된다",
      "0이 출력된다",
      "ArrayIndexOutOfBoundsException이 발생한다",
      "NullPointerException(널 포인터 예외)이 발생한다"
    ],
    "answerIndex": 2,
    "explanation": "원소가 3개인 배열의 유효한 인덱스는 0, 1, 2뿐이다. a[3]은 길이(length) 범위를 벗어난 접근이므로 실행 시 ArrayIndexOutOfBoundsException이 발생한다.",
    "code": "int[] a = new int[]{1, 2, 3};\nSystem.out.println(a[3]);"
  },
  {
    "id": "mc-g-15",
    "category": "concept",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "배열(Array)에 대한 설명으로 옳지 않은 것은?",
    "choices": [
      "한 번 정해진 길이(length)는 실행 중에 변경할 수 없다",
      "하나의 배열에는 같은 자료형의 데이터만 저장할 수 있다",
      "선언만 한 배열 변수의 초기값은 null이다",
      "배열은 기본형(Primitive Type)이므로 변수에 값이 직접 저장된다"
    ],
    "answerIndex": 3,
    "explanation": "배열(Array)은 기본형이 아니라 참조형(Reference Type)이다. 따라서 변수에는 값이 아니라 배열 객체의 주소가 저장된다. 나머지 설명은 모두 옳다."
  },
  {
    "id": "mc-g-16",
    "category": "decl-def",
    "difficulty": "exam",
    "mcType": "algorithm",
    "prompt": "정수 배열 a에서 가장 큰 값을 찾으려고 한다. 빈칸에 들어갈 코드로 옳은 것은?",
    "choices": [
      "a[i] > max",
      "a[i] < max",
      "max > a[i]",
      "i > max"
    ],
    "answerIndex": 0,
    "explanation": "현재 원소 a[i]가 지금까지의 최댓값 max보다 클 때(a[i] > max) max를 갱신해야 한다. 결과적으로 9가 출력된다. 2번과 3번은 최솟값을 찾는 조건이 되어 틀리다.",
    "code": "int[] a = {3, 7, 2, 9, 5};\nint max = a[0];\nfor (int i = 1; i < a.length; i++) {\n    if (________) {\n        max = a[i];\n    }\n}\nSystem.out.println(max);"
  },
  {
    "id": "mc-g-17",
    "category": "copy",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "int[] b = a; 처럼 배열 변수를 다른 변수에 대입하는 것에 대한 설명으로 옳은 것은?",
    "choices": [
      "원소가 하나씩 새 배열로 복사된다",
      "배열의 주소만 복사되어 a와 b는 같은 배열을 가리킨다",
      "a와 b는 서로 완전히 독립적인 배열이 된다",
      "컴파일 에러가 발생한다"
    ],
    "answerIndex": 1,
    "explanation": "int[] b = a;는 얕은 복사(Shallow Copy)로, 배열의 주소(참조 값)만 복사된다. 따라서 a와 b는 동일한 배열을 가리키며, 한쪽을 바꾸면 다른 쪽도 함께 바뀐다."
  },
  {
    "id": "mc-g-18",
    "category": "copy",
    "difficulty": "easy",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "10",
      "20",
      "100",
      "0"
    ],
    "answerIndex": 2,
    "explanation": "int[] b = a;는 얕은 복사(Shallow Copy)이므로 a와 b는 같은 배열을 가리킨다. b[0] = 100;을 하면 같은 배열의 0번 칸이 바뀌므로 a[0]도 100이 되어 100이 출력된다.",
    "code": "int[] a = {10, 20, 30};\nint[] b = a;\nb[0] = 100;\nSystem.out.println(a[0]);"
  },
  {
    "id": "mc-g-19",
    "category": "copy",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "99, 99",
      "1, 1",
      "1, 99",
      "99, 1"
    ],
    "answerIndex": 2,
    "explanation": "new int[a.length]로 새 배열을 만들고 for문으로 원소를 하나씩 옮긴 깊은 복사(Deep Copy)이다. a와 c는 서로 다른 배열이므로 c[0] = 99;를 해도 a[0]은 1 그대로이다. 따라서 1, 99가 출력된다.",
    "code": "int[] a = {1, 2, 3};\nint[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}\nc[0] = 99;\nSystem.out.println(a[0] + \", \" + c[0]);"
  },
  {
    "id": "mc-g-20",
    "category": "copy",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "깊은 복사(Deep Copy)로 1차원 배열을 만드는 올바른 방법은?",
    "choices": [
      "int[] c = a; 로 대입한다",
      "int[] c = new int[a.length]; 후 for문으로 c[i] = a[i]; 한다",
      "int[] c; 라고 선언만 한다",
      "c = a.length; 로 길이를 복사한다"
    ],
    "answerIndex": 1,
    "explanation": "깊은 복사(Deep Copy)는 new로 원본과 같은 크기의 새 배열을 만든 뒤 for문으로 각 원소 값을 하나씩 옮긴다. 이렇게 하면 원본과 주소가 다른 독립된 배열이 만들어진다."
  },
  {
    "id": "mc-g-21",
    "category": "copy",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "1",
      "500",
      "0",
      "2"
    ],
    "answerIndex": 1,
    "explanation": "메서드에 배열을 넘기면 주소가 전달되는 얕은 복사(Shallow Copy)이다. change 메서드 안의 arr은 원본 a와 같은 배열을 가리키므로 arr[0] = 500;을 하면 a[0]도 500이 되어 500이 출력된다.",
    "code": "public class Main {\n    static void change(int[] arr) {\n        arr[0] = 500;\n    }\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        change(a);\n        System.out.println(a[0]);\n    }\n}"
  },
  {
    "id": "mc-g-22",
    "category": "copy",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "메서드에 배열을 인자로 전달하는 것에 대한 설명으로 옳은 것은?",
    "choices": [
      "배열 전체가 깊은 복사(Deep Copy)되어 전달된다",
      "주소가 전달되는 얕은 복사(Shallow Copy)이므로 메서드가 원본을 수정할 수 있다",
      "배열은 메서드 인자로 전달할 수 없다",
      "원본 배열은 절대 변경되지 않는다"
    ],
    "answerIndex": 1,
    "explanation": "배열을 메서드에 전달하면 주소(참조 값)가 복사되어 전달되는 얕은 복사(Shallow Copy)이다. 메서드 내부의 매개변수는 원본과 같은 배열을 가리키므로 원소를 변경하면 원본도 함께 변경된다."
  },
  {
    "id": "mc-g-23",
    "category": "copy",
    "difficulty": "hard",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "6, 6",
      "60, 60",
      "60, 6",
      "6, 60"
    ],
    "answerIndex": 2,
    "explanation": "b = a는 얕은 복사(Shallow Copy)라 b는 a와 같은 배열을 가리키고, c는 깊은 복사(Deep Copy)라 독립 배열이다. a[1] = 60;을 하면 같은 배열인 b[1]은 60이 되지만, 독립된 c[1]은 6 그대로이다. 따라서 60, 6이 출력된다.",
    "code": "int[] a = {5, 6, 7};\nint[] b = a;\nint[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}\na[1] = 60;\nSystem.out.println(b[1] + \", \" + c[1]);"
  },
  {
    "id": "mc-g-24",
    "category": "copy",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "다음 코드는 배열 a를 깊은 복사(Deep Copy)하여 독립된 배열 c를 만들려는 의도이다. 잘못된 부분은?",
    "choices": [
      "c[0] = 100; 에서 인덱스가 잘못되었다",
      "int[] c = a; 는 얕은 복사라 같은 배열을 가리켜 a[0]도 100이 된다",
      "new int[3]으로 선언하지 않아 컴파일 에러가 난다",
      "for문이 없어 길이를 알 수 없다"
    ],
    "answerIndex": 1,
    "explanation": "int[] c = a;는 주소만 복사하는 얕은 복사(Shallow Copy)라 a와 c가 같은 배열을 가리킨다. 따라서 c[0] = 100;을 하면 a[0]도 100이 되어 독립시키려는 의도와 다르다. 깊은 복사를 하려면 new int[a.length]로 새 배열을 만들고 for문으로 원소를 옮겨야 한다.",
    "code": "int[] a = {1, 2, 3};\nint[] c = a;\nc[0] = 100;\n// 의도: a[0]은 그대로 1이어야 함"
  },
  {
    "id": "mc-g-25",
    "category": "copy",
    "difficulty": "hard",
    "mcType": "completion",
    "prompt": "배열 a를 깊은 복사(Deep Copy)하여 독립된 배열 c를 만들려고 한다. 빈칸 (가)에 들어갈 코드로 옳은 것은?",
    "choices": [
      "a",
      "new int[a.length]",
      "a.length",
      "new int[]{a}"
    ],
    "answerIndex": 1,
    "explanation": "깊은 복사(Deep Copy)는 원본과 같은 크기의 새 배열을 new로 만들어야 한다. (가)에는 new int[a.length]가 들어가야 하며, 그 뒤 for문으로 원소를 하나씩 옮기면 독립된 배열이 완성된다.",
    "code": "int[] a = {1, 2, 3};\nint[] c = (가);\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}"
  },
  {
    "id": "mc-g-26",
    "category": "copy-2d",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "1",
      "99",
      "0",
      "2"
    ],
    "answerIndex": 1,
    "explanation": "copied[r] = array[r];는 각 행의 주소만 복사하는 2차원 얕은 복사(Shallow Copy)이다. copied[0]과 array[0]은 같은 행을 가리키므로 copied[0][0] = 99;를 하면 array[0][0]도 99가 된다.",
    "code": "int[][] array = {{1, 2}, {3, 4}};\nint[][] copied = new int[2][];\nfor (int r = 0; r < 2; r++) {\n    copied[r] = array[r];\n}\ncopied[0][0] = 99;\nSystem.out.println(array[0][0]);"
  },
  {
    "id": "mc-g-27",
    "category": "copy-2d",
    "difficulty": "hard",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "99",
      "1",
      "0",
      "2"
    ],
    "answerIndex": 1,
    "explanation": "바깥 배열을 new로 만들고 각 행도 new로 새로 만든 뒤 원소를 하나씩 옮긴 2차원 깊은 복사(Deep Copy)이다. copied의 행은 array와 독립된 새 배열이므로 copied[0][0] = 99;를 해도 array[0][0]은 1 그대로이다.",
    "code": "int[][] array = {{1, 2}, {3, 4}};\nint[][] copied = new int[2][];\nfor (int r = 0; r < 2; r++) {\n    copied[r] = new int[array[r].length];\n    for (int c = 0; c < array[r].length; c++) {\n        copied[r][c] = array[r][c];\n    }\n}\ncopied[0][0] = 99;\nSystem.out.println(array[0][0]);"
  },
  {
    "id": "mc-g-28",
    "category": "copy-2d",
    "difficulty": "hard",
    "mcType": "concept",
    "prompt": "2차원 배열의 깊은 복사(Deep Copy)에 대한 설명으로 옳은 것은?",
    "choices": [
      "바깥 배열만 new로 만들면 충분하다",
      "copied[r] = array[r]; 처럼 행을 그대로 대입하면 된다",
      "바깥 배열을 new로 만들고, 각 행도 new로 만든 뒤 원소를 하나씩 복사해야 한다",
      "2차원 배열은 깊은 복사를 할 수 없다"
    ],
    "answerIndex": 2,
    "explanation": "2차원 배열의 깊은 복사(Deep Copy)는 바깥 배열을 new로 만들고, 각 행마다 다시 new로 새 배열을 만든 다음 원소를 하나씩 옮겨야 한다. 바깥만 새로 만들거나 행을 그대로 대입하면 행이 공유되어 얕은 복사(Shallow Copy)가 된다."
  },
  {
    "id": "mc-g-29",
    "category": "copy-2d",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "다음 코드는 2차원 배열 array를 깊은 복사(Deep Copy)하려는 의도이지만 실제로는 행이 공유된다. 그 이유는?",
    "choices": [
      "바깥 배열을 new int[2][]로 만들었기 때문이다",
      "copied[r] = array[r];가 각 행의 주소만 복사하기 때문이다",
      "for문의 조건이 잘못되었기 때문이다",
      "array를 중괄호로 초기화했기 때문이다"
    ],
    "answerIndex": 1,
    "explanation": "copied[r] = array[r];는 행 배열의 주소만 복사하는 얕은 복사(Shallow Copy)이다. 그래서 copied의 각 행과 array의 각 행이 같은 배열을 공유한다. 깊은 복사를 하려면 copied[r] = new int[...]로 행을 새로 만든 뒤 원소를 하나씩 옮겨야 한다.",
    "code": "int[][] array = {{1, 2}, {3, 4}};\nint[][] copied = new int[2][];\nfor (int r = 0; r < 2; r++) {\n    copied[r] = array[r];\n}"
  },
  {
    "id": "mc-g-30",
    "category": "copy-2d",
    "difficulty": "exam",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "4, 1",
      "40, 10",
      "40, 1",
      "4, 10"
    ],
    "answerIndex": 1,
    "explanation": "copied[r] = array[r];는 행을 공유하는 2차원 얕은 복사(Shallow Copy)이다. copied[1]과 array[1]이 같은 행이라 copied[1][1] = 40;으로 array[1][1]도 40이 되고, copied[0]과 array[0]도 같은 행이라 array[0][0] = 10;으로 copied[0][0]도 10이 된다. 따라서 40, 10이 출력된다.",
    "code": "int[][] array = {{1, 2}, {3, 4}};\nint[][] copied = new int[2][];\nfor (int r = 0; r < 2; r++) {\n    copied[r] = array[r];\n}\ncopied[1][1] = 40;\narray[0][0] = 10;\nSystem.out.println(array[1][1] + \", \" + copied[0][0]);"
  },
  {
    "id": "mc-g-31",
    "category": "copy-2d",
    "difficulty": "hard",
    "mcType": "completion",
    "prompt": "1차원 배열들을 받아 행을 공유하는 얕은 복사(Shallow Copy) 2차원 배열을 만드는 shallowCopyRows의 빈칸 (가)에 들어갈 코드는?",
    "choices": [
      "new int[r0.length]",
      "r0",
      "r0.length",
      "new int[]{r0}"
    ],
    "answerIndex": 1,
    "explanation": "행을 공유하는 얕은 복사(Shallow Copy)는 copied[i] = ri처럼 받은 1차원 배열의 주소를 그대로 대입한다. 따라서 (가)에는 r0이 들어가야 하며, 이 경우 copied[0]과 r0은 같은 배열을 가리킨다.",
    "code": "int[][] shallowCopyRows(int[] r0, int[] r1) {\n    int[][] copied = new int[2][];\n    copied[0] = (가);\n    copied[1] = r1;\n    return copied;\n}"
  },
  {
    "id": "mc-g-32",
    "category": "copy-2d",
    "difficulty": "exam",
    "mcType": "output",
    "prompt": "deepCopyRows는 받은 1차원 배열을 새로 만들어 독립시키고, shallowCopyRows는 그대로 대입해 공유한다. 다음 코드의 출력 결과는?",
    "choices": [
      "1, 1",
      "7, 7",
      "1, 7",
      "7, 1"
    ],
    "answerIndex": 2,
    "explanation": "deep[0]은 new로 만들어 원소를 옮긴 독립 배열(깊은 복사, Deep Copy)이라 r0[0] = 7;의 영향을 받지 않아 1 그대로이다. shallow[0] = r0;은 주소를 공유한 얕은 복사(Shallow Copy)라 r0[0] = 7;이 그대로 반영되어 7이 된다. 따라서 1, 7이 출력된다.",
    "code": "int[] r0 = {1, 2};\nint[][] deep = new int[1][];\ndeep[0] = new int[r0.length];\nfor (int i = 0; i < r0.length; i++) deep[0][i] = r0[i];\n\nint[][] shallow = new int[1][];\nshallow[0] = r0;\n\nr0[0] = 7;\nSystem.out.println(deep[0][0] + \", \" + shallow[0][0]);"
  },
  {
    "id": "mc-g-33",
    "category": "methods",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "메서드 doubleArray(int[] arr)가 인덱스 for문으로 arr[i] *= 2를 수행할 때, 메서드 호출이 끝난 뒤 원본 배열(Array)은 어떻게 되는가?",
    "choices": [
      "원본 배열의 모든 원소가 2배로 변경된다",
      "원본은 그대로이고 새 배열이 반환된다",
      "컴파일 에러가 난다",
      "반환값이 없으므로 아무 변화도 일어나지 않는다",
      "원본의 첫 번째 원소만 2배가 된다"
    ],
    "answerIndex": 0,
    "explanation": "배열(Array)을 메서드에 넘기면 주소가 전달되는 얕은 복사(Shallow Copy)이므로, 메서드 안에서 arr[i] *= 2로 원소를 변경하면 원본 배열의 모든 원소가 그대로 2배로 바뀐다. 반환형이 void라도 원본이 변경된다.",
    "code": "static void doubleArray(int[] arr) {\n    for (int i = 0; i < arr.length; i++) {\n        arr[i] *= 2;\n    }\n}"
  },
  {
    "id": "mc-g-34",
    "category": "methods",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "true\\nfalse",
      "false\\ntrue",
      "true\\ntrue",
      "false\\nfalse",
      "7\\n5"
    ],
    "answerIndex": 0,
    "explanation": "containsNumber는 배열을 순회하다 target을 찾으면 즉시 return true 한다. 7은 배열에 있으므로 true, 5는 없으므로 끝까지 돌고 return false 가 실행되어 false 가 출력된다.",
    "code": "static boolean containsNumber(int[] arr, int target) {\n    for (int i = 0; i < arr.length; i++) {\n        if (arr[i] == target) return true;\n    }\n    return false;\n}\n\npublic static void main(String[] args) {\n    int[] a = {3, 7, 1, 9};\n    System.out.println(containsNumber(a, 7));\n    System.out.println(containsNumber(a, 5));\n}"
  },
  {
    "id": "mc-g-35",
    "category": "methods",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "getMinMax 메서드를 음수만 들어있는 배열에 사용했을 때 버그가 생기는 이유로 가장 알맞은 것은?",
    "choices": [
      "min, max의 초깃값을 0으로 두어서, 음수 배열에서는 0보다 큰 값이 없어 max가 0으로 잘못 계산된다",
      "return 문에서 max와 min의 순서가 바뀌어 있어서다",
      "for문이 인덱스를 벗어나 ArrayIndexOutOfBoundsException이 발생해서다",
      "음수는 비교 연산자로 비교할 수 없어서다",
      "new int[]{max, min}이 새 배열을 만들지 못해서다"
    ],
    "answerIndex": 0,
    "explanation": "초깃값을 min=max=0으로 두면 모든 원소가 음수일 때 0보다 큰 값이 없어 max가 0(실제 배열에 없는 값)으로 남는 버그가 생긴다. 올바른 구현은 min=max=arr[0]으로 첫 원소를 초깃값으로 삼는 것이다.",
    "code": "static int[] getMinMax(int[] arr) {\n    int min = 0, max = 0;\n    for (int i = 0; i < arr.length; i++) {\n        if (arr[i] > max) max = arr[i];\n        if (arr[i] < min) min = arr[i];\n    }\n    return new int[]{max, min};\n}"
  },
  {
    "id": "mc-g-36",
    "category": "methods",
    "difficulty": "medium",
    "mcType": "completion",
    "prompt": "getMinMax가 음수 배열에서도 올바르게 동작하도록 하려면 빈칸 (가)에 들어갈 코드로 알맞은 것은?",
    "choices": [
      "arr[0]",
      "0",
      "arr.length",
      "Integer.MAX_VALUE",
      "null"
    ],
    "answerIndex": 0,
    "explanation": "min과 max의 초깃값을 배열의 첫 원소 arr[0]으로 잡으면 음수만 있는 배열에서도 비교가 올바르게 이루어진다. 0으로 두면 음수 배열에서 버그가 발생한다.",
    "code": "static int[] getMinMax(int[] arr) {\n    int min = (가);\n    int max = (가);\n    for (int i = 0; i < arr.length; i++) {\n        if (arr[i] > max) max = arr[i];\n        if (arr[i] < min) min = arr[i];\n    }\n    return new int[]{max, min};\n}"
  },
  {
    "id": "mc-g-37",
    "category": "methods",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는? (getMinMax는 return new int[]{max, min}; 형태이다)",
    "choices": [
      "9 2",
      "2 9",
      "4 7",
      "9 9",
      "2 2"
    ],
    "answerIndex": 0,
    "explanation": "getMinMax는 return new int[]{max, min} 으로 max를 0번 인덱스, min을 1번 인덱스에 담는다. 배열 {4,9,2,7}의 최댓값은 9, 최솟값은 2이므로 r[0]=9, r[1]=2가 되어 9 2 가 출력된다.",
    "code": "static int[] getMinMax(int[] arr) {\n    int min = arr[0], max = arr[0];\n    for (int i = 0; i < arr.length; i++) {\n        if (arr[i] > max) max = arr[i];\n        if (arr[i] < min) min = arr[i];\n    }\n    return new int[]{max, min};\n}\n\npublic static void main(String[] args) {\n    int[] a = {4, 9, 2, 7};\n    int[] r = getMinMax(a);\n    System.out.println(r[0] + \" \" + r[1]);\n}"
  },
  {
    "id": "mc-g-38",
    "category": "methods",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "다음 코드를 실행하면 어떤 일이 일어나는가?",
    "choices": [
      "arr2의 인덱스가 범위를 벗어나 ArrayIndexOutOfBoundsException이 발생한다",
      "{11, 22, 3, 4}가 정상적으로 반환된다",
      "{11, 22}가 정상적으로 반환된다",
      "컴파일 에러가 난다",
      "NullPointerException이 발생한다"
    ],
    "answerIndex": 0,
    "explanation": "for문이 arr1.length(=4)만큼 돌지만 arr2의 길이는 2뿐이다. i가 2가 되는 순간 arr2[2] 접근에서 인덱스가 범위를 벗어나 ArrayIndexOutOfBoundsException(실행 시점 예외)이 발생한다. 길이가 다른 배열을 더할 때 흔한 버그다.",
    "code": "static int[] sumArrays(int[] arr1, int[] arr2) {\n    int[] result = new int[arr1.length];\n    for (int i = 0; i < arr1.length; i++) {\n        result[i] = arr1[i] + arr2[i];\n    }\n    return result;\n}\n\npublic static void main(String[] args) {\n    int[] a = {1, 2, 3, 4};\n    int[] b = {10, 20};\n    int[] r = sumArrays(a, b);\n}"
  },
  {
    "id": "mc-g-39",
    "category": "methods",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "containsNumber 메서드가 찾는 값을 만났을 때 곧바로 return true를 실행하는 방식의 장점으로 가장 알맞은 것은?",
    "choices": [
      "값을 찾는 즉시 함수가 끝나 불필요한 반복을 줄일 수 있다",
      "배열의 모든 원소를 항상 끝까지 검사하므로 더 정확하다",
      "배열을 자동으로 정렬해 준다",
      "원본 배열을 변경한다",
      "반환값을 int로 바꿔 준다"
    ],
    "answerIndex": 0,
    "explanation": "찾는 값을 만나는 즉시 return true 하면 그 뒤의 원소는 검사하지 않고 메서드가 종료된다. 따라서 불필요한 반복을 줄여 효율적이며, 끝까지 돌고도 못 찾으면 마지막에 return false 한다."
  },
  {
    "id": "mc-g-40",
    "category": "random-sort",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "로또처럼 1부터 45까지의 정수 중 하나를 무작위로 뽑으려 한다. 빈칸에 들어갈 식으로 알맞은 것은?",
    "choices": [
      "(가)=45, (나)=1",
      "(가)=44, (나)=1",
      "(가)=45, (나)=0",
      "(가)=46, (나)=1",
      "(가)=1, (나)=45"
    ],
    "answerIndex": 0,
    "explanation": "Math.random()은 0.0 이상 1.0 미만의 실수를 반환한다. *45를 하면 0~44.999..., (int) 형변환으로 0~44가 되고, +1을 더하면 1~45가 된다. 따라서 (가)=45, (나)=1이다.",
    "code": "int num = (int)(Math.random() * (가)) + (나);"
  },
  {
    "id": "mc-g-41",
    "category": "random-sort",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "로또 번호를 뽑을 때 같은 번호가 중복되지 않게 하려고 do-while로 재추첨하는 구조다. (가) 조건이 참인 동안 다시 뽑아야 하므로, (가)에 들어갈 의미로 알맞은 것은?",
    "choices": [
      "이미 뽑은 번호 중에 num과 같은 값이 있다(contains가 true이다)",
      "num이 1보다 작다",
      "num이 45보다 크다",
      "뽑은 번호가 6개 미만이다",
      "num이 짝수이다"
    ],
    "answerIndex": 0,
    "explanation": "중복을 막으려면 새로 뽑은 num이 이미 뽑힌 번호들 안에 들어있는 동안(contains가 true인 동안) 계속 다시 뽑아야 한다. 중복이 아니게 되면(contains가 false) do-while을 빠져나와 번호를 확정한다.",
    "code": "int num;\ndo {\n    num = (int)(Math.random() * 45) + 1;\n} while ((가));"
  },
  {
    "id": "mc-g-42",
    "category": "random-sort",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "로또 번호를 채워 넣는 중, 중복 검사를 위한 contains를 다음처럼 작성했다. 채운 개수(count)만큼만 검사해야 하는 이유로 가장 알맞은 것은?",
    "choices": [
      "arr.length까지 검사하면 아직 채우지 않은 칸의 기본값 0과 비교되어 잘못된 중복 판정이 생길 수 있다",
      "arr.length까지 검사하면 ArrayIndexOutOfBoundsException이 발생하기 때문이다",
      "count까지 검사해야 배열이 자동 정렬되기 때문이다",
      "arr.length까지 검사하면 음수가 섞이기 때문이다",
      "count는 항상 arr.length와 같기 때문이다"
    ],
    "answerIndex": 0,
    "explanation": "배열을 한 칸씩 채우는 중에는 아직 안 채운 칸이 기본값 0으로 남아 있다. arr.length 전체를 검사하면 그 0들과도 비교되어 잘못된 중복 판정이 생긴다. 그래서 실제로 채운 개수(count)까지만 검사해야 한다.",
    "code": "static boolean contains(int[] arr, int count, int target) {\n    for (int i = 0; i < count; i++) {\n        if (arr[i] == target) return true;\n    }\n    return false;\n}"
  },
  {
    "id": "mc-g-43",
    "category": "random-sort",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "[1, 2, 3, 4, 5]",
      "[5, 4, 3, 2, 1]",
      "[5, 1, 4, 2, 3]",
      "1 2 3 4 5",
      "[1,2,3,4,5]"
    ],
    "answerIndex": 0,
    "explanation": "Arrays.sort(a)는 배열을 제자리(in-place)에서 오름차순으로 정렬하며 반환값은 void다. 정렬 후 Arrays.toString(a)은 대괄호와 쉼표+공백 형식으로 [1, 2, 3, 4, 5] 처럼 출력한다.",
    "code": "int[] a = {5, 1, 4, 2, 3};\nArrays.sort(a);\nSystem.out.println(Arrays.toString(a));"
  },
  {
    "id": "mc-g-44",
    "category": "random-sort",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "다음 코드는 컴파일 에러가 난다. 그 이유로 알맞은 것은?",
    "choices": [
      "Arrays.sort는 반환형이 void인데 그 결과를 int[] 변수 b에 대입하려 했기 때문이다",
      "Arrays.sort는 매개변수를 두 개 받아야 하기 때문이다",
      "b를 new로 정의하지 않았기 때문이다",
      "Arrays.toString이 int[]를 받지 못하기 때문이다",
      "배열 a의 길이가 홀수이기 때문이다"
    ],
    "answerIndex": 0,
    "explanation": "Arrays.sort(a)는 원본 배열을 제자리에서 정렬할 뿐 반환값이 없다(void). 따라서 int[] b = Arrays.sort(a); 처럼 void 결과를 배열 변수에 대입하면 컴파일 에러가 난다. 정렬 후에는 a 자체를 그대로 사용하면 된다.",
    "code": "int[] a = {3, 1, 2};\nint[] b = Arrays.sort(a);\nSystem.out.println(Arrays.toString(b));"
  },
  {
    "id": "mc-g-45",
    "category": "random-sort",
    "difficulty": "exam",
    "mcType": "algorithm",
    "prompt": "두 배열의 원소 구성이 같은지 판별하는 hasSameElements는 boolean[] used로 이미 매칭된 원소를 표시한다. used 배열을 사용하는 핵심 이유로 가장 알맞은 것은?",
    "choices": [
      "b의 같은 원소를 두 번 이상 매칭하는 것을 막아 중복 개수까지 정확히 비교하기 위해서다",
      "b 배열을 오름차순으로 정렬하기 위해서다",
      "a 배열의 원소를 2배로 만들기 위해서다",
      "배열 길이를 같게 맞추기 위해서다",
      "b 배열의 음수를 제거하기 위해서다"
    ],
    "answerIndex": 0,
    "explanation": "used[j]로 이미 짝지은 b의 원소를 표시해 두면, a의 서로 다른 원소가 b의 같은 자리를 중복 매칭하는 것을 막을 수 있다. 덕분에 {1,1,2}와 {1,2,2}처럼 개수가 다른 경우도 구별하며, 순서가 달라도 구성이 같으면 true가 된다.",
    "code": "static boolean hasSameElements(int[] a, int[] b) {\n    if (a.length != b.length) return false;\n    boolean[] used = new boolean[b.length];\n    for (int i = 0; i < a.length; i++) {\n        boolean found = false;\n        for (int j = 0; j < b.length; j++) {\n            if (!used[j] && a[i] == b[j]) {\n                used[j] = true;\n                found = true;\n                break;\n            }\n        }\n        if (!found) return false;\n    }\n    return true;\n}"
  },
  {
    "id": "mc-g-46",
    "category": "array-2d",
    "difficulty": "easy",
    "mcType": "output",
    "prompt": "다음 코드의 출력 결과는?",
    "choices": [
      "2 3",
      "3 2",
      "6 6",
      "2 2",
      "3 3"
    ],
    "answerIndex": 0,
    "explanation": "2차원 배열에서 a.length는 행(row)의 개수이고, a[i].length는 i번째 행의 열(column) 개수다. 이 배열은 2행 3열이므로 a.length=2, a[0].length=3이 되어 2 3 이 출력된다.",
    "code": "int[][] a = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\nSystem.out.println(a.length + \" \" + a[0].length);"
  },
  {
    "id": "mc-g-47",
    "category": "array-2d",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 중첩 for문의 출력 결과로 알맞은 것은?",
    "choices": [
      "21",
      "12",
      "6",
      "15",
      "9"
    ],
    "answerIndex": 0,
    "explanation": "바깥 for문은 행(a.length=3)을, 안쪽 for문은 각 행의 열(a[i].length=2)을 돈다. 모든 원소 1+2+3+4+5+6을 더하면 21이 되어 21 이 출력된다.",
    "code": "int[][] a = {\n    {1, 2},\n    {3, 4},\n    {5, 6}\n};\nint sum = 0;\nfor (int i = 0; i < a.length; i++) {\n    for (int j = 0; j < a[i].length; j++) {\n        sum += a[i][j];\n    }\n}\nSystem.out.println(sum);"
  },
  {
    "id": "mc-g-48",
    "category": "array-2d",
    "difficulty": "hard",
    "mcType": "completion",
    "prompt": "각 행의 길이가 서로 다른 2차원 배열(가변 배열)의 모든 원소를 빠짐없이 출력하려고 한다. 안쪽 for문의 조건 빈칸 (가)에 들어갈 식으로 알맞은 것은?",
    "choices": [
      "a[i].length",
      "a.length",
      "a[0].length",
      "a[j].length",
      "a.length * a[i].length"
    ],
    "answerIndex": 0,
    "explanation": "행마다 열의 개수가 다른 가변 배열에서는 각 행 i의 실제 길이인 a[i].length를 안쪽 for문의 조건으로 써야 한다. a[0].length(=1)나 a.length(=3)처럼 고정값을 쓰면 일부 원소를 빠뜨리거나 인덱스 범위를 벗어나는 오류가 생긴다.",
    "code": "int[][] a = {\n    {1},\n    {2, 3, 4},\n    {5, 6}\n};\nfor (int i = 0; i < a.length; i++) {\n    for (int j = 0; j < (가); j++) {\n        System.out.print(a[i][j] + \" \");\n    }\n}"
  },
  {
    "id": "mc-g-49",
    "category": "jagged",
    "difficulty": "easy",
    "mcType": "concept",
    "prompt": "다음 코드 실행 직후 배열 a의 상태로 옳은 것은?",
    "choices": [
      "바깥 배열(길이 3)만 생성되고 각 행은 null이다.",
      "3x3 정사각 배열이 0으로 채워진다.",
      "컴파일 오류가 발생한다.",
      "길이가 0인 배열 3개가 생성된다.",
      "각 행의 길이가 자동으로 3이 된다."
    ],
    "answerIndex": 0,
    "explanation": "new int[3][]는 가변 배열(Jagged Array)로, 바깥 배열만 길이 3으로 만들고 각 원소(행)는 참조형이므로 기본값 null이다. 이후 a[0]=new int[1]처럼 행마다 따로 할당해야 한다.",
    "code": "int[][] a = new int[3][];"
  },
  {
    "id": "mc-g-50",
    "category": "jagged",
    "difficulty": "medium",
    "mcType": "output",
    "prompt": "다음 코드의 실행 결과는?",
    "choices": [
      "14",
      "6",
      "9",
      "12",
      "18"
    ],
    "answerIndex": 0,
    "explanation": "가변 배열(Jagged Array)이라 행 길이가 1,2,3이다. 안쪽 루프는 a[i].length번 돌며 매번 a[i].length를 더한다. 행0: 1x1=1, 행1: 2x2=4, 행2: 3x3=9. 합 1+4+9=14.",
    "code": "int[][] a = new int[3][];\na[0] = new int[1];\na[1] = new int[2];\na[2] = new int[3];\nint sum = 0;\nfor (int i = 0; i < a.length; i++)\n    for (int j = 0; j < a[i].length; j++)\n        sum += a[i].length;\nSystem.out.println(sum);"
  },
  {
    "id": "mc-g-51",
    "category": "jagged",
    "difficulty": "hard",
    "mcType": "bug",
    "prompt": "다음 코드를 실행하면 어떤 일이 발생하는가?",
    "choices": [
      "0을 출력한 뒤 두 번째 줄에서 NullPointerException이 발생한다.",
      "0을 두 번 출력한다.",
      "첫 줄에서 바로 NullPointerException이 발생한다.",
      "두 줄 모두 ArrayIndexOutOfBoundsException이 발생한다.",
      "컴파일 오류가 발생한다."
    ],
    "answerIndex": 0,
    "explanation": "a[0]은 new int[1]로 할당되어 a[0][0]은 0을 출력한다. 그러나 a[1]은 null이므로 a[1][0] 접근 시 null을 역참조하여 NullPointerException이 발생한다. 가변 배열에서 미할당 행 접근의 전형적 오류다.",
    "code": "int[][] a = new int[3][];\na[0] = new int[1];\nSystem.out.println(a[0][0]);\nSystem.out.println(a[1][0]);"
  },
  {
    "id": "mc-g-52",
    "category": "jagged",
    "difficulty": "medium",
    "mcType": "completion",
    "prompt": "1부터 시작해 i행에 i+1개의 원소를 갖는 삼각형 가변 배열(Jagged Array)을 만들려 한다. 빈칸 (가)에 들어갈 코드로 옳은 것은?",
    "choices": [
      "new int[i + 1]",
      "new int[4]",
      "new int[i]",
      "new int[][i + 1]",
      "new int[i - 1]"
    ],
    "answerIndex": 0,
    "explanation": "i행이 i+1개의 원소를 가져야 하므로 new int[i+1]이 맞다. new int[i]는 0행 길이가 0이 되어 틀리고, new int[4]는 모든 행이 같은 길이가 되어 삼각형이 아니다.",
    "code": "int[][] tri = new int[4][];\nint v = 1;\nfor (int i = 0; i < 4; i++) {\n    tri[i] = /* (가) */;\n    for (int j = 0; j < tri[i].length; j++)\n        tri[i][j] = v++;\n}"
  },
  {
    "id": "mc-g-53",
    "category": "jagged",
    "difficulty": "exam",
    "mcType": "output",
    "prompt": "다음 코드의 출력은?",
    "choices": [
      "10",
      "21",
      "6",
      "11",
      "9"
    ],
    "answerIndex": 0,
    "explanation": "각 행의 마지막 원소(row[row.length-1])를 더한다. 행별 마지막 값은 1, 3, 6이므로 합은 1+3+6=10이다. 향상된 for문으로 각 행 길이가 다른 가변 배열(Jagged Array)을 순회한다.",
    "code": "int[][] a = { {1}, {2, 3}, {4, 5, 6} };\nint total = 0;\nfor (int[] row : a)\n    total += row[row.length - 1];\nSystem.out.println(total);"
  },
  {
    "id": "mc-g-54",
    "category": "applications",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "지뢰찾기에서 8방향 이웃을 탐색할 때 dr, dc가 모두 0인 경우 continue로 건너뛰는 이유로 가장 적절한 것은?",
    "choices": [
      "(dr,dc)=(0,0)은 자기 자신이므로 이웃 계산에서 제외해야 하기 때문",
      "(0,0)에서 배열 인덱스가 음수가 되기 때문",
      "(0,0)일 때만 경계를 벗어나기 때문",
      "(0,0)은 항상 지뢰이기 때문",
      "continue가 없으면 컴파일 오류가 나기 때문"
    ],
    "answerIndex": 0,
    "explanation": "dr,dc∈{-1,0,1}의 모든 조합 9개 중 (0,0)은 현재 칸 자신을 가리킨다. 이웃 지뢰 수를 세는 것이므로 자기 자신은 세면 안 되어 continue로 제외한다."
  },
  {
    "id": "mc-g-55",
    "category": "applications",
    "difficulty": "hard",
    "mcType": "algorithm",
    "prompt": "지뢰찾기에서 어떤 칸 주변 지뢰 수 count를 문자로 출력하려고 (char)('0' + count)를 사용한다. count가 4일 때 출력 문자와 그 코드값으로 옳은 것은?",
    "choices": [
      "'4' (코드값 52)",
      "'4' (코드값 4)",
      "'5' (코드값 53)",
      "'@' (코드값 64)",
      "'3' (코드값 51)"
    ],
    "answerIndex": 0,
    "explanation": "'0'의 아스키 코드값은 48이다. '0'+4 = 48+4 = 52이고, 52는 문자 '4'에 해당한다. 따라서 (char)('0'+count)는 숫자 count를 그 자릿수 문자로 변환한다."
  },
  {
    "id": "mc-g-56",
    "category": "applications",
    "difficulty": "exam",
    "mcType": "bug",
    "prompt": "다음은 지뢰찾기의 이웃 지뢰 수 계산 코드다. 경계 안에서 정상 동작하도록 빈칸의 조건이 필요하다. 빈칸 조건이 누락되면 발생하는 문제로 옳은 것은?",
    "choices": [
      "가장자리 칸 처리 시 인덱스가 배열 범위를 벗어나 ArrayIndexOutOfBoundsException이 발생한다.",
      "항상 count가 8이 된다.",
      "NullPointerException이 발생한다.",
      "무한 루프에 빠진다.",
      "컴파일 오류가 발생한다."
    ],
    "answerIndex": 0,
    "explanation": "경계검사(nr,nc가 0..R-1, 0..C-1 범위인지)가 없으면 모서리/가장자리 칸에서 nr 또는 nc가 -1이거나 R/C 이상이 되어 board[nr][nc] 접근 시 ArrayIndexOutOfBoundsException이 발생한다.",
    "code": "for (int dr = -1; dr <= 1; dr++)\n    for (int dc = -1; dc <= 1; dc++) {\n        if (dr == 0 && dc == 0) continue;\n        int nr = r + dr, nc = c + dc;\n        // if (nr<0||nr>=R||nc<0||nc>=C) continue;  <- 누락\n        if (board[nr][nc] == 1) count++;\n    }"
  },
  {
    "id": "mc-g-57",
    "category": "applications",
    "difficulty": "exam",
    "mcType": "algorithm",
    "prompt": "홀수 마방진(Siamese 방법)에서 다음 수를 놓을 위치를 계산할 때 nextRow = (row - 1 + n) % n 처럼 +n을 더하는 이유로 옳은 것은?",
    "choices": [
      "row-1이 -1이 될 때 음수 인덱스를 방지하고 마지막 행(n-1)으로 순환시키기 위해",
      "행 인덱스를 항상 1 증가시키기 위해",
      "n이 짝수일 때만 동작하게 하기 위해",
      "나눗셈 오차를 줄이기 위해",
      "중앙 열을 계산하기 위해"
    ],
    "answerIndex": 0,
    "explanation": "Siamese 방법은 오른쪽 위 대각선으로 이동한다. row-1이 -1이 되면 위로 넘쳐 음수가 되는데, +n 후 %n을 하면 (-1+n)%n = n-1이 되어 맨 아래 행으로 안전히 순환(wrap-around)된다."
  },
  {
    "id": "mc-g-58",
    "category": "applications",
    "difficulty": "hard",
    "mcType": "concept",
    "prompt": "홀수 마방진(Siamese 방법)의 시작 위치로 옳은 것은? (n은 홀수, 인덱스는 0-based)",
    "choices": [
      "row=0, col=n/2 (맨 윗줄의 가운데 칸)",
      "row=n/2, col=0 (가운데 줄의 맨 왼쪽)",
      "row=0, col=0 (왼쪽 위 모서리)",
      "row=n-1, col=n-1 (오른쪽 아래 모서리)",
      "row=n/2, col=n/2 (정중앙)"
    ],
    "answerIndex": 0,
    "explanation": "Siamese 방법은 1을 맨 윗줄(row=0)의 가운데 열(col=n/2)에 놓고 시작한다. 이후 (row-1+n)%n, (col+1)%n으로 이동하며, 칸이 차 있으면 row=(row+1)%n으로 한 칸 아래로 내려간다."
  },
  {
    "id": "mc-g-59",
    "category": "applications",
    "difficulty": "exam",
    "mcType": "algorithm",
    "prompt": "행렬을 시계방향 90도 회전할 때 '전치(Transpose) 후 각 행 좌우 반전' 방법을 쓴다. 좌표 (r, c)의 원소는 최종적으로 어느 위치로 가는가? (n x n, 0-based)",
    "choices": [
      "(c, n-1-r)",
      "(n-1-c, r)",
      "(r, n-1-c)",
      "(c, r)",
      "(n-1-r, c)"
    ],
    "answerIndex": 0,
    "explanation": "전치(Transpose)로 (r,c)→(c,r)로 가고, 이어 각 행을 좌우 반전하면 열 인덱스가 r→n-1-r이 되어 (c,r)→(c,n-1-r)이 된다. 따라서 시계방향 90도 회전은 (r,c)→(c,n-1-r)이다."
  },
  {
    "id": "mc-g-60",
    "category": "applications",
    "difficulty": "hard",
    "mcType": "completion",
    "prompt": "다음은 정사각 행렬의 제자리 전치(Transpose) 코드다. 빈칸 (가)에 들어갈 안쪽 루프 시작값으로 옳은 것은? (중복 swap 방지)",
    "choices": [
      "row + 1",
      "0",
      "row",
      "row - 1",
      "col + 1"
    ],
    "answerIndex": 0,
    "explanation": "전치는 m[row][col]과 m[col][row]를 교환한다. col을 0부터 돌면 각 쌍을 두 번 swap해 원상복귀되고, row일 때는 대각선(row==col)을 불필요하게 자기 자신과 교환한다. col=row+1부터 시작하면 상삼각 부분만 한 번씩 교환되어 올바르게 전치된다.",
    "code": "for (int row = 0; row < n; row++)\n    for (int col = /* (가) */; col < n; col++) {\n        int tmp = m[row][col];\n        m[row][col] = m[col][row];\n        m[col][row] = tmp;\n    }"
  },
  {
    "id": "mc-g-61",
    "category": "applications",
    "difficulty": "exam",
    "mcType": "algorithm",
    "prompt": "가우스-조던 소거법에서 각 단계마다 해당 열에서 절댓값이 가장 큰 행을 골라 현재 행과 교환하는 '부분 피벗팅(Partial Pivoting)'을 사용하는 주된 이유는?",
    "choices": [
      "작은 값으로 나눌 때 커지는 반올림 오차(수치 불안정)를 줄이기 위해",
      "행의 개수를 줄이기 위해",
      "항상 역행렬을 존재하게 만들기 위해",
      "정수 연산만 사용하기 위해",
      "행렬을 대칭으로 만들기 위해"
    ],
    "answerIndex": 0,
    "explanation": "피벗 값이 작으면 그 값으로 나누는 과정에서 부동소수점 반올림 오차가 크게 증폭된다. 부분 피벗팅(Partial Pivoting)은 해당 열에서 절댓값 최대인 행을 피벗으로 선택해 수치적 안정성을 높이고 오차를 줄인다."
  },
  {
    "id": "mc-g-62",
    "category": "applications",
    "difficulty": "hard",
    "mcType": "concept",
    "prompt": "가우스-조던 소거법으로 역행렬을 구하는 과정에서, 부분 피벗팅 후에도 피벗의 절댓값이 1e-7보다 작으면 어떻게 처리하는 것이 적절한가?",
    "choices": [
      "특이행렬(역행렬이 없는 행렬)로 판단하고 null을 반환한다.",
      "피벗을 1로 강제 설정하고 계속 진행한다.",
      "그 행을 삭제하고 행렬 크기를 줄인다.",
      "피벗에 1e-7을 더해 0이 아니게 만든다.",
      "오류 없이 정상적으로 역행렬을 계산할 수 있다."
    ],
    "answerIndex": 0,
    "explanation": "피벗의 절댓값이 임계값(1e-7) 미만이면 사실상 0으로 간주된다. 이는 행렬이 특이(singular)하여 역행렬이 존재하지 않음을 뜻하므로, 더 진행하면 0으로 나누게 되어 null을 반환해 역행렬 없음을 알린다."
  },
  {
    "id": "mc-g-63",
    "category": "applications",
    "difficulty": "medium",
    "mcType": "concept",
    "prompt": "가우스-조던 소거법에서 첨가행렬(augmented matrix)을 [A|I] 형태로 만들어 소거를 수행하면 최종 결과의 오른쪽 부분에는 무엇이 들어 있는가?",
    "choices": [
      "A의 역행렬 A⁻¹",
      "단위행렬 I 그대로",
      "A의 전치행렬 Aᵀ",
      "연립방정식의 해 벡터",
      "A의 행렬식 값"
    ],
    "answerIndex": 0,
    "explanation": "[A|I]에서 왼쪽 A를 단위행렬 I로 만드는 행연산을 똑같이 오른쪽 I에 적용하면, 왼쪽이 I가 될 때 오른쪽은 A의 역행렬 A⁻¹이 된다. 반면 [A|b] 형태로 풀면 오른쪽에 연립방정식의 해가 나온다."
  },
  {
    "id": "mc-g-64",
    "category": "applications",
    "difficulty": "exam",
    "mcType": "output",
    "prompt": "다음은 3x3 행렬을 시계방향 90도 회전하는 코드의 일부다. 입력 m이 {{1,2,3},{4,5,6},{7,8,9}}일 때 회전 결과의 첫 번째 행(result[0])은?",
    "choices": [
      "{7, 4, 1}",
      "{1, 2, 3}",
      "{1, 4, 7}",
      "{3, 6, 9}",
      "{9, 8, 7}"
    ],
    "answerIndex": 0,
    "explanation": "시계방향 90도 회전에서 (r,c)→(c,n-1-r)이다. result[0]은 c=0인 원소들의 모음이다. m[r][0]의 값 1,4,7이 각각 result[0][2],result[0][1],result[0][0]로 가므로 result[0]={7,4,1}이다. 즉 원본 첫 열이 거꾸로 첫 행이 된다.",
    "code": "int[][] result = new int[3][3];\nfor (int r = 0; r < 3; r++)\n    for (int c = 0; c < 3; c++)\n        result[c][3 - 1 - r] = m[r][c];"
  }
];

export const GEN_OUTPUT: OutputQuestion[] = [
  {
    "id": "out-g-1",
    "category": "copy",
    "difficulty": "easy",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 100;\nSystem.out.println(a[0]);",
    "expectedOutput": "100",
    "explanation": "int[] b = a;는 주소만 복사하는 얕은 복사이다. b와 a는 같은 배열을 가리키므로 b[0]=100으로 바꾸면 a[0]도 100이 된다."
  },
  {
    "id": "out-g-2",
    "category": "copy",
    "difficulty": "easy",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] a = {5, 6, 7};\nint[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}\nc[0] = 99;\nSystem.out.println(a[0]);",
    "expectedOutput": "5",
    "explanation": "new로 새 배열을 만들고 for문으로 원소를 하나씩 복사한 깊은 복사이다. c와 a는 서로 다른 배열이므로 c[0]을 99로 바꿔도 a[0]은 그대로 5이다."
  },
  {
    "id": "out-g-3",
    "category": "copy",
    "difficulty": "medium",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] a = {1, 2, 3};\nint[] b = a;\nb[1] = 20;\nSystem.out.println(a[0] + a[1] + a[2]);",
    "expectedOutput": "24",
    "explanation": "얕은 복사로 a와 b는 같은 배열을 가리킨다. b[1]=20으로 바꾸면 a[1]도 20이 되어 합은 1+20+3=24이다."
  },
  {
    "id": "out-g-4",
    "category": "copy",
    "difficulty": "medium",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] a = {10, 20, 30};\nint[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}\nc[1] = 200;\nSystem.out.println(a[1]);\nSystem.out.println(c[1]);",
    "expectedOutput": "20\n200",
    "explanation": "깊은 복사이므로 c와 a는 독립적이다. c[1]=200은 c에만 영향을 주어 a[1]은 20, c[1]은 200으로 서로 다르게 출력된다."
  },
  {
    "id": "out-g-5",
    "category": "copy",
    "difficulty": "hard",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] a = {2, 4, 6};\nint[] b = a;\nint[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}\nb[0] = 100;\nc[2] = 600;\nSystem.out.println(a[0] + \" \" + a[2]);",
    "expectedOutput": "100 6",
    "explanation": "b는 얕은 복사라 b[0]=100이 a[0]도 100으로 바꾼다. c는 깊은 복사라 c[2]=600은 a[2]에 영향이 없어 a[2]는 6 그대로이다. 따라서 a[0]=100, a[2]=6이다."
  },
  {
    "id": "out-g-6",
    "category": "copy",
    "difficulty": "exam",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] a = {1, 2, 3, 4};\nint[] b = a;\nint[] c = new int[a.length];\nfor (int i = 0; i < a.length; i++) {\n    c[i] = a[i];\n}\na[3] = 40;\nSystem.out.println(b[3]);\nSystem.out.println(c[3]);",
    "expectedOutput": "40\n4",
    "explanation": "b는 a와 같은 배열을 가리키므로 a[3]=40으로 바꾸면 b[3]도 40이다. c는 깊은 복사 시점의 값을 복사했고 독립적이므로 c[3]은 원래 값 4 그대로이다."
  },
  {
    "id": "out-g-7",
    "category": "copy-2d",
    "difficulty": "medium",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[][] array = {{1, 2}, {3, 4}};\nint[][] copied = new int[array.length][];\nfor (int r = 0; r < array.length; r++) {\n    copied[r] = array[r];\n}\ncopied[0][0] = 99;\nSystem.out.println(array[0][0]);",
    "expectedOutput": "99",
    "explanation": "copied[r]=array[r]는 행(안쪽 배열)의 주소만 복사하는 얕은 복사이다. copied[0]과 array[0]은 같은 행 배열을 가리키므로 copied[0][0]=99로 바꾸면 array[0][0]도 99가 된다."
  },
  {
    "id": "out-g-8",
    "category": "copy-2d",
    "difficulty": "hard",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[][] array = {{1, 2, 3}, {4, 5, 6}};\nint[][] copied = new int[array.length][];\nfor (int r = 0; r < array.length; r++) {\n    copied[r] = array[r];\n}\ncopied[1][2] = 60;\nSystem.out.println(array[1][2]);\nSystem.out.println(copied[1][2]);",
    "expectedOutput": "60\n60",
    "explanation": "행 단위 얕은 복사이므로 copied[1]과 array[1]은 같은 배열을 가리킨다. copied[1][2]=60으로 바꾸면 array[1][2]도 60이 되어 둘 다 60으로 출력된다."
  },
  {
    "id": "out-g-9",
    "category": "copy-2d",
    "difficulty": "exam",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[][] array = {{1, 2}, {3, 4}};\nint[][] deep = new int[array.length][];\nfor (int r = 0; r < array.length; r++) {\n    deep[r] = new int[array[r].length];\n    for (int col = 0; col < array[r].length; col++) {\n        deep[r][col] = array[r][col];\n    }\n}\ndeep[0][0] = 99;\nSystem.out.println(array[0][0]);\nSystem.out.println(deep[0][0]);",
    "expectedOutput": "1\n99",
    "explanation": "각 행마다 new int[]로 새 배열을 만들고 원소를 하나씩 복사한 2차원 깊은 복사이다. deep과 array는 완전히 독립적이므로 deep[0][0]=99는 array에 영향이 없어 array[0][0]은 1, deep[0][0]은 99이다."
  },
  {
    "id": "out-g-10",
    "category": "methods",
    "difficulty": "easy",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {1, 2, 3};\nfor (int i = 0; i < arr.length; i++) {\n    arr[i] *= 2;\n}\nSystem.out.println(java.util.Arrays.toString(arr));",
    "expectedOutput": "[2, 4, 6]",
    "explanation": "doubleArray 동작으로 각 원소에 2를 곱하면 {2, 4, 6}이 된다. Arrays.toString은 대괄호 안에 쉼표와 공백으로 구분해 [2, 4, 6] 형식으로 출력한다."
  },
  {
    "id": "out-g-11",
    "category": "methods",
    "difficulty": "medium",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {3, 1, 2};\njava.util.Arrays.sort(arr);\nint max = arr[arr.length - 1];\nint min = arr[0];\nint[] result = new int[]{max, min};\nSystem.out.println(java.util.Arrays.toString(result));",
    "expectedOutput": "[3, 1]",
    "explanation": "Arrays.sort로 오름차순 정렬하면 {1, 2, 3}이 된다. max는 마지막 원소 3, min은 첫 원소 1이며 new int[]{max, min}는 {3, 1}이다. 따라서 [3, 1]로 출력된다."
  },
  {
    "id": "out-g-12",
    "category": "methods",
    "difficulty": "medium",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {5, 10, 15};\nint sum = 0;\nfor (int i = 0; i < arr.length; i++) {\n    sum += arr[i];\n}\nSystem.out.print(sum);\nSystem.out.print(\" \");\nSystem.out.println(arr.length);",
    "expectedOutput": "30 3",
    "explanation": "sum은 5+10+15=30이다. System.out.print는 줄바꿈 없이 출력하므로 30, 공백, 3이 한 줄에 이어져 30 3이 된다. 배열 길이는 3이다."
  },
  {
    "id": "out-g-13",
    "category": "methods",
    "difficulty": "hard",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {4, 2, 8, 6};\njava.util.Arrays.sort(arr);\nint[] mm = new int[]{arr[arr.length - 1], arr[0]};\nSystem.out.println(\"max=\" + mm[0]);\nSystem.out.println(\"min=\" + mm[1]);",
    "expectedOutput": "max=8\nmin=2",
    "explanation": "정렬하면 {2, 4, 6, 8}이다. mm[0]은 마지막 원소(최댓값) 8, mm[1]은 첫 원소(최솟값) 2이다. println으로 각각 줄을 바꿔 max=8, min=2를 출력한다."
  },
  {
    "id": "out-g-14",
    "category": "methods",
    "difficulty": "exam",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {1, 2, 3};\nfor (int i = 0; i < arr.length; i++) {\n    arr[i] *= 2;\n}\njava.util.Arrays.sort(arr);\nint max = arr[arr.length - 1];\nint min = arr[0];\nSystem.out.println(java.util.Arrays.toString(arr));\nSystem.out.println(max + min);",
    "expectedOutput": "[2, 4, 6]\n8",
    "explanation": "각 원소를 2배 하면 {2, 4, 6}이고 정렬해도 이미 오름차순이라 그대로다. Arrays.toString은 [2, 4, 6]을 출력한다. max=6, min=2이므로 max+min은 8이다."
  },
  {
    "id": "out-g-15",
    "category": "random-sort",
    "difficulty": "medium",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {7, 3, 5, 1, 9};\njava.util.Arrays.sort(arr);\nSystem.out.println(java.util.Arrays.toString(arr));",
    "expectedOutput": "[1, 3, 5, 7, 9]",
    "explanation": "섞여 있던 배열을 Arrays.sort로 정렬하면 오름차순이 된다. 입력 순서와 무관하게 정렬 결과는 항상 {1, 3, 5, 7, 9}로 결정적이다."
  },
  {
    "id": "out-g-16",
    "category": "random-sort",
    "difficulty": "hard",
    "prompt": "다음 코드의 출력을 예측하라.",
    "code": "int[] arr = {8, 2, 6, 4};\njava.util.Arrays.sort(arr);\nSystem.out.println(arr[0] + \", \" + arr[arr.length - 1]);",
    "expectedOutput": "2, 8",
    "explanation": "정렬 후 배열은 {2, 4, 6, 8}이 된다. arr[0]은 최솟값 2, 마지막 원소 arr[3]은 최댓값 8이므로 2, 8로 출력된다. 입력이 섞여 있어도 정렬 결과는 결정적이다."
  }
];

export const GEN_DEBUG: DebuggingQuestion[] = [
  {
    "id": "dbg-g-1",
    "category": "decl-def",
    "difficulty": "easy",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a;\n    a[0] = 1;\n    System.out.println(a[0]);\n  }\n}",
    "errorType": "runtime",
    "description": "배열을 선언만 하고 정의(생성)하지 않은 상태에서 a[0]에 값을 넣으려 한다.",
    "fix": "int[] a; 다음에 a = new int[3]; 처럼 배열을 먼저 생성한 뒤 a[0]=1; 을 실행한다.",
    "explanation": "int[] a;는 선언만 한 상태라 a는 null이다. null인 배열의 칸에 접근하면 가리킬 배열이 없으므로 실행 시 NullPointerException(런타임 오류)이 발생한다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-2",
    "category": "decl-def",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a;\n    a = {1, 2, 3};\n    System.out.println(a[0]);\n  }\n}",
    "errorType": "compile",
    "description": "이미 선언된 변수 a에 중괄호 단축형 {1,2,3}으로 대입하고 있다.",
    "fix": "a = new int[]{1, 2, 3}; 형태로 고친다.",
    "explanation": "중괄호 단축형 {1,2,3}은 선언과 동시에 초기화할 때(int[] a = {1,2,3};)만 허용된다. 선언 이후 따로 대입할 때는 반드시 new int[]{...} 형태를 써야 하므로 컴파일 에러가 난다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-3",
    "category": "concept",
    "difficulty": "easy",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3, 4, 5};\n    int n = a.length();\n    System.out.println(n);\n  }\n}",
    "errorType": "compile",
    "description": "배열 길이를 구할 때 a.length() 처럼 괄호를 붙여 호출하고 있다.",
    "fix": "괄호를 빼고 int n = a.length; 으로 고친다.",
    "explanation": "length는 메서드가 아니라 배열에 자동 생성되는 상수 필드이다. 필드에 괄호를 붙여 호출하면 메서드 호출로 해석되는데 그런 메서드가 없으므로 컴파일 에러가 난다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-4",
    "category": "decl-def",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = new int[3];\n    a[3] = 10;\n    System.out.println(a[3]);\n  }\n}",
    "errorType": "runtime",
    "description": "길이 3인 배열에서 인덱스 3에 접근하고 있다.",
    "fix": "마지막 칸은 a[2]이므로 a[2] = 10; 처럼 유효한 인덱스(0~2)를 사용한다.",
    "explanation": "길이가 3인 배열의 유효한 인덱스는 0,1,2이다. 인덱스 3은 범위를 벗어나므로 실행 시 ArrayIndexOutOfBoundsException(런타임 오류)이 발생한다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-5",
    "category": "methods",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  static int getMax(int[] arr) {\n    int max = 0;\n    for (int i = 0; i < arr.length; i++) {\n      if (arr[i] > max) max = arr[i];\n    }\n    return max;\n  }\n  public static void main(String[] args) {\n    int[] a = {-5, -2, -9, -1};\n    System.out.println(getMax(a));\n  }\n}",
    "errorType": "logic",
    "description": "최댓값 변수 max를 0으로 초기화해서 모든 원소가 음수일 때 잘못된 결과(0)가 나온다.",
    "fix": "max를 0이 아니라 arr[0]으로 초기화한다(int max = arr[0];).",
    "explanation": "모든 원소가 음수이면 어떤 원소도 0보다 크지 않아 max가 0에서 바뀌지 않는다. 그러면 배열에 없는 값 0이 최댓값으로 반환되는 논리 오류가 생긴다. 첫 원소로 초기화하면 실제 최댓값이 구해진다.",
    "buggyLine": 3
  },
  {
    "id": "dbg-g-6",
    "category": "methods",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  static void doubleArray(int[] arr) {\n    for (int v : arr) {\n      v *= 2;\n    }\n  }\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    doubleArray(a);\n    System.out.println(a[0] + \" \" + a[1] + \" \" + a[2]);\n  }\n}",
    "errorType": "logic",
    "description": "향상된 for문(for-each)의 지역 변수 v에 2를 곱해서 원본 배열이 바뀌지 않는다.",
    "fix": "인덱스 for문으로 바꿔 arr[i] *= 2; 처럼 원소에 직접 대입한다.",
    "explanation": "for-each의 v는 각 원소를 복사한 지역 변수일 뿐이라, v를 바꿔도 배열 칸 자체는 변하지 않는다. 결과는 그대로 1 2 3이 되는 논리 오류이다. 원본을 바꾸려면 arr[i]에 직접 대입해야 한다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-7",
    "category": "methods",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  static int[] sumArrays(int[] x, int[] y) {\n    int[] r = new int[x.length];\n    for (int i = 0; i < x.length; i++) {\n      r[i] = x[i] + y[i];\n    }\n    return r;\n  }\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3, 4};\n    int[] b = {10, 20};\n    int[] c = sumArrays(a, b);\n    System.out.println(c[0]);\n  }\n}",
    "errorType": "runtime",
    "description": "두 배열의 길이가 달라(x는 4, y는 2) y[i]를 읽다가 범위를 벗어난다.",
    "fix": "두 배열 길이가 같은지 먼저 검사하거나, Math.min(x.length, y.length)까지만 반복한다.",
    "explanation": "반복은 x.length(4)까지 도는데 y는 길이가 2뿐이라 i가 2가 되는 순간 y[2]는 범위를 벗어난다. 그래서 실행 중 ArrayIndexOutOfBoundsException(런타임 오류)이 발생한다.",
    "buggyLine": 5
  },
  {
    "id": "dbg-g-8",
    "category": "random-sort",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "import java.util.Random;\npublic class Main {\n  public static void main(String[] args) {\n    Random rnd = new Random();\n    int[] a = new int[5];\n    int count = 0;\n    while (count < 5) {\n      int num = rnd.nextInt(10);\n      boolean dup = false;\n      for (int i = 0; i < count; i++) {\n        if (a[i] == num) dup = true;\n      }\n      if (!dup) {\n        a[count] = num;\n        count++;\n      }\n    }\n  }\n}",
    "errorType": "none",
    "description": "while문으로 중복을 검사하며 채우되, 채운 개수(count)까지만 중복 비교하므로 미채운 0칸과 비교하지 않는다.",
    "fix": "고칠 필요가 없다. 정상적으로 중복 없는 난수 5개를 만든다.",
    "explanation": "중복 검사를 a[i](i<count)까지만 하므로 아직 채우지 않은 0칸과 비교되지 않는다. dup가 false일 때만 저장하므로 중복 없이 올바르게 채워진다. 따라서 오류가 없다."
  },
  {
    "id": "dbg-g-9",
    "category": "random-sort",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "import java.util.Random;\npublic class Main {\n  public static void main(String[] args) {\n    Random rnd = new Random();\n    int[] a = new int[5];\n    for (int i = 0; i < 5; i++) {\n      int num = 0;\n      while (contains(a, num)) {\n        num = rnd.nextInt(10);\n      }\n      a[i] = num;\n    }\n  }\n  static boolean contains(int[] arr, int v) {\n    for (int i = 0; i < arr.length; i++) {\n      if (arr[i] == v) return true;\n    }\n    return false;\n  }\n}",
    "errorType": "logic",
    "description": "num을 0으로 초기화하고 while로 검사하는데, 첫 칸에서 0은 중복이 아니라고 판단되어 0이 그대로 저장될 수 있다.",
    "fix": "do-while로 바꿔 최소 한 번은 난수를 뽑게 하고, contains는 채운 칸까지만 검사한다.",
    "explanation": "num=0으로 시작하면 처음엔 배열이 비어 있어 contains가 false라 while을 건너뛰고 0이 저장된다. 초깃값 0이 의도치 않게 들어가는 논리 오류이다. do-while을 쓰면 반드시 한 번은 난수를 뽑아 이 문제를 막는다.",
    "buggyLine": 7
  },
  {
    "id": "dbg-g-10",
    "category": "random-sort",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  static boolean contains(int[] arr, int v) {\n    for (int i = 0; i < arr.length; i++) {\n      if (arr[i] == v) return true;\n    }\n    return false;\n  }\n  public static void main(String[] args) {\n    int[] a = new int[5];\n    a[0] = 3;\n    a[1] = 7;\n    System.out.println(contains(a, 0));\n  }\n}",
    "errorType": "logic",
    "description": "contains가 arr.length(5)까지 검사해서 아직 채우지 않아 0인 칸까지 비교하므로 0을 잘못 포함으로 판정한다.",
    "fix": "실제로 채운 개수만큼만 검사하도록 검사 범위(예: count)를 인자로 받아 그 범위까지만 반복한다.",
    "explanation": "new int[5]는 미채운 칸이 0으로 초기화되어 있다. 전체 길이까지 검사하면 0인 빈 칸 때문에 0이 들어있다고 잘못 판단하는 논리 오류가 난다(true 반환). 채운 칸까지만 검사해야 한다.",
    "buggyLine": 3
  },
  {
    "id": "dbg-g-11",
    "category": "decl-def",
    "difficulty": "easy",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = new int[5];\n    for (int i = 0; i <= a.length; i++) {\n      a[i] = i;\n    }\n  }\n}",
    "errorType": "runtime",
    "description": "반복 조건이 i <= a.length라서 마지막에 인덱스 5에 접근한다.",
    "fix": "조건을 i < a.length로 고친다.",
    "explanation": "길이 5인 배열의 유효 인덱스는 0~4이다. i <= a.length는 i가 5일 때도 실행되어 a[5]에 접근하므로 ArrayIndexOutOfBoundsException(런타임 오류)이 난다. 부등호를 <로 바꿔야 한다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-12",
    "category": "concept",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    int[] b = a;\n    b[0] = 99;\n    System.out.println(a[0]);\n  }\n}",
    "errorType": "logic",
    "description": "int[] b = a;가 깊은 복사처럼 보이지만 실제로는 주소만 복사하는 얕은 복사라 b를 바꾸면 a도 바뀐다.",
    "fix": "독립된 복사가 필요하면 b = new int[a.length]; 후 for문으로 원소를 하나씩 복사한다(또는 a.clone()).",
    "explanation": "배열은 참조형이라 b=a는 주소만 복사하는 얕은 복사이다. a와 b는 같은 배열을 가리키므로 b[0]=99를 하면 a[0]도 99가 된다. 원본을 지키려면 깊은 복사를 해야 한다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-13",
    "category": "methods",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  static int sum(int[] arr) {\n    int total;\n    for (int i = 0; i < arr.length; i++) {\n      total += arr[i];\n    }\n    return total;\n  }\n  public static void main(String[] args) {\n    int[] a = {1, 2, 3};\n    System.out.println(sum(a));\n  }\n}",
    "errorType": "compile",
    "description": "지역 변수 total을 초기화하지 않고 total += arr[i]에서 사용하고 있다.",
    "fix": "int total = 0; 으로 초기화한다.",
    "explanation": "지역 변수는 배열 칸과 달리 자동 초기화되지 않는다. 초기화되지 않은 total을 += 연산으로 읽으면 컴파일러가 '초기화되지 않았을 수 있는 변수'로 컴파일 에러를 낸다.",
    "buggyLine": 5
  },
  {
    "id": "dbg-g-14",
    "category": "random-sort",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {5, 2, 8, 1, 9};\n    for (int i = 0; i < a.length - 1; i++) {\n      for (int j = 0; j < a.length - 1 - i; j++) {\n        if (a[j] < a[j + 1]) {\n          int t = a[j];\n          a[j] = a[j + 1];\n          a[j + 1] = t;\n        }\n      }\n    }\n    System.out.println(a[0]);\n  }\n}",
    "errorType": "none",
    "description": "버블 정렬로 내림차순 정렬을 수행하며, 비교/교환과 인덱스 범위가 모두 올바르다.",
    "fix": "고칠 필요가 없다. a[0]에는 최댓값 9가 들어간다.",
    "explanation": "a[j] < a[j+1]일 때 교환하므로 큰 값이 앞으로 가는 내림차순 정렬이다. 안쪽 j 범위가 length-1-i까지라 j+1도 항상 유효하다. 범위 초과나 논리 오류가 없으므로 정상 동작한다(출력 9)."
  },
  {
    "id": "dbg-g-15",
    "category": "random-sort",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = {5, 2, 8, 1};\n    for (int i = 0; i < a.length - 1; i++) {\n      for (int j = 0; j < a.length - i; j++) {\n        if (a[j] > a[j + 1]) {\n          int t = a[j];\n          a[j] = a[j + 1];\n          a[j + 1] = t;\n        }\n      }\n    }\n  }\n}",
    "errorType": "runtime",
    "description": "버블 정렬 안쪽 반복 범위를 a.length - i까지로 두어 a[j + 1]이 범위를 벗어난다.",
    "fix": "안쪽 조건을 j < a.length - 1 - i로 고친다.",
    "explanation": "안쪽 반복 조건이 a.length - i이면 j가 마지막일 때 a[j+1]이 배열 끝을 넘어선다. 그래서 ArrayIndexOutOfBoundsException(런타임 오류)이 난다. 비교에 j+1을 쓰므로 -1을 더해 j < a.length-1-i로 줄여야 한다.",
    "buggyLine": 5
  },
  {
    "id": "dbg-g-16",
    "category": "concept",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "public class Main {\n  public static void main(String[] args) {\n    int[] a = new int[3];\n    a[0] = 1; a[1] = 2; a[2] = 3;\n    if (a == new int[]{1, 2, 3}) {\n      System.out.println(\"same\");\n    } else {\n      System.out.println(\"diff\");\n    }\n  }\n}",
    "errorType": "logic",
    "description": "== 로 두 배열을 비교해서 원소 값이 같아도 항상 diff가 출력된다.",
    "fix": "원소 값을 비교하려면 for문으로 각 칸을 비교하거나 java.util.Arrays.equals(a, b)를 사용한다.",
    "explanation": "배열은 참조형이라 ==는 값이 아니라 주소(참조)를 비교한다. 두 배열은 서로 다른 객체라 주소가 달라 원소 값이 같아도 false가 되어 diff가 출력되는 논리 오류이다. 값 비교는 Arrays.equals를 써야 한다.",
    "buggyLine": 5
  },
  {
    "id": "dbg-g-17",
    "category": "copy-2d",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] arr = {{1,2},{3,4}};\nint[][] copied = new int[arr.length][];\nfor (int r = 0; r < arr.length; r++) {\n    copied[r] = arr[r];\n}\ncopied[0][0] = 99;\nSystem.out.println(arr[0][0]);",
    "errorType": "logic",
    "description": "2차원 배열을 깊은 복사(Deep Copy)하려 했지만 copied[r] = arr[r]는 행(배열)의 주소만 복사하는 얕은 복사(Shallow Copy)이다. 결과적으로 copied[0][0]=99를 하면 원본 arr[0][0]도 99로 바뀌어 99가 출력된다.",
    "fix": "행마다 새 배열을 만들어 원소를 복사한다. copied[r] = new int[arr[r].length]; 후 안쪽 for문으로 copied[r][c] = arr[r][c]; 하거나 copied[r] = arr[r].clone();",
    "explanation": "2차원 배열은 '배열을 원소로 갖는 배열'이므로 copied[r] = arr[r]은 안쪽 1차원 배열의 주소만 복사한다. 두 배열이 같은 행을 공유하게 되어 독립성이 깨진다. 컴파일/실행은 정상이므로 errorType은 logic이다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-18",
    "category": "jagged",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] a = new int[3][];\na[0][0] = 1;\na[0][1] = 2;\nSystem.out.println(a[0][0] + a[0][1]);",
    "errorType": "runtime",
    "description": "new int[3][]은 행 3개를 가리킬 자리만 만들고 각 행은 null인 상태이다. a[0]이 null인데 a[0][0]에 접근하므로 NullPointerException이 발생한다.",
    "fix": "각 행을 먼저 정의한 뒤 원소에 접근한다. a[0] = new int[2]; 를 추가한 후 a[0][0]=1; a[0][1]=2; 를 수행한다.",
    "explanation": "가변 배열(Jagged Array)에서 new int[3][]은 바깥 배열만 생성하고 안쪽 행은 모두 null이다. null인 행의 원소에 접근하면 런타임에 NullPointerException이 발생한다.",
    "buggyLine": 2
  },
  {
    "id": "dbg-g-19",
    "category": "array-2d",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] m = {{1,2,3},{4,5,6},{7,8,9}};\nint n = m.length;\nfor (int row = 0; row < n; row++) {\n    for (int col = 0; col < n; col++) {\n        int tmp = m[row][col];\n        m[row][col] = m[col][row];\n        m[col][row] = tmp;\n    }\n}",
    "errorType": "logic",
    "description": "정사각 행렬 전치(Transpose)에서 안쪽 for를 col=0부터 돌면 모든 (row,col) 쌍에 대해 두 번씩 swap이 일어난다. 한 번은 정상 전치, 한 번은 되돌리기가 되어 결국 원래 행렬로 되돌아간다.",
    "fix": "안쪽 for를 col=row+1부터 시작하도록 바꾼다. for (int col = row+1; col < n; col++)",
    "explanation": "swap은 같은 두 칸에 대해 짝수 번 수행하면 원위치된다. col=0부터 돌면 (i,j)와 (j,i)를 각각 한 번씩 총 두 번 교환해 변화가 사라진다. 대각선 위쪽(col=row+1)만 순회하면 정확히 한 번씩만 swap된다. 실행은 정상이므로 logic 오류이다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-20",
    "category": "array-2d",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] img = {{1,2,3},{4,5,6}};\nfor (int row = 0; row < img.length; row++) {\n    int n = img[row].length;\n    for (int col = 0; col < n; col++) {\n        int tmp = img[row][col];\n        img[row][col] = img[row][n-1-col];\n        img[row][n-1-col] = tmp;\n    }\n}",
    "errorType": "logic",
    "description": "각 행을 좌우 반전하려는 코드인데 col을 0부터 n까지(전체) 돌면 각 칸이 두 번씩 swap되어 다시 원래대로 돌아간다.",
    "fix": "안쪽 for의 조건을 절반까지로 제한한다. for (int col = 0; col < n/2; col++)",
    "explanation": "좌우 반전은 col과 n-1-col을 한 번씩만 교환해야 한다. col을 전체 범위(0~n-1)로 돌면 앞쪽 절반에서 한 번, 뒤쪽 절반에서 다시 한 번 교환해 결국 원상복구된다. 따라서 col<n/2로 절반만 순회해야 한다. logic 오류이다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-21",
    "category": "applications",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] mine = {{0,1,0},{0,0,0},{1,0,1}};\nint cnt = 0;\nint r = 1, c = 1;\nfor (int dr = -1; dr <= 1; dr++) {\n    for (int dc = -1; dc <= 1; dc++) {\n        int nr = r + dr, nc = c + dc;\n        if (mine[nr][nc] == 1) cnt++;\n    }\n}\nSystem.out.println(cnt);",
    "errorType": "logic",
    "description": "지뢰찾기 8방향 탐색에서 (dr,dc)=(0,0)인 자기 자신 칸을 건너뛰는 continue가 빠져 있다. 자기 칸까지 검사 대상에 포함된다. (다만 이 예시는 경계 안에서만 도므로 런타임 오류는 없다.)",
    "fix": "안쪽 for문 맨 위에 자기 칸 제외 코드를 추가한다. if (dr == 0 && dc == 0) continue;",
    "explanation": "8방향 이웃 개수를 세려면 중앙(dr=0, dc=0)은 제외해야 한다. continue를 빠뜨리면 중앙 칸 값까지 세므로 결과가 틀어진다. 여기서는 중앙 칸이 0이라 답이 우연히 같을 수 있지만 중앙이 지뢰면 1이 더 세지는 논리 오류이다.",
    "buggyLine": 7
  },
  {
    "id": "dbg-g-22",
    "category": "applications",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] mine = {{1,0,0},{0,0,1},{0,1,0}};\nint cnt = 0;\nint r = 0, c = 0;\nfor (int dr = -1; dr <= 1; dr++) {\n    for (int dc = -1; dc <= 1; dc++) {\n        if (dr == 0 && dc == 0) continue;\n        cnt += mine[r + dr][c + dc];\n    }\n}\nSystem.out.println(cnt);",
    "errorType": "runtime",
    "description": "모서리 칸 (0,0)에서 8방향을 도는데 경계 검사가 없어 r+dr 또는 c+dc가 -1이 되는 순간 음수 인덱스로 접근한다. ArrayIndexOutOfBoundsException이 발생한다.",
    "fix": "인덱스 접근 전에 경계 검사를 추가한다. if (nr<0 || nr>=mine.length || nc<0 || nc>=mine[0].length) continue; 처럼 범위를 확인한다.",
    "explanation": "이웃 탐색 시 (0,0)에서 dr=-1, dc=-1이면 (-1,-1)에 접근하게 된다. 배열 인덱스는 0 이상 length 미만이어야 하므로 범위를 벗어나면 ArrayIndexOutOfBoundsException이 발생한다. 8방향 탐색에는 항상 경계 검사가 필요하다.",
    "buggyLine": 7
  },
  {
    "id": "dbg-g-23",
    "category": "array-2d",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] a = {{1,2,3,4},{5,6,7,8}};\nint sum = 0;\nfor (int i = 0; i < a.length; i++) {\n    for (int j = 0; j < a.length; j++) {\n        sum += a[i][j];\n    }\n}\nSystem.out.println(sum);",
    "errorType": "logic",
    "description": "2차원 배열의 열 개수를 구할 때 a.length(행 개수=2)를 열 개수로 착각했다. 실제 열은 4개인데 2개만 더해 일부 원소(3,4,7,8)가 누락된다.",
    "fix": "안쪽 for의 조건을 해당 행의 길이로 바꾼다. for (int j = 0; j < a[i].length; j++)",
    "explanation": "a.length는 바깥 배열의 길이, 즉 '행의 개수'이다. 열의 개수는 a[i].length로 구해야 한다. 이 코드는 행과 열을 모두 a.length(=2)로 돌아 4열 중 2열만 더하므로 합이 틀린다. 실행은 되므로 logic 오류이다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-24",
    "category": "copy-2d",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] arr = {{1,2,3},{4,5,6}};\nint[][] copied = new int[arr.length][];\nfor (int r = 0; r < arr.length; r++) {\n    copied[r] = new int[arr[r].length];\n    for (int c = 0; c < arr[r].length; c++) {\n        copied[r][c] = arr[r][c];\n    }\n}\ncopied[1][2] = 100;\nSystem.out.println(arr[1][2]);",
    "errorType": "none",
    "description": "행마다 new int[...]로 새 배열을 만든 뒤 원소를 하나씩 복사하는 올바른 2차원 깊은 복사(Deep Copy) 코드이다. copied를 바꿔도 arr는 영향을 받지 않아 원본 값 6이 그대로 출력된다.",
    "fix": "수정할 부분이 없다. 깊은 복사가 정확히 구현되어 있다.",
    "explanation": "각 행을 new로 새로 만들고 안쪽 for로 원소를 복사했으므로 두 배열은 행까지 완전히 독립적이다. copied[1][2]를 100으로 바꿔도 arr[1][2]는 6 그대로이다. 오류가 없으므로 errorType은 none이다."
  },
  {
    "id": "dbg-g-25",
    "category": "copy",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[] a = {1,2,3};\nint[] b = a;\nb[0] = 50;\nSystem.out.println(a[0]);",
    "errorType": "logic",
    "description": "독립적인 복사를 의도했다면 int[] b = a;는 주소만 복사하는 얕은 복사(Shallow Copy)이다. a와 b가 같은 배열을 가리켜 b[0]=50이 a[0]에도 반영되어 50이 출력된다.",
    "fix": "새 배열을 만들어 원소를 복사하는 깊은 복사를 사용한다. int[] b = new int[a.length]; 후 for문으로 b[i]=a[i]; 또는 int[] b = a.clone();",
    "explanation": "배열은 참조형이라 b=a는 배열 자체가 아니라 주소를 복사한다. 두 변수가 동일한 배열을 참조하므로 한쪽 원소 변경이 다른 쪽에도 보인다. 독립 복사가 목적이면 깊은 복사를 해야 한다. logic 오류이다.",
    "buggyLine": 2
  },
  {
    "id": "dbg-g-26",
    "category": "jagged",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] tri = new int[3][];\nfor (int i = 0; i < tri.length; i++) {\n    tri[i] = new int[i + 1];\n}\nfor (int i = 0; i < tri.length; i++) {\n    for (int j = 0; j <= i + 1; j++) {\n        tri[i][j] = 1;\n    }\n}",
    "errorType": "runtime",
    "description": "가변 배열에서 i번 행의 길이는 i+1이라 유효 인덱스는 0..i이다. 그런데 안쪽 for가 j<=i+1까지 돌아 j=i+1에서 범위를 벗어난다. ArrayIndexOutOfBoundsException이 발생한다.",
    "fix": "안쪽 for의 조건을 해당 행 길이로 맞춘다. for (int j = 0; j < tri[i].length; j++) 또는 for (int j = 0; j <= i; j++)",
    "explanation": "tri[i]의 길이는 i+1이므로 인덱스는 0부터 i까지만 유효하다. j<=i+1은 j=i+1까지 접근해 길이를 1 초과한다. 가변 배열은 행마다 길이가 달라 반드시 tri[i].length로 경계를 맞춰야 한다. 런타임 오류이다.",
    "buggyLine": 6
  },
  {
    "id": "dbg-g-27",
    "category": "copy",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[] a = {1,2,3};\nint[] b = new int[a.length];\nfor (int i = 0; i <= a.length; i++) {\n    b[i] = a[i];\n}\nSystem.out.println(b[2]);",
    "errorType": "runtime",
    "description": "깊은 복사를 위한 for문의 조건이 i<=a.length라서 i=3일 때 a[3], b[3]에 접근한다. 길이가 3인 배열의 유효 인덱스는 0..2뿐이라 ArrayIndexOutOfBoundsException이 발생한다.",
    "fix": "for문 조건을 i < a.length로 바꾼다.",
    "explanation": "길이 n 배열의 인덱스는 0부터 n-1까지이다. i<=a.length는 i=3(=length)까지 돌아 마지막 반복에서 범위를 벗어난다. 반복문 경계는 < length로 두어야 한다. 런타임 오류이다.",
    "buggyLine": 3
  },
  {
    "id": "dbg-g-28",
    "category": "array-2d",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] m = new int[2][3];\nfor (int i = 0; i < m.length; i++) {\n    for (int j = 0; j < m[i].length; j++) {\n        m[j][i] = i * 3 + j;\n    }\n}\nSystem.out.println(m[1][2]);",
    "errorType": "runtime",
    "description": "2행 3열 배열을 채우려는데 대입에서 행과 열 인덱스를 m[j][i]로 뒤바꿔 썼다. j는 0..2까지 도는데 m의 행은 2개뿐이라 j=2에서 m[2][...]에 접근해 범위를 벗어난다.",
    "fix": "인덱스 순서를 m[i][j]로 바로잡는다. m[i][j] = i * 3 + j;",
    "explanation": "바깥 i는 행(0..1), 안쪽 j는 열(0..2)을 의미하므로 접근도 m[i][j]여야 한다. m[j][i]로 쓰면 j가 행 인덱스로 쓰이는데 행은 2개뿐이라 j=2에서 ArrayIndexOutOfBoundsException이 발생한다. 행/열 인덱스 혼동에 의한 런타임 오류이다.",
    "buggyLine": 4
  },
  {
    "id": "dbg-g-29",
    "category": "applications",
    "difficulty": "hard",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[] arr = {5,3,8,1};\nint max = 0;\nfor (int i = 0; i < arr.length; i++) {\n    if (arr[i] > max) max = arr[i];\n}\nSystem.out.println(max);",
    "errorType": "logic",
    "description": "이 데이터에서는 우연히 8이 나오지만, 최댓값 초기값을 0으로 두면 모든 원소가 음수인 배열에서는 실제 최댓값 대신 0이 나오는 논리 오류이다.",
    "fix": "초기값을 배열의 첫 원소로 둔다. int max = arr[0]; 으로 시작하고 i=1부터 비교한다.",
    "explanation": "최댓값 찾기에서 초기값을 0 같은 임의 상수로 두면 모든 값이 그보다 작은 경우(예: 전부 음수) 답이 틀린다. 첫 원소로 초기화하면 데이터 범위에 무관하게 올바른 최댓값을 얻는다. 실행은 되므로 logic 오류이다.",
    "buggyLine": 2
  },
  {
    "id": "dbg-g-30",
    "category": "copy-2d",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] arr = {{1,2},{3,4}};\nint[][] copied = arr.clone();\ncopied[0][0] = 77;\nSystem.out.println(arr[0][0]);",
    "errorType": "logic",
    "description": "2차원 배열을 독립 복사하려고 arr.clone()을 썼지만 clone()은 바깥 배열만 새로 만들고 안쪽 행들의 주소를 그대로 복사하는 얕은 복사(Shallow Copy)이다. copied[0][0]=77이 arr[0][0]에도 반영되어 77이 출력된다.",
    "fix": "행마다 깊은 복사를 한다. copied[r] = arr[r].clone(); 을 모든 행에 대해 수행하거나 안쪽 for문으로 원소를 직접 복사한다.",
    "explanation": "배열의 clone()은 한 단계만 복사하는 얕은 복사이다. 2차원에서는 바깥 배열만 복제되고 각 행(1차원 배열)은 원본과 주소를 공유한다. 따라서 행 내부 원소를 바꾸면 원본도 바뀐다. 완전한 독립을 위해 행마다 복사해야 한다. logic 오류이다.",
    "buggyLine": 2
  },
  {
    "id": "dbg-g-31",
    "category": "jagged",
    "difficulty": "medium",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] a = new int[3][];\na[0] = new int[]{1};\na[1] = new int[]{2,3};\nint sum = 0;\nfor (int i = 0; i < a.length; i++) {\n    for (int j = 0; j < a[i].length; j++) {\n        sum += a[i][j];\n    }\n}\nSystem.out.println(sum);",
    "errorType": "runtime",
    "description": "가변 배열에서 a[2]는 정의되지 않아 null인 상태이다. i=2일 때 a[2].length를 읽으려 하므로 NullPointerException이 발생한다.",
    "fix": "모든 행을 정의하거나 null 검사를 추가한다. a[2] = new int[]{...}; 로 행을 만들거나 안쪽 for 전에 if (a[i] == null) continue; 를 둔다.",
    "explanation": "new int[3][]은 행 자리만 만들고 각 행은 null로 둔다. a[0], a[1]만 정의했으므로 a[2]는 여전히 null이다. null인 배열의 length 필드에 접근하면 NullPointerException이 발생한다. 런타임 오류이다.",
    "buggyLine": 6
  },
  {
    "id": "dbg-g-32",
    "category": "applications",
    "difficulty": "exam",
    "prompt": "이 코드의 오류 종류와 원인을 찾아라.",
    "code": "int[][] mat = {{1,2},{3,4}};\nint[][] result = new int[2][2];\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++) {\n        result[i][j] = mat[j][i];\n    }\n}\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 2; j++) {\n        System.out.print(result[i][j] + \" \");\n    }\n}",
    "errorType": "none",
    "description": "새 배열 result에 mat[j][i]를 담아 전치(Transpose)를 만드는 올바른 코드이다. 원본을 덮어쓰지 않고 별도 배열을 쓰므로 두 번 swap되는 문제도 없다. 출력은 1 3 2 4 가 정상적으로 나온다.",
    "fix": "수정할 부분이 없다. 별도 배열을 이용한 전치가 올바르게 구현되어 있다.",
    "explanation": "원본 배열을 그대로 두고 result[i][j] = mat[j][i]로 행과 열을 맞바꿔 담으면 전치가 정확히 완성된다. 같은 배열 안에서 swap할 때 생기는 이중 교환 문제가 없으므로 col=0부터 돌아도 안전하다. 오류가 없어 errorType은 none이다."
  }
];
