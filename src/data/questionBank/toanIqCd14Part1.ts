import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd14_d1';

function d1Num(
  id: string,
  ref: string,
  prompt: string,
  expr: string,
  ans: number,
  label: string,
  h1: string,
  h2: string,
  guide: string,
  diff: 'co_ban' | 'van_dung' | 'nang_cao' = 'van_dung',
): Question {
  return iqFill({
    id,
    lessonId: L,
    sourceRef: ref,
    difficulty: diff,
    prompt,
    expression: expr,
    steps: [
      {
        label,
        placeholder: 'Nhập đáp số',
        displayAnswer: String(ans),
        acceptedAnswers: iqIntAccepted(ans),
      },
    ],
    hints: { step1: h1, step2: h2, step3: `Đáp số đúng là ${ans}.` },
    rubricGuide: guide,
  });
}

export const TOAN_IQ_CD14_PART1_QUESTIONS: Question[] = [
  // =========================================================================
  // DẠNG 1 – VÍ DỤ 1–3 (tr. 2–3)
  // =========================================================================
  iqMc({
    id: 'toan_iq_cd14_d1_vd1',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Ví dụ 1, tr. 2)',
    difficulty: 'co_ban',
    prompt: 'Thay a, b trong số 2007ab bằng các chữ số thích hợp để số đó đồng thời chia hết cho 2, 5 và 9. Tất cả các số tìm được là:',
    options: ['200 700 và 200 790', 'Chỉ có 200 700', 'Chỉ có 200 790', '200 705 và 200 795'],
    correctIndex: 0,
    explanation:
      '• Chia hết cho cả 2 và 5 nên chữ số tận cùng b = 0 ⇒ 2007a0.\n' +
      '• Chia hết cho 9 nên 2 + 0 + 0 + 7 + a + 0 = 9 + a chia hết cho 9 ⇒ a = 0 hoặc a = 9.\n' +
      '• Vậy có 2 số thỏa mãn: 200 700 và 200 790.',
    hints: {
      step1: 'Số chia hết cho cả 2 và 5 phải tận cùng là 0 ⇒ b = 0.',
      step2: 'Tổng các chữ số là 9 + a chia hết cho 9 ⇒ a ∈ {0; 9}.',
      step3: 'Hai số cần tìm là 200 700 và 200 790 (chọn A).',
    },
  }),

  d1Num(
    'toan_iq_cd14_d1_vd2',
    'Chuyên đề 14 (Dạng 1 – Ví dụ 2, tr. 2–3)',
    'Cho số A = x459y. Thay x, y bằng chữ số thích hợp để A chia cho 2, 5 và 9 đều dư 1. Số A là:',
    'A = x459y chia 2, 5, 9 đều dư 1',
    94591,
    'Số A cần tìm',
    'A chia 2, 5, 9 đều dư 1 ⇒ A − 1 chia hết cho cả 2, 5 và 9.',
    'Tận cùng của A − 1 là 0 ⇒ y = 1. Tổng chữ số của A − 1 là x + 18 chia hết cho 9 (x khác 0) ⇒ x = 9.',
    '• A − 1 chia hết cho 2 và 5 nên y − 1 = 0 ⇒ y = 1.\n• A − 1 = x4590 chia hết cho 9 ⇒ x + 4 + 5 + 9 + 0 = x + 18 ⋮ 9, mà x ≠ 0 ⇒ x = 9.\n• Vậy A = 94 591.',
    'van_dung',
  ),

  d1Num(
    'toan_iq_cd14_d1_vd3',
    'Chuyên đề 14 (Dạng 1 – Ví dụ 3, tr. 3)',
    'Tìm số tự nhiên bé nhất chia cho 2 dư 1, chia cho 3 dư 2, chia cho 4 dư 3 và chia cho 5 dư 4.',
    'A chia 2 dư 1; chia 3 dư 2; chia 4 dư 3; chia 5 dư 4',
    59,
    'Số tự nhiên bé nhất A',
    'Nhận xét: 2 − 1 = 3 − 2 = 4 − 3 = 5 − 4 = 1 nên A + 1 chia hết cho 2, 3, 4 và 5.',
    'Các số tròn chục nhỏ chia hết cho 3 là 30; 60; 90... Trong đó số bé nhất chia hết cho 4 là 60.',
    '• A + 1 đồng thời chia hết cho 2, 3, 4, 5 nên A + 1 nhỏ nhất bằng 60.\n• Vậy A = 60 − 1 = 59.',
    'nang_cao',
  ),

  // =========================================================================
  // DẠNG 1 – BÀI TẬP TỰ LUYỆN 1–43 (tr. 3–5, đáp án tr. 10–18)
  // =========================================================================
  d1Num('toan_iq_cd14_d1_b1', 'Chuyên đề 14 (Dạng 1 – Bài 1, tr. 3)', 'Tìm số 5a4b biết số đó chia hết cho 5 và 9 nhưng không chia hết cho 2.', '5a4b ⋮ 5, ⋮ 9, không ⋮ 2', 5445, 'Số 5a4b', 'Chia hết cho 5 nhưng không chia hết cho 2 ⇒ b = 5.', '5 + a + 4 + 5 = 14 + a chia hết cho 9 ⇒ a = 4.', '• b = 5 ⇒ 5a45.\n• 14 + a ⋮ 9 ⇒ a = 4.\n• Số cần tìm là 5445.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b2', 'Chuyên đề 14 (Dạng 1 – Bài 2, tr. 3)', 'Tìm số 4a5b biết số đó chia hết cho 2 và 9, còn chia cho 5 dư 4.', '4a5b ⋮ 2, ⋮ 9 và chia 5 dư 4', 4554, 'Số 4a5b', 'Chia 5 dư 4 ⇒ b = 4 hoặc b = 9; chia hết cho 2 ⇒ b = 4.', '4 + a + 5 + 4 = 13 + a chia hết cho 9 ⇒ a = 5.', '• b = 4 ⇒ 4a54.\n• 13 + a ⋮ 9 ⇒ a = 5.\n• Số cần tìm là 4554.'),
  d1Num('toan_iq_cd14_d1_b3', 'Chuyên đề 14 (Dạng 1 – Bài 3, tr. 3)', 'Tìm số 1a8b biết số đó chia hết cho 9, còn khi chia cho 2 và 5 đều có dư với cùng một số dư.', '1a8b ⋮ 9; chia 2 và 5 cùng dư khác 0', 1881, 'Số 1a8b', 'Một số chia cho 2 có dư thì số dư bắt buộc là 1 ⇒ chia 5 cũng dư 1 ⇒ b = 1.', '1 + a + 8 + 1 = 10 + a chia hết cho 9 ⇒ a = 8.', '• Chia 2 và 5 cùng dư 1 ⇒ b = 1.\n• 1 + a + 8 + 1 = 10 + a ⋮ 9 ⇒ a = 8.\n• Số cần tìm là 1881.'),
  d1Num('toan_iq_cd14_d1_b4', 'Chuyên đề 14 (Dạng 1 – Bài 4, tr. 3)', 'Tìm số 1a1b biết số đó chia hết cho 5, còn khi chia cho 2 và 9 đều có dư với cùng một số dư.', '1a1b ⋮ 5; chia 2 và 9 cùng dư khác 0', 1315, 'Số 1a1b', 'Chia cho 2 có dư nên số dư là 1 ⇒ số lẻ chia hết cho 5 ⇒ b = 5.', '1a15 chia 9 dư 1 ⇒ (1 + a + 1 + 5 − 1) = a + 6 chia hết cho 9 ⇒ a = 3.', '• b = 5 (lẻ, chia hết cho 5).\n• 1a15 chia 9 dư 1 ⇒ a + 6 ⋮ 9 ⇒ a = 3.\n• Số cần tìm là 1315.'),
  d1Num('toan_iq_cd14_d1_b5', 'Chuyên đề 14 (Dạng 1 – Bài 5, tr. 3)', 'Để số có ba chữ số 91* chia hết cho cả 3 và 5 thì chữ số thích hợp thay vào dấu * là:', '91* ⋮ 3 và 5', 5, 'Chữ số *', 'Chia hết cho 5 ⇒ * là 0 hoặc 5.', '9 + 1 + 0 = 10 (không chia hết cho 3); 9 + 1 + 5 = 15 (chia hết cho 3).', '• * = 0 ⇒ 910 không chia hết cho 3.\n• * = 5 ⇒ 915 có tổng chữ số 15 ⋮ 3 và tận cùng 5 ⋮ 5.\n• Vậy chữ số cần điền là 5.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b6', 'Chuyên đề 14 (Dạng 1 – Bài 6, tr. 3)', 'Tìm số 1a4b biết số đó chia hết cho 2, 5 và 9.', '1a4b ⋮ 2, 5, 9', 1440, 'Số 1a4b', 'Chia hết cho 2 và 5 ⇒ b = 0.', '1 + a + 4 + 0 = 5 + a chia hết cho 9 ⇒ a = 4.', '• b = 0; 5 + a ⋮ 9 ⇒ a = 4.\n• Số cần tìm là 1440.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b7', 'Chuyên đề 14 (Dạng 1 – Bài 7, tr. 3)', 'Tìm số 8a1b biết số đó chia hết cho 2 và 9, còn chia cho 5 dư 3.', '8a1b ⋮ 2, 9 và chia 5 dư 3', 8118, 'Số 8a1b', 'Chia 5 dư 3 ⇒ b ∈ {3; 8}; chia hết cho 2 ⇒ b = 8.', '8 + a + 1 + 8 = 17 + a chia hết cho 9 ⇒ a = 1.', '• b = 8; 17 + a ⋮ 9 ⇒ a = 1.\n• Số cần tìm là 8118.'),
  d1Num('toan_iq_cd14_d1_b8', 'Chuyên đề 14 (Dạng 1 – Bài 8, tr. 3)', 'Tìm số 2a3b biết số đó chia hết cho 2, 5 và 9.', '2a3b ⋮ 2, 5, 9', 2430, 'Số 2a3b', 'Chia hết cho 2 và 5 ⇒ b = 0.', '2 + a + 3 + 0 = 5 + a chia hết cho 9 ⇒ a = 4.', '• b = 0; 5 + a ⋮ 9 ⇒ a = 4.\n• Số cần tìm là 2430.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b9', 'Chuyên đề 14 (Dạng 1 – Bài 9, tr. 3)', 'Tìm số 1a4b biết số đó chia cho 2, 5 và 9 đều có dư với cùng một số dư.', '1a4b chia 2, 5, 9 cùng dư khác 0', 1441, 'Số 1a4b', 'Chia cho 2 và 5 cùng dư 1 ⇒ b = 1.', '1a41 chia 9 dư 1 ⇒ 1 + a + 4 + 1 − 1 = 5 + a chia hết cho 9 ⇒ a = 4.', '• b = 1; 5 + a ⋮ 9 ⇒ a = 4.\n• Số cần tìm là 1441.'),

  iqFill({
    id: 'toan_iq_cd14_d1_b10',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 10, tr. 3)',
    difficulty: 'co_ban',
    prompt: 'Cho số x14y. Tìm chữ số x và y để số đã cho chia hết cho 90.',
    expression: 'x14y ⋮ 90  ⇒  x = ... ;  y = ...',
    steps: [
      { label: 'Chữ số x', placeholder: 'Nhập x', displayAnswer: '4', acceptedAnswers: iqIntAccepted(4) },
      { label: 'Chữ số y', placeholder: 'Nhập y', displayAnswer: '0', acceptedAnswers: iqIntAccepted(0) },
    ],
    hints: {
      step1: 'Chia hết cho 90 nghĩa là đồng thời chia hết cho 10 và 9.',
      step2: 'Chia hết cho 10 ⇒ y = 0; tổng chữ số x + 1 + 4 + 0 = x + 5 chia hết cho 9 ⇒ x = 4.',
      step3: 'Vậy x = 4 và y = 0 (số 4140).',
    },
    rubricGuide: '• Chia hết cho 90 ⇒ chia hết cho 10 (y = 0) và cho 9 (x + 5 ⋮ 9 ⇒ x = 4).\n• Vậy x = 4; y = 0.',
  }),

  d1Num('toan_iq_cd14_d1_b11', 'Chuyên đề 14 (Dạng 1 – Bài 11, tr. 3)', 'Tìm số 7a5b biết số đó chia hết cho 2, 5 và 9.', '7a5b ⋮ 2, 5, 9', 7650, 'Số 7a5b', 'Chia hết cho 2 và 5 ⇒ b = 0.', '7 + a + 5 + 0 = 12 + a chia hết cho 9 ⇒ a = 6.', '• b = 0; 12 + a ⋮ 9 ⇒ a = 6.\n• Số cần tìm là 7650.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b12', 'Chuyên đề 14 (Dạng 1 – Bài 12, tr. 4)', 'Tìm số 1a5b biết số đó chia hết cho 2 và 9, còn chia cho 5 dư 1.', '1a5b ⋮ 2, 9 và chia 5 dư 1', 1656, 'Số 1a5b', 'Chia 5 dư 1 ⇒ b ∈ {1; 6}; chia hết cho 2 ⇒ b = 6.', '1 + a + 5 + 6 = 12 + a chia hết cho 9 ⇒ a = 6.', '• b = 6; 12 + a ⋮ 9 ⇒ a = 6.\n• Số cần tìm là 1656.'),
  d1Num('toan_iq_cd14_d1_b13', 'Chuyên đề 14 (Dạng 1 – Bài 13, tr. 4)', 'Tìm số 2a7b biết số đó chia hết cho 2 và 9, còn chia cho 5 dư 2.', '2a7b ⋮ 2, 9 và chia 5 dư 2', 2772, 'Số 2a7b', 'Chia 5 dư 2 ⇒ b ∈ {2; 7}; chia hết cho 2 ⇒ b = 2.', '2 + a + 7 + 2 = 11 + a chia hết cho 9 ⇒ a = 7.', '• b = 2; 11 + a ⋮ 9 ⇒ a = 7.\n• Số cần tìm là 2772.'),

  iqFill({
    id: 'toan_iq_cd14_d1_b14',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 14, tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Thay x, y bằng các chữ số thích hợp để số 2014xy chia hết cho cả 2, 5 và 9.',
    expression: '2014xy ⋮ 2, 5, 9  ⇒  x = ... ;  y = ...',
    steps: [
      { label: 'Chữ số x', placeholder: 'Nhập x', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2) },
      { label: 'Chữ số y', placeholder: 'Nhập y', displayAnswer: '0', acceptedAnswers: iqIntAccepted(0) },
    ],
    hints: {
      step1: 'Chia hết cho 2 và 5 ⇒ y = 0.',
      step2: '2 + 0 + 1 + 4 + x + 0 = 7 + x chia hết cho 9 ⇒ x = 2.',
      step3: 'Vậy x = 2 và y = 0 (số 201 420).',
    },
    rubricGuide: '• y = 0; 7 + x ⋮ 9 ⇒ x = 2.\n• Vậy x = 2; y = 0.',
  }),

  d1Num(
    'toan_iq_cd14_d1_b15',
    'Chuyên đề 14 (Dạng 1 – Bài 15, tr. 4)',
    'Thay cùng một chữ số thích hợp vào các dấu ★ để số 24★6★ chia hết cho cả 2, 3 và 5.',
    '24★6★ ⋮ 2, 3, 5',
    0,
    'Chữ số thay vào dấu ★',
    'Chia hết cho cả 2 và 5 nên dấu ★ ở hàng đơn vị phải là 0.',
    'Thay ★ = 0 vào cả hai vị trí được 24 060 có tổng chữ số 2 + 4 + 0 + 6 + 0 = 12 chia hết cho 3 (thỏa mãn).',
    '• Dấu ★ hàng đơn vị = 0.\n• Thay cả hai dấu ★ bằng 0 được 24 060 chia hết cho 2, 3 và 5 (nếu hai dấu ★ chọn độc lập thì dấu ★ hàng trăm có thể là 0; 3; 6; 9).',
  ),

  iqMc({
    id: 'toan_iq_cd14_d1_b16',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 16, tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Để số 189a chia hết cho cả 2 và 3 thì tất cả các giá trị thỏa mãn của chữ số a là:',
    options: ['0 ; 6', '0 ; 3 ; 6 ; 9', '2 ; 4 ; 6 ; 8', '0 ; 2 ; 6'],
    correctIndex: 0,
    explanation: 'Chia hết cho 2 ⇒ a ∈ {0; 2; 4; 6; 8}. Tổng các chữ số 1 + 8 + 9 + a = 18 + a chia hết cho 3 ⇒ a ∈ {0; 3; 6; 9}. Kết hợp cả hai điều kiện: a ∈ {0; 6}.',
    hints: {
      step1: 'a phải là chữ số chẵn.',
      step2: '18 + a chia hết cho 3 nên a cũng chia hết cho 3.',
      step3: 'Các chữ số chẵn chia hết cho 3 là 0 và 6 (chọn A).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d1_b17',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 17, tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Để số 198a chia hết cho 2 thì tất cả các giá trị thỏa mãn của chữ số a là:',
    options: ['0 ; 4 ; 6 ; 8', '0 ; 2 ; 4 ; 6 ; 8', '2 ; 4 ; 6 ; 8', '0 ; 2 ; 4 ; 6'],
    correctIndex: 1,
    explanation:
      'Một số chia hết cho 2 khi chữ số tận cùng là chữ số chẵn: a ∈ {0; 2; 4; 6; 8}.\n' +
      '(Lưu ý đính chính tài liệu gốc: đáp án in thiếu chữ số 2 khi ghi "0; 4; 6; 8"; đầy đủ phải là 0; 2; 4; 6; 8.)',
    hints: {
      step1: 'Nhớ dấu hiệu chia hết cho 2.',
      step2: 'Có tất cả 5 chữ số chẵn từ 0 đến 9.',
      step3: 'Chọn B: 0 ; 2 ; 4 ; 6 ; 8.',
    },
  }),

  d1Num('toan_iq_cd14_d1_b18', 'Chuyên đề 14 (Dạng 1 – Bài 18, tr. 4)', 'Tìm số 4a1b biết số đó chia hết cho cả 2, 5 và 9.', '4a1b ⋮ 2, 5, 9', 4410, 'Số 4a1b', 'b = 0.', '4 + a + 1 + 0 = 5 + a ⋮ 9 ⇒ a = 4.', '• b = 0; 5 + a ⋮ 9 ⇒ a = 4.\n• Số cần tìm là 4410.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b19', 'Chuyên đề 14 (Dạng 1 – Bài 19, tr. 4)', 'Tìm số 3a4b biết số đó chia hết cho cả 2, 5 và 9.', '3a4b ⋮ 2, 5, 9', 3240, 'Số 3a4b', 'b = 0.', '3 + a + 4 + 0 = 7 + a ⋮ 9 ⇒ a = 2.', '• b = 0; 7 + a ⋮ 9 ⇒ a = 2.\n• Số cần tìm là 3240.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b20', 'Chuyên đề 14 (Dạng 1 – Bài 20, tr. 4)', 'Tìm số 5a3b biết số đó chia hết cho 2 và 9, còn chia cho 5 dư 1.', '5a3b ⋮ 2, 9 và chia 5 dư 1', 5436, 'Số 5a3b', 'Chia 5 dư 1 và chia hết cho 2 ⇒ b = 6.', '5 + a + 3 + 6 = 14 + a ⋮ 9 ⇒ a = 4.', '• b = 6; 14 + a ⋮ 9 ⇒ a = 4.\n• Số cần tìm là 5436.'),

  iqMc({
    id: 'toan_iq_cd14_d1_b21',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 21, tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Tìm tất cả các chữ số a sao cho số 358a chia hết cho 5.',
    options: ['Chỉ a = 0', 'Chỉ a = 5', 'a = 0 hoặc a = 5', 'a = 0 ; 2 ; 5'],
    correctIndex: 2,
    explanation: 'Số chia hết cho 5 có chữ số tận cùng là 0 hoặc 5 nên a = 0 hoặc a = 5.',
    hints: {
      step1: 'Dấu hiệu chia hết cho 5 chỉ phụ thuộc vào chữ số hàng đơn vị.',
      step2: 'Chữ số hàng đơn vị phải là 0 hoặc 5.',
      step3: 'Chọn C.',
    },
  }),

  d1Num('toan_iq_cd14_d1_b22', 'Chuyên đề 14 (Dạng 1 – Bài 22, tr. 4)', 'Tìm chữ số b sao cho 201b chia hết cho 5 và 2010 < 201b < 2016.', '201b ⋮ 5 và 2010 < 201b < 2016', 5, 'Chữ số b', 'Chia hết cho 5 ⇒ b ∈ {0; 5}.', '2010 < 201b < 2016 ⇒ b = 5.', '• b ∈ {0; 5}; do 201b > 2010 nên b = 5.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b23', 'Chuyên đề 14 (Dạng 1 – Bài 23, tr. 4)', 'Tìm chữ số a sao cho 45a chia hết cho 2 và 45a < 452.', '45a ⋮ 2 và 45a < 452', 0, 'Chữ số a', '45a < 452 ⇒ a ∈ {0; 1}.', 'Chia hết cho 2 nên a là chữ số chẵn ⇒ a = 0.', '• a ∈ {0; 2; 4; 6; 8} và 45a < 452 ⇒ a = 0.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b24', 'Chuyên đề 14 (Dạng 1 – Bài 24, tr. 4)', 'Cho A = 459x. Tìm chữ số x để A chia cho 2 hoặc 5 đều có dư và số dư trong hai phép chia đó bằng nhau.', 'A = 459x chia 2 và 5 có cùng số dư khác 0', 1, 'Chữ số x', 'Chia 2 có dư thì số dư chỉ có thể là 1.', 'Chia 5 dư 1 ⇒ x ∈ {1; 6}; chia 2 dư 1 (số lẻ) ⇒ x = 1.', '• Số dư chung là 1 ⇒ x lẻ và chia 5 dư 1 ⇒ x = 1.'),

  iqFill({
    id: 'toan_iq_cd14_d1_b25',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 25, tr. 4)',
    difficulty: 'van_dung',
    prompt: 'Tìm các chữ số x và y để số x469y chia cho 2, 5 và 9 đều dư 1.',
    expression: 'x469y chia 2, 5, 9 đều dư 1  ⇒  x = ... ;  y = ...',
    steps: [
      { label: 'Chữ số x', placeholder: 'Nhập x', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8) },
      { label: 'Chữ số y', placeholder: 'Nhập y', displayAnswer: '1', acceptedAnswers: iqIntAccepted(1) },
    ],
    hints: {
      step1: 'Chia 2 và 5 cùng dư 1 ⇒ y = 1.',
      step2: 'x4691 chia 9 dư 1 ⇒ x + 4 + 6 + 9 + 1 − 1 = x + 19 chia hết cho 9 ⇒ x = 8.',
      step3: 'Vậy x = 8 và y = 1 (số 84 691).',
    },
    rubricGuide: '• y = 1; x + 19 ⋮ 9 ⇒ x = 8.\n• Vậy x = 8; y = 1.',
  }),

  d1Num('toan_iq_cd14_d1_b26', 'Chuyên đề 14 (Dạng 1 – Bài 26, tr. 4)', 'Tìm số có 3 chữ số 25* biết số đó chia hết cho cả 3 và 5.', '25* ⋮ 3 và 5', 255, 'Số 25*', '* ∈ {0; 5}.', '2 + 5 + 0 = 7 (loại); 2 + 5 + 5 = 12 ⋮ 3 (nhận).', '• * = 5 ⇒ số cần tìm là 255.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b27', 'Chuyên đề 14 (Dạng 1 – Bài 27, tr. 4)', 'Tìm số 3a1b biết số đó chia hết cho cả 2, 5 và 9.', '3a1b ⋮ 2, 5, 9', 3510, 'Số 3a1b', 'b = 0.', '3 + a + 1 + 0 = 4 + a ⋮ 9 ⇒ a = 5.', '• b = 0; 4 + a ⋮ 9 ⇒ a = 5.\n• Số cần tìm là 3510.', 'co_ban'),

  iqFill({
    id: 'toan_iq_cd14_d1_b28',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 1 – Bài 28, tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Tìm các chữ số a, b để số a936b chia hết cho 2, 5 và 9.',
    expression: 'a936b ⋮ 2, 5, 9  ⇒  a = ... ;  b = ...',
    steps: [
      { label: 'Chữ số a', placeholder: 'Nhập a', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9) },
      { label: 'Chữ số b', placeholder: 'Nhập b', displayAnswer: '0', acceptedAnswers: iqIntAccepted(0) },
    ],
    hints: {
      step1: 'Chia hết cho 2 và 5 ⇒ b = 0.',
      step2: 'a + 9 + 3 + 6 + 0 = a + 18 chia hết cho 9, mà a khác 0 ⇒ a = 9.',
      step3: 'Vậy a = 9; b = 0 (số 99 360).',
    },
    rubricGuide: '• b = 0; a + 18 ⋮ 9 với a ≠ 0 ⇒ a = 9.\n• Vậy a = 9; b = 0.',
  }),

  d1Num(
    'toan_iq_cd14_d1_b29',
    'Chuyên đề 14 (Dạng 1 – Bài 29, tr. 4)',
    'Tìm số 3a4b biết số đó chia hết cho 2 và 9, còn chia cho 5 dư 1.',
    '3a4b ⋮ 2, 9 và chia 5 dư 1',
    3546,
    'Số 3a4b',
    'Chia 5 dư 1 và chia hết cho 2 ⇒ b = 6.',
    '3 + a + 4 + 6 = 13 + a chia hết cho 9 ⇒ a = 5.',
    '• b = 6 ⇒ 3a46.\n• 3 + a + 4 + 6 = 13 + a ⋮ 9 ⇒ a = 5.\n• Vậy số cần tìm là 3546 (tài liệu gốc tr. 16 bị dừng dở ở bước 3a46, nay hoàn thiện đầy đủ).',
  ),

  d1Num('toan_iq_cd14_d1_b30', 'Chuyên đề 14 (Dạng 1 – Bài 30, tr. 4)', 'Tìm chữ số n để n234 là số nhỏ nhất có 4 chữ số chia hết cho cả 2 và 3.', 'n234 nhỏ nhất ⋮ 2 và 3', 3, 'Chữ số n', 'n234 tận cùng 4 nên đã chia hết cho 2; cần n + 2 + 3 + 4 = n + 9 chia hết cho 3.', 'n nhỏ nhất khác 0 chia hết cho 3 ⇒ n = 3.', '• n + 9 ⋮ 3 và n ≠ 0 nhỏ nhất ⇒ n = 3 (số 3234).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b31', 'Chuyên đề 14 (Dạng 1 – Bài 31, tr. 4)', 'Biết số a7b chia hết cho cả 2, 5 và 9. Giá trị của a là bao nhiêu?', 'a7b ⋮ 2, 5, 9 ⇒ a = ...', 2, 'Chữ số a', 'b = 0.', 'a + 7 + 0 = a + 7 ⋮ 9 ⇒ a = 2.', '• b = 0; a + 7 ⋮ 9 ⇒ a = 2 (số 270).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b32', 'Chuyên đề 14 (Dạng 1 – Bài 32, tr. 4)', 'Tìm chữ số b để 1b46 là số lớn nhất có 4 chữ số chia hết cho cả 2 và 3.', '1b46 lớn nhất ⋮ 2 và 3', 7, 'Chữ số b', '1 + b + 4 + 6 = 11 + b chia hết cho 3 ⇒ b ∈ {1; 4; 7}.', 'Chọn b lớn nhất là 7.', '• 11 + b ⋮ 3 ⇒ b ∈ {1; 4; 7}; chọn lớn nhất là b = 7 (số 1746).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b33', 'Chuyên đề 14 (Dạng 1 – Bài 33, tr. 4)', 'Tìm chữ số b để 1b46 là số bé nhất có 4 chữ số chia hết cho cả 2 và 3.', '1b46 bé nhất ⋮ 2 và 3', 1, 'Chữ số b', '11 + b chia hết cho 3 ⇒ b ∈ {1; 4; 7}.', 'Chọn b bé nhất là 1.', '• 11 + b ⋮ 3 ⇒ b ∈ {1; 4; 7}; chọn bé nhất là b = 1 (số 1146).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b34', 'Chuyên đề 14 (Dạng 1 – Bài 34, tr. 4)', 'Tìm chữ số a để 246a là số lớn nhất có 4 chữ số chia hết cho cả 2 và 3.', '246a lớn nhất ⋮ 2 và 3', 6, 'Chữ số a', 'a chẵn và 2 + 4 + 6 + a = 12 + a chia hết cho 3.', 'a ∈ {0; 6} ⇒ chọn lớn nhất là a = 6.', '• a chẵn và a ⋮ 3 ⇒ a ∈ {0; 6}; chọn lớn nhất a = 6 (số 2466).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b35', 'Chuyên đề 14 (Dạng 1 – Bài 35, tr. 4)', 'Tìm chữ số a để 151a là số nhỏ nhất có 4 chữ số chia hết cho cả 2 và 3.', '151a nhỏ nhất ⋮ 2 và 3', 2, 'Chữ số a', 'a chẵn và 1 + 5 + 1 + a = 7 + a chia hết cho 3.', 'a ∈ {2; 8} ⇒ chọn nhỏ nhất là a = 2.', '• a chẵn và 7 + a ⋮ 3 ⇒ a ∈ {2; 8}; nhỏ nhất là a = 2 (số 1512).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b36', 'Chuyên đề 14 (Dạng 1 – Bài 36, tr. 4)', 'Tìm chữ số a để 1a6b là số bé nhất có 4 chữ số chia hết cho cả 2 và 3.', '1a6b bé nhất ⋮ 2 và 3 ⇒ a = ...', 0, 'Chữ số a', 'Để 1a6b bé nhất, thử chữ số hàng trăm nhỏ nhất a = 0.', 'Khi a = 0, ta chọn được b = 2 để 1062 chia hết cho 2 và 3 ⇒ a = 0 thỏa mãn.', '• Chọn a = 0 (nhỏ nhất có thể) và b = 2 ta được 1062 chia hết cho cả 2 và 3.\n• Vậy a = 0.'),
  d1Num('toan_iq_cd14_d1_b37', 'Chuyên đề 14 (Dạng 1 – Bài 37, tr. 4)', 'Tìm chữ số a để a130 là số nhỏ nhất có 4 chữ số chia hết cho cả 2 và 3.', 'a130 nhỏ nhất ⋮ 2 và 3', 2, 'Chữ số a', 'a130 đã chia hết cho 2; cần a + 1 + 3 + 0 = a + 4 chia hết cho 3 (a ≠ 0).', 'a ∈ {2; 5; 8} ⇒ nhỏ nhất là a = 2.', '• a + 4 ⋮ 3 và a ≠ 0 nhỏ nhất ⇒ a = 2 (số 2130).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b38', 'Chuyên đề 14 (Dạng 1 – Bài 38, tr. 4)', 'Để 202b là số nhỏ nhất có 4 chữ số chia hết cho cả 2 và 3 thì chữ số b là:', '202b nhỏ nhất ⋮ 2 và 3', 2, 'Chữ số b', 'b chẵn và 2 + 0 + 2 + b = 4 + b chia hết cho 3.', 'b ∈ {2; 8} ⇒ nhỏ nhất là b = 2.', '• b chẵn và 4 + b ⋮ 3 ⇒ b = 2 (số 2022).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b39', 'Chuyên đề 14 (Dạng 1 – Bài 39, tr. 4)', 'Để 1c20 là số lớn nhất có 4 chữ số chia hết cho cả 2 và 3 thì chữ số c là:', '1c20 lớn nhất ⋮ 2 và 3', 9, 'Chữ số c', '1c20 đã chia hết cho 2; cần 1 + c + 2 + 0 = 3 + c chia hết cho 3.', 'c ∈ {0; 3; 6; 9} ⇒ lớn nhất là c = 9.', '• 3 + c ⋮ 3 ⇒ c lớn nhất bằng 9 (số 1920).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b40', 'Chuyên đề 14 (Dạng 1 – Bài 40, tr. 5)', 'Tìm chữ số a để số 721a chia hết cho 3 và 5.', '721a ⋮ 3 và 5', 5, 'Chữ số a', 'Chia hết cho 5 ⇒ a ∈ {0; 5}.', '7 + 2 + 1 + 0 = 10 (loại); 7 + 2 + 1 + 5 = 15 ⋮ 3 (nhận).', '• a = 5 (số 7215).', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b41', 'Chuyên đề 14 (Dạng 1 – Bài 41, tr. 5)', 'Tìm số 25x4y lớn nhất chia hết cho 45.', '25x4y lớn nhất ⋮ 45', 25740, 'Số 25x4y lớn nhất', 'Chia hết cho 45 ⇔ chia hết cho cả 5 và 9 ⇒ y ∈ {0; 5}.', 'Nếu y = 0 ⇒ 11 + x ⋮ 9 ⇒ x = 7 (25 740); nếu y = 5 ⇒ 16 + x ⋮ 9 ⇒ x = 2 (25 245).', '• y = 0 ⇒ x = 7 ⇒ 25 740.\n• y = 5 ⇒ x = 2 ⇒ 25 245.\n• Số lớn nhất là 25 740.', 'nang_cao'),
  d1Num('toan_iq_cd14_d1_b42', 'Chuyên đề 14 (Dạng 1 – Bài 42, tr. 5)', 'Tìm số có 4 chữ số a02b biết số đó chia hết cho cả 2, 5 và 9.', 'a02b ⋮ 2, 5, 9', 7020, 'Số a02b', 'Chia hết cho 2 và 5 ⇒ b = 0.', 'a + 0 + 2 + 0 = a + 2 chia hết cho 9 ⇒ a = 7.', '• b = 0; a + 2 ⋮ 9 ⇒ a = 7.\n• Số cần tìm là 7020.', 'co_ban'),
  d1Num('toan_iq_cd14_d1_b43', 'Chuyên đề 14 (Dạng 1 – Bài 43, tr. 5)', 'Tìm chữ số y để số 164y chia hết cho 9.', '164y ⋮ 9', 7, 'Chữ số y', 'Tổng chữ số: 1 + 6 + 4 + y = 11 + y chia hết cho 9.', '11 + y = 18 ⇒ y = 7.', '• 11 + y ⋮ 9 ⇒ y = 7 (số 1647).', 'co_ban'),
];
