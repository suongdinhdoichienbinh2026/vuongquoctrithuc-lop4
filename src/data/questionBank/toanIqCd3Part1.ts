import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

/**
 * Chuyên đề 3: Tìm X — Phần 1 (Phần A: Câu 1 → Câu 50)
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD3_PART1_QUESTIONS: Question[] = [
  iqFill({
    id: "toan_iq_cd3_pa1_01",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 1 → Câu 5",
    difficulty: "co_ban",
    prompt: "(Phần A – Câu 1 → Câu 5) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 1 → Câu 5)",
    steps: [
      {
        label: "Câu 1: X × 2 = 43772 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "21 886",
        acceptedAnswers: iqIntAccepted(21886),
      },
      {
        label: "Câu 2: 14805 − X = 5916 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "8889",
        acceptedAnswers: iqIntAccepted(8889),
      },
      {
        label: "Câu 3: X : 3 = 15287 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "45 861",
        acceptedAnswers: iqIntAccepted(45861),
      },
      {
        label: "Câu 4: X − 1357 = 8246 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "9603",
        acceptedAnswers: iqIntAccepted(9603),
      },
      {
        label: "Câu 5: X + 936 = 9875 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "8939",
        acceptedAnswers: iqIntAccepted(8939),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 1: X = 43772 : 2 = 21 886.\n• Câu 2: X = 14805 − 5916 = 8889.\n• Câu 3: X = 15287 × 3 = 45 861.\n• Câu 4: X = 8246 + 1357 = 9603.\n• Câu 5: X = 9875 − 936 = 8939.",
    },
    rubricGuide: "• Câu 1: X = 43772 : 2 = 21 886.\n• Câu 2: X = 14805 − 5916 = 8889.\n• Câu 3: X = 15287 × 3 = 45 861.\n• Câu 4: X = 8246 + 1357 = 9603.\n• Câu 5: X = 9875 − 936 = 8939.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_02",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 6 → Câu 10",
    difficulty: "co_ban",
    prompt: "(Phần A – Câu 6 → Câu 10) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 6 → Câu 10)",
    steps: [
      {
        label: "Câu 6: 30475 : 5 + X = 18981 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "12 886",
        acceptedAnswers: iqIntAccepted(12886),
      },
      {
        label: "Câu 7: 9638 × 7 + X = 90812 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "23 346",
        acceptedAnswers: iqIntAccepted(23346),
      },
      {
        label: "Câu 8: 27713 × 3 − X = 29945 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "53 194",
        acceptedAnswers: iqIntAccepted(53194),
      },
      {
        label: "Câu 9: X : 5 − 6666 = 1111 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "38 885",
        acceptedAnswers: iqIntAccepted(38885),
      },
      {
        label: "Câu 10: Y : 2 × 5 + 1234 = 2234 ⇒ Y =",
        placeholder: "Nhập Y",
        displayAnswer: "400",
        acceptedAnswers: iqIntAccepted(400),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 6: 6095 + X = 18981 ⇒ X = 18981 − 6095 = 12 886.\n• Câu 7: 67466 + X = 90812 ⇒ X = 90812 − 67466 = 23 346.\n• Câu 8: 83139 − X = 29945 ⇒ X = 83139 − 29945 = 53 194.\n• Câu 9: X : 5 = 7777 ⇒ X = 7777 × 5 = 38 885.\n• Câu 10: Y : 2 × 5 = 1000 ⇒ Y : 2 = 200 ⇒ Y = 400.",
    },
    rubricGuide: "• Câu 6: 6095 + X = 18981 ⇒ X = 18981 − 6095 = 12 886.\n• Câu 7: 67466 + X = 90812 ⇒ X = 90812 − 67466 = 23 346.\n• Câu 8: 83139 − X = 29945 ⇒ X = 83139 − 29945 = 53 194.\n• Câu 9: X : 5 = 7777 ⇒ X = 7777 × 5 = 38 885.\n• Câu 10: Y : 2 × 5 = 1000 ⇒ Y : 2 = 200 ⇒ Y = 400.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_03",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 11 → Câu 15",
    difficulty: "co_ban",
    prompt: "(Phần A – Câu 11 → Câu 15) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 11 → Câu 15)",
    steps: [
      {
        label: "Câu 11: X : 5 − 6543 = 2468 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "45 055",
        acceptedAnswers: iqIntAccepted(45055),
      },
      {
        label: "Câu 12: X − 183 = 5949 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "6132",
        acceptedAnswers: iqIntAccepted(6132),
      },
      {
        label: "Câu 13: 26 < X < 42 (X là số tròn chục; viết các giá trị cách nhau bởi dấu chấm phẩy) ⇒ X =",
        placeholder: "Ví dụ: 30; 40",
        displayAnswer: "30; 40",
        acceptedAnswers: ["30; 40","30, 40","30 và 40","30 hoặc 40","30;40"],
      },
      {
        label: "Câu 14: X : 7 = 213846 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "1 496 922",
        acceptedAnswers: iqIntAccepted(1496922),
      },
      {
        label: "Câu 15: X : 8348 = 2 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "16 696",
        acceptedAnswers: iqIntAccepted(16696),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 11: X : 5 = 9011 ⇒ X = 9011 × 5 = 45 055.\n• Câu 12: X = 5949 + 183 = 6132.\n• Câu 13: Các số tròn chục lớn hơn 26 và nhỏ hơn 42 là 30 và 40.\n• Câu 14: X = 213846 × 7 = 1 496 922.\n• Câu 15: X = 2 × 8348 = 16 696.",
    },
    rubricGuide: "• Câu 11: X : 5 = 9011 ⇒ X = 9011 × 5 = 45 055.\n• Câu 12: X = 5949 + 183 = 6132.\n• Câu 13: Các số tròn chục lớn hơn 26 và nhỏ hơn 42 là 30 và 40.\n• Câu 14: X = 213846 × 7 = 1 496 922.\n• Câu 15: X = 2 × 8348 = 16 696.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_04",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 16 → Câu 20",
    difficulty: "van_dung",
    prompt: "(Phần A – Câu 16 → Câu 20) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 16 → Câu 20)",
    steps: [
      {
        label: "Câu 16: 2 × 172 × X × 252 = 172 × 2 × 252 × 5 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "5",
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: "Câu 17: X : 19832 − 7 = 4 : 2 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "178 488",
        acceptedAnswers: iqIntAccepted(178488),
      },
      {
        label: "Câu 18: X : 28584 + 1729 = 1735 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "171 504",
        acceptedAnswers: iqIntAccepted(171504),
      },
      {
        label: "Câu 19: 7 × 5 × 45 × 4335 × 564 = 564 × 5 × 4335 × A × 7 ⇒ A =",
        placeholder: "Nhập A",
        displayAnswer: "45",
        acceptedAnswers: iqIntAccepted(45),
      },
      {
        label: "Câu 20: Y × 2 − 58 = 146 ⇒ Y =",
        placeholder: "Nhập Y",
        displayAnswer: "102",
        acceptedAnswers: iqIntAccepted(102),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 16: So sánh hai vế theo tính chất giao hoán ⇒ X = 5.\n• Câu 17: X : 19832 = 2 + 7 = 9 ⇒ X = 9 × 19832 = 178 488.\n• Câu 18: X : 28584 = 6 ⇒ X = 6 × 28584 = 171 504.\n• Câu 19: So sánh các thừa số ở hai vế ⇒ A = 45.\n• Câu 20: Y × 2 = 204 ⇒ Y = 204 : 2 = 102.",
    },
    rubricGuide: "• Câu 16: So sánh hai vế theo tính chất giao hoán ⇒ X = 5.\n• Câu 17: X : 19832 = 2 + 7 = 9 ⇒ X = 9 × 19832 = 178 488.\n• Câu 18: X : 28584 = 6 ⇒ X = 6 × 28584 = 171 504.\n• Câu 19: So sánh các thừa số ở hai vế ⇒ A = 45.\n• Câu 20: Y × 2 = 204 ⇒ Y = 204 : 2 = 102.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_05",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 21 → Câu 25",
    difficulty: "van_dung",
    prompt: "(Phần A – Câu 21 → Câu 25) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 21 → Câu 25)",
    steps: [
      {
        label: "Câu 21: 98675 < X < 98679 (X là số tự nhiên; viết các giá trị cách nhau bởi dấu chấm phẩy) ⇒ X =",
        placeholder: "Ví dụ: 98676; 98677; 98678",
        displayAnswer: "98676; 98677; 98678",
        acceptedAnswers: ["98676; 98677; 98678","98676, 98677, 98678","98 676; 98 677; 98 678","98676;98677;98678"],
      },
      {
        label: "Câu 22: Y : 28 = 467 (dư 15) ⇒ Y =",
        placeholder: "Nhập Y",
        displayAnswer: "13 091",
        acceptedAnswers: iqIntAccepted(13091),
      },
      {
        label: "Câu 23: 185948 : X = 58 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "3206",
        acceptedAnswers: iqIntAccepted(3206),
      },
      {
        label: "Câu 24: X × 50 = 19750 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "395",
        acceptedAnswers: iqIntAccepted(395),
      },
      {
        label: "Câu 25: 902 : X = 82 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "11",
        acceptedAnswers: iqIntAccepted(11),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 21: Các số tự nhiên giữa 98675 và 98679 là 98676; 98677; 98678.\n• Câu 22: Y = 467 × 28 + 15 = 13076 + 15 = 13 091.\n• Câu 23: X = 185948 : 58 = 3206.\n• Câu 24: X = 19750 : 50 = 395.\n• Câu 25: X = 902 : 82 = 11.",
    },
    rubricGuide: "• Câu 21: Các số tự nhiên giữa 98675 và 98679 là 98676; 98677; 98678.\n• Câu 22: Y = 467 × 28 + 15 = 13076 + 15 = 13 091.\n• Câu 23: X = 185948 : 58 = 3206.\n• Câu 24: X = 19750 : 50 = 395.\n• Câu 25: X = 902 : 82 = 11.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_06",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 26 → Câu 30",
    difficulty: "van_dung",
    prompt: "(Phần A – Câu 26 → Câu 30) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 26 → Câu 30)",
    steps: [
      {
        label: "Câu 26: X × 8 − 10398 = 241994 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "31 549",
        acceptedAnswers: iqIntAccepted(31549),
      },
      {
        label: "Câu 27: X × 30 = 19800 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "660",
        acceptedAnswers: iqIntAccepted(660),
      },
      {
        label: "Câu 28: X × 58 = 754 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "13",
        acceptedAnswers: iqIntAccepted(13),
      },
      {
        label: "Câu 29: 912 : X = 19 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "48",
        acceptedAnswers: iqIntAccepted(48),
      },
      {
        label: "Câu 30: 3725 : X = 5 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "745",
        acceptedAnswers: iqIntAccepted(745),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 26: X × 8 = 252392 ⇒ X = 252392 : 8 = 31 549.\n• Câu 27: X = 19800 : 30 = 660.\n• Câu 28: X = 754 : 58 = 13.\n• Câu 29: X = 912 : 19 = 48.\n• Câu 30: X = 3725 : 5 = 745.",
    },
    rubricGuide: "• Câu 26: X × 8 = 252392 ⇒ X = 252392 : 8 = 31 549.\n• Câu 27: X = 19800 : 30 = 660.\n• Câu 28: X = 754 : 58 = 13.\n• Câu 29: X = 912 : 19 = 48.\n• Câu 30: X = 3725 : 5 = 745.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_07",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 31 → Câu 35",
    difficulty: "van_dung",
    prompt: "(Phần A – Câu 31 → Câu 35) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 31 → Câu 35)",
    steps: [
      {
        label: "Câu 31: X × 6 = 1848 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "308",
        acceptedAnswers: iqIntAccepted(308),
      },
      {
        label: "Câu 32: 17745 : X : 7 = 5 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "507",
        acceptedAnswers: iqIntAccepted(507),
      },
      {
        label: "Câu 33: Tìm y là số tròn trăm (có 3 chữ số) biết y × 5 < 600 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "100",
        acceptedAnswers: iqIntAccepted(100),
      },
      {
        label: "Câu 34: 517 × y = 151481 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "293",
        acceptedAnswers: iqIntAccepted(293),
      },
      {
        label: "Câu 35: 583 × 29 + 583 × a = 58300 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "71",
        acceptedAnswers: iqIntAccepted(71),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 31: X = 1848 : 6 = 308.\n• Câu 32: 17745 : X = 35 ⇒ X = 17745 : 35 = 507.\n• Câu 33: y = 100 vì 100 × 5 = 500 < 600 còn 200 × 5 = 1000 > 600.\n• Câu 34: y = 151481 : 517 = 293.\n• Câu 35: 583 × (29 + a) = 58300 ⇒ 29 + a = 100 ⇒ a = 71.",
    },
    rubricGuide: "• Câu 31: X = 1848 : 6 = 308.\n• Câu 32: 17745 : X = 35 ⇒ X = 17745 : 35 = 507.\n• Câu 33: y = 100 vì 100 × 5 = 500 < 600 còn 200 × 5 = 1000 > 600.\n• Câu 34: y = 151481 : 517 = 293.\n• Câu 35: 583 × (29 + a) = 58300 ⇒ 29 + a = 100 ⇒ a = 71.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_08",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 36 → Câu 40",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 36 → Câu 40) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 36 → Câu 40)",
    steps: [
      {
        label: "Câu 36: 371 × 60 − 371 × a = 3710 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "50",
        acceptedAnswers: iqIntAccepted(50),
      },
      {
        label: "Câu 37: 479 × 34 + 479 × a = 47900 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "66",
        acceptedAnswers: iqIntAccepted(66),
      },
      {
        label: "Câu 38: 674 × 91 − 674 × a = 6740 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "81",
        acceptedAnswers: iqIntAccepted(81),
      },
      {
        label: "Câu 39: 256 × a + 256 × 71 = 25600 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "29",
        acceptedAnswers: iqIntAccepted(29),
      },
      {
        label: "Câu 40: 28 + y × 3 + 325 = 325 + 28 + 27 × 3 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "27",
        acceptedAnswers: iqIntAccepted(27),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 36: 371 × (60 − a) = 3710 ⇒ 60 − a = 10 ⇒ a = 50.\n• Câu 37: 479 × (34 + a) = 47900 ⇒ 34 + a = 100 ⇒ a = 66.\n• Câu 38: 674 × (91 − a) = 6740 ⇒ 91 − a = 10 ⇒ a = 81.\n• Câu 39: 256 × (a + 71) = 25600 ⇒ a + 71 = 100 ⇒ a = 29.\n• Câu 40: So sánh hai vế suy ra y × 3 = 27 × 3 ⇒ y = 27.",
    },
    rubricGuide: "• Câu 36: 371 × (60 − a) = 3710 ⇒ 60 − a = 10 ⇒ a = 50.\n• Câu 37: 479 × (34 + a) = 47900 ⇒ 34 + a = 100 ⇒ a = 66.\n• Câu 38: 674 × (91 − a) = 6740 ⇒ 91 − a = 10 ⇒ a = 81.\n• Câu 39: 256 × (a + 71) = 25600 ⇒ a + 71 = 100 ⇒ a = 29.\n• Câu 40: So sánh hai vế suy ra y × 3 = 27 × 3 ⇒ y = 27.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_09",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 41 → Câu 45",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 41 → Câu 45) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 41 → Câu 45)",
    steps: [
      {
        label: "Câu 41: 1000 − 345 + 345 : y = 655 + 345 : 5 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "5",
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: "Câu 42: y × (26 + 327) = 327 × 7 + 26 × 7 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "7",
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: "Câu 43: 435 + 24 : y = 500 − 65 + 24 : 3 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "3",
        acceptedAnswers: iqIntAccepted(3),
      },
      {
        label: "Câu 44: X × 27 + 5483 = 11828 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "235",
        acceptedAnswers: iqIntAccepted(235),
      },
      {
        label: "Câu 45: Tìm số tròn chục X biết 100 < X × 6 < 150 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "20",
        acceptedAnswers: iqIntAccepted(20),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 41: 655 + 345 : y = 655 + 345 : 5 ⇒ y = 5.\n• Câu 42: y × (26 + 327) = 7 × (327 + 26) ⇒ y = 7.\n• Câu 43: 435 + 24 : y = 435 + 24 : 3 ⇒ y = 3.\n• Câu 44: X × 27 = 6345 ⇒ X = 6345 : 27 = 235.\n• Câu 45: Thử các số tròn chục: 20 × 6 = 120 thỏa mãn 100 < 120 < 150 ⇒ X = 20.",
    },
    rubricGuide: "• Câu 41: 655 + 345 : y = 655 + 345 : 5 ⇒ y = 5.\n• Câu 42: y × (26 + 327) = 7 × (327 + 26) ⇒ y = 7.\n• Câu 43: 435 + 24 : y = 435 + 24 : 3 ⇒ y = 3.\n• Câu 44: X × 27 = 6345 ⇒ X = 6345 : 27 = 235.\n• Câu 45: Thử các số tròn chục: 20 × 6 = 120 thỏa mãn 100 < 120 < 150 ⇒ X = 20.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa1_10",
    lessonId: "toan_iq_cd3_pa_1",
    sourceRef: "Chuyên đề 3, Phần A – Câu 46 → Câu 50",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 46 → Câu 50) Tìm thành phần chưa biết trong các biểu thức sau:",
    expression: "Tìm X, Y, a (Câu 46 → Câu 50)",
    steps: [
      {
        label: "Câu 46: 56 × X = 2352 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "42",
        acceptedAnswers: iqIntAccepted(42),
      },
      {
        label: "Câu 47: 74 × X − 296 = 6956 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "98",
        acceptedAnswers: iqIntAccepted(98),
      },
      {
        label: "Câu 48: 45408 : X + 81664 : X = 722 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "176",
        acceptedAnswers: iqIntAccepted(176),
      },
      {
        label: "Câu 49: Tìm số có ba chữ số abc biết abc × 235 + 17 = 24692 ⇒ abc =",
        placeholder: "Nhập abc",
        displayAnswer: "105",
        acceptedAnswers: iqIntAccepted(105),
      },
      {
        label: "Câu 50: 668 × a − 668 × 45 = 6680 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "55",
        acceptedAnswers: iqIntAccepted(55),
      }
    ],
    hints: {
      step1: "Xác định vai trò của thành phần chưa biết (số hạng, số bị trừ, số trừ, thừa số, số bị chia, số chia).",
      step2: "Với biểu thức có nhiều phép tính, tính gọn vế phải trước hoặc đặt thừa số chung trước khi tìm X.",
      step3: "• Câu 46: X = 2352 : 56 = 42.\n• Câu 47: 74 × X = 7252 ⇒ X = 7252 : 74 = 98.\n• Câu 48: (45408 + 81664) : X = 722 ⇒ 127072 : X = 722 ⇒ X = 176.\n• Câu 49: abc × 235 = 24675 ⇒ abc = 24675 : 235 = 105.\n• Câu 50: 668 × (a − 45) = 6680 ⇒ a − 45 = 10 ⇒ a = 55.",
    },
    rubricGuide: "• Câu 46: X = 2352 : 56 = 42.\n• Câu 47: 74 × X = 7252 ⇒ X = 7252 : 74 = 98.\n• Câu 48: (45408 + 81664) : X = 722 ⇒ 127072 : X = 722 ⇒ X = 176.\n• Câu 49: abc × 235 = 24675 ⇒ abc = 24675 : 235 = 105.\n• Câu 50: 668 × (a − 45) = 6680 ⇒ a − 45 = 10 ⇒ a = 55.",
  })
];
