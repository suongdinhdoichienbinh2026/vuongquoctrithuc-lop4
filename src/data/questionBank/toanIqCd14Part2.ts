import { Question } from '../../types/curriculum';
import { iqFill, iqFormatNum, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd14_d2';

function d2Num(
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
  const disp = iqFormatNum(ans);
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
        displayAnswer: disp,
        acceptedAnswers: iqIntAccepted(ans),
      },
    ],
    hints: { step1: h1, step2: h2, step3: `Đáp số đúng là ${disp}.` },
    rubricGuide: guide,
  });
}

export const TOAN_IQ_CD14_PART2_QUESTIONS: Question[] = [
  // =========================================================================
  // DẠNG 2 – VÍ DỤ (tr. 5)
  // =========================================================================
  d2Num(
    'toan_iq_cd14_d2_vd1',
    'Chuyên đề 14 (Dạng 2 – Ví dụ, tr. 5)',
    'Một số nhân với 9 thì được kết quả là 18064807*. Hãy tìm số đó.',
    'Số cần tìm × 9 = 18064807*',
    20072008,
    'Số cần tìm',
    'Tích 18064807* chia hết cho 9 nên tổng các chữ số 34 + * chia hết cho 9 ⇒ * = 2.',
    'Lấy 180 648 072 : 9.',
    '• 1 + 8 + 0 + 6 + 4 + 8 + 0 + 7 + * = 34 + * ⋮ 9 ⇒ * = 2.\n• Số cần tìm là: 180 648 072 : 9 = 20 072 008.',
    'nang_cao',
  ),

  // =========================================================================
  // DẠNG 2 – BÀI TẬP TỰ LUYỆN 1–44 (tr. 5–7, đáp án tr. 18–25)
  // =========================================================================
  d2Num('toan_iq_cd14_d2_b1', 'Chuyên đề 14 (Dạng 2 – Bài 1, tr. 5)', 'Tìm số nhỏ nhất có ba chữ số chia hết cho 2, 3, 5 và 9.', 'Số 3 chữ số nhỏ nhất ⋮ 2, 3, 5, 9', 180, 'Số cần tìm', 'Chia hết cho 2 và 5 ⇒ tận cùng là 0; nhỏ nhất có 3 chữ số ⇒ hàng trăm là 1.', 'Chia hết cho 9 (suy ra chia hết cho 3) ⇒ 1 + b + 0 = 9 ⇒ b = 8.', '• Hàng đơn vị = 0; hàng trăm = 1; hàng chục = 8 ⇒ 180.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b2', 'Chuyên đề 14 (Dạng 2 – Bài 2, tr. 5)', 'Tìm số nhỏ nhất có 3 chữ số chia hết cho cả 2, 3, 4, 5 và 6.', 'Số 3 chữ số nhỏ nhất ⋮ 2, 3, 4, 5, 6', 120, 'Số cần tìm', 'Tận cùng là 0, hàng trăm là 1 ⇒ dạng 1b0.', 'Chia hết cho 4 ⇒ b chẵn; chia hết cho 3 ⇒ 1 + b chia hết cho 3 ⇒ b nhỏ nhất là 2.', '• 120 chia hết cho cả 2, 3, 4, 5 và 6 và là số nhỏ nhất có 3 chữ số.'),
  d2Num('toan_iq_cd14_d2_b3', 'Chuyên đề 14 (Dạng 2 – Bài 3, tr. 5)', 'Tìm số nhỏ nhất có 3 chữ số mà khi chia cho 2, 3, 4, 5 và 6 đều dư 1.', 'Số 3 chữ số nhỏ nhất chia 2, 3, 4, 5, 6 đều dư 1', 121, 'Số cần tìm', 'Số đó trừ 1 là số nhỏ nhất có 3 chữ số chia hết cho 2, 3, 4, 5, 6 (tức 120).', 'Cộng thêm 1: 120 + 1 = 121.', '• Số cần tìm là 120 + 1 = 121.'),
  d2Num('toan_iq_cd14_d2_b4', 'Chuyên đề 14 (Dạng 2 – Bài 4, tr. 5)', 'Tìm số lớn nhất có 4 chữ số khác nhau mà chia hết cho 9.', 'Số 4 chữ số khác nhau lớn nhất ⋮ 9', 9873, 'Số cần tìm', 'Chọn ba chữ số đầu lớn nhất khác nhau: 9, 8, 7.', '9 + 8 + 7 = 24; để chia hết cho 9 cần chữ số cuối là 3 (24 + 3 = 27).', '• Ba hàng đầu: 9, 8, 7; hàng đơn vị: 3 ⇒ 9873.'),
  d2Num('toan_iq_cd14_d2_b5', 'Chuyên đề 14 (Dạng 2 – Bài 5, tr. 5)', 'Những số tự nhiên có chữ số hàng đơn vị là 4 hoặc 9 khi chia cho 5 có số dư bằng bao nhiêu?', 'Số tận cùng 4 hoặc 9 chia 5 dư ...', 4, 'Số dư', 'Số chia hết cho 5 tận cùng là 0 hoặc 5.', '4 = 0 + 4 và 9 = 5 + 4 nên đều chia 5 dư 4.', '• Mọi số tận cùng 4 hoặc 9 chia cho 5 đều dư 4.', 'co_ban'),

  iqMc({
    id: 'toan_iq_cd14_d2_b6',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 6, tr. 5)',
    difficulty: 'van_dung',
    prompt: 'Giá trị của biểu thức 29 738 − (7432 − 102 × 17) chia hết cho số nào dưới đây?',
    options: ['3', '6', '9', '10'],
    correctIndex: 3,
    explanation: '29 738 − (7432 − 1734) = 29 738 − 5698 = 24 040. Số 24 040 có tận cùng là 0 nên chia hết cho 10 (tổng chữ số là 10 nên không chia hết cho 3, 6, 9).',
    hints: {
      step1: 'Tính trong ngoặc trước: 102 × 17 = 1734; 7432 − 1734 = 5698.',
      step2: '29 738 − 5698 = 24 040.',
      step3: '24 040 tận cùng là 0 nên chia hết cho 10 (chọn D).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b7',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 7, tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Giá trị của biểu thức 3253 + 7815 − 4173 chia hết cho số nào dưới đây?',
    options: ['2', '3', '5', '9'],
    correctIndex: 2,
    explanation:
      '3253 + 7815 − 4173 = 11 068 − 4173 = 6895 (tận cùng là 5 nên chia hết cho 5; không chia hết cho 2, tổng chữ số 28 không chia hết cho 3 và 9).\n' +
      '(Lưu ý đính chính tài liệu gốc: đáp án in nhầm hiệu bằng 6595 thay vì 6895, nhưng kết quả chọn C – chia hết cho 5 vẫn hoàn toàn chính xác.)',
    hints: {
      step1: 'Chỉ cần kiểm tra chữ số tận cùng: 3 + 5 − 3 = 5 ⇒ chia hết cho 5.',
      step2: 'Tính chính xác: 3253 + 7815 − 4173 = 6895.',
      step3: 'Chọn C (5).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b8',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 8, tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 3451; 4563; 2050; 2229; 3576; 66 816, tất cả những số chia hết cho 3 là:',
    options: [
      '3451 ; 4563 ; 2050 ; 2229',
      '4563 ; 2050 ; 2229 ; 3576',
      '4563 ; 2229 ; 3576 ; 66 816',
      '4563 ; 2229 ; 2050 ; 66 816',
    ],
    correctIndex: 2,
    explanation:
      'Tính tổng chữ số từng số: 3451 (13), 4563 (18 ⋮ 3), 2050 (7), 2229 (15 ⋮ 3), 3576 (21 ⋮ 3), 66 816 (27 ⋮ 3). Chọn C.',
    hints: {
      step1: 'Số chia hết cho 3 có tổng các chữ số chia hết cho 3.',
      step2: 'Loại 3451 (tổng 13) và 2050 (tổng 7).',
      step3: 'Còn 4 số ở phương án C.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b9',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 9, tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 35; 89; 98; 1000; 744; 867; 7536; 84 685; 5782; 8401, tất cả những số chia hết cho 2 là:',
    options: [
      '98 ; 1000 ; 744 ; 7536 ; 5782',
      '98 ; 1000 ; 744 ; 84 685 ; 5782',
      '98 ; 1000 ; 744 ; 7536',
      '35 ; 98 ; 1000 ; 744 ; 7536 ; 5782',
    ],
    correctIndex: 0,
    explanation: 'Các số có chữ số tận cùng chẵn (0, 2, 4, 6, 8) là: 98; 1000; 744; 7536; 5782.',
    hints: {
      step1: 'Lọc tất cả các số có chữ số hàng đơn vị là 0, 2, 4, 6 hoặc 8.',
      step2: 'Có đúng 5 số chẵn trong danh sách.',
      step3: 'Chọn phương án A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b10',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 10, tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Giá trị của biểu thức 2460 − 866 × 2 chia hết cho số nào trong các số sau?',
    options: ['9', '5', '3', '2'],
    correctIndex: 3,
    explanation: '2460 − 866 × 2 = 2460 − 1732 = 728. Vì 728 chẵn (tận cùng 8, tổng chữ số 17) nên chỉ chia hết cho 2 trong bốn lựa chọn.',
    hints: {
      step1: 'Tính 2460 − 1732 = 728.',
      step2: '728 là số chẵn nên chia hết cho 2.',
      step3: 'Chọn D (2).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b11',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 11, tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Giá trị của biểu thức 8440 − 2326 × 2 chia hết cho số nào trong các số sau?',
    options: ['2', '3', '5', '9'],
    correctIndex: 0,
    explanation: '8440 − 2326 × 2 = 8440 − 4652 = 3788. Số 3788 chẵn (tổng chữ số 26) nên chia hết cho 2.',
    hints: {
      step1: 'Tính 8440 − 4652 = 3788.',
      step2: '3788 tận cùng 8 nên chia hết cho 2.',
      step3: 'Chọn A (2).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b12',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 12, tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 345; 480; 256; 341; 2000; 3995; 9010; 324, tất cả những số chia hết cho cả 2 và 5 là:',
    options: ['480 ; 2000 ; 9010', '345 ; 480 ; 2000 ; 9010', '480 ; 2000 ; 3995 ; 9010', '480 ; 256 ; 2000 ; 9010'],
    correctIndex: 0,
    explanation: 'Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0 ⇒ 480; 2000; 9010.',
    hints: {
      step1: 'Lọc các số có chữ số tận cùng là 0.',
      step2: 'Gồm 480, 2000 và 9010.',
      step3: 'Chọn A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b13',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 13, tr. 5–6)',
    difficulty: 'co_ban',
    prompt: 'Kết luận nào sau đây là SAI?',
    options: [
      'Mọi số chia hết cho 9 thì chia hết cho 3',
      'Mọi số chia hết cho 3 thì chia hết cho 9',
      'Mọi số chia hết cho 10 thì chia hết cho 5',
      'Mọi số chia hết cho 10 thì chia hết cho 2',
    ],
    correctIndex: 1,
    explanation: 'Kết luận B sai (ví dụ: 6 chia hết cho 3 nhưng không chia hết cho 9).',
    hints: {
      step1: 'Thử số 6 hoặc 12 với khẳng định B.',
      step2: '6 chia hết cho 3 nhưng không chia hết cho 9.',
      step3: 'Chọn B.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b14',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 14, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 35; 89; 98; 1000; 744; 867; 7536; 84 685; 5782; 8401, tất cả những số chia hết cho 5 là:',
    options: ['35 ; 1000 ; 84 685', '35 ; 84 685', '1000 ; 84 685', '35 ; 1000 ; 7536 ; 84 685'],
    correctIndex: 0,
    explanation: 'Số chia hết cho 5 tận cùng là 0 hoặc 5 ⇒ 35; 1000; 84 685.',
    hints: {
      step1: 'Tìm các số tận cùng 0 hoặc 5.',
      step2: 'Gồm 35, 1000 và 84 685.',
      step3: 'Chọn A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b15',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 15, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 345; 480; 296; 341; 2000; 3995; 9010; 324, tất cả những số chia hết cho 2 nhưng không chia hết cho 5 là:',
    options: ['296 ; 324', '480 ; 296 ; 324', '296 ; 2000 ; 324', '345 ; 296 ; 324'],
    correctIndex: 0,
    explanation: 'Số chia hết cho 2 nhưng không chia hết cho 5 có tận cùng là 2, 4, 6 hoặc 8 (loại tận cùng 0) ⇒ 296; 324.',
    hints: {
      step1: 'Lọc số chẵn nhưng bỏ các số tận cùng bằng 0.',
      step2: 'Còn lại 296 và 324.',
      step3: 'Chọn A.',
    },
  }),

  d2Num('toan_iq_cd14_d2_b16', 'Chuyên đề 14 (Dạng 2 – Bài 16, tr. 6)', 'Trong các số 3451; 2050; 2229; 66 816, số nào chia hết cho 9?', 'Số chia hết cho 9 trong dãy đã cho', 66816, 'Số chia hết cho 9', 'Tính tổng các chữ số từng số.', '6 + 6 + 8 + 1 + 6 = 27 chia hết cho 9.', '• 3451 (13), 2050 (7), 2229 (15), 66 816 (27 ⋮ 9) ⇒ 66 816.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b17', 'Chuyên đề 14 (Dạng 2 – Bài 17, tr. 6)', 'Tìm số tự nhiên a biết 451 < a < 460 và a chia hết cho 9.', '451 < a < 460 và a ⋮ 9', 459, 'Số a', 'a có dạng 45* với * ∈ {2; 3; ...; 9}.', '4 + 5 + * = 9 + * chia hết cho 9 ⇒ * = 9 ⇒ a = 459.', '• 4 + 5 + 9 = 18 ⋮ 9 ⇒ a = 459.', 'co_ban'),

  d2Num(
    'toan_iq_cd14_d2_b18',
    'Chuyên đề 14 (Dạng 2 – Bài 18, tr. 6)',
    'Có bao nhiêu số lẻ có 4 chữ số đều chia hết cho 9?',
    'Số lượng số lẻ có 4 chữ số ⋮ 9',
    500,
    'Số lượng số thỏa mãn',
    'Số lẻ nhỏ nhất có 4 chữ số chia hết cho 9 là 1017; lớn nhất là 9999; hai số liên tiếp cách nhau 18 đơn vị.',
    'Áp dụng công thức dãy cách đều: (9999 − 1017) : 18 + 1.',
    '• Dãy các số lẻ có 4 chữ số chia hết cho 9: 1017; 1035; ...; 9999 (khoảng cách 18).\n' +
      '• Số lượng: (9999 − 1017) : 18 + 1 = 8982 : 18 + 1 = 500 (số).\n' +
      '• Lưu ý đính chính tài liệu gốc: lời giải tr. 20 bị bỏ sót chữ "lẻ" nên tính ra 1000 số (đó là tất cả các số có 4 chữ số chia hết cho 9); số các số lẻ đúng là 500.',
    'nang_cao',
  ),

  d2Num('toan_iq_cd14_d2_b19', 'Chuyên đề 14 (Dạng 2 – Bài 19, tr. 6)', 'Tìm số tự nhiên nhỏ nhất khi chia cho 5 không dư, còn khi chia cho 2, 3 và 4 đều dư 1.', 'A ⋮ 5 và A chia 2, 3, 4 đều dư 1', 25, 'Số tự nhiên nhỏ nhất', 'Chia 5 không dư và chia 2 dư 1 ⇒ tận cùng là 5 (5; 15; 25; 35; ...).', 'Thử lần lượt: 5 chia 3 dư 2; 15 chia 3 dư 0; 25 chia 2, 3, 4 đều dư 1!', '• Bội lẻ của 5 là 5; 15; 25; ... Số nhỏ nhất chia 2, 3, 4 đều dư 1 là 25.', 'nang_cao'),
  d2Num('toan_iq_cd14_d2_b20', 'Chuyên đề 14 (Dạng 2 – Bài 20, tr. 6)', 'Có bao nhiêu số chẵn có 4 chữ số chia hết cho 5?', 'Số chẵn có 4 chữ số ⋮ 5 (tức ⋮ 10)', 900, 'Số lượng số thỏa mãn', 'Số chẵn chia hết cho 5 tận cùng là 0: 1000; 1010; ...; 9990.', '(9990 − 1000) : 10 + 1 = 900.', '• Dãy: 1000; 1010; ...; 9990.\n• Có: (9990 − 1000) : 10 + 1 = 900 (số).'),

  d2Num(
    'toan_iq_cd14_d2_b21',
    'Chuyên đề 14 (Dạng 2 – Bài 21, tr. 6)',
    'Có bao nhiêu số lẻ có 3 chữ số đều chia hết cho 9?',
    'Số lượng số lẻ có 3 chữ số ⋮ 9',
    50,
    'Số lượng số thỏa mãn',
    'Số lẻ nhỏ nhất có 3 chữ số chia hết cho 9 là 117; lớn nhất là 999; khoảng cách 18.',
    '(999 − 117) : 18 + 1 = 882 : 18 + 1 = 50.',
    '• Dãy các số lẻ có 3 chữ số chia hết cho 9: 117; 135; ...; 999.\n' +
      '• Số lượng: (999 − 117) : 18 + 1 = 50 (số).\n' +
      '• Lưu ý đính chính tài liệu gốc: lời giải tr. 21 in nhầm đề thành "4 chữ số" nên ra 500; với đề bài "3 chữ số" kết quả chuẩn là 50 số.',
    'nang_cao',
  ),

  d2Num('toan_iq_cd14_d2_b22', 'Chuyên đề 14 (Dạng 2 – Bài 22, tr. 6)', 'Cho các số 89 025; 82 590; 82 905; 89 525. Số lớn nhất chia hết cho cả 3 và 5 là:', 'Số lớn nhất ⋮ 3 và 5', 89025, 'Số lớn nhất thỏa mãn', 'Cả 4 số đều chia hết cho 5; kiểm tra tổng các chữ số chia hết cho 3.', '89 525 có tổng 29 (loại); ba số còn lại đều chia hết cho 3, lớn nhất là 89 025.', '• 89 525 không chia hết cho 3; trong ba số còn lại số lớn nhất là 89 025.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b23', 'Chuyên đề 14 (Dạng 2 – Bài 23, tr. 6)', 'Với ba chữ số 2, 3, 5 có thể lập được bao nhiêu số có ba chữ số (các chữ số có thể lặp lại) chia hết cho 2?', 'Số các số 3 chữ số lập từ {2; 3; 5} và ⋮ 2', 9, 'Số lượng số lập được', 'Chia hết cho 2 nên hàng đơn vị có 1 cách chọn (chữ số 2).', 'Hàng trăm có 3 cách chọn, hàng chục có 3 cách chọn ⇒ 3 × 3 × 1.', '• Số lượng số lập được là: 3 × 3 × 1 = 9 (số).'),
  d2Num('toan_iq_cd14_d2_b24', 'Chuyên đề 14 (Dạng 2 – Bài 24, tr. 6)', 'Từ các chữ số 0; 1; 2; 8; 5 hãy viết số lớn nhất có ba chữ số khác nhau chia hết cho cả 2 và 5.', 'Số lớn nhất 3 chữ số khác nhau ⋮ 2 và 5', 850, 'Số cần tìm', 'Chia hết cho 2 và 5 ⇒ hàng đơn vị là 0.', 'Chọn hai chữ số lớn nhất còn lại cho hàng trăm và hàng chục: 8 và 5.', '• Số cần tìm là 850.', 'co_ban'),

  iqMc({
    id: 'toan_iq_cd14_d2_b25',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 25, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 120; 123; 1890; 2001; 2005; 2008; 2010, tất cả các số chia hết cho cả 2 và 5 là:',
    options: ['120 ; 1890 ; 2010', '120 ; 1890 ; 2005 ; 2010', '120 ; 1890 ; 2008 ; 2010', '120 ; 2010'],
    correctIndex: 0,
    explanation: 'Các số tận cùng bằng 0 là: 120; 1890; 2010.',
    hints: {
      step1: 'Lọc các số có chữ số hàng đơn vị bằng 0.',
      step2: 'Gồm 120, 1890 và 2010.',
      step3: 'Chọn A.',
    },
  }),

  d2Num('toan_iq_cd14_d2_b26', 'Chuyên đề 14 (Dạng 2 – Bài 26, tr. 6)', 'Có tất cả bao nhiêu số có 4 chữ số chia hết cho 5?', 'Số lượng số có 4 chữ số ⋮ 5', 1800, 'Số lượng số', 'Dãy số: 1000; 1005; ...; 9995 (khoảng cách 5).', '(9995 − 1000) : 5 + 1 = 1800.', '• Có: (9995 − 1000) : 5 + 1 = 1800 (số).'),

  iqMc({
    id: 'toan_iq_cd14_d2_b27',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 27, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 132; 198; 2012; 3105; 4068, tất cả các số chia hết cho 9 là:',
    options: ['198 ; 3105 ; 4068', '132 ; 198 ; 3105 ; 4068', '198 ; 3105', '198 ; 2012 ; 4068'],
    correctIndex: 0,
    explanation: 'Tổng chữ số: 132 (6), 198 (18 ⋮ 9), 2012 (5), 3105 (9 ⋮ 9), 4068 (18 ⋮ 9) ⇒ 198; 3105; 4068.',
    hints: {
      step1: 'Tính tổng chữ số của từng số.',
      step2: 'Chỉ có 198, 3105 và 4068 có tổng chữ số chia hết cho 9.',
      step3: 'Chọn A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b28',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 28, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 120; 123; 1890; 2001; 2005; 2008; 2010, tất cả các số chia hết cho 3 là:',
    options: ['120 ; 123 ; 1890 ; 2001 ; 2010', '120 ; 1890 ; 2001 ; 2010', '120 ; 123 ; 1890 ; 2005 ; 2010', '123 ; 1890 ; 2001 ; 2010'],
    correctIndex: 0,
    explanation: 'Tổng chữ số chia hết cho 3 gồm: 120 (3), 123 (6), 1890 (18), 2001 (3), 2010 (3).',
    hints: {
      step1: 'Loại 2005 (tổng 7) và 2008 (tổng 10).',
      step2: '5 số còn lại đều chia hết cho 3.',
      step3: 'Chọn A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b29',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 29, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 120; 123; 1890; 2001; 2005; 2008; 2010, tất cả các số chia hết cho 2, 3 và 5 là:',
    options: ['120 ; 1890 ; 2010', '120 ; 123 ; 1890 ; 2010', '120 ; 1890', '1890 ; 2010'],
    correctIndex: 0,
    explanation: 'Chia hết cho 2 và 5 ⇒ 120; 1890; 2010. Cả ba số này đều có tổng chữ số chia hết cho 3.',
    hints: {
      step1: 'Lọc số tận cùng 0 trước: 120; 1890; 2010.',
      step2: 'Kiểm tra chia hết cho 3: cả 3 số đều thỏa mãn.',
      step3: 'Chọn A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d2_b30',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 30, tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Trong các số 89; 98; 1000; 244; 867; 7536; 6782; 8401, tất cả những số chia hết cho 2 là:',
    options: ['98 ; 1000 ; 244 ; 7536 ; 6782', '98 ; 1000 ; 244 ; 7536', '89 ; 98 ; 1000 ; 244 ; 7536 ; 6782', '98 ; 1000 ; 244 ; 867 ; 6782'],
    correctIndex: 0,
    explanation: 'Các số chẵn là 98; 1000; 244; 7536; 6782.',
    hints: {
      step1: 'Chọn tất cả số có chữ số tận cùng chẵn.',
      step2: 'Gồm 5 số ở phương án A.',
      step3: 'Chọn A.',
    },
  }),

  d2Num('toan_iq_cd14_d2_b31', 'Chuyên đề 14 (Dạng 2 – Bài 31, tr. 6)', 'Trong các số 9115; 9286; 543; 116, số chia hết cho 5 là:', 'Số chia hết cho 5', 9115, 'Số cần tìm', 'Số chia hết cho 5 tận cùng là 0 hoặc 5.', 'Chỉ có 9115 tận cùng là 5.', '• Số chia hết cho 5 là 9115.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b32', 'Chuyên đề 14 (Dạng 2 – Bài 32, tr. 6)', 'Trong các số 1980; 725; 9682; 2016; 2015, số chia hết cho cả 2 và 5 là:', 'Số chia hết cho 2 và 5', 1980, 'Số cần tìm', 'Chia hết cho cả 2 và 5 ⇒ tận cùng là 0.', 'Chỉ có 1980 tận cùng là 0.', '• Số cần tìm là 1980.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b33', 'Chuyên đề 14 (Dạng 2 – Bài 33, tr. 6)', 'Trong các số 1945; 2505; 1721; 2010, số KHÔNG chia hết cho 5 là:', 'Số không chia hết cho 5', 1721, 'Số cần tìm', 'Tìm số có chữ số tận cùng khác 0 và 5.', '1721 tận cùng là 1.', '• Số không chia hết cho 5 là 1721.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b34', 'Chuyên đề 14 (Dạng 2 – Bài 34, tr. 7)', 'Trong các số 2171; 4620; 5838; 1726, số KHÔNG chia hết cho 2 là:', 'Số không chia hết cho 2', 2171, 'Số cần tìm', 'Tìm số lẻ trong bốn số.', '2171 tận cùng là 1.', '• Số không chia hết cho 2 là 2171.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b35', 'Chuyên đề 14 (Dạng 2 – Bài 35, tr. 7)', 'Cho các số 12 587; 9765; 10 236; 6824; 9986; 678. Số lớn nhất chia hết cho 2 trong các số trên là:', 'Số lớn nhất ⋮ 2', 10236, 'Số lớn nhất thỏa mãn', 'Lọc các số chẵn: 10 236; 6824; 9986; 678.', 'Số lớn nhất trong nhóm số chẵn là 10 236.', '• Các số chẵn là 10 236; 6824; 9986; 678 ⇒ lớn nhất là 10 236.', 'co_ban'),
  d2Num('toan_iq_cd14_d2_b36', 'Chuyên đề 14 (Dạng 2 – Bài 36, tr. 7)', 'Tìm số tự nhiên nhỏ nhất có 3 chữ số chia hết cho 5 mà tích các chữ số bằng 35.', 'abc ⋮ 5 và a × b × c = 35', 175, 'Số cần tìm', 'Tích bằng 35 = 1 × 5 × 7; vì chia hết cho 5 nên hàng đơn vị c = 5.', 'Để số nhỏ nhất, chọn hàng trăm là 1, hàng chục là 7.', '• 35 = 1 × 7 × 5 và c = 5 ⇒ số nhỏ nhất là 175.'),
  d2Num('toan_iq_cd14_d2_b37', 'Chuyên đề 14 (Dạng 2 – Bài 37, tr. 7)', 'Tìm số bé nhất có 5 chữ số chia hết cho 5 mà tất cả các chữ số của số đó đều là chữ số chẵn.', 'Số 5 chữ số chẵn bé nhất ⋮ 5', 20000, 'Số cần tìm', 'Các chữ số đều chẵn và chia hết cho 5 ⇒ hàng đơn vị là 0.', 'Hàng chục nghìn chẵn nhỏ nhất khác 0 là 2; ba hàng giữa là 0.', '• Số bé nhất là 20 000.'),
  d2Num('toan_iq_cd14_d2_b38', 'Chuyên đề 14 (Dạng 2 – Bài 38, tr. 7)', 'Viết số tự nhiên lớn nhất có các chữ số khác nhau, chia hết cho 5 và có tích các chữ số bằng 30.', 'Số lớn nhất các chữ số khác nhau, ⋮ 5, tích chữ số = 30', 3215, 'Số cần tìm', 'Muốn số lớn nhất thì cần càng nhiều chữ số càng tốt: 30 = 1 × 2 × 3 × 5.', 'Chia hết cho 5 ⇒ hàng đơn vị là 5; xếp ba chữ số còn lại giảm dần: 3, 2, 1.', '• Phân tích nhiều chữ số nhất: 30 = 3 × 2 × 1 × 5 ⇒ số lớn nhất là 3215.', 'nang_cao'),
  d2Num('toan_iq_cd14_d2_b39', 'Chuyên đề 14 (Dạng 2 – Bài 39, tr. 7)', 'Tìm số tự nhiên nhỏ nhất khác 1 sao cho khi chia cho 2, 3, 4, 5 và 7 đều dư 1.', 'A > 1 nhỏ nhất chia 2, 3, 4, 5, 7 đều dư 1', 421, 'Số tự nhiên nhỏ nhất', 'A − 1 là số khác 0 nhỏ nhất chia hết cho 2, 3, 4, 5 và 7.', 'Vì chia hết cho 4 đã chia hết cho 2 nên A − 1 = 3 × 4 × 5 × 7 = 420.', '• A − 1 = 3 × 4 × 5 × 7 = 420 ⇒ A = 421.', 'nang_cao'),
  d2Num('toan_iq_cd14_d2_b40', 'Chuyên đề 14 (Dạng 2 – Bài 40, tr. 7)', 'Cho tích 21 × 22 × 23 × 24 × k = 280a264 (k là số tự nhiên thích hợp). Tìm chữ số a.', '21 × 22 × 23 × 24 × k = 280a264', 5, 'Chữ số a', '21 = 3 × 7 và 24 = 3 × 8 nên tích luôn chia hết cho 3 × 3 = 9.', '2 + 8 + 0 + a + 2 + 6 + 4 = 22 + a chia hết cho 9 ⇒ a = 5.', '• Tích chứa hai thừa số chia hết cho 3 (21 và 24) nên chia hết cho 9.\n• 22 + a ⋮ 9 ⇒ a = 5.', 'nang_cao'),
  d2Num('toan_iq_cd14_d2_b41', 'Chuyên đề 14 (Dạng 2 – Bài 41, tr. 7)', 'Cho tích 12 × 13 × 14 × 15 × 16 = 52a160. Tìm chữ số a.', '12 × 13 × 14 × 15 × 16 = 52a160', 4, 'Chữ số a', '12 chia hết cho 3 và 15 chia hết cho 3 nên tích chia hết cho 9.', '5 + 2 + a + 1 + 6 + 0 = 14 + a chia hết cho 9 ⇒ a = 4.', '• Tích chia hết cho 9 ⇒ 14 + a ⋮ 9 ⇒ a = 4 (thử lại: 12 × 13 × 14 × 15 × 16 = 524 160).', 'nang_cao'),
  d2Num('toan_iq_cd14_d2_b42', 'Chuyên đề 14 (Dạng 2 – Bài 42, tr. 7)', 'Cho tích 27 × 28 × 29 × y = 701a68 (y là một số tự nhiên). Tìm chữ số a.', '27 × 28 × 29 × y = 701a68', 5, 'Chữ số a', 'Vì 27 chia hết cho 9 nên tích 701a68 chia hết cho 9.', '7 + 0 + 1 + a + 6 + 8 = 22 + a chia hết cho 9 ⇒ a = 5.', '• 27 ⋮ 9 ⇒ 701a68 ⋮ 9 ⇒ 22 + a ⋮ 9 ⇒ a = 5.', 'nang_cao'),

  iqMc({
    id: 'toan_iq_cd14_d2_b43',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 43, tr. 7)',
    difficulty: 'nang_cao',
    prompt: 'Tìm tất cả các số có 4 chữ số chia hết cho 2, 3 và 5, biết rằng khi đổi chỗ chữ số hàng đơn vị với hàng trăm hoặc hàng chục với hàng nghìn thì số đó không thay đổi.',
    options: ['Chỉ có 3030', '3030 ; 6060 ; 9090', '3030 ; 6060', '1010 ; 3030 ; 9090'],
    correctIndex: 1,
    explanation:
      '• Đổi chỗ hàng đơn vị với hàng trăm và hàng chục với hàng nghìn không đổi ⇒ số có dạng abab (a ≠ 0).\n' +
      '• Chia hết cho 2 và 5 ⇒ b = 0 ⇒ a0a0.\n' +
      '• Chia hết cho 3 ⇒ 2 × a ⋮ 3 ⇒ a ∈ {3; 6; 9}.\n' +
      '• Vậy có 3 số thỏa mãn: 3030; 6060; 9090 (lưu ý tài liệu gốc chỉ nêu một đáp án 3030, bổ sung đủ cả 6060 và 9090).',
    hints: {
      step1: 'Số không đổi khi đổi hàng đơn vị ↔ hàng trăm và hàng chục ↔ hàng nghìn có dạng abab.',
      step2: 'Chia hết cho 2 và 5 ⇒ b = 0 ⇒ a0a0; chia hết cho 3 ⇒ 2 × a chia hết cho 3.',
      step3: 'a ∈ {3; 6; 9} nên có 3 số: 3030; 6060; 9090 (chọn B).',
    },
  }),

  iqFill({
    id: 'toan_iq_cd14_d2_b44',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 2 – Bài 44, tr. 7)',
    difficulty: 'nang_cao',
    prompt: 'Cho số a765b. Tìm chữ số a và b để số có 5 chữ số đó chia cho 2 dư 1, chia cho 5 dư 3 và chia cho 9 dư 7.',
    expression: 'a765b chia 2 dư 1; chia 5 dư 3; chia 9 dư 7',
    steps: [
      { label: 'Chữ số a', placeholder: 'Nhập a', displayAnswer: '4', acceptedAnswers: iqIntAccepted(4) },
      { label: 'Chữ số b', placeholder: 'Nhập b', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3) },
    ],
    hints: {
      step1: 'Chia 5 dư 3 ⇒ b ∈ {3; 8}; chia 2 dư 1 (số lẻ) ⇒ b = 3.',
      step2: 'a7653 chia 9 dư 7 ⇒ a + 7 + 6 + 5 + 3 − 7 = 14 + a chia hết cho 9 ⇒ a = 4.',
      step3: 'Vậy a = 4; b = 3 (số 47 653).',
    },
    rubricGuide: '• Chia 5 dư 3 và chia 2 dư 1 ⇒ b = 3.\n• a7653 chia 9 dư 7 ⇒ (a + 21 − 7) = a + 14 ⋮ 9 ⇒ a = 4.\n• Vậy a = 4; b = 3.',
  }),
];
