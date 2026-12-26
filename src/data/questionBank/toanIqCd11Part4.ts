import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

const L3 = 'toan_iq_cd11_b67_97';

/**
 * Chuyên đề 11: Dạng tăng, giảm, ít hơn, nhiều hơn — Phần B, Tập 3: Bài 67 → Bài 97 (tr. 16–18, 30–36)
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD11_PART4_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd11_b67',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 67 (tr. 16, 30)',
    difficulty: 'co_ban',
    prompt: 'Bài 67: Tích hai số là 22 260. Nếu giảm thừa số thứ nhất 3 đơn vị thì tích giảm 636. Tìm thừa số thứ hai.',
    expression: 'Thừa số thứ hai = 636 : 3',
    steps: [
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '212',
        acceptedAnswers: iqIntAccepted(212),
      },
    ],
    hints: {
      step1: 'Giảm thừa số thứ nhất 3 đơn vị thì tích giảm 3 lần thừa số thứ hai.',
      step2: 'Tính 636 : 3.',
      step3: 'Đáp số: 212.',
    },
    rubricGuide: 'Thừa số thứ hai là: 636 : 3 = 212.\nĐáp số: 212.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b68',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 68 (tr. 16, 30)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 68: Hiệu hai số bằng 770. Nếu số bị trừ bớt đi 15 đơn vị và số trừ bớt 15 đơn vị thì thương của số bị trừ mới với số trừ mới là 6. Tìm tổng của hai số ban đầu.',
    expression: 'Cùng bớt 15 ⇒ hiệu vẫn là 770; tỉ số mới = 6 : 1',
    steps: [
      {
        label: 'Tổng của hai số ban đầu là',
        placeholder: 'Nhập số',
        displayAnswer: '1108',
        acceptedAnswers: iqIntAccepted(1108),
      },
    ],
    hints: {
      step1: 'Cùng bớt 15 ở cả hai số thì hiệu không đổi, vẫn bằng 770.',
      step2: 'Hiệu số phần: 6 − 1 = 5 (phần) ⇒ Số trừ mới = 770 : 5 = 154; Số bị trừ mới = 154 × 6 = 924.',
      step3: 'Tổng hai số ban đầu = 924 + 154 + 15 + 15 = 1108.',
    },
    rubricGuide:
      'Cùng bớt 15 đơn vị ở cả số bị trừ và số trừ nên hiệu vẫn là 770.\nHiệu số phần bằng nhau là: 6 − 1 = 5 (phần).\nSố trừ mới là: 770 : 5 = 154; Số bị trừ mới là: 154 × 6 = 924.\nTổng hai số ban đầu là: 924 + 154 + 15 + 15 = 1108.\nĐáp số: 1108.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b69',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 69 (tr. 16, 30)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 69: Hiệu của 2 số bằng 399. Nếu tăng số bị trừ 5 đơn vị và bớt ở số trừ đi 6 đơn vị thì thương của số bị trừ mới với số trừ mới là 6. Tìm tổng của hai số ban đầu.',
    expression: 'Hiệu mới = 399 + 5 + 6 = 410;  tỉ số mới = 6 : 1',
    steps: [
      {
        label: 'Tổng của hai số ban đầu là',
        placeholder: 'Nhập số',
        displayAnswer: '575',
        acceptedAnswers: iqIntAccepted(575),
      },
    ],
    hints: {
      step1: 'Hiệu mới là: 399 + 5 + 6 = 410. Hiệu số phần là: 6 − 1 = 5 (phần).',
      step2: 'Số trừ mới = 410 : 5 = 82; Số bị trừ mới = 82 × 6 = 492.',
      step3: 'Tổng hai số ban đầu = (492 − 5) + (82 + 6) = 575.',
    },
    rubricGuide:
      'Hiệu mới là: 399 + 5 + 6 = 410.\nHiệu số phần bằng nhau là: 6 − 1 = 5 (phần).\nSố trừ mới là: 410 : 5 = 82; Số bị trừ mới là: 82 × 6 = 492.\nTổng hai số ban đầu là: 82 + 492 − 5 + 6 = 575.\nĐáp số: 575.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b70',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 70 (tr. 16, 30–31)',
    difficulty: 'co_ban',
    prompt:
      'Bài 70: Thương của hai số là 375. Nếu số chia gấp lên 15 lần và giữ nguyên số bị chia thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 375 : 15',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25),
      },
    ],
    hints: {
      step1: 'Gấp số chia lên 15 lần thì thương giảm đi 15 lần.',
      step2: 'Tính 375 : 15.',
      step3: 'Đáp số: 25.',
    },
    rubricGuide: 'Thương mới là: 375 : 15 = 25.\nĐáp số: 25.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b71',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 71 (tr. 16, 31)',
    difficulty: 'co_ban',
    prompt: 'Bài 71: Khi nhân 4560 với 3, Nam sơ ý viết nhầm thừa số 3 thành 6. Hỏi tích tăng thêm bao nhiêu?',
    expression: 'Tích tăng thêm = 4560 × (6 − 3)',
    steps: [
      {
        label: 'Tích tăng thêm là',
        placeholder: 'Nhập số',
        displayAnswer: '13680',
        acceptedAnswers: iqIntAccepted(13680),
      },
    ],
    hints: {
      step1: 'Thừa số tăng thêm 6 − 3 = 3 đơn vị.',
      step2: 'Tính 4560 × 3.',
      step3: 'Đáp số: 13 680.',
    },
    rubricGuide: 'Tích tăng thêm là: 4560 × (6 − 3) = 4560 × 3 = 13 680.\nĐáp số: 13 680.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b72',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 72 (tr. 16, 31)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 72: Hiệu của hai số bằng 399. Nếu bớt số bị trừ đi 5 đơn vị và thêm vào số trừ 6 đơn vị rồi lấy số bị trừ mới chia cho số trừ mới thì được kết quả là 5. Tìm số bị trừ và số trừ ban đầu.',
    expression: 'Hiệu mới = 399 − 5 − 6 = 388;  tỉ số mới = 5 : 1',
    steps: [
      {
        label: 'Số bị trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '490',
        acceptedAnswers: iqIntAccepted(490),
      },
      {
        label: 'Số trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '91',
        acceptedAnswers: iqIntAccepted(91),
      },
    ],
    hints: {
      step1: 'Hiệu mới = 399 − 5 − 6 = 388; Hiệu số phần = 5 − 1 = 4 (phần).',
      step2: 'Số trừ mới = 388 : 4 = 97; Số bị trừ mới = 97 × 5 = 485.',
      step3: 'Số bị trừ = 485 + 5 = 490; Số trừ = 97 − 6 = 91.',
    },
    rubricGuide:
      'Coi số trừ mới là 1 phần thì số bị trừ mới là 5 phần. Hiệu số phần bằng nhau là: 5 − 1 = 4 (phần).\nSố trừ mới là: (399 − 5 − 6) : 4 = 97.\nSố bị trừ mới là: 97 × 5 = 485.\nSố bị trừ là: 485 + 5 = 490; Số trừ là: 97 − 6 = 91.\nĐáp số: 490; 91.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b73',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 73 (tr. 16, 31)',
    difficulty: 'van_dung',
    prompt:
      'Bài 73: Tổng của hai số là 82. Nếu gấp số hạng thứ nhất lên 3 lần thì được tổng mới là 156. Tìm hai số đó.',
    expression: '2 lần số hạng thứ nhất = 156 − 82',
    steps: [
      {
        label: 'Số hạng thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '37',
        acceptedAnswers: iqIntAccepted(37),
      },
      {
        label: 'Số hạng thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: iqIntAccepted(45),
      },
    ],
    hints: {
      step1: 'Gấp số hạng thứ nhất lên 3 lần tức là tăng thêm 3 − 1 = 2 lần số hạng thứ nhất.',
      step2: 'Số hạng thứ nhất = (156 − 82) : 2 = 37.',
      step3: 'Số hạng thứ hai = 82 − 37 = 45.',
    },
    rubricGuide:
      'Số hạng thứ nhất là: (156 − 82) : 2 = 37.\nSố hạng thứ hai là: 82 − 37 = 45.\nĐáp số: 37; 45.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b74',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 74 (tr. 17, 31)',
    difficulty: 'van_dung',
    prompt:
      'Bài 74: Tổng của hai số là 123. Nếu gấp số hạng thứ hai lên 5 lần thì được tổng mới là 315. Tìm hai số đó.',
    expression: '4 lần số hạng thứ hai = 315 − 123',
    steps: [
      {
        label: 'Số hạng thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '75',
        acceptedAnswers: iqIntAccepted(75),
      },
      {
        label: 'Số hạng thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '48',
        acceptedAnswers: iqIntAccepted(48),
      },
    ],
    hints: {
      step1: 'Gấp số hạng thứ hai lên 5 lần làm tổng tăng thêm 5 − 1 = 4 lần số hạng thứ hai.',
      step2: 'Số hạng thứ hai = (315 − 123) : 4 = 48.',
      step3: 'Số hạng thứ nhất = 123 − 48 = 75.',
    },
    rubricGuide:
      'Số hạng thứ hai là: (315 − 123) : 4 = 48.\nSố hạng thứ nhất là: 123 − 48 = 75.\nĐáp số: 75; 48.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b75',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 75 (tr. 17, 31)',
    difficulty: 'van_dung',
    prompt:
      'Bài 75: Hiệu của hai số là 234. Nếu gấp số bị trừ lên 3 lần thì được hiệu mới là 1058. Tìm hai số đó.',
    expression: '2 lần số bị trừ = 1058 − 234',
    steps: [
      {
        label: 'Số bị trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '412',
        acceptedAnswers: iqIntAccepted(412),
      },
      {
        label: 'Số trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '178',
        acceptedAnswers: iqIntAccepted(178),
      },
    ],
    hints: {
      step1: 'Gấp số bị trừ lên 3 lần thì hiệu tăng thêm 3 − 1 = 2 lần số bị trừ.',
      step2: 'Số bị trừ = (1058 − 234) : 2 = 412.',
      step3: 'Số trừ = 412 − 234 = 178.',
    },
    rubricGuide:
      'Số bị trừ là: (1058 − 234) : 2 = 412.\nSố trừ là: 412 − 234 = 178.\nĐáp số: 412; 178.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b76',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 76 (tr. 17, 31–32)',
    difficulty: 'van_dung',
    prompt:
      'Bài 76: Hiệu của hai số là 387. Nếu gấp số trừ lên 3 lần thì được hiệu mới là 113. Tìm hai số đó.',
    expression: '2 lần số trừ = 387 − 113',
    steps: [
      {
        label: 'Số bị trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '524',
        acceptedAnswers: iqIntAccepted(524),
      },
      {
        label: 'Số trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '137',
        acceptedAnswers: iqIntAccepted(137),
      },
    ],
    hints: {
      step1: 'Gấp số trừ lên 3 lần làm hiệu giảm đi 3 − 1 = 2 lần số trừ.',
      step2: 'Số trừ = (387 − 113) : 2 = 274 : 2 = 137.',
      step3: 'Số bị trừ = 137 + 387 = 524.',
    },
    rubricGuide:
      'Gấp số trừ lên 3 lần nên hiệu giảm đi 3 − 1 = 2 lần số trừ.\nSố trừ là: (387 − 113) : 2 = 137.\nSố bị trừ là: 137 + 387 = 524.\n(Lưu ý: tài liệu gốc tr. 32 in nhầm dấu chia ": 3" thay cho ": 2", kết quả 137 và 524 hoàn toàn chính xác.)\nĐáp số: 524; 137.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b77',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 77 (tr. 17, 32)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 77: Tổng của hai số là 79. Nếu tăng số thứ nhất lên 4 lần và tăng số thứ hai lên 5 lần thì được tổng mới là 370. Tìm hai số đó.',
    expression: 'Gấp cả hai số lên 4 lần ⇒ tổng = 79 × 4 = 316;  Số thứ hai = 370 − 316',
    steps: [
      {
        label: 'Số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25),
      },
      {
        label: 'Số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '54',
        acceptedAnswers: iqIntAccepted(54),
      },
    ],
    hints: {
      step1: 'Gấp cả hai số lên 4 lần được tổng là 79 × 4 = 316.',
      step2: 'Số thứ hai là 370 − 316 = 54.',
      step3: 'Số thứ nhất là 79 − 54 = 25.',
    },
    rubricGuide:
      'Số thứ hai là: 370 − 79 × 4 = 54.\nSố thứ nhất là: 79 − 54 = 25.\nĐáp số: 25; 54.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b78',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 78 (tr. 17, 32)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 78: Tổng của hai số là 270. Nếu tăng số thứ nhất lên 2 lần và tăng số thứ hai lên 4 lần thì tổng mới tăng thêm 370 đơn vị. Tìm hai số đó.',
    expression: 'Tổng mới tăng thêm 370 = 1 lần số thứ nhất + 3 lần số thứ hai = 270 + 2 lần số thứ hai',
    steps: [
      {
        label: 'Số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '220',
        acceptedAnswers: iqIntAccepted(220),
      },
      {
        label: 'Số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '50',
        acceptedAnswers: iqIntAccepted(50),
      },
    ],
    hints: {
      step1: 'Tăng số thứ nhất 2 lần (+1 lần) và số thứ hai 4 lần (+3 lần) làm tổng tăng thêm (tổng ban đầu + 2 lần số thứ hai) = 370.',
      step2: '2 lần số thứ hai = 370 − 270 = 100 ⇒ Số thứ hai = 50.',
      step3: 'Số thứ nhất = 270 − 50 = 220.',
    },
    rubricGuide:
      'Số thứ hai là: (370 − 270) : 2 = 50.\nSố thứ nhất là: 270 − 50 = 220.\nĐáp số: 220; 50.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b79',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 79 (tr. 17, 32)',
    difficulty: 'van_dung',
    prompt:
      'Bài 79: Tích của hai số là 1932. Nếu thêm vào thừa số thứ nhất 8 đơn vị thì được tích mới là 2604. Tìm hai số đó.',
    expression: 'Thừa số thứ hai = (2604 − 1932) : 8',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '23',
        acceptedAnswers: iqIntAccepted(23),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '84',
        acceptedAnswers: iqIntAccepted(84),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai = (2604 − 1932) : 8 = 672 : 8 = 84.',
      step2: 'Thừa số thứ nhất = 1932 : 84 = 23.',
      step3: 'Đáp số: 23; 84.',
    },
    rubricGuide:
      'Thừa số thứ hai là: (2604 − 1932) : 8 = 84.\nThừa số thứ nhất là: 1932 : 84 = 23.\nĐáp số: 23; 84.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b80',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 80 (tr. 17, 32)',
    difficulty: 'van_dung',
    prompt:
      'Bài 80: Tích của hai số là 1692. Nếu bớt ở thừa số thứ hai 17 đơn vị thì được tích mới là 893. Tìm hai số đó.',
    expression: 'Thừa số thứ nhất = (1692 − 893) : 17',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '47',
        acceptedAnswers: iqIntAccepted(47),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '36',
        acceptedAnswers: iqIntAccepted(36),
      },
    ],
    hints: {
      step1: 'Thừa số thứ nhất = (1692 − 893) : 17 = 799 : 17 = 47.',
      step2: 'Thừa số thứ hai = 1692 : 47 = 36.',
      step3: 'Đáp số: 47; 36.',
    },
    rubricGuide:
      'Thừa số thứ nhất là: (1692 − 893) : 17 = 47.\nThừa số thứ hai là: 1692 : 47 = 36.\nĐáp số: 47; 36.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b81',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 81 (tr. 17, 32–33)',
    difficulty: 'co_ban',
    prompt:
      'Bài 81: Khi cộng một số tự nhiên với 107, một bạn học sinh đã chép nhầm 107 thành 1007 nên được kết quả là 1996. Tìm tổng đúng của phép cộng.',
    expression: 'Số tự nhiên = 1996 − 1007;  Tổng đúng = Số tự nhiên + 107',
    steps: [
      {
        label: 'Tổng đúng của phép cộng là',
        placeholder: 'Nhập số',
        displayAnswer: '1096',
        acceptedAnswers: iqIntAccepted(1096),
      },
    ],
    hints: {
      step1: 'Số tự nhiên đó là 1996 − 1007 = 989.',
      step2: 'Tổng đúng là 989 + 107.',
      step3: 'Đáp số: 1096.',
    },
    rubricGuide:
      'Số tự nhiên đó là: 1996 − 1007 = 989.\nTổng đúng là: 989 + 107 = 1096.\nĐáp số: 1096.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b82',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 82 (tr. 17, 33)',
    difficulty: 'co_ban',
    prompt:
      'Bài 82: Khi cộng 2009 với một số tự nhiên, một bạn học sinh đã chép nhầm 2009 thành 209 nên được kết quả là 684. Tìm số hạng chưa biết.',
    expression: 'Số hạng chưa biết = 684 − 209',
    steps: [
      {
        label: 'Số hạng chưa biết là',
        placeholder: 'Nhập số',
        displayAnswer: '475',
        acceptedAnswers: iqIntAccepted(475),
      },
    ],
    hints: {
      step1: 'Bạn đã tính 209 + số hạng chưa biết = 684.',
      step2: 'Tính 684 − 209.',
      step3: 'Đáp số: 475.',
    },
    rubricGuide: 'Số tự nhiên đó là: 684 − 209 = 475.\nĐáp số: 475.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b83',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 83 (tr. 17, 33)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 83: Khi trừ một số có 3 chữ số cho một số có 1 chữ số, do đãng trí, một bạn học sinh đã đặt số trừ thẳng với chữ số hàng trăm nên đã được kết quả là 486 mà lẽ ra kết quả đúng phải là 783. Tìm số bị trừ và số trừ.',
    expression: 'Đặt số trừ ở hàng trăm ⇒ số trừ mới gấp 100 lần số trừ ban đầu',
    steps: [
      {
        label: 'Số bị trừ là',
        placeholder: 'Nhập số',
        displayAnswer: '786',
        acceptedAnswers: iqIntAccepted(786),
      },
      {
        label: 'Số trừ là',
        placeholder: 'Nhập chữ số',
        displayAnswer: '3',
        acceptedAnswers: iqIntAccepted(3),
      },
    ],
    hints: {
      step1: 'Đặt số trừ thẳng cột hàng trăm tức là số trừ tăng gấp 100 lần ⇒ hiệu giảm 100 − 1 = 99 lần số trừ.',
      step2: 'Số trừ = (783 − 486) : 99 = 297 : 99 = 3.',
      step3: 'Số bị trừ = 783 + 3 = 786.',
    },
    rubricGuide:
      'Số trừ mới gấp 100 lần số trừ ban đầu ⇒ Hiệu số phần là: 100 − 1 = 99 (phần).\nSố trừ là: (783 − 486) : 99 = 3.\nSố bị trừ là: 783 + 3 = 786.\nĐáp số: Số bị trừ 786; số trừ 3.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b84',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 84 (tr. 17, 33)',
    difficulty: 'van_dung',
    prompt:
      'Bài 84: Khi nhân một số tự nhiên với 6789 do lúng túng, bạn Hoa đã đặt tất cả các tích riêng thẳng cột như trong phép cộng nên đã được kết quả là 296 280. Em hãy giúp bạn tìm tích đúng của phép nhân đó.',
    expression: 'Đặt thẳng cột ⇒ nhân với (6 + 7 + 8 + 9) = 30',
    steps: [
      {
        label: 'Tích đúng của phép nhân là',
        placeholder: 'Nhập số',
        displayAnswer: '67048164',
        acceptedAnswers: iqIntAccepted(67048164),
      },
    ],
    hints: {
      step1: 'Tổng các chữ số của 6789 là 6 + 7 + 8 + 9 = 30.',
      step2: 'Số tự nhiên đó là 296 280 : 30 = 9876.',
      step3: 'Tích đúng là 9876 × 6789 = 67 048 164.',
    },
    rubricGuide:
      'Do đặt các tích riêng thẳng cột nên tích tìm được là kết quả nhân với: 6 + 7 + 8 + 9 = 30.\nSố tự nhiên đó là: 296 280 : 30 = 9876.\nTích đúng là: 9876 × 6789 = 67 048 164.\nĐáp số: 67 048 164.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b85',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 85 (tr. 17, 34)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 85: Khi nhân một số tự nhiên với 235 do sơ ý, bạn Cúc đã đặt tích riêng thứ hai và thứ ba thẳng cột như trong phép cộng nên đã được kết quả là 10 285. Em hãy tìm tích đúng giúp bạn.',
    expression: 'Tích riêng 2 và 3 cùng đặt ở hàng chục ⇒ nhân với (2 + 3) × 10 + 5 = 55',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '43945',
        acceptedAnswers: iqIntAccepted(43945),
      },
    ],
    hints: {
      step1: 'Tích riêng thứ nhất đúng hàng đơn vị (× 5), tích riêng thứ hai (× 30) và thứ ba (lẽ ra × 200 nhưng đặt thẳng cột hàng chục thành × 20).',
      step2: 'Phép nhân thành nhân với: (2 + 3) × 10 + 5 = 55 ⇒ Số tự nhiên là 10 285 : 55 = 187.',
      step3: 'Tích đúng là 187 × 235 = 43 945.',
    },
    rubricGuide:
      'Do đặt tích riêng thứ hai và thứ ba thẳng cột (cùng ở hàng chục) nên tích tìm được là kết quả nhân với: (2 + 3) × 10 + 5 = 55.\nSố tự nhiên là: 10 285 : 55 = 187.\nTích đúng là: 187 × 235 = 43 945.\nĐáp số: 43 945.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b86',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 86 (tr. 17, 34)',
    difficulty: 'van_dung',
    prompt:
      'Bài 86: Khi nhân một số tự nhiên với 103 do lúng túng, bạn Huệ đã viết thiếu chữ số 0 nên đã làm cho kết quả giảm 37 080. Em hãy giúp bạn tìm tích đúng của phép nhân đó.',
    expression: 'Viết thiếu chữ số 0 ⇒ 103 thành 13;  Số tự nhiên = 37 080 : (103 − 13)',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '42436',
        acceptedAnswers: iqIntAccepted(42436),
      },
    ],
    hints: {
      step1: 'Viết thiếu chữ số 0 ở 103 thành 13 ⇒ thừa số giảm 103 − 13 = 90.',
      step2: 'Số tự nhiên là 37 080 : 90 = 412.',
      step3: 'Tích đúng là 412 × 103 = 42 436.',
    },
    rubricGuide:
      'Số tự nhiên là: 37 080 : (103 − 13) = 37 080 : 90 = 412.\nTích đúng là: 412 × 103 = 42 436.\nĐáp số: 42 436.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b87',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 87 (tr. 17, 34)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 87: Khi nhân 234 với một số tự nhiên, do chép nhầm, bạn Ngọc đã làm đổi chỗ chữ số hàng nghìn với chữ số hàng chục; chữ số hàng đơn vị với chữ số hàng trăm của thừa số thứ hai nên đã được kết quả là 2 250 846. Em hãy giúp bạn Ngọc tìm tích đúng của phép nhân đó.',
    expression: 'Thừa số thứ hai viết nhầm = 2 250 846 : 234 = 9619',
    steps: [
      {
        label: 'Tích đúng của phép nhân là',
        placeholder: 'Nhập số',
        displayAnswer: '467064',
        acceptedAnswers: iqIntAccepted(467064),
      },
    ],
    hints: {
      step1: 'Tìm thừa số thứ hai sau khi viết nhầm: 2 250 846 : 234 = 9619.',
      step2: 'Đổi ngược lại hàng nghìn (9) ↔ hàng chục (1), hàng trăm (6) ↔ hàng đơn vị (9) ⇒ số đúng là 1996.',
      step3: 'Tích đúng là: 234 × 1996 = 467 064.',
    },
    rubricGuide:
      'Thừa số thứ hai sau khi viết nhầm là: 2 250 846 : 234 = 9619.\nĐổi lại đúng vị trí các chữ số, thừa số thứ hai đúng là: 1996.\nTích đúng là: 234 × 1996 = 467 064.\nĐáp số: 467 064.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b88',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 88 (tr. 18, 34–35)',
    difficulty: 'van_dung',
    prompt:
      'Bài 88: Lan thực hiện một phép nhân, do viết nhầm chữ số hàng đơn vị của thừa số thứ hai từ 2 thành 8 nên đã được kết quả là 2034 mà đáng lẽ phải là 1356. Em hãy tìm các thừa số ban đầu của phép nhân đó.',
    expression: 'Thừa số thứ nhất = (2034 − 1356) : (8 − 2)',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '113',
        acceptedAnswers: iqIntAccepted(113),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '12',
        acceptedAnswers: iqIntAccepted(12),
      },
    ],
    hints: {
      step1: 'Viết nhầm chữ số hàng đơn vị từ 2 thành 8 làm thừa số thứ hai tăng 8 − 2 = 6 đơn vị.',
      step2: 'Thừa số thứ nhất = (2034 − 1356) : 6 = 678 : 6 = 113.',
      step3: 'Thừa số thứ hai = 1356 : 113 = 12.',
    },
    rubricGuide:
      'Thừa số thứ nhất là: (2034 − 1356) : (8 − 2) = 113.\nThừa số thứ hai là: 1356 : 113 = 12.\nĐáp số: 113; 12.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b89',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 89 (tr. 18, 35)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 89: Khi nhân 254 với một số có hai chữ số giống nhau, bạn Hồng đã đặt tất cả các tích riêng thẳng cột như trong phép cộng nên đã được kết quả kém tích đúng là 16 002. Em hãy giúp bạn tìm tích đúng của phép nhân đó.',
    expression: '254 × (11 × a − 2 × a) = 16 002  ⇒  9 × a = 16 002 : 254',
    steps: [
      {
        label: 'Tích đúng của phép nhân là',
        placeholder: 'Nhập số',
        displayAnswer: '19558',
        acceptedAnswers: iqIntAccepted(19558),
      },
    ],
    hints: {
      step1: 'Gọi số có hai chữ số giống nhau là aa (= 11 × a). Đặt thẳng cột tức là nhân với a + a = 2 × a.',
      step2: 'Tích giảm đi 254 × (11 × a − 2 × a) = 254 × 9 × a = 16 002 ⇒ 9 × a = 63 ⇒ a = 7.',
      step3: 'Số có hai chữ số là 77 ⇒ Tích đúng = 254 × 77 = 19 558.',
    },
    rubricGuide:
      'Gọi số có hai chữ số giống nhau là aa (0 < a ≤ 9). Đặt thẳng cột thành nhân với 2 × a.\nTa có: 254 × (11 × a − 2 × a) = 16 002 ⇒ 9 × a = 16 002 : 254 = 63 ⇒ a = 7.\nVậy tích đúng là: 254 × 77 = 19 558.\nĐáp số: 19 558.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b90',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 90 (tr. 18, 35)',
    difficulty: 'co_ban',
    prompt: 'Bài 90: Hai số có hiệu là 1536. Nếu thêm vào số trừ 264 đơn vị thì hiệu mới bằng bao nhiêu?',
    expression: 'Hiệu mới = 1536 − 264',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '1272',
        acceptedAnswers: iqIntAccepted(1272),
      },
    ],
    hints: {
      step1: 'Thêm vào số trừ bao nhiêu đơn vị thì hiệu giảm đi bấy nhiêu đơn vị.',
      step2: 'Tính 1536 − 264.',
      step3: 'Đáp số: 1272.',
    },
    rubricGuide: 'Hiệu mới là: 1536 − 264 = 1272.\nĐáp số: 1272.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b91',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 91 (tr. 18, 35)',
    difficulty: 'co_ban',
    prompt: 'Bài 91: Hai số có hiệu là 1536. Nếu bớt ở số trừ 264 đơn vị thì hiệu mới bằng bao nhiêu?',
    expression: 'Hiệu mới = 1536 + 264',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '1800',
        acceptedAnswers: iqIntAccepted(1800),
      },
    ],
    hints: {
      step1: 'Bớt ở số trừ bao nhiêu đơn vị thì hiệu tăng thêm bấy nhiêu đơn vị.',
      step2: 'Tính 1536 + 264.',
      step3: 'Đáp số: 1800.',
    },
    rubricGuide: 'Hiệu mới là: 1536 + 264 = 1800.\nĐáp số: 1800.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b92',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 92 (tr. 18, 35)',
    difficulty: 'co_ban',
    prompt: 'Bài 92: Hai số có hiệu là 3241. Nếu bớt số bị trừ 81 đơn vị thì hiệu mới bằng bao nhiêu?',
    expression: 'Hiệu mới = 3241 − 81',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '3160',
        acceptedAnswers: iqIntAccepted(3160),
      },
    ],
    hints: {
      step1: 'Bớt số bị trừ bao nhiêu đơn vị thì hiệu giảm đi bấy nhiêu đơn vị.',
      step2: 'Tính 3241 − 81.',
      step3: 'Đáp số: 3160.',
    },
    rubricGuide: 'Hiệu mới là: 3241 − 81 = 3160.\nĐáp số: 3160.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b93',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 93 (tr. 18, 35)',
    difficulty: 'co_ban',
    prompt: 'Bài 93: Hai số có hiệu là 3241. Nếu thêm vào số bị trừ 81 đơn vị thì hiệu mới bằng bao nhiêu?',
    expression: 'Hiệu mới = 3241 + 81',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '3322',
        acceptedAnswers: iqIntAccepted(3322),
      },
    ],
    hints: {
      step1: 'Thêm vào số bị trừ bao nhiêu đơn vị thì hiệu tăng thêm bấy nhiêu đơn vị.',
      step2: 'Tính 3241 + 81.',
      step3: 'Đáp số: 3322.',
    },
    rubricGuide: 'Hiệu mới là: 3241 + 81 = 3322.\nĐáp số: 3322.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b94',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 94 (tr. 18, 35)',
    difficulty: 'co_ban',
    prompt:
      'Bài 94: Hai số có hiệu là 4275. Nếu thêm vào số bị trừ 1027 đơn vị và bớt ở số trừ 2148 đơn vị thì được hiệu mới bằng bao nhiêu?',
    expression: 'Hiệu mới = 4275 + 1027 + 2148',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '7450',
        acceptedAnswers: iqIntAccepted(7450),
      },
    ],
    hints: {
      step1: 'Thêm số bị trừ làm hiệu tăng; bớt số trừ cũng làm hiệu tăng.',
      step2: 'Tính 4275 + 1027 + 2148.',
      step3: 'Đáp số: 7450.',
    },
    rubricGuide: 'Hiệu mới là: 4275 + 1027 + 2148 = 7450.\nĐáp số: 7450.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b95',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 95 (tr. 18, 36)',
    difficulty: 'co_ban',
    prompt:
      'Bài 95: Hai số có hiệu là 5729. Nếu thêm vào số trừ 2418 đơn vị và bớt ở số bị trừ 1926 đơn vị thì được hiệu mới bằng bao nhiêu?',
    expression: 'Hiệu mới = 5729 − 2418 − 1926',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '1385',
        acceptedAnswers: iqIntAccepted(1385),
      },
    ],
    hints: {
      step1: 'Thêm vào số trừ làm hiệu giảm; bớt ở số bị trừ cũng làm hiệu giảm.',
      step2: 'Tính 5729 − 2418 − 1926.',
      step3: 'Đáp số: 1385.',
    },
    rubricGuide: 'Hiệu mới là: 5729 − 2418 − 1926 = 1385.\nĐáp số: 1385.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b96',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 96 (tr. 18, 36)',
    difficulty: 'van_dung',
    prompt:
      'Bài 96: Cho một phép trừ. Nếu thêm vào số bị trừ 3107 đơn vị và bớt ở số trừ 1738 đơn vị thì được hiệu mới là 7248. Tìm hiệu ban đầu của phép trừ.',
    expression: 'Hiệu ban đầu = 7248 − 3107 − 1738',
    steps: [
      {
        label: 'Hiệu ban đầu là',
        placeholder: 'Nhập số',
        displayAnswer: '2403',
        acceptedAnswers: iqIntAccepted(2403),
      },
    ],
    hints: {
      step1: 'Thêm 3107 vào số bị trừ và bớt 1738 ở số trừ đã làm hiệu tăng thêm 3107 + 1738.',
      step2: 'Hiệu ban đầu = 7248 − 3107 − 1738.',
      step3: 'Đáp số: 2403.',
    },
    rubricGuide: 'Hiệu ban đầu là: 7248 − 3107 − 1738 = 2403.\nĐáp số: 2403.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b97',
    lessonId: L3,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 97 (tr. 18, 36)',
    difficulty: 'van_dung',
    prompt:
      'Bài 97: Cho một phép trừ. Nếu thêm vào số trừ 1427 đơn vị và bớt ở số bị trừ 2536 đơn vị thì được hiệu mới là 9032. Tìm hiệu ban đầu của phép trừ.',
    expression: 'Hiệu ban đầu = 9032 + 1427 + 2536',
    steps: [
      {
        label: 'Hiệu ban đầu là',
        placeholder: 'Nhập số',
        displayAnswer: '12995',
        acceptedAnswers: iqIntAccepted(12995),
      },
    ],
    hints: {
      step1: 'Thêm 1427 vào số trừ và bớt 2536 ở số bị trừ đã làm hiệu giảm đi 1427 + 2536.',
      step2: 'Hiệu ban đầu = 9032 + 1427 + 2536.',
      step3: 'Đáp số: 12 995.',
    },
    rubricGuide: 'Hiệu ban đầu là: 9032 + 1427 + 2536 = 12 995.\nĐáp số: 12 995.',
  }),
];
