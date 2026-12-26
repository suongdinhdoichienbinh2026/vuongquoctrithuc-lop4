import { Question } from '../../types/curriculum';
import { clFill, clIntAccepted, clMc, clWordProblem } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 6: Chủ đề 11 (Bài 149 → Bài 166) & Chủ đề 12 (Bài 167 → Bài 184) — 36 bài.
 */
export const TOAN_CHON_LOC_PART6_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 11: TỔNG – HIỆU – TỈ, GIẢ THIẾT TẠM (Bài 149 → Bài 166)
  // =========================================================================
  clFill({
    id: 'toan_cl_b149',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt:
      'Bài 149: Trung bình cộng của 3 số là 25. Biết số thứ nhất là 20 và số thứ hai là 30. Tìm số thứ ba.',
    expression: 'TBC của 3 số = 25; số thứ nhất = 20; số thứ hai = 30 ⇒ Số thứ ba = ?',
    steps: [
      {
        label: 'Số thứ ba',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: clIntAccepted(25),
      },
    ],
    hints: {
      step1: 'Tìm tổng của 3 số bằng cách lấy trung bình cộng nhân với 3.',
      step2: 'Tổng 3 số = 25 × 3 = 75. Lấy 75 trừ đi tổng hai số đã biết (20 + 30).',
      step3:
        '• Tổng của ba số là: 25 × 3 = 75.\n• Số thứ ba là: 75 − 20 − 30 = 25.\nĐáp số: 25.',
    },
    rubricGuide: 'Đáp số: 25 (25 × 3 − 20 − 30 = 25).',
  }),

  clFill({
    id: 'toan_cl_b150',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt:
      'Bài 150: Tìm 3 số biết tổng của chúng bằng 180 và 3 số đó tỉ lệ với 1 : 2 : 6 (số thứ hai gấp 2 lần số thứ nhất, số thứ ba gấp 6 lần số thứ nhất).',
    expression: 'Tổng 3 số = 180; tỉ lệ 1 : 2 : 6',
    steps: [
      {
        label: 'Số thứ nhất',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20),
      },
      {
        label: 'Số thứ hai',
        placeholder: 'Nhập số',
        displayAnswer: '40',
        acceptedAnswers: clIntAccepted(40),
      },
      {
        label: 'Số thứ ba',
        placeholder: 'Nhập số',
        displayAnswer: '120',
        acceptedAnswers: clIntAccepted(120),
      },
    ],
    hints: {
      step1: 'Tính tổng số phần bằng nhau: 1 + 2 + 6 = 9 (phần).',
      step2: 'Giá trị 1 phần là 180 : 9 = 20 ⇒ tính lần lượt 3 số.',
      step3:
        '• Tổng số phần bằng nhau: 1 + 2 + 6 = 9 (phần).\n• Số thứ nhất (1 phần): 180 : 9 = 20.\n• Số thứ hai (2 phần): 20 × 2 = 40.\n• Số thứ ba (6 phần): 20 × 6 = 120.\nĐáp số: 20; 40; 120.',
    },
    rubricGuide: 'Đáp số: 20; 40; 120.',
  }),

  clWordProblem({
    id: 'toan_cl_b151',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt: 'Bài 151: Giải bài toán Tìm hai số khi biết tổng và hiệu:',
    problemText:
      'Tổng số tuổi của mẹ và con hiện nay là 38 tuổi. Biết mẹ hơn con 18 tuổi. Tính tuổi của mẹ hiện nay.',
    steps: [
      {
        stepTitle: 'Bước 1: Tính tuổi của mẹ hiện nay',
        statementOptions: [
          'Tuổi của mẹ hiện nay là:',
          'Tuổi của con hiện nay là:',
          'Tổng tuổi mẹ và con sau 2 năm là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '(38 + 18) : 2',
        acceptedExpressions: ['(38 + 18) : 2', '(38+18):2', '(38 + 18) / 2'],
        displayResult: '28',
        acceptedResults: clIntAccepted(28),
        unit: 'tuổi',
      },
      {
        stepTitle: 'Bước 2: Tính tuổi của con hiện nay',
        statementOptions: [
          'Tuổi của con hiện nay là:',
          'Hiệu tuổi mẹ và con là:',
          'Hai lần tuổi con là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '28 − 18',
        acceptedExpressions: ['28 − 18', '28 - 18', '38 − 28', '38 - 28', '(38 - 18) : 2'],
        displayResult: '10',
        acceptedResults: clIntAccepted(10),
        unit: 'tuổi',
      },
    ],
    finalAnswerLabel: 'Đáp số (tuổi mẹ)',
    displayFinalAnswer: '28',
    acceptedFinalAnswers: clIntAccepted(28, 'tuổi'),
    finalAnswerUnit: 'tuổi',
    hints: {
      step1: 'Bài toán tổng – hiệu: Tổng = 38, Hiệu = 18.',
      step2: 'Số lớn = (Tổng + Hiệu) : 2; Số bé = Số lớn − Hiệu.',
      step3:
        '• Tuổi mẹ là: (38 + 18) : 2 = 28 (tuổi).\n• Tuổi con là: 28 − 18 = 10 (tuổi).\nĐáp số: Mẹ 28 tuổi; con 10 tuổi.',
    },
    rubricGuide: 'Đáp số: Mẹ 28 tuổi, con 10 tuổi.',
  }),

  clFill({
    id: 'toan_cl_b152',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt:
      'Bài 152: Trung bình cộng của 5 số là 12. Nếu bỏ đi một số thì trung bình cộng của 4 số còn lại là 10. Tìm số đã bị bỏ đi.',
    expression: 'TBC 5 số = 12; TBC 4 số còn lại = 10 ⇒ Số bị bỏ đi = ?',
    steps: [
      {
        label: 'Số bị bỏ đi',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20),
      },
    ],
    hints: {
      step1: 'Tính tổng của 5 số ban đầu (5 × 12) và tổng của 4 số còn lại (4 × 10).',
      step2: 'Hiệu hai tổng chính là số bị bỏ đi!',
      step3:
        '• Tổng 5 số ban đầu: 12 × 5 = 60.\n• Tổng 4 số còn lại: 10 × 4 = 40.\n• Số đã bị bỏ đi là: 60 − 40 = 20.\nĐáp số: 20.',
    },
    rubricGuide: 'Đáp số: 20 (60 − 40 = 20).',
  }),

  clFill({
    id: 'toan_cl_b153',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 153: Tổng của hai số là 2026. Biết rằng nếu lấy số lớn chia cho số bé thì được thương là 4 và dư 1. Tìm hai số đó.',
    expression: 'Tổng = 2026; Số lớn = 4 × Số bé + 1',
    steps: [
      {
        label: 'Số bé',
        placeholder: 'Nhập số',
        displayAnswer: '405',
        acceptedAnswers: clIntAccepted(405),
      },
      {
        label: 'Số lớn',
        placeholder: 'Nhập số',
        displayAnswer: '1621',
        acceptedAnswers: clIntAccepted(1621),
      },
    ],
    hints: {
      step1: 'Bớt đi 1 ở số lớn thì số lớn gấp đúng 4 lần số bé, lúc đó tổng mới là 2026 − 1 = 2025.',
      step2: 'Tổng số phần bằng nhau: 4 + 1 = 5 phần ⇒ số bé = 2025 : 5.',
      step3:
        '• Nếu giảm số lớn đi 1 đơn vị thì số lớn gấp 4 lần số bé và tổng mới là: 2026 − 1 = 2025.\n• Tổng số phần bằng nhau: 4 + 1 = 5 (phần).\n• Số bé là: 2025 : 5 = 405.\n• Số lớn là: 2026 − 405 = 1621 (thử lại: 405 × 4 + 1 = 1621).\nĐáp số: 405 và 1621.',
    },
    rubricGuide: 'Đáp số: 405 và 1621.',
  }),

  clFill({
    id: 'toan_cl_b154',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 154: Một tấm vải được cắt làm hai lần: lần đầu cắt đi 2/5 tấm vải, lần sau cắt đi 1/3 số vải còn lại thì cuối cùng còn lại 12 m vải. Hỏi ban đầu tấm vải dài bao nhiêu mét?',
    expression: 'Cắt 2/5 tấm vải, rồi cắt 1/3 phần còn lại ⇒ còn 12 m. Ban đầu = ? m',
    steps: [
      {
        label: 'Chiều dài tấm vải ban đầu (m)',
        placeholder: 'Nhập số',
        displayAnswer: '30',
        acceptedAnswers: clIntAccepted(30, 'm'),
      },
    ],
    hints: {
      step1: 'Tính ngược từ cuối (hoặc tìm phân số chỉ 12 m vải so với cả tấm vải)!',
      step2: 'Sau lần 1 còn 1 − 2/5 = 3/5 tấm vải. Lần 2 cắt 1/3 phần còn lại nên còn lại 2/3 của 3/5, tức 2/3 × 3/5 = 2/5 tấm vải!',
      step3:
        '• Sau lần đầu cắt 2/5 tấm vải, phần còn lại bằng: 1 − 2/5 = 3/5 (tấm vải).\n• Lần sau cắt 1/3 số vải còn lại nên số vải còn lại sau lần hai bằng 2/3 của 3/5, tức là: 2/3 × 3/5 = 2/5 (tấm vải).\n• 2/5 tấm vải ứng với 12 m ⇒ cả tấm vải dài: 12 : 2 × 5 = 30 (m).\nĐáp số: 30 m.',
    },
    rubricGuide: 'Đáp số: 30 m (phần còn lại chiếm 2/5 tấm vải = 12 m ⇒ 30 m).',
  }),

  clFill({
    id: 'toan_cl_b155',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt:
      'Bài 155: Có ba thùng nước A, B, C chứa tổng cộng 60 lít nước. Biết thùng A nhiều hơn thùng B là 5 lít và thùng B nhiều hơn thùng C là 5 lít. Tính số lít nước ở mỗi thùng.',
    expression: 'A + B + C = 60 lít; A − B = 5 lít; B − C = 5 lít',
    steps: [
      {
        label: 'Thùng A (lít)',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: clIntAccepted(25, 'lít'),
      },
      {
        label: 'Thùng B (lít)',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20, 'lít'),
      },
      {
        label: 'Thùng C (lít)',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: clIntAccepted(15, 'lít'),
      },
    ],
    hints: {
      step1: 'Chuyển 5 lít từ thùng A sang thùng C thì cả ba thùng đều bằng thùng B!',
      step2: 'Do đó số nước thùng B bằng trung bình cộng 3 thùng: 60 : 3 = 20 lít!',
      step3:
        '• Vì A = B + 5 và C = B − 5 nên A + B + C = 3 × B = 60 ⇒ Thùng B có: 60 : 3 = 20 (lít).\n• Thùng A có: 20 + 5 = 25 (lít).\n• Thùng C có: 20 − 5 = 15 (lít).\nĐáp số: Thùng A: 25 lít; Thùng B: 20 lít; Thùng C: 15 lít.',
    },
    rubricGuide: 'Đáp số: A = 25 lít; B = 20 lít; C = 15 lít.',
  }),

  clFill({
    id: 'toan_cl_b156',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 156: An và Bình có tất cả 80 viên bi. Biết rằng 1/3 số bi của An bằng 1/2 số bi của Bình. Tính số bi của mỗi bạn.',
    expression: 'An + Bình = 80 viên; 1/3 số bi An = 1/2 số bi Bình',
    steps: [
      {
        label: 'Số bi của An (viên)',
        placeholder: 'Nhập số',
        displayAnswer: '48',
        acceptedAnswers: clIntAccepted(48, 'viên'),
      },
      {
        label: 'Số bi của Bình (viên)',
        placeholder: 'Nhập số',
        displayAnswer: '32',
        acceptedAnswers: clIntAccepted(32, 'viên'),
      },
    ],
    hints: {
      step1: 'Vì 1/3 số bi của An bằng 1/2 số bi của Bình nên số bi của An gồm 3 phần bằng nhau và số bi của Bình gồm 2 phần như thế!',
      step2: 'Tổng số phần: 3 + 2 = 5 phần ứng với 80 viên ⇒ 1 phần = 16 viên.',
      step3:
        '• Tỉ số giữa số bi của An và số bi của Bình là 3/2 (An 3 phần, Bình 2 phần).\n• Tổng số phần bằng nhau: 3 + 2 = 5 (phần).\n• Số bi của An là: 80 : 5 × 3 = 48 (viên).\n• Số bi của Bình là: 80 − 48 = 32 (viên).\nĐáp số: An: 48 viên bi; Bình: 32 viên bi.',
    },
    rubricGuide: 'Đáp số: An 48 viên; Bình 32 viên.',
  }),

  clFill({
    id: 'toan_cl_b157',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt:
      'Bài 157: Có 5 công nhân cùng làm một công việc thì hoàn thành trong 12 ngày (năng suất mỗi người như nhau). Hỏi nếu có 6 công nhân cùng làm công việc đó thì hoàn thành trong bao nhiêu ngày?',
    expression: '5 công nhân → 12 ngày ⇒ 6 công nhân → ? ngày',
    steps: [
      {
        label: 'Số ngày hoàn thành',
        placeholder: 'Nhập số',
        displayAnswer: '10',
        acceptedAnswers: clIntAccepted(10, 'ngày'),
      },
    ],
    hints: {
      step1: 'Tính tổng số ngày công (công việc cho 1 người làm): 5 × 12 = 60 (ngày công).',
      step2: 'Chia tổng số ngày công cho 6 công nhân: 60 : 6.',
      step3:
        '• 1 công nhân làm xong công việc đó hết số ngày là: 12 × 5 = 60 (ngày).\n• 6 công nhân cùng làm sẽ xong trong số ngày là: 60 : 6 = 10 (ngày).\nĐáp số: 10 ngày.',
    },
    rubricGuide: 'Đáp số: 10 ngày (5 × 12 : 6 = 10).',
  }),

  clFill({
    id: 'toan_cl_b158',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 158: Vòi thứ nhất chảy một mình đầy bể trong 6 giờ. Vòi thứ hai chảy một mình đầy bể trong 12 giờ. Hỏi nếu mở đồng thời cả hai vòi cùng lúc thì sau bao nhiêu giờ bể đầy nước?',
    expression: 'Vòi 1: 6 giờ đầy; Vòi 2: 12 giờ đầy ⇒ Mở cả 2 vòi: ? giờ đầy',
    steps: [
      {
        label: 'Thời gian bể đầy (giờ)',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: clIntAccepted(4, 'giờ'),
      },
    ],
    hints: {
      step1: 'Trong 1 giờ, vòi 1 chảy được 1/6 bể, vòi 2 chảy được 1/12 bể.',
      step2: 'Cả hai vòi trong 1 giờ chảy được: 1/6 + 1/12 = 3/12 = 1/4 bể!',
      step3:
        '• Trong 1 giờ vòi 1 chảy được 1/6 bể; vòi 2 chảy được 1/12 bể.\n• Mở cả hai vòi trong 1 giờ chảy được: 1/6 + 1/12 = 2/12 + 1/12 = 3/12 = 1/4 (bể).\n• Thời gian để cả hai vòi chảy đầy bể là: 1 : 1/4 = 4 (giờ).\nĐáp số: 4 giờ.',
    },
    rubricGuide: 'Đáp số: 4 giờ (1/6 + 1/12 = 1/4 bể/giờ ⇒ 4 giờ).',
  }),

  clFill({
    id: 'toan_cl_b159',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 159: Số bi của An bằng 2/3 số bi của Bình. Nếu Bình cho An 6 viên bi thì số bi của hai bạn bằng nhau. Tính số bi lúc đầu của mỗi bạn.',
    expression: 'An = 2/3 Bình; Bình − 6 = An + 6 ⇒ Tìm số bi ban đầu',
    steps: [
      {
        label: 'Số bi lúc đầu của An (viên)',
        placeholder: 'Nhập số',
        displayAnswer: '24',
        acceptedAnswers: clIntAccepted(24, 'viên'),
      },
      {
        label: 'Số bi lúc đầu của Bình (viên)',
        placeholder: 'Nhập số',
        displayAnswer: '36',
        acceptedAnswers: clIntAccepted(36, 'viên'),
      },
    ],
    hints: {
      step1: 'Nếu Bình cho An 6 viên bi thì hai bạn bằng nhau ⇒ lúc đầu Bình nhiều hơn An bao nhiêu viên? (6 × 2 = 12 viên!).',
      step2: 'Đây là bài toán Hiệu – Tỉ: Hiệu = 12 viên, tỉ số 2/3 ⇒ 1 phần = 12 viên.',
      step3:
        '• Lúc đầu Bình nhiều hơn An số bi là: 6 × 2 = 12 (viên).\n• Hiệu số phần bằng nhau: 3 − 2 = 1 (phần), ứng với 12 viên.\n• Số bi lúc đầu của An: 12 × 2 = 24 (viên).\n• Số bi lúc đầu của Bình: 12 × 3 = 36 (viên).\nĐáp số: An: 24 viên; Bình: 36 viên.',
    },
    rubricGuide: 'Đáp số: An 24 viên; Bình 36 viên.',
  }),

  clWordProblem({
    id: 'toan_cl_b160',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt: 'Bài 160: Giải bài toán về hình chữ nhật có lời văn:',
    problemText:
      'Một hình chữ nhật có chiều dài gấp 3 lần chiều rộng. Nếu bớt chiều dài đi 6 m và tăng chiều rộng thêm 6 m thì hình chữ nhật trở thành hình vuông. Tính diện tích hình chữ nhật ban đầu.',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm hiệu giữa chiều dài và chiều rộng ban đầu',
        statementOptions: [
          'Chiều dài hơn chiều rộng ban đầu là:',
          'Nửa chu vi hình chữ nhật là:',
          'Tổng chiều dài và chiều rộng là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '6 + 6',
        acceptedExpressions: ['6 + 6', '6+6', '6 × 2', '6*2'],
        displayResult: '12',
        acceptedResults: clIntAccepted(12),
        unit: 'm',
      },
      {
        stepTitle: 'Bước 2: Tìm chiều rộng ban đầu (dài gấp 3 lần rộng)',
        statementOptions: [
          'Chiều rộng hình chữ nhật ban đầu là:',
          'Chiều dài hình chữ nhật ban đầu là:',
          'Cạnh hình vuông mới là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '12 : (3 − 1)',
        acceptedExpressions: ['12 : (3 − 1)', '12 : (3 - 1)', '12 : 2', '12/2'],
        displayResult: '6',
        acceptedResults: clIntAccepted(6),
        unit: 'm',
      },
      {
        stepTitle: 'Bước 3: Tính diện tích hình chữ nhật ban đầu (dài = 6 × 3 = 18 m)',
        statementOptions: [
          'Diện tích hình chữ nhật ban đầu là:',
          'Chu vi hình chữ nhật ban đầu là:',
          'Diện tích hình vuông mới là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '18 × 6',
        acceptedExpressions: ['18 × 6', '18*6', '6 × 18', '6*18'],
        displayResult: '108',
        acceptedResults: clIntAccepted(108),
        unit: 'm²',
      },
    ],
    displayFinalAnswer: '108',
    acceptedFinalAnswers: clIntAccepted(108, 'm²'),
    finalAnswerUnit: 'm²',
    hints: {
      step1: 'Bớt dài 6 m, thêm rộng 6 m thì dài = rộng ⇒ ban đầu dài hơn rộng 6 + 6 = 12 m.',
      step2: 'Dài gấp 3 lần rộng nên hiệu 12 m ứng với 3 − 1 = 2 phần ⇒ rộng = 6 m, dài = 18 m.',
      step3:
        '• Chiều dài hơn chiều rộng ban đầu là: 6 + 6 = 12 (m).\n• Chiều rộng ban đầu là: 12 : (3 − 1) = 6 (m).\n• Chiều dài ban đầu là: 6 × 3 = 18 (m).\n• Diện tích hình chữ nhật ban đầu: 18 × 6 = 108 (m²).\nĐáp số: 108 m².',
    },
    rubricGuide: 'Đáp số: 108 m² (rộng 6 m, dài 18 m).',
  }),

  clFill({
    id: 'toan_cl_b161',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 161: Thùng A có nhiều hơn thùng B là 30 lít dầu. Nếu rót 6 lít dầu từ thùng A sang thùng B thì số dầu ở thùng A gấp đôi số dầu ở thùng B. Hỏi lúc đầu mỗi thùng có bao nhiêu lít dầu?',
    expression: 'A − B = 30 lít; rót 6 lít từ A sang B thì A mới = 2 × B mới',
    steps: [
      {
        label: 'Số dầu lúc đầu ở thùng A (lít)',
        placeholder: 'Nhập số',
        displayAnswer: '42',
        acceptedAnswers: clIntAccepted(42, 'lít'),
      },
      {
        label: 'Số dầu lúc đầu ở thùng B (lít)',
        placeholder: 'Nhập số',
        displayAnswer: '12',
        acceptedAnswers: clIntAccepted(12, 'lít'),
      },
    ],
    hints: {
      step1: 'Khi rót 6 lít từ thùng nhiều (A) sang thùng ít (B), hiệu giữa hai thùng giảm đi 6 × 2 = 12 lít!',
      step2: 'Hiệu mới: 30 − 12 = 18 lít. Lúc sau A gấp 2 lần B ⇒ 1 phần = 18 lít (chính là số dầu lúc sau của thùng B)!',
      step3:
        '• Sau khi rót 6 lít từ A sang B, thùng A còn nhiều hơn thùng B là: 30 − 6 × 2 = 18 (lít).\n• Lúc sau thùng A gấp 2 lần thùng B nên số dầu lúc sau của thùng B là: 18 : (2 − 1) = 18 (lít).\n• Lúc đầu thùng B có: 18 − 6 = 12 (lít).\n• Lúc đầu thùng A có: 12 + 30 = 42 (lít).\nĐáp số: Thùng A: 42 lít; Thùng B: 12 lít.',
    },
    rubricGuide: 'Đáp số: Thùng A: 42 lít; Thùng B: 12 lít.',
  }),

  clFill({
    id: 'toan_cl_b162',
    lessonId: 'toan_cl_cd11',
    difficulty: 'nang_cao',
    prompt:
      'Bài 162: Lúc đầu số bi của Bình gấp 3 lần số bi của An. Nếu Bình cho An 12 viên bi thì số bi của Bình còn gấp 2 lần số bi của An. Hỏi lúc đầu mỗi bạn có bao nhiêu viên bi?',
    expression: 'Bình = 3 × An; Bình − 12 = 2 × (An + 12) ⇒ Tìm số bi ban đầu',
    steps: [
      {
        label: 'Số bi lúc đầu của An (viên)',
        placeholder: 'Nhập số',
        displayAnswer: '36',
        acceptedAnswers: clIntAccepted(36, 'viên'),
      },
      {
        label: 'Số bi lúc đầu của Bình (viên)',
        placeholder: 'Nhập số',
        displayAnswer: '108',
        acceptedAnswers: clIntAccepted(108, 'viên'),
      },
    ],
    hints: {
      step1: 'Khi Bình cho An 12 viên bi thì TỔNG SỐ BI của hai bạn KHÔNG ĐỔI!',
      step2: 'So sánh tỉ lệ của An so với tổng: lúc đầu An = 1/4 tổng; lúc sau An = 1/3 tổng ⇒ 12 viên ứng với 1/3 − 1/4 = 1/12 tổng!',
      step3:
        '• Tổng số bi của hai bạn không đổi khi cho nhau.\n• Lúc đầu: số bi của An bằng 1/(1 + 3) = 1/4 tổng số bi.\n• Lúc sau: số bi của An bằng 1/(1 + 2) = 1/3 tổng số bi.\n• 12 viên bi ứng với phân số: 1/3 − 1/4 = 1/12 (tổng số bi).\n• Tổng số bi của hai bạn là: 12 × 12 = 144 (viên).\n• Lúc đầu An có: 144 : 4 = 36 (viên); Bình có: 36 × 3 = 108 (viên).\nĐáp số: An: 36 viên; Bình: 108 viên.',
    },
    rubricGuide: 'Đáp số: An 36 viên; Bình 108 viên.',
  }),

  clFill({
    id: 'toan_cl_b163',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 163: Có ba rổ trứng A, B, C. Người ta chuyển 5 quả trứng từ rổ A sang rổ B, sau đó lại chuyển 8 quả trứng từ rổ B sang rổ C thì lúc này cả ba rổ đều có đúng 30 quả trứng. Hỏi lúc đầu mỗi rổ có bao nhiêu quả trứng?',
    expression: 'A − 5 → B + 5 − 8 → C + 8 đều bằng 30 quả ⇒ Tính ngược',
    steps: [
      {
        label: 'Rổ A lúc đầu (quả)',
        placeholder: 'Nhập số',
        displayAnswer: '35',
        acceptedAnswers: clIntAccepted(35, 'quả'),
      },
      {
        label: 'Rổ B lúc đầu (quả)',
        placeholder: 'Nhập số',
        displayAnswer: '33',
        acceptedAnswers: clIntAccepted(33, 'quả'),
      },
      {
        label: 'Rổ C lúc đầu (quả)',
        placeholder: 'Nhập số',
        displayAnswer: '22',
        acceptedAnswers: clIntAccepted(22, 'quả'),
      },
    ],
    hints: {
      step1: 'Dùng phương pháp tính ngược từ cuối: hoàn tác lần chuyển 8 quả (từ B sang C), rồi hoàn tác lần chuyển 5 quả (từ A sang B).',
      step2: 'Trước khi chuyển 8 quả từ B sang C: A = 30, B = 30 + 8 = 38, C = 30 − 8 = 22.',
      step3:
        '• Lúc cuối: A = 30; B = 30; C = 30.\n• Trước khi chuyển 8 quả từ B sang C: A = 30; B = 30 + 8 = 38; C = 30 − 8 = 22.\n• Trước khi chuyển 5 quả từ A sang B (lúc đầu): A = 30 + 5 = 35; B = 38 − 5 = 33; C = 22.\nĐáp số: Rổ A: 35 quả; Rổ B: 33 quả; Rổ C: 22 quả.',
    },
    rubricGuide: 'Đáp số: A = 35 quả; B = 33 quả; C = 22 quả.',
  }),

  clFill({
    id: 'toan_cl_b164',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 164: Tổng của hai số tự nhiên bằng 2024. Biết rằng nếu viết thêm chữ số 0 vào bên phải số bé thì được số lớn. Tìm hai số đó.',
    expression: 'Tổng = 2024; Số lớn = 10 × Số bé',
    steps: [
      {
        label: 'Số bé',
        placeholder: 'Nhập số',
        displayAnswer: '184',
        acceptedAnswers: clIntAccepted(184),
      },
      {
        label: 'Số lớn',
        placeholder: 'Nhập số',
        displayAnswer: '1840',
        acceptedAnswers: clIntAccepted(1840),
      },
    ],
    hints: {
      step1: 'Viết thêm chữ số 0 vào bên phải một số tự nhiên thì số đó tăng gấp 10 lần!',
      step2: 'Bài toán Tổng – Tỉ: Tổng = 2024, tỉ số 10 : 1 ⇒ tổng số phần = 11 phần.',
      step3:
        '• Vì viết thêm chữ số 0 vào bên phải số bé được số lớn nên số lớn gấp 10 lần số bé.\n• Tổng số phần bằng nhau: 10 + 1 = 11 (phần).\n• Số bé là: 2024 : 11 = 184.\n• Số lớn là: 184 × 10 = 1840.\nĐáp số: 184 và 1840.',
    },
    rubricGuide: 'Đáp số: 184 và 1840 (184 + 1840 = 2024).',
  }),

  clFill({
    id: 'toan_cl_b165',
    lessonId: 'toan_cl_cd11',
    difficulty: 'van_dung',
    prompt:
      'Bài 165: Mua 5 quyển vở và 3 chiếc bút hết 72 nghìn đồng. Mua 3 quyển vở và 5 chiếc bút cùng loại hết 56 nghìn đồng. Tính giá tiền 1 quyển vở và 1 chiếc bút.',
    expression: '5 vở + 3 bút = 72 nghìn; 3 vở + 5 bút = 56 nghìn',
    steps: [
      {
        label: 'Giá 1 quyển vở (nghìn đồng)',
        placeholder: 'Nhập số',
        displayAnswer: '12',
        acceptedAnswers: clIntAccepted(12, 'nghìn đồng'),
      },
      {
        label: 'Giá 1 chiếc bút (nghìn đồng)',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: clIntAccepted(4, 'nghìn đồng'),
      },
    ],
    hints: {
      step1: 'Cộng cả hai lần mua lại: 8 quyển vở + 8 chiếc bút = 72 + 56 = 128 nghìn ⇒ tìm giá (1 vở + 1 bút)!',
      step2: 'Trừ hai lần mua cho nhau: 2 quyển vở − 2 chiếc bút = 72 − 56 = 16 nghìn ⇒ tìm hiệu (1 vở − 1 bút)!',
      step3:
        '• Cộng hai lần mua: 8 vở + 8 bút = 72 + 56 = 128 (nghìn) ⇒ 1 vở + 1 bút = 128 : 8 = 16 (nghìn đồng).\n• Trừ hai lần mua: 2 vở − 2 bút = 72 − 56 = 16 (nghìn) ⇒ 1 vở − 1 bút = 16 : 2 = 8 (nghìn đồng).\n• Giá 1 quyển vở: (16 + 8) : 2 = 12 (nghìn đồng).\n• Giá 1 chiếc bút: 16 − 12 = 4 (nghìn đồng).\nĐáp số: Vở: 12 nghìn đồng; Bút: 4 nghìn đồng.',
    },
    rubricGuide: 'Đáp số: 1 quyển vở: 12 nghìn đồng; 1 chiếc bút: 4 nghìn đồng.',
  }),

  clFill({
    id: 'toan_cl_b166',
    lessonId: 'toan_cl_cd11',
    difficulty: 'co_ban',
    prompt:
      'Bài 166: Lớp 4A có 40 học sinh, điểm trung bình môn Toán của cả lớp là 7 điểm. Biết trong lớp có 20 bạn nam và điểm trung bình môn Toán của các bạn nam là 6 điểm. Tính điểm trung bình môn Toán của các bạn nữ.',
    expression: '40 HS (ĐTB 7); 20 nam (ĐTB 6) ⇒ ĐTB của 20 nữ = ?',
    steps: [
      {
        label: 'Điểm trung bình của các bạn nữ',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8, 'điểm'),
      },
    ],
    hints: {
      step1: 'Tính tổng số điểm của cả lớp (40 × 7) và tổng số điểm của 20 bạn nam (20 × 6).',
      step2: 'Số bạn nữ là 40 − 20 = 20 bạn; lấy tổng điểm của các bạn nữ chia cho 20!',
      step3:
        '• Tổng số điểm cả lớp: 40 × 7 = 280 (điểm).\n• Tổng số điểm của 20 bạn nam: 20 × 6 = 120 (điểm).\n• Tổng số điểm của 20 bạn nữ: 280 − 120 = 160 (điểm).\n• Điểm trung bình của các bạn nữ: 160 : 20 = 8 (điểm).\nĐáp số: 8 điểm.',
    },
    rubricGuide: 'Đáp số: 8 điểm ((280 − 120) : 20 = 8).',
  }),

  // =========================================================================
  // CHỦ ĐỀ 12: HÌNH HỌC – CHU VI, DIỆN TÍCH, CẮT GHÉP (Bài 167 → Bài 184)
  // =========================================================================
  clFill({
    id: 'toan_cl_b167',
    lessonId: 'toan_cl_cd12',
    difficulty: 'co_ban',
    prompt:
      'Bài 167: Từ một tấm bìa hình chữ nhật có kích thước 100 cm × 60 cm, người ta cắt thành các miếng hình chữ nhật nhỏ kích thước 20 cm × 15 cm. Hỏi cắt được nhiều nhất bao nhiêu miếng bìa như vậy?',
    expression: 'Tấm bìa 100 cm × 60 cm cắt thành các miếng 20 cm × 15 cm',
    steps: [
      {
        label: 'Số miếng bìa cắt được',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20, 'miếng'),
      },
    ],
    hints: {
      step1: 'Kiểm tra phép chia theo từng cạnh: 100 chia hết cho 20 (= 5) và 60 chia hết cho 15 (= 4)!',
      step2: 'Số miếng cắt được là 5 × 4 = 20 miếng (vừa khít không thừa mảnh nào!).',
      step3:
        '• Theo chiều dài 100 cm cắt được: 100 : 20 = 5 (đoạn).\n• Theo chiều rộng 60 cm cắt được: 60 : 15 = 4 (đoạn).\n• Tổng số miếng bìa cắt được là: 5 × 4 = 20 (miếng).\nĐáp số: 20 miếng.',
    },
    rubricGuide: 'Đáp số: 20 miếng (5 × 4 = 20).',
  }),

  clFill({
    id: 'toan_cl_b168',
    lessonId: 'toan_cl_cd12',
    difficulty: 'co_ban',
    prompt:
      'Bài 168: Một hình thoi có tổng độ dài hai đường chéo là 20 cm và hiệu độ dài hai đường chéo là 4 cm. Tính diện tích hình thoi đó.',
    expression: 'Hình thoi: d₁ + d₂ = 20 cm; d₁ − d₂ = 4 cm ⇒ S = ? cm²',
    steps: [
      {
        label: 'Diện tích hình thoi (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '48',
        acceptedAnswers: clIntAccepted(48, 'cm²'),
      },
    ],
    hints: {
      step1: 'Tìm độ dài hai đường chéo bằng bài toán Tổng – Hiệu: (20 + 4) : 2 và (20 − 4) : 2.',
      step2: 'Áp dụng công thức diện tích hình thoi: S = (d₁ × d₂) : 2.',
      step3:
        '• Đường chéo lớn: (20 + 4) : 2 = 12 (cm).\n• Đường chéo bé: 20 − 12 = 8 (cm).\n• Diện tích hình thoi: (12 × 8) : 2 = 48 (cm²).\nĐáp số: 48 cm².',
    },
    rubricGuide: 'Đáp số: 48 cm² (hai đường chéo 12 cm và 8 cm; S = 12 × 8 : 2 = 48 cm²).',
  }),

  clFill({
    id: 'toan_cl_b169',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 169: Một hình bình hành có chu vi bằng 56 cm, độ dài cạnh đáy hơn độ dài cạnh bên là 4 cm và chiều cao ứng với cạnh đáy bằng 9 cm. Tính diện tích hình bình hành đó.',
    expression: 'Hình bình hành: chu vi 56 cm, đáy − cạnh bên = 4 cm, cao = 9 cm ⇒ S = ? cm²',
    steps: [
      {
        label: 'Diện tích hình bình hành (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '144',
        acceptedAnswers: clIntAccepted(144, 'cm²'),
      },
    ],
    hints: {
      step1: 'Tính tổng độ dài cạnh đáy và cạnh bên (nửa chu vi): 56 : 2 = 28 cm.',
      step2: 'Tìm cạnh đáy theo Tổng – Hiệu: (28 + 4) : 2 = 16 cm, rồi tính diện tích = đáy × chiều cao!',
      step3:
        '• Nửa chu vi (tổng cạnh đáy và cạnh bên): 56 : 2 = 28 (cm).\n• Độ dài cạnh đáy: (28 + 4) : 2 = 16 (cm).\n• Diện tích hình bình hành: 16 × 9 = 144 (cm²).\nĐáp số: 144 cm².',
    },
    rubricGuide: 'Đáp số: 144 cm² (đáy 16 cm × cao 9 cm).',
  }),

  clFill({
    id: 'toan_cl_b170',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 170: Cho hình vuông lớn có cạnh 12 cm. Nối trung điểm 4 cạnh của hình vuông lớn ta được một hình vuông nhỏ ở bên trong (như hình vẽ). Tính diện tích hình vuông nhỏ đó.',
    image: 'cl_b170_hinh_vuong_trung_diem.svg',
    imageCaption: 'Hình vẽ Bài 170: Hình vuông cạnh 12 cm và hình vuông tạo bởi 4 trung điểm các cạnh.',
    expression: 'Hình vuông lớn cạnh 12 cm ⇒ Diện tích hình vuông nối 4 trung điểm = ? cm²',
    steps: [
      {
        label: 'Diện tích hình vuông nhỏ (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '72',
        acceptedAnswers: clIntAccepted(72, 'cm²'),
      },
    ],
    hints: {
      step1: 'Kẻ hai đoạn thẳng nối hai cặp trung điểm đối diện sẽ chia hình vuông lớn thành 4 hình vuông nhỏ và 8 tam giác vuông bằng nhau!',
      step2: 'Hình vuông bên trong gồm 4 tam giác vuông, đúng bằng một nửa diện tích hình vuông lớn!',
      step3:
        '• Diện tích hình vuông lớn là: 12 × 12 = 144 (cm²).\n• Hình vuông nhỏ bên trong gồm 4 trong 8 tam giác vuông bằng nhau (hoặc tính 4 tam giác góc: mỗi tam giác 6 × 6 : 2 = 18 cm², tổng 4 góc = 72 cm²).\n• Diện tích hình vuông nhỏ là: 144 : 2 = 72 (cm²).\nĐáp số: 72 cm².',
    },
    rubricGuide: 'Đáp số: 72 cm² (12 × 12 : 2 = 72 cm²).',
  }),

  clMc({
    id: 'toan_cl_b171',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 171: Một hình chữ nhật có chiều dài gấp đôi chiều rộng và chu vi bằng 60 cm. Nếu giảm chiều dài đi 5 cm và tăng chiều rộng thêm 5 cm thì diện tích hình chữ nhật thay đổi như thế nào?',
    options: [
      'Tăng thêm 25 cm²',
      'Không thay đổi',
      'Giảm đi 25 cm²',
      'Tăng thêm 50 cm²',
    ],
    correctIndex: 0,
    explanation:
      '• Nửa chu vi: 60 : 2 = 30 (cm).\n• Chiều dài gấp đôi chiều rộng ⇒ chiều rộng = 30 : (2 + 1) = 10 (cm); chiều dài = 20 (cm).\n• Diện tích ban đầu: 20 × 10 = 200 (cm²).\n• Sau khi đổi: chiều dài mới = 20 − 5 = 15 (cm); chiều rộng mới = 10 + 5 = 15 (cm).\n• Diện tích mới: 15 × 15 = 225 (cm²).\n• Diện tích tăng thêm: 225 − 200 = 25 (cm²).\nĐáp số: Tăng thêm 25 cm².',
    hints: {
      step1: 'Tìm chiều rộng và chiều dài ban đầu từ nửa chu vi 30 cm và tỉ số 2 : 1.',
      step2: 'Tính diện tích ban đầu (20 × 10) và diện tích mới (15 × 15) rồi so sánh!',
      step3:
        '• Nửa chu vi = 30 cm ⇒ rộng = 10 cm, dài = 20 cm ⇒ S cũ = 200 cm².\n• Chiều dài mới = 15 cm, chiều rộng mới = 15 cm ⇒ S mới = 225 cm².\n• Diện tích tăng thêm: 225 − 200 = 25 (cm²).\nĐáp số: Tăng thêm 25 cm².',
    },
  }),

  clFill({
    id: 'toan_cl_b172',
    lessonId: 'toan_cl_cd12',
    difficulty: 'co_ban',
    prompt:
      'Bài 172: Ghép sát cạnh một hình vuông cạnh 4 cm vào cạnh một hình vuông cạnh 6 cm sao cho hai cạnh đáy nằm trên cùng một đường thẳng (như hình vẽ). Tính chu vi của hình ghép tạo thành.',
    image: 'cl_b172_hai_hinh_vuong.svg',
    imageCaption: 'Hình vẽ Bài 172: Hình vuông cạnh 4 cm ghép sát hình vuông cạnh 6 cm.',
    expression: 'Chu vi hình ghép từ hình vuông cạnh 4 cm và hình vuông cạnh 6 cm = ? cm',
    steps: [
      {
        label: 'Chu vi hình ghép (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '32',
        acceptedAnswers: clIntAccepted(32, 'cm'),
      },
    ],
    hints: {
      step1: 'Khi ghép hai hình vuông sát nhau, đoạn tiếp giáp dài 4 cm nằm bên trong nên không tính vào chu vi ngoài!',
      step2: 'Chu vi hình ghép = (Chu vi hình vuông 4 cm) + (Chu vi hình vuông 6 cm) − 2 × 4 cm.',
      step3:
        '• Tổng chu vi hai hình vuông rời: 4 × 4 + 6 × 4 = 16 + 24 = 40 (cm).\n• Hai hình vuông chồng kín đoạn tiếp giáp dài 4 cm (mất 2 cạnh dài 4 cm ở phần ghép).\n• Chu vi hình ghép: 40 − 2 × 4 = 32 (cm).\n(Hoặc cộng đường bao ngoài: 4 + 4 + (6 − 4) + 6 + 6 + (6 + 4) = 32 cm.)\nĐáp số: 32 cm.',
    },
    rubricGuide: 'Đáp số: 32 cm (16 + 24 − 8 = 32 cm).',
  }),

  clFill({
    id: 'toan_cl_b173',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 173: Một khu vườn hình chữ nhật có chiều dài 40 m và chiều rộng 25 m. Người ta làm một lối đi rộng 2 m bao quanh bên ngoài khu vườn (như hình vẽ). Tính diện tích phần lối đi đó.',
    image: 'cl_b173_loi_di_vuon.svg',
    imageCaption: 'Hình vẽ Bài 173: Khu vườn 40 m × 25 m có lối đi rộng 2 m bao quanh bên ngoài.',
    expression: 'Vườn 40 m × 25 m, lối đi rộng 2 m bao quanh ngoài ⇒ S lối đi = ? m²',
    steps: [
      {
        label: 'Diện tích lối đi (m²)',
        placeholder: 'Nhập số',
        displayAnswer: '276',
        acceptedAnswers: clIntAccepted(276, 'm²'),
      },
    ],
    hints: {
      step1: 'Tính chiều dài và chiều rộng của hình chữ nhật lớn (gồm cả vườn và lối đi): mỗi chiều tăng thêm 2 + 2 = 4 m!',
      step2: 'Diện tích lối đi = Diện tích hình chữ nhật lớn (44 × 29) − Diện tích khu vườn (40 × 25).',
      step3:
        '• Chiều dài hình chữ nhật lớn: 40 + 2 × 2 = 44 (m).\n• Chiều rộng hình chữ nhật lớn: 25 + 2 × 2 = 29 (m).\n• Diện tích hình chữ nhật lớn: 44 × 29 = 1276 (m²).\n• Diện tích khu vườn: 40 × 25 = 1000 (m²).\n• Diện tích lối đi: 1276 − 1000 = 276 (m²).\nĐáp số: 276 m².',
    },
    rubricGuide: 'Đáp số: 276 m² (44 × 29 − 40 × 25 = 276 m²).',
  }),

  clFill({
    id: 'toan_cl_b174',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 174: Một hình thoi có diện tích bằng 64 cm² và độ dài đường chéo lớn gấp đôi độ dài đường chéo bé. Tính độ dài mỗi đường chéo của hình thoi đó.',
    expression: 'Hình thoi: S = 64 cm², d₁ = 2 × d₂ ⇒ Tìm d₂ và d₁',
    steps: [
      {
        label: 'Đường chéo bé (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8, 'cm'),
      },
      {
        label: 'Đường chéo lớn (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '16',
        acceptedAnswers: clIntAccepted(16, 'cm'),
      },
    ],
    hints: {
      step1: 'Từ công thức S = d₁ × d₂ : 2 = 64 ⇒ tích hai đường chéo d₁ × d₂ = 64 × 2 = 128.',
      step2: 'Thay d₁ = 2 × d₂ vào: (2 × d₂) × d₂ = 128 ⇒ d₂ × d₂ = 64!',
      step3:
        '• Tích hai đường chéo là: 64 × 2 = 128 (cm²).\n• Vì đường chéo lớn gấp đôi đường chéo bé nên: (2 × d₂) × d₂ = 128 ⇒ d₂ × d₂ = 64.\n• Vì 8 × 8 = 64 nên đường chéo bé d₂ = 8 cm.\n• Đường chéo lớn d₁ = 8 × 2 = 16 cm.\nĐáp số: 8 cm và 16 cm.',
    },
    rubricGuide: 'Đáp số: Đường chéo bé 8 cm, đường chéo lớn 16 cm.',
  }),

  clFill({
    id: 'toan_cl_b175',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 175: Ghép 12 hình vuông nhỏ cạnh 1 cm thành một hình chữ nhật (không chồng lên nhau, không để hở). Tìm chu vi lớn nhất và chu vi nhỏ nhất có thể của hình chữ nhật đó.',
    expression: 'Ghép 12 hình vuông 1 cm × 1 cm thành HCN ⇒ Chu vi lớn nhất và nhỏ nhất',
    steps: [
      {
        label: 'Chu vi lớn nhất (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '26',
        acceptedAnswers: clIntAccepted(26, 'cm'),
      },
      {
        label: 'Chu vi nhỏ nhất (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '14',
        acceptedAnswers: clIntAccepted(14, 'cm'),
      },
    ],
    hints: {
      step1: 'Diện tích hình chữ nhật luôn bằng 12 cm². Liệt kê tất cả các cặp kích thước nguyên có tích bằng 12: (1; 12), (2; 6), (3; 4).',
      step2: 'Tính chu vi cho cả 3 hình chữ nhật đó để chọn lớn nhất và nhỏ nhất!',
      step3:
        'Các kích thước hình chữ nhật có diện tích 12 cm² là:\n• 1 cm × 12 cm ⇒ chu vi: (1 + 12) × 2 = 26 (cm).\n• 2 cm × 6 cm ⇒ chu vi: (2 + 6) × 2 = 16 (cm).\n• 3 cm × 4 cm ⇒ chu vi: (3 + 4) × 2 = 14 (cm).\nVậy chu vi lớn nhất là 26 cm; chu vi nhỏ nhất là 14 cm.\nĐáp số: Lớn nhất 26 cm; nhỏ nhất 14 cm.',
    },
    rubricGuide: 'Đáp số: Chu vi lớn nhất: 26 cm; chu vi nhỏ nhất: 14 cm.',
  }),

  clFill({
    id: 'toan_cl_b176',
    lessonId: 'toan_cl_cd12',
    difficulty: 'co_ban',
    prompt:
      'Bài 176: Một thửa ruộng hình bình hành có độ dài đáy 50 m và chiều cao 30 m. Người ta trồng lúa trên thửa ruộng đó, biết trung bình cứ 1 m² thu hoạch được 600 g thóc. Hỏi cả thửa ruộng thu hoạch được bao nhiêu ki-lô-gam thóc?',
    expression: 'Ruộng hình bình hành 50 m × 30 m; 600 g/m² ⇒ Tổng số kg thóc = ?',
    steps: [
      {
        label: 'Sản lượng thóc thu hoạch (kg)',
        placeholder: 'Nhập số',
        displayAnswer: '900',
        acceptedAnswers: clIntAccepted(900, 'kg'),
      },
    ],
    hints: {
      step1: 'Tính diện tích thửa ruộng hình bình hành: 50 × 30 = 1500 m².',
      step2: 'Nhân với 600 g rồi đổi từ gam sang ki-lô-gam (chia cho 1000)!',
      step3:
        '• Diện tích thửa ruộng: 50 × 30 = 1500 (m²).\n• Số gam thóc thu hoạch được: 1500 × 600 = 900 000 (g).\n• Đổi: 900 000 g = 900 kg.\nĐáp số: 900 kg thóc.',
    },
    rubricGuide: 'Đáp số: 900 kg thóc (1500 × 600 g = 900 kg).',
  }),

  clFill({
    id: 'toan_cl_b177',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 177: Người ta dán nối tiếp 10 mảnh giấy hình chữ nhật giống nhau, mỗi mảnh dài 6 cm, sao cho hai mảnh liên tiếp chồng lên nhau đúng 1 cm (như hình vẽ). Tính tổng chiều dài của dải giấy thu được.',
    image: 'cl_b177_dai_giay.svg',
    imageCaption: 'Hình vẽ Bài 177: Dán nối tiếp 10 mảnh giấy dài 6 cm, mỗi chỗ nối chồng lên nhau 1 cm.',
    expression: '10 mảnh giấy dài 6 cm, 9 chỗ nối chồng 1 cm ⇒ Tổng chiều dài = ? cm',
    steps: [
      {
        label: 'Chiều dài dải giấy (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '51',
        acceptedAnswers: clIntAccepted(51, 'cm'),
      },
    ],
    hints: {
      step1: '10 mảnh giấy nối thành một dải thẳng có bao nhiêu chỗ nối chồng lên nhau? (10 − 1 = 9 chỗ nối!).',
      step2: 'Tổng chiều dài = Tổng chiều dài 10 mảnh rời − tổng phần chồng (9 × 1 cm).',
      step3:
        '• Tổng chiều dài 10 mảnh giấy nếu không chồng: 10 × 6 = 60 (cm).\n• 10 mảnh giấy nối tiếp có: 10 − 1 = 9 (chỗ nối).\n• Tổng phần bị chồng lấn: 9 × 1 = 9 (cm).\n• Chiều dài dải giấy thu được: 60 − 9 = 51 (cm).\nĐáp số: 51 cm.',
    },
    rubricGuide: 'Đáp số: 51 cm (10 × 6 − 9 × 1 = 51 cm).',
  }),

  clFill({
    id: 'toan_cl_b178',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 178: Một hình vuông được cắt bởi một nhát thẳng song song với một cạnh thành 2 hình chữ nhật có chu vi lần lượt là 30 cm và 36 cm (như hình vẽ). Tính chu vi và diện tích của hình vuông ban đầu.',
    image: 'cl_b178_cat_hinh_vuong.svg',
    imageCaption: 'Hình vẽ Bài 178: Cắt hình vuông thành 2 hình chữ nhật có chu vi 30 cm và 36 cm.',
    expression: 'Cắt hình vuông thành 2 HCN (chu vi 30 cm và 36 cm) ⇒ Chu vi và diện tích HV',
    steps: [
      {
        label: 'Chu vi hình vuông ban đầu (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '44',
        acceptedAnswers: clIntAccepted(44, 'cm'),
      },
      {
        label: 'Diện tích hình vuông ban đầu (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '121',
        acceptedAnswers: clIntAccepted(121, 'cm²'),
      },
    ],
    hints: {
      step1: 'Khi cắt hình vuông bằng 1 nhát song song cạnh, tổng chu vi 2 hình chữ nhật mới bằng chu vi hình vuông ban đầu (4 cạnh) cộng thêm 2 lần nhát cắt (2 cạnh) = 6 lần cạnh hình vuông!',
      step2: '6 × cạnh = 30 + 36 = 66 cm ⇒ cạnh hình vuông = 11 cm!',
      step3:
        '• Tổng chu vi hai hình chữ nhật mới bằng 6 lần cạnh hình vuông ban đầu: 30 + 36 = 66 (cm).\n• Độ dài cạnh hình vuông ban đầu: 66 : 6 = 11 (cm).\n• Chu vi hình vuông ban đầu: 11 × 4 = 44 (cm).\n• Diện tích hình vuông ban đầu: 11 × 11 = 121 (cm²).\nĐáp số: Chu vi: 44 cm; Diện tích: 121 cm².',
    },
    rubricGuide: 'Đáp số: Chu vi 44 cm; diện tích 121 cm² (cạnh 11 cm).',
  }),

  clFill({
    id: 'toan_cl_b179',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 179: Xếp 4 hình chữ nhật giống hệt nhau, mỗi hình có kích thước 8 cm × 3 cm, tạo thành một hình vuông lớn có lỗ trống hình vuông ở chính giữa (kiểu chong chóng, như hình vẽ). Tính diện tích phần lỗ trống hình vuông ở giữa.',
    image: 'cl_b179_chong_chong.svg',
    imageCaption: 'Hình vẽ Bài 179: 4 hình chữ nhật 8 cm × 3 cm xếp chong chóng tạo lỗ vuông ở giữa.',
    expression: '4 HCN 8 cm × 3 cm xếp chong chóng ⇒ Diện tích lỗ trống ở giữa = ? cm²',
    steps: [
      {
        label: 'Diện tích lỗ trống (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: clIntAccepted(25, 'cm²'),
      },
    ],
    hints: {
      step1: 'Quan sát cạnh của lỗ trống hình vuông ở chính giữa: nó đúng bằng hiệu giữa chiều dài và chiều rộng của mỗi hình chữ nhật!',
      step2: 'Cạnh lỗ trống = 8 − 3 = 5 cm ⇒ Diện tích = 5 × 5.',
      step3:
        '• Cách 1: Cạnh của lỗ trống hình vuông ở giữa bằng hiệu chiều dài và chiều rộng mỗi hình chữ nhật: 8 − 3 = 5 (cm).\n  Diện tích lỗ trống: 5 × 5 = 25 (cm²).\n• Cách 2: Cạnh hình vuông lớn bên ngoài là 8 + 3 = 11 (cm) ⇒ S lớn = 121 cm². Diện tích 4 hình chữ nhật là 4 × (8 × 3) = 96 cm² ⇒ S lỗ trống = 121 − 96 = 25 (cm²).\nĐáp số: 25 cm².',
    },
    rubricGuide: 'Đáp số: 25 cm² (cạnh lỗ trống 8 − 3 = 5 cm ⇒ 5 × 5 = 25 cm²).',
  }),

  clFill({
    id: 'toan_cl_b180',
    lessonId: 'toan_cl_cd12',
    difficulty: 'nang_cao',
    prompt:
      'Bài 180: Ghép 5 hình vuông cạnh 1 cm sao cho chúng tạo thành một hình liền nhau (các hình vuông ghép khít cạnh với nhau, không chồng lên nhau, như minh họa). Tìm chu vi lớn nhất và chu vi nhỏ nhất có thể của hình ghép tạo thành.',
    image: 'cl_b180_5_o_vuong.svg',
    imageCaption: 'Hình vẽ Bài 180: Minh họa hai cách ghép 5 hình vuông cạnh 1 cm.',
    expression: 'Ghép 5 ô vuông 1 cm × 1 cm liền cạnh ⇒ Chu vi lớn nhất và nhỏ nhất',
    steps: [
      {
        label: 'Chu vi lớn nhất (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '12',
        acceptedAnswers: clIntAccepted(12, 'cm'),
      },
      {
        label: 'Chu vi nhỏ nhất (cm)',
        placeholder: 'Nhập số',
        displayAnswer: '10',
        acceptedAnswers: clIntAccepted(10, 'cm'),
      },
    ],
    hints: {
      step1: 'Tổng chu vi 5 hình vuông rời là 5 × 4 = 20 cm. Mỗi cạnh chung giữa 2 ô vuông làm chu vi giảm đi 2 cm!',
      step2: '5 ô ghép liền nhau có ÍT NHẤT 4 cạnh chung (kiểu chuỗi thẳng/chữ L/chữ T ⇒ chu vi 20 − 8 = 12 cm) và NHIỀU NHẤT 5 cạnh chung (khối 2 × 2 gắn thêm 1 ô ⇒ chu vi 20 − 10 = 10 cm)!',
      step3:
        '• Tổng chu vi 5 ô vuông rời: 5 × 4 = 20 (cm). Mỗi cạnh ghép chung làm giảm 2 cm chu vi.\n• Để 5 ô liên thông nhau cần ít nhất 4 cạnh chung ⇒ chu vi lớn nhất: 20 − 4 × 2 = 12 (cm) (VD: xếp thẳng hàng 1 × 5).\n• Số cạnh chung nhiều nhất của 5 ô là 5 cạnh chung (tạo thành 1 khối 2 × 2 có 4 cạnh chung, rồi gắn thêm ô thứ 5 tiếp giáp 1 cạnh) ⇒ chu vi nhỏ nhất: 20 − 5 × 2 = 10 (cm).\nĐáp số: Chu vi lớn nhất: 12 cm; chu vi nhỏ nhất: 10 cm.',
    },
    rubricGuide: 'Đáp số: Chu vi lớn nhất 12 cm (4 cạnh chung); chu vi nhỏ nhất 10 cm (5 cạnh chung).',
  }),

  clFill({
    id: 'toan_cl_b181',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 181: Trên một bàn cờ vua kích thước 8 × 8 ô vuông, hỏi có tất cả bao nhiêu hình vuông (tính tất cả các cỡ từ 1 × 1 đến 8 × 8)?',
    expression: 'Tổng số hình vuông trên bàn cờ 8 × 8 = ?',
    steps: [
      {
        label: 'Tổng số hình vuông',
        placeholder: 'Nhập số',
        displayAnswer: '204',
        acceptedAnswers: clIntAccepted(204, 'hình vuông'),
      },
    ],
    hints: {
      step1: 'Đếm số hình vuông theo từng kích thước: cỡ 1 × 1 có 8 × 8 = 64 hình; cỡ 2 × 2 có 7 × 7 = 49 hình; …; cỡ 8 × 8 có 1 × 1 = 1 hình!',
      step2: 'Cộng tổng: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1.',
      step3:
        'Số hình vuông theo từng cỡ trên bàn cờ 8 × 8:\n• Cỡ 1 × 1: 8 × 8 = 64\n• Cỡ 2 × 2: 7 × 7 = 49\n• Cỡ 3 × 3: 6 × 6 = 36\n• Cỡ 4 × 4: 5 × 5 = 25\n• Cỡ 5 × 5: 4 × 4 = 16\n• Cỡ 6 × 6: 3 × 3 = 9\n• Cỡ 7 × 7: 2 × 2 = 4\n• Cỡ 8 × 8: 1 × 1 = 1\nTổng cộng: 64 + 49 + 36 + 25 + 16 + 9 + 4 + 1 = 204 (hình vuông).\nĐáp số: 204 hình vuông.',
    },
    rubricGuide: 'Đáp số: 204 hình vuông (1² + 2² + … + 8² = 204).',
  }),

  clFill({
    id: 'toan_cl_b182',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 182: Để lát kín nền một căn phòng hình chữ nhật có chiều dài gấp đôi chiều rộng, người ta cần dùng đúng 800 viên gạch hình vuông cạnh 50 cm (coi mạch vữa không đáng kể). Tính chu vi nền căn phòng đó (tính bằng mét).',
    expression: '800 viên gạch HV cạnh 50 cm; dài = 2 × rộng ⇒ Chu vi = ? m',
    steps: [
      {
        label: 'Chu vi căn phòng (m)',
        placeholder: 'Nhập số',
        displayAnswer: '60',
        acceptedAnswers: clIntAccepted(60, 'm'),
      },
    ],
    hints: {
      step1: 'Tính diện tích 1 viên gạch (50 × 50 = 2500 cm²), nhân với 800 rồi đổi sang m² (chia cho 10 000)!',
      step2: 'Diện tích nền là 200 m². Vì dài = 2 × rộng nên chia nền thành 2 hình vuông bằng nhau, mỗi hình vuông diện tích 200 : 2 = 100 m² ⇒ cạnh (chiều rộng) = 10 m!',
      step3:
        '• Diện tích 1 viên gạch: 50 × 50 = 2500 (cm²).\n• Diện tích nền căn phòng: 2500 × 800 = 2 000 000 (cm²) = 200 (m²).\n• Vì chiều dài gấp đôi chiều rộng nên nền phòng ghép từ 2 hình vuông bằng nhau, mỗi hình vuông có diện tích: 200 : 2 = 100 (m²).\n• Vì 10 × 10 = 100 nên chiều rộng = 10 m; chiều dài = 10 × 2 = 20 m.\n• Chu vi nền căn phòng: (10 + 20) × 2 = 60 (m).\nĐáp số: 60 m.',
    },
    rubricGuide: 'Đáp số: 60 m (S = 200 m²; rộng 10 m, dài 20 m).',
  }),

  clFill({
    id: 'toan_cl_b183',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 183: Một hình chữ nhật có chiều dài gấp đôi chiều rộng. Khi cắt đôi hình chữ nhật đó thành hai hình vuông bằng nhau (như hình vẽ), tổng chu vi của hai hình vuông lớn hơn chu vi hình chữ nhật ban đầu là 16 cm. Tính diện tích hình chữ nhật ban đầu.',
    image: 'cl_b183_cat_hcn_2hv.svg',
    imageCaption: 'Hình vẽ Bài 183: Cắt hình chữ nhật dài gấp đôi rộng thành 2 hình vuông bằng nhau.',
    expression: 'Cắt HCN thành 2 HV, chu vi tăng 16 cm ⇒ Diện tích HCN = ? cm²',
    steps: [
      {
        label: 'Diện tích hình chữ nhật ban đầu (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '128',
        acceptedAnswers: clIntAccepted(128, 'cm²'),
      },
    ],
    hints: {
      step1: 'Nhát cắt chia hình chữ nhật thành 2 hình vuông làm xuất hiện thêm 2 cạnh mới, mỗi cạnh đúng bằng chiều rộng hình chữ nhật!',
      step2: '2 × chiều rộng = 16 cm ⇒ chiều rộng = 8 cm, chiều dài = 16 cm!',
      step3:
        '• Phần chu vi tăng thêm đúng bằng 2 lần chiều rộng hình chữ nhật ⇒ chiều rộng là: 16 : 2 = 8 (cm).\n• Chiều dài hình chữ nhật: 8 × 2 = 16 (cm).\n• Diện tích hình chữ nhật ban đầu: 16 × 8 = 128 (cm²).\nĐáp số: 128 cm².',
    },
    rubricGuide: 'Đáp số: 128 cm² (rộng 8 cm, dài 16 cm).',
  }),

  clFill({
    id: 'toan_cl_b184',
    lessonId: 'toan_cl_cd12',
    difficulty: 'van_dung',
    prompt:
      'Bài 184: Một hình chữ nhật có chu vi bằng 30 cm. Người ta cắt bỏ đi một hình vuông có cạnh bằng chiều rộng của hình chữ nhật đó thì phần hình chữ nhật còn lại có chu vi bằng 22 cm (như hình vẽ). Tính diện tích hình chữ nhật ban đầu.',
    image: 'cl_b184_cat_bo_hv.svg',
    imageCaption: 'Hình vẽ Bài 184: Cắt bỏ hình vuông cạnh bằng chiều rộng từ hình chữ nhật chu vi 30 cm.',
    expression: 'HCN chu vi 30 cm cắt bỏ HV còn chu vi 22 cm ⇒ S ban đầu = ? cm²',
    steps: [
      {
        label: 'Diện tích hình chữ nhật ban đầu (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '44',
        acceptedAnswers: clIntAccepted(44, 'cm²'),
      },
    ],
    hints: {
      step1: 'Khi cắt bỏ hình vuông có cạnh bằng chiều rộng r, chiều dài của hình chữ nhật giảm đi r, còn chiều rộng giữ nguyên ⇒ chu vi giảm đi đúng 2 × r!',
      step2: '2 × r = 30 − 22 = 8 cm ⇒ r = 4 cm. Từ nửa chu vi 30 : 2 = 15 cm suy ra chiều dài = 15 − 4 = 11 cm!',
      step3:
        '• Chu vi giảm đi bằng 2 lần chiều rộng: 30 − 22 = 8 (cm) ⇒ chiều rộng hình chữ nhật là: 8 : 2 = 4 (cm).\n• Nửa chu vi hình chữ nhật ban đầu: 30 : 2 = 15 (cm).\n• Chiều dài hình chữ nhật ban đầu: 15 − 4 = 11 (cm).\n• Diện tích hình chữ nhật ban đầu: 11 × 4 = 44 (cm²).\nĐáp số: 44 cm².',
    },
    rubricGuide: 'Đáp số: 44 cm² (rộng 4 cm, dài 11 cm).',
  }),
];
