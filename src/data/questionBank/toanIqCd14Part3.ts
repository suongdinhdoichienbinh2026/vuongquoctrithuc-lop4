import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd14_d3_5';

export const TOAN_IQ_CD14_PART3_QUESTIONS: Question[] = [
  // =========================================================================
  // DẠNG 3: CHỨNG TỎ CHIA HẾT / KHÔNG CHIA HẾT (Ví dụ + Bài 1–3, tr. 7–8, 25)
  // =========================================================================
  iqMc({
    id: 'toan_iq_cd14_d3_vd1',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 3 – Ví dụ, tr. 7–8)',
    difficulty: 'nang_cao',
    prompt: 'Cho số tự nhiên A. Đổi chỗ các chữ số của A ta được số B gấp 3 lần số A. Vì sao khẳng định "B chia hết cho 27" luôn đúng?',
    options: [
      'Vì B = 3 × A nên B chia hết cho 3 ⇒ A có cùng tổng chữ số nên A chia hết cho 3 ⇒ B chia hết cho 9 ⇒ A lại chia hết cho 9 ⇒ B = 3 × A chia hết cho 27',
      'Vì mọi số có từ 3 chữ số trở lên đều chia hết cho 27',
      'Vì đổi chỗ chữ số luôn làm số tăng gấp 9 lần',
      'Vì tổng các chữ số của B gấp 3 lần tổng các chữ số của A',
    ],
    correctIndex: 0,
    explanation:
      '• B = 3 × A ⇒ B ⋮ 3.\n' +
      '• A và B có cùng tổng các chữ số nên A cũng chia hết cho 3.\n' +
      '• Vì A ⋮ 3 nên B = 3 × A ⋮ 9 ⇒ tổng chữ số của B (và của A) chia hết cho 9 ⇒ A ⋮ 9.\n' +
      '• Từ A ⋮ 9 suy ra B = 3 × A ⋮ 27.',
    hints: {
      step1: 'Đổi chỗ các chữ số không làm thay đổi tổng các chữ số của một số.',
      step2: 'Dùng chuỗi suy luận: B ⋮ 3 ⇒ A ⋮ 3 ⇒ B ⋮ 9 ⇒ A ⋮ 9 ⇒ B ⋮ 27.',
      step3: 'Chọn phương án A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d3_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 3 – Bài 1, tr. 8)',
    difficulty: 'nang_cao',
    prompt:
      'Cho bốn số tự nhiên a > b > c > d. Xét tích P = (a − b) × (a − c) × (a − d) × (b − c) × (b − d) × (c − d). Lập luận nào chứng tỏ P luôn chia hết cho 12?',
    options: [
      'Trong 4 số luôn có ít nhất hai số cùng số dư khi chia cho 3 (tạo 1 hiệu chia hết cho 3), và theo tính chẵn lẻ luôn tạo ra ít nhất hai hiệu chẵn (tích chia hết cho 4); vì 3 và 4 chỉ cùng chia hết cho 1 nên P chia hết cho 12',
      'Vì tích có 6 thừa số mà 6 chia hết cho 3',
      'Vì a, b, c, d là bốn số tự nhiên liên tiếp',
      'Vì hiệu hai số bất kì luôn là số chẵn',
    ],
    correctIndex: 0,
    explanation:
      '• Khi chia 4 số cho 3 chỉ có 3 số dư (0, 1, 2) ⇒ có ít nhất 2 số cùng số dư ⇒ hiệu của chúng chia hết cho 3 ⇒ P ⋮ 3.\n' +
      '• Xét chẵn lẻ của 4 số (4 cùng tính, hoặc 3 – 1, hoặc 2 – 2): trong mọi trường hợp đều có ít nhất 2 hiệu là số chẵn ⇒ tích hai hiệu đó chia hết cho 4 ⇒ P ⋮ 4.\n' +
      '• Do P vừa chia hết cho 3 vừa chia hết cho 4 nên P chia hết cho 12.',
    hints: {
      step1: 'Để chứng tỏ P chia hết cho 12, chứng minh P đồng thời chia hết cho 3 và cho 4.',
      step2: 'Áp dụng nguyên lí chia số dư cho 3 và xét các trường hợp chẵn – lẻ của 4 số.',
      step3: 'Chọn phương án A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d3_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 3 – Bài 2, tr. 8)',
    difficulty: 'van_dung',
    prompt: 'Không làm phép tính chia, cách biến đổi nào chứng tỏ đúng cả ba khẳng định: (a) 171 717 chia hết cho 17; (b) aa chia hết cho 11; (c) ab + ba chia hết cho 11?',
    options: [
      '171 717 = 17 × 10 101 ;   aa = 11 × a ;   ab + ba = 11 × (a + b)',
      '171 717 = 17 × 1111 ;   aa = 10 × a ;   ab + ba = 10 × (a + b)',
      '171 717 = 17 × 1001 ;   aa = 11 × a ;   ab + ba = 9 × (a + b)',
      '171 717 = 17 × 10 001 ;   aa = 11 × a ;   ab + ba = 11 × (a − b)',
    ],
    correctIndex: 0,
    explanation:
      '• a) 171 717 = 170 000 + 1700 + 17 = 17 × 10 101 chia hết cho 17.\n' +
      '• b) aa = 10 × a + a = 11 × a chia hết cho 11.\n' +
      '• c) ab + ba = (10 × a + b) + (10 × b + a) = 11 × (a + b) chia hết cho 11.',
    hints: {
      step1: 'Phân tích cấu tạo số để đặt thừa số chung 17 hoặc 11.',
      step2: '171 717 = 17 × 10 101; aa = 11 × a; ab + ba = 11 × (a + b).',
      step3: 'Chọn phương án A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd14_d3_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 3 – Bài 3, tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Cho tổng A = 10 × 10 × 10 × 10 × 10 + 71. Không thực hiện phép tính, khẳng định nào sau đây đúng?',
    options: [
      'A chia hết cho 9 vì tổng các chữ số của A là 1 + 7 + 1 = 9 chia hết cho 9',
      'A không chia hết cho 9 vì 71 không chia hết cho 9',
      'A chia hết cho 9 vì tích 5 thừa số 10 chia hết cho 9',
      'A chia 9 dư 1',
    ],
    correctIndex: 0,
    explanation: 'Ta có 10 × 10 × 10 × 10 × 10 = 100 000 ⇒ A = 100 071. Tổng các chữ số của A là 1 + 0 + 0 + 0 + 7 + 1 = 9 chia hết cho 9 nên A chia hết cho 9.',
    hints: {
      step1: '10 × 10 × 10 × 10 × 10 có 1 chữ số 1 và 5 chữ số 0 ⇒ 100 000.',
      step2: 'Cộng 71 được 100 071 có tổng chữ số 1 + 7 + 1 = 9.',
      step3: 'Chọn phương án A.',
    },
  }),

  // =========================================================================
  // DẠNG 4: BÀI TOÁN LIÊN QUAN ĐẾN CHỮ, THAY CHỮ BẰNG SỐ (Ví dụ + Bài 1–2)
  // =========================================================================
  iqMc({
    id: 'toan_iq_cd14_d4_vd1',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 4 – Ví dụ, tr. 8)',
    difficulty: 'nang_cao',
    prompt: 'Có thể thay các chữ cái bằng chữ số thích hợp (các chữ cái khác nhau thay bởi chữ số khác nhau) để được phép tính HALONG + HALONG + HALONG = TTT2006 hay không? Vì sao?',
    options: [
      'Không tìm được vì vế trái bằng 3 × HALONG chia hết cho 3, còn vế phải TTT2006 có tổng chữ số 3 × T + 8 chia 3 dư 2 nên không chia hết cho 3',
      'Có tìm được với T = 2',
      'Có tìm được với T = 3',
      'Không tìm được vì vế phải là số chẵn còn vế trái là số lẻ',
    ],
    correctIndex: 0,
    explanation:
      '• Vế trái = 3 × HALONG luôn chia hết cho 3.\n' +
      '• Vế phải TTT2006 có tổng các chữ số là 3 × T + 2 + 0 + 0 + 6 = 3 × (T + 2) + 2, chia cho 3 dư 2 nên không chia hết cho 3.\n' +
      '• Vậy không tồn tại các chữ số thỏa mãn đề bài.',
    hints: {
      step1: 'Xét tính chia hết cho 3 của cả hai vế.',
      step2: 'Vế trái gấp 3 lần một số nên chia hết cho 3; tổng chữ số vế phải là 3 × T + 8 không chia hết cho 3.',
      step3: 'Chọn phương án A.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd14_d4_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 4 – Bài 1, tr. 8)',
    difficulty: 'van_dung',
    prompt: 'Người ta viết liên tiếp các chữ cái V, I, E, T, N, A, M thành dãy VIETNAMVIETNAM... Hỏi chữ cái thứ 2017 là chữ gì?',
    expression: '2017 : 7 = 288 (dư 1) ⇒ chữ cái thứ 2017 là chữ ...',
    steps: [
      {
        label: 'Chữ cái thứ 2017',
        placeholder: 'Nhập 1 chữ cái',
        displayAnswer: 'V',
        acceptedAnswers: ['V', 'v', 'chữ V', 'Chữ V'],
      },
    ],
    hints: {
      step1: 'Mỗi nhóm chữ VIETNAM gồm 7 chữ cái lặp lại tuần hoàn.',
      step2: '2017 : 7 = 288 (dư 1).',
      step3: 'Dư 1 ứng với chữ cái đầu tiên của nhóm mới là chữ V.',
    },
    rubricGuide: '• Mỗi nhóm VIETNAM có 7 chữ cái.\n• 2017 : 7 = 288 (dư 1) ⇒ chữ cái thứ 2017 là chữ cái đầu tiên của nhóm thứ 289, tức chữ V.',
  }),

  iqMc({
    id: 'toan_iq_cd14_d4_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 4 – Bài 2, tr. 8)',
    difficulty: 'nang_cao',
    prompt: 'Người ta viết liên tiếp các chữ cái H, A, N, O, I thành dãy HANOIHANOI... bằng ba màu xanh, đỏ, vàng, mỗi tiếng một màu, bắt đầu từ tiếng HA màu xanh. Hỏi chữ cái thứ 2015 có màu gì?',
    options: ['Màu xanh', 'Màu đỏ', 'Màu vàng', 'Không xác định được'],
    correctIndex: 1,
    explanation:
      '• Mỗi nhóm HANOI gồm 5 chữ cái và 2 tiếng (HA, NOI).\n' +
      '• 2015 : 5 = 403 nhóm tròn (chữ cái thứ 2015 là chữ I cuối của nhóm thứ 403), gồm 403 × 2 = 806 tiếng.\n' +
      '• Ba màu lặp theo chu kì 3 tiếng (xanh, đỏ, vàng). Ta có 806 : 3 = 268 (dư 2) ⇒ tiếng thứ 806 mang màu thứ 2 là màu đỏ.',
    hints: {
      step1: 'Tính xem chữ cái thứ 2015 thuộc nhóm HANOI thứ mấy: 2015 : 5 = 403 (vừa hết).',
      step2: 'Số tiếng đến hết nhóm thứ 403 là 403 × 2 = 806 tiếng.',
      step3: '806 : 3 = 268 dư 2 ⇒ màu thứ 2 là màu đỏ (chọn B).',
    },
  }),

  // =========================================================================
  // DẠNG 5: BÀI TOÁN CÓ LỜI VĂN VẬN DỤNG DẤU HIỆU CHIA HẾT (Bài 1–8, tr. 8–9)
  // =========================================================================
  iqFill({
    id: 'toan_iq_cd14_d5_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 1, tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Một lớp học có nhiều hơn 25 học sinh và ít hơn 35 học sinh. Nếu xếp thành 2 hàng hoặc 5 hàng đều vừa đủ không thừa, không thiếu bạn nào. Tính số học sinh của lớp đó.',
    expression: '25 < S < 35 và S ⋮ 2, S ⋮ 5',
    steps: [
      { label: 'Số học sinh của lớp', placeholder: 'Nhập số học sinh', displayAnswer: '30', acceptedAnswers: iqIntAccepted(30, 'học sinh') },
    ],
    hints: {
      step1: 'Số học sinh chia hết cho cả 2 và 5 nên có chữ số tận cùng là 0.',
      step2: 'Trong khoảng từ 26 đến 34 chỉ có 1 số tròn chục.',
      step3: 'Lớp đó có 30 học sinh.',
    },
    rubricGuide: '• Số học sinh chia hết cho cả 2 và 5 ⇒ tận cùng bằng 0.\n• Vì 25 < S < 35 nên S = 30 (học sinh).',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 2, tr. 9)',
    difficulty: 'van_dung',
    prompt: 'Khi chia số tự nhiên B cho 32 thì dư 25, còn khi chia B cho 16 thì được thương bằng 25 và còn dư. Tìm số B.',
    expression: 'B chia 32 dư 25; B : 16 = 25 (dư ...)',
    steps: [
      { label: 'Số tự nhiên B', placeholder: 'Nhập số B', displayAnswer: '409', acceptedAnswers: iqIntAccepted(409) },
    ],
    hints: {
      step1: 'Vì 32 chia hết cho 16 nên B chia 32 dư 25 ⇒ B chia 16 sẽ dư 25 − 16 = 9.',
      step2: 'B = 16 × 25 + 9.',
      step3: 'B = 400 + 9 = 409.',
    },
    rubricGuide: '• Vì 32 = 16 × 2 nên B chia 32 dư 25 thì B chia 16 dư: 25 − 16 = 9.\n• Vậy B = 16 × 25 + 9 = 409.',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 3, tr. 9)',
    difficulty: 'nang_cao',
    prompt: 'Có một số sách lớn hơn 150 quyển và nhỏ hơn 200 quyển. Nếu xếp mỗi ngăn 10 quyển thì thiếu 1 quyển; nếu xếp mỗi ngăn một tá (12 quyển) thì thừa 9 quyển. Tính số sách đó.',
    expression: '150 < S < 200; S chia 10 dư 9 và chia 12 dư 9',
    steps: [
      { label: 'Số quyển sách', placeholder: 'Nhập số quyển', displayAnswer: '189', acceptedAnswers: iqIntAccepted(189, 'quyển') },
    ],
    hints: {
      step1: 'Xếp mỗi ngăn 10 quyển thiếu 1 quyển ⇒ chia 10 dư 9; xếp mỗi ngăn 12 quyển thừa 9 quyển ⇒ chia 12 dư 9.',
      step2: 'S − 9 chia hết cho cả 10 và 12 (tức chia hết cho 60) với 141 < S − 9 < 191.',
      step3: 'S − 9 = 180 ⇒ S = 189 quyển.',
    },
    rubricGuide: '• S chia 10 dư 9 và chia 12 dư 9 ⇒ S − 9 chia hết cho cả 10 và 12 (chia hết cho 60).\n• Với 150 < S < 200 ⇒ S − 9 = 180 ⇒ S = 189 (quyển).',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 4, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Lan có một số bút chì màu lớn hơn 25 và nhỏ hơn 45, chia hết cho 5 nhưng không chia hết cho 2. Hỏi Lan có bao nhiêu cái bút chì màu?',
    expression: '25 < S < 45; S ⋮ 5 và không ⋮ 2',
    steps: [
      { label: 'Số bút chì màu', placeholder: 'Nhập số cái', displayAnswer: '35', acceptedAnswers: iqIntAccepted(35, 'cái') },
    ],
    hints: {
      step1: 'Các số chia hết cho 5 trong khoảng 26..44 là 30; 35; 40.',
      step2: 'Số không chia hết cho 2 phải là số lẻ.',
      step3: 'Lan có 35 cái bút chì màu.',
    },
    rubricGuide: '• Các số chia hết cho 5 giữa 25 và 45 là 30; 35; 40.\n• Vì không chia hết cho 2 nên chọn số lẻ: 35 cái bút chì màu.',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 5, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Tuổi bố An năm nay là số có hai chữ số giống nhau, chia hết cho 5 nhưng không chia hết cho 2. Hỏi bố An năm nay bao nhiêu tuổi?',
    expression: 'Tuổi bố = aa (⋮ 5, không ⋮ 2)',
    steps: [
      { label: 'Tuổi bố An', placeholder: 'Nhập số tuổi', displayAnswer: '55', acceptedAnswers: iqIntAccepted(55, 'tuổi') },
    ],
    hints: {
      step1: 'Số có hai chữ số giống nhau có dạng aa (a ≠ 0).',
      step2: 'Chia hết cho 5 và không chia hết cho 2 ⇒ a = 5.',
      step3: 'Bố An năm nay 55 tuổi.',
    },
    rubricGuide: '• Số dạng aa (a ≠ 0) chia hết cho 5 và lẻ ⇒ a = 5.\n• Vậy bố An năm nay 55 tuổi.',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b6',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 6, tr. 9)',
    difficulty: 'van_dung',
    prompt: 'Số tự nhiên A chia cho 2 dư 1 và chia cho 3 dư 2. Hỏi A chia cho 6 dư mấy?',
    expression: 'A chia 2 dư 1; A chia 3 dư 2 ⇒ A chia 6 dư ...',
    steps: [
      { label: 'Số dư khi chia A cho 6', placeholder: 'Nhập số dư', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5) },
    ],
    hints: {
      step1: 'Vì 2 − 1 = 1 và 3 − 2 = 1 nên A + 1 chia hết cho cả 2 và 3.',
      step2: 'Suy ra A + 1 chia hết cho 6.',
      step3: 'Vậy A chia cho 6 dư 5.',
    },
    rubricGuide: '• A chia 2 dư 1 và chia 3 dư 2 ⇒ A + 1 chia hết cho cả 2 và 3 ⇒ A + 1 ⋮ 6.\n• Do đó A chia cho 6 dư 5.',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b7',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 7, tr. 9)',
    difficulty: 'van_dung',
    prompt: 'Một đơn vị bộ đội có không quá 100 chiến sĩ. Biết khi xếp hàng 3, hàng 4 hay hàng 5 đều vừa đủ không thừa, không thiếu. Hỏi đơn vị bộ đội đó có bao nhiêu chiến sĩ?',
    expression: '0 < S ≤ 100 và S ⋮ 3, 4, 5',
    steps: [
      { label: 'Số chiến sĩ', placeholder: 'Nhập số chiến sĩ', displayAnswer: '60', acceptedAnswers: iqIntAccepted(60, 'chiến sĩ') },
    ],
    hints: {
      step1: 'Số chiến sĩ khác 0 chia hết cho cả 3, 4 và 5.',
      step2: 'Số nhỏ nhất chia hết cho 3, 4, 5 là 3 × 4 × 5 = 60.',
      step3: 'Vì không quá 100 chiến sĩ nên đơn vị có 60 chiến sĩ.',
    },
    rubricGuide: '• Số chiến sĩ chia hết cho cả 3, 4 và 5 ⇒ chia hết cho 60.\n• Do không quá 100 nên đơn vị có 60 chiến sĩ.',
  }),

  iqFill({
    id: 'toan_iq_cd14_d5_b8',
    lessonId: L,
    sourceRef: 'Chuyên đề 14 (Dạng 5 – Bài 8, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Bác Mai thu hoạch được nhiều hơn 30 kg và ít hơn 50 kg lạc. Nếu đóng vào các túi 5 kg hoặc các túi 3 kg thì đều vừa đủ. Hỏi bác Mai thu hoạch được bao nhiêu ki-lô-gam lạc?',
    expression: '30 < S < 50 và S ⋮ 3, S ⋮ 5',
    steps: [
      { label: 'Số ki-lô-gam lạc', placeholder: 'Nhập số kg', displayAnswer: '45', acceptedAnswers: iqIntAccepted(45, 'kg') },
    ],
    hints: {
      step1: 'Các số chia hết cho 5 trong khoảng 31..49 là 35; 40; 45.',
      step2: 'Kiểm tra số nào chia hết cho 3: 3 + 5 = 8; 4 + 0 = 4; 4 + 5 = 9 (chia hết cho 3).',
      step3: 'Bác Mai thu được 45 kg lạc.',
    },
    rubricGuide: '• Các số chia hết cho 5 giữa 30 và 50 là 35; 40; 45.\n• Trong đó chỉ có 45 chia hết cho 3 ⇒ bác Mai thu được 45 kg lạc.',
  }),
];
