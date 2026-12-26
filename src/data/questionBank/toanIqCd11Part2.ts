import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L1 = 'toan_iq_cd11_b1_33';

/**
 * Chuyên đề 11: Dạng tăng, giảm, ít hơn, nhiều hơn — Phần B, Tập 1: Bài 1 → Bài 33 (tr. 12–14, 19–24)
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD11_PART2_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd11_b1',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 1 (tr. 12, 19)',
    difficulty: 'van_dung',
    prompt:
      'Bài 1: Khi nhân một số tự nhiên với 44, một bạn đã viết các tích riêng thẳng cột như trong phép cộng, do đó được kết quả là 2096. Tìm tích đúng của phép nhân đó.',
    expression: 'Đặt thẳng cột ⇒ nhân với (4 + 4) = 8',
    steps: [
      {
        label: 'Tích đúng của phép nhân là',
        placeholder: 'Nhập số',
        displayAnswer: '11528',
        acceptedAnswers: iqIntAccepted(11528),
      },
    ],
    hints: {
      step1: 'Đặt các tích riêng thẳng cột nên phép nhân thành nhân với 4 + 4 = 8.',
      step2: 'Số tự nhiên đó là 2096 : 8 = 262.',
      step3: 'Tích đúng là 262 × 44 = 11 528.',
    },
    rubricGuide:
      'Do đặt các tích riêng thẳng cột nên phép nhân thành nhân với: 4 + 4 = 8.\nSố tự nhiên đó là: 2096 : 8 = 262.\nTích đúng là: 262 × 44 = 11 528.\nĐáp số: 11 528.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b2',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 2 (tr. 12, 19)',
    difficulty: 'co_ban',
    prompt: 'Bài 2: Tích của hai số tự nhiên là 3564. Nếu thừa số thứ nhất gấp lên 7 lần thì tích mới là bao nhiêu?',
    expression: 'Tích mới = 3564 × 7',
    steps: [
      {
        label: 'Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '24948',
        acceptedAnswers: iqIntAccepted(24948),
      },
    ],
    hints: {
      step1: 'Gấp một thừa số lên 7 lần thì tích cũng gấp lên 7 lần.',
      step2: 'Tính 3564 × 7.',
      step3: 'Đáp số: 24 948.',
    },
    rubricGuide: 'Tích mới là: 3564 × 7 = 24 948.\nĐáp số: 24 948.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b3',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 3 (tr. 12, 19)',
    difficulty: 'co_ban',
    prompt:
      'Bài 3: Một phép chia hết có thương là 562. Nếu giữ nguyên số chia và tăng số bị chia lên 45 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 562 × 45',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '25290',
        acceptedAnswers: iqIntAccepted(25290),
      },
    ],
    hints: {
      step1: 'Giữ nguyên số chia và tăng số bị chia 45 lần thì thương tăng 45 lần.',
      step2: 'Tính 562 × 45.',
      step3: 'Đáp số: 25 290.',
    },
    rubricGuide: 'Thương mới là: 562 × 45 = 25 290.\nĐáp số: 25 290.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b4',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 4 (tr. 12, 19)',
    difficulty: 'co_ban',
    prompt:
      'Bài 4: Một phép chia hết có thương là 345. Nếu giữ nguyên số chia và tăng số bị chia lên 12 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 345 × 12',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '4140',
        acceptedAnswers: iqIntAccepted(4140),
      },
    ],
    hints: {
      step1: 'Tăng số bị chia 12 lần và giữ nguyên số chia thì thương tăng 12 lần.',
      step2: 'Tính 345 × 12.',
      step3: 'Đáp số: 4140.',
    },
    rubricGuide: 'Thương mới là: 345 × 12 = 4140.\nĐáp số: 4140.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b5',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 5 (tr. 12, 19)',
    difficulty: 'co_ban',
    prompt:
      'Bài 5: Một phép chia hết có thương là 562. Nếu giữ nguyên số chia và tăng số bị chia lên 10 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 562 × 10',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '5620',
        acceptedAnswers: iqIntAccepted(5620),
      },
    ],
    hints: {
      step1: 'Tăng số bị chia 10 lần thì thương tăng 10 lần.',
      step2: 'Tính 562 × 10.',
      step3: 'Đáp số: 5620.',
    },
    rubricGuide: 'Thương mới là: 562 × 10 = 5620.\nĐáp số: 5620.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b6',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 6 (tr. 12, 19)',
    difficulty: 'co_ban',
    prompt: 'Bài 6: Hiệu hai số là 2350. Nếu ta cùng gấp mỗi số lên 10 lần thì hiệu mới là bao nhiêu?',
    expression: 'Hiệu mới = 2350 × 10',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '23500',
        acceptedAnswers: iqIntAccepted(23500),
      },
    ],
    hints: {
      step1: 'Cùng gấp số bị trừ và số trừ lên 10 lần thì hiệu cũng gấp lên 10 lần.',
      step2: 'Tính 2350 × 10.',
      step3: 'Đáp số: 23 500.',
    },
    rubricGuide: 'Hiệu mới là: 2350 × 10 = 23 500.\nĐáp số: 23 500.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b7',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 7 (tr. 12, 20)',
    difficulty: 'co_ban',
    prompt:
      'Bài 7: Nếu một phép chia có thương là 2010, nếu giữ nguyên số bị chia và tăng số chia lên 5 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 2010 : 5',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '402',
        acceptedAnswers: iqIntAccepted(402),
      },
    ],
    hints: {
      step1: 'Giữ nguyên số bị chia và tăng số chia 5 lần thì thương giảm 5 lần.',
      step2: 'Tính 2010 : 5.',
      step3: 'Đáp số: 402.',
    },
    rubricGuide: 'Thương mới là: 2010 : 5 = 402.\nĐáp số: 402.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b8',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 8 (tr. 12, 20)',
    difficulty: 'co_ban',
    prompt:
      'Bài 8: Thương của một phép chia bằng 2012. Nếu giảm số bị chia 4 lần và giữ nguyên số chia thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 2012 : 4',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '503',
        acceptedAnswers: iqIntAccepted(503),
      },
    ],
    hints: {
      step1: 'Giảm số bị chia 4 lần và giữ nguyên số chia thì thương giảm 4 lần.',
      step2: 'Tính 2012 : 4.',
      step3: 'Đáp số: 503.',
    },
    rubricGuide: 'Thương mới là: 2012 : 4 = 503.\nĐáp số: 503.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b9',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 9 (tr. 12, 20)',
    difficulty: 'co_ban',
    prompt:
      'Bài 9: Thương của một phép chia bằng 2008. Nếu giảm số bị chia 4 lần và giữ nguyên số chia thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 2008 : 4',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '502',
        acceptedAnswers: iqIntAccepted(502),
      },
    ],
    hints: {
      step1: 'Giảm số bị chia 4 lần thì thương giảm 4 lần.',
      step2: 'Tính 2008 : 4.',
      step3: 'Đáp số: 502.',
    },
    rubricGuide: 'Thương mới là: 2008 : 4 = 502.\nĐáp số: 502.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b10',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 10 (tr. 13, 20)',
    difficulty: 'co_ban',
    prompt:
      'Bài 10: Một phép chia có thương bằng 2015. Nếu giữ nguyên số bị chia và tăng số chia lên 5 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 2015 : 5',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '403',
        acceptedAnswers: iqIntAccepted(403),
      },
    ],
    hints: {
      step1: 'Tăng số chia lên 5 lần thì thương giảm đi 5 lần.',
      step2: 'Tính 2015 : 5.',
      step3: 'Đáp số: 403.',
    },
    rubricGuide: 'Thương mới là: 2015 : 5 = 403.\nĐáp số: 403.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b11',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 11 (tr. 13, 20)',
    difficulty: 'co_ban',
    prompt: 'Bài 11: Hỏi nếu cạnh của một hình vuông tăng lên gấp 5 lần thì diện tích hình vuông đó tăng lên mấy lần?',
    expression: 'Diện tích = cạnh × cạnh ⇒ tăng 5 × 5 (lần)',
    steps: [
      {
        label: 'Diện tích tăng lên (lần)',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25, 'lần'),
      },
    ],
    hints: {
      step1: 'Diện tích hình vuông bằng cạnh nhân với chính nó.',
      step2: 'Cả hai thừa số đều gấp lên 5 lần nên tích gấp lên 5 × 5 lần.',
      step3: 'Đáp số: 25 lần.',
    },
    rubricGuide: 'Diện tích hình vuông tăng lên số lần là: 5 × 5 = 25 (lần).\nĐáp số: 25 lần.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b12',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 12 (tr. 13, 20)',
    difficulty: 'co_ban',
    prompt: 'Bài 12: Hỏi nếu cạnh của một hình vuông tăng lên gấp 4 lần thì diện tích hình vuông đó tăng lên mấy lần?',
    expression: 'Diện tích tăng lên: 4 × 4 (lần)',
    steps: [
      {
        label: 'Diện tích tăng lên (lần)',
        placeholder: 'Nhập số',
        displayAnswer: '16',
        acceptedAnswers: iqIntAccepted(16, 'lần'),
      },
    ],
    hints: {
      step1: 'Diện tích hình vuông bằng cạnh × cạnh.',
      step2: 'Tính 4 × 4.',
      step3: 'Đáp số: 16 lần.',
    },
    rubricGuide: 'Diện tích hình vuông tăng lên số lần là: 4 × 4 = 16 (lần).\nĐáp số: 16 lần.',
  }),

  iqMc({
    id: 'toan_iq_cd11_b13',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 13 (tr. 13, 20–21)',
    difficulty: 'co_ban',
    prompt:
      'Bài 13: Tổng hai số thay đổi thế nào nếu tăng số hạng thứ I thêm 284 đơn vị và bớt số hạng thứ II đi 256 đơn vị?',
    options: ['Tăng thêm 28 đơn vị', 'Giảm đi 28 đơn vị', 'Tăng thêm 540 đơn vị', 'Không thay đổi'],
    correctIndex: 0,
    explanation: 'Tổng hai số tăng thêm: 284 − 256 = 28 (đơn vị).',
    hints: {
      step1: 'Số hạng thứ nhất tăng 284 lớn hơn phần giảm 256 ở số hạng thứ hai nên tổng tăng.',
      step2: 'Phần tăng thêm là: 284 − 256.',
      step3: 'Tổng hai số tăng thêm 28 đơn vị.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd11_b14',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 14 (tr. 13, 21)',
    difficulty: 'co_ban',
    prompt: 'Bài 14: Cho số 2679, số đó thay đổi thế nào nếu viết thêm vào tận cùng bên phải số đó một chữ số 8?',
    options: [
      'Tăng thêm 24 119 đơn vị',
      'Tăng thêm 24 111 đơn vị',
      'Giảm đi 24 119 đơn vị',
      'Tăng thêm 8 đơn vị',
    ],
    correctIndex: 0,
    explanation: 'Số mới là 26 798. Số mới tăng so với số cũ là: 26 798 − 2679 = 24 119 (đơn vị).',
    hints: {
      step1: 'Viết thêm chữ số 8 vào bên phải số 2679 ta được số mới là 26 798.',
      step2: 'Tính hiệu 26 798 − 2679.',
      step3: 'Số đó tăng thêm 24 119 đơn vị.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd11_b15',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 15 (tr. 13, 21)',
    difficulty: 'co_ban',
    prompt: 'Bài 15: Tổng hai số thay đổi thế nào nếu gấp cả hai số lên 5 lần?',
    options: ['Tổng tăng gấp 5 lần', 'Tổng tăng gấp 10 lần', 'Tổng tăng gấp 25 lần', 'Tổng không thay đổi'],
    correctIndex: 0,
    explanation: 'a × 5 + b × 5 = (a + b) × 5, nên tổng của hai số tăng gấp 5 lần.',
    hints: {
      step1: 'Áp dụng tính chất một tổng nhân với một số: a × 5 + b × 5 = (a + b) × 5.',
      step2: 'Tổng mới gấp 5 lần tổng ban đầu.',
      step3: 'Đáp án: Tổng tăng gấp 5 lần.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd11_b16',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 16 (tr. 13, 21)',
    difficulty: 'co_ban',
    prompt: 'Bài 16: Cho số 13 052, số đó thay đổi thế nào nếu xóa đi chữ số 2 và chữ số 5?',
    options: [
      'Giảm đi 12 922 đơn vị',
      'Giảm đi 13 000 đơn vị',
      'Tăng thêm 12 922 đơn vị',
      'Giảm đi 12 952 đơn vị',
    ],
    correctIndex: 0,
    explanation: 'Số mới là 130. Số mới giảm so với số cũ là: 13 052 − 130 = 12 922 (đơn vị).',
    hints: {
      step1: 'Xóa chữ số 2 và chữ số 5 ở số 13 052 ta được số 130.',
      step2: 'Tính 13 052 − 130.',
      step3: 'Số đó giảm đi 12 922 đơn vị.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd11_b17',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 17 (tr. 13, 21)',
    difficulty: 'co_ban',
    prompt:
      'Bài 17: Hiệu của hai số là 1456. Nếu bớt số bị trừ đi 555 đơn vị và tăng số trừ thêm 256 đơn vị thì hiệu mới là bao nhiêu?',
    expression: 'Hiệu mới = 1456 − 555 − 256',
    steps: [
      {
        label: 'Hiệu mới là',
        placeholder: 'Nhập số',
        displayAnswer: '645',
        acceptedAnswers: iqIntAccepted(645),
      },
    ],
    hints: {
      step1: 'Bớt số bị trừ thì hiệu giảm; tăng số trừ thì hiệu cũng giảm.',
      step2: 'Tính 1456 − 555 − 256.',
      step3: 'Đáp số: 645.',
    },
    rubricGuide: 'Hiệu mới là: 1456 − 555 − 256 = 645.\nĐáp số: 645.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b18',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 18 (tr. 13, 21)',
    difficulty: 'co_ban',
    prompt: 'Bài 18: Hỏi nếu cạnh của một hình vuông giảm đi 3 lần thì diện tích hình vuông đó giảm đi mấy lần?',
    expression: 'Diện tích giảm đi: 3 × 3 (lần)',
    steps: [
      {
        label: 'Diện tích giảm đi (lần)',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9, 'lần'),
      },
    ],
    hints: {
      step1: 'Cạnh giảm 3 lần thì mỗi thừa số trong tích (cạnh × cạnh) đều giảm 3 lần.',
      step2: 'Tính 3 × 3.',
      step3: 'Đáp số: 9 lần.',
    },
    rubricGuide: 'Diện tích hình vuông giảm số lần là: 3 × 3 = 9 (lần).\nĐáp số: 9 lần.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b19',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 19 (tr. 13, 21–22)',
    difficulty: 'co_ban',
    prompt:
      'Bài 19: Nếu chiều dài của một hình chữ nhật tăng lên gấp 3 lần, chiều rộng tăng lên gấp 2 lần thì diện tích hình chữ nhật đó tăng lên mấy lần?',
    expression: 'Diện tích tăng lên: 3 × 2 (lần)',
    steps: [
      {
        label: 'Diện tích tăng lên (lần)',
        placeholder: 'Nhập số',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'lần'),
      },
    ],
    hints: {
      step1: 'Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng.',
      step2: 'Tính 3 × 2.',
      step3: 'Đáp số: 6 lần.',
    },
    rubricGuide: 'Diện tích hình chữ nhật tăng lên số lần là: 3 × 2 = 6 (lần).\nĐáp số: 6 lần.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b20',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 20 (tr. 13, 22)',
    difficulty: 'co_ban',
    prompt:
      'Bài 20: Hỏi nếu chiều dài của một hình chữ nhật tăng lên gấp 4 lần, chiều rộng giảm đi một nửa thì diện tích hình chữ nhật đó tăng lên mấy lần?',
    expression: 'Diện tích tăng lên: 4 : 2 (lần)',
    steps: [
      {
        label: 'Diện tích tăng lên (lần)',
        placeholder: 'Nhập số',
        displayAnswer: '2',
        acceptedAnswers: iqIntAccepted(2, 'lần'),
      },
    ],
    hints: {
      step1: 'Chiều dài gấp 4 lần, chiều rộng giảm 2 lần ⇒ diện tích gấp 4 : 2 lần.',
      step2: 'Tính 4 : 2.',
      step3: 'Đáp số: 2 lần.',
    },
    rubricGuide: 'Diện tích hình chữ nhật tăng lên số lần là: 4 : 2 = 2 (lần).\nĐáp số: 2 lần.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b21',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 21 (tr. 13, 22)',
    difficulty: 'van_dung',
    prompt:
      'Bài 21: Cho hai số có tích bằng 8030. Tìm hai số đó biết rằng nếu bớt thừa số thứ hai đi 26 đơn vị và giữ nguyên thừa số thứ nhất thì tích giảm đi 1430 đơn vị.',
    expression: 'Thừa số thứ nhất = 1430 : 26;  Thừa số thứ hai = 8030 : Thừa số thứ nhất',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '55',
        acceptedAnswers: iqIntAccepted(55),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '146',
        acceptedAnswers: iqIntAccepted(146),
      },
    ],
    hints: {
      step1: 'Bớt thừa số thứ hai đi 26 đơn vị làm tích giảm 26 lần thừa số thứ nhất.',
      step2: 'Thừa số thứ nhất = 1430 : 26 = 55.',
      step3: 'Thừa số thứ hai = 8030 : 55 = 146.',
    },
    rubricGuide:
      'Thừa số thứ nhất là: 1430 : 26 = 55.\nThừa số thứ hai là: 8030 : 55 = 146.\nĐáp số: 55; 146.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b22',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 22 (tr. 13, 22)',
    difficulty: 'co_ban',
    prompt:
      'Bài 22: Một phép chia hết có thương là 448. Nếu tăng số bị chia lên 4 lần và tăng số chia lên 2 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 448 × 4 : 2',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '896',
        acceptedAnswers: iqIntAccepted(896),
      },
    ],
    hints: {
      step1: 'Tăng số bị chia 4 lần thì thương nhân 4; tăng số chia 2 lần thì thương chia 2.',
      step2: 'Tính 448 × 4 : 2 = 448 × 2.',
      step3: 'Đáp số: 896.',
    },
    rubricGuide: 'Thương mới là: 448 × 4 : 2 = 896.\nĐáp số: 896.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b23',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 23 (tr. 13, 22)',
    difficulty: 'co_ban',
    prompt:
      'Bài 23: Một phép chia hết có thương là 308. Nếu giữ nguyên số bị chia và tăng số chia lên 4 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 308 : 4',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '77',
        acceptedAnswers: iqIntAccepted(77),
      },
    ],
    hints: {
      step1: 'Tăng số chia lên 4 lần thì thương giảm đi 4 lần.',
      step2: 'Tính 308 : 4.',
      step3: 'Đáp số: 77.',
    },
    rubricGuide: 'Thương mới là: 308 : 4 = 77.\nĐáp số: 77.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b24',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 24 (tr. 13, 22)',
    difficulty: 'co_ban',
    prompt:
      'Bài 24: Một phép chia hết có thương là 240. Nếu giảm số bị chia 5 lần và giảm số chia 6 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 240 : 5 × 6',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '288',
        acceptedAnswers: iqIntAccepted(288),
      },
    ],
    hints: {
      step1: 'Giảm số bị chia 5 lần thì thương chia 5; giảm số chia 6 lần thì thương nhân 6.',
      step2: 'Tính 240 : 5 × 6 = 48 × 6.',
      step3: 'Đáp số: 288.',
    },
    rubricGuide: 'Thương mới là: 240 : 5 × 6 = 288.\nĐáp số: 288.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b25',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 25 (tr. 13, 22–23)',
    difficulty: 'van_dung',
    prompt:
      'Bài 25: Thừa số thứ nhất là 328. Tìm thừa số thứ hai biết rằng nếu tăng thừa số thứ hai lên 3 đơn vị thì được tích là 6560.',
    expression: 'Thừa số thứ hai = 6560 : 328 − 3',
    steps: [
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '17',
        acceptedAnswers: iqIntAccepted(17),
      },
    ],
    hints: {
      step1: 'Tìm thừa số thứ hai sau khi tăng: 6560 : 328 = 20.',
      step2: 'Bớt đi 3 đơn vị để tìm thừa số thứ hai ban đầu: 20 − 3.',
      step3: 'Đáp số: 17.',
    },
    rubricGuide: 'Thừa số thứ hai là: 6560 : 328 − 3 = 20 − 3 = 17.\nĐáp số: 17.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b26',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 26 (tr. 13, 23)',
    difficulty: 'van_dung',
    prompt:
      'Bài 26: Cho một phép chia có thương bằng 7. Tìm số bị chia biết rằng nếu ta giảm thương xuống 3 đơn vị thì số bị chia giảm 654 đơn vị.',
    expression: 'Số chia = 654 : 3;  Số bị chia = Số chia × 7',
    steps: [
      {
        label: 'Số bị chia cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '1526',
        acceptedAnswers: iqIntAccepted(1526),
      },
    ],
    hints: {
      step1: 'Giảm thương đi 3 đơn vị làm số bị chia giảm 3 lần số chia ⇒ Số chia = 654 : 3 = 218.',
      step2: 'Số bị chia = 218 × 7.',
      step3: 'Đáp số: 1526.',
    },
    rubricGuide: 'Số chia là: 654 : 3 = 218.\nSố bị chia cần tìm là: 218 × 7 = 1526.\nĐáp số: 1526.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b27',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 27 (tr. 14, 23)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 27: Biết tổng của hai số là 43, nếu ta gấp số hạng thứ nhất lên 4 lần, gấp số hạng thứ hai lên 2 lần thì tổng mới là 122. Tìm hiệu hai số.',
    expression: 'Gấp cả hai số lên 2 lần ⇒ tổng = 43 × 2 = 86;  2 lần số thứ nhất = 122 − 86',
    steps: [
      {
        label: 'Hiệu hai số là',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: iqIntAccepted(7),
      },
    ],
    hints: {
      step1: 'Nếu gấp cả hai số lên 2 lần thì tổng mới là 43 × 2 = 86.',
      step2: '2 lần số thứ nhất là 122 − 86 = 36 ⇒ Số thứ nhất là 18, số thứ hai là 43 − 18 = 25.',
      step3: 'Hiệu hai số là 25 − 18 = 7.',
    },
    rubricGuide:
      'Nếu gấp cả hai số hạng lên 2 lần thì tổng mới là: 43 × 2 = 86.\n2 lần số thứ nhất là: 122 − 86 = 36.\nSố thứ nhất là: 36 : 2 = 18.\nSố thứ hai là: 43 − 18 = 25.\nHiệu hai số là: 25 − 18 = 7.\nĐáp số: 7.',
  }),

  iqMc({
    id: 'toan_iq_cd11_b28',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 28 (tr. 14, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 28: Cho số 2568, số đó thay đổi thế nào nếu đổi chỗ chữ số 6 và chữ số 8 cho nhau?',
    options: ['Tăng thêm 18 đơn vị', 'Giảm đi 18 đơn vị', 'Tăng thêm 20 đơn vị', 'Tăng thêm 2 đơn vị'],
    correctIndex: 0,
    explanation: 'Số mới là 2586. Số mới tăng so với số cũ là: 2586 − 2568 = 18 (đơn vị).',
    hints: {
      step1: 'Đổi chỗ chữ số 6 và chữ số 8 ta được số 2586.',
      step2: 'Tính 2586 − 2568.',
      step3: 'Số đó tăng thêm 18 đơn vị.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd11_b29',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 29 (tr. 14, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 29: Nếu xóa chữ số 0 ở hàng đơn vị của một số tự nhiên thì số đó sẽ thay đổi như thế nào?',
    options: ['Giảm đi 10 lần', 'Tăng lên 10 lần', 'Giảm đi 10 đơn vị', 'Giảm đi 100 lần'],
    correctIndex: 0,
    explanation: 'Xóa chữ số 0 ở hàng đơn vị của một số tự nhiên (tận cùng bằng 0) tức là chia số đó cho 10, nên số đó giảm đi 10 lần.',
    hints: {
      step1: 'Thử với một số cụ thể như 250: xóa chữ số 0 ở hàng đơn vị được 25.',
      step2: '250 : 25 = 10.',
      step3: 'Số đó giảm đi 10 lần.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd11_b30',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 30 (tr. 14, 23)',
    difficulty: 'van_dung',
    prompt:
      'Bài 30: Khi nhân một số với 68 bạn An đã viết nhầm số 68 thành 86 nên tích tăng thêm 1890 đơn vị. Tìm tích đúng.',
    expression: 'Thừa số cần tìm = 1890 : (86 − 68);  Tích đúng = Thừa số × 68',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '7140',
        acceptedAnswers: iqIntAccepted(7140),
      },
    ],
    hints: {
      step1: 'Viết nhầm 68 thành 86 làm thừa số tăng thêm 86 − 68 = 18 đơn vị.',
      step2: 'Thừa số thứ nhất là 1890 : 18 = 105.',
      step3: 'Tích đúng là 105 × 68 = 7140.',
    },
    rubricGuide:
      'Thừa số cần tìm là: 1890 : (86 − 68) = 1890 : 18 = 105.\nTích đúng là: 105 × 68 = 7140.\nĐáp số: 7140.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b31',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 31 (tr. 14, 24)',
    difficulty: 'van_dung',
    prompt:
      'Bài 31: Khi thực hiện một phép nhân một số tự nhiên với 235, do nhầm lẫn, một học sinh đã quên viết chữ số 3 ở hàng chục thừa số thứ hai nên tích giảm đi 11 760 đơn vị. Tìm số thứ nhất.',
    expression: 'Quên chữ số 3 ⇒ 235 thành 25;  Số thứ nhất = 11 760 : (235 − 25)',
    steps: [
      {
        label: 'Số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '56',
        acceptedAnswers: iqIntAccepted(56),
      },
    ],
    hints: {
      step1: 'Quên viết chữ số 3 ở hàng chục của 235 tức là đã nhân với 25.',
      step2: 'Thừa số thứ hai giảm đi: 235 − 25 = 210.',
      step3: 'Số thứ nhất là: 11 760 : 210 = 56.',
    },
    rubricGuide:
      'Quên chữ số 3 ở hàng chục nên 235 thành 25.\nSố thứ nhất là: 11 760 : (235 − 25) = 11 760 : 210 = 56.\nĐáp số: 56.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b32',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 32 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt:
      'Bài 32: Một phép chia hết có thương bằng 5537. Nếu giữ nguyên số bị chia và gấp số chia lên 49 lần thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 5537 : 49',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '113',
        acceptedAnswers: iqIntAccepted(113),
      },
    ],
    hints: {
      step1: 'Gấp số chia lên 49 lần thì thương giảm đi 49 lần.',
      step2: 'Tính 5537 : 49.',
      step3: 'Đáp số: 113.',
    },
    rubricGuide: 'Thương mới là: 5537 : 49 = 113.\nĐáp số: 113.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b33',
    lessonId: L1,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 33 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt:
      'Bài 33: Khi thực hiện một phép nhân, lẽ ra phải nhân số 1975 với 39, bạn Huyền sơ ý viết nhầm số 1975 thành số 1957. Hỏi tích giảm đi bao nhiêu đơn vị?',
    expression: 'Tích giảm đi = (1975 − 1957) × 39',
    steps: [
      {
        label: 'Tích giảm đi (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '702',
        acceptedAnswers: iqIntAccepted(702, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Tìm hiệu giữa thừa số đúng và thừa số viết nhầm: 1975 − 1957 = 18.',
      step2: 'Tính 18 × 39.',
      step3: 'Đáp số: 702 đơn vị.',
    },
    rubricGuide: 'Tích giảm đi số đơn vị là: (1975 − 1957) × 39 = 18 × 39 = 702 (đơn vị).\nĐáp số: 702 đơn vị.',
  }),
];
