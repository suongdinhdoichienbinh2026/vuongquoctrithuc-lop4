import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqWordProblem } from './toanIqHelpers';

const L = 'toan_iq_cd10_all';

export const TOAN_IQ_CD10_QUESTIONS: Question[] = [
  // ── A – Lý thuyết: Bài toán mẫu (tr. 1) ──────────────────────────────────
  iqFill({
    id: 'toan_iq_cd10_mau',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – A. Lý thuyết, Bài toán mẫu (tr. 1)',
    difficulty: 'co_ban',
    image: 'cd10_so_do_tinh_nguoc.svg',
    imageCaption: 'Sơ đồ đảo ngược phép tính: (+) đổi thành (−), (:) đổi thành (×).',
    prompt:
      'Bài toán mẫu: Tìm một số biết rằng lấy số đó chia cho 7 rồi cộng với 20 thì được kết quả là 90.',
    expression: 'Số cần tìm : 7 + 20 = 90',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số tự nhiên',
        displayAnswer: '490',
        acceptedAnswers: iqIntAccepted(490),
      },
    ],
    hints: {
      step1: 'Đi ngược từ kết quả cuối cùng là 90 và đảo dấu từng phép tính.',
      step2: 'Trước khi cộng 20: 90 − 20 = 70. Trước khi chia 7: 70 × 7.',
      step3: 'Số cần tìm là 70 × 7 = 490.',
    },
    rubricGuide:
      'Số đó khi chưa cộng với 20 là: 90 − 20 = 70.\nSố đó khi chưa chia cho 7 là: 70 × 7 = 490.\nĐáp số: 490.',
  }),

  // ── B – Bài tập: Bài 1 → Bài 28 ──────────────────────────────────────────
  iqFill({
    id: 'toan_iq_cd10_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 1 (tr. 1, 4)',
    difficulty: 'co_ban',
    prompt:
      'Bài 1: Tìm một số tự nhiên, biết rằng nếu lấy số đó trừ đi 7 822 rồi chia cho 8 thì được kết quả là 63 876.',
    expression: '(Số cần tìm − 7 822) : 8 = 63 876',
    steps: [
      {
        label: 'Số tự nhiên đó là',
        placeholder: 'Nhập số',
        displayAnswer: '518830',
        acceptedAnswers: iqIntAccepted(518830),
      },
    ],
    hints: {
      step1: 'Đảo phép chia cho 8 thành nhân với 8, sau đó đảo phép trừ 7 822 thành cộng 7 822.',
      step2: '63 876 × 8 = 511 008; tiếp theo tính 511 008 + 7 822.',
      step3: 'Số tự nhiên cần tìm là 518 830.',
    },
    rubricGuide:
      'Số khi chưa chia cho 8 là: 63 876 × 8 = 511 008.\nSố tự nhiên đó là: 511 008 + 7 822 = 518 830.\nĐáp số: 518 830.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 2 (tr. 1, 4)',
    difficulty: 'co_ban',
    prompt: 'Bài 2: Tìm một số tự nhiên, biết rằng 1/7 của số đó là 107 305.',
    expression: '1/7 của số cần tìm = 107 305',
    steps: [
      {
        label: 'Số tự nhiên đó là',
        placeholder: 'Nhập số',
        displayAnswer: '751135',
        acceptedAnswers: iqIntAccepted(751135),
      },
    ],
    hints: {
      step1: '1/7 của một số nghĩa là lấy số đó chia cho 7.',
      step2: 'Muốn tìm số ban đầu, lấy 107 305 × 7.',
      step3: 'Số tự nhiên cần tìm là 751 135.',
    },
    rubricGuide: 'Số đó là: 107 305 × 7 = 751 135.\nĐáp số: 751 135.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 3 (tr. 1, 4)',
    difficulty: 'co_ban',
    prompt: 'Bài 3: Tìm một số biết rằng nếu lấy số đó chia cho 318 thì được thương là 78.',
    expression: 'Số cần tìm : 318 = 78',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '24804',
        acceptedAnswers: iqIntAccepted(24804),
      },
    ],
    hints: {
      step1: 'Muốn tìm số bị chia, lấy thương nhân với số chia.',
      step2: 'Tính 78 × 318.',
      step3: 'Số cần tìm là 24 804.',
    },
    rubricGuide: 'Số đó là: 78 × 318 = 24 804.\nĐáp số: 24 804.',
  }),

  iqWordProblem({
    id: 'toan_iq_cd10_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 4 (tr. 1, 4)',
    difficulty: 'van_dung',
    prompt: 'Bài 4: Giải bài toán tính ngược tìm số nhãn vở ban đầu của Hải.',
    problemText:
      'Hải có một số nhãn vở. Hải cho Huy 1/4 số nhãn vở, cho Hà 12 nhãn vở thì Hải còn lại 15 nhãn vở. Hỏi lúc đầu Hải có bao nhiêu nhãn vở?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số nhãn vở của Hải trước khi cho Hà',
        statementOptions: [
          'Số nhãn vở của Hải trước khi cho Hà là:',
          'Số nhãn vở Hải đã cho Huy là:',
          'Hiệu số nhãn vở của Hải và Hà là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '15 + 12',
        acceptedExpressions: ['15 + 12', '12 + 15'],
        displayResult: '27',
        acceptedResults: iqIntAccepted(27),
        unit: 'nhãn vở',
      },
      {
        stepTitle: 'Bước 2: Tìm số nhãn vở lúc đầu (27 nhãn vở ứng với 1 − 1/4 = 3/4 số nhãn vở)',
        statementOptions: [
          'Số nhãn vở lúc đầu Hải có là:',
          'Số nhãn vở Hải cho cả hai bạn là:',
          'Số nhãn vở còn lại sau khi cho Huy là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '27 : 3 × 4',
        acceptedExpressions: ['27 : 3 × 4', '27 : 3 * 4', '27 : (1 - 1/4)', '27 : (1 − 1/4)', '27 : 3/4', '27 × 4 : 3'],
        displayResult: '36',
        acceptedResults: iqIntAccepted(36),
        unit: 'nhãn vở',
      },
    ],
    displayFinalAnswer: '36',
    acceptedFinalAnswers: iqIntAccepted(36, 'nhãn vở'),
    finalAnswerUnit: 'nhãn vở',
    hints: {
      step1: 'Trước khi cho Hà 12 nhãn vở, Hải có 15 + 12 = 27 nhãn vở.',
      step2: '27 nhãn vở ứng với 1 − 1/4 = 3/4 số nhãn vở lúc đầu.',
      step3: 'Lúc đầu Hải có 27 : 3 × 4 = 36 nhãn vở.',
    },
    rubricGuide:
      'Trước khi cho Hà, Hải có số nhãn vở là: 15 + 12 = 27 (nhãn vở).\nPhân số chỉ 27 nhãn vở là: 1 − 1/4 = 3/4 (số nhãn vở lúc đầu).\nLúc đầu Hải có số nhãn vở là: 27 : 3/4 = 36 (nhãn vở).\nĐáp số: 36 nhãn vở.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 5 (tr. 1, 4)',
    difficulty: 'van_dung',
    prompt:
      'Bài 5: Tổng của hai số bằng 1 884. Tìm hai số đó biết rằng nếu gấp 5 lần số thứ nhất rồi cộng với số thứ hai thì được kết quả bằng 6 652.',
    expression: 'Số I + Số II = 1 884 ; 5 × Số I + Số II = 6 652',
    steps: [
      {
        label: 'Số thứ nhất',
        placeholder: 'Nhập số thứ nhất',
        displayAnswer: '1192',
        acceptedAnswers: iqIntAccepted(1192),
      },
      {
        label: 'Số thứ hai',
        placeholder: 'Nhập số thứ hai',
        displayAnswer: '692',
        acceptedAnswers: iqIntAccepted(692),
      },
    ],
    hints: {
      step1: 'So sánh (5 × Số I + Số II) với (Số I + Số II): tổng tăng thêm 4 lần số thứ nhất.',
      step2: '4 lần số thứ nhất = 6 652 − 1 884 = 4 768 ⇒ Số thứ nhất = 4 768 : 4 = 1 192.',
      step3: 'Số thứ nhất là 1 192; số thứ hai là 1 884 − 1 192 = 692.',
    },
    rubricGuide:
      '4 lần số thứ nhất là: 6 652 − 1 884 = 4 768.\nSố thứ nhất là: 4 768 : 4 = 1 192.\nSố thứ hai là: 1 884 − 1 192 = 692.\nĐáp số: 1 192 và 692.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b6',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 6 (tr. 1, 4–5)',
    difficulty: 'van_dung',
    prompt:
      'Bài 6: Tổng của hai số bằng 3 884. Tìm hai số đó biết rằng nếu gấp 4 lần số hạng thứ nhất rồi cộng với số hạng thứ hai thì được kết quả bằng 9 731.',
    expression: 'Số I + Số II = 3 884 ; 4 × Số I + Số II = 9 731',
    steps: [
      {
        label: 'Số thứ nhất',
        placeholder: 'Nhập số thứ nhất',
        displayAnswer: '1949',
        acceptedAnswers: iqIntAccepted(1949),
      },
      {
        label: 'Số thứ hai',
        placeholder: 'Nhập số thứ hai',
        displayAnswer: '1935',
        acceptedAnswers: iqIntAccepted(1935),
      },
    ],
    hints: {
      step1: 'Gấp 4 lần số hạng thứ nhất làm tổng tăng thêm 4 − 1 = 3 lần số hạng thứ nhất.',
      step2: '3 lần số thứ nhất = 9 731 − 3 884 = 5 847 ⇒ Số thứ nhất = 5 847 : 3 = 1 949.',
      step3: 'Số thứ nhất là 1 949; số thứ hai là 3 884 − 1 949 = 1 935.',
    },
    rubricGuide:
      'Số thứ nhất là: (9 731 − 3 884) : 3 = 1 949.\nSố thứ hai là: 3 884 − 1 949 = 1 935.\nĐáp số: 1 949 và 1 935.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b7',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 7 (tr. 1, 5)',
    difficulty: 'co_ban',
    prompt:
      'Bài 7: Hai kho chứa 260 tấn thóc. Biết nếu chuyển từ kho thứ nhất sang kho thứ hai 24 tấn thì số thóc ở 2 kho bằng nhau. Tìm số thóc lúc đầu ở mỗi kho.',
    expression: 'Sau khi chuyển: mỗi kho = 260 : 2 = 130 (tấn)',
    steps: [
      {
        label: 'Kho thứ nhất (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '154',
        acceptedAnswers: iqIntAccepted(154, 'tấn'),
      },
      {
        label: 'Kho thứ hai (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '106',
        acceptedAnswers: iqIntAccepted(106, 'tấn'),
      },
    ],
    hints: {
      step1: 'Chuyển qua lại giữa hai kho thì tổng 260 tấn không đổi; lúc bằng nhau mỗi kho có 260 : 2 = 130 tấn.',
      step2: 'Trả ngược 24 tấn về kho thứ nhất: Kho I = 130 + 24; Kho II = 130 − 24.',
      step3: 'Kho thứ nhất chứa 154 tấn; kho thứ hai chứa 106 tấn.',
    },
    rubricGuide:
      'Sau khi chuyển, mỗi kho có số tấn thóc là: 260 : 2 = 130 (tấn).\nKho thứ nhất chứa: 130 + 24 = 154 (tấn).\nKho thứ hai chứa: 130 − 24 = 106 (tấn).\nĐáp số: 154 tấn; 106 tấn.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b8',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 8 (tr. 2, 5)',
    difficulty: 'co_ban',
    prompt:
      'Bài 8: Hai kho chứa 250 tấn thóc. Biết nếu chuyển từ kho A sang kho B 18 tấn thì số thóc ở 2 kho bằng nhau. Tìm số thóc lúc đầu ở kho A và kho B.',
    expression: 'Sau khi chuyển: mỗi kho = 250 : 2 = 125 (tấn)',
    steps: [
      {
        label: 'Kho A (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '143',
        acceptedAnswers: iqIntAccepted(143, 'tấn'),
      },
      {
        label: 'Kho B (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '107',
        acceptedAnswers: iqIntAccepted(107, 'tấn'),
      },
    ],
    hints: {
      step1: 'Lúc bằng nhau mỗi kho có 250 : 2 = 125 tấn.',
      step2: 'Tính ngược lại: Kho A = 125 + 18; Kho B = 125 − 18.',
      step3: 'Kho A chứa 143 tấn; kho B chứa 107 tấn.',
    },
    rubricGuide:
      'Sau khi chuyển, mỗi kho có: 250 : 2 = 125 (tấn).\nKho A chứa: 125 + 18 = 143 (tấn).\nKho B chứa: 125 − 18 = 107 (tấn).\nĐáp số: 143 tấn; 107 tấn.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b9',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 9 (tr. 2, 5)',
    difficulty: 'co_ban',
    prompt:
      'Bài 9: Bác Lan nhập về một số gạo và chia đều vào các thùng. Biết mỗi thùng đựng được 45 kg gạo. Tính số gạo bác Lan mua về biết rằng bác đổ đầy vào 12 thùng và còn thừa ra 35 kg.',
    expression: '12 × 45 + 35 = ?',
    steps: [
      {
        label: 'Số ki-lô-gam gạo bác Lan mua về',
        placeholder: 'Nhập số kg',
        displayAnswer: '575',
        acceptedAnswers: iqIntAccepted(575, 'kg'),
      },
    ],
    hints: {
      step1: 'Tính số gạo trong 12 thùng đầy rồi cộng thêm 35 kg thừa ra.',
      step2: '12 × 45 = 540; 540 + 35 = 575.',
      step3: 'Bác Lan mua về 575 kg gạo.',
    },
    rubricGuide: 'Số gạo bác Lan nhập về là: 12 × 45 + 35 = 575 (kg).\nĐáp số: 575 kg.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b10',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 10 (tr. 2, 5)',
    difficulty: 'co_ban',
    prompt:
      'Bài 10: Tính số học sinh lớp 4A biết một nửa số học sinh của lớp đi đá bóng, một nửa số bạn còn lại đi chơi cờ vua. Cuối cùng còn lại 8 bạn đang đọc truyện trong lớp.',
    expression: '8 bạn → nhân 2 → nhân 2',
    steps: [
      {
        label: 'Số học sinh lớp 4A (bạn)',
        placeholder: 'Nhập số bạn',
        displayAnswer: '32',
        acceptedAnswers: iqIntAccepted(32, 'bạn'),
      },
    ],
    hints: {
      step1: 'Một nửa số còn lại đi chơi cờ vua, nửa kia là 8 bạn đọc truyện ⇒ số còn lại sau khi đi đá bóng là 8 × 2 = 16 bạn.',
      step2: '16 bạn ứng với một nửa cả lớp ⇒ cả lớp có 16 × 2 bạn.',
      step3: 'Lớp 4A có 32 bạn.',
    },
    rubricGuide:
      'Số học sinh còn lại sau khi một nửa lớp đi đá bóng là: 8 × 2 = 16 (bạn).\nSố học sinh lớp 4A là: 16 × 2 = 32 (bạn).\nĐáp số: 32 bạn.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b11',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 11 (tr. 2, 6)',
    difficulty: 'van_dung',
    prompt:
      'Bài 11: Thảo được mẹ cho một số tiền. Thảo ăn sáng hết 2/3 số tiền đó, nửa số tiền còn lại Thảo dùng để mua giấy màu. Cuối cùng Thảo còn lại 2 nghìn đồng. Tính số tiền mẹ cho Thảo.',
    expression: 'Còn lại 2 nghìn đồng ← mua giấy màu (1/2) ← ăn sáng (2/3)',
    steps: [
      {
        label: 'Số tiền mẹ cho Thảo (nghìn đồng)',
        placeholder: 'Nhập số nghìn đồng',
        displayAnswer: '12',
        acceptedAnswers: [...iqIntAccepted(12, 'nghìn đồng'), ...iqIntAccepted(12000, 'đồng')],
      },
    ],
    hints: {
      step1: 'Trước khi mua giấy màu, Thảo có 2 × 2 = 4 nghìn đồng.',
      step2: '4 nghìn đồng ứng với 1 − 2/3 = 1/3 số tiền ban đầu.',
      step3: 'Mẹ cho Thảo 4 × 3 = 12 nghìn đồng.',
    },
    rubricGuide:
      'Số tiền Thảo còn lại trước khi mua giấy màu là: 2 × 2 = 4 (nghìn đồng).\nSố tiền mẹ cho Thảo là: 4 : (1 − 2/3) = 12 (nghìn đồng).\nĐáp số: 12 nghìn đồng.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b12',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 12 (tr. 2, 6)',
    difficulty: 'co_ban',
    prompt:
      'Bài 12: Bạn Bình được mẹ cho một số tiền. Bình ăn sáng hết một nửa số tiền đó, một nửa số tiền còn lại Bình mua vở. Cuối cùng Bình còn 3 nghìn đồng. Tính số tiền mẹ cho Bình.',
    expression: '3 × 2 × 2 = ?',
    steps: [
      {
        label: 'Số tiền mẹ cho Bình (nghìn đồng)',
        placeholder: 'Nhập số nghìn đồng',
        displayAnswer: '12',
        acceptedAnswers: [...iqIntAccepted(12, 'nghìn đồng'), ...iqIntAccepted(12000, 'đồng')],
      },
    ],
    hints: {
      step1: 'Trước khi mua vở, Bình có 3 × 2 = 6 nghìn đồng.',
      step2: 'Trước khi ăn sáng, Bình có 6 × 2 nghìn đồng.',
      step3: 'Số tiền mẹ cho Bình là 12 nghìn đồng.',
    },
    rubricGuide:
      'Số tiền của Bình trước khi mua vở là: 3 × 2 = 6 (nghìn đồng).\nSố tiền mẹ cho Bình là: 6 × 2 = 12 (nghìn đồng).\nĐáp số: 12 nghìn đồng.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b13',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 13 (tr. 2, 6)',
    difficulty: 'co_ban',
    prompt: 'Bài 13: Một số tự nhiên nhân với 67 thì được tích là 21 708. Tìm số tự nhiên đó.',
    expression: 'Số cần tìm × 67 = 21 708',
    steps: [
      {
        label: 'Số tự nhiên đó là',
        placeholder: 'Nhập số',
        displayAnswer: '324',
        acceptedAnswers: iqIntAccepted(324),
      },
    ],
    hints: {
      step1: 'Đảo phép nhân thành phép chia: lấy tích chia cho thừa số đã biết.',
      step2: 'Tính 21 708 : 67.',
      step3: 'Số tự nhiên đó là 324.',
    },
    rubricGuide: 'Số tự nhiên đó là: 21 708 : 67 = 324.\nĐáp số: 324.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b14',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 14 (tr. 2, 6)',
    difficulty: 'co_ban',
    prompt:
      'Bài 14: Một số tự nhiên nhân với số lớn nhất có 2 chữ số thì được tích là 21 087. Tìm số tự nhiên đó.',
    expression: 'Số cần tìm × 99 = 21 087',
    steps: [
      {
        label: 'Số tự nhiên đó là',
        placeholder: 'Nhập số',
        displayAnswer: '213',
        acceptedAnswers: iqIntAccepted(213),
      },
    ],
    hints: {
      step1: 'Số lớn nhất có 2 chữ số là 99.',
      step2: 'Số cần tìm là 21 087 : 99.',
      step3: 'Số tự nhiên đó là 213.',
    },
    rubricGuide:
      'Số lớn nhất có 2 chữ số là: 99.\nSố tự nhiên đó là: 21 087 : 99 = 213.\nĐáp số: 213.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b15',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 15 (tr. 2, 6)',
    difficulty: 'co_ban',
    prompt:
      'Bài 15: Tuấn và Tú có tất cả 152 viên bi. Biết nếu Tuấn cho Tú 12 viên bi thì số bi của hai bạn bằng nhau. Hỏi Tuấn có bao nhiêu viên bi?',
    expression: '152 : 2 + 12 = ?',
    steps: [
      {
        label: 'Số viên bi của Tuấn',
        placeholder: 'Nhập số viên bi',
        displayAnswer: '88',
        acceptedAnswers: iqIntAccepted(88, 'viên bi'),
      },
    ],
    hints: {
      step1: 'Sau khi Tuấn cho Tú 12 viên bi thì mỗi bạn có 152 : 2 = 76 viên bi.',
      step2: 'Lúc đầu Tuấn có 76 + 12 viên bi.',
      step3: 'Tuấn có 88 viên bi.',
    },
    rubricGuide:
      'Nếu Tuấn cho Tú 12 viên bi thì mỗi bạn có số bi là: 152 : 2 = 76 (viên).\nTuấn có số bi là: 76 + 12 = 88 (viên).\nĐáp số: 88 viên bi.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b16',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 16 (tr. 2, 6–7)',
    difficulty: 'co_ban',
    prompt:
      'Bài 16: Huy và Thành có tất cả 56 viên bi. Nếu Huy cho Thành 6 viên bi thì số bi của hai bạn bằng nhau. Hỏi Huy có bao nhiêu viên bi?',
    expression: '56 : 2 + 6 = ?',
    steps: [
      {
        label: 'Số viên bi của Huy',
        placeholder: 'Nhập số viên bi',
        displayAnswer: '34',
        acceptedAnswers: iqIntAccepted(34, 'viên bi'),
      },
    ],
    hints: {
      step1: 'Lúc bằng nhau mỗi bạn có 56 : 2 = 28 viên bi.',
      step2: 'Lúc đầu Huy có 28 + 6 viên bi.',
      step3: 'Huy có 34 viên bi.',
    },
    rubricGuide:
      'Nếu Huy cho Thành 6 viên bi thì mỗi bạn có: 56 : 2 = 28 (viên).\nSố bi của Huy là: 28 + 6 = 34 (viên).\nĐáp số: 34 viên bi.',
  }),

  iqWordProblem({
    id: 'toan_iq_cd10_b17',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 17 (tr. 2, 7)',
    difficulty: 'nang_cao',
    prompt: 'Bài 17: Giải bài toán tính ngược qua 3 lần bán thóc liên tiếp.',
    problemText:
      'Một cửa hàng lần thứ nhất bán được 1/3 số thóc trong kho, lần thứ hai bán được 1/3 số thóc còn lại sau khi bán lần đầu, lần thứ ba bán được 1/3 số thóc còn lại sau khi bán lần thứ hai. Sau ba lần bán, trong kho còn lại 600 kg thóc. Hỏi lúc đầu trong kho có bao nhiêu ki-lô-gam thóc?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số thóc còn lại sau khi bán lần thứ hai (600 kg ứng với 2/3)',
        statementOptions: [
          'Sau khi bán lần thứ hai, trong kho còn lại số thóc là:',
          'Số thóc bán được trong lần thứ ba là:',
          'Số thóc lúc đầu trong kho là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '600 : 2 × 3',
        acceptedExpressions: ['600 : 2 × 3', '600 : 2 * 3', '600 : (1 - 1/3)', '600 : (1 − 1/3)', '600 : 2/3'],
        displayResult: '900',
        acceptedResults: iqIntAccepted(900),
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 2: Tìm số thóc còn lại sau khi bán lần thứ nhất',
        statementOptions: [
          'Sau khi bán lần thứ nhất, trong kho còn lại số thóc là:',
          'Số thóc bán trong hai lần đầu là:',
          'Hiệu số thóc giữa hai lần bán là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '900 : 2 × 3',
        acceptedExpressions: ['900 : 2 × 3', '900 : 2 * 3', '900 : (1 - 1/3)', '900 : (1 − 1/3)', '900 : 2/3'],
        displayResult: '1350',
        acceptedResults: iqIntAccepted(1350),
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 3: Tìm số thóc lúc đầu trong kho',
        statementOptions: [
          'Lúc đầu trong kho có số ki-lô-gam thóc là:',
          'Tổng số thóc đã bán trong cả 3 lần là:',
          'Trung bình mỗi lần bán số thóc là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '1350 : 2 × 3',
        acceptedExpressions: ['1350 : 2 × 3', '1350 : 2 * 3', '1350 : (1 - 1/3)', '1350 : (1 − 1/3)', '1350 : 2/3'],
        displayResult: '2025',
        acceptedResults: iqIntAccepted(2025),
        unit: 'kg',
      },
    ],
    displayFinalAnswer: '2025',
    acceptedFinalAnswers: iqIntAccepted(2025, 'kg'),
    finalAnswerUnit: 'kg',
    hints: {
      step1: 'Mỗi lần bán 1/3 thì số còn lại bằng 1 − 1/3 = 2/3 số ngay trước đó.',
      step2: 'Tính ngược 3 lần chia cho 2/3: 600 → 900 → 1 350 → 2 025.',
      step3: 'Lúc đầu trong kho có 2 025 kg thóc.',
    },
    rubricGuide:
      'Sau khi bán lần 2 kho còn lại: 600 : (1 − 1/3) = 900 (kg).\nSau khi bán lần 1 kho còn lại: 900 : (1 − 1/3) = 1 350 (kg).\nLúc đầu trong kho có: 1 350 : (1 − 1/3) = 2 025 (kg).\nĐáp số: 2 025 kg thóc.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b18',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 18 (tr. 3, 7)',
    difficulty: 'van_dung',
    prompt:
      'Bài 18: Một người bán 1 can dầu; lần thứ nhất bán 1/3 can; lần thứ hai bán 3/4 số dầu còn lại. Cuối cùng còn lại 6 lít trong can. Hỏi lúc đầu can chứa bao nhiêu lít dầu?',
    expression: '6 : (1 − 3/4) → : (1 − 1/3)',
    steps: [
      {
        label: 'Số lít dầu trong can lúc đầu',
        placeholder: 'Nhập số lít',
        displayAnswer: '36',
        acceptedAnswers: iqIntAccepted(36, 'lít'),
      },
    ],
    hints: {
      step1: 'Sau lần 2 còn 6 lít ứng với 1 − 3/4 = 1/4 số dầu sau lần 1 ⇒ sau lần 1 còn 6 × 4 = 24 lít.',
      step2: '24 lít ứng với 1 − 1/3 = 2/3 can dầu lúc đầu ⇒ lúc đầu có 24 : 2 × 3 lít.',
      step3: 'Lúc đầu can chứa 36 lít dầu.',
    },
    rubricGuide:
      'Sau khi bán lần 1, trong can còn lại số dầu là: 6 : (1 − 3/4) = 24 (lít).\nSố dầu trong can lúc đầu là: 24 : (1 − 1/3) = 36 (lít).\nĐáp số: 36 lít dầu.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b19',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 19 (tr. 3, 7–8)',
    difficulty: 'van_dung',
    prompt:
      'Bài 19: Một người bán 1 bao gạo; lần thứ nhất bán 3 kg; lần thứ hai bán 1/3 số còn lại thì còn lại 18 kg. Hỏi lúc đầu bao gạo nặng bao nhiêu ki-lô-gam?',
    expression: '18 : (1 − 1/3) + 3 = ?',
    steps: [
      {
        label: 'Khối lượng bao gạo lúc đầu (kg)',
        placeholder: 'Nhập số kg',
        displayAnswer: '30',
        acceptedAnswers: iqIntAccepted(30, 'kg'),
      },
    ],
    hints: {
      step1: '18 kg ứng với 1 − 1/3 = 2/3 số gạo còn lại sau lần 1.',
      step2: 'Sau lần 1 còn 18 : 2 × 3 = 27 kg; cộng thêm 3 kg bán lần đầu.',
      step3: 'Lúc đầu bao gạo nặng 30 kg.',
    },
    rubricGuide:
      'Sau khi bán lần 1 bao gạo còn lại: 18 : (1 − 1/3) = 27 (kg).\nLúc đầu bao gạo nặng: 27 + 3 = 30 (kg).\nĐáp số: 30 kg gạo.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b20',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 20 (tr. 3, 8)',
    difficulty: 'van_dung',
    prompt:
      'Bài 20: Một kho nhập về 2 đợt được 168 tấn. Nếu đợt thứ nhất bớt đi 34 tấn và đợt thứ hai nhập thêm 34 tấn thì số tấn nhập 2 đợt bằng nhau. Tìm số tấn nhập về ở mỗi đợt.',
    expression: 'Tổng không đổi = 168 tấn; lúc bằng nhau mỗi đợt = 168 : 2 = 84 tấn',
    steps: [
      {
        label: 'Đợt thứ nhất (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '118',
        acceptedAnswers: iqIntAccepted(118, 'tấn'),
      },
      {
        label: 'Đợt thứ hai (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '50',
        acceptedAnswers: iqIntAccepted(50, 'tấn'),
      },
    ],
    hints: {
      step1: 'Bớt 34 tấn ở đợt I và thêm 34 tấn ở đợt II nên tổng 168 tấn không đổi ⇒ lúc bằng nhau mỗi đợt 84 tấn.',
      step2: 'Đợt I: 84 + 34 = 118 tấn; Đợt II: 84 − 34 = 50 tấn.',
      step3: 'Đợt I nhập 118 tấn; Đợt II nhập 50 tấn.',
    },
    rubricGuide:
      'Khi đợt I bớt 34 tấn và đợt II thêm 34 tấn thì tổng không đổi (168 tấn), mỗi đợt là: 168 : 2 = 84 (tấn).\nĐợt I nhập về: 84 + 34 = 118 (tấn).\nĐợt II nhập về: 84 − 34 = 50 (tấn).\nĐáp số: Đợt I: 118 tấn; Đợt II: 50 tấn.\n(Lưu ý: Tài liệu nguồn in nhầm đơn vị "kg" ở dòng 1 và gõ nhầm dòng Đáp số thành "34 tấn" dù phép tính ngay phía trên là 84 − 34 = 50 tấn; đáp án đúng là 118 tấn và 50 tấn.)',
  }),

  iqFill({
    id: 'toan_iq_cd10_b21',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 21 (tr. 3, 8)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 21: Tìm độ dài một cuộn dây, biết nếu lấy 1/4 cuộn dây bớt đi 1/7 phần đó rồi gấp 3 lần thì được 18 m.',
    expression: '18 : 3 → : (1 − 1/7) → × 4',
    steps: [
      {
        label: 'Độ dài cuộn dây (m)',
        placeholder: 'Nhập số mét',
        displayAnswer: '28',
        acceptedAnswers: iqIntAccepted(28, 'm'),
      },
    ],
    hints: {
      step1: 'Trước khi gấp 3 lần: 18 : 3 = 6 m.',
      step2: '6 m ứng với 1 − 1/7 = 6/7 của 1/4 cuộn dây ⇒ 1/4 cuộn dây dài 6 : 6/7 = 7 m.',
      step3: 'Cả cuộn dây dài 7 × 4 = 28 m.',
    },
    rubricGuide:
      'Độ dài đoạn dây trước khi gấp lên 3 lần là: 18 : 3 = 6 (m).\nĐộ dài 1/4 cuộn dây (trước khi bớt đi 1/7 phần đó) là: 6 : (1 − 1/7) = 7 (m).\nĐộ dài cả cuộn dây là: 7 × 4 = 28 (m).\nĐáp số: 28 m.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b22',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 22 (tr. 3, 8)',
    difficulty: 'co_ban',
    prompt: 'Bài 22: Tìm một số biết rằng nếu cộng số đó với 1 359 thì được tổng là 4 372.',
    expression: 'Số cần tìm + 1 359 = 4 372',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '3013',
        acceptedAnswers: iqIntAccepted(3013),
      },
    ],
    hints: {
      step1: 'Đảo phép cộng thành phép trừ.',
      step2: '4 372 − 1 359.',
      step3: 'Số cần tìm là 3 013.',
    },
    rubricGuide: 'Số đó là: 4 372 − 1 359 = 3 013.\nĐáp số: 3 013.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b23',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 23 (tr. 3, 8)',
    difficulty: 'co_ban',
    prompt: 'Bài 23: Tìm một số biết rằng nếu trừ số đó cho 3 168 thì được 4 527.',
    expression: 'Số cần tìm − 3 168 = 4 527',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '7695',
        acceptedAnswers: iqIntAccepted(7695),
      },
    ],
    hints: {
      step1: 'Đảo phép trừ thành phép cộng.',
      step2: '4 527 + 3 168.',
      step3: 'Số cần tìm là 7 695.',
    },
    rubricGuide: 'Số đó là: 4 527 + 3 168 = 7 695.\nĐáp số: 7 695.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b24',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 24 (tr. 3, 8)',
    difficulty: 'co_ban',
    prompt: 'Bài 24: Tìm một số biết rằng nếu nhân số đó với 45 thì được 27 045.',
    expression: 'Số cần tìm × 45 = 27 045',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '601',
        acceptedAnswers: iqIntAccepted(601),
      },
    ],
    hints: {
      step1: 'Đảo phép nhân thành phép chia.',
      step2: '27 045 : 45.',
      step3: 'Số cần tìm là 601.',
    },
    rubricGuide: 'Số đó là: 27 045 : 45 = 601.\nĐáp số: 601.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b25',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 25 (tr. 3, 8)',
    difficulty: 'co_ban',
    prompt: 'Bài 25: Tìm một số biết rằng nếu chia số đó cho 57 thì được 426.',
    expression: 'Số cần tìm : 57 = 426',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '24282',
        acceptedAnswers: iqIntAccepted(24282),
      },
    ],
    hints: {
      step1: 'Đảo phép chia thành phép nhân.',
      step2: '426 × 57.',
      step3: 'Số cần tìm là 24 282.',
    },
    rubricGuide: 'Số đó là: 426 × 57 = 24 282.\nĐáp số: 24 282.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b26',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 26 (tr. 3, 8–9)',
    difficulty: 'van_dung',
    prompt:
      'Bài 26: Tìm một số biết lấy số đó cộng với 6 rồi chia cho 5, lấy thương tìm được trừ đi 2, được bao nhiêu nhân với 8 thì kết quả cuối cùng là 32.',
    expression: '[(Số cần tìm + 6) : 5 − 2] × 8 = 32',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '24',
        acceptedAnswers: iqIntAccepted(24),
      },
    ],
    hints: {
      step1: 'Lần lượt đảo ngược 4 phép tính từ cuối về đầu: (: 8) → (+ 2) → (× 5) → (− 6).',
      step2: '32 : 8 = 4; 4 + 2 = 6; 6 × 5 = 30; 30 − 6 = 24.',
      step3: 'Số cần tìm là 24.',
    },
    rubricGuide:
      'Trước khi nhân với 8 là: 32 : 8 = 4.\nTrước khi trừ đi 2 là: 4 + 2 = 6.\nTrước khi chia cho 5 là: 6 × 5 = 30.\nSố cần tìm là: 30 − 6 = 24.\nĐáp số: 24.',
  }),

  iqFill({
    id: 'toan_iq_cd10_b27',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 27 (tr. 3, 9)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 27: Một quầy vải bán lần thứ nhất 2 m, lần thứ hai bán 1/2 số mét vải còn lại và 1/2 m, lần thứ ba bán 1/2 số mét vải còn lại sau 2 lần bán và 1/2 m, lần thứ tư bán 1/2 số mét vải còn lại sau 3 lần bán và 1/2 m, như vậy là vừa hết. Hỏi quầy đã bán tất cả bao nhiêu mét vải?',
    expression: 'Lần 4 vừa hết → tính ngược về lần 3, lần 2, lần 1',
    steps: [
      {
        label: 'Tổng số mét vải quầy đã bán (m)',
        placeholder: 'Nhập số mét',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9, 'm'),
      },
    ],
    hints: {
      step1: 'Lần thứ tư bán 1/2 số còn lại và 1/2 m thì vừa hết ⇒ 1/2 m chính là nửa số còn lại sau lần 3 ⇒ sau lần 3 còn 1/2 × 2 = 1 m.',
      step2: 'Sau lần 2 còn: (1 + 1/2) × 2 = 3 m. Sau lần 1 còn: (3 + 1/2) × 2 = 7 m.',
      step3: 'Lúc đầu quầy đã bán tất cả 7 + 2 = 9 m vải.',
    },
    rubricGuide:
      'Số mét vải còn lại sau lần bán thứ 3 là: 1/2 × 2 = 1 (m).\nSố mét vải còn lại sau lần bán thứ 2 là: (1 + 1/2) × 2 = 3 (m).\nSố mét vải còn lại sau lần bán thứ 1 là: (3 + 1/2) × 2 = 7 (m).\nQuầy đã bán tất cả số mét vải là: 7 + 2 = 9 (m).\nĐáp số: 9 m.\n(Lưu ý: Bản gốc tr. 3 in nhầm chữ "lần thứ nhất" hai lần liên tiếp, đã chuẩn hóa thành "lần thứ hai" cho đúng ngữ cảnh bài toán.)',
  }),

  iqFill({
    id: 'toan_iq_cd10_b28',
    lessonId: L,
    sourceRef: 'Chuyên đề 10 – B. Bài tập, Bài 28 (tr. 3, 9)',
    difficulty: 'co_ban',
    prompt:
      'Bài 28: Tìm một số biết lấy số đó gấp lên 2 lần rồi cộng với 10, được bao nhiêu chia cho 4 thì kết quả bằng 20.',
    expression: '(Số cần tìm × 2 + 10) : 4 = 20',
    steps: [
      {
        label: 'Số cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '35',
        acceptedAnswers: iqIntAccepted(35),
      },
    ],
    hints: {
      step1: 'Đảo ngược các phép tính từ cuối: (× 4) → (− 10) → (: 2).',
      step2: '20 × 4 = 80; 80 − 10 = 70; 70 : 2 = 35.',
      step3: 'Số cần tìm là 35.',
    },
    rubricGuide:
      'Kết quả trước khi chia cho 4 là: 20 × 4 = 80.\nKết quả trước khi cộng với 10 là: 80 − 10 = 70.\nSố cần tìm là: 70 : 2 = 35.\nĐáp số: 35.',
  }),
];
