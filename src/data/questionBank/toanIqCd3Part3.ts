import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

/**
 * Chuyên đề 3: Tìm X — Phần 3 (Phần B: Bài tập tự luyện, HSG – Bài 1 → Bài 12, 60 phương trình)
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD3_PART3_QUESTIONS: Question[] = [
  iqFill({
    id: "toan_iq_cd3_pb_b01",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 1",
    difficulty: "van_dung",
    prompt: "(Phần B – Bài 1) Tìm x:",
    expression: "Bài 1: Tìm x",
    steps: [
      {
        label: "a) 1200 : 24 − (17 − x) = 36 ⇒ x =",
        placeholder: "Nhập x",
        displayAnswer: "3",
        acceptedAnswers: iqIntAccepted(3),
      },
      {
        label: "b) 9 × (x + 5) = 729 ⇒ x =",
        placeholder: "Nhập x",
        displayAnswer: "76",
        acceptedAnswers: iqIntAccepted(76),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) 50 − (17 − x) = 36 ⇒ 17 − x = 14 ⇒ x = 3.\n• b) x + 5 = 729 : 9 = 81 ⇒ x = 76.",
    },
    rubricGuide: "• a) 50 − (17 − x) = 36 ⇒ 17 − x = 14 ⇒ x = 3.\n• b) x + 5 = 729 : 9 = 81 ⇒ x = 76.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b02",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 2",
    difficulty: "van_dung",
    prompt: "(Phần B – Bài 2) Tìm Y:",
    expression: "Bài 2: Tìm Y",
    steps: [
      {
        label: "a) 5 × (Y + 345) = 3160 ⇒ Y =",
        placeholder: "Nhập Y",
        displayAnswer: "287",
        acceptedAnswers: iqIntAccepted(287),
      },
      {
        label: "b) 1003 < Y + 999 < 1005 (Y là số tự nhiên) ⇒ Y =",
        placeholder: "Nhập Y",
        displayAnswer: "5",
        acceptedAnswers: iqIntAccepted(5),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) Y + 345 = 3160 : 5 = 632 ⇒ Y = 287.\n• b) Y + 999 = 1004 ⇒ Y = 1004 − 999 = 5.",
    },
    rubricGuide: "• a) Y + 345 = 3160 : 5 = 632 ⇒ Y = 287.\n• b) Y + 999 = 1004 ⇒ Y = 1004 − 999 = 5.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b03",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 3",
    difficulty: "nang_cao",
    prompt: "(Phần B – Bài 3) Tìm X theo cấu tạo số:",
    expression: "Bài 3: Tìm X theo cấu tạo số",
    steps: [
      {
        label: "abc + cba = 111 × X (trong đó a > b > c > 2 và X là số tự nhiên nhỏ hơn 10) ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "8",
        acceptedAnswers: iqIntAccepted(8),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• abc + cba = XXX (phép cộng không nhớ vì X < 10). Vì a > b > c > 2 nên c ≥ 3, b ≥ 4. Ở hàng chục: b + b = X ⇒ 2 × b = X < 10 ⇒ b = 4 và X = 8 (ví dụ 543 + 345 = 888 = 111 × 8).",
    },
    rubricGuide: "• abc + cba = XXX (phép cộng không nhớ vì X < 10). Vì a > b > c > 2 nên c ≥ 3, b ≥ 4. Ở hàng chục: b + b = X ⇒ 2 × b = X < 10 ⇒ b = 4 và X = 8 (ví dụ 543 + 345 = 888 = 111 × 8).",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b04",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 4",
    difficulty: "co_ban",
    prompt: "(Phần B – Bài 4) Tìm X (các phép tính cơ bản):",
    expression: "Bài 4: Tìm X (các phép tính cơ bản)",
    steps: [
      {
        label: "a) X + 678 = 2813 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2135",
        acceptedAnswers: iqIntAccepted(2135),
      },
      {
        label: "b) 4529 + X = 7685 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "3156",
        acceptedAnswers: iqIntAccepted(3156),
      },
      {
        label: "c) X − 358 = 4768 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "5126",
        acceptedAnswers: iqIntAccepted(5126),
      },
      {
        label: "d) 2495 − X = 698 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "1797",
        acceptedAnswers: iqIntAccepted(1797),
      },
      {
        label: "e) X × 23 = 3082 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "134",
        acceptedAnswers: iqIntAccepted(134),
      },
      {
        label: "f) 36 × X = 27612 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "767",
        acceptedAnswers: iqIntAccepted(767),
      },
      {
        label: "g) X : 42 = 938 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "39 396",
        acceptedAnswers: iqIntAccepted(39396),
      },
      {
        label: "h) 4080 : X = 24 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "170",
        acceptedAnswers: iqIntAccepted(170),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X = 2813 − 678 = 2135.\n• b) X = 7685 − 4529 = 3156.\n• c) X = 4768 + 358 = 5126.\n• d) X = 2495 − 698 = 1797.\n• e) X = 3082 : 23 = 134.\n• f) X = 27612 : 36 = 767.\n• g) X = 938 × 42 = 39 396.\n• h) X = 4080 : 24 = 170.",
    },
    rubricGuide: "• a) X = 2813 − 678 = 2135.\n• b) X = 7685 − 4529 = 3156.\n• c) X = 4768 + 358 = 5126.\n• d) X = 2495 − 698 = 1797.\n• e) X = 3082 : 23 = 134.\n• f) X = 27612 : 36 = 767.\n• g) X = 938 × 42 = 39 396.\n• h) X = 4080 : 24 = 170.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b05",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 5",
    difficulty: "co_ban",
    prompt: "(Phần B – Bài 5) Tìm X (rút gọn vế phải trước):",
    expression: "Bài 5: Tìm X (rút gọn vế phải trước)",
    steps: [
      {
        label: "a) X + 6734 = 3478 + 5782 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2526",
        acceptedAnswers: iqIntAccepted(2526),
      },
      {
        label: "b) 2054 + X = 4725 − 279 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2392",
        acceptedAnswers: iqIntAccepted(2392),
      },
      {
        label: "c) X − 3254 = 237 × 145 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "37 619",
        acceptedAnswers: iqIntAccepted(37619),
      },
      {
        label: "d) 124 + X = 44658 : 54 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "703",
        acceptedAnswers: iqIntAccepted(703),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X + 6734 = 9260 ⇒ X = 2526.\n• b) 2054 + X = 4446 ⇒ X = 2392.\n• c) X − 3254 = 34365 ⇒ X = 37 619.\n• d) 124 + X = 827 ⇒ X = 703.",
    },
    rubricGuide: "• a) X + 6734 = 9260 ⇒ X = 2526.\n• b) 2054 + X = 4446 ⇒ X = 2392.\n• c) X − 3254 = 34365 ⇒ X = 37 619.\n• d) 124 + X = 827 ⇒ X = 703.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b06",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 6",
    difficulty: "van_dung",
    prompt: "(Phần B – Bài 6) Tìm X (rút gọn vế phải với nhân, chia):",
    expression: "Bài 6: Tìm X (rút gọn vế phải với nhân, chia)",
    steps: [
      {
        label: "a) X × 24 = 3027 + 2589 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "234",
        acceptedAnswers: iqIntAccepted(234),
      },
      {
        label: "b) 42 × X = 24024 − 8274 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "375",
        acceptedAnswers: iqIntAccepted(375),
      },
      {
        label: "c) X : 54 = 246 × 185 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2 457 540",
        acceptedAnswers: iqIntAccepted(2457540),
      },
      {
        label: "d) 134260 : X = 13230 : 54 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "548",
        acceptedAnswers: iqIntAccepted(548),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X × 24 = 5616 ⇒ X = 234.\n• b) 42 × X = 15750 ⇒ X = 375.\n• c) X : 54 = 45510 ⇒ X = 2 457 540.\n• d) 134260 : X = 245 ⇒ X = 548.",
    },
    rubricGuide: "• a) X × 24 = 5616 ⇒ X = 234.\n• b) 42 × X = 15750 ⇒ X = 375.\n• c) X : 54 = 45510 ⇒ X = 2 457 540.\n• d) 134260 : X = 245 ⇒ X = 548.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b07",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 7",
    difficulty: "van_dung",
    prompt: "(Phần B – Bài 7) Tìm x (biểu thức có dấu ngoặc):",
    expression: "Bài 7: Tìm x (biểu thức có dấu ngoặc)",
    steps: [
      {
        label: "a) (X + 268) × 137 = 48498 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "86",
        acceptedAnswers: iqIntAccepted(86),
      },
      {
        label: "b) (X + 3217) : 215 = 348 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "71 603",
        acceptedAnswers: iqIntAccepted(71603),
      },
      {
        label: "c) (X − 2048) : 145 = 246 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "37 718",
        acceptedAnswers: iqIntAccepted(37718),
      },
      {
        label: "d) (2043 − X) × 84 = 132552 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "465",
        acceptedAnswers: iqIntAccepted(465),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X + 268 = 354 ⇒ X = 86.\n• b) X + 3217 = 74820 ⇒ X = 71 603.\n• c) X − 2048 = 35670 ⇒ X = 37 718.\n• d) 2043 − X = 1578 ⇒ X = 465.",
    },
    rubricGuide: "• a) X + 268 = 354 ⇒ X = 86.\n• b) X + 3217 = 74820 ⇒ X = 71 603.\n• c) X − 2048 = 35670 ⇒ X = 37 718.\n• d) 2043 − X = 1578 ⇒ X = 465.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b08",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 8",
    difficulty: "van_dung",
    prompt: "(Phần B – Bài 8) Tìm X (biểu thức hai phép tính):",
    expression: "Bài 8: Tìm X (biểu thức hai phép tính)",
    steps: [
      {
        label: "a) X × 124 + 5276 = 48304 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "347",
        acceptedAnswers: iqIntAccepted(347),
      },
      {
        label: "b) X × 45 − 3209 = 13036 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "361",
        acceptedAnswers: iqIntAccepted(361),
      },
      {
        label: "c) X : 125 × 64 = 4608 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "9000",
        acceptedAnswers: iqIntAccepted(9000),
      },
      {
        label: "d) X : 48 : 25 = 374 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "448 800",
        acceptedAnswers: iqIntAccepted(448800),
      },
      {
        label: "e) 12925 : X + 3247 = 3522 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "47",
        acceptedAnswers: iqIntAccepted(47),
      },
      {
        label: "f) 17658 : X − 178 = 149 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "54",
        acceptedAnswers: iqIntAccepted(54),
      },
      {
        label: "g) 15892 : X × 96 = 5568 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "274",
        acceptedAnswers: iqIntAccepted(274),
      },
      {
        label: "h) 117504 : X : 72 = 48 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "34",
        acceptedAnswers: iqIntAccepted(34),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X × 124 = 43028 ⇒ X = 347.\n• b) X × 45 = 16245 ⇒ X = 361.\n• c) X : 125 = 72 ⇒ X = 9000.\n• d) X : 48 = 9350 ⇒ X = 448 800.\n• e) 12925 : X = 275 ⇒ X = 47.\n• f) 17658 : X = 327 ⇒ X = 54.\n• g) 15892 : X = 58 ⇒ X = 274.\n• h) 117504 : X = 3456 ⇒ X = 34.",
    },
    rubricGuide: "• a) X × 124 = 43028 ⇒ X = 347.\n• b) X × 45 = 16245 ⇒ X = 361.\n• c) X : 125 = 72 ⇒ X = 9000.\n• d) X : 48 = 9350 ⇒ X = 448 800.\n• e) 12925 : X = 275 ⇒ X = 47.\n• f) 17658 : X = 327 ⇒ X = 54.\n• g) 15892 : X = 58 ⇒ X = 274.\n• h) 117504 : X = 3456 ⇒ X = 34.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b09",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 9",
    difficulty: "van_dung",
    prompt: "(Phần B – Bài 9) Tìm X (biểu thức nhiều bước):",
    expression: "Bài 9: Tìm X (biểu thức nhiều bước)",
    steps: [
      {
        label: "a) 75 × (X + 157) = 24450 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "169",
        acceptedAnswers: iqIntAccepted(169),
      },
      {
        label: "b) 14700 : (X + 47) = 84 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "128",
        acceptedAnswers: iqIntAccepted(128),
      },
      {
        label: "c) 69 × (X − 157) = 18837 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "430",
        acceptedAnswers: iqIntAccepted(430),
      },
      {
        label: "d) 41846 : (X − 384) = 98 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "811",
        acceptedAnswers: iqIntAccepted(811),
      },
      {
        label: "e) 7649 + X × 54 = 33137 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "472",
        acceptedAnswers: iqIntAccepted(472),
      },
      {
        label: "f) 35320 − X × 72 = 13072 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "309",
        acceptedAnswers: iqIntAccepted(309),
      },
      {
        label: "g) 4057 + (X : 38) = 20395 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "620 844",
        acceptedAnswers: iqIntAccepted(620844),
      },
      {
        label: "h) 21683 − (X : 47) = 4857 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "790 822",
        acceptedAnswers: iqIntAccepted(790822),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X + 157 = 326 ⇒ X = 169.\n• b) X + 47 = 175 ⇒ X = 128.\n• c) X − 157 = 273 ⇒ X = 430.\n• d) X − 384 = 427 ⇒ X = 811.\n• e) X × 54 = 25488 ⇒ X = 472.\n• f) X × 72 = 22248 ⇒ X = 309.\n• g) X : 38 = 16338 ⇒ X = 620 844.\n• h) X : 47 = 16826 ⇒ X = 790 822.",
    },
    rubricGuide: "• a) X + 157 = 326 ⇒ X = 169.\n• b) X + 47 = 175 ⇒ X = 128.\n• c) X − 157 = 273 ⇒ X = 430.\n• d) X − 384 = 427 ⇒ X = 811.\n• e) X × 54 = 25488 ⇒ X = 472.\n• f) X × 72 = 22248 ⇒ X = 309.\n• g) X : 38 = 16338 ⇒ X = 620 844.\n• h) X : 47 = 16826 ⇒ X = 790 822.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b10",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 10",
    difficulty: "nang_cao",
    prompt: "(Phần B – Bài 10) Tìm X (nâng cao với ẩn ở số trừ và số chia):",
    expression: "Bài 10: Tìm X (nâng cao với ẩn ở số trừ và số chia)",
    steps: [
      {
        label: "a) 327 × (126 + X) = 67035 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "79",
        acceptedAnswers: iqIntAccepted(79),
      },
      {
        label: "b) 10208 : (108 + X) = 58 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "68",
        acceptedAnswers: iqIntAccepted(68),
      },
      {
        label: "c) 68 × (236 − X) = 9860 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "91",
        acceptedAnswers: iqIntAccepted(91),
      },
      {
        label: "d) 17856 : (405 − X) = 48 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "33",
        acceptedAnswers: iqIntAccepted(33),
      },
      {
        label: "e) 4768 + 85 × X = 25763 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "247",
        acceptedAnswers: iqIntAccepted(247),
      },
      {
        label: "f) 43575 − 75 × X = 4275 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "524",
        acceptedAnswers: iqIntAccepted(524),
      },
      {
        label: "g) 3257 + 25286 : X = 3304 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "538",
        acceptedAnswers: iqIntAccepted(538),
      },
      {
        label: "h) 3132 − 19832 : X = 3058 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "268",
        acceptedAnswers: iqIntAccepted(268),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) 126 + X = 205 ⇒ X = 79.\n• b) 108 + X = 176 ⇒ X = 68.\n• c) 236 − X = 145 ⇒ X = 91.\n• d) 405 − X = 372 ⇒ X = 33.\n• e) 85 × X = 20995 ⇒ X = 247.\n• f) 75 × X = 39300 ⇒ X = 524.\n• g) 25286 : X = 47 ⇒ X = 538.\n• h) 19832 : X = 74 ⇒ X = 268.",
    },
    rubricGuide: "• a) 126 + X = 205 ⇒ X = 79.\n• b) 108 + X = 176 ⇒ X = 68.\n• c) 236 − X = 145 ⇒ X = 91.\n• d) 405 − X = 372 ⇒ X = 33.\n• e) 85 × X = 20995 ⇒ X = 247.\n• f) 75 × X = 39300 ⇒ X = 524.\n• g) 25286 : X = 47 ⇒ X = 538.\n• h) 19832 : X = 74 ⇒ X = 268.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b11",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 11",
    difficulty: "nang_cao",
    prompt: "(Phần B – Bài 11) Tìm X (đặt thừa số chung / số chia chung):",
    expression: "Bài 11: Tìm X (đặt thừa số chung / số chia chung)",
    steps: [
      {
        label: "a) X × 62 + X × 38 = 4200 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "42",
        acceptedAnswers: iqIntAccepted(42),
      },
      {
        label: "b) X × 186 − X × 86 = 3400 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "34",
        acceptedAnswers: iqIntAccepted(34),
      },
      {
        label: "c) X × 623 − X × 123 = 1000 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "2",
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: "d) X × 75 + 57 × X = 32604 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "247",
        acceptedAnswers: iqIntAccepted(247),
      },
      {
        label: "e) 125 × X − X × 47 = 25350 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "325",
        acceptedAnswers: iqIntAccepted(325),
      },
      {
        label: "f) 216 : X + 34 : X = 10 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "25",
        acceptedAnswers: iqIntAccepted(25),
      },
      {
        label: "g) 2125 : X − 125 : X = 100 ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "20",
        acceptedAnswers: iqIntAccepted(20),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) X × 100 = 4200 ⇒ X = 42.\n• b) X × 100 = 3400 ⇒ X = 34.\n• c) X × 500 = 1000 ⇒ X = 2.\n• d) X × 132 = 32604 ⇒ X = 247.\n• e) X × 78 = 25350 ⇒ X = 325.\n• f) (216 + 34) : X = 10 ⇒ 250 : X = 10 ⇒ X = 25.\n• g) (2125 − 125) : X = 100 ⇒ 2000 : X = 100 ⇒ X = 20.",
    },
    rubricGuide: "• a) X × 100 = 4200 ⇒ X = 42.\n• b) X × 100 = 3400 ⇒ X = 34.\n• c) X × 500 = 1000 ⇒ X = 2.\n• d) X × 132 = 32604 ⇒ X = 247.\n• e) X × 78 = 25350 ⇒ X = 325.\n• f) (216 + 34) : X = 10 ⇒ 250 : X = 10 ⇒ X = 25.\n• g) (2125 − 125) : X = 100 ⇒ 2000 : X = 100 ⇒ X = 20.",
  }),
  iqFill({
    id: "toan_iq_cd3_pb_b12",
    lessonId: "toan_iq_cd3_pb",
    sourceRef: "Chuyên đề 3, Phần B – Bài 12",
    difficulty: "nang_cao",
    prompt: "(Phần B – Bài 12) Tìm X (theo cấu tạo số đặc biệt):",
    expression: "Bài 12: Tìm X (theo cấu tạo số đặc biệt)",
    steps: [
      {
        label: "a) X × a = aa (với a là chữ số khác 0) ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "11",
        acceptedAnswers: iqIntAccepted(11),
      },
      {
        label: "b) ab × X = abab (với ab là số có hai chữ số) ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "101",
        acceptedAnswers: iqIntAccepted(101),
      },
      {
        label: "c) abc × X = abcabc (với abc là số có ba chữ số) ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "1001",
        acceptedAnswers: iqIntAccepted(1001),
      },
      {
        label: "d) ab0ab0 : X = ab (với ab là số có hai chữ số) ⇒ X =",
        placeholder: "Nhập X",
        displayAnswer: "10 010",
        acceptedAnswers: iqIntAccepted(10010),
      }
    ],
    hints: {
      step1: "Xác định thứ tự gỡ từng phép tính từ ngoài vào trong (cộng/trừ trước hay nhân/chia trước tùy theo dấu ngoặc).",
      step2: "Nhớ quy tắc: muốn tìm số chia lấy số bị chia chia thương; muốn tìm số trừ lấy số bị trừ trừ hiệu.",
      step3: "• a) aa = 11 × a ⇒ X = 11.\n• b) abab = 101 × ab ⇒ X = 101.\n• c) abcabc = 1001 × abc ⇒ X = 1001.\n• d) ab0ab0 = 10 000 × ab + 10 × ab = 10 010 × ab ⇒ X = 10 010.",
    },
    rubricGuide: "• a) aa = 11 × a ⇒ X = 11.\n• b) abab = 101 × ab ⇒ X = 101.\n• c) abcabc = 1001 × abc ⇒ X = 1001.\n• d) ab0ab0 = 10 000 × ab + 10 × ab = 10 010 × ab ⇒ X = 10 010.",
  })
];
