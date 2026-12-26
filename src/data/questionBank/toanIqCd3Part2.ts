import { Question } from '../../types/curriculum';
import { iqFill, iqFracAccepted, iqIntAccepted, iqMc } from './toanIqHelpers';

/**
 * Chuyên đề 3: Tìm X — Phần 2 (Phần A: Câu 51 → Câu 107)
 * Bao gồm đầy đủ các bài tìm X nâng cao và phương trình phân số.
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD3_PART2_QUESTIONS: Question[] = [
  iqFill({
    id: "toan_iq_cd3_pa2_01",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 51 → Câu 58",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 51 → Câu 58) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 51 → Câu 58)",
    steps: [
      {
        label: "Câu 51: 3/X = X/27 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "9",
        acceptedAnswers: iqIntAccepted(9),
      },
      {
        label: "Câu 52: x : 72 − 69 = 84 ⇒ x =",
        placeholder: "Nhập x",
        displayAnswer: "11 016",
        acceptedAnswers: iqIntAccepted(11016),
      },
      {
        label: "Câu 53: y × (233 + 327) = 327 × 99 + 99 × 233 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "99",
        acceptedAnswers: iqIntAccepted(99),
      },
      {
        label: "Câu 54: 2014 × a + 2014 × 79 = 201400 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "21",
        acceptedAnswers: iqIntAccepted(21),
      },
      {
        label: "Câu 55: 678 × 91 − 678 × a = 6780 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "81",
        acceptedAnswers: iqIntAccepted(81),
      },
      {
        label: "Câu 56: 75/X = 5/3 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "45",
        acceptedAnswers: iqIntAccepted(45),
      },
      {
        label: "Câu 57: 94 : X = 47/105 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "210",
        acceptedAnswers: iqIntAccepted(210),
      },
      {
        label: "Câu 58: y : 84 = 106/84 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "106",
        acceptedAnswers: iqIntAccepted(106),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 51: X × X = 3 × 27 = 81 = 9 × 9 ⇒ X = 9.\n• Câu 52: x : 72 = 84 + 69 = 153 ⇒ x = 153 × 72 = 11 016.\n• Câu 53: y × (233 + 327) = 99 × (327 + 233) ⇒ y = 99.\n• Câu 54: 2014 × (a + 79) = 201400 ⇒ a + 79 = 100 ⇒ a = 21.\n• Câu 55: 678 × (91 − a) = 6780 ⇒ 91 − a = 10 ⇒ a = 81.\n• Câu 56: 5 × X = 75 × 3 = 225 ⇒ X = 225 : 5 = 45.\n• Câu 57: X = 94 : 47/105 = 94 × 105/47 = 2 × 105 = 210.\n• Câu 58: y = 106/84 × 84 = 106.",
    },
    rubricGuide: "• Câu 51: X × X = 3 × 27 = 81 = 9 × 9 ⇒ X = 9.\n• Câu 52: x : 72 = 84 + 69 = 153 ⇒ x = 153 × 72 = 11 016.\n• Câu 53: y × (233 + 327) = 99 × (327 + 233) ⇒ y = 99.\n• Câu 54: 2014 × (a + 79) = 201400 ⇒ a + 79 = 100 ⇒ a = 21.\n• Câu 55: 678 × (91 − a) = 6780 ⇒ 91 − a = 10 ⇒ a = 81.\n• Câu 56: 5 × X = 75 × 3 = 225 ⇒ X = 225 : 5 = 45.\n• Câu 57: X = 94 : 47/105 = 94 × 105/47 = 2 × 105 = 210.\n• Câu 58: y = 106/84 × 84 = 106.",
  }),
  iqMc({
    id: "toan_iq_cd3_pa2_mc59",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 59",
    difficulty: "co_ban",
    prompt: "(Phần A – Câu 59) Tìm x, biết: x − 183 = 5949. Giá trị của x là:",
    options: ["6132", "6032", "6232", "6332"],
    correctIndex: 0,
    explanation: "Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: x = 5949 + 183 = 6132. Chọn A.",
    hints: {
      step1: "x đóng vai trò là số bị trừ.",
      step2: "x = 5949 + 183.",
      step3: "x = 6132 (chọn A).",
    },
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_02",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 60 → Câu 65",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 60 → Câu 65) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 60 → Câu 65)",
    steps: [
      {
        label: "Câu 60: x − 183 = 5949 ⇒ x =",
        placeholder: "Nhập x",
        displayAnswer: "6132",
        acceptedAnswers: iqIntAccepted(6132),
      },
      {
        label: "Câu 61: X − 2/9 = 1/6 (viết dạng phân số tối giản a/b) ⇒ X =",
        placeholder: "Nhập phân số a/b",
        displayAnswer: "7/18",
        acceptedAnswers: iqFracAccepted(7, 18),
      },
      {
        label: "Câu 62: Có mấy số tự nhiên X thỏa mãn điều kiện 1 + 1/2 < X < 3 + 6/17? ⇒ Số giá trị X =",
        placeholder: "Nhập Số giá trị X",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: "Câu 63: (y × 7 × 8)/(12 × 56) = 3/4 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "9",
        acceptedAnswers: iqIntAccepted(9),
      },
      {
        label: "Câu 64: 9/24 = a/56 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "21",
        acceptedAnswers: iqIntAccepted(21),
      },
      {
        label: "Câu 65: (X + 2) + (X + 4) + (X + 6) + … + (X + 100) = 2700 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "3",
        acceptedAnswers: iqIntAccepted(3),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 60: x = 5949 + 183 = 6132.\n• Câu 61: X = 1/6 + 2/9 = 3/18 + 4/18 = 7/18.\n• Câu 62: 1 + 1/2 = 3/2 = 1,5 và 3 + 6/17 lớn hơn 3, nhỏ hơn 4 nên các số tự nhiên X thỏa mãn là 2 và 3 (có 2 số).\n• Câu 63: (y × 56)/(12 × 56) = y/12 = 3/4 = 9/12 ⇒ y = 9.\n• Câu 64: 9/24 = 3/8 = 21/56 ⇒ a = 21.\n• Câu 65: Dãy 2; 4; 6; …; 100 có (100 − 2) : 2 + 1 = 50 số hạng, tổng là (2 + 100) × 50 : 2 = 2550 ⇒ 50 × X + 2550 = 2700 ⇒ 50 × X = 150 ⇒ X = 3.",
    },
    rubricGuide: "• Câu 60: x = 5949 + 183 = 6132.\n• Câu 61: X = 1/6 + 2/9 = 3/18 + 4/18 = 7/18.\n• Câu 62: 1 + 1/2 = 3/2 = 1,5 và 3 + 6/17 lớn hơn 3, nhỏ hơn 4 nên các số tự nhiên X thỏa mãn là 2 và 3 (có 2 số).\n• Câu 63: (y × 56)/(12 × 56) = y/12 = 3/4 = 9/12 ⇒ y = 9.\n• Câu 64: 9/24 = 3/8 = 21/56 ⇒ a = 21.\n• Câu 65: Dãy 2; 4; 6; …; 100 có (100 − 2) : 2 + 1 = 50 số hạng, tổng là (2 + 100) × 50 : 2 = 2550 ⇒ 50 × X + 2550 = 2700 ⇒ 50 × X = 150 ⇒ X = 3.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_03",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 66 → Câu 71",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 66 → Câu 71) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 66 → Câu 71)",
    steps: [
      {
        label: "Câu 66: Tìm số tự nhiên n lớn nhất sao cho 347 × n < 71486 ⇒ n =",
        placeholder: "Nhập n",
        displayAnswer: "206",
        acceptedAnswers: iqIntAccepted(206),
      },
      {
        label: "Câu 67: X × (1/2 + 1/3 + 1/6) = 425 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "425",
        acceptedAnswers: iqIntAccepted(425),
      },
      {
        label: "Câu 68: 208/384 = (a − 2)/24 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "15",
        acceptedAnswers: iqIntAccepted(15),
      },
      {
        label: "Câu 69: 3/7 = a/105 ⇒ a =",
        placeholder: "Nhập a",
        displayAnswer: "45",
        acceptedAnswers: iqIntAccepted(45),
      },
      {
        label: "Câu 70: 32/9 − X − 5/12 = 1/3 + 1/3 + 1/3 (viết dạng phân số tối giản a/b) ⇒ X =",
        placeholder: "Nhập phân số a/b",
        displayAnswer: "77/36",
        acceptedAnswers: iqFracAccepted(77, 36),
      },
      {
        label: "Câu 71: 1/6 + X = 2/9 (viết dạng phân số tối giản a/b) ⇒ X =",
        placeholder: "Nhập phân số a/b",
        displayAnswer: "1/18",
        acceptedAnswers: iqFracAccepted(1, 18),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 66: 71486 : 347 = 206 dư 4 nên n lớn nhất là 206.\n• Câu 67: 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1 ⇒ X × 1 = 425 ⇒ X = 425.\n• Câu 68: 208/384 = 13/24 (chia cả tử và mẫu cho 16) ⇒ a − 2 = 13 ⇒ a = 15.\n• Câu 69: 3/7 = (3 × 15)/(7 × 15) = 45/105 ⇒ a = 45.\n• Câu 70: 32/9 − X − 5/12 = 1 ⇒ 32/9 − X = 1 + 5/12 = 17/12 ⇒ X = 32/9 − 17/12 = 128/36 − 51/36 = 77/36.\n• Câu 71: X = 2/9 − 1/6 = 4/18 − 3/18 = 1/18.",
    },
    rubricGuide: "• Câu 66: 71486 : 347 = 206 dư 4 nên n lớn nhất là 206.\n• Câu 67: 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1 ⇒ X × 1 = 425 ⇒ X = 425.\n• Câu 68: 208/384 = 13/24 (chia cả tử và mẫu cho 16) ⇒ a − 2 = 13 ⇒ a = 15.\n• Câu 69: 3/7 = (3 × 15)/(7 × 15) = 45/105 ⇒ a = 45.\n• Câu 70: 32/9 − X − 5/12 = 1 ⇒ 32/9 − X = 1 + 5/12 = 17/12 ⇒ X = 32/9 − 17/12 = 128/36 − 51/36 = 77/36.\n• Câu 71: X = 2/9 − 1/6 = 4/18 − 3/18 = 1/18.",
  }),
  iqMc({
    id: "toan_iq_cd3_pa2_mc72",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 72",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 72) Tìm phân số bé nhất trong các phân số sau: 11/9; 143/141; 225/223; 109/107.",
    options: ["11/9", "143/141", "225/223", "109/107"],
    correctIndex: 2,
    explanation: "Cả bốn phân số đều lớn hơn 1 và có tử số hơn mẫu số 2 đơn vị (phần hơn là 2/9; 2/141; 2/223; 2/107). Vì 2/223 là phần hơn bé nhất nên phân số bé nhất là 225/223. Chọn C.",
    hints: {
      step1: "Tách mỗi phân số thành 1 cộng với phần hơn: 11/9 = 1 + 2/9; 143/141 = 1 + 2/141; 225/223 = 1 + 2/223; 109/107 = 1 + 2/107.",
      step2: "Các phần hơn cùng tử số là 2, phân số nào có mẫu số lớn nhất thì nhỏ nhất.",
      step3: "Vì 223 lớn nhất nên 2/223 nhỏ nhất ⇒ 225/223 là phân số bé nhất (chọn C).",
    },
  }),
  iqMc({
    id: "toan_iq_cd3_pa2_mc73",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 73",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 73) Phân số nào lớn hơn trong hai phân số sau: 454545/515151 và 650650/910910?",
    options: [
      "454545/515151 lớn hơn 650650/910910",
      "650650/910910 lớn hơn 454545/515151",
      "Hai phân số bằng nhau",
      "Không so sánh được",
    ],
    correctIndex: 0,
    explanation: "Rút gọn hai phân số:\n• 454545/515151 = (45 × 10101)/(51 × 10101) = 45/51 = 15/17 = 105/119.\n• 650650/910910 = (650 × 1001)/(910 × 1001) = 650/910 = 5/7 = 85/119.\nVì 105/119 > 85/119 nên 454545/515151 > 650650/910910. Chọn A.",
    hints: {
      step1: "Rút gọn 454545/515151 bằng cách chia cả tử và mẫu cho 10101 rồi chia tiếp cho 3.",
      step2: "Rút gọn 650650/910910 bằng cách chia cả tử và mẫu cho 1001 rồi chia cho 130 được 5/7.",
      step3: "Quy đồng 15/17 = 105/119 và 5/7 = 85/119 ⇒ 454545/515151 > 650650/910910 (chọn A).",
    },
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_04",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 74 → Câu 79",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 74 → Câu 79) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 74 → Câu 79)",
    steps: [
      {
        label: "Câu 74: 1/4 × 1/5 × X = 1/2 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "10",
        acceptedAnswers: iqIntAccepted(10),
      },
      {
        label: "Câu 75: 65/91 = (y − 5)/133 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "100",
        acceptedAnswers: iqIntAccepted(100),
      },
      {
        label: "Câu 76: 19/24 − x = 5/36 (viết dạng phân số tối giản a/b) ⇒ x =",
        placeholder: "Nhập phân số a/b",
        displayAnswer: "47/72",
        acceptedAnswers: iqFracAccepted(47, 72),
      },
      {
        label: "Câu 77: X/4 − 1/3 = 5/12 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "3",
        acceptedAnswers: iqIntAccepted(3),
      },
      {
        label: "Câu 78: X/5 × 1/3 = 2/15 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: "Câu 79: 325 × X = 13650 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "42",
        acceptedAnswers: iqIntAccepted(42),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 74: 1/20 × X = 1/2 ⇒ X = 1/2 : 1/20 = 10.\n• Câu 75: 65/91 = 5/7 = 95/133 ⇒ y − 5 = 95 ⇒ y = 100.\n• Câu 76: x = 19/24 − 5/36 = 57/72 − 10/72 = 47/72.\n• Câu 77: X/4 = 5/12 + 1/3 = 5/12 + 4/12 = 9/12 = 3/4 ⇒ X = 3 (lưu ý: trang 6 đề gốc in nhầm 1/2 thay cho 1/3, lời giải trang 16 dùng đúng 1/3 để được X = 3).\n• Câu 78: X/5 = 2/15 : 1/3 = 2/5 ⇒ X = 2.\n• Câu 79: X = 13650 : 325 = 42.",
    },
    rubricGuide: "• Câu 74: 1/20 × X = 1/2 ⇒ X = 1/2 : 1/20 = 10.\n• Câu 75: 65/91 = 5/7 = 95/133 ⇒ y − 5 = 95 ⇒ y = 100.\n• Câu 76: x = 19/24 − 5/36 = 57/72 − 10/72 = 47/72.\n• Câu 77: X/4 = 5/12 + 1/3 = 5/12 + 4/12 = 9/12 = 3/4 ⇒ X = 3 (lưu ý: trang 6 đề gốc in nhầm 1/2 thay cho 1/3, lời giải trang 16 dùng đúng 1/3 để được X = 3).\n• Câu 78: X/5 = 2/15 : 1/3 = 2/5 ⇒ X = 2.\n• Câu 79: X = 13650 : 325 = 42.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_05",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 80 → Câu 85",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 80 → Câu 85) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 80 → Câu 85)",
    steps: [
      {
        label: "Câu 80: 9/14 − X/7 : 5/3 = 3/14 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "5",
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: "Câu 81: 1/2 + 1/6 + 1/12 + 1/20 + 1/30 + 1/X = 41/42 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "7",
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: "Câu 82: (X − 273) × (1 + 3 + 5 + … + 2005) = 0 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "273",
        acceptedAnswers: iqIntAccepted(273),
      },
      {
        label: "Câu 83: 63/105 = X/135 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "81",
        acceptedAnswers: iqIntAccepted(81),
      },
      {
        label: "Câu 84: X/42 = 156/504 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "13",
        acceptedAnswers: iqIntAccepted(13),
      },
      {
        label: "Câu 85: X/125 = 69/115 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "75",
        acceptedAnswers: iqIntAccepted(75),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 80: X/7 : 5/3 = 9/14 − 3/14 = 6/14 = 3/7 ⇒ X/7 = 3/7 × 5/3 = 5/7 ⇒ X = 5.\n• Câu 81: 1/2 + 1/6 + 1/12 + 1/20 + 1/30 = (1 − 1/2) + (1/2 − 1/3) + … + (1/5 − 1/6) = 5/6 = 35/42 ⇒ 1/X = 41/42 − 35/42 = 6/42 = 1/7 ⇒ X = 7.\n• Câu 82: Vì 1 + 3 + 5 + … + 2005 > 0 nên để tích bằng 0 thì X − 273 = 0 ⇒ X = 273.\n• Câu 83: 63/105 = 3/5 = 81/135 ⇒ X = 81.\n• Câu 84: 156/504 = 13/42 (chia cả tử và mẫu cho 12) ⇒ X = 13.\n• Câu 85: 69/115 = 3/5 = 75/125 ⇒ X = 75.",
    },
    rubricGuide: "• Câu 80: X/7 : 5/3 = 9/14 − 3/14 = 6/14 = 3/7 ⇒ X/7 = 3/7 × 5/3 = 5/7 ⇒ X = 5.\n• Câu 81: 1/2 + 1/6 + 1/12 + 1/20 + 1/30 = (1 − 1/2) + (1/2 − 1/3) + … + (1/5 − 1/6) = 5/6 = 35/42 ⇒ 1/X = 41/42 − 35/42 = 6/42 = 1/7 ⇒ X = 7.\n• Câu 82: Vì 1 + 3 + 5 + … + 2005 > 0 nên để tích bằng 0 thì X − 273 = 0 ⇒ X = 273.\n• Câu 83: 63/105 = 3/5 = 81/135 ⇒ X = 81.\n• Câu 84: 156/504 = 13/42 (chia cả tử và mẫu cho 12) ⇒ X = 13.\n• Câu 85: 69/115 = 3/5 = 75/125 ⇒ X = 75.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_06",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 86 → Câu 91",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 86 → Câu 91) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 86 → Câu 91)",
    steps: [
      {
        label: "Câu 86: 2/5 × X/3 × 1/4 = 2/15 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "4",
        acceptedAnswers: iqIntAccepted(4),
      },
      {
        label: "Câu 87: 50/75 = (X − 12)/81 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "66",
        acceptedAnswers: iqIntAccepted(66),
      },
      {
        label: "Câu 88: (X + 2)/44 = 24/32 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "31",
        acceptedAnswers: iqIntAccepted(31),
      },
      {
        label: "Câu 89: 723 × X − 223 × X = 1000 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: "Câu 90: X × 16 + 54 × X = 700 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "10",
        acceptedAnswers: iqIntAccepted(10),
      },
      {
        label: "Câu 91: 435 + 24 : X = 500 − 65 + 24 : 3 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "3",
        acceptedAnswers: iqIntAccepted(3),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 86: (2 × X)/(5 × 3 × 4) = X/30 = 2/15 = 4/30 ⇒ X = 4.\n• Câu 87: 50/75 = 2/3 = 54/81 ⇒ X − 12 = 54 ⇒ X = 66.\n• Câu 88: 24/32 = 3/4 = 33/44 ⇒ X + 2 = 33 ⇒ X = 31.\n• Câu 89: (723 − 223) × X = 1000 ⇒ 500 × X = 1000 ⇒ X = 2.\n• Câu 90: X × (16 + 54) = 700 ⇒ X × 70 = 700 ⇒ X = 10.\n• Câu 91: 435 + 24 : X = 435 + 24 : 3 ⇒ X = 3.",
    },
    rubricGuide: "• Câu 86: (2 × X)/(5 × 3 × 4) = X/30 = 2/15 = 4/30 ⇒ X = 4.\n• Câu 87: 50/75 = 2/3 = 54/81 ⇒ X − 12 = 54 ⇒ X = 66.\n• Câu 88: 24/32 = 3/4 = 33/44 ⇒ X + 2 = 33 ⇒ X = 31.\n• Câu 89: (723 − 223) × X = 1000 ⇒ 500 × X = 1000 ⇒ X = 2.\n• Câu 90: X × (16 + 54) = 700 ⇒ X × 70 = 700 ⇒ X = 10.\n• Câu 91: 435 + 24 : X = 435 + 24 : 3 ⇒ X = 3.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_07",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 92 → Câu 97",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 92 → Câu 97) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 92 → Câu 97)",
    steps: [
      {
        label: "Câu 92: 327 × (126 + X) = 67035 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "79",
        acceptedAnswers: iqIntAccepted(79),
      },
      {
        label: "Câu 93: X × 62 + X × 38 = 4200 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "42",
        acceptedAnswers: iqIntAccepted(42),
      },
      {
        label: "Câu 94: X : 48 : 25 = 374 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "448 800",
        acceptedAnswers: iqIntAccepted(448800),
      },
      {
        label: "Câu 95: (22/5 : y) = 44/5 : 5/2 (viết dạng phân số tối giản a/b) ⇒ y =",
        placeholder: "Nhập phân số a/b",
        displayAnswer: "5/4",
        acceptedAnswers: iqFracAccepted(5, 4),
      },
      {
        label: "Câu 96: 55 × y + 46 × y − y = 3600 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "36",
        acceptedAnswers: iqIntAccepted(36),
      },
      {
        label: "Câu 97: (55 + 65 + 75 + 85 + 95) : y = 5 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "75",
        acceptedAnswers: iqIntAccepted(75),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 92: 126 + X = 67035 : 327 = 205 ⇒ X = 205 − 126 = 79.\n• Câu 93: X × (62 + 38) = 4200 ⇒ X × 100 = 4200 ⇒ X = 42.\n• Câu 94: X : 48 = 374 × 25 = 9350 ⇒ X = 9350 × 48 = 448 800.\n• Câu 95: 22/5 : y = 44/5 × 2/5 = 88/25 ⇒ y = 22/5 : 88/25 = 22/5 × 25/88 = 5/4.\n• Câu 96: y × (55 + 46 − 1) = 3600 ⇒ y × 100 = 3600 ⇒ y = 36.\n• Câu 97: 375 : y = 5 ⇒ y = 375 : 5 = 75.",
    },
    rubricGuide: "• Câu 92: 126 + X = 67035 : 327 = 205 ⇒ X = 205 − 126 = 79.\n• Câu 93: X × (62 + 38) = 4200 ⇒ X × 100 = 4200 ⇒ X = 42.\n• Câu 94: X : 48 = 374 × 25 = 9350 ⇒ X = 9350 × 48 = 448 800.\n• Câu 95: 22/5 : y = 44/5 × 2/5 = 88/25 ⇒ y = 22/5 : 88/25 = 22/5 × 25/88 = 5/4.\n• Câu 96: y × (55 + 46 − 1) = 3600 ⇒ y × 100 = 3600 ⇒ y = 36.\n• Câu 97: 375 : y = 5 ⇒ y = 375 : 5 = 75.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_08",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 98 → Câu 102",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 98 → Câu 102) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 98 → Câu 102)",
    steps: [
      {
        label: "Câu 98: 285 × y + y × 115 = 800 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: "Câu 99: y/12 + 5/6 − 3/4 = 2/3 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "7",
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: "Câu 100: (y : 4/5) = 25/8 : 5/4 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: "Câu 101: y × 1/5 + y × 3/10 + 1/2 × y = 500 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "500",
        acceptedAnswers: iqIntAccepted(500),
      },
      {
        label: "Câu 102: (55 + 65 + 75 + 85 + 95 + 105) : y = 5 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "96",
        acceptedAnswers: iqIntAccepted(96),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 98: y × (285 + 115) = 800 ⇒ y × 400 = 800 ⇒ y = 2.\n• Câu 99: y/12 + 5/6 = 2/3 + 3/4 = 17/12 ⇒ y/12 = 17/12 − 10/12 = 7/12 ⇒ y = 7.\n• Câu 100: y : 4/5 = 25/8 × 4/5 = 5/2 ⇒ y = 5/2 × 4/5 = 2.\n• Câu 101: y × (2/10 + 3/10 + 5/10) = y × 1 = 500 ⇒ y = 500.\n• Câu 102: 480 : y = 5 ⇒ y = 480 : 5 = 96.",
    },
    rubricGuide: "• Câu 98: y × (285 + 115) = 800 ⇒ y × 400 = 800 ⇒ y = 2.\n• Câu 99: y/12 + 5/6 = 2/3 + 3/4 = 17/12 ⇒ y/12 = 17/12 − 10/12 = 7/12 ⇒ y = 7.\n• Câu 100: y : 4/5 = 25/8 × 4/5 = 5/2 ⇒ y = 5/2 × 4/5 = 2.\n• Câu 101: y × (2/10 + 3/10 + 5/10) = y × 1 = 500 ⇒ y = 500.\n• Câu 102: 480 : y = 5 ⇒ y = 480 : 5 = 96.",
  }),
  iqFill({
    id: "toan_iq_cd3_pa2_09",
    lessonId: "toan_iq_cd3_pa_2",
    sourceRef: "Chuyên đề 3, Phần A – Câu 103 → Câu 107",
    difficulty: "nang_cao",
    prompt: "(Phần A – Câu 103 → Câu 107) Tìm thành phần chưa biết trong các biểu thức và phân số sau:",
    expression: "Tìm X, y, a (Câu 103 → Câu 107)",
    steps: [
      {
        label: "Câu 103: 1/2 + 1/6 + 1/12 + 1/20 = y/20 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "16",
        acceptedAnswers: iqIntAccepted(16),
      },
      {
        label: "Câu 104: 666 − 444 − 222 − y = 0 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 105: Tìm các số tự nhiên x biết x < 3 (viết cách nhau bởi dấu chấm phẩy) ⇒ x =",
        placeholder: "Ví dụ: 0; 1; 2",
        displayAnswer: "0; 1; 2",
        acceptedAnswers: ["0; 1; 2","0, 1, 2","0;1;2"],
      },
      {
        label: "Câu 106: x − 4872 = 56231 ⇒ x =",
        placeholder: "Nhập x",
        displayAnswer: "61 103",
        acceptedAnswers: iqIntAccepted(61103),
      },
      {
        label: "Câu 107: 65 × y × 5 = 650 ⇒ y =",
        placeholder: "Nhập y",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      }
    ],
    hints: {
      step1: "Rút gọn phân số hoặc quy đồng mẫu số chung để đưa hai phân số về cùng mẫu số hoặc cùng tử số.",
      step2: "Với các bài dãy phân số 1/2 + 1/6 + 1/12 + …, tách thành hiệu 1 − 1/2 + 1/2 − 1/3 + … để khử liên tiếp.",
      step3: "• Câu 103: 1/2 + 1/6 + 1/12 + 1/20 = (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 4/5 = 16/20 ⇒ y = 16 (lưu ý: trang 21 đáp án gốc chép nhầm 1/6 thành 1/5 nên ra 50/3; với đề gốc 1/6 thì y = 16).\n• Câu 104: 222 − 222 − y = 0 ⇒ 0 − y = 0 ⇒ y = 0.\n• Câu 105: Các số tự nhiên nhỏ hơn 3 là 0; 1; 2.\n• Câu 106: x = 56231 + 4872 = 61 103.\n• Câu 107: 65 × y = 650 : 5 = 130 ⇒ y = 130 : 65 = 2.",
    },
    rubricGuide: "• Câu 103: 1/2 + 1/6 + 1/12 + 1/20 = (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) = 4/5 = 16/20 ⇒ y = 16 (lưu ý: trang 21 đáp án gốc chép nhầm 1/6 thành 1/5 nên ra 50/3; với đề gốc 1/6 thì y = 16).\n• Câu 104: 222 − 222 − y = 0 ⇒ 0 − y = 0 ⇒ y = 0.\n• Câu 105: Các số tự nhiên nhỏ hơn 3 là 0; 1; 2.\n• Câu 106: x = 56231 + 4872 = 61 103.\n• Câu 107: 65 × y = 650 : 5 = 130 ⇒ y = 130 : 65 = 2.",
  })
];
