import { Question } from '../../types/curriculum';
import { iqDivRemAccepted, iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

/**
 * Chuyên đề 2: Tính giá trị biểu thức – Tính nhanh — Phần 2
 * Gồm 100% Phần I – Bài 2 (45 câu: Câu 1 → Câu 45) và Phần I – Bài 4 (24 câu: Câu 1 → Câu 24).
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD2_PART2_QUESTIONS: Question[] = [
  iqFill({
    id: "toan_iq_cd2_p1_b2_01",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 1 → Câu 5",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 2: Câu 1 → Câu 5) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 1 → Câu 5)",
    steps: [
      {
        label: "Câu 1: 1000 − 248 : y với y = 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "969",
        acceptedAnswers: iqIntAccepted(969),
      },
      {
        label: "Câu 2: 3789 : 3 − 356 × n với n = 2:",
        placeholder: "Nhập kết quả",
        displayAnswer: "551",
        acceptedAnswers: iqIntAccepted(551),
      },
      {
        label: "Câu 3: 586 × m − 4 với m = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "2926",
        acceptedAnswers: iqIntAccepted(2926),
      },
      {
        label: "Câu 4: 324 + y : 5 với y = 1285:",
        placeholder: "Nhập kết quả",
        displayAnswer: "581",
        acceptedAnswers: iqIntAccepted(581),
      },
      {
        label: "Câu 5: 64 × n + 27 × n + 9 × n với n = 7:",
        placeholder: "Nhập kết quả",
        displayAnswer: "700",
        acceptedAnswers: iqIntAccepted(700),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 1: 1000 − 248 : 8 = 1000 − 31 = 969.\n• Câu 2: 3789 : 3 − 356 × 2 = 1263 − 712 = 551.\n• Câu 3: 586 × 5 − 4 = 2930 − 4 = 2926.\n• Câu 4: 324 + 1285 : 5 = 324 + 257 = 581.\n• Câu 5: (64 + 27 + 9) × 7 = 100 × 7 = 700.",
    },
    rubricGuide: "• Câu 1: 1000 − 248 : 8 = 1000 − 31 = 969.\n• Câu 2: 3789 : 3 − 356 × 2 = 1263 − 712 = 551.\n• Câu 3: 586 × 5 − 4 = 2930 − 4 = 2926.\n• Câu 4: 324 + 1285 : 5 = 324 + 257 = 581.\n• Câu 5: (64 + 27 + 9) × 7 = 100 × 7 = 700.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_02",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 6 → Câu 10",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 2: Câu 6 → Câu 10) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 6 → Câu 10)",
    steps: [
      {
        label: "Câu 6: 60571 : a + 27348 với a = 7:",
        placeholder: "Nhập kết quả",
        displayAnswer: "36 001",
        acceptedAnswers: iqIntAccepted(36001),
      },
      {
        label: "Câu 7: 615 × n + 385 × n với n = 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "8000",
        acceptedAnswers: iqIntAccepted(8000),
      },
      {
        label: "Câu 8: 78 × m + 42 × m − 20 × m với m = 9:",
        placeholder: "Nhập kết quả",
        displayAnswer: "900",
        acceptedAnswers: iqIntAccepted(900),
      },
      {
        label: "Câu 9: Cho biểu thức A = a × 3 + 7593. Biểu thức A có giá trị bằng 8241 khi a =:",
        placeholder: "Nhập kết quả",
        displayAnswer: "216",
        acceptedAnswers: iqIntAccepted(216),
      },
      {
        label: "Câu 10: 3269 × a + 15847 với a = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "32 192",
        acceptedAnswers: iqIntAccepted(32192),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 6: 60571 : 7 + 27348 = 8653 + 27348 = 36 001.\n• Câu 7: (615 + 385) × 8 = 1000 × 8 = 8000.\n• Câu 8: (78 + 42 − 20) × 9 = 100 × 9 = 900.\n• Câu 9: a × 3 = 8241 − 7593 = 648 ⇒ a = 648 : 3 = 216.\n• Câu 10: 3269 × 5 + 15847 = 16345 + 15847 = 32 192.",
    },
    rubricGuide: "• Câu 6: 60571 : 7 + 27348 = 8653 + 27348 = 36 001.\n• Câu 7: (615 + 385) × 8 = 1000 × 8 = 8000.\n• Câu 8: (78 + 42 − 20) × 9 = 100 × 9 = 900.\n• Câu 9: a × 3 = 8241 − 7593 = 648 ⇒ a = 648 : 3 = 216.\n• Câu 10: 3269 × 5 + 15847 = 16345 + 15847 = 32 192.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_03",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 11 → Câu 15",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 2: Câu 11 → Câu 15) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 11 → Câu 15)",
    steps: [
      {
        label: "Câu 11: 375 × (72 : n) + 49 với n = 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "3424",
        acceptedAnswers: iqIntAccepted(3424),
      },
      {
        label: "Câu 12: 12389 − 2075 × m với m = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "2014",
        acceptedAnswers: iqIntAccepted(2014),
      },
      {
        label: "Câu 13: Cho biểu thức B = 51824 − n × 9. Biểu thức B có giá trị bằng 7607 khi n =:",
        placeholder: "Nhập kết quả",
        displayAnswer: "4913",
        acceptedAnswers: iqIntAccepted(4913),
      },
      {
        label: "Câu 14: 29105 × a − 15476 với a = 3:",
        placeholder: "Nhập kết quả",
        displayAnswer: "71 839",
        acceptedAnswers: iqIntAccepted(71839),
      },
      {
        label: "Câu 15: 32955 : n + 50307 với n = 3:",
        placeholder: "Nhập kết quả",
        displayAnswer: "61 292",
        acceptedAnswers: iqIntAccepted(61292),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 11: 375 × (72 : 8) + 49 = 375 × 9 + 49 = 3375 + 49 = 3424.\n• Câu 12: 12389 − 2075 × 5 = 12389 − 10375 = 2014.\n• Câu 13: n × 9 = 51824 − 7607 = 44217 ⇒ n = 44217 : 9 = 4913.\n• Câu 14: 29105 × 3 − 15476 = 87315 − 15476 = 71 839.\n• Câu 15: 32955 : 3 + 50307 = 10985 + 50307 = 61 292.",
    },
    rubricGuide: "• Câu 11: 375 × (72 : 8) + 49 = 375 × 9 + 49 = 3375 + 49 = 3424.\n• Câu 12: 12389 − 2075 × 5 = 12389 − 10375 = 2014.\n• Câu 13: n × 9 = 51824 − 7607 = 44217 ⇒ n = 44217 : 9 = 4913.\n• Câu 14: 29105 × 3 − 15476 = 87315 − 15476 = 71 839.\n• Câu 15: 32955 : 3 + 50307 = 10985 + 50307 = 61 292.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_04",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 16 → Câu 20",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 2: Câu 16 → Câu 20) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 16 → Câu 20)",
    steps: [
      {
        label: "Câu 16: 48219 − 21584 : n với n = 2:",
        placeholder: "Nhập kết quả",
        displayAnswer: "37 427",
        acceptedAnswers: iqIntAccepted(37427),
      },
      {
        label: "Câu 17: 30154 + 687 × n với n = 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "35 650",
        acceptedAnswers: iqIntAccepted(35650),
      },
      {
        label: "Câu 18: x + 5 + y + 5 + x + 5 + y + 5 với x + y = 20:",
        placeholder: "Nhập kết quả",
        displayAnswer: "60",
        acceptedAnswers: iqIntAccepted(60),
      },
      {
        label: "Câu 19: 156 + 45 × m với m = 9:",
        placeholder: "Nhập kết quả",
        displayAnswer: "561",
        acceptedAnswers: iqIntAccepted(561),
      },
      {
        label: "Câu 20: Giá trị lớn nhất của biểu thức a × b với a + b = 8 (a, b là số tự nhiên):",
        placeholder: "Nhập kết quả",
        displayAnswer: "16",
        acceptedAnswers: iqIntAccepted(16),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 16: 48219 − 21584 : 2 = 48219 − 10792 = 37 427.\n• Câu 17: 30154 + 687 × 8 = 30154 + 5496 = 35 650.\n• Câu 18: 2 × (x + y) + 5 × 4 = 2 × 20 + 20 = 60.\n• Câu 19: 156 + 45 × 9 = 156 + 405 = 561.\n• Câu 20: Xét các cặp (a; b): (0;8)→0; (1;7)→7; (2;6)→12; (3;5)→15; (4;4)→16 ⇒ lớn nhất là 16.",
    },
    rubricGuide: "• Câu 16: 48219 − 21584 : 2 = 48219 − 10792 = 37 427.\n• Câu 17: 30154 + 687 × 8 = 30154 + 5496 = 35 650.\n• Câu 18: 2 × (x + y) + 5 × 4 = 2 × 20 + 20 = 60.\n• Câu 19: 156 + 45 × 9 = 156 + 405 = 561.\n• Câu 20: Xét các cặp (a; b): (0;8)→0; (1;7)→7; (2;6)→12; (3;5)→15; (4;4)→16 ⇒ lớn nhất là 16.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_05",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 21 → Câu 25",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 2: Câu 21 → Câu 25) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 21 → Câu 25)",
    steps: [
      {
        label: "Câu 21: (m − p) × n với m = 2265; n = 8; p = 2064:",
        placeholder: "Nhập kết quả",
        displayAnswer: "1608",
        acceptedAnswers: iqIntAccepted(1608),
      },
      {
        label: "Câu 22: a − b + c với a = 165; b = 26; c = 2351:",
        placeholder: "Nhập kết quả",
        displayAnswer: "2490",
        acceptedAnswers: iqIntAccepted(2490),
      },
      {
        label: "Câu 23: m × n + p với m = 2265; n = 8; p = 2064:",
        placeholder: "Nhập kết quả",
        displayAnswer: "20 184",
        acceptedAnswers: iqIntAccepted(20184),
      },
      {
        label: "Câu 24: 45 × m + 45 × n + 45 × p với m = 3; n = 5; p = 2:",
        placeholder: "Nhập kết quả",
        displayAnswer: "450",
        acceptedAnswers: iqIntAccepted(450),
      },
      {
        label: "Câu 25: a + b × c với a = 1345; b = 45; c = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "1570",
        acceptedAnswers: iqIntAccepted(1570),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 21: (2265 − 2064) × 8 = 201 × 8 = 1608.\n• Câu 22: 165 − 26 + 2351 = 139 + 2351 = 2490.\n• Câu 23: 2265 × 8 + 2064 = 18120 + 2064 = 20 184.\n• Câu 24: 45 × (3 + 5 + 2) = 45 × 10 = 450.\n• Câu 25: 1345 + 45 × 5 = 1345 + 225 = 1570.",
    },
    rubricGuide: "• Câu 21: (2265 − 2064) × 8 = 201 × 8 = 1608.\n• Câu 22: 165 − 26 + 2351 = 139 + 2351 = 2490.\n• Câu 23: 2265 × 8 + 2064 = 18120 + 2064 = 20 184.\n• Câu 24: 45 × (3 + 5 + 2) = 45 × 10 = 450.\n• Câu 25: 1345 + 45 × 5 = 1345 + 225 = 1570.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_06",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 26 → Câu 30",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 2: Câu 26 → Câu 30) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 26 → Câu 30)",
    steps: [
      {
        label: "Câu 26: a + b − c với a = 1465; b = 1126; c = 2351:",
        placeholder: "Nhập kết quả",
        displayAnswer: "240",
        acceptedAnswers: iqIntAccepted(240),
      },
      {
        label: "Câu 27: (a + b) × c với a = 1345; b = 45; c = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "6950",
        acceptedAnswers: iqIntAccepted(6950),
      },
      {
        label: "Câu 28: Tìm giá trị lớn nhất của biểu thức a + b − c biết a, b, c là các số khác nhau và đều có ba chữ số:",
        placeholder: "Nhập kết quả",
        displayAnswer: "1897",
        acceptedAnswers: iqIntAccepted(1897),
      },
      {
        label: "Câu 29: a + a + a + a + a + b + b + b + b + b với a + b = 105:",
        placeholder: "Nhập kết quả",
        displayAnswer: "525",
        acceptedAnswers: iqIntAccepted(525),
      },
      {
        label: "Câu 30: 2867 × n khi n bằng 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "22 936",
        acceptedAnswers: iqIntAccepted(22936),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 26: 1465 + 1126 − 2351 = 2591 − 2351 = 240.\n• Câu 27: (1345 + 45) × 5 = 1390 × 5 = 6950.\n• Câu 28: Chọn a, b lớn nhất khác nhau (999 và 998), c bé nhất (100): 999 + 998 − 100 = 1897.\n• Câu 29: 5 × (a + b) = 5 × 105 = 525.\n• Câu 30: 2867 × 8 = 22 936.",
    },
    rubricGuide: "• Câu 26: 1465 + 1126 − 2351 = 2591 − 2351 = 240.\n• Câu 27: (1345 + 45) × 5 = 1390 × 5 = 6950.\n• Câu 28: Chọn a, b lớn nhất khác nhau (999 và 998), c bé nhất (100): 999 + 998 − 100 = 1897.\n• Câu 29: 5 × (a + b) = 5 × 105 = 525.\n• Câu 30: 2867 × 8 = 22 936.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_07",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 31 → Câu 35",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 2: Câu 31 → Câu 35) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 31 → Câu 35)",
    steps: [
      {
        label: "Câu 31: a × 46291 khi a = 4:",
        placeholder: "Nhập kết quả",
        displayAnswer: "185 164",
        acceptedAnswers: iqIntAccepted(185164),
      },
      {
        label: "Câu 32: Biết a × 47 = 26461; b − 13786 = 63781. Tính a + b:",
        placeholder: "Nhập kết quả",
        displayAnswer: "78 130",
        acceptedAnswers: iqIntAccepted(78130),
      },
      {
        label: "Câu 33: Cho biết m × 5 = 75 và n : 6 = 630. Tính giá trị của biểu thức n : m:",
        placeholder: "Nhập kết quả",
        displayAnswer: "252",
        acceptedAnswers: iqIntAccepted(252),
      },
      {
        label: "Câu 34: a × 100 + b × 10 + c với a = 5; b = 6; c = 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "568",
        acceptedAnswers: iqIntAccepted(568),
      },
      {
        label: "Câu 35: a × 3 + b × 3 + c × 3 với a + b + c = 2014:",
        placeholder: "Nhập kết quả",
        displayAnswer: "6042",
        acceptedAnswers: iqIntAccepted(6042),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 31: 4 × 46291 = 185 164.\n• Câu 32: a = 26461 : 47 = 563; b = 63781 + 13786 = 77567 ⇒ a + b = 78 130.\n• Câu 33: m = 75 : 5 = 15; n = 630 × 6 = 3780 ⇒ n : m = 3780 : 15 = 252.\n• Câu 34: 5 × 100 + 6 × 10 + 8 = 568.\n• Câu 35: (a + b + c) × 3 = 2014 × 3 = 6042.",
    },
    rubricGuide: "• Câu 31: 4 × 46291 = 185 164.\n• Câu 32: a = 26461 : 47 = 563; b = 63781 + 13786 = 77567 ⇒ a + b = 78 130.\n• Câu 33: m = 75 : 5 = 15; n = 630 × 6 = 3780 ⇒ n : m = 3780 : 15 = 252.\n• Câu 34: 5 × 100 + 6 × 10 + 8 = 568.\n• Câu 35: (a + b + c) × 3 = 2014 × 3 = 6042.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_08",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 36 → Câu 40",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 2: Câu 36 → Câu 40) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 36 → Câu 40)",
    steps: [
      {
        label: "Câu 36: 583 + 6840 : n với n = 15:",
        placeholder: "Nhập kết quả",
        displayAnswer: "1039",
        acceptedAnswers: iqIntAccepted(1039),
      },
      {
        label: "Câu 37: 2564 × n + 409 với n = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "13 229",
        acceptedAnswers: iqIntAccepted(13229),
      },
      {
        label: "Câu 38: a + a + a + a + a + a + b + 2 × b + b + b + b biết a + b = 85:",
        placeholder: "Nhập kết quả",
        displayAnswer: "510",
        acceptedAnswers: iqIntAccepted(510),
      },
      {
        label: "Câu 39: (a + 1) + (a + 2) + (a + 3) + … + (a + 10) biết a = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "105",
        acceptedAnswers: iqIntAccepted(105),
      },
      {
        label: "Câu 40: 3480 : n + 8410 : n khi n = 145:",
        placeholder: "Nhập kết quả",
        displayAnswer: "82",
        acceptedAnswers: iqIntAccepted(82),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 36: 583 + 6840 : 15 = 583 + 456 = 1039.\n• Câu 37: 2564 × 5 + 409 = 12820 + 409 = 13 229.\n• Câu 38: 6 × a + 6 × b = 6 × (a + b) = 6 × 85 = 510.\n• Câu 39: 10 × a + (1 + 2 + … + 10) = 10 × 5 + (1 + 10) × 10 : 2 = 50 + 55 = 105.\n• Câu 40: (3480 + 8410) : 145 = 11890 : 145 = 82 (lưu ý: trang 30 in nhầm tổng trung gian 11490 nhưng thương đúng là 82).",
    },
    rubricGuide: "• Câu 36: 583 + 6840 : 15 = 583 + 456 = 1039.\n• Câu 37: 2564 × 5 + 409 = 12820 + 409 = 13 229.\n• Câu 38: 6 × a + 6 × b = 6 × (a + b) = 6 × 85 = 510.\n• Câu 39: 10 × a + (1 + 2 + … + 10) = 10 × 5 + (1 + 10) × 10 : 2 = 50 + 55 = 105.\n• Câu 40: (3480 + 8410) : 145 = 11890 : 145 = 82 (lưu ý: trang 30 in nhầm tổng trung gian 11490 nhưng thương đúng là 82).",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b2_09",
    lessonId: "toan_iq_cd2_p1_b2",
    sourceRef: "Chuyên đề 2, Phần I – Bài 2, Câu 41 → Câu 45",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 2: Câu 41 → Câu 45) Tính giá trị biểu thức có chứa chữ:",
    expression: "Biểu thức có chứa chữ (Câu 41 → Câu 45)",
    steps: [
      {
        label: "Câu 41: 357 − (99 + x) biết x = 25:",
        placeholder: "Nhập kết quả",
        displayAnswer: "233",
        acceptedAnswers: iqIntAccepted(233),
      },
      {
        label: "Câu 42: 665 × n + 3421 × 2 với n = 6:",
        placeholder: "Nhập kết quả",
        displayAnswer: "10 832",
        acceptedAnswers: iqIntAccepted(10832),
      },
      {
        label: "Câu 43: Nếu y = 5 thì giá trị của biểu thức 256 + y : 5 là:",
        placeholder: "Nhập kết quả",
        displayAnswer: "257",
        acceptedAnswers: iqIntAccepted(257),
      },
      {
        label: "Câu 44: 65 × n + 34 × n + n biết n = 8:",
        placeholder: "Nhập kết quả",
        displayAnswer: "800",
        acceptedAnswers: iqIntAccepted(800),
      },
      {
        label: "Câu 45: 11534 − 1075 × m với m = 5:",
        placeholder: "Nhập kết quả",
        displayAnswer: "6159",
        acceptedAnswers: iqIntAccepted(6159),
      }
    ],
    hints: {
      step1: "Thay giá trị của chữ vào biểu thức hoặc rút gọn biểu thức bằng tính chất phân phối trước khi thay số.",
      step2: "Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước, cộng trừ sau.",
      step3: "• Câu 41: 357 − (99 + 25) = 357 − 124 = 233.\n• Câu 42: 665 × 6 + 3421 × 2 = 3990 + 6842 = 10 832.\n• Câu 43: 256 + 5 : 5 = 256 + 1 = 257.\n• Câu 44: (65 + 34 + 1) × 8 = 100 × 8 = 800.\n• Câu 45: 11534 − 1075 × 5 = 11534 − 5375 = 6159 (lưu ý: trang 31 trừ nhầm 4 − 5 thành 7 ra 6157; kết quả đúng là 6159).",
    },
    rubricGuide: "• Câu 41: 357 − (99 + 25) = 357 − 124 = 233.\n• Câu 42: 665 × 6 + 3421 × 2 = 3990 + 6842 = 10 832.\n• Câu 43: 256 + 5 : 5 = 256 + 1 = 257.\n• Câu 44: (65 + 34 + 1) × 8 = 100 × 8 = 800.\n• Câu 45: 11534 − 1075 × 5 = 11534 − 5375 = 6159 (lưu ý: trang 31 trừ nhầm 4 − 5 thành 7 ra 6157; kết quả đúng là 6159).",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b4_01",
    lessonId: "toan_iq_cd2_p1_b4",
    sourceRef: "Chuyên đề 2, Phần I – Bài 4, Câu 1 và Câu 3 → Câu 6",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 4: Câu 1, Câu 3 → Câu 6) Viết biểu thức và thực hiện các phép tính sau:",
    expression: "Biểu thức chữ, tính giá trị biểu thức và phép chia có dư",
    steps: [
      {
        label: "Câu 1: Một cuốn vở giá m đồng, một cuốn sách giá n đồng. Hà mua 5 cuốn vở và 3 cuốn sách. Biểu thức chỉ số tiền Hà phải trả là:",
        placeholder: "Ví dụ: 5 × m + 3 × n",
        displayAnswer: "5 × m + 3 × n",
        acceptedAnswers: ["5 × m + 3 × n", "5 x m + 3 x n", "5*m + 3*n", "5m + 3n", "m × 5 + n × 3"],
      },
      {
        label: "Câu 3: Thực hiện phép tính: 85 + 11 × 305 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3440",
        acceptedAnswers: iqIntAccepted(3440),
      },
      {
        label: "Câu 4: Thực hiện phép tính: 214 × 13 + 214 × 17 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "6420",
        acceptedAnswers: iqIntAccepted(6420),
      },
      {
        label: "Câu 5: Thực hiện phép tính: 13660 : 130 = (dạng thương dư số dư)",
        placeholder: "Ví dụ: 105 dư 10",
        displayAnswer: "105 dư 10",
        acceptedAnswers: iqDivRemAccepted(105, 10),
      },
      {
        label: "Câu 6: Nếu a = 6 thì giá trị của biểu thức 7543 × a là:",
        placeholder: "Nhập kết quả",
        displayAnswer: "45 258",
        acceptedAnswers: iqIntAccepted(45258),
      },
    ],
    hints: {
      step1: "Câu 1: Số tiền mua 5 cuốn vở là 5 × m, mua 3 cuốn sách là 3 × n. Câu 4 dùng tính chất phân phối 214 × (13 + 17).",
      step2: "Câu 5: 130 × 105 = 13650, còn dư 13660 − 13650 = 10.",
      step3: "• Câu 1: 5 × m + 3 × n.\n• Câu 3: 85 + 3355 = 3440.\n• Câu 4: 214 × (13 + 17) = 214 × 30 = 6420.\n• Câu 5: 13660 : 130 = 105 dư 10.\n• Câu 6: 7543 × 6 = 45 258.",
    },
    rubricGuide: "• Câu 1: 5 × m + 3 × n.\n• Câu 3: 3440.\n• Câu 4: 6420.\n• Câu 5: 105 dư 10.\n• Câu 6: 45 258.",
  }),
  iqMc({
    id: "toan_iq_cd2_p1_b4_02",
    lessonId: "toan_iq_cd2_p1_b4",
    sourceRef: "Chuyên đề 2, Phần I – Bài 4, Câu 2",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 4 – Câu 2) Hai số có tích bằng 19080 là:",
    options: ["50 và 415", "60 và 318", "296 và 40", "345 và 12"],
    correctIndex: 1,
    explanation: "Kiểm tra tích từng cặp: 50 × 415 = 20 750; 60 × 318 = 19 080 (đúng); 296 × 40 = 11 840; 345 × 12 = 4140. Chọn B.",
    hints: {
      step1: "Xét chữ số tận cùng hoặc ước lượng tích của từng cặp số.",
      step2: "Tính 60 × 318 = 6 × 318 × 10 = 1908 × 10 = 19 080.",
      step3: "Đáp án đúng là B: 60 và 318.",
    },
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b4_03",
    lessonId: "toan_iq_cd2_p1_b4",
    sourceRef: "Chuyên đề 2, Phần I – Bài 4, Câu 7 → Câu 12",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 4: Câu 7 → Câu 12) Thực hiện phép tính và điền số thích hợp vào chỗ chấm:",
    expression: "Phép chia có dư, tính giá trị biểu thức và tính chất phân phối",
    steps: [
      {
        label: "Câu 7: Thực hiện phép tính: 3960 : 52 = (dạng thương dư số dư)",
        placeholder: "Ví dụ: 76 dư 8",
        displayAnswer: "76 dư 8",
        acceptedAnswers: iqDivRemAccepted(76, 8),
      },
      {
        label: "Câu 8: Thực hiện phép tính: 380 : 76 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5",
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: "Câu 9: Thực hiện phép tính: 46782 − (9563 + 13659) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "23 560",
        acceptedAnswers: iqIntAccepted(23560),
      },
      {
        label: "Câu 10: Điền số thích hợp: 1945 × … − 1945 × 209 = 1945 × 511",
        placeholder: "Nhập số",
        displayAnswer: "720",
        acceptedAnswers: iqIntAccepted(720),
      },
      {
        label: "Câu 11: Điền số thích hợp: 2945 × 68 = 2945 × … + 2945 × 8",
        placeholder: "Nhập số",
        displayAnswer: "60",
        acceptedAnswers: iqIntAccepted(60),
      },
      {
        label: "Câu 12: Điền số thích hợp: 2212 × 34 = 2212 × … − 2212 × 9",
        placeholder: "Nhập số",
        displayAnswer: "43",
        acceptedAnswers: iqIntAccepted(43),
      },
    ],
    hints: {
      step1: "Câu 7: 52 × 76 = 3952, dư 3960 − 3952 = 8. Câu 9 tính trong ngoặc trước.",
      step2: "Câu 10–12 dùng a × b ± a × c = a × (b ± c): ? − 209 = 511; 68 = ? + 8; 34 = ? − 9.",
      step3: "• Câu 7: 76 dư 8.\n• Câu 8: 5.\n• Câu 9: 46782 − 23222 = 23 560.\n• Câu 10: 511 + 209 = 720.\n• Câu 11: 68 − 8 = 60 (lưu ý: đề gốc in thiếu chữ số 4 ở 2945 thành 295).\n• Câu 12: 34 + 9 = 43.",
    },
    rubricGuide: "• Câu 7: 76 dư 8.\n• Câu 8: 5.\n• Câu 9: 23 560.\n• Câu 10: 720.\n• Câu 11: 60.\n• Câu 12: 43.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b4_04",
    lessonId: "toan_iq_cd2_p1_b4",
    sourceRef: "Chuyên đề 2, Phần I – Bài 4, Câu 13 → Câu 20",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 4: Câu 13 → Câu 20) Điền số thích hợp vào chỗ chấm:",
    expression: "Vận dụng tính chất phân phối và tính chất chia liên tiếp",
    steps: [
      { label: "Câu 13: 1890 × 195 − 1890 × 45 = 1890 × …", placeholder: "Nhập số", displayAnswer: "150", acceptedAnswers: iqIntAccepted(150) },
      { label: "Câu 14: 1912 × 145 − 1912 × 45 = … × 100", placeholder: "Nhập số", displayAnswer: "1912", acceptedAnswers: iqIntAccepted(1912) },
      { label: "Câu 15: 277 × 136 + 277 × 64 = 277 × …", placeholder: "Nhập số", displayAnswer: "200", acceptedAnswers: iqIntAccepted(200) },
      { label: "Câu 16: 234 × … − 234 = 23400", placeholder: "Nhập số", displayAnswer: "101", acceptedAnswers: iqIntAccepted(101) },
      { label: "Câu 17: 592 × 15 + 592 × … = 59200", placeholder: "Nhập số", displayAnswer: "85", acceptedAnswers: iqIntAccepted(85) },
      { label: "Câu 18: 591 : 3 × 24 = 8 × …", placeholder: "Nhập số", displayAnswer: "591", acceptedAnswers: iqIntAccepted(591) },
      { label: "Câu 19: 875 : 5 × 35 = 7 × …", placeholder: "Nhập số", displayAnswer: "875", acceptedAnswers: iqIntAccepted(875) },
      { label: "Câu 20: 924 : 2 : 6 = … : 12", placeholder: "Nhập số", displayAnswer: "924", acceptedAnswers: iqIntAccepted(924) },
    ],
    hints: {
      step1: "Câu 13–17 dùng công thức nhân một số với một tổng hoặc hiệu: a × b ± a × c = a × (b ± c).",
      step2: "Câu 18: 591 : 3 × 24 = 591 × (24 : 3) = 591 × 8. Câu 19: 875 × (35 : 5) = 875 × 7. Câu 20: a : b : c = a : (b × c).",
      step3: "• Câu 13: 195 − 45 = 150.\n• Câu 14: 1912.\n• Câu 15: 136 + 64 = 200.\n• Câu 16: 100 + 1 = 101.\n• Câu 17: 100 − 15 = 85.\n• Câu 18: 591.\n• Câu 19: 875.\n• Câu 20: 924.",
    },
    rubricGuide: "• Câu 13: 150. • Câu 14: 1912. • Câu 15: 200. • Câu 16: 101.\n• Câu 17: 85. • Câu 18: 591. • Câu 19: 875. • Câu 20: 924.",
  }),
  iqMc({
    id: "toan_iq_cd2_p1_b4_05",
    lessonId: "toan_iq_cd2_p1_b4",
    sourceRef: "Chuyên đề 2, Phần I – Bài 4, Câu 21",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 4 – Câu 21) Biểu thức nào sau đây có giá trị lớn nhất?",
    options: [
      "4 × 200 000 + 50",
      "7 × 100 000 + 300",
      "8 × 400 + 300 000",
      "5000 × 6 + 100 000",
    ],
    correctIndex: 0,
    explanation: "Tính từng biểu thức: A = 800 050; B = 700 300; C = 303 200; D = 130 000. Giá trị lớn nhất là A.",
    hints: {
      step1: "Thực hiện phép nhân trước rồi cộng ở cả 4 đáp án.",
      step2: "So sánh: 800 050 > 700 300 > 303 200 > 130 000.",
      step3: "Đáp án đúng là A: 4 × 200 000 + 50 = 800 050.",
    },
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b4_06",
    lessonId: "toan_iq_cd2_p1_b4",
    sourceRef: "Chuyên đề 2, Phần I – Bài 4, Câu 22 → Câu 24",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 4: Câu 22 → Câu 24) Vận dụng dấu hiệu chia hết cho 9 và điều kiện biểu thức bằng 0 để tìm chữ số a và số X:",
    expression: "Tìm chữ số a trong tích chia hết cho 9 và tìm X để P = 0",
    steps: [
      {
        label: "Câu 22: Biết 21 × 22 × 23 × 24 × k = 280a264 (k là số tự nhiên thích hợp). Tìm chữ số a:",
        placeholder: "Nhập chữ số a",
        displayAnswer: "5",
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: "Câu 23: Biết 21 × 22 × 23 × 24 × 25 = 63a5600. Tìm chữ số a:",
        placeholder: "Nhập chữ số a",
        displayAnswer: "7",
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: "Câu 24: Cho biểu thức P = (X − 342) : 6. Với giá trị nào của X thì biểu thức P có giá trị bằng 0?",
        placeholder: "Nhập giá trị X",
        displayAnswer: "342",
        acceptedAnswers: iqIntAccepted(342),
      },
    ],
    hints: {
      step1: "Trong tích 21 × 22 × 23 × 24 có 21 = 3 × 7 và 24 = 3 × 8 nên tích luôn chứa thừa số 3 × 3 = 9, do đó tích chia hết cho 9.",
      step2: "Số chia hết cho 9 khi tổng các chữ số chia hết cho 9. Với P = (X − 342) : 6 = 0 thì X − 342 = 0.",
      step3: "• Câu 22: 280a264 chia hết cho 9 ⇒ 2 + 8 + 0 + a + 2 + 6 + 4 = 22 + a chia hết cho 9 ⇒ a = 5.\n• Câu 23: 63a5600 chia hết cho 9 ⇒ 6 + 3 + a + 5 + 6 + 0 + 0 = 20 + a chia hết cho 9 ⇒ a = 7 (kiểm tra: 21 × 22 × 23 × 24 × 25 = 6 375 600).\n• Câu 24: P = 0 ⇒ X − 342 = 0 ⇒ X = 342.",
    },
    rubricGuide: "• Câu 22: a = 5.\n• Câu 23: a = 7.\n• Câu 24: X = 342.",
  })
];
