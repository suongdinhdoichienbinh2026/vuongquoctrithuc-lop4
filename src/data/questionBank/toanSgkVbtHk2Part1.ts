import { Question } from '../../types/curriculum';
import {
  frac,
  fracAccepted,
  gtConvenientDistributive,
  gtIntCalcGrid,
  gtRemainderDivisionGroup,
  gtVerticalMath,
  intAccepted,
  sgkFill,
  sgkMatch,
  sgkMc,
  sgkTf,
  sgkWordProblem,
} from './toanSgkVbtHelpers';

/**
 * Ngân hàng câu hỏi Toán 4 — Học kì II Phần 1 (SGK & VBT Toán 4)
 * Chủ đề 8 (Nhân, chia), Chủ đề 9 (Thống kê, xác suất), Chủ đề 10 (Phân số): 36 câu hỏi.
 */
export const TOAN_SGK_VBT_HK2_PART1_QUESTIONS: Question[] = [
  // ── CHỦ ĐỀ 8: PHÉP NHÂN VÀ PHÉP CHIA (BÀI 38 – BÀI 48) ──
  gtVerticalMath({
    id: 'toan_sgkvbt_hk2_01',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'co_ban',
    a: 34128,
    b: 6,
    operator: '×',
    points: 1,
  }),

  gtVerticalMath({
    id: 'toan_sgkvbt_hk2_02',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'co_ban',
    a: 48636,
    b: 6,
    operator: ':',
    points: 1,
  }),

  gtConvenientDistributive({
    id: 'toan_sgkvbt_hk2_03',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'co_ban',
    prompt: 'Tính giá trị của biểu thức sau bằng cách thuận tiện nhất (SGK Toán 4):',
    expression: '25 × 7 × 4',
    step1Accepted: [
      '(25×4)×7',
      '(25*4)*7',
      '(25x4)x7',
      '100×7',
      '100*7',
      '7×(25×4)',
      '7×100',
      '(25×4)×7=100×7',
    ],
    step1Display: '(25 × 4) × 7',
    finalValue: 700,
    hints: [
      'Áp dụng tính chất giao hoán và kết hợp của phép nhân để ghép hai thừa số có tích bằng 100.',
      'Nhận xét: 25 × 4 = 100.',
      'Tính tiếp: 100 × 7 = 700.',
    ],
    points: 1.5,
  }),

  gtConvenientDistributive({
    id: 'toan_sgkvbt_hk2_04',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt: 'Tính giá trị của biểu thức sau bằng cách thuận tiện nhất (SGK Toán 4):',
    expression: '125 × 9 × 8',
    step1Accepted: [
      '(125×8)×9',
      '(125*8)*9',
      '(125x8)x9',
      '1000×9',
      '1000*9',
      '9×(125×8)',
      '9×1000',
      '(125×8)×9=1000×9',
    ],
    step1Display: '(125 × 8) × 9',
    finalValue: 9000,
    hints: [
      'Tìm cặp thừa số có tích bằng 1 000.',
      'Nhận xét: 125 × 8 = 1 000.',
      'Tính tiếp: 1 000 × 9 = 9 000.',
    ],
    points: 1.5,
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk2_05',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt: 'Tính nhẩm nhanh các tích sau bằng tính chất giao hoán và kết hợp của phép nhân:',
    items: [
      { label: 'a) 5 × 19 × 2 =', value: 190, hintDetail: '(5 × 2) × 19 = 10 × 19 = 190' },
      { label: 'b) 4 × 36 × 25 =', value: 3600, hintDetail: '(4 × 25) × 36 = 100 × 36 = 3 600' },
      { label: 'c) 8 × 17 × 125 =', value: 17000, hintDetail: '(8 × 125) × 17 = 1 000 × 17 = 17 000' },
      { label: 'd) 50 × 23 × 2 =', value: 2300, hintDetail: '(50 × 2) × 23 = 100 × 23 = 2 300' },
    ],
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk2_06',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b41',
    difficulty: 'co_ban',
    prompt: 'Tính nhẩm kết quả các phép nhân, chia với 10, 100, 1 000 (SGK Toán 4):',
    items: [
      { label: 'a) 358 × 10 =', value: 3580, hintDetail: 'Viết thêm 1 chữ số 0 → 3 580' },
      { label: 'b) 47 × 1 000 =', value: 47000, hintDetail: 'Viết thêm 3 chữ số 0 → 47 000' },
      { label: 'c) 26 000 : 100 =', value: 260, hintDetail: 'Bỏ bớt 2 chữ số 0 → 260' },
      { label: 'd) 450 000 : 1 000 =', value: 450, hintDetail: 'Bỏ bớt 3 chữ số 0 → 450' },
    ],
  }),

  gtConvenientDistributive({
    id: 'toan_sgkvbt_hk2_07',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'van_dung',
    prompt: 'Tính giá trị của biểu thức sau bằng cách thuận tiện nhất (SGK Toán 4):',
    expression: '36 × 7 + 36 × 3',
    step1Accepted: [
      '36×(7+3)',
      '36*(7+3)',
      '36x(7+3)',
      '(7+3)×36',
      '36×10',
      '10×36',
      '36×(7+3)=36×10',
    ],
    step1Display: '36 × (7 + 3)',
    finalValue: 360,
    hints: [
      'Cả hai tích đều có chung thừa số 36.',
      'Đặt thừa số chung 36 ra ngoài: 36 × (7 + 3) = 36 × 10.',
      'Kết quả cuối cùng: 36 × 10 = 360.',
    ],
    points: 1.5,
  }),

  gtVerticalMath({
    id: 'toan_sgkvbt_hk2_08',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'co_ban',
    a: 248,
    b: 35,
    operator: '×',
    points: 1,
  }),

  gtVerticalMath({
    id: 'toan_sgkvbt_hk2_09',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    a: 6720,
    b: 24,
    operator: ':',
    points: 1,
  }),

  gtRemainderDivisionGroup({
    id: 'toan_sgkvbt_hk2_10',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt: 'Đặt tính ra nháp rồi ghi thương và số dư của hai phép chia cho số có hai chữ số sau:',
    divisions: [
      [425, 23],
      [1568, 34],
    ],
    points: 2,
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_11',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'co_ban',
    prompt: 'Ước lượng rồi tìm thương đúng của phép chia 286 : 38:',
    options: ['6', '7', '8', '9'],
    correct: 'b',
    explanation:
      'Làm tròn 286 ≈ 280 và 38 ≈ 40; nhẩm 280 : 40 = 7. Kiểm tra: 38 × 7 = 266; 286 − 266 = 20 < 38. Vậy thương là 7.',
    hints: [
      'Làm tròn số bị chia và số chia đến hàng chục gần nhất: 286 ≈ 280 và 38 ≈ 40.',
      'Nhẩm 280 : 40 = 7 rồi kiểm tra lại bằng phép nhân 38 × 7.',
      '38 × 7 = 266, còn dư 20 (< 38) nên thương đúng là 7 → chọn B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_12',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'co_ban',
    prompt: 'Chiều rộng của một phòng học lớp 4 ước lượng khoảng bao nhiêu? (VBT Bài 175)',
    options: ['5 cm', '5 dm', '5 m', '5 km'],
    correct: 'c',
    explanation: 'Chiều rộng thực tế của một phòng học tiểu học vào khoảng 5 m đến 6 m.',
    hints: [
      'So sánh các đơn vị đo độ dài: 5 cm bằng ngón tay, 5 dm bằng nửa mét, 5 km rất dài.',
      'Phòng học rộng khoảng vài mét.',
      'Ước lượng hợp lí nhất là 5 m → chọn đáp án C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_13',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'van_dung',
    prompt: 'Làm tròn mỗi thừa số đến hàng chục gần nhất rồi tính tích ước lượng cho mỗi phép nhân sau:',
    steps: [
      {
        label: 'a) 42 × 29 ≈ 40 × 30 =',
        accepted: intAccepted(1200),
        display: '1 200',
      },
      {
        label: 'b) 58 × 51 ≈ 60 × 50 =',
        accepted: intAccepted(3000),
        display: '3 000',
      },
      {
        label: 'c) 71 × 38 ≈ 70 × 40 =',
        accepted: intAccepted(2800),
        display: '2 800',
      },
      {
        label: 'd) 89 × 21 ≈ 90 × 20 =',
        accepted: intAccepted(1800),
        display: '1 800',
      },
    ],
    hints: [
      'Nhân hai số tròn chục: lấy hai chữ số hàng chục nhân với nhau rồi viết thêm hai chữ số 0.',
      '4 × 3 = 12 → 1 200; 6 × 5 = 30 → 3 000; 7 × 4 = 28 → 2 800; 9 × 2 = 18 → 1 800.',
      'Đáp án lần lượt là: 1 200; 3 000; 2 800; 1 800.',
    ],
    rubricGuide: 'Mỗi ô ước lượng đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk2_14',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'co_ban',
    prompt: 'Tìm số trung bình cộng của các nhóm số sau (SGK Toán 4):',
    items: [
      { label: 'a) 42 và 52:', value: 47, hintDetail: '(42 + 52) : 2 = 94 : 2 = 47' },
      { label: 'b) 36; 42 và 57:', value: 45, hintDetail: '(36 + 42 + 57) : 3 = 135 : 3 = 45' },
      { label: 'c) 34; 43; 52 và 39:', value: 42, hintDetail: '(34 + 43 + 52 + 39) : 4 = 168 : 4 = 42' },
      {
        label: 'd) 20; 35; 37; 65 và 73:',
        value: 46,
        hintDetail: '(20 + 35 + 37 + 65 + 73) : 5 = 230 : 5 = 46',
      },
    ],
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_15',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'co_ban',
    prompt: 'Giải bài toán liên quan đến rút về đơn vị sau (SGK Toán 4):',
    problemText:
      'Có 5 thùng chứa đều tất cả 125 lít dầu. Hỏi 8 thùng như thế chứa được bao nhiêu lít dầu?',
    steps: [
      {
        stepTitle: 'Bước 1',
        statementOptions: [
          'Số lít dầu có trong mỗi thùng là:',
          'Số lít dầu có trong 8 thùng là:',
          'Tổng số thùng dầu là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['125:5', '125/5'],
        displayExpression: '125 : 5',
        acceptedResults: intAccepted(25),
        displayResult: '25',
        unit: 'lít',
      },
      {
        stepTitle: 'Bước 2',
        statementOptions: [
          'Số lít dầu có trong 5 thùng là:',
          'Số lít dầu có trong 8 thùng như thế là:',
          'Số thùng dầu còn lại là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['25×8', '25*8', '25x8', '8×25'],
        displayExpression: '25 × 8',
        acceptedResults: intAccepted(200),
        displayResult: '200',
        unit: 'lít',
      },
    ],
    acceptedFinalAnswers: intAccepted(200),
    displayFinalAnswer: '200',
    finalAnswerUnit: 'lít',
    hints: [
      'Bước 1 (rút về đơn vị): tìm số lít dầu trong 1 thùng bằng phép chia.',
      '1 thùng có: 125 : 5 = 25 (lít).',
      '8 thùng có: 25 × 8 = 200 (lít).',
    ],
    rubricGuide: 'Trình bày đúng 2 bước và đáp số 200 lít đạt trọn 2 điểm.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_16',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán liên quan đến rút về đơn vị sau:',
    problemText:
      'Cô Lan mua 4 quyển vở cùng loại hết 36 000 đồng. Hỏi nếu cô Lan mua 7 quyển vở cùng loại đó thì phải trả bao nhiêu tiền?',
    steps: [
      {
        stepTitle: 'Bước 1',
        statementOptions: [
          'Giá tiền của mỗi quyển vở là:',
          'Tổng số tiền mua 7 quyển vở là:',
          'Số quyển vở cô Lan mua thêm là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['36000:4', '36000/4'],
        displayExpression: '36 000 : 4',
        acceptedResults: intAccepted(9000),
        displayResult: '9 000',
        unit: 'đồng',
      },
      {
        stepTitle: 'Bước 2',
        statementOptions: [
          'Số tiền cô Lan còn thừa là:',
          'Số tiền cô Lan phải trả để mua 7 quyển vở là:',
          'Giá tiền 1 quyển vở sau khi giảm là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['9000×7', '9000*7', '9000x7', '7×9000'],
        displayExpression: '9 000 × 7',
        acceptedResults: intAccepted(63000),
        displayResult: '63 000',
        unit: 'đồng',
      },
    ],
    acceptedFinalAnswers: intAccepted(63000),
    displayFinalAnswer: '63 000',
    finalAnswerUnit: 'đồng',
    hints: [
      'Tìm giá tiền 1 quyển vở trước bằng cách lấy 36 000 chia cho 4.',
      'Giá 1 quyển vở: 36 000 : 4 = 9 000 (đồng).',
      'Mua 7 quyển vở hết: 9 000 × 7 = 63 000 (đồng).',
    ],
    rubricGuide: 'Đúng đầy đủ 2 bước và đáp số 63 000 đồng đạt trọn 2 điểm.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_17',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'van_dung',
    prompt: '6 xe tải chở đều 24 tấn hàng. Hỏi cần bao nhiêu xe tải như thế để chở hết 40 tấn hàng?',
    options: ['8 xe', '9 xe', '10 xe', '12 xe'],
    correct: 'c',
    explanation: 'Mỗi xe chở được: 24 : 6 = 4 (tấn). Để chở 40 tấn hàng cần: 40 : 4 = 10 (xe).',
    hints: [
      'Tìm khối lượng hàng mỗi xe tải chở được (rút về 1 xe).',
      '1 xe chở: 24 : 6 = 4 (tấn).',
      'Số xe cần để chở 40 tấn: 40 : 4 = 10 (xe) → chọn C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt trọn 1 điểm.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_18',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán tổng hợp về phép nhân và phép cộng sau:',
    problemText:
      'Một đội vận tải có 2 tổ. Tổ Một có 4 xe, mỗi xe chở 15 tấn hàng. Tổ Hai có 5 xe, mỗi xe chở 12 tấn hàng. Hỏi cả hai tổ chở được tất cả bao nhiêu tấn hàng?',
    steps: [
      {
        stepTitle: 'Bước 1',
        statementOptions: [
          'Số tấn hàng tổ Một chở được là:',
          'Số tấn hàng tổ Hai chở được là:',
          'Tổng số xe của cả hai tổ là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['15×4', '15*4', '15x4', '4×15'],
        displayExpression: '15 × 4',
        acceptedResults: intAccepted(60),
        displayResult: '60',
        unit: 'tấn',
      },
      {
        stepTitle: 'Bước 2',
        statementOptions: [
          'Số tấn hàng tổ Một chở nhiều hơn tổ Hai là:',
          'Số tấn hàng tổ Hai chở được là:',
          'Trung bình mỗi xe chở được là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['12×5', '12*5', '12x5', '5×12'],
        displayExpression: '12 × 5',
        acceptedResults: intAccepted(60),
        displayResult: '60',
        unit: 'tấn',
      },
      {
        stepTitle: 'Bước 3',
        statementOptions: [
          'Số tấn hàng cả hai tổ chở được tất cả là:',
          'Hiệu số hàng của hai tổ là:',
          'Số xe của cả hai tổ là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['60+60'],
        displayExpression: '60 + 60',
        acceptedResults: intAccepted(120),
        displayResult: '120',
        unit: 'tấn',
      },
    ],
    acceptedFinalAnswers: intAccepted(120),
    displayFinalAnswer: '120',
    finalAnswerUnit: 'tấn',
    hints: [
      'Tính số tấn hàng mỗi tổ chở được rồi cộng hai kết quả lại.',
      'Tổ Một: 15 × 4 = 60 (tấn); Tổ Hai: 12 × 5 = 60 (tấn).',
      'Cả hai tổ chở: 60 + 60 = 120 (tấn).',
    ],
    rubricGuide: 'Đúng 3 bước và đáp số 120 tấn đạt trọn 2 điểm.',
  }),

  // ── CHỦ ĐỀ 9: THỐNG KÊ VÀ XÁC SUẤT (BÀI 49 – BÀI 52) ──
  sgkFill({
    id: 'toan_sgkvbt_hk2_19',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'co_ban',
    prompt:
      'Số sách quyên góp của bốn tổ lớp 4A lần lượt là: 18 quyển; 24 quyển; 21 quyển; 29 quyển. Dựa vào dãy số liệu trên, điền số thích hợp:',
    steps: [
      {
        label: 'a) Tổ quyên góp nhiều nhất được (quyển):',
        accepted: intAccepted(29),
        display: '29',
      },
      {
        label: 'b) Tổ quyên góp ít nhất được (quyển):',
        accepted: intAccepted(18),
        display: '18',
      },
      {
        label: 'c) Tổng số sách cả 4 tổ quyên góp (quyển):',
        accepted: intAccepted(92),
        display: '92',
      },
      {
        label: 'd) Trung bình mỗi tổ quyên góp (quyển):',
        accepted: intAccepted(23),
        display: '23',
      },
    ],
    hints: [
      'Tìm số lớn nhất (29) và số nhỏ nhất (18) trong dãy 18; 24; 21; 29.',
      'Tổng số sách: 18 + 24 + 21 + 29 = 92 (quyển).',
      'Trung bình mỗi tổ: 92 : 4 = 23 (quyển).',
    ],
    rubricGuide: 'Mỗi ô điền đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_20',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'co_ban',
    prompt:
      'Quan sát biểu đồ cột về số cây đã trồng của bốn lớp khối 4 và điền số thích hợp vào chỗ chấm (SGK Toán 4):',
    image: 'sgk_bieu_do_cot_trong_cay.svg',
    imageCaption: 'Biểu đồ số cây đã trồng của bốn lớp 4A, 4B, 4C, 4D',
    steps: [
      {
        label: 'a) Số cây lớp 4C trồng được (cây):',
        accepted: intAccepted(45),
        display: '45',
      },
      {
        label: 'b) Lớp 4C trồng nhiều hơn lớp 4B (cây):',
        accepted: intAccepted(17),
        display: '17',
      },
      {
        label: 'c) Tổng số cây cả 4 lớp trồng được (cây):',
        accepted: intAccepted(148),
        display: '148',
      },
      {
        label: 'd) Trung bình mỗi lớp trồng được (cây):',
        accepted: intAccepted(37),
        display: '37',
      },
    ],
    hints: [
      'Đọc số liệu ở đỉnh mỗi cột: 4A = 35 cây, 4B = 28 cây, 4C = 45 cây, 4D = 40 cây.',
      '4C hơn 4B: 45 − 28 = 17 (cây); Tổng số cây: 35 + 28 + 45 + 40 = 148 (cây).',
      'Trung bình mỗi lớp: 148 : 4 = 37 (cây).',
    ],
    rubricGuide: 'Mỗi ô điền đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk2_21',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    prompt:
      'Dựa vào biểu đồ cột số cây đã trồng của khối lớp 4, chọn Đúng (Đ) hoặc Sai (S) cho từng nhận xét sau:',
    image: 'sgk_bieu_do_cot_trong_cay.svg',
    imageCaption: 'Phân tích số liệu từ biểu đồ cột số cây đã trồng',
    items: [
      {
        text: 'Lớp 4C trồng được nhiều cây nhất trong bốn lớp.',
        isTrue: true,
        explanation: 'Cột lớp 4C cao nhất với 45 cây.',
      },
      {
        text: 'Lớp 4B trồng được 35 cây.',
        isTrue: false,
        explanation: 'Lớp 4B trồng được 28 cây (35 cây là của lớp 4A).',
      },
      {
        text: 'Lớp 4D trồng nhiều hơn lớp 4A đúng 5 cây.',
        isTrue: true,
        explanation: '40 − 35 = 5 (cây).',
      },
      {
        text: 'Trung bình mỗi lớp trồng được 37 cây.',
        isTrue: true,
        explanation: '(35 + 28 + 45 + 40) : 4 = 148 : 4 = 37 (cây).',
      },
    ],
    hints: [
      'Đối chiếu số ghi trên đỉnh từng cột: 4A (35), 4B (28), 4C (45), 4D (40).',
      'Kiểm tra hiệu 40 − 35 = 5 và trung bình cộng 148 : 4 = 37.',
      'Kết quả đúng: a) Đúng, b) Sai, c) Đúng, d) Đúng.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_22',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b51',
    difficulty: 'co_ban',
    prompt:
      'An tung một đồng xu 15 lần liên tiếp, trong đó có 9 lần xuất hiện mặt sấp. Hỏi có bao nhiêu lần xuất hiện mặt ngửa?',
    options: ['5 lần', '6 lần', '7 lần', '9 lần'],
    correct: 'b',
    explanation: 'Mỗi lần tung đồng xu chỉ có thể ra mặt sấp hoặc mặt ngửa. Số lần ra mặt ngửa là: 15 − 9 = 6 (lần).',
    hints: [
      'Tổng số lần xuất hiện mặt sấp và mặt ngửa bằng tổng số lần tung đồng xu.',
      'Lấy tổng số lần tung trừ đi số lần xuất hiện mặt sấp.',
      '15 − 9 = 6 (lần) → chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_23',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'van_dung',
    prompt:
      'Nhóm bạn Bình quay vòng quay 3 màu (Đỏ, Xanh, Vàng) tất cả 20 lần: kim dừng ở màu Đỏ 7 lần, màu Xanh 8 lần, còn lại là màu Vàng. Điền số thích hợp:',
    steps: [
      {
        label: 'a) Số lần kim dừng ở màu Vàng:',
        accepted: intAccepted(5),
        display: '5',
      },
      {
        label: 'b) Tổng số lần dừng ở màu Đỏ và màu Xanh:',
        accepted: intAccepted(15),
        display: '15',
      },
      {
        label: 'c) Màu Xanh xuất hiện nhiều hơn màu Vàng (lần):',
        accepted: intAccepted(3),
        display: '3',
      },
      {
        label: 'd) Màu Đỏ xuất hiện nhiều hơn màu Vàng (lần):',
        accepted: intAccepted(2),
        display: '2',
      },
    ],
    hints: [
      'Tìm tổng số lần quay trúng Đỏ và Xanh: 7 + 8 = 15 (lần).',
      'Số lần quay trúng màu Vàng: 20 − 15 = 5 (lần).',
      'Hiệu số lần: Xanh − Vàng = 8 − 5 = 3; Đỏ − Vàng = 7 − 5 = 2.',
    ],
    rubricGuide: 'Mỗi ô điền đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  // ── CHỦ ĐỀ 10: PHÂN SỐ (BÀI 53 – BÀI 59 · VBT BÀI 96, 97, 101, 104, 107, 108, 175) ──
  sgkFill({
    id: 'toan_sgkvbt_hk2_24',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'co_ban',
    prompt:
      'Quan sát 3 hình vẽ dưới đây và viết phân số chỉ phần đã tô đậm của mỗi hình (viết dạng a/b, ví dụ: 1/2) (VBT Bài 96):',
    image: 'vbt_b96_to_dam_phan_so.svg',
    imageCaption: 'Ba hình chia thành các phần bằng nhau và tô đậm (VBT Toán 4, Bài 96)',
    steps: [
      {
        label: 'a) Phân số chỉ phần tô đậm Hình 1:',
        placeholder: 'Nhập phân số (vd: 1/2)...',
        accepted: ['3/5'],
        display: '3/5',
      },
      {
        label: 'b) Phân số chỉ phần tô đậm Hình 2:',
        placeholder: 'Nhập phân số (vd: 1/2)...',
        accepted: ['6/8', '3/4'],
        display: '6/8',
      },
      {
        label: 'c) Phân số chỉ phần tô đậm Hình 3:',
        placeholder: 'Nhập phân số (vd: 1/2)...',
        accepted: ['5/9'],
        display: '5/9',
      },
    ],
    points: 1.5,
    hints: [
      'Mẫu số là tổng số phần bằng nhau của mỗi hình; tử số là số phần đã tô đậm.',
      'Hình 1 có 5 phần tô 3 phần; Hình 2 có 8 phần tô 6 phần; Hình 3 có 9 phần tô 5 phần.',
      'Các phân số lần lượt là: 3/5; 6/8 (hoặc 3/4); 5/9.',
    ],
    rubricGuide: 'Mỗi phân số viết đúng đạt 0,5 điểm (tổng 1,5 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_25',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'co_ban',
    prompt:
      'Quan sát bốn hình tròn dưới đây. Phân số chỉ phần đã tô đậm của hình nào bằng 3/5? (VBT Bài 175 — Tự kiểm tra)',
    image: 'vbt_b175_bon_hinh_tron.svg',
    imageCaption: 'Bốn hình tròn A, B, C, D chia thành các phần bằng nhau',
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    correct: 'a',
    explanation:
      'Hình A được chia thành 5 phần bằng nhau và tô đậm 3 phần nên phân số chỉ phần tô đậm là 3/5.',
    hints: [
      'Đếm tổng số phần bằng nhau và số phần tô đậm của từng hình tròn A, B, C, D.',
      'Hình A: 3/5; Hình B: 2/5; Hình C: 3/4; Hình D: 3/6.',
      'Hình có phần tô đậm bằng 3/5 là Hình A → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk2_26',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi phân số ở Cột A với cách đọc đúng ở Cột B (VBT Bài 96):',
    leftTitle: 'Phân số',
    rightTitle: 'Cách đọc',
    pairs: [
      ['7/9', 'Bảy phần chín'],
      ['6/11', 'Sáu phần mười một'],
      ['5/12', 'Năm phần mười hai'],
      ['4/15', 'Bốn phần mười lăm'],
    ],
    hints: [
      'Khi đọc phân số, ta đọc tử số trước, đọc từ "phần", rồi đọc mẫu số.',
      'Ví dụ: 7/9 đọc là "Bảy phần chín".',
      'Nối đúng: 7/9 (Bảy phần chín), 6/11 (Sáu phần mười một), 5/12 (Năm phần mười hai), 4/15 (Bốn phần mười lăm).',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_27',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'co_ban',
    prompt:
      'Viết thương của mỗi phép chia sau dưới dạng phân số (viết dạng a/b, ví dụ: 1/2) (VBT Bài 97):',
    steps: [
      {
        label: 'a) 3 : 8 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(3, 8)),
        display: '3/8',
      },
      {
        label: 'b) 5 : 11 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(5, 11)),
        display: '5/11',
      },
      {
        label: 'c) 7 : 10 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(7, 10)),
        display: '7/10',
      },
      {
        label: 'd) 1 : 15 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(1, 15)),
        display: '1/15',
      },
    ],
    hints: [
      'Thương của phép chia số tự nhiên a cho số tự nhiên b (khác 0) viết thành phân số a/b.',
      'Số bị chia là tử số, số chia là mẫu số.',
      'Kết quả lần lượt là: 3/8; 5/11; 7/10; 1/15.',
    ],
    rubricGuide: 'Mỗi ô viết đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk2_28',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'co_ban',
    prompt: 'Viết mỗi phân số sau thành số tự nhiên (VBT Bài 97):',
    items: [
      { label: 'a) 42/7 =', value: 6, hintDetail: '42 : 7 = 6' },
      { label: 'b) 72/9 =', value: 8, hintDetail: '72 : 9 = 8' },
      { label: 'c) 99/11 =', value: 9, hintDetail: '99 : 11 = 9' },
      { label: 'd) 150/25 =', value: 6, hintDetail: '150 : 25 = 6' },
    ],
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_29',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'van_dung',
    prompt:
      'Chia đều 3 cái bánh giống nhau cho 6 bạn. Hỏi mỗi bạn được bao nhiêu phần của một cái bánh? (VBT Bài 97)',
    options: ['1/2 cái bánh', '2/3 cái bánh', '1/3 cái bánh', '3/4 cái bánh'],
    correct: 'a',
    explanation: 'Chia đều 3 cái bánh cho 6 bạn thì mỗi bạn được: 3 : 6 = 3/6 = 1/2 (cái bánh).',
    hints: [
      'Viết phép chia 3 : 6 dưới dạng phân số.',
      '3 : 6 = 3/6, sau đó rút gọn phân số 3/6 bằng cách chia cả tử và mẫu cho 3.',
      '3/6 = 1/2 (cái bánh) → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_30',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b55',
    difficulty: 'co_ban',
    prompt: 'Phân số nào dưới đây bằng phân số 5/6? (VBT Bài 175)',
    options: ['10/18', '15/24', '20/24', '25/36'],
    correct: 'c',
    explanation: 'Nhân cả tử số và mẫu số của 5/6 với 4 ta được: (5 × 4)/(6 × 4) = 20/24.',
    hints: [
      'Áp dụng tính chất cơ bản của phân số: nhân cả tử số và mẫu số với cùng một số tự nhiên khác 0.',
      'Thử nhân cả tử và mẫu của 5/6 với 2, 3, 4: 10/12; 15/18; 20/24.',
      'Phân số bằng 5/6 là 20/24 → chọn đáp án C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt trọn 1 điểm.',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk2_31',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b55',
    difficulty: 'van_dung',
    prompt:
      'Xét xem mỗi phân số sau có bằng phân số 2/5 hay không (chọn Đ nếu bằng 2/5, chọn S nếu không bằng) (VBT Bài 101):',
    items: [
      {
        text: '6/15 = 2/5',
        isTrue: true,
        explanation: 'Chia cả tử và mẫu của 6/15 cho 3 được 2/5.',
      },
      {
        text: '10/25 = 2/5',
        isTrue: true,
        explanation: 'Chia cả tử và mẫu của 10/25 cho 5 được 2/5.',
      },
      {
        text: '6/12 = 2/5',
        isTrue: false,
        explanation: 'Rút gọn 6/12 = 1/2, không bằng 2/5.',
      },
      {
        text: '16/40 = 2/5',
        isTrue: true,
        explanation: 'Chia cả tử và mẫu của 16/40 cho 8 được 2/5.',
      },
    ],
    hints: [
      'Rút gọn từng phân số về dạng tối giản để so sánh với 2/5.',
      '6/15 = 2/5; 10/25 = 2/5; 6/12 = 1/2; 16/40 = 2/5.',
      'Kết quả đúng: a) Đúng, b) Đúng, c) Sai, d) Đúng.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_32',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'van_dung',
    prompt:
      'Quan sát hình vẽ và viết phân số tối giản chỉ phần tô đậm ở Hình a, Hình b; đồng thời rút gọn hai phân số c), d) (viết dạng a/b, ví dụ: 1/2) (VBT tr. 76 & Bài 101):',
    image: 'vbt_tr76_phan_so_toi_gian.svg',
    imageCaption: 'Biểu diễn phân số tối giản chỉ phần đã tô đậm (VBT Toán 4, Tập 2)',
    steps: [
      {
        label: 'a) Hình a (phân số tối giản):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(1, 2)),
        display: '1/2',
      },
      {
        label: 'b) Hình b (phân số tối giản):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(1, 3)),
        display: '1/3',
      },
      {
        label: 'c) Rút gọn 24/30 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(4, 5)),
        display: '4/5',
      },
      {
        label: 'd) Rút gọn 72/54 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(4, 3)),
        display: '4/3',
      },
    ],
    hints: [
      'Hình a tô 3 trong 6 phần (3/6); Hình b tô 3 trong 9 phần (3/9). Chia tử và mẫu cho ước chung lớn nhất.',
      '3/6 = 1/2; 3/9 = 1/3; 24/30 chia cả tử và mẫu cho 6; 72/54 chia cả tử và mẫu cho 18.',
      'Kết quả tối giản lần lượt là: 1/2; 1/3; 4/5; 4/3.',
    ],
    rubricGuide: 'Mỗi phân số tối giản đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_33',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'co_ban',
    prompt: 'Trong các phân số 3/9; 3/10; 11/33; 6/9, phân số nào là phân số tối giản? (VBT Bài 101)',
    options: ['3/9', '3/10', '11/33', '6/9'],
    correct: 'b',
    explanation:
      'Phân số 3/10 có tử số và mẫu số không cùng chia hết cho số tự nhiên nào lớn hơn 1 nên là phân số tối giản (3/9 = 1/3; 11/33 = 1/3; 6/9 = 2/3).',
    hints: [
      'Phân số tối giản là phân số mà tử số và mẫu số không cùng chia hết cho số tự nhiên nào lớn hơn 1.',
      'Kiểm tra từng phân số: 3/9 chia được cho 3; 11/33 chia được cho 11; 6/9 chia được cho 3.',
      'Chỉ còn 3/10 không rút gọn được nữa → chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_34',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'co_ban',
    prompt:
      'Quy đồng mẫu số mỗi cặp phân số sau (chọn mẫu số chung là mẫu số của phân số thứ hai) rồi viết phân số mới (viết dạng a/b) (VBT Bài 104):',
    steps: [
      {
        label: 'a) Quy đồng 1/5 và 7/10 → 1/5 =',
        placeholder: 'Ví dụ: 2/10',
        accepted: ['2/10'],
        display: '2/10',
      },
      {
        label: 'b) Quy đồng 5/6 và 11/18 → 5/6 =',
        placeholder: 'Ví dụ: 15/18',
        accepted: ['15/18'],
        display: '15/18',
      },
      {
        label: 'c) Quy đồng 9/14 và 17/28 → 9/14 =',
        placeholder: 'Ví dụ: 18/28',
        accepted: ['18/28'],
        display: '18/28',
      },
      {
        label: 'd) Quy đồng 12/25 và 47/100 → 12/25 =',
        placeholder: 'Ví dụ: 48/100',
        accepted: ['48/100'],
        display: '48/100',
      },
    ],
    hints: [
      'Tìm thương của mẫu số chung chia cho mẫu số thứ nhất: 10 : 5 = 2; 18 : 6 = 3; 28 : 14 = 2; 100 : 25 = 4.',
      'Nhân cả tử số và mẫu số của phân số thứ nhất với thương vừa tìm được.',
      'Kết quả lần lượt là: 2/10; 15/18; 18/28; 48/100.',
    ],
    rubricGuide: 'Mỗi phân số quy đồng đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_35',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'co_ban',
    prompt:
      'Quan sát tia số từ 0 đến 1 được chia thành 6 phần bằng nhau. Viết phân số thích hợp tương ứng với các điểm M, N, P (viết dạng a/b, ví dụ: 1/6) (SGK Toán 4):',
    image: 'sgk_tia_so_phan_so.svg',
    imageCaption: 'Tia số chia đoạn từ 0 đến 1 thành 6 phần bằng nhau',
    steps: [
      {
        label: 'a) Phân số tại điểm M:',
        placeholder: 'Nhập phân số...',
        accepted: ['1/6'],
        display: '1/6',
      },
      {
        label: 'b) Phân số tại điểm N:',
        placeholder: 'Nhập phân số...',
        accepted: ['3/6', '1/2'],
        display: '3/6',
      },
      {
        label: 'c) Phân số tại điểm P:',
        placeholder: 'Nhập phân số...',
        accepted: ['5/6'],
        display: '5/6',
      },
    ],
    points: 1.5,
    hints: [
      'Đoạn từ 0 đến 1 chia làm 6 phần bằng nhau nên mỗi vạch ứng với 1/6.',
      'Đếm số phần từ vạch 0 đến từng điểm M (1 phần), N (3 phần), P (5 phần).',
      'Điểm M = 1/6; điểm N = 3/6 (hay 1/2); điểm P = 5/6.',
    ],
    rubricGuide: 'Mỗi điểm viết đúng đạt 0,5 điểm (tổng 1,5 điểm).',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk2_36',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'van_dung',
    prompt: 'Nối mỗi phân số ở Cột A với nhận xét đúng tương ứng ở Cột B (VBT Bài 107 – 108):',
    leftTitle: 'Phân số',
    rightTitle: 'Nhận xét đúng',
    pairs: [
      ['9/4', 'Lớn hơn 1 (tử số lớn hơn mẫu số)'],
      ['17/17', 'Bằng 1 (tử số bằng mẫu số)'],
      ['23/24', 'Bé hơn 1 (tử số bé hơn mẫu số)'],
      ['35/210', 'Rút gọn tối giản bằng 1/6'],
    ],
    hints: [
      'Phân số có tử số lớn hơn mẫu số thì lớn hơn 1; tử bằng mẫu thì bằng 1; tử bé hơn mẫu thì bé hơn 1.',
      'Rút gọn 35/210 bằng cách chia cả tử và mẫu cho 35: 35 : 35 = 1; 210 : 35 = 6.',
      'Nối: 9/4 (> 1), 17/17 (= 1), 23/24 (< 1), 35/210 (= 1/6).',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  // ── BỔ SUNG ĐẦY ĐỦ CÁC BÀI MỎNG HK2 (b45, b49, b52, b55, b57, b59) ──
  sgkFill({
    id: 'toan_sgkvbt_hk2_75',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'co_ban',
    prompt:
      'Làm tròn số bị chia và số chia đến hàng chục rồi ước lượng thương của mỗi phép chia sau (SGK & VBT Toán 4):',
    steps: [
      {
        label: 'a) 156 : 38 → thương ước lượng là:',
        placeholder: 'Nhập thương...',
        accepted: intAccepted(4),
        display: '4',
      },
      {
        label: 'b) 284 : 71 → thương ước lượng là:',
        placeholder: 'Nhập thương...',
        accepted: intAccepted(4),
        display: '4',
      },
      {
        label: 'c) 418 : 59 → thương ước lượng là:',
        placeholder: 'Nhập thương...',
        accepted: intAccepted(7),
        display: '7',
      },
      {
        label: 'd) 632 : 79 → thương ước lượng là:',
        placeholder: 'Nhập thương...',
        accepted: intAccepted(8),
        display: '8',
      },
    ],
    hints: [
      'Làm tròn từng số đến hàng chục gần nhất rồi chia nhẩm.',
      '160 : 40 = 4; 280 : 70 = 4; 420 : 60 = 7; 640 : 80 = 8.',
      'Thương ước lượng lần lượt là: 4; 4; 7; 8.',
    ],
    rubricGuide: 'Mỗi thương ước lượng đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_76',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'van_dung',
    prompt:
      'Bạn Nam mua 4 quyển vở, mỗi quyển giá 9 800 đồng và 1 hộp bút giá 29 500 đồng. Ước lượng tổng số tiền Nam cần trả khoảng bao nhiêu nghìn đồng? (SGK Toán 4)',
    options: ['Khoảng 50 000 đồng', 'Khoảng 60 000 đồng', 'Khoảng 70 000 đồng', 'Khoảng 80 000 đồng'],
    correct: 'c',
    explanation:
      'Làm tròn 9 800 đồng ≈ 10 000 đồng và 29 500 đồng ≈ 30 000 đồng. Tổng tiền ước lượng khoảng: 10 000 × 4 + 30 000 = 70 000 (đồng).',
    hints: [
      'Làm tròn giá mỗi quyển vở và giá hộp bút đến hàng chục nghìn.',
      '9 800 ≈ 10 000; 29 500 ≈ 30 000.',
      '10 000 × 4 + 30 000 = 70 000 đồng → chọn đáp án C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_77',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'co_ban',
    prompt:
      'Chiều cao của 5 bạn trong Tổ 1 lần lượt là: 132 cm, 138 cm, 135 cm, 141 cm, 134 cm. Quan sát dãy số liệu và điền số thích hợp vào chỗ chấm (SGK Toán 4):',
    steps: [
      {
        label: 'a) Chiều cao của bạn cao nhất trong tổ (cm):',
        placeholder: 'Nhập số cm...',
        accepted: intAccepted(141),
        display: '141',
      },
      {
        label: 'b) Chiều cao của bạn thấp nhất trong tổ (cm):',
        placeholder: 'Nhập số cm...',
        accepted: intAccepted(132),
        display: '132',
      },
      {
        label: 'c) Bạn cao nhất cao hơn bạn thấp nhất bao nhiêu xăng-ti-mét?',
        placeholder: 'Nhập hiệu...',
        accepted: intAccepted(9),
        display: '9',
      },
      {
        label: 'd) Chiều cao trung bình của 5 bạn (cm):',
        placeholder: 'Nhập trung bình...',
        accepted: intAccepted(136),
        display: '136',
      },
    ],
    hints: [
      'Sắp xếp dãy số liệu theo thứ tự tăng dần: 132; 134; 135; 138; 141.',
      'Hiệu chiều cao: 141 − 132 = 9 (cm). Tổng chiều cao: 132 + 138 + 135 + 141 + 134 = 680 (cm).',
      'Trung bình cộng: 680 : 5 = 136 (cm). Kết quả: 141; 132; 9; 136.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk2_78',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'van_dung',
    prompt:
      'Số ki-lô-gam giấy vụn bốn tổ của lớp 4B thu gom được lần lượt là: Tổ 1: 18 kg, Tổ 2: 22 kg, Tổ 3: 20 kg, Tổ 4: 24 kg. Chọn Đúng (Đ) hoặc Sai (S) cho mỗi nhận xét sau (VBT Toán 4):',
    items: [
      {
        text: 'Tổ 4 thu gom được nhiều giấy vụn nhất (24 kg).',
        isTrue: true,
        explanation: 'Trong dãy 18; 22; 20; 24, số lớn nhất là 24 kg của Tổ 4.',
      },
      {
        text: 'Cả lớp 4B thu gom được tất cả 84 kg giấy vụn.',
        isTrue: true,
        explanation: 'Tổng số giấy vụn: 18 + 22 + 20 + 24 = 84 (kg).',
      },
      {
        text: 'Trung bình mỗi tổ thu gom được 22 kg giấy vụn.',
        isTrue: false,
        explanation: 'Trung bình mỗi tổ thu gom được: 84 : 4 = 21 (kg), không phải 22 kg.',
      },
      {
        text: 'Có 2 tổ thu gom được nhiều hơn mức trung bình của lớp.',
        isTrue: true,
        explanation: 'Mức trung bình là 21 kg; có Tổ 2 (22 kg) và Tổ 4 (24 kg) lớn hơn 21 kg.',
      },
    ],
    hints: [
      'Tính tổng số ki-lô-gam giấy vụn cả lớp: 18 + 22 + 20 + 24 = 84 (kg).',
      'Tính mức trung bình mỗi tổ: 84 : 4 = 21 (kg) rồi so sánh với từng tổ.',
      'Đáp án lần lượt là: a) Đúng, b) Đúng, c) Sai, d) Đúng.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_79',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'van_dung',
    prompt:
      'Quan sát biểu đồ cột về số học sinh khối 4 tham gia các câu lạc bộ và điền số thích hợp vào chỗ chấm (SGK & VBT Toán 4):',
    image: 'sgk_bieu_do_hoc_sinh_gioi.svg',
    imageCaption: 'Biểu đồ số học sinh khối 4 tham gia 4 câu lạc bộ',
    steps: [
      {
        label: 'a) Tổng số học sinh tham gia cả 4 câu lạc bộ:',
        placeholder: 'Nhập tổng...',
        accepted: intAccepted(84),
        display: '84',
      },
      {
        label: 'b) Trung bình mỗi câu lạc bộ có bao nhiêu học sinh?',
        placeholder: 'Nhập trung bình...',
        accepted: intAccepted(21),
        display: '21',
      },
      {
        label: 'c) Câu lạc bộ đông nhất nhiều hơn câu lạc bộ ít nhất bao nhiêu học sinh?',
        placeholder: 'Nhập hiệu...',
        accepted: intAccepted(12),
        display: '12',
      },
      {
        label: 'd) Có mấy câu lạc bộ thu hút trên 20 học sinh tham gia?',
        placeholder: 'Nhập số CLB...',
        accepted: intAccepted(2),
        display: '2',
      },
    ],
    hints: [
      'Đọc số liệu từng cột: Bơi lội 18, Cờ vua 24, Mỹ thuật 15, Bóng đá 27.',
      'Tổng: 18 + 24 + 15 + 27 = 84; Trung bình: 84 : 4 = 21; Hiệu: 27 − 15 = 12.',
      'Các câu lạc bộ có trên 20 học sinh là Cờ vua (24) và Bóng đá (27) → 2 câu lạc bộ.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_80',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'co_ban',
    prompt:
      'Bạn Lan tung một đồng xu 20 lần liên tiếp, ghi lại thấy có 11 lần xuất hiện mặt sấp, còn lại là mặt ngửa. Nhận xét nào sau đây là ĐÚNG? (SGK Toán 4)',
    options: [
      'Số lần xuất hiện mặt ngửa là 8 lần',
      'Số lần xuất hiện mặt sấp nhiều hơn mặt ngửa 2 lần',
      'Số lần xuất hiện mặt ngửa nhiều hơn mặt sấp 2 lần',
      'Số lần xuất hiện mặt sấp và mặt ngửa bằng nhau',
    ],
    correct: 'b',
    explanation:
      'Số lần xuất hiện mặt ngửa là: 20 − 11 = 9 (lần). Mặt sấp xuất hiện nhiều hơn mặt ngửa: 11 − 9 = 2 (lần).',
    hints: [
      'Tìm số lần xuất hiện mặt ngửa bằng cách lấy tổng số lần tung trừ đi số lần xuất hiện mặt sấp.',
      '20 − 11 = 9 (lần mặt ngửa).',
      'So sánh 11 và 9: mặt sấp nhiều hơn mặt ngửa 11 − 9 = 2 lần → chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk2_81',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b52',
    difficulty: 'co_ban',
    prompt:
      'Trong một chiếc hộp kín có 4 quả bóng màu đỏ và 1 quả bóng màu xanh (kích thước giống hệt nhau). Không nhìn vào hộp, lấy ngẫu nhiên 1 quả bóng. Chọn Đúng (Đ) hoặc Sai (S) cho mỗi phát biểu (VBT Toán 4):',
    items: [
      {
        text: 'Có thể lấy được quả bóng màu xanh.',
        isTrue: true,
        explanation: 'Trong hộp có 1 quả bóng màu xanh nên sự kiện lấy được bóng xanh có thể xảy ra.',
      },
      {
        text: 'Chắc chắn lấy được quả bóng màu đỏ.',
        isTrue: false,
        explanation: 'Trong hộp vẫn còn bóng màu xanh nên không chắc chắn lấy được bóng đỏ.',
      },
      {
        text: 'Không thể lấy được quả bóng màu vàng.',
        isTrue: true,
        explanation: 'Trong hộp không có quả bóng màu vàng nào nên không thể lấy được bóng vàng.',
      },
      {
        text: 'Nếu lấy cùng lúc 2 quả bóng thì chắc chắn có ít nhất 1 quả bóng màu đỏ.',
        isTrue: true,
        explanation: 'Vì chỉ có duy nhất 1 quả bóng xanh nên khi lấy 2 quả bóng chắc chắn có ít nhất 1 quả đỏ.',
      },
    ],
    hints: [
      'Kiểm tra số lượng từng màu bóng trong hộp: 4 bóng đỏ, 1 bóng xanh, 0 bóng vàng.',
      'Sự kiện "chắc chắn" xảy ra khi không có khả năng nào khác; "không thể" khi màu đó không có trong hộp.',
      'Kết quả lần lượt: a) Đúng, b) Sai, c) Đúng, d) Đúng.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_82',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b55',
    difficulty: 'co_ban',
    prompt:
      'Vận dụng tính chất cơ bản của phân số, điền số tự nhiên thích hợp thay cho dấu ? trong mỗi đẳng thức sau (SGK tr. 111 & VBT):',
    steps: [
      {
        label: 'a) 3/4 = ?/12 → số cần điền:',
        placeholder: 'Nhập số...',
        accepted: intAccepted(9),
        display: '9',
      },
      {
        label: 'b) 5/7 = 20/? → số cần điền:',
        placeholder: 'Nhập số...',
        accepted: intAccepted(28),
        display: '28',
      },
      {
        label: 'c) 18/24 = ?/4 → số cần điền:',
        placeholder: 'Nhập số...',
        accepted: intAccepted(3),
        display: '3',
      },
      {
        label: 'd) 35/45 = 7/? → số cần điền:',
        placeholder: 'Nhập số...',
        accepted: intAccepted(9),
        display: '9',
      },
    ],
    hints: [
      'Nhân (hoặc chia) cả tử số và mẫu số với cùng một số tự nhiên khác 0 để được phân số bằng phân số đã cho.',
      'a) 12 : 4 = 3 → 3 × 3 = 9; b) 20 : 5 = 4 → 7 × 4 = 28.',
      'c) 24 : 4 = 6 → 18 : 6 = 3; d) 35 : 7 = 5 → 45 : 5 = 9.',
    ],
    rubricGuide: 'Mỗi ô đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_83',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'van_dung',
    prompt:
      'Quy đồng mẫu số các cặp phân số sau với mẫu số chung nhỏ nhất (viết dạng a/b, ví dụ: 1/2) (SGK tr. 116):',
    steps: [
      {
        label: 'a) Quy đồng 5/6 và 1/4 (MSC = 12) → 5/6 =',
        placeholder: 'Ví dụ: 10/12',
        accepted: ['10/12'],
        display: '10/12',
      },
      {
        label: 'b) Quy đồng 5/6 và 1/4 (MSC = 12) → 1/4 =',
        placeholder: 'Ví dụ: 3/12',
        accepted: ['3/12'],
        display: '3/12',
      },
      {
        label: 'c) Quy đồng 3/5 và 4/7 (MSC = 35) → 3/5 =',
        placeholder: 'Ví dụ: 21/35',
        accepted: ['21/35'],
        display: '21/35',
      },
      {
        label: 'd) Quy đồng 3/5 và 4/7 (MSC = 35) → 4/7 =',
        placeholder: 'Ví dụ: 20/35',
        accepted: ['20/35'],
        display: '20/35',
      },
    ],
    hints: [
      'Tìm thừa số phụ bằng cách lấy mẫu số chung chia cho mẫu số của từng phân số.',
      'Với MSC = 12: 5/6 = (5 × 2)/(6 × 2) = 10/12; 1/4 = (1 × 3)/(4 × 3) = 3/12.',
      'Với MSC = 35: 3/5 = 21/35; 4/7 = 20/35.',
    ],
    rubricGuide: 'Mỗi phân số quy đồng đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_84',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'van_dung',
    prompt:
      'Quy đồng mẫu số ba phân số 1/2; 1/3 và 2/5 với mẫu số chung là 30, ta được ba phân số lần lượt là: (SGK tr. 117)',
    options: [
      '15/30; 10/30; 12/30',
      '15/30; 12/30; 10/30',
      '10/30; 15/30; 12/30',
      '15/30; 10/30; 6/30',
    ],
    correct: 'a',
    explanation:
      'Với mẫu số chung là 30: 1/2 = (1 × 15)/(2 × 15) = 15/30; 1/3 = (1 × 10)/(3 × 10) = 10/30; 2/5 = (2 × 6)/(5 × 6) = 12/30.',
    hints: [
      'Tìm thừa số phụ của mỗi phân số khi đổi về mẫu số 30: 30 : 2 = 15; 30 : 3 = 10; 30 : 5 = 6.',
      'Nhân tử số và mẫu số từng phân số với thừa số phụ tương ứng.',
      'Ta được 15/30; 10/30; 12/30 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk2_85',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi nhóm phân số ở Cột A với mẫu số chung nhỏ nhất thích hợp ở Cột B (VBT Bài 104 – 105):',
    leftTitle: 'Nhóm phân số',
    rightTitle: 'Mẫu số chung nhỏ nhất',
    pairs: [
      ['2/3 và 3/4', '12'],
      ['5/6 và 7/9', '18'],
      ['3/5 và 4/15', '15'],
      ['1/2; 1/4 và 5/8', '8'],
    ],
    hints: [
      'Mẫu số chung nhỏ nhất phải là số tự nhiên nhỏ nhất khác 0 chia hết cho tất cả các mẫu số trong nhóm.',
      '15 chia hết cho 5; 8 chia hết cho cả 2 và 4; 18 chia hết cho cả 6 và 9.',
      'Nối đúng: (2/3 và 3/4) → 12; (5/6 và 7/9) → 18; (3/5 và 4/15) → 15; (1/2; 1/4 và 5/8) → 8.',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_86',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'van_dung',
    prompt: 'Sắp xếp các phân số 2/3; 5/6; 3/4; 1/2 theo thứ tự từ bé đến lớn là: (SGK tr. 123)',
    options: [
      '1/2; 2/3; 3/4; 5/6',
      '1/2; 3/4; 2/3; 5/6',
      '2/3; 1/2; 3/4; 5/6',
      '5/6; 3/4; 2/3; 1/2',
    ],
    correct: 'a',
    explanation:
      'Quy đồng về mẫu số chung 12: 1/2 = 6/12; 2/3 = 8/12; 3/4 = 9/12; 5/6 = 10/12. Vì 6/12 < 8/12 < 9/12 < 10/12 nên thứ tự từ bé đến lớn là: 1/2; 2/3; 3/4; 5/6.',
    hints: [
      'Chọn mẫu số chung là 12 để quy đồng cả bốn phân số.',
      '1/2 = 6/12; 2/3 = 8/12; 3/4 = 9/12; 5/6 = 10/12.',
      'So sánh các tử số 6 < 8 < 9 < 10 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),
];
