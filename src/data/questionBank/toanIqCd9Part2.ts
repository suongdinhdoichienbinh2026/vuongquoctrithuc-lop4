import { Question } from '../../types/curriculum';
import { iqFill, iqFracAccepted, iqIntAccepted } from './toanIqHelpers';

const L = 'toan_iq_cd9_th1';

export const TOAN_IQ_CD9_PART2_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd9_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 1 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 1: Từ 7 đến 259 có bao nhiêu số lẻ?',
    expression: '(259 − 7) : 2 + 1 = ?',
    steps: [{ label: 'Số các số lẻ', placeholder: 'Nhập số', displayAnswer: '127', acceptedAnswers: iqIntAccepted(127, 'số') }],
    hints: {
      step1: 'Dãy số lẻ: 7; 9; 11; ...; 259 (khoảng cách d = 2).',
      step2: '(259 − 7) : 2 + 1 = 252 : 2 + 1.',
      step3: 'Có 127 số lẻ.',
    },
    rubricGuide: 'Số các số lẻ từ 7 đến 259 là: (259 − 7) : 2 + 1 = 127 (số).\nĐáp số: 127 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 2 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 2: Từ 2 đến 256 có bao nhiêu số chẵn?',
    expression: '(256 − 2) : 2 + 1 = ?',
    steps: [{ label: 'Số các số chẵn', placeholder: 'Nhập số', displayAnswer: '128', acceptedAnswers: iqIntAccepted(128, 'số') }],
    hints: {
      step1: 'Dãy số chẵn: 2; 4; 6; ...; 256 (d = 2).',
      step2: '(256 − 2) : 2 + 1 = 254 : 2 + 1.',
      step3: 'Có 128 số chẵn.',
    },
    rubricGuide: 'Số các số chẵn từ 2 đến 256 là: (256 − 2) : 2 + 1 = 128 (số).\nĐáp số: 128 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 3 (tr. 14, 24)',
    difficulty: 'van_dung',
    prompt: 'Bài 3: Cho dãy số: 1; 2; 3; 4; ...; 1999; 2000. Dãy này có bao nhiêu chữ số?',
    expression: '9 × 1 + 90 × 2 + 900 × 3 + 1001 × 4 = ?',
    steps: [{ label: 'Tổng số chữ số', placeholder: 'Nhập số', displayAnswer: '6893', acceptedAnswers: iqIntAccepted(6893, 'chữ số') }],
    hints: {
      step1: 'Chia theo nhóm số có 1, 2, 3, 4 chữ số: 1..9 (9 số), 10..99 (90 số), 100..999 (900 số), 1000..2000 (1001 số).',
      step2: '9 + 180 + 2700 + 4004.',
      step3: 'Dãy có 6 893 chữ số.',
    },
    rubricGuide:
      '1 đến 9: 9 × 1 = 9 chữ số.\n10 đến 99: 90 × 2 = 180 chữ số.\n100 đến 999: 900 × 3 = 2 700 chữ số.\n1000 đến 2000: 1 001 × 4 = 4 004 chữ số.\nTổng: 9 + 180 + 2 700 + 4 004 = 6 893 (chữ số).\nĐáp số: 6 893 chữ số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 4 (tr. 14, 24)',
    difficulty: 'van_dung',
    prompt: 'Bài 4: Người ta đã dùng 167 chữ số để đánh số trang một cuốn sách bắt đầu từ trang 1. Hỏi cuốn sách dày bao nhiêu trang?',
    expression: '9 + (số trang 2 chữ số) × 2 = 167',
    steps: [{ label: 'Số trang của cuốn sách', placeholder: 'Nhập số trang', displayAnswer: '88', acceptedAnswers: iqIntAccepted(88, 'trang') }],
    hints: {
      step1: 'Trang 1 đến 9 dùng 9 chữ số; còn lại 167 − 9 = 158 chữ số (< 180 nên trang cuối có 2 chữ số).',
      step2: 'Số trang có 2 chữ số là 158 : 2 = 79 trang.',
      step3: 'Cuốn sách dày 9 + 79 = 88 trang.',
    },
    rubricGuide:
      'Trang 1 đến 9 dùng: 9 × 1 = 9 (chữ số).\nSố chữ số còn lại: 167 − 9 = 158 (chữ số).\nSố trang có 2 chữ số: 158 : 2 = 79 (trang).\nCuốn sách dày: 9 + 79 = 88 (trang).\nĐáp số: 88 trang.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 5 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 5: Có bao nhiêu số lẻ có hai chữ số lớn hơn 35?',
    expression: '37; 39; ...; 99',
    steps: [{ label: 'Số các số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '32', acceptedAnswers: iqIntAccepted(32, 'số') }],
    hints: {
      step1: 'Số lẻ có 2 chữ số lớn hơn 35 bắt đầu từ 37 và kết thúc ở 99.',
      step2: '(99 − 37) : 2 + 1 = 62 : 2 + 1.',
      step3: 'Có 32 số.',
    },
    rubricGuide: 'Các số lẻ có hai chữ số lớn hơn 35 là: 37; 39; ...; 99.\nSố lượng: (99 − 37) : 2 + 1 = 32 (số).\nĐáp số: 32 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b6',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 6 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 6: Trong kì thi học sinh giỏi cấp trường có 37 thí sinh dự thi. Hỏi người ta phải dùng tất cả bao nhiêu chữ số để đánh số báo danh của các thí sinh (từ 1 đến 37)?',
    expression: '9 × 1 + 28 × 2 = ?',
    steps: [{ label: 'Số chữ số cần dùng', placeholder: 'Nhập số', displayAnswer: '65', acceptedAnswers: iqIntAccepted(65, 'chữ số') }],
    hints: {
      step1: 'Từ 1 đến 9 có 9 số (9 chữ số). Từ 10 đến 37 có 37 − 9 = 28 số (28 × 2 = 56 chữ số).',
      step2: '9 + 56.',
      step3: 'Cần dùng 65 chữ số.',
    },
    rubricGuide: 'Từ 1 đến 9: 9 chữ số. Từ 10 đến 37: 28 × 2 = 56 chữ số.\nTổng: 9 + 56 = 65 (chữ số).\nĐáp số: 65 chữ số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b7',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 7 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 7: Cần đánh số trang một quyển sách có 168 trang (từ trang 1) thì cần dùng tất cả bao nhiêu chữ số?',
    expression: '9 × 1 + 90 × 2 + 69 × 3 = ?',
    steps: [{ label: 'Số chữ số cần dùng', placeholder: 'Nhập số', displayAnswer: '396', acceptedAnswers: iqIntAccepted(396, 'chữ số') }],
    hints: {
      step1: '1..9: 9 chữ số; 10..99: 180 chữ số; 100..168: (168 − 100 + 1) × 3 = 69 × 3 = 207 chữ số.',
      step2: '9 + 180 + 207.',
      step3: 'Cần 396 chữ số.',
    },
    rubricGuide: 'Từ 1 đến 9: 9 chữ số; 10 đến 99: 180 chữ số; 100 đến 168: 69 × 3 = 207 chữ số.\nTổng: 9 + 180 + 207 = 396 (chữ số).\nĐáp số: 396 chữ số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b8',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 8 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 8: Trong kì thi học sinh giỏi cấp trường có 137 thí sinh dự thi. Hỏi người ta cần dùng tất cả bao nhiêu chữ số để đánh số thứ tự (từ 1 đến 137) cho các thí sinh?',
    expression: '9 × 1 + 90 × 2 + 38 × 3 = ?',
    steps: [{ label: 'Số chữ số cần dùng', placeholder: 'Nhập số', displayAnswer: '303', acceptedAnswers: iqIntAccepted(303, 'chữ số') }],
    hints: {
      step1: '1..9: 9 chữ số; 10..99: 180 chữ số; 100..137: 38 × 3 = 114 chữ số.',
      step2: '9 + 180 + 114.',
      step3: 'Cần 303 chữ số.',
    },
    rubricGuide: 'Tổng số chữ số cần dùng là: 9 + 180 + 38 × 3 = 9 + 180 + 114 = 303 (chữ số).\nĐáp số: 303 chữ số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b9',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 9 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 9: Từ 1 đến 2000 có bao nhiêu số lẻ?',
    expression: '(1999 − 1) : 2 + 1 = ?',
    steps: [{ label: 'Số các số lẻ', placeholder: 'Nhập số', displayAnswer: '1000', acceptedAnswers: iqIntAccepted(1000, 'số') }],
    hints: {
      step1: 'Các số lẻ từ 1 đến 2000 là 1; 3; 5; ...; 1999.',
      step2: '(1999 − 1) : 2 + 1.',
      step3: 'Có 1 000 số lẻ.',
    },
    rubricGuide: 'Các số lẻ từ 1 đến 2000 là 1; 3; ...; 1999.\nSố các số lẻ là: (1999 − 1) : 2 + 1 = 1 000 (số).\nĐáp số: 1 000 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b10',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 10 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 10: Cho dãy số: 2; 4; 6; 8; ...; 1996; 1998; 2000. Dãy đã cho có bao nhiêu số?',
    expression: '(2000 − 2) : 2 + 1 = ?',
    steps: [{ label: 'Số lượng số của dãy', placeholder: 'Nhập số', displayAnswer: '1000', acceptedAnswers: iqIntAccepted(1000, 'số') }],
    hints: {
      step1: 'Dãy số chẵn liên tiếp từ 2 đến 2000.',
      step2: '(2000 − 2) : 2 + 1.',
      step3: 'Dãy có 1 000 số.',
    },
    rubricGuide: 'Dãy đã cho có số số là: (2000 − 2) : 2 + 1 = 1 000 (số).\nĐáp số: 1 000 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b11',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 11 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 11: Từ 1 đến 2000 có bao nhiêu số chẵn?',
    expression: '(2000 − 2) : 2 + 1 = ?',
    steps: [{ label: 'Số các số chẵn', placeholder: 'Nhập số', displayAnswer: '1000', acceptedAnswers: iqIntAccepted(1000, 'số') }],
    hints: {
      step1: 'Các số chẵn từ 1 đến 2000 là 2; 4; 6; ...; 2000.',
      step2: '(2000 − 2) : 2 + 1.',
      step3: 'Có 1 000 số chẵn.',
    },
    rubricGuide: 'Số các số chẵn từ 1 đến 2000 là: (2000 − 2) : 2 + 1 = 1 000 (số).\nĐáp số: 1 000 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b12',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 12 (tr. 14, 25–26)',
    difficulty: 'co_ban',
    prompt: 'Bài 12: Trong cuộc thi học sinh giỏi cấp trường có 142 thí sinh dự thi. Hỏi người ta phải dùng tất cả bao nhiêu chữ số để đánh số báo danh (từ 1 đến 142) cho các thí sinh?',
    expression: '9 × 1 + 90 × 2 + 43 × 3 = ?',
    steps: [{ label: 'Số chữ số cần dùng', placeholder: 'Nhập số', displayAnswer: '318', acceptedAnswers: iqIntAccepted(318, 'chữ số') }],
    hints: {
      step1: '1..9: 9; 10..99: 180; 100..142: 43 × 3 = 129.',
      step2: '9 + 180 + 129.',
      step3: 'Cần 318 chữ số.',
    },
    rubricGuide: 'Tổng số chữ số là: 9 + 180 + 43 × 3 = 9 + 180 + 129 = 318 (chữ số).\nĐáp số: 318 chữ số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b13',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 13 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 13: Có bao nhiêu số lẻ có hai chữ số?',
    expression: '11; 13; 15; ...; 99',
    steps: [{ label: 'Số các số lẻ có 2 chữ số', placeholder: 'Nhập số', displayAnswer: '45', acceptedAnswers: iqIntAccepted(45, 'số') }],
    hints: {
      step1: 'Các số lẻ có hai chữ số từ 11 đến 99.',
      step2: '(99 − 11) : 2 + 1.',
      step3: 'Có 45 số.',
    },
    rubricGuide: 'Số các số lẻ có hai chữ số là: (99 − 11) : 2 + 1 = 45 (số).\nĐáp số: 45 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b14',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 14 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 14: Giữa 2 số chẵn có 8 số chẵn khác thì hiệu của 2 số đó là bao nhiêu?',
    expression: '8 × 2 + 2 = ?',
    steps: [{ label: 'Hiệu của hai số là', placeholder: 'Nhập số', displayAnswer: '18', acceptedAnswers: iqIntAccepted(18) }],
    hints: {
      step1: 'Giữa 2 số chẵn có 8 số chẵn khác nên có 8 + 1 = 9 khoảng cách bằng 2.',
      step2: '9 × 2 = 18.',
      step3: 'Hiệu của hai số là 18.',
    },
    rubricGuide: 'Hiệu của hai số chẵn đó là: 8 × 2 + 2 = 18.\nĐáp số: 18.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b15',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 15 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 15: Giữa 2 số tự nhiên có 19 số tự nhiên khác thì hiệu của hai số đó là bao nhiêu?',
    expression: '19 × 1 + 1 = ?',
    steps: [{ label: 'Hiệu của hai số là', placeholder: 'Nhập số', displayAnswer: '20', acceptedAnswers: iqIntAccepted(20) }],
    hints: {
      step1: 'Giữa 2 số tự nhiên có 19 số tự nhiên khác nên có 19 + 1 khoảng cách bằng 1.',
      step2: '19 + 1 = 20.',
      step3: 'Hiệu của hai số là 20.',
    },
    rubricGuide: 'Hiệu của hai số tự nhiên đó là: 19 × 1 + 1 = 20.\nĐáp số: 20.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b16',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 16 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 16: Có bao nhiêu số có 3 chữ số chia hết cho 3?',
    expression: '102; 105; ...; 999',
    steps: [{ label: 'Số các số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '300', acceptedAnswers: iqIntAccepted(300, 'số') }],
    hints: {
      step1: 'Số có 3 chữ số bé nhất chia hết cho 3 là 102; lớn nhất là 999.',
      step2: '(999 − 102) : 3 + 1.',
      step3: 'Có 300 số.',
    },
    rubricGuide: 'Số các số có 3 chữ số chia hết cho 3 là: (999 − 102) : 3 + 1 = 300 (số).\nĐáp số: 300 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b17',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 17 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 17: Cho dãy số: 1; 4; 7; 10; 13; 16; ... Viết tiếp 3 số tiếp theo của dãy.',
    expression: '1; 4; 7; 10; 13; 16; ..., ..., ...',
    steps: [
      { label: 'Số tiếp theo thứ 1', placeholder: 'Nhập số', displayAnswer: '19', acceptedAnswers: iqIntAccepted(19) },
      { label: 'Số tiếp theo thứ 2', placeholder: 'Nhập số', displayAnswer: '22', acceptedAnswers: iqIntAccepted(22) },
      { label: 'Số tiếp theo thứ 3', placeholder: 'Nhập số', displayAnswer: '25', acceptedAnswers: iqIntAccepted(25) },
    ],
    hints: {
      step1: 'Khoảng cách d = 3.',
      step2: '16 + 3 = 19; 19 + 3 = 22; 22 + 3 = 25.',
      step3: 'Ba số tiếp theo: 19; 22; 25.',
    },
    rubricGuide: 'Quy luật cộng thêm 3: 16 + 3 = 19; 19 + 3 = 22; 22 + 3 = 25.\nĐáp số: 19; 22; 25.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b18',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 18 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 18: Tổng của 5 số lẻ liên tiếp là 975. Tìm số bé nhất.',
    expression: 'Số ở giữa = 975 : 5 = 195',
    steps: [{ label: 'Số bé nhất là', placeholder: 'Nhập số', displayAnswer: '191', acceptedAnswers: iqIntAccepted(191) }],
    hints: {
      step1: 'Trung bình cộng 5 số lẻ liên tiếp chính là số thứ 3: 975 : 5 = 195.',
      step2: 'Số bé nhất nhỏ hơn số thứ 3 là 2 × 2 = 4 đơn vị.',
      step3: '195 − 4 = 191.',
    },
    rubricGuide: 'Số ở giữa (số thứ 3) là: 975 : 5 = 195.\nSố bé nhất là: 195 − 2 − 2 = 191.\nĐáp số: 191.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b19',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 19 (tr. 14, 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 19: Tổng của 5 số chẵn liên tiếp bằng 430. Tìm số lớn nhất trong 5 số đó.',
    expression: 'Số ở giữa = 430 : 5 = 86',
    steps: [{ label: 'Số lớn nhất là', placeholder: 'Nhập số', displayAnswer: '90', acceptedAnswers: iqIntAccepted(90) }],
    hints: {
      step1: 'Số thứ 3 (chính giữa) là 430 : 5 = 86.',
      step2: 'Số lớn nhất hơn số thứ 3 là 2 × 2 = 4 đơn vị.',
      step3: '86 + 4 = 90.',
    },
    rubricGuide: 'Số ở giữa (số thứ 3) là: 430 : 5 = 86.\nSố lớn nhất là: 86 + 2 × 2 = 90.\nĐáp số: 90.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b20',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 20 (tr. 14, 26–27)',
    difficulty: 'van_dung',
    prompt: 'Bài 20: Tính tổng 20 số chẵn liên tiếp bắt đầu từ số 50.',
    expression: '50 + 52 + ... + 88 (20 số hạng)',
    steps: [{ label: 'Tổng 20 số chẵn đó', placeholder: 'Nhập tổng', displayAnswer: '1380', acceptedAnswers: iqIntAccepted(1380) }],
    hints: {
      step1: 'Số cuối cùng là 50 + (20 − 1) × 2 = 88.',
      step2: 'Tổng = (88 + 50) × 20 : 2 = 138 × 10.',
      step3: 'Tổng bằng 1 380.',
    },
    rubricGuide: 'Số chẵn cuối dãy là: 50 + (20 − 1) × 2 = 88.\nTổng 20 số là: (88 + 50) × 20 : 2 = 1 380.\nĐáp số: 1 380.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b21',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 21 (tr. 14, 27)',
    difficulty: 'co_ban',
    prompt: 'Bài 21: Tìm số chẵn có 3 chữ số thứ 25 (biết số chẵn đầu dãy là 100).',
    expression: '100 + (25 − 1) × 2 = ?',
    steps: [{ label: 'Số chẵn thứ 25 là', placeholder: 'Nhập số', displayAnswer: '148', acceptedAnswers: iqIntAccepted(148) }],
    hints: {
      step1: 'Số thứ 25 cách số đầu (100) là 24 khoảng cách bằng 2.',
      step2: '100 + 24 × 2.',
      step3: 'Số cần tìm là 148.',
    },
    rubricGuide: 'Số chẵn có 3 chữ số thứ 25 là: 100 + (25 − 1) × 2 = 148.\nĐáp số: 148.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b22',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 22 (tr. 14, 27)',
    difficulty: 'co_ban',
    prompt: 'Bài 22: Dãy số 1; 2; 3; 4; 5; ...; 120; 121 có bao nhiêu số chẵn?',
    expression: '2; 4; 6; ...; 120',
    steps: [{ label: 'Số các số chẵn', placeholder: 'Nhập số', displayAnswer: '60', acceptedAnswers: iqIntAccepted(60, 'số') }],
    hints: {
      step1: 'Các số chẵn trong dãy là 2; 4; 6; ...; 120.',
      step2: '(120 − 2) : 2 + 1.',
      step3: 'Có 60 số chẵn.',
    },
    rubricGuide: 'Số các số chẵn trong dãy là: (120 − 2) : 2 + 1 = 60 (số).\nĐáp số: 60 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b23',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 23 (tr. 14, 27)',
    difficulty: 'van_dung',
    prompt: 'Bài 23: Có bao nhiêu số lẻ có 4 chữ số đều chia hết cho 9?',
    expression: '1017; 1035; 1053; ...; 9999',
    steps: [{ label: 'Số lượng số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '500', acceptedAnswers: iqIntAccepted(500, 'số') }],
    hints: {
      step1: 'Các số lẻ có 4 chữ số chia hết cho 9 cách đều 18 đơn vị: 1017; 1035; ...; 9999.',
      step2: '(9999 − 1017) : 18 + 1 = 8982 : 18 + 1.',
      step3: 'Có 500 số.',
    },
    rubricGuide: 'Các số lẻ có 4 chữ số chia hết cho 9 là: 1017; 1035; ...; 9999.\nSố các số là: (9999 − 1017) : 18 + 1 = 500 (số).\nĐáp số: 500 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b24',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 24 (tr. 14, 27–28)',
    difficulty: 'co_ban',
    prompt: 'Bài 24: Có bao nhiêu số chẵn có 5 chữ số chia hết cho 5?',
    expression: '10 000; 10 010; ...; 99 990',
    steps: [{ label: 'Số lượng số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '9000', acceptedAnswers: iqIntAccepted(9000, 'số') }],
    hints: {
      step1: 'Số chẵn chia hết cho 5 phải tận cùng là 0 (chia hết cho 10).',
      step2: '(99 990 − 10 000) : 10 + 1.',
      step3: 'Có 9 000 số.',
    },
    rubricGuide: 'Các số chẵn có 5 chữ số chia hết cho 5 là 10 000; 10 010; ...; 99 990.\nSố các số là: (99 990 − 10 000) : 10 + 1 = 9 000 (số).\nĐáp số: 9 000 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b25',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 25 (tr. 14, 28)',
    difficulty: 'co_ban',
    prompt: 'Bài 25: Có bao nhiêu số chẵn có 4 chữ số chia hết cho 5?',
    expression: '1000; 1010; ...; 9990',
    steps: [{ label: 'Số lượng số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '900', acceptedAnswers: iqIntAccepted(900, 'số') }],
    hints: {
      step1: 'Số chẵn có 4 chữ số chia hết cho 5 là 1000; 1010; ...; 9990.',
      step2: '(9990 − 1000) : 10 + 1.',
      step3: 'Có 900 số.',
    },
    rubricGuide: 'Các số chẵn có 4 chữ số chia hết cho 5 là: 1000; 1010; ...; 9990.\nSố các số là: (9990 − 1000) : 10 + 1 = 900 (số).\nĐáp số: 900 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b26',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 26 (tr. 14, 28)',
    difficulty: 'co_ban',
    prompt: 'Bài 26: Cho dãy số tự nhiên liên tiếp: 1; 2; 3; 4; 5; ...; 100; 101. Dãy trên có bao nhiêu số chẵn?',
    expression: '2; 4; 6; ...; 100',
    steps: [{ label: 'Số các số chẵn', placeholder: 'Nhập số', displayAnswer: '50', acceptedAnswers: iqIntAccepted(50, 'số') }],
    hints: {
      step1: 'Các số chẵn là 2; 4; 6; ...; 100.',
      step2: '(100 − 2) : 2 + 1.',
      step3: 'Có 50 số chẵn.',
    },
    rubricGuide: 'Số các số chẵn trong dãy là: (100 − 2) : 2 + 1 = 50 (số).\nĐáp số: 50 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b27',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 27 (tr. 14, 28)',
    difficulty: 'van_dung',
    prompt: 'Bài 27: Tính tổng 50 số chẵn liên tiếp bắt đầu từ số 68.',
    expression: '68 + 70 + ... + 166 (50 số hạng)',
    steps: [{ label: 'Tổng 50 số chẵn đó', placeholder: 'Nhập tổng', displayAnswer: '5850', acceptedAnswers: iqIntAccepted(5850) }],
    hints: {
      step1: 'Số chẵn thứ 50 là 68 + (50 − 1) × 2 = 166.',
      step2: 'Tổng = (166 + 68) × 50 : 2 = 234 × 25.',
      step3: 'Tổng bằng 5 850.',
    },
    rubricGuide: 'Số chẵn cuối dãy là: 68 + (50 − 1) × 2 = 166.\nTổng 50 số là: (166 + 68) × 50 : 2 = 5 850.\nĐáp số: 5 850.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b28',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 28 (tr. 14, 28)',
    difficulty: 'van_dung',
    prompt: 'Bài 28: Hãy cho biết có tất cả bao nhiêu phân số mà tổng của tử số và mẫu số của mỗi phân số đó bằng 2013?',
    expression: 'a/b với a + b = 2013 và b ≠ 0',
    steps: [{ label: 'Số phân số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '2013', acceptedAnswers: iqIntAccepted(2013, 'phân số') }],
    hints: {
      step1: 'Tử số a có thể nhận các giá trị 0; 1; 2; ...; 2012 (không nhận 2013 vì mẫu số b phải khác 0).',
      step2: 'Số giá trị của tử số là (2012 − 0) : 1 + 1.',
      step3: 'Có 2 013 phân số.',
    },
    rubricGuide:
      'Phân số có dạng a/b (b ≠ 0) với a + b = 2013.\nTử số a lần lượt là: 0; 1; 2; ...; 2012.\nSố phân số thỏa mãn là: (2012 − 0) : 1 + 1 = 2 013 (phân số).\nĐáp số: 2 013 phân số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b29',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 29 (tr. 14, 28–29)',
    difficulty: 'van_dung',
    prompt: 'Bài 29: Hãy cho biết có tất cả bao nhiêu số có 3 chữ số không chia hết cho 5?',
    expression: '900 − 180 = ?',
    steps: [{ label: 'Số lượng số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '720', acceptedAnswers: iqIntAccepted(720, 'số') }],
    hints: {
      step1: 'Số có 3 chữ số tất cả là (999 − 100) + 1 = 900 số.',
      step2: 'Số có 3 chữ số chia hết cho 5 là 900 : 5 = 180 số.',
      step3: 'Số không chia hết cho 5 là 900 − 180 = 720 số.',
    },
    rubricGuide: 'Tổng số có 3 chữ số: 900 số. Chia hết cho 5: 900 : 5 = 180 số.\nKhông chia hết cho 5: 900 − 180 = 720 (số).\nĐáp số: 720 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b30',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 30 (tr. 15, 29)',
    difficulty: 'co_ban',
    prompt: 'Bài 30: Giữa hai số lẻ có 9 số lẻ khác. Vậy hiệu hai số đó là bao nhiêu?',
    expression: '9 × 2 + 2 = ?',
    steps: [{ label: 'Hiệu hai số là', placeholder: 'Nhập số', displayAnswer: '20', acceptedAnswers: iqIntAccepted(20) }],
    hints: {
      step1: 'Giữa hai số lẻ có 9 số lẻ khác nên có 9 + 1 = 10 khoảng cách bằng 2.',
      step2: '10 × 2 = 20.',
      step3: 'Hiệu hai số là 20.',
    },
    rubricGuide: 'Hiệu hai số lẻ đó là: 9 × 2 + 2 = 20.\nĐáp số: 20.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b31',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 31 (tr. 15, 29)',
    difficulty: 'co_ban',
    prompt: 'Bài 31: Cho dãy số: 1; 4; 7; 10; ...; 592; 595; 598. Hỏi dãy đó có tất cả bao nhiêu số hạng?',
    expression: '(598 − 1) : 3 + 1 = ?',
    steps: [{ label: 'Số số hạng của dãy', placeholder: 'Nhập số', displayAnswer: '200', acceptedAnswers: iqIntAccepted(200, 'số hạng') }],
    hints: {
      step1: 'Khoảng cách d = 3.',
      step2: '(598 − 1) : 3 + 1 = 597 : 3 + 1.',
      step3: 'Dãy có 200 số hạng.',
    },
    rubricGuide: 'Số số hạng của dãy là: (598 − 1) : 3 + 1 = 200 (số hạng).\nĐáp số: 200 số hạng.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b32',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 32 (tr. 15, 29)',
    difficulty: 'co_ban',
    prompt: 'Bài 32: Hãy cho biết từ 1 đến 2015 có tất cả bao nhiêu số chia hết cho 2?',
    expression: '2; 4; 6; ...; 2014',
    steps: [{ label: 'Số lượng số chia hết cho 2', placeholder: 'Nhập số', displayAnswer: '1007', acceptedAnswers: iqIntAccepted(1007, 'số') }],
    hints: {
      step1: 'Các số chẵn từ 1 đến 2015 là 2; 4; ...; 2014.',
      step2: '(2014 − 2) : 2 + 1.',
      step3: 'Có 1 007 số.',
    },
    rubricGuide: 'Số các số chia hết cho 2 từ 1 đến 2015 là: (2014 − 2) : 2 + 1 = 1 007 (số).\nĐáp số: 1 007 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b33',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 33 (tr. 15, 29)',
    difficulty: 'van_dung',
    prompt:
      'Bài 33: Cho dãy số: 575; 579; ... Biết rằng dãy số được viết theo quy luật: tổng của 3 số hạng liên tiếp bất kỳ trong dãy bằng 2015. Tìm số thứ 2015 của dãy số đó.',
    expression: '(575; 579; 861); (575; 579; 861); ...',
    steps: [{ label: 'Số thứ 2015 của dãy là', placeholder: 'Nhập số', displayAnswer: '579', acceptedAnswers: iqIntAccepted(579) }],
    hints: {
      step1: 'Số thứ 3 là 2015 − (575 + 579) = 861 ⇒ dãy lặp chu kỳ 3 số (575; 579; 861).',
      step2: '2015 : 3 = 671 (nhóm) dư 2.',
      step3: 'Số thứ 2 trong nhóm là 579.',
    },
    rubricGuide:
      'Số hạng thứ 3 là: 2015 − (575 + 579) = 861.\nDãy lặp lại nhóm 3 số (575; 579; 861).\nTa có 2015 : 3 = 671 (nhóm) dư 2 ⇒ số thứ 2015 là 579.\nĐáp số: 579.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b34',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 34 (tr. 15, 29)',
    difficulty: 'van_dung',
    prompt: 'Bài 34: Cho dãy số: 6/7; 7/8; 8/9; 9/10; ... Tìm phân số thứ 50 của dãy số trên.',
    expression: 'Tử số thứ 50 = 6 + (50 − 1) × 1; Mẫu số = Tử số + 1',
    steps: [
      {
        label: 'Phân số thứ 50 là',
        placeholder: 'VD: 55/56',
        displayAnswer: '55/56',
        acceptedAnswers: iqFracAccepted(55, 56),
      },
    ],
    hints: {
      step1: 'Tử số lập thành dãy 6; 7; 8; 9; ... (cách đều 1), mẫu số luôn lớn hơn tử số 1 đơn vị.',
      step2: 'Tử số của phân số thứ 50 là: 6 + (50 − 1) = 55; mẫu số là 55 + 1 = 56.',
      step3: 'Phân số thứ 50 là 55/56.',
    },
    rubricGuide:
      'Tử số các phân số lần lượt là 6; 7; 8; 9; ... nên tử số của phân số thứ 50 là: 6 + (50 − 1) × 1 = 55.\nMẫu số tương ứng là: 55 + 1 = 56.\nVậy phân số thứ 50 là 55/56.\n(Lưu ý: Tài liệu nguồn tr. 29 đặt nhầm phương trình "(X − 6) : 1 + 1 = 60" — tức giải cho phân số thứ 60 nên ra 65/66; đáp án đúng cho phân số thứ 50 là 55/56.)',
  }),
];
