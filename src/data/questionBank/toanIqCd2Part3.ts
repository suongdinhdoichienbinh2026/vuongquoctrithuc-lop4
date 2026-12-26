import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

/**
 * Chuyên đề 2: Tính giá trị biểu thức – Tính nhanh — Phần 3
 * Gồm 100% Phần I – Bài 3 (123 câu tính bằng cách thuận tiện nhất: Câu 1 → Câu 123).
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD2_PART3_QUESTIONS: Question[] = [
  iqFill({
    id: "toan_iq_cd2_p1_b3_01",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 1 → Câu 6",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 1 → Câu 6) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 1 → Câu 6)",
    steps: [
      {
        label: "Câu 1: 4156 + 3844 + 1890 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "9890",
        acceptedAnswers: iqIntAccepted(9890),
      },
      {
        label: "Câu 2: 2345 × 7 + 2345 × 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "23 450",
        acceptedAnswers: iqIntAccepted(23450),
      },
      {
        label: "Câu 3: 156 × 2 × 5 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1560",
        acceptedAnswers: iqIntAccepted(1560),
      },
      {
        label: "Câu 4: 568 × 6 + 568 × 4 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5680",
        acceptedAnswers: iqIntAccepted(5680),
      },
      {
        label: "Câu 5: 456 : 100 + 344 : 100 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "8",
        acceptedAnswers: iqIntAccepted(8),
      },
      {
        label: "Câu 6: 125 × 4 × 25 × 8 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "100 000",
        acceptedAnswers: iqIntAccepted(100000),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 1: 4156 + 3844 + 1890 = 9890.\n• Câu 2: 2345 × 7 + 2345 × 3 = 23 450.\n• Câu 3: 156 × 2 × 5 = 1560.\n• Câu 4: 568 × 6 + 568 × 4 = 5680.\n• Câu 5: 456 : 100 + 344 : 100 = 8.\n• Câu 6: 125 × 4 × 25 × 8 = 100 000.",
    },
    rubricGuide: "• Câu 1: 4156 + 3844 + 1890 = 9890.\n• Câu 2: 2345 × 7 + 2345 × 3 = 23 450.\n• Câu 3: 156 × 2 × 5 = 1560.\n• Câu 4: 568 × 6 + 568 × 4 = 5680.\n• Câu 5: 456 : 100 + 344 : 100 = 8.\n• Câu 6: 125 × 4 × 25 × 8 = 100 000.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_02",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 7 → Câu 12",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 7 → Câu 12) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 7 → Câu 12)",
    steps: [
      {
        label: "Câu 7: 45600 × 2 × 5 : 100 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "4560",
        acceptedAnswers: iqIntAccepted(4560),
      },
      {
        label: "Câu 8: 3238 × 5 × 2 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "32 380",
        acceptedAnswers: iqIntAccepted(32380),
      },
      {
        label: "Câu 9: 450 : 10 + 4500 : 100 + 45000 : 1000 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "135",
        acceptedAnswers: iqIntAccepted(135),
      },
      {
        label: "Câu 10: 505 × 20 × 5 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "50 500",
        acceptedAnswers: iqIntAccepted(50500),
      },
      {
        label: "Câu 11: 5 × 912 × 20 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "91 200",
        acceptedAnswers: iqIntAccepted(91200),
      },
      {
        label: "Câu 12: 4537 × 2 + 4537 × 8 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "45 370",
        acceptedAnswers: iqIntAccepted(45370),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 7: 45600 × 2 × 5 : 100 = 4560.\n• Câu 8: 3238 × 5 × 2 = 32 380.\n• Câu 9: 450 : 10 + 4500 : 100 + 45000 : 1000 = 135.\n• Câu 10: 505 × 20 × 5 = 50 500.\n• Câu 11: 5 × 912 × 20 = 91 200.\n• Câu 12: 4537 × 2 + 4537 × 8 = 45 370.",
    },
    rubricGuide: "• Câu 7: 45600 × 2 × 5 : 100 = 4560.\n• Câu 8: 3238 × 5 × 2 = 32 380.\n• Câu 9: 450 : 10 + 4500 : 100 + 45000 : 1000 = 135.\n• Câu 10: 505 × 20 × 5 = 50 500.\n• Câu 11: 5 × 912 × 20 = 91 200.\n• Câu 12: 4537 × 2 + 4537 × 8 = 45 370.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_03",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 13 → Câu 18",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 13 → Câu 18) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 13 → Câu 18)",
    steps: [
      {
        label: "Câu 13: 25 × 876 × 4 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "87 600",
        acceptedAnswers: iqIntAccepted(87600),
      },
      {
        label: "Câu 14: 5 × 333 × 2 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3330",
        acceptedAnswers: iqIntAccepted(3330),
      },
      {
        label: "Câu 15: 5692 × 7 + 5692 + 2 × 5692 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "56 920",
        acceptedAnswers: iqIntAccepted(56920),
      },
      {
        label: "Câu 16: 100 − 99 + 98 − 97 + 96 − 95 + 94 − 93 + 92 − 91 + 90 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "95",
        acceptedAnswers: iqIntAccepted(95),
      },
      {
        label: "Câu 17: 173 × 15 + 173 × 5 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3460",
        acceptedAnswers: iqIntAccepted(3460),
      },
      {
        label: "Câu 18: 2016 × 97 + 2016 × 2 + 2016 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "201 600",
        acceptedAnswers: iqIntAccepted(201600),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 13: 25 × 876 × 4 = 87 600.\n• Câu 14: 5 × 333 × 2 = 3330.\n• Câu 15: 5692 × 7 + 5692 + 2 × 5692 = 56 920.\n• Câu 16: 100 − 99 + 98 − 97 + 96 − 95 + 94 − 93 + 92 − 91 + 90 = 95.\n• Câu 17: 173 × 15 + 173 × 5 = 3460.\n• Câu 18: 2016 × 97 + 2016 × 2 + 2016 = 201 600.",
    },
    rubricGuide: "• Câu 13: 25 × 876 × 4 = 87 600.\n• Câu 14: 5 × 333 × 2 = 3330.\n• Câu 15: 5692 × 7 + 5692 + 2 × 5692 = 56 920.\n• Câu 16: 100 − 99 + 98 − 97 + 96 − 95 + 94 − 93 + 92 − 91 + 90 = 95.\n• Câu 17: 173 × 15 + 173 × 5 = 3460.\n• Câu 18: 2016 × 97 + 2016 × 2 + 2016 = 201 600.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_04",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 19 → Câu 24",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 19 → Câu 24) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 19 → Câu 24)",
    steps: [
      {
        label: "Câu 19: 378 × 996 + 378 × 2 + 378 × 2 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "378 000",
        acceptedAnswers: iqIntAccepted(378000),
      },
      {
        label: "Câu 20: 256 × 75 + 256 × 22 + 256 × 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "25 600",
        acceptedAnswers: iqIntAccepted(25600),
      },
      {
        label: "Câu 21: 345 + 2314 + 655 + 686 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "4000",
        acceptedAnswers: iqIntAccepted(4000),
      },
      {
        label: "Câu 22: 666 + 564 + 426 + 334 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1990",
        acceptedAnswers: iqIntAccepted(1990),
      },
      {
        label: "Câu 23: 309 + 653 + 691 + 347 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "2000",
        acceptedAnswers: iqIntAccepted(2000),
      },
      {
        label: "Câu 24: 186 + 72 + 43 + 28 + 14 + 57 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "400",
        acceptedAnswers: iqIntAccepted(400),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 19: 378 × 996 + 378 × 2 + 378 × 2 = 378 000.\n• Câu 20: 256 × 75 + 256 × 22 + 256 × 3 = 25 600.\n• Câu 21: 345 + 2314 + 655 + 686 = 4000.\n• Câu 22: 666 + 564 + 426 + 334 = 1990.\n• Câu 23: 309 + 653 + 691 + 347 = 2000.\n• Câu 24: 186 + 72 + 43 + 28 + 14 + 57 = 400.",
    },
    rubricGuide: "• Câu 19: 378 × 996 + 378 × 2 + 378 × 2 = 378 000.\n• Câu 20: 256 × 75 + 256 × 22 + 256 × 3 = 25 600.\n• Câu 21: 345 + 2314 + 655 + 686 = 4000.\n• Câu 22: 666 + 564 + 426 + 334 = 1990.\n• Câu 23: 309 + 653 + 691 + 347 = 2000.\n• Câu 24: 186 + 72 + 43 + 28 + 14 + 57 = 400.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_05",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 25 → Câu 30",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 25 → Câu 30) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 25 → Câu 30)",
    steps: [
      {
        label: "Câu 25: 345 − 612 + 1655 − 388 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1000",
        acceptedAnswers: iqIntAccepted(1000),
      },
      {
        label: "Câu 26: 567 + 1433 − 245 − 755 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1000",
        acceptedAnswers: iqIntAccepted(1000),
      },
      {
        label: "Câu 27: 1 + 2 + 3 + 4 + … + 19 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "190",
        acceptedAnswers: iqIntAccepted(190),
      },
      {
        label: "Câu 28: 346 × 234 − 346 × 133 − 346 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "34 600",
        acceptedAnswers: iqIntAccepted(34600),
      },
      {
        label: "Câu 29: 126 : 3 + 231 : 3 + 543 : 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "300",
        acceptedAnswers: iqIntAccepted(300),
      },
      {
        label: "Câu 30: 302 + 302 × 76 + 23 × 302 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "30 200",
        acceptedAnswers: iqIntAccepted(30200),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 25: 345 − 612 + 1655 − 388 = 1000.\n• Câu 26: 567 + 1433 − 245 − 755 = 1000.\n• Câu 27: 1 + 2 + 3 + … + 19 = (1 + 19) × 19 : 2 = 190.\n• Câu 28: 346 × 234 − 346 × 133 − 346 = 34 600.\n• Câu 29: 126 : 3 + 231 : 3 + 543 : 3 = 300.\n• Câu 30: 302 + 302 × 76 + 23 × 302 = 30 200.",
    },
    rubricGuide: "• Câu 25: 345 − 612 + 1655 − 388 = 1000.\n• Câu 26: 567 + 1433 − 245 − 755 = 1000.\n• Câu 27: 1 + 2 + 3 + … + 19 = (1 + 19) × 19 : 2 = 190.\n• Câu 28: 346 × 234 − 346 × 133 − 346 = 34 600.\n• Câu 29: 126 : 3 + 231 : 3 + 543 : 3 = 300.\n• Câu 30: 302 + 302 × 76 + 23 × 302 = 30 200.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_06",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 31 → Câu 36",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 31 → Câu 36) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 31 → Câu 36)",
    steps: [
      {
        label: "Câu 31: 432 : 6 − 234 : 6 + 102 : 6 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "50",
        acceptedAnswers: iqIntAccepted(50),
      },
      {
        label: "Câu 32: 649 × 100 + 3510 × 10 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "100 000",
        acceptedAnswers: iqIntAccepted(100000),
      },
      {
        label: "Câu 33: 1 + 2 + 3 + … + 197 + 198 + 199 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "19 900",
        acceptedAnswers: iqIntAccepted(19900),
      },
      {
        label: "Câu 34: 1986 × 57 + 1986 × 63 − 1986 × 110 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "19 860",
        acceptedAnswers: iqIntAccepted(19860),
      },
      {
        label: "Câu 35: 578 × 3 + 578 × 7 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5780",
        acceptedAnswers: iqIntAccepted(5780),
      },
      {
        label: "Câu 36: 155 × 24 − 155 × 4 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3100",
        acceptedAnswers: iqIntAccepted(3100),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 31: 432 : 6 − 234 : 6 + 102 : 6 = 50.\n• Câu 32: 649 × 100 + 3510 × 10 = 100 000.\n• Câu 33: (1 + 199) × 199 : 2 = 19 900.\n• Câu 34: 1986 × 57 + 1986 × 63 − 1986 × 110 = 19 860.\n• Câu 35: 578 × 3 + 578 × 7 = 5780.\n• Câu 36: 155 × 24 − 155 × 4 = 3100.",
    },
    rubricGuide: "• Câu 31: 432 : 6 − 234 : 6 + 102 : 6 = 50.\n• Câu 32: 649 × 100 + 3510 × 10 = 100 000.\n• Câu 33: (1 + 199) × 199 : 2 = 19 900.\n• Câu 34: 1986 × 57 + 1986 × 63 − 1986 × 110 = 19 860.\n• Câu 35: 578 × 3 + 578 × 7 = 5780.\n• Câu 36: 155 × 24 − 155 × 4 = 3100.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_07",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 37 → Câu 42",
    difficulty: "co_ban",
    prompt: "(Phần I – Bài 3: Câu 37 → Câu 42) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 37 → Câu 42)",
    steps: [
      {
        label: "Câu 37: 2709 × 12 − 2709 × 2 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "27 090",
        acceptedAnswers: iqIntAccepted(27090),
      },
      {
        label: "Câu 38: 4 × 28 × 125 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "14 000",
        acceptedAnswers: iqIntAccepted(14000),
      },
      {
        label: "Câu 39: 58 × 365 − 48 × 365 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3650",
        acceptedAnswers: iqIntAccepted(3650),
      },
      {
        label: "Câu 40: 219 : 3 + 381 : 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "200",
        acceptedAnswers: iqIntAccepted(200),
      },
      {
        label: "Câu 41: 69 × 72 − 58 × 72 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "792",
        acceptedAnswers: iqIntAccepted(792),
      },
      {
        label: "Câu 42: 83 × 57 − 83 × 46 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "913",
        acceptedAnswers: iqIntAccepted(913),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 37: 2709 × 12 − 2709 × 2 = 27 090.\n• Câu 38: 4 × 28 × 125 = 14 000.\n• Câu 39: 58 × 365 − 48 × 365 = 3650.\n• Câu 40: 219 : 3 + 381 : 3 = 200.\n• Câu 41: 69 × 72 − 58 × 72 = 792.\n• Câu 42: 83 × 57 − 83 × 46 = 913.",
    },
    rubricGuide: "• Câu 37: 2709 × 12 − 2709 × 2 = 27 090.\n• Câu 38: 4 × 28 × 125 = 14 000.\n• Câu 39: 58 × 365 − 48 × 365 = 3650.\n• Câu 40: 219 : 3 + 381 : 3 = 200.\n• Câu 41: 69 × 72 − 58 × 72 = 792.\n• Câu 42: 83 × 57 − 83 × 46 = 913.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_08",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 43 → Câu 48",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 43 → Câu 48) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 43 → Câu 48)",
    steps: [
      {
        label: "Câu 43: 249 : 3 − 69 : 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "60",
        acceptedAnswers: iqIntAccepted(60),
      },
      {
        label: "Câu 44: 5 × 376 × 20 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "37 600",
        acceptedAnswers: iqIntAccepted(37600),
      },
      {
        label: "Câu 45: 89 × 58 − 89 × 47 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "979",
        acceptedAnswers: iqIntAccepted(979),
      },
      {
        label: "Câu 46: 97 × 48 − 86 × 48 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "528",
        acceptedAnswers: iqIntAccepted(528),
      },
      {
        label: "Câu 47: 8 × 59 × 125 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "59 000",
        acceptedAnswers: iqIntAccepted(59000),
      },
      {
        label: "Câu 48: 101 × 686 − 686 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "68 600",
        acceptedAnswers: iqIntAccepted(68600),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 43: 249 : 3 − 69 : 3 = 60.\n• Câu 44: 5 × 376 × 20 = 37 600.\n• Câu 45: 89 × 58 − 89 × 47 = 979.\n• Câu 46: 97 × 48 − 86 × 48 = 528.\n• Câu 47: 8 × 59 × 125 = 59 000.\n• Câu 48: 101 × 686 − 686 = 68 600.",
    },
    rubricGuide: "• Câu 43: 249 : 3 − 69 : 3 = 60.\n• Câu 44: 5 × 376 × 20 = 37 600.\n• Câu 45: 89 × 58 − 89 × 47 = 979.\n• Câu 46: 97 × 48 − 86 × 48 = 528.\n• Câu 47: 8 × 59 × 125 = 59 000.\n• Câu 48: 101 × 686 − 686 = 68 600.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_09",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 49 → Câu 54",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 49 → Câu 54) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 49 → Câu 54)",
    steps: [
      {
        label: "Câu 49: 137 × 46 + 137 × 54 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "13 700",
        acceptedAnswers: iqIntAccepted(13700),
      },
      {
        label: "Câu 50: 85 × 58 − 47 × 85 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "935",
        acceptedAnswers: iqIntAccepted(935),
      },
      {
        label: "Câu 51: 8 × 78 × 125 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "78 000",
        acceptedAnswers: iqIntAccepted(78000),
      },
      {
        label: "Câu 52: 648 × 134 − 648 × 34 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "64 800",
        acceptedAnswers: iqIntAccepted(64800),
      },
      {
        label: "Câu 53: 478 × 136 − 478 × 36 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "47 800",
        acceptedAnswers: iqIntAccepted(47800),
      },
      {
        label: "Câu 54: 12 × 94 − 94 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1034",
        acceptedAnswers: iqIntAccepted(1034),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 49: 137 × 46 + 137 × 54 = 13 700.\n• Câu 50: 85 × 58 − 47 × 85 = 935.\n• Câu 51: 8 × 78 × 125 = 78 000.\n• Câu 52: 648 × 134 − 648 × 34 = 64 800.\n• Câu 53: 478 × 136 − 478 × 36 = 47 800.\n• Câu 54: 12 × 94 − 94 = 1034.",
    },
    rubricGuide: "• Câu 49: 137 × 46 + 137 × 54 = 13 700.\n• Câu 50: 85 × 58 − 47 × 85 = 935.\n• Câu 51: 8 × 78 × 125 = 78 000.\n• Câu 52: 648 × 134 − 648 × 34 = 64 800.\n• Câu 53: 478 × 136 − 478 × 36 = 47 800.\n• Câu 54: 12 × 94 − 94 = 1034.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_10",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 55 → Câu 60",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 55 → Câu 60) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 55 → Câu 60)",
    steps: [
      {
        label: "Câu 55: 486 × 48 + 486 × 52 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "48 600",
        acceptedAnswers: iqIntAccepted(48600),
      },
      {
        label: "Câu 56: 725 × 197 − 97 × 725 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "72 500",
        acceptedAnswers: iqIntAccepted(72500),
      },
      {
        label: "Câu 57: 579 × 72 + 579 × 28 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "57 900",
        acceptedAnswers: iqIntAccepted(57900),
      },
      {
        label: "Câu 58: 12 × 68 − 68 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "748",
        acceptedAnswers: iqIntAccepted(748),
      },
      {
        label: "Câu 59: 356 × 49 − 356 × 39 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3560",
        acceptedAnswers: iqIntAccepted(3560),
      },
      {
        label: "Câu 60: 125 × 67 − 125 × 57 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1250",
        acceptedAnswers: iqIntAccepted(1250),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 55: 486 × 48 + 486 × 52 = 48 600.\n• Câu 56: 725 × 197 − 97 × 725 = 72 500.\n• Câu 57: 579 × 72 + 579 × 28 = 57 900.\n• Câu 58: 12 × 68 − 68 = 748.\n• Câu 59: 356 × 49 − 356 × 39 = 3560.\n• Câu 60: 125 × 67 − 125 × 57 = 1250.",
    },
    rubricGuide: "• Câu 55: 486 × 48 + 486 × 52 = 48 600.\n• Câu 56: 725 × 197 − 97 × 725 = 72 500.\n• Câu 57: 579 × 72 + 579 × 28 = 57 900.\n• Câu 58: 12 × 68 − 68 = 748.\n• Câu 59: 356 × 49 − 356 × 39 = 3560.\n• Câu 60: 125 × 67 − 125 × 57 = 1250.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_11",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 61 → Câu 66",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 61 → Câu 66) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 61 → Câu 66)",
    steps: [
      {
        label: "Câu 61: 479 × 58 − 479 × 48 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "4790",
        acceptedAnswers: iqIntAccepted(4790),
      },
      {
        label: "Câu 62: 512 × 86 − 512 × 76 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5120",
        acceptedAnswers: iqIntAccepted(5120),
      },
      {
        label: "Câu 63: 11 × 136 − 136 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1360",
        acceptedAnswers: iqIntAccepted(1360),
      },
      {
        label: "Câu 64: 83 × 57 − 83 × 46 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "913",
        acceptedAnswers: iqIntAccepted(913),
      },
      {
        label: "Câu 65: 354 × 29 + 354 × 71 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "35 400",
        acceptedAnswers: iqIntAccepted(35400),
      },
      {
        label: "Câu 66: 395 × 25 × 4 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "39 500",
        acceptedAnswers: iqIntAccepted(39500),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 61: 479 × 58 − 479 × 48 = 4790.\n• Câu 62: 512 × 86 − 512 × 76 = 5120.\n• Câu 63: 11 × 136 − 136 = 1360.\n• Câu 64: 83 × 57 − 83 × 46 = 913.\n• Câu 65: 354 × 29 + 354 × 71 = 35 400.\n• Câu 66: 395 × 25 × 4 = 39 500.",
    },
    rubricGuide: "• Câu 61: 479 × 58 − 479 × 48 = 4790.\n• Câu 62: 512 × 86 − 512 × 76 = 5120.\n• Câu 63: 11 × 136 − 136 = 1360.\n• Câu 64: 83 × 57 − 83 × 46 = 913.\n• Câu 65: 354 × 29 + 354 × 71 = 35 400.\n• Câu 66: 395 × 25 × 4 = 39 500.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_12",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 67 → Câu 72",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 67 → Câu 72) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 67 → Câu 72)",
    steps: [
      {
        label: "Câu 67: 543 × 46 + 54 × 543 − 14300 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "40 000",
        acceptedAnswers: iqIntAccepted(40000),
      },
      {
        label: "Câu 68: (26 × 27 + 26 × 73) × (30 × 31 − 30) × (34 × 110 − 55 × 68) × (55 × 68 + 55 × 32) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 69: 134 × 5 + 134 × 4 + 134 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1340",
        acceptedAnswers: iqIntAccepted(1340),
      },
      {
        label: "Câu 70: 123 × 6 + 123 × 4 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1230",
        acceptedAnswers: iqIntAccepted(1230),
      },
      {
        label: "Câu 71: 34 × 11 + 66 × 11 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1100",
        acceptedAnswers: iqIntAccepted(1100),
      },
      {
        label: "Câu 72: 395 × 13 + 87 × 395 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "39 500",
        acceptedAnswers: iqIntAccepted(39500),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 67: 543 × 46 + 54 × 543 − 14300 = 40 000.\n• Câu 68: (26 × 27 + 26 × 73) × (30 × 31 − 30) × (34 × 110 − 55 × 68) × (55 × 68 + 55 × 32) = 0.\n• Câu 69: 134 × 5 + 134 × 4 + 134 = 1340.\n• Câu 70: 123 × 6 + 123 × 4 = 1230.\n• Câu 71: 34 × 11 + 66 × 11 = 1100.\n• Câu 72: 395 × 13 + 87 × 395 = 39 500.",
    },
    rubricGuide: "• Câu 67: 543 × 46 + 54 × 543 − 14300 = 40 000.\n• Câu 68: (26 × 27 + 26 × 73) × (30 × 31 − 30) × (34 × 110 − 55 × 68) × (55 × 68 + 55 × 32) = 0.\n• Câu 69: 134 × 5 + 134 × 4 + 134 = 1340.\n• Câu 70: 123 × 6 + 123 × 4 = 1230.\n• Câu 71: 34 × 11 + 66 × 11 = 1100.\n• Câu 72: 395 × 13 + 87 × 395 = 39 500.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_13",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 73 → Câu 78",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 73 → Câu 78) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 73 → Câu 78)",
    steps: [
      {
        label: "Câu 73: 289 × 45 − 25 × 289 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5780",
        acceptedAnswers: iqIntAccepted(5780),
      },
      {
        label: "Câu 74: 523 + 6 × 523 + 523 × 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5230",
        acceptedAnswers: iqIntAccepted(5230),
      },
      {
        label: "Câu 75: (34 + 66) × 5 × 20 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "10 000",
        acceptedAnswers: iqIntAccepted(10000),
      },
      {
        label: "Câu 76: 634 × 11 − 634 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "6340",
        acceptedAnswers: iqIntAccepted(6340),
      },
      {
        label: "Câu 77: 1875 : 2 + 125 : 2 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1000",
        acceptedAnswers: iqIntAccepted(1000),
      },
      {
        label: "Câu 78: 291 × 94 − 44 × 291 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "14 550",
        acceptedAnswers: iqIntAccepted(14550),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 73: 289 × 45 − 25 × 289 = 5780.\n• Câu 74: 523 + 6 × 523 + 523 × 3 = 5230.\n• Câu 75: (34 + 66) × 5 × 20 = 10 000.\n• Câu 76: 634 × 11 − 634 = 6340.\n• Câu 77: 1875 : 2 + 125 : 2 = 1000.\n• Câu 78: 291 × 94 − 44 × 291 = 14 550.",
    },
    rubricGuide: "• Câu 73: 289 × 45 − 25 × 289 = 5780.\n• Câu 74: 523 + 6 × 523 + 523 × 3 = 5230.\n• Câu 75: (34 + 66) × 5 × 20 = 10 000.\n• Câu 76: 634 × 11 − 634 = 6340.\n• Câu 77: 1875 : 2 + 125 : 2 = 1000.\n• Câu 78: 291 × 94 − 44 × 291 = 14 550.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_14",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 79 → Câu 84",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 79 → Câu 84) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 79 → Câu 84)",
    steps: [
      {
        label: "Câu 79: 0 : 36 × (32 + 58 + 69 − 95 + 152) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 80: 108 × 73 + 108 × 27 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "10 800",
        acceptedAnswers: iqIntAccepted(10800),
      },
      {
        label: "Câu 81: 512 × 21 + 512 × 79 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "51 200",
        acceptedAnswers: iqIntAccepted(51200),
      },
      {
        label: "Câu 82: 245 × 35 − 245 × 25 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "2450",
        acceptedAnswers: iqIntAccepted(2450),
      },
      {
        label: "Câu 83: 302 × 32 − 302 × 22 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3020",
        acceptedAnswers: iqIntAccepted(3020),
      },
      {
        label: "Câu 84: 686 × 11 − 686 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "6860",
        acceptedAnswers: iqIntAccepted(6860),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 79: 0 : 36 × (32 + 58 + 69 − 95 + 152) = 0.\n• Câu 80: 108 × 73 + 108 × 27 = 10 800.\n• Câu 81: 512 × 21 + 512 × 79 = 51 200.\n• Câu 82: 245 × 35 − 245 × 25 = 2450.\n• Câu 83: 302 × 32 − 302 × 22 = 3020.\n• Câu 84: 686 × 11 − 686 = 6860.",
    },
    rubricGuide: "• Câu 79: 0 : 36 × (32 + 58 + 69 − 95 + 152) = 0.\n• Câu 80: 108 × 73 + 108 × 27 = 10 800.\n• Câu 81: 512 × 21 + 512 × 79 = 51 200.\n• Câu 82: 245 × 35 − 245 × 25 = 2450.\n• Câu 83: 302 × 32 − 302 × 22 = 3020.\n• Câu 84: 686 × 11 − 686 = 6860.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_15",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 85 → Câu 90",
    difficulty: "van_dung",
    prompt: "(Phần I – Bài 3: Câu 85 → Câu 90) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 85 → Câu 90)",
    steps: [
      {
        label: "Câu 85: 476 × 68 + 476 × 32 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "47 600",
        acceptedAnswers: iqIntAccepted(47600),
      },
      {
        label: "Câu 86: 686 × 87 + 686 × 13 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "68 600",
        acceptedAnswers: iqIntAccepted(68600),
      },
      {
        label: "Câu 87: 485 × 9 + 485 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "4850",
        acceptedAnswers: iqIntAccepted(4850),
      },
      {
        label: "Câu 88: 286 × 39 − 286 × 29 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "2860",
        acceptedAnswers: iqIntAccepted(2860),
      },
      {
        label: "Câu 89: (a × 1 − a : 1) : (a × 1883 + 543) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 90: 638 + 246 − 138 + 754 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1500",
        acceptedAnswers: iqIntAccepted(1500),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 85: 476 × 68 + 476 × 32 = 47 600.\n• Câu 86: 686 × 87 + 686 × 13 = 68 600.\n• Câu 87: 485 × 9 + 485 = 4850.\n• Câu 88: 286 × 39 − 286 × 29 = 2860.\n• Câu 89: (a − a) : (a × 1883 + 543) = 0 : (a × 1883 + 543) = 0.\n• Câu 90: 638 + 246 − 138 + 754 = 1500.",
    },
    rubricGuide: "• Câu 85: 476 × 68 + 476 × 32 = 47 600.\n• Câu 86: 686 × 87 + 686 × 13 = 68 600.\n• Câu 87: 485 × 9 + 485 = 4850.\n• Câu 88: 286 × 39 − 286 × 29 = 2860.\n• Câu 89: (a − a) : (a × 1883 + 543) = 0 : (a × 1883 + 543) = 0.\n• Câu 90: 638 + 246 − 138 + 754 = 1500.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_16",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 91 → Câu 96",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 3: Câu 91 → Câu 96) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 91 → Câu 96)",
    steps: [
      {
        label: "Câu 91: 376 × 4 + 376 × 6 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "3760",
        acceptedAnswers: iqIntAccepted(3760),
      },
      {
        label: "Câu 92: 192 × 29 − 192 × 19 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1920",
        acceptedAnswers: iqIntAccepted(1920),
      },
      {
        label: "Câu 93: 1217 × 3 + 183 × 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "4200",
        acceptedAnswers: iqIntAccepted(4200),
      },
      {
        label: "Câu 94: 128 × 7 + 128 × 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1280",
        acceptedAnswers: iqIntAccepted(1280),
      },
      {
        label: "Câu 95: 278 × 8 + 278 × 2 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "2780",
        acceptedAnswers: iqIntAccepted(2780),
      },
      {
        label: "Câu 96: 168 × 23 − 168 × 13 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1680",
        acceptedAnswers: iqIntAccepted(1680),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 91: 376 × 4 + 376 × 6 = 3760.\n• Câu 92: 192 × 29 − 192 × 19 = 1920.\n• Câu 93: 1217 × 3 + 183 × 3 = 4200.\n• Câu 94: 128 × 7 + 128 × 3 = 1280.\n• Câu 95: 278 × 8 + 278 × 2 = 2780.\n• Câu 96: 168 × 23 − 168 × 13 = 1680.",
    },
    rubricGuide: "• Câu 91: 376 × 4 + 376 × 6 = 3760.\n• Câu 92: 192 × 29 − 192 × 19 = 1920.\n• Câu 93: 1217 × 3 + 183 × 3 = 4200.\n• Câu 94: 128 × 7 + 128 × 3 = 1280.\n• Câu 95: 278 × 8 + 278 × 2 = 2780.\n• Câu 96: 168 × 23 − 168 × 13 = 1680.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_17",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 97 → Câu 102",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 3: Câu 97 → Câu 102) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 97 → Câu 102)",
    steps: [
      {
        label: "Câu 97: 658 × 19 + 658 × 81 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "65 800",
        acceptedAnswers: iqIntAccepted(65800),
      },
      {
        label: "Câu 98: 639 × 41 + 639 × 59 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "63 900",
        acceptedAnswers: iqIntAccepted(63900),
      },
      {
        label: "Câu 99: 16 × 48 + 8 × 48 + 32 × 14 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1600",
        acceptedAnswers: iqIntAccepted(1600),
      },
      {
        label: "Câu 100: 86 × 57 − 86 × 37 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1720",
        acceptedAnswers: iqIntAccepted(1720),
      },
      {
        label: "Câu 101: (2014 − 24 × 26) × (98 × 126 − 196 × 63) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 102: 587 × 54 + 587 × 45 + 587 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "58 700",
        acceptedAnswers: iqIntAccepted(58700),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 97: 658 × 19 + 658 × 81 = 65 800.\n• Câu 98: 639 × 41 + 639 × 59 = 63 900.\n• Câu 99: 16 × 48 + 8 × 48 + 32 × 14 = 1600.\n• Câu 100: 86 × 57 − 86 × 37 = 1720.\n• Câu 101: (2014 − 24 × 26) × (98 × 126 − 196 × 63) = 0.\n• Câu 102: 587 × 54 + 587 × 45 + 587 = 58 700.",
    },
    rubricGuide: "• Câu 97: 658 × 19 + 658 × 81 = 65 800.\n• Câu 98: 639 × 41 + 639 × 59 = 63 900.\n• Câu 99: 16 × 48 + 8 × 48 + 32 × 14 = 1600.\n• Câu 100: 86 × 57 − 86 × 37 = 1720.\n• Câu 101: (2014 − 24 × 26) × (98 × 126 − 196 × 63) = 0.\n• Câu 102: 587 × 54 + 587 × 45 + 587 = 58 700.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_18",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 103 → Câu 108",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 3: Câu 103 → Câu 108) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 103 → Câu 108)",
    steps: [
      {
        label: "Câu 103: 135 + 86 + 65 − 36 + 17 + 50 + 83 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "400",
        acceptedAnswers: iqIntAccepted(400),
      },
      {
        label: "Câu 104: 524 × 11 − 524 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "5240",
        acceptedAnswers: iqIntAccepted(5240),
      },
      {
        label: "Câu 105: 11 × 79 − 79 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "790",
        acceptedAnswers: iqIntAccepted(790),
      },
      {
        label: "Câu 106: 54 × 113 + 44 × 113 + 226 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "11 300",
        acceptedAnswers: iqIntAccepted(11300),
      },
      {
        label: "Câu 107: 927 × 26 + 927 × 85 − 927 × 11 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "92 700",
        acceptedAnswers: iqIntAccepted(92700),
      },
      {
        label: "Câu 108: 1234 × 38 + 64 × 1234 − 2468 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "123 400",
        acceptedAnswers: iqIntAccepted(123400),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 103: 135 + 86 + 65 − 36 + 17 + 50 + 83 = 400.\n• Câu 104: 524 × 11 − 524 = 5240.\n• Câu 105: 11 × 79 − 79 = 790.\n• Câu 106: 54 × 113 + 44 × 113 + 226 = 11 300.\n• Câu 107: 927 × 26 + 927 × 85 − 927 × 11 = 92 700.\n• Câu 108: 1234 × 38 + 64 × 1234 − 2468 = 123 400.",
    },
    rubricGuide: "• Câu 103: 135 + 86 + 65 − 36 + 17 + 50 + 83 = 400.\n• Câu 104: 524 × 11 − 524 = 5240.\n• Câu 105: 11 × 79 − 79 = 790.\n• Câu 106: 54 × 113 + 44 × 113 + 226 = 11 300.\n• Câu 107: 927 × 26 + 927 × 85 − 927 × 11 = 92 700.\n• Câu 108: 1234 × 38 + 64 × 1234 − 2468 = 123 400.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_19",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 109 → Câu 114",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 3: Câu 109 → Câu 114) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 109 → Câu 114)",
    steps: [
      {
        label: "Câu 109: 108 × (47 + 23) − 8 × (27 + 43) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "7000",
        acceptedAnswers: iqIntAccepted(7000),
      },
      {
        label: "Câu 110: (2 + 4 + 6 + 8 + … + 100) × (58 × 8 − 116 × 4) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 111: 3248 × 246 − 3248 × 123 − 3248 × 23 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "324 800",
        acceptedAnswers: iqIntAccepted(324800),
      },
      {
        label: "Câu 112: 15 × (2009 − 109) × (49 × 24 − 98 × 12) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 113: 135 × 16 − 135 × 2 − 4 × 135 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1350",
        acceptedAnswers: iqIntAccepted(1350),
      },
      {
        label: "Câu 114: 36 × 2 + 36 × 5 + 3 × 36 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "360",
        acceptedAnswers: iqIntAccepted(360),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 109: 108 × (47 + 23) − 8 × (27 + 43) = 7000.\n• Câu 110: 58 × 8 − 116 × 4 = 464 − 464 = 0 ⇒ cả tích bằng 0.\n• Câu 111: 3248 × 246 − 3248 × 123 − 3248 × 23 = 324 800.\n• Câu 112: 15 × (2009 − 109) × (49 × 24 − 98 × 12) = 0.\n• Câu 113: 135 × 16 − 135 × 2 − 4 × 135 = 1350.\n• Câu 114: 36 × 2 + 36 × 5 + 3 × 36 = 360.",
    },
    rubricGuide: "• Câu 109: 108 × (47 + 23) − 8 × (27 + 43) = 7000.\n• Câu 110: 58 × 8 − 116 × 4 = 464 − 464 = 0 ⇒ cả tích bằng 0.\n• Câu 111: 3248 × 246 − 3248 × 123 − 3248 × 23 = 324 800.\n• Câu 112: 15 × (2009 − 109) × (49 × 24 − 98 × 12) = 0.\n• Câu 113: 135 × 16 − 135 × 2 − 4 × 135 = 1350.\n• Câu 114: 36 × 2 + 36 × 5 + 3 × 36 = 360.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_20",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 115 → Câu 120",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 3: Câu 115 → Câu 120) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 115 → Câu 120)",
    steps: [
      {
        label: "Câu 115: 205 + 205 × 2 + 205 × 3 + 4 × 205 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "2050",
        acceptedAnswers: iqIntAccepted(2050),
      },
      {
        label: "Câu 116: 777 × (2009 − 1009) × (64 × 24 − 32 × 48) =",
        placeholder: "Nhập kết quả",
        displayAnswer: "0",
        acceptedAnswers: iqIntAccepted(0),
      },
      {
        label: "Câu 117: 1250 × 51 + 49 × 1250 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "125 000",
        acceptedAnswers: iqIntAccepted(125000),
      },
      {
        label: "Câu 118: 16 × 2 + 8 × 4 + 32 × 3 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "160",
        acceptedAnswers: iqIntAccepted(160),
      },
      {
        label: "Câu 119: 444 × 31 + 69 × 444 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "44 400",
        acceptedAnswers: iqIntAccepted(44400),
      },
      {
        label: "Câu 120: 538 + 146 − 38 + 854 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "1500",
        acceptedAnswers: iqIntAccepted(1500),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 115: 205 + 205 × 2 + 205 × 3 + 4 × 205 = 2050.\n• Câu 116: 777 × (2009 − 1009) × (64 × 24 − 32 × 48) = 0.\n• Câu 117: 1250 × 51 + 49 × 1250 = 125 000.\n• Câu 118: 16 × 2 + 8 × 4 + 32 × 3 = 160.\n• Câu 119: 444 × 31 + 69 × 444 = 44 400.\n• Câu 120: 538 + 146 − 38 + 854 = 1500.",
    },
    rubricGuide: "• Câu 115: 205 + 205 × 2 + 205 × 3 + 4 × 205 = 2050.\n• Câu 116: 777 × (2009 − 1009) × (64 × 24 − 32 × 48) = 0.\n• Câu 117: 1250 × 51 + 49 × 1250 = 125 000.\n• Câu 118: 16 × 2 + 8 × 4 + 32 × 3 = 160.\n• Câu 119: 444 × 31 + 69 × 444 = 44 400.\n• Câu 120: 538 + 146 − 38 + 854 = 1500.",
  }),
  iqFill({
    id: "toan_iq_cd2_p1_b3_21",
    lessonId: "toan_iq_cd2_p1_b3",
    sourceRef: "Chuyên đề 2, Phần I – Bài 3, Câu 121 → Câu 123",
    difficulty: "nang_cao",
    prompt: "(Phần I – Bài 3: Câu 121 → Câu 123) Tính bằng cách thuận tiện nhất:",
    expression: "Tính nhanh (Câu 121 → Câu 123)",
    steps: [
      {
        label: "Câu 121: 1357 × 28 + 73 × 1357 − 1357 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "135 700",
        acceptedAnswers: iqIntAccepted(135700),
      },
      {
        label: "Câu 122: 362 × 35 + 65 × 362 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "36 200",
        acceptedAnswers: iqIntAccepted(36200),
      },
      {
        label: "Câu 123: 662 × 31 + 69 × 662 =",
        placeholder: "Nhập kết quả",
        displayAnswer: "66 200",
        acceptedAnswers: iqIntAccepted(66200),
      }
    ],
    hints: {
      step1: "Tìm thừa số chung để đặt ra ngoài (a × b ± a × c = a × (b ± c)) hoặc ghép cặp số tạo thành tròn chục, tròn trăm, tròn nghìn.",
      step2: "Với các tích dài, kiểm tra xem có thừa số nào bằng 0 (như 49 × 24 − 98 × 12 = 0) hay không để rút gọn ngay về 0.",
      step3: "• Câu 121: 1357 × 28 + 73 × 1357 − 1357 = 135 700.\n• Câu 122: 362 × 35 + 65 × 362 = 36 200.\n• Câu 123: 662 × 31 + 69 × 662 = 66 200.",
    },
    rubricGuide: "• Câu 121: 1357 × 28 + 73 × 1357 − 1357 = 135 700.\n• Câu 122: 362 × 35 + 65 × 362 = 36 200.\n• Câu 123: 662 × 31 + 69 × 662 = 66 200.",
  })
];
