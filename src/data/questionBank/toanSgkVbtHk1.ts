import { Question } from '../../types/curriculum';
import {
  gtConvenientDistributive,
  gtIntCalcGrid,
  gtVerticalMath,
  intAccepted,
  sgkFill,
  sgkMatch,
  sgkMc,
  sgkTf,
  sgkWordProblem,
} from './toanSgkVbtHelpers';

/**
 * Ngân hàng câu hỏi Toán 4 — Học kì I (SGK & VBT Toán 4)
 * Phân bổ theo các bài học hiện có: Chủ đề 1, 2, 3, 4, 5, 7 (30 câu hỏi).
 */
export const TOAN_SGK_VBT_HK1_QUESTIONS: Question[] = [
  // ── CHỦ ĐỀ 1 · BÀI 2: ÔN TẬP CÁC PHÉP TÍNH TRONG PHẠM VI 100 000 ──
  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk1_01',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'co_ban',
    prompt: 'Tính nhẩm hoặc đặt tính rồi tính kết quả các phép tính sau (SGK Toán 4):',
    items: [
      { label: 'a) 4 682 + 2 305 =', value: 6987, hintDetail: '4 682 + 2 305 = 6 987' },
      { label: 'b) 5 247 + 2 741 =', value: 7988, hintDetail: '5 247 + 2 741 = 7 988' },
      { label: 'c) 9 876 − 4 532 =', value: 5344, hintDetail: '9 876 − 4 532 = 5 344' },
      { label: 'd) 6 840 − 2 518 =', value: 4322, hintDetail: '6 840 − 2 518 = 4 322' },
    ],
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk1_02',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'van_dung',
    prompt: 'Tính giá trị của các biểu thức số sau (chú ý thứ tự thực hiện phép tính):',
    items: [
      { label: 'a) 325 + 48 × 5 =', value: 565, hintDetail: '48 × 5 = 240; 325 + 240 = 565' },
      { label: 'b) (640 − 280) : 4 =', value: 90, hintDetail: '640 − 280 = 360; 360 : 4 = 90' },
      { label: 'c) 1 200 − 185 × 4 =', value: 460, hintDetail: '185 × 4 = 740; 1 200 − 740 = 460' },
      { label: 'd) 246 : 6 + 359 =', value: 400, hintDetail: '246 : 6 = 41; 41 + 359 = 400' },
    ],
  }),

  // ── CHỦ ĐỀ 1 · BÀI 3: SỐ CHẴN, SỐ LẺ & DẤU HIỆU CHIA HẾT CHO 2, 5 (VBT BÀI 86) ──
  sgkMc({
    id: 'toan_sgkvbt_hk1_03',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'co_ban',
    prompt:
      'Cho các số: 3 457; 4 568; 66 811; 2 050; 2 229; 3 576. Trong các số đó, những số nào là số chẵn (chia hết cho 2)? (VBT Toán 4, Bài 86)',
    options: [
      '4 568; 2 050; 3 576',
      '3 457; 66 811; 2 229',
      '4 568; 2 050; 2 229',
      '3 457; 4 568; 3 576',
    ],
    correct: 'a',
    explanation:
      'Số chẵn là các số có chữ số tận cùng là 0; 2; 4; 6 hoặc 8. Vậy các số chẵn là 4 568; 2 050; 3 576.',
    hints: [
      'Xét chữ số hàng đơn vị (chữ số tận cùng) của từng số đã cho.',
      'Các số có chữ số tận cùng là 0; 2; 4; 6; 8 là số chẵn (chia hết cho 2).',
      '4 568 (tận cùng 8), 2 050 (tận cùng 0), 3 576 (tận cùng 6) đều là số chẵn → chọn A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk1_04',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'co_ban',
    prompt: 'Xét tính đúng / sai của mỗi nhận xét sau về số chẵn, số lẻ và dấu hiệu chia hết (VBT Bài 86):',
    items: [
      {
        text: 'Số 4 568 là số chẵn vì có chữ số tận cùng là 8.',
        isTrue: true,
        explanation: 'Chữ số tận cùng là 8 nên 4 568 chia hết cho 2 (số chẵn).',
      },
      {
        text: 'Số 3 457 chia hết cho 2.',
        isTrue: false,
        explanation: '3 457 có chữ số tận cùng là 7 nên là số lẻ, không chia hết cho 2.',
      },
      {
        text: 'Số 2 050 vừa là số chẵn vừa chia hết cho 5.',
        isTrue: true,
        explanation: 'Số có chữ số tận cùng là 0 thì chia hết cho cả 2 và 5.',
      },
      {
        text: 'Số 66 811 là số chẵn.',
        isTrue: false,
        explanation: '66 811 có chữ số tận cùng là 1 nên là số lẻ.',
      },
    ],
    hints: [
      'Nhớ dấu hiệu số chẵn (tận cùng 0, 2, 4, 6, 8) và số chia hết cho 5 (tận cùng 0 hoặc 5).',
      'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0.',
      'Thứ tự đúng: a) Đúng, b) Sai, c) Đúng, d) Sai.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk1_05',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'van_dung',
    prompt:
      'Trong các số: 345; 400; 296; 341; 2 000; 3 995; 9 010; 1 324, những số nào chia hết cho cả 2 và 5? (VBT Bài 86)',
    options: [
      '345; 400; 2 000; 3 995',
      '400; 2 000; 9 010',
      '400; 296; 2 000; 1 324',
      '345; 3 995; 9 010',
    ],
    correct: 'b',
    explanation:
      'Các số chia hết cho cả 2 và 5 có chữ số tận cùng là 0. Trong dãy trên gồm: 400; 2 000; 9 010.',
    hints: [
      'Một số vừa chia hết cho 2 vừa chia hết cho 5 thì chữ số tận cùng phải là chữ số nào?',
      'Chỉ những số có chữ số tận cùng bằng 0 mới chia hết cho cả 2 và 5.',
      'Chọn các số tận cùng bằng 0: 400; 2 000; 9 010 → đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk1_06',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'van_dung',
    prompt: 'Nối mỗi số ở Cột A với tính chất chia hết đúng ở Cột B (VBT Bài 86):',
    leftTitle: 'Số tự nhiên',
    rightTitle: 'Tính chất chia hết',
    pairs: [
      ['2 000', 'Chia hết cho cả 2 và 5'],
      ['1 324', 'Chia hết cho 2, không chia hết cho 5'],
      ['3 995', 'Chia hết cho 5, không chia hết cho 2'],
      ['341', 'Không chia hết cho 2 và không chia hết cho 5'],
    ],
    hints: [
      'Quan sát chữ số hàng đơn vị của 4 số: 0, 4, 5 và 1.',
      'Tận cùng 0 chia hết cả 2 và 5; tận cùng 4 chỉ chia hết cho 2; tận cùng 5 chỉ chia hết cho 5.',
      '2 000 (cả 2 và 5); 1 324 (chỉ 2); 3 995 (chỉ 5); 341 (không chia hết cho 2 và 5).',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk1_07',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b3',
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào mỗi chỗ chấm sau:',
    steps: [
      {
        label: 'a) Số chẵn nhỏ nhất có 3 chữ số:',
        accepted: intAccepted(100),
        display: '100',
      },
      {
        label: 'b) Số lẻ lớn nhất có 3 chữ số:',
        accepted: intAccepted(999),
        display: '999',
      },
      {
        label: 'c) Số chia hết cho cả 2 và 5 giữa 75 và 85:',
        accepted: intAccepted(80),
        display: '80',
      },
      {
        label: 'd) Số lượng các số tròn chục từ 10 đến 100:',
        accepted: intAccepted(10),
        display: '10',
      },
    ],
    hints: [
      'Số có 3 chữ số chạy từ 100 đến 999; số tròn chục từ 10 đến 100 là 10; 20; 30; …; 100.',
      'Kiểm tra lại: 100 là số chẵn, 999 là số lẻ; giữa 75 và 85 có duy nhất số 80 tận cùng bằng 0.',
      'Đáp án lần lượt là: 100; 999; 80; 10.',
    ],
    rubricGuide: 'Điền đúng mỗi ô đạt 0,5 điểm (tổng 2 điểm).',
  }),

  // ── CHỦ ĐỀ 1 · BÀI 4: BIỂU THỨC CHỨA CHỮ (SGK TOÁN 4 CHƯƠNG 1) ──
  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk1_08',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt: 'Tính giá trị của mỗi biểu thức chứa một chữ sau (SGK Toán 4):',
    items: [
      { label: 'a) 6 − b với b = 4:', value: 2, hintDetail: '6 − 4 = 2' },
      { label: 'b) 115 − c với c = 7:', value: 108, hintDetail: '115 − 7 = 108' },
      { label: 'c) a + 80 với a = 15:', value: 95, hintDetail: '15 + 80 = 95' },
      { label: 'd) 250 + m với m = 10:', value: 260, hintDetail: '250 + 10 = 260' },
    ],
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk1_09',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt: 'Tính giá trị của mỗi biểu thức chứa hai chữ sau (SGK Toán 4):',
    items: [
      { label: 'a) c + d với c = 10, d = 25:', value: 35, hintDetail: '10 + 25 = 35' },
      { label: 'b) a − b với a = 32, b = 20:', value: 12, hintDetail: '32 − 20 = 12' },
      { label: 'c) a × b với a = 12, b = 3:', value: 36, hintDetail: '12 × 3 = 36' },
      { label: 'd) a : b với a = 45, b = 9:', value: 5, hintDetail: '45 : 9 = 5' },
    ],
  }),

  gtIntCalcGrid({
    id: 'toan_sgkvbt_hk1_10',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'van_dung',
    prompt: 'Tính giá trị của các biểu thức chứa ba chữ sau (SGK Toán 4):',
    items: [
      { label: 'a) a + b + c (a = 5, b = 7, c = 10):', value: 22, hintDetail: '5 + 7 + 10 = 22' },
      { label: 'b) a + b × c (a = 5, b = 7, c = 10):', value: 75, hintDetail: '5 + 7 × 10 = 5 + 70 = 75' },
      { label: 'c) a × b + c (a = 9, b = 5, c = 2):', value: 47, hintDetail: '9 × 5 + 2 = 45 + 2 = 47' },
      { label: 'd) (a + b) × c (a = 6, b = 4, c = 8):', value: 80, hintDetail: '(6 + 4) × 8 = 10 × 8 = 80' },
    ],
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk1_11',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'van_dung',
    prompt:
      'Áp dụng công thức chu vi hình vuông P = a × 4 và diện tích hình chữ nhật S = a × b để điền số thích hợp (chỉ nhập số):',
    steps: [
      {
        label: 'a) Chu vi hình vuông cạnh a = 5 cm (cm):',
        accepted: intAccepted(20),
        display: '20',
      },
      {
        label: 'b) Chu vi hình vuông cạnh a = 7 dm (dm):',
        accepted: intAccepted(28),
        display: '28',
      },
      {
        label: 'c) Diện tích HCN có a = 8 cm, b = 5 cm (cm²):',
        accepted: intAccepted(40),
        display: '40',
      },
      {
        label: 'd) Diện tích HCN có a = 12 m, b = 6 m (m²):',
        accepted: intAccepted(72),
        display: '72',
      },
    ],
    hints: [
      'Thay lần lượt độ dài cạnh vào công thức P = a × 4 và S = a × b.',
      'Tính cẩn thận: 5 × 4 = 20; 7 × 4 = 28; 8 × 5 = 40; 12 × 6 = 72.',
      'Đáp án đúng lần lượt là: 20; 28; 40; 72.',
    ],
    rubricGuide: 'Mỗi ô đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk1_12',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'van_dung',
    prompt: 'Với a = 15, b = 6 và c = 3 thì giá trị của biểu thức a + b × c là:',
    options: ['63', '33', '24', '48'],
    correct: 'b',
    explanation: 'Thay a = 15, b = 6, c = 3: a + b × c = 15 + 6 × 3 = 15 + 18 = 33.',
    hints: [
      'Thay các chữ bằng số tương ứng vào biểu thức a + b × c.',
      'Nhớ thực hiện phép nhân trước, phép cộng sau: 6 × 3 = 18.',
      '15 + 18 = 33 → chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  // ── CHỦ ĐỀ 1 · BÀI 5: GIẢI BÀI TOÁN CÓ BA BƯỚC TÍNH ──
  sgkWordProblem({
    id: 'toan_sgkvbt_hk1_13',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán có ba bước tính sau (SGK Toán 4):',
    problemText:
      'Cô Mai mua 3 kg cam với giá 25 000 đồng mỗi ki-lô-gam và mua 2 kg táo với giá 32 000 đồng mỗi ki-lô-gam. Hỏi cô Mai phải trả tất cả bao nhiêu tiền?',
    steps: [
      {
        stepTitle: 'Bước 1',
        statementOptions: [
          'Số tiền cô Mai mua 3 kg cam là:',
          'Số tiền cô Mai mua 2 kg táo là:',
          'Tổng số ki-lô-gam hoa quả cô Mai mua là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['25000×3', '25000*3', '25000x3', '3×25000'],
        displayExpression: '25 000 × 3',
        acceptedResults: intAccepted(75000),
        displayResult: '75 000',
        unit: 'đồng',
      },
      {
        stepTitle: 'Bước 2',
        statementOptions: [
          'Số tiền mua cam nhiều hơn tiền mua táo là:',
          'Số tiền cô Mai mua 2 kg táo là:',
          'Giá tiền trung bình 1 kg hoa quả là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['32000×2', '32000*2', '32000x2', '2×32000'],
        displayExpression: '32 000 × 2',
        acceptedResults: intAccepted(64000),
        displayResult: '64 000',
        unit: 'đồng',
      },
      {
        stepTitle: 'Bước 3',
        statementOptions: [
          'Số tiền cô Mai phải trả tất cả là:',
          'Số tiền cô Mai còn thừa là:',
          'Hiệu số tiền mua cam và mua táo là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['75000+64000', '64000+75000'],
        displayExpression: '75 000 + 64 000',
        acceptedResults: intAccepted(139000),
        displayResult: '139 000',
        unit: 'đồng',
      },
    ],
    acceptedFinalAnswers: intAccepted(139000),
    displayFinalAnswer: '139 000',
    finalAnswerUnit: 'đồng',
    hints: [
      'Bài toán gồm 3 bước: tính tiền mua cam, tính tiền mua táo, rồi cộng hai khoản tiền lại.',
      'Tiền cam: 25 000 × 3 = 75 000 (đồng); Tiền táo: 32 000 × 2 = 64 000 (đồng).',
      'Tổng số tiền: 75 000 + 64 000 = 139 000 (đồng).',
    ],
    rubricGuide: 'Mỗi bước tính đúng lời giải và phép tính đạt 0,5 điểm; đáp số 139 000 đồng đạt 0,5 điểm.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk1_14',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán có ba bước tính sau:',
    problemText:
      'Một cửa hàng buổi sáng bán được 120 kg gạo, buổi chiều bán được gấp đôi buổi sáng. Toàn bộ số gạo bán trong cả ngày được chia đều vào 6 bao. Hỏi mỗi bao có bao nhiêu ki-lô-gam gạo?',
    steps: [
      {
        stepTitle: 'Bước 1',
        statementOptions: [
          'Số ki-lô-gam gạo cửa hàng bán được buổi chiều là:',
          'Số ki-lô-gam gạo có trong mỗi bao là:',
          'Số ki-lô-gam gạo buổi sáng bán được nhiều hơn là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['120×2', '120*2', '120x2', '2×120'],
        displayExpression: '120 × 2',
        acceptedResults: intAccepted(240),
        displayResult: '240',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 2',
        statementOptions: [
          'Hiệu số gạo bán được buổi chiều và buổi sáng là:',
          'Số ki-lô-gam gạo cửa hàng bán được trong cả ngày là:',
          'Số bao gạo bán buổi chiều là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['120+240', '240+120'],
        displayExpression: '120 + 240',
        acceptedResults: intAccepted(360),
        displayResult: '360',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 3',
        statementOptions: [
          'Số ki-lô-gam gạo có trong mỗi bao là:',
          'Số bao gạo cần dùng là:',
          'Số ki-lô-gam gạo còn lại trong kho là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['360:6', '360/6'],
        displayExpression: '360 : 6',
        acceptedResults: intAccepted(60),
        displayResult: '60',
        unit: 'kg',
      },
    ],
    acceptedFinalAnswers: intAccepted(60),
    displayFinalAnswer: '60',
    finalAnswerUnit: 'kg',
    hints: [
      'Tìm số gạo bán buổi chiều (gấp đôi buổi sáng), sau đó tìm tổng số gạo cả ngày.',
      'Buổi chiều: 120 × 2 = 240 (kg); Cả ngày: 120 + 240 = 360 (kg).',
      'Mỗi bao chứa: 360 : 6 = 60 (kg).',
    ],
    rubricGuide: 'Đúng đầy đủ 3 bước và đáp số 60 kg đạt trọn 2 điểm.',
  }),

  // ── CHỦ ĐỀ 2 · BÀI 8: GÓC NHỌN, GÓC TÙ, GÓC BẸT & VUÔNG GÓC – SONG SONG ──
  sgkMatch({
    id: 'toan_sgkvbt_hk1_15',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'co_ban',
    prompt:
      'Quan sát tứ giác ABCD trong hình vẽ và nối mỗi góc ở Cột A với loại góc tương ứng ở Cột B (VBT Bài 167):',
    image: 'sgk_goc_bon_dinh.svg',
    imageCaption: 'Tứ giác ABCD với bốn góc tại các đỉnh A, B, C, D',
    leftTitle: 'Góc tại đỉnh',
    rightTitle: 'Phân loại góc',
    pairs: [
      ['Góc đỉnh A (50°)', 'Góc nhọn có số đo 50°'],
      ['Góc đỉnh B (35°)', 'Góc nhọn bé nhất trong bốn góc'],
      ['Góc đỉnh C (90°)', 'Góc vuông (bằng 90°)'],
      ['Góc đỉnh D (125°)', 'Góc tù (lớn hơn góc vuông)'],
    ],
    hints: [
      'Góc nhọn bé hơn 90°; góc vuông bằng 90°; góc tù lớn hơn 90° và bé hơn 180°.',
      'Quan sát kí hiệu vuông tại đỉnh C và độ mở rộng nhất tại đỉnh D.',
      'A (50°, góc nhọn); B (35°, góc nhọn bé nhất); C (90°, góc vuông); D (125°, góc tù).',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk1_16',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'co_ban',
    prompt: 'Dựa vào hình tứ giác ABCD, hãy xác định Đúng (Đ) hoặc Sai (S) cho từng nhận xét sau:',
    image: 'sgk_goc_bon_dinh.svg',
    imageCaption: 'So sánh số đo các góc trong tứ giác ABCD',
    items: [
      {
        text: 'Góc đỉnh C là góc vuông (bằng 90°).',
        isTrue: true,
        explanation: 'Tại đỉnh C có kí hiệu góc vuông (90°).',
      },
      {
        text: 'Góc đỉnh D là góc nhọn.',
        isTrue: false,
        explanation: 'Góc đỉnh D đo được 125° > 90° nên là góc tù.',
      },
      {
        text: 'Cả góc đỉnh A và góc đỉnh B đều là góc nhọn.',
        isTrue: true,
        explanation: 'Góc A (50°) và góc B (35°) đều nhỏ hơn 90° nên đều là góc nhọn.',
      },
      {
        text: 'Góc đỉnh D lớn hơn góc đỉnh C.',
        isTrue: true,
        explanation: 'Góc tù (125°) lớn hơn góc vuông (90°).',
      },
    ],
    hints: [
      'So sánh số đo từng góc với góc vuông 90°.',
      'Góc nhọn < 90° = góc vuông < góc tù < 180°.',
      'Kết quả đúng: a) Đúng, b) Sai, c) Đúng, d) Đúng.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk1_17',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'van_dung',
    prompt:
      'Quan sát hình chữ nhật ABCD và hình thang vuông MNPQ trong hình vẽ rồi xác định Đúng (Đ) / Sai (S) cho mỗi phát biểu (SGK Toán 4):',
    image: 'sgk_vuong_goc_song_song.svg',
    imageCaption: 'Hai đường thẳng vuông góc và hai đường thẳng song song trong tứ giác',
    items: [
      {
        text: 'Trong hình chữ nhật ABCD, cạnh AB song song với cạnh DC.',
        isTrue: true,
        explanation: 'Hai cạnh đối diện AB và DC của hình chữ nhật song song với nhau.',
      },
      {
        text: 'Trong hình chữ nhật ABCD, cạnh AB vuông góc với cạnh BC.',
        isTrue: true,
        explanation: 'Góc đỉnh B là góc vuông nên AB vuông góc với BC.',
      },
      {
        text: 'Trong hình thang vuông MNPQ, cạnh MN vuông góc với cạnh MQ.',
        isTrue: true,
        explanation: 'Tại đỉnh M có góc vuông nên MN vuông góc với MQ.',
      },
      {
        text: 'Trong hình thang vuông MNPQ, cạnh NP song song với cạnh MQ.',
        isTrue: false,
        explanation: 'Cạnh NP nghiêng vào trong (cắt kéo dài của MQ) nên không song song với MQ.',
      },
    ],
    hints: [
      'Hai đường thẳng song song không bao giờ cắt nhau; hai đường thẳng vuông góc tạo thành góc vuông 90°.',
      'Kiểm tra kí hiệu góc vuông và mũi tên song song ở cả hai hình ABCD và MNPQ.',
      'Kết quả: a) Đúng, b) Đúng, c) Đúng, d) Sai.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  // ── CHỦ ĐỀ 3 · BÀI 11, 12, 14, 16: SỐ CÓ NHIỀU CHỮ SỐ ──
  sgkMc({
    id: 'toan_sgkvbt_hk1_18',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'co_ban',
    prompt: 'Giá trị của chữ số 8 trong số 985 672 là bao nhiêu? (VBT Bài 175 — Tự kiểm tra)',
    options: ['800', '8 000', '80 000', '800 000'],
    correct: 'c',
    explanation: 'Trong số 985 672, chữ số 8 thuộc hàng chục nghìn nên có giá trị là 80 000.',
    hints: [
      'Xác định hàng của chữ số 8 kể từ phải sang trái: đơn vị (2), chục (7), trăm (6), nghìn (5), chục nghìn (8).',
      'Chữ số 8 ở hàng chục nghìn có giá trị bằng 8 × 10 000.',
      'Giá trị của chữ số 8 là 80 000 → chọn đáp án C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk1_19',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm về hàng và lớp của số có nhiều chữ số:',
    steps: [
      {
        label: 'a) Giá trị của chữ số 7 trong 372 415:',
        accepted: intAccepted(70000),
        display: '70 000',
      },
      {
        label: 'b) Giá trị của chữ số 5 trong 518 209:',
        accepted: intAccepted(500000),
        display: '500 000',
      },
      {
        label: 'c) Chữ số hàng chục nghìn của 649 120:',
        accepted: intAccepted(4),
        display: '4',
      },
      {
        label: 'd) Các chữ số thuộc lớp nghìn của 832 504:',
        accepted: intAccepted(832),
        display: '832',
      },
    ],
    hints: [
      'Mỗi lớp gồm 3 hàng: lớp đơn vị (trăm, chục, đơn vị) và lớp nghìn (trăm nghìn, chục nghìn, nghìn).',
      'Trong 372 415 chữ số 7 ở hàng chục nghìn; trong 518 209 chữ số 5 ở hàng trăm nghìn.',
      'Kết quả lần lượt là: 70 000; 500 000; 4; 832.',
    ],
    rubricGuide: 'Mỗi ô điền đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk1_20',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b12',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi số thuộc lớp triệu ở Cột A với cách đọc đúng ở Cột B (SGK Toán 4):',
    leftTitle: 'Viết số',
    rightTitle: 'Đọc số',
    pairs: [
      ['5 020 400', 'Năm triệu không trăm hai mươi nghìn bốn trăm'],
      ['30 400 050', 'Ba mươi triệu bốn trăm nghìn không trăm năm mươi'],
      ['7 005 008', 'Bảy triệu không trăm linh năm nghìn không trăm linh tám'],
      ['12 340 000', 'Mười hai triệu ba trăm bốn mươi nghìn'],
    ],
    hints: [
      'Tách mỗi số thành từng lớp từ phải sang trái: lớp đơn vị, lớp nghìn, lớp triệu.',
      'Đọc từng lớp từ trái sang phải kèm theo tên lớp (triệu, nghìn).',
      '5 020 400 → Năm triệu…; 30 400 050 → Ba mươi triệu…; 7 005 008 → Bảy triệu…; 12 340 000 → Mười hai triệu…',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk1_21',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b14',
    difficulty: 'co_ban',
    prompt: 'Trong các số 684 257; 684 275; 684 752; 684 725, số lớn nhất là:',
    options: ['684 257', '684 275', '684 752', '684 725'],
    correct: 'c',
    explanation:
      'Cả bốn số đều có 6 chữ số và lớp nghìn bằng 684. Xét lớp đơn vị: 752 > 725 > 275 > 257 nên 684 752 lớn nhất.',
    hints: [
      'Các số có cùng số chữ số và cùng lớp nghìn (684) nên ta so sánh từ hàng trăm.',
      'Hai số có hàng trăm là 7 là 684 752 và 684 725.',
      'So sánh hàng chục: 5 > 2 nên 684 752 lớn nhất → chọn C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk1_22',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b16',
    difficulty: 'van_dung',
    prompt: 'Làm tròn mỗi số sau đến hàng được yêu cầu:',
    steps: [
      {
        label: 'a) Làm tròn 48 320 đến hàng nghìn:',
        accepted: intAccepted(48000),
        display: '48 000',
      },
      {
        label: 'b) Làm tròn 75 610 đến hàng nghìn:',
        accepted: intAccepted(76000),
        display: '76 000',
      },
      {
        label: 'c) Làm tròn 342 800 đến hàng trăm nghìn:',
        accepted: intAccepted(300000),
        display: '300 000',
      },
      {
        label: 'd) Làm tròn 689 400 đến hàng trăm nghìn:',
        accepted: intAccepted(700000),
        display: '700 000',
      },
    ],
    hints: [
      'Khi làm tròn đến một hàng, xét chữ số ở hàng liền kề bên phải: nếu từ 5 trở lên thì làm tròn lên, dưới 5 thì làm tròn xuống.',
      '48 320 có hàng trăm là 3 (< 5) → 48 000; 75 610 có hàng trăm là 6 (≥ 5) → 76 000.',
      '342 800 → 300 000 (hàng chục nghìn là 4); 689 400 → 700 000 (hàng chục nghìn là 8).',
    ],
    rubricGuide: 'Mỗi ô làm tròn đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  // ── CHỦ ĐỀ 4 · BÀI 21: ĐỔI ĐƠN VỊ ĐO ĐẠI LƯỢNG (VBT BÀI 91 & SGK) ──
  sgkFill({
    id: 'toan_sgkvbt_hk1_23',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: 'Viết số thích hợp vào chỗ chấm khi đổi đơn vị đo diện tích (VBT Bài 91 — Ki-lô-mét vuông):',
    steps: [
      {
        label: 'a) 9 m² = … dm²:',
        accepted: intAccepted(900),
        display: '900',
      },
      {
        label: 'b) 4 m² 25 dm² = … dm²:',
        accepted: intAccepted(425),
        display: '425',
      },
      {
        label: 'c) 3 km² = … m²:',
        accepted: intAccepted(3000000),
        display: '3 000 000',
      },
      {
        label: 'd) 5 000 000 m² = … km²:',
        accepted: intAccepted(5),
        display: '5',
      },
    ],
    hints: [
      'Ghi nhớ bảng đơn vị đo diện tích: 1 m² = 100 dm²; 1 km² = 1 000 000 m².',
      '4 m² 25 dm² = 400 dm² + 25 dm² = 425 dm².',
      'Đáp án lần lượt là: 900; 425; 3 000 000; 5.',
    ],
    rubricGuide: 'Mỗi phép đổi đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk1_24',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: 'Viết số thích hợp vào chỗ chấm khi đổi đơn vị đo khối lượng và thời gian (SGK Toán 4):',
    steps: [
      {
        label: 'a) 3 tấn 5 tạ = … kg:',
        accepted: intAccepted(3500),
        display: '3 500',
      },
      {
        label: 'b) 2 yến 8 kg = … kg:',
        accepted: intAccepted(28),
        display: '28',
      },
      {
        label: 'c) 3 phút 25 giây = … giây:',
        accepted: intAccepted(205),
        display: '205',
      },
      {
        label: 'd) 2 thế kỉ = … năm:',
        accepted: intAccepted(200),
        display: '200',
      },
    ],
    hints: [
      '1 tấn = 1 000 kg; 1 tạ = 100 kg; 1 yến = 10 kg; 1 phút = 60 giây; 1 thế kỉ = 100 năm.',
      '3 tấn 5 tạ = 3 000 + 500 = 3 500 kg; 3 phút 25 giây = 180 + 25 = 205 giây.',
      'Kết quả lần lượt là: 3 500; 28; 205; 200.',
    ],
    rubricGuide: 'Mỗi phép đổi đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk1_25',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt:
      'Một khu công nghiệp hình chữ nhật có chiều dài 5 km và chiều rộng 2 km. Diện tích của khu công nghiệp đó là bao nhiêu? (VBT Bài 91)',
    options: ['10 km²', '14 km²', '10 000 m²', '7 km²'],
    correct: 'a',
    explanation: 'Diện tích khu công nghiệp hình chữ nhật là: 5 × 2 = 10 (km²).',
    hints: [
      'Diện tích hình chữ nhật bằng chiều dài nhân với chiều rộng (cùng đơn vị đo).',
      'Chiều dài 5 km, chiều rộng 2 km đã cùng đơn vị ki-lô-mét.',
      'S = 5 × 2 = 10 km² → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  // ── CHỦ ĐỀ 5 · BÀI 22–23: PHÉP CỘNG VÀ PHÉP TRỪ CÁC SỐ CÓ NHIỀU CHỮ SỐ ──
  gtVerticalMath({
    id: 'toan_sgkvbt_hk1_26',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b22',
    difficulty: 'co_ban',
    a: 46825,
    b: 35279,
    operator: '+',
    points: 1,
  }),

  gtVerticalMath({
    id: 'toan_sgkvbt_hk1_27',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b22',
    difficulty: 'van_dung',
    a: 294618,
    b: 187495,
    operator: '+',
    points: 1,
  }),

  gtVerticalMath({
    id: 'toan_sgkvbt_hk1_28',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b23',
    difficulty: 'co_ban',
    a: 86247,
    b: 52629,
    operator: '-',
    points: 1,
  }),

  gtVerticalMath({
    id: 'toan_sgkvbt_hk1_29',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b23',
    difficulty: 'van_dung',
    a: 628450,
    b: 358130,
    operator: '-',
    points: 1,
  }),

  // ── CHỦ ĐỀ 7 · BÀI 37: ÔN TẬP CHUNG (TÍNH THUẬN TIỆN) ──
  gtConvenientDistributive({
    id: 'toan_sgkvbt_hk1_30',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt: 'Tính giá trị của biểu thức sau bằng cách thuận tiện nhất (SGK Toán 4):',
    expression: '921 + 898 + 2 079',
    step1Accepted: [
      '(921+2079)+898',
      '898+(921+2079)',
      '(2079+921)+898',
      '3000+898',
      '898+3000',
      '(921+2079)+898=3000+898',
    ],
    step1Display: '(921 + 2 079) + 898',
    finalValue: 3898,
    hints: [
      'Áp dụng tính chất giao hoán và kết hợp của phép cộng để nhóm hai số có tổng là số tròn nghìn.',
      'Nhận xét: 921 + 2 079 = 3 000.',
      'Tính tiếp: 3 000 + 898 = 3 898.',
    ],
    points: 1.5,
  }),
];
