import { Question } from '../../types/curriculum';
import { clFill, clIntAccepted, clMc } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 4: Chủ đề 7 (Bài 85 → Bài 98) & Chủ đề 8 (Bài 99 → Bài 116) — 32 bài.
 */
export const TOAN_CHON_LOC_PART4_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 7: CỰC TRỊ – LỚN NHẤT, NHỎ NHẤT (Bài 85 → Bài 98)
  // =========================================================================
  clFill({
    id: 'toan_cl_b085',
    lessonId: 'toan_cl_cd07',
    difficulty: 'van_dung',
    prompt:
      'Bài 85: Một sợi dây dài 28 cm được uốn thành một hình chữ nhật có chiều dài và chiều rộng đều là số tự nhiên (tính bằng cm). Tìm diện tích lớn nhất và diện tích nhỏ nhất có thể của hình chữ nhật đó.',
    expression: 'Chu vi = 28 cm (nửa chu vi = 14 cm) ⇒ Tìm S lớn nhất và S nhỏ nhất',
    steps: [
      {
        label: 'Diện tích lớn nhất (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '49',
        acceptedAnswers: clIntAccepted(49, 'cm²'),
      },
      {
        label: 'Diện tích nhỏ nhất (cm²)',
        placeholder: 'Nhập số',
        displayAnswer: '13',
        acceptedAnswers: clIntAccepted(13, 'cm²'),
      },
    ],
    hints: {
      step1: 'Tính nửa chu vi: dài + rộng = 28 : 2 = 14 cm.',
      step2: 'Hai số có tổng không đổi thì tích LỚN NHẤT khi hai số gần nhau nhất (bằng nhau), và tích NHỎ NHẤT khi hai số chênh lệch nhau nhiều nhất!',
      step3:
        '• Nửa chu vi: 28 : 2 = 14 cm.\n• Diện tích lớn nhất khi hai cạnh bằng nhau (hình vuông cạnh 7 cm): 7 × 7 = 49 cm².\n• Diện tích nhỏ nhất khi chiều rộng nhỏ nhất (1 cm) và chiều dài 13 cm: 1 × 13 = 13 cm².\nĐáp số: Diện tích lớn nhất là 49 cm²; diện tích nhỏ nhất là 13 cm².',
    },
    rubricGuide: 'Đáp số: Diện tích lớn nhất: 49 cm² (7 × 7); diện tích nhỏ nhất: 13 cm² (1 × 13).',
  }),

  clFill({
    id: 'toan_cl_b086',
    lessonId: 'toan_cl_cd07',
    difficulty: 'van_dung',
    prompt:
      'Bài 86: Hai số tự nhiên có tổng bằng 2026. Tìm giá trị lớn nhất của tích hai số đó.',
    expression: 'a + b = 2026 ⇒ Giá trị lớn nhất của a × b = ?',
    steps: [
      {
        label: 'Giá trị lớn nhất của tích',
        placeholder: 'Nhập số',
        displayAnswer: '1 026 169',
        acceptedAnswers: clIntAccepted(1026169),
      },
    ],
    hints: {
      step1: 'Khi tổng hai số không đổi, tích của chúng đạt giá trị lớn nhất khi hai số càng gần nhau càng tốt!',
      step2: 'Vì 2026 là số chẵn nên hai số bằng nhau: 2026 : 2 = 1013.',
      step3:
        'Tích hai số có tổng bằng 2026 đạt giá trị lớn nhất khi hai số bằng nhau: a = b = 2026 : 2 = 1013.\nGiá trị lớn nhất của tích là: 1013 × 1013 = 1 026 169.\nĐáp số: 1 026 169.',
    },
    rubricGuide: 'Đáp số: 1 026 169 (1013 × 1013).',
  }),

  clFill({
    id: 'toan_cl_b087',
    lessonId: 'toan_cl_cd07',
    difficulty: 'van_dung',
    prompt:
      'Bài 87: Tìm số tự nhiên lớn nhất có 5 chữ số khác nhau đôi một và chia hết cho 9.',
    expression: 'Số lớn nhất có 5 chữ số khác nhau chia hết cho 9 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '98730',
        acceptedAnswers: clIntAccepted(98730),
      },
    ],
    hints: {
      step1: 'Để số lớn nhất, ưu tiên chọn các chữ số lớn nhất ở các hàng cao: 9, 8, 7, …',
      step2: 'Ba chữ số đầu 9, 8, 7 có tổng 9 + 8 + 7 = 24. Cần thêm 2 chữ số khác nhau (≤ 6) sao cho tổng 5 chữ số chia hết cho 9 (tức 27 hoặc 36).',
      step3:
        '• Ba chữ số đầu lớn nhất là 9, 8, 7 (tổng 24). Hai chữ số còn lại (khác 9, 8, 7) có tổng lớn nhất là 6 + 5 = 11 ⇒ tổng 5 chữ số ≤ 24 + 11 = 35 < 36.\n• Vậy tổng 5 chữ số bắt buộc bằng 27 ⇒ tổng hai chữ số cuối là 27 − 24 = 3.\n• Để số lớn nhất, chọn cặp (3; 0) xếp là 30 (lớn hơn 21).\nSố cần tìm là 98730.\nĐáp số: 98730.',
    },
    rubricGuide: 'Đáp số: 98730 (9 + 8 + 7 + 3 + 0 = 27 chia hết cho 9).',
  }),

  clFill({
    id: 'toan_cl_b088',
    lessonId: 'toan_cl_cd07',
    difficulty: 'van_dung',
    prompt:
      'Bài 88: Tìm số tự nhiên nhỏ nhất có 4 chữ số khác nhau đôi một và chia hết cho 9.',
    expression: 'Số nhỏ nhất có 4 chữ số khác nhau chia hết cho 9 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '1026',
        acceptedAnswers: clIntAccepted(1026),
      },
    ],
    hints: {
      step1: 'Để số nhỏ nhất, chọn các chữ số nhỏ nhất ở các hàng cao nhất: hàng nghìn là 1, hàng trăm là 0, hàng chục là 2.',
      step2: 'Tổng ba chữ số đầu là 1 + 0 + 2 = 3; chọn chữ số hàng đơn vị để tổng chia hết cho 9!',
      step3:
        '• Hàng nghìn nhỏ nhất khác 0 là 1; hàng trăm nhỏ nhất khác 1 là 0; hàng chục nhỏ nhất khác 1, 0 là 2.\n• Tổng ba chữ số đầu: 1 + 0 + 2 = 3.\n• Để tổng 4 chữ số chia hết cho 9, chữ số hàng đơn vị là 9 − 3 = 6 (khác 1, 0, 2).\nSố cần tìm là 1026.\nĐáp số: 1026.',
    },
    rubricGuide: 'Đáp số: 1026 (1 + 0 + 2 + 6 = 9 chia hết cho 9).',
  }),

  clFill({
    id: 'toan_cl_b089',
    lessonId: 'toan_cl_cd07',
    difficulty: 'co_ban',
    prompt:
      'Bài 89: Chia 30 chiếc kẹo cho 4 bạn sao cho mỗi bạn đều nhận ít nhất 1 chiếc kẹo và số kẹo của 4 bạn khác nhau đôi một. Hỏi bạn nhận được nhiều kẹo nhất có thể nhận tối đa bao nhiêu chiếc kẹo?',
    expression: '30 chiếc kẹo chia cho 4 bạn (số kẹo khác nhau, ≥ 1) ⇒ Bạn nhiều nhất tối đa = ?',
    steps: [
      {
        label: 'Số kẹo tối đa của bạn nhiều nhất',
        placeholder: 'Nhập số',
        displayAnswer: '24',
        acceptedAnswers: clIntAccepted(24, 'chiếc'),
      },
    ],
    hints: {
      step1: 'Muốn một bạn nhận NHIỀU NHẤT thì 3 bạn còn lại phải nhận ÍT NHẤT có thể!',
      step2: 'Vì mỗi bạn ≥ 1 chiếc và số kẹo khác nhau đôi một nên 3 bạn ít nhất lần lượt nhận 1, 2 và 3 chiếc.',
      step3:
        'Để một bạn nhận nhiều nhất, 3 bạn còn lại phải nhận ít nhất có thể, tức lần lượt là 1, 2 và 3 chiếc.\nTổng số kẹo của 3 bạn đó: 1 + 2 + 3 = 6 (chiếc).\nBạn nhiều nhất nhận tối đa: 30 − 6 = 24 (chiếc).\nĐáp số: 24 chiếc kẹo.',
    },
    rubricGuide: 'Đáp số: 24 chiếc kẹo (30 − (1 + 2 + 3) = 24).',
  }),

  clFill({
    id: 'toan_cl_b090',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 90: Tìm số tự nhiên nhỏ nhất có tích các chữ số bằng 360.',
    expression: 'Số tự nhiên nhỏ nhất có tích các chữ số bằng 360 = ?',
    steps: [
      {
        label: 'Số tự nhiên nhỏ nhất',
        placeholder: 'Nhập số',
        displayAnswer: '589',
        acceptedAnswers: clIntAccepted(589),
      },
    ],
    hints: {
      step1: 'Muốn số NHỎ NHẤT thì trước hết nó phải có ÍT CHỮ SỐ NHẤT — nên hãy gộp các thừa số thành các chữ số lớn nhất có thể (9, 8, 7, 6, …)!',
      step2: 'Phân tích 360 = 9 × 40 = 9 × 8 × 5. Sau đó xếp các chữ số từ bé đến lớn!',
      step3:
        '• Để số nhỏ nhất, cần ít chữ số nhất ⇒ tách 360 thành ít chữ số nhất (≤ 9).\n• Không thể dùng 2 chữ số vì 9 × 9 = 81 < 360 ⇒ cần ít nhất 3 chữ số.\n• Phân tích: 360 = 5 × 8 × 9 (dùng đúng 3 chữ số, và 5 là chữ số hàng trăm nhỏ nhất có thể vì 360 : 4 = 90 > 9 × 9 = 81).\n• Xếp tăng dần: 589.\nĐáp số: 589.',
    },
    rubricGuide: 'Đáp số: 589 (5 × 8 × 9 = 360).',
  }),

  clFill({
    id: 'toan_cl_b091',
    lessonId: 'toan_cl_cd07',
    difficulty: 'van_dung',
    prompt:
      'Bài 91: Có thể chọn được nhiều nhất bao nhiêu số trong các số tự nhiên từ 1 đến 20 sao cho không có 2 số nào được chọn là hai số liên tiếp?',
    expression: 'Số lượng số nhiều nhất chọn trong 1..20 (không có 2 số liên tiếp) = ?',
    steps: [
      {
        label: 'Số lượng nhiều nhất',
        placeholder: 'Nhập số',
        displayAnswer: '10',
        acceptedAnswers: clIntAccepted(10, 'số'),
      },
    ],
    hints: {
      step1: 'Chia 20 số từ 1 đến 20 thành 10 cặp hai số liên tiếp: (1; 2), (3; 4), …, (19; 20).',
      step2: 'Mỗi cặp chỉ được chọn tối đa 1 số ⇒ chọn được tối đa 10 số. Hãy chỉ ra một cách chọn đúng 10 số!',
      step3:
        '• Chia 20 số thành 10 cặp liên tiếp: (1; 2), (3; 4), …, (19; 20). Trong mỗi cặp chỉ chọn được tối đa 1 số ⇒ tổng số lượng chọn được ≤ 10.\n• Cách chọn đạt đúng 10 số: chọn tất cả các số lẻ {1; 3; 5; 7; 9; 11; 13; 15; 17; 19}.\nĐáp số: 10 số.',
    },
    rubricGuide: 'Đáp số: 10 số (10 cặp liên tiếp; ví dụ chọn 10 số lẻ).',
  }),

  clFill({
    id: 'toan_cl_b092',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 92: Có thể chọn được nhiều nhất bao nhiêu số trong các số tự nhiên từ 1 đến 30 sao cho không có số nào gấp đôi số khác?',
    expression: 'Số lượng số nhiều nhất chọn trong 1..30 (không có số nào gấp đôi số khác) = ?',
    steps: [
      {
        label: 'Số lượng nhiều nhất',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20, 'số'),
      },
    ],
    hints: {
      step1: 'Chia 30 số thành các dãy nhân đôi theo “phần lẻ”: {1; 2; 4; 8; 16}, {3; 6; 12; 24}, {5; 10; 20}, {7; 14; 28}, …',
      step2: 'Trong mỗi dãy nhân đôi độ dài L, không được chọn 2 số kề nhau nên chọn được nhiều nhất ⌈L/2⌉ số (VD: L=5→3, L=4→2, L=3→2, L=2→1, L=1→1)!',
      step3:
        'Chia tập {1; 2; …; 30} thành 15 dãy nhân đôi theo phần lẻ (rời nhau hoàn toàn):\n• 1 dãy dài 5: {1; 2; 4; 8; 16} → chọn tối đa 3 số (1, 4, 16).\n• 1 dãy dài 4: {3; 6; 12; 24} → chọn tối đa 2 số (3, 12 hoặc 6, 24).\n• 2 dãy dài 3: {5; 10; 20}, {7; 14; 28} → mỗi dãy tối đa 2 số (2 × 2 = 4 số).\n• 4 dãy dài 2: {9; 18}, {11; 22}, {13; 26}, {15; 30} → mỗi dãy tối đa 1 số (4 × 1 = 4 số).\n• 7 dãy dài 1: {17}, {19}, {21}, {23}, {25}, {27}, {29} → chọn cả 7 số.\nTổng cộng nhiều nhất: 3 + 2 + 4 + 4 + 7 = 20 số.\nĐáp số: 20 số.',
    },
    rubricGuide: 'Đáp số: 20 số (3 + 2 + 4 + 4 + 7 = 20).',
  }),

  clFill({
    id: 'toan_cl_b093',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 93: Tìm số tự nhiên lớn nhất có các chữ số khác nhau đôi một và tổng các chữ số bằng 20.',
    expression: 'Số lớn nhất có các chữ số khác nhau, tổng chữ số = 20',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '953210',
        acceptedAnswers: clIntAccepted(953210),
      },
    ],
    hints: {
      step1: 'Muốn số LỚN NHẤT thì trước hết nó phải có NHIỀU CHỮ SỐ NHẤT! Cộng các chữ số nhỏ nhất 0 + 1 + 2 + 3 + 4 + 5 + 6 = 21 > 20 ⇒ tối đa chỉ có 6 chữ số!',
      step2: 'Với 6 chữ số khác nhau: 0 + 1 + 2 + 3 + 4 + 5 = 15 (thiếu 20 − 15 = 5). Cộng toàn bộ phần thiếu 5 vào chữ số lớn nhất có thể để chữ số hàng cao nhất đạt tối đa!',
      step3:
        '• Vì 0 + 1 + 2 + 3 + 4 + 5 + 6 = 21 > 20 nên không thể có 7 chữ số khác nhau ⇒ nhiều nhất 6 chữ số.\n• Bộ 6 chữ số nhỏ nhất có tổng 0 + 1 + 2 + 3 + 4 + 5 = 15, còn thiếu 20 − 15 = 5.\n• Để số lớn nhất, tăng chữ số lớn nhất (5) lên tối đa là 9 (tăng 4), phần dư 1 cộng vào chữ số 4 thành 5 ⇒ bộ 6 chữ số là {9; 5; 3; 2; 1; 0} (tổng 9 + 5 + 3 + 2 + 1 + 0 = 20).\n• Xếp giảm dần: 953210.\nĐáp số: 953210.',
    },
    rubricGuide: 'Đáp số: 953210 (9 + 5 + 3 + 2 + 1 + 0 = 20).',
  }),

  clFill({
    id: 'toan_cl_b094',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 94: Dùng 5 chữ số 1, 2, 3, 4, 5 (mỗi chữ số dùng đúng 1 lần) để lập một số có 3 chữ số và một số có 2 chữ số sao cho tích của chúng lớn nhất. Tìm giá trị lớn nhất của tích đó.',
    expression: 'Tích lớn nhất của (số 3 chữ số) × (số 2 chữ số) lập từ {1; 2; 3; 4; 5}',
    steps: [
      {
        label: 'Giá trị lớn nhất của tích',
        placeholder: 'Nhập số',
        displayAnswer: '22 412',
        acceptedAnswers: clIntAccepted(22412),
      },
    ],
    hints: {
      step1: 'Đặt 2 chữ số lớn nhất (5 và 4) ở hàng cao nhất của hai số: 5ab × 4c hoặc 4ab × 5c.',
      step2: 'So sánh 521 × 43 = 22 403 với 431 × 52 = 22 412! Nhớ mẹo: hai số có tổng chữ số hàng cao bằng nhau thì đặt chữ số lớn tiếp theo vào số có chữ số đầu BÉ HƠN để làm hai thừa số gần nhau hơn!',
      step3:
        '• Hai chữ số đầu là 5 và 4; hai chữ số hàng tiếp theo là 3 và 2; chữ số hàng đơn vị của số 3 chữ số là 1.\n• Xét hai cặp ứng viên tốt nhất:\n  – 521 × 43 = 22 403\n  – 431 × 52 = 22 412\n• Vì 22 412 > 22 403 nên tích lớn nhất là 431 × 52 = 22 412.\nĐáp số: 22 412 (từ 431 × 52).',
    },
    rubricGuide: 'Đáp số: 22 412 (431 × 52 = 22 412 > 521 × 43 = 22 403).',
  }),

  clFill({
    id: 'toan_cl_b095',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 95: Bác nông dân có 40 m hàng rào muốn rào một khu vườn hình chữ nhật dựa vào một bức tường có sẵn (bức tường làm 1 cạnh dài của khu vườn, chỉ cần rào 3 cạnh còn lại). Hỏi diện tích lớn nhất của khu vườn có thể đạt được là bao nhiêu mét vuông?',
    expression: '2 × rộng + dài = 40 m ⇒ Diện tích lớn nhất = ? m²',
    steps: [
      {
        label: 'Diện tích lớn nhất (m²)',
        placeholder: 'Nhập số',
        displayAnswer: '200',
        acceptedAnswers: clIntAccepted(200, 'm²'),
      },
    ],
    hints: {
      step1: 'Gọi chiều rộng là r và chiều dài (dựa tường) là d. Ta có: 2 × r + d = 40.',
      step2: 'Xét 2 × S = (2 × r) × d. Vì tổng (2 × r) + d = 40 không đổi nên tích (2 × r) × d lớn nhất khi 2 × r = d = 20!',
      step3:
        'Gọi chiều rộng là r, chiều dài sát tường là d (m). Ta có: (2 × r) + d = 40.\nTa thấy 2 × S = (2 × r) × d đạt giá trị lớn nhất khi hai số bằng nhau: 2 × r = d = 40 : 2 = 20.\nSuy ra r = 10 m, d = 20 m.\nDiện tích lớn nhất: 10 × 20 = 200 m².\nĐáp số: 200 m².',
    },
    rubricGuide: 'Đáp số: 200 m² (chiều rộng 10 m, chiều dài 20 m).',
  }),

  clFill({
    id: 'toan_cl_b096',
    lessonId: 'toan_cl_cd07',
    difficulty: 'van_dung',
    prompt:
      'Bài 96: Chia 30 chiếc kẹo cho 4 bạn sao cho số kẹo của 4 bạn khác nhau đôi một. Hỏi bạn nhận được ÍT kẹo nhất có thể nhận nhiều nhất bao nhiêu chiếc kẹo?',
    expression: '30 chiếc kẹo chia 4 bạn (khác nhau đôi một) ⇒ Bạn ít nhất tối đa = ?',
    steps: [
      {
        label: 'Số kẹo nhiều nhất của bạn ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '6',
        acceptedAnswers: clIntAccepted(6, 'chiếc'),
      },
    ],
    hints: {
      step1: 'Muốn bạn nhận ÍT NHẤT có số kẹo lớn nhất có thể, số kẹo của 4 bạn phải sát nhau nhất có thể: a, a + 1, a + 2, a + 3!',
      step2: 'Tính tổng nhỏ nhất của 4 số khác nhau bắt đầu từ a: a + (a + 1) + (a + 2) + (a + 3) = 4 × a + 6 ≤ 30!',
      step3:
        'Gọi số kẹo của bạn ít nhất là a. Vì số kẹo của 4 bạn khác nhau đôi một nên tổng số kẹo ít nhất là:\na + (a + 1) + (a + 2) + (a + 3) = 4 × a + 6 ≤ 30 ⇒ 4 × a ≤ 24 ⇒ a ≤ 6.\nKhi a = 6, ta chia cho 4 bạn lần lượt là 6, 7, 8, 9 chiếc (tổng 6 + 7 + 8 + 9 = 30 — vừa khít!).\nĐáp số: 6 chiếc kẹo.',
    },
    rubricGuide: 'Đáp số: 6 chiếc kẹo (6, 7, 8, 9 chiếc).',
  }),

  clFill({
    id: 'toan_cl_b097',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 97: Có thể chọn được nhiều nhất bao nhiêu số trong các số tự nhiên từ 1 đến 50 sao cho không có 2 số nào được chọn hơn kém nhau 1 hoặc 2?',
    expression: 'Số lượng số nhiều nhất chọn trong 1..50 (hiệu 2 số bất kì ≥ 3) = ?',
    steps: [
      {
        label: 'Số lượng nhiều nhất',
        placeholder: 'Nhập số',
        displayAnswer: '17',
        acceptedAnswers: clIntAccepted(17, 'số'),
      },
    ],
    hints: {
      step1: 'Chia 50 số thành các nhóm gồm 3 số liên tiếp: (1; 2; 3), (4; 5; 6), …, (46; 47; 48) và nhóm cuối (49; 50).',
      step2: 'Có bao nhiêu nhóm tất cả? Trong mỗi nhóm chỉ được chọn tối đa 1 số!',
      step3:
        '• Chia 50 số thành 17 nhóm: 16 nhóm 3 số liên tiếp (1; 2; 3), (4; 5; 6), …, (46; 47; 48) và 1 nhóm cuối (49; 50).\n• Trong mỗi nhóm, hai số bất kì hơn kém nhau 1 hoặc 2 nên chỉ chọn được tối đa 1 số ⇒ chọn tối đa 17 số.\n• Cách chọn đúng 17 số: 1, 4, 7, 10, …, 46, 49 (các số chia 3 dư 1).\nĐáp số: 17 số.',
    },
    rubricGuide: 'Đáp số: 17 số (17 nhóm: (1;2;3)..(46;47;48) và (49;50); chọn 1, 4, 7, …, 49).',
  }),

  clFill({
    id: 'toan_cl_b098',
    lessonId: 'toan_cl_cd07',
    difficulty: 'nang_cao',
    prompt:
      'Bài 98: Viết số 12 thành tổng của một vài số tự nhiên rồi nhân các số đó lại với nhau. Tìm giá trị lớn nhất có thể của tích thu được.',
    expression: 'Tách 12 thành tổng các số tự nhiên ⇒ Tích lớn nhất = ?',
    steps: [
      {
        label: 'Giá trị lớn nhất của tích',
        placeholder: 'Nhập số',
        displayAnswer: '81',
        acceptedAnswers: clIntAccepted(81),
      },
    ],
    hints: {
      step1: 'Nhận xét: số ≥ 5 tách ra luôn cho tích lớn hơn (VD: 5 < 2 × 3 = 6; 6 < 3 × 3 = 9), còn số 4 = 2 × 2. Không nên dùng số 1!',
      step2: 'So sánh tách toàn số 2 (2 × 2 × 2 × 2 × 2 × 2 = 64) và tách toàn số 3 (3 × 3 × 3 × 3 = 81)!',
      step3:
        '• Không dùng số 1 (vì 1 + a cho tích 1 × a < a + 1).\n• Mọi số a ≥ 5 tách thành 3 + (a − 3) đều cho tích lớn hơn (vì 3 × (a − 3) > a với a ≥ 5).\n• Ngoài ra 3 + 3 = 2 + 2 + 2 = 6 nhưng 3 × 3 = 9 > 2 × 2 × 2 = 8 nên ưu tiên tối đa các số 3!\n• Vì 12 = 3 + 3 + 3 + 3 nên tích lớn nhất là: 3 × 3 × 3 × 3 = 81.\nĐáp số: 81.',
    },
    rubricGuide: 'Đáp số: 81 (12 = 3 + 3 + 3 + 3 ⇒ 3 × 3 × 3 × 3 = 81).',
  }),

  // =========================================================================
  // CHỦ ĐỀ 8: Ô CHỮ SỐ VÀ SỐ HỌC SUY LUẬN (Bài 99 → Bài 116)
  // =========================================================================
  clFill({
    id: 'toan_cl_b099',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 99: Tìm một số có 2 chữ số, biết rằng nếu viết thêm chữ số 0 vào giữa hai chữ số của nó thì được số mới gấp 9 lần số ban đầu.',
    expression: 'a0b = 9 × ab ⇒ Tìm số có 2 chữ số ab',
    steps: [
      {
        label: 'Số có 2 chữ số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: clIntAccepted(45),
      },
    ],
    hints: {
      step1: 'Phân tích theo cấu tạo số: 100 × a + b = 9 × (10 × a + b).',
      step2: 'Rút gọn hai vế: 100 × a + b = 90 × a + 9 × b ⇒ 10 × a = 8 × b ⇒ 5 × a = 4 × b!',
      step3:
        'Gọi số cần tìm là ab (1 ≤ a ≤ 9, 0 ≤ b ≤ 9). Theo đề bài:\n100 × a + b = 9 × (10 × a + b) = 90 × a + 9 × b\n⇒ 10 × a = 8 × b ⇒ 5 × a = 4 × b.\nVì 5 × a chia hết cho 4 nên a chia hết cho 4, mà a khác 0 và b ≤ 9 ⇒ a = 4, b = 5.\nThử lại: 405 : 45 = 9 (đúng!).\nĐáp số: 45.',
    },
    rubricGuide: 'Đáp số: 45 (405 = 9 × 45).',
  }),

  clMc({
    id: 'toan_cl_b100',
    lessonId: 'toan_cl_cd08',
    difficulty: 'co_ban',
    prompt:
      'Bài 100: Tìm tất cả các số có dạng 2a5b (a, b là các chữ số) chia hết cho 45.',
    options: ['2250 và 2655', '2150 và 2655', '2250 và 2755', '2055 và 2955'],
    correctIndex: 0,
    explanation:
      'Số chia hết cho 45 phải đồng thời chia hết cho 5 và chia hết cho 9 (vì 45 = 5 × 9).\n• Chia hết cho 5 ⇒ b = 0 hoặc b = 5.\n• Nếu b = 0: tổng các chữ số là 2 + a + 5 + 0 = 7 + a chia hết cho 9 ⇒ a = 2 ⇒ số 2250.\n• Nếu b = 5: tổng các chữ số là 2 + a + 5 + 5 = 12 + a chia hết cho 9 ⇒ a = 6 ⇒ số 2655.\nĐáp số: 2250 và 2655.',
    hints: {
      step1: '45 = 5 × 9 (hai số nguyên tố cùng nhau), nên số chia hết cho 45 phải vừa chia hết cho 5 vừa chia hết cho 9.',
      step2: 'Chia hết cho 5 cho b ∈ {0; 5}; thay từng giá trị b vào dấu hiệu chia hết cho 9 để tìm a.',
      step3:
        '• Chia hết cho 5 ⇒ b = 0 hoặc b = 5.\n• Với b = 0: 2 + a + 5 + 0 = 7 + a chia hết cho 9 ⇒ a = 2 (số 2250).\n• Với b = 5: 2 + a + 5 + 5 = 12 + a chia hết cho 9 ⇒ a = 6 (số 2655).\nĐáp số: 2250 và 2655.',
    },
  }),

  clFill({
    id: 'toan_cl_b101',
    lessonId: 'toan_cl_cd08',
    difficulty: 'co_ban',
    prompt:
      'Bài 101: Tìm hai số tự nhiên liên tiếp có tích bằng 1190.',
    expression: 'n × (n + 1) = 1190 ⇒ Tìm hai số đó',
    steps: [
      {
        label: 'Số bé',
        placeholder: 'Nhập số',
        displayAnswer: '34',
        acceptedAnswers: clIntAccepted(34),
      },
      {
        label: 'Số lớn',
        placeholder: 'Nhập số',
        displayAnswer: '35',
        acceptedAnswers: clIntAccepted(35),
      },
    ],
    hints: {
      step1: 'Ước lượng khoảng: 30 × 30 = 900 < 1190 < 40 × 40 = 1600 nên hai số nằm giữa 30 và 40.',
      step2: 'Vì tích tận cùng bằng 0 nên một trong hai số tận cùng bằng 5 (là 35)! Thử 34 × 35 và 35 × 36.',
      step3:
        '• 30 × 30 = 900 < 1190 < 40 × 40 = 1600.\n• Tích tận cùng là 0 ⇒ phải có số chia hết cho 5 ⇒ một số là 35.\n• Thử: 34 × 35 = 1190 (đúng!).\nĐáp số: 34 và 35.',
    },
    rubricGuide: 'Đáp số: 34 và 35 (34 × 35 = 1190).',
  }),

  clFill({
    id: 'toan_cl_b102',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 102: Trong một phép chia có dư, thương bằng 7 và số dư bằng 5. Biết tổng của số bị chia, số chia, thương và số dư bằng 129. Tìm số bị chia.',
    expression: 'SBC + SC + 7 + 5 = 129 và SBC = 7 × SC + 5 ⇒ Tìm SBC',
    steps: [
      {
        label: 'Số bị chia',
        placeholder: 'Nhập số',
        displayAnswer: '103',
        acceptedAnswers: clIntAccepted(103),
      },
    ],
    hints: {
      step1: 'Tìm tổng (số bị chia + số chia) = 129 − 7 − 5 = 117.',
      step2: 'Thay số bị chia = 7 × số chia + 5 vào tổng trên: 8 × số chia + 5 = 117 ⇒ tìm số chia rồi suy ra số bị chia!',
      step3:
        '• Tổng của số bị chia và số chia: 129 − (7 + 5) = 117.\n• Vì số bị chia = 7 × số chia + 5 nên: (7 × số chia + 5) + số chia = 117 ⇒ 8 × số chia = 112 ⇒ số chia = 112 : 8 = 14 (thỏa mãn 14 > 5).\n• Số bị chia: 14 × 7 + 5 = 103.\nĐáp số: 103.',
    },
    rubricGuide: 'Đáp số: 103 (số chia = 14; thử lại: 103 + 14 + 7 + 5 = 129).',
  }),

  clMc({
    id: 'toan_cl_b103',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 103: Tìm các chữ số a, b khác 0 sao cho tích hai số có hai chữ số ab × ba = 736.',
    options: [
      'a = 2, b = 3 hoặc a = 3, b = 2 (tức 23 × 32 = 736)',
      'a = 1, b = 6 hoặc a = 6, b = 1',
      'a = 2, b = 4 hoặc a = 4, b = 2',
      'a = 4, b = 4',
    ],
    correctIndex: 0,
    explanation:
      '• Chữ số tận cùng của ab × ba là chữ số tận cùng của b × a, phải bằng 6 ⇒ các cặp (a; b) có thể là (1; 6), (2; 3), (2; 8), (4; 4), (4; 9), (6; 6), (7; 8).\n• Ước lượng: 736 < 30 × 30 = 900 nên số bé trong hai số phải nhỏ hơn 28 (vì 28 × 28 = 784 > 736).\n• Thử nhanh: 16 × 61 = 976 (loại); 23 × 32 = 736 (đúng!).\nĐáp số: a = 2, b = 3 hoặc a = 3, b = 2.',
    hints: {
      step1: 'Xét chữ số tận cùng của tích a × b phải bằng 6!',
      step2: 'Ước lượng độ lớn 736: thử với cặp nhỏ (1; 6) và (2; 3).',
      step3:
        'Chữ số tận cùng của a × b bằng 6. Thử các cặp chữ số nhỏ:\n• (1; 6): 16 × 61 = 976 > 736.\n• (2; 3): 23 × 32 = 736 (đúng!).\n(Các cặp khác như (2; 8) cho 28 × 82 > 2000; (4; 4) cho 44 × 44 > 1600 đều lớn hơn 736).\nĐáp số: a = 2, b = 3 hoặc a = 3, b = 2.',
    },
  }),

  clFill({
    id: 'toan_cl_b104',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 104: Có bao nhiêu số có 3 chữ số chia hết cho 6, có chữ số hàng đơn vị bằng 4 và tổng các chữ số bằng 12?',
    expression: 'Số có dạng ab4 chia hết cho 6 với a + b + 4 = 12',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8, 'số'),
      },
    ],
    hints: {
      step1: 'Số có hàng đơn vị là 4 (chẵn) và tổng các chữ số bằng 12 (chia hết cho 3) thì TỰ ĐỘNG chia hết cho 6!',
      step2: 'Do đó chỉ cần đếm các cặp chữ số (a; b) với 1 ≤ a ≤ 9, 0 ≤ b ≤ 9 sao cho a + b = 12 − 4 = 8!',
      step3:
        'Gọi số đó là ab4 (1 ≤ a ≤ 9, 0 ≤ b ≤ 9).\n• Vì hàng đơn vị là 4 (chẵn) nên chia hết cho 2; tổng các chữ số bằng 12 chia hết cho 3 ⇒ mọi số dạng ab4 có tổng các chữ số bằng 12 đều chia hết cho 6!\n• Ta cần a + b = 12 − 4 = 8.\n• Với a lần lượt từ 1 đến 8, ta có b = 8 − a: 174, 264, 354, 444, 534, 624, 714, 804.\nCó tất cả 8 số.\nĐáp số: 8 số.',
    },
    rubricGuide: 'Đáp số: 8 số (174, 264, 354, 444, 534, 624, 714, 804).',
  }),

  clFill({
    id: 'toan_cl_b105',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 105: Tìm chữ số a, b để số 1a2b chia hết cho 3 và chia cho 5 dư 2. Hỏi có tất cả bao nhiêu số thỏa mãn và số lớn nhất trong các số đó là số nào?',
    expression: '1a2b chia hết cho 3 và chia 5 dư 2',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '6',
        acceptedAnswers: clIntAccepted(6, 'số'),
      },
      {
        label: 'Số lớn nhất thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '1827',
        acceptedAnswers: clIntAccepted(1827),
      },
    ],
    hints: {
      step1: 'Số chia cho 5 dư 2 có chữ số tận cùng b bằng mấy? (b = 2 hoặc b = 7).',
      step2: 'Với mỗi giá trị của b, xét tổng các chữ số (1 + a + 2 + b) chia hết cho 3 để tìm các giá trị của a.',
      step3:
        '• Chia 5 dư 2 ⇒ b = 2 hoặc b = 7.\n• Với b = 2: 1 + a + 2 + 2 = 5 + a chia hết cho 3 ⇒ a ∈ {1; 4; 7} ⇒ được 3 số: 1122, 1422, 1722.\n• Với b = 7: 1 + a + 2 + 7 = 10 + a chia hết cho 3 ⇒ a ∈ {2; 5; 8} ⇒ được 3 số: 1227, 1527, 1827.\nTổng cộng có 6 số; số lớn nhất là 1827.\nĐáp số: 6 số (1122, 1422, 1722, 1227, 1527, 1827); số lớn nhất 1827.',
    },
    rubricGuide: 'Đáp số: 6 số (1122, 1422, 1722, 1227, 1527, 1827); lớn nhất là 1827.',
  }),

  clMc({
    id: 'toan_cl_b106',
    lessonId: 'toan_cl_cd08',
    difficulty: 'nang_cao',
    prompt:
      'Bài 106: Tìm tất cả các số có 2 chữ số mà giá trị của số đó bằng đúng 3 lần tích hai chữ số của nó.',
    options: ['15 và 24', '15 và 36', '12 và 24', 'Chỉ có số 15'],
    correctIndex: 0,
    explanation:
      'Gọi số có 2 chữ số là ab (1 ≤ a ≤ 9, 1 ≤ b ≤ 9). Theo đề bài: 10 × a + b = 3 × a × b.\n• Vế phải chia hết cho a nên b phải chia hết cho a ⇒ đặt b = k × a (k ≥ 1).\n• Thay vào: 10 × a + k × a = 3 × a × k × a ⇒ 10 + k = 3 × k × a ⇒ k × (3 × a − 1) = 10.\n• Vì 10 có các ước 1, 2, 5, 10:\n  – 3 × a − 1 = 2 ⇒ a = 1, k = 5 ⇒ b = 5 ⇒ số 15 (3 × 1 × 5 = 15).\n  – 3 × a − 1 = 5 ⇒ a = 2, k = 2 ⇒ b = 4 ⇒ số 24 (3 × 2 × 4 = 24).\n  – 3 × a − 1 = 1 hay 10 không cho a nguyên.\nĐáp số: 15 và 24.',
    hints: {
      step1: 'Viết phương trình cấu tạo số: 10 × a + b = 3 × a × b ⇒ nhận xét b phải chia hết cho a (đặt b = k × a).',
      step2: 'Chia cả hai vế cho a: 10 + k = 3 × k × a ⇒ k × (3 × a − 1) = 10. Thử các ước của 10!',
      step3:
        'Ta có 10 × a + b = 3 × a × b ⇒ b chia hết cho a. Đặt b = k × a:\n10 + k = 3 × k × a ⇒ k × (3 × a − 1) = 10.\nCác ước của 10 là 1, 2, 5, 10:\n• 3 × a − 1 = 2 ⇒ a = 1, k = 5 ⇒ b = 5 ⇒ số 15.\n• 3 × a − 1 = 5 ⇒ a = 2, k = 2 ⇒ b = 4 ⇒ số 24.\nĐáp số: 15 và 24.',
    },
  }),

  clFill({
    id: 'toan_cl_b107',
    lessonId: 'toan_cl_cd08',
    difficulty: 'co_ban',
    prompt:
      'Bài 107: Tìm số tự nhiên nhỏ nhất lớn hơn 1 mà khi chia cho 2, 3, 4, 5 và 6 đều dư 1.',
    expression: 'Số tự nhiên nhỏ nhất (> 1) chia 2, 3, 4, 5, 6 đều dư 1 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '61',
        acceptedAnswers: clIntAccepted(61),
      },
    ],
    hints: {
      step1: 'Gọi số cần tìm là N. Khi bớt đi 1 thì (N − 1) chia hết cho cả 2, 3, 4, 5 và 6!',
      step2: 'Tìm số nhỏ nhất lớn hơn 0 chia hết cho 2, 3, 4, 5 và 6 (là 60), rồi cộng 1!',
      step3:
        'Gọi số cần tìm là N (N > 1). Vì N chia cho 2, 3, 4, 5, 6 đều dư 1 nên (N − 1) > 0 và (N − 1) chia hết cho 2, 3, 4, 5, 6.\nSố nhỏ nhất khác 0 chia hết cho 2, 3, 4, 5, 6 là 60.\nSuy ra N = 60 + 1 = 61.\nĐáp số: 61.',
    },
    rubricGuide: 'Đáp số: 61 (60 + 1 = 61).',
  }),

  clFill({
    id: 'toan_cl_b108',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 108: Tìm các chữ số khác nhau A, B, C, D (A ≠ 0, B ≠ 0) thỏa mãn phép cộng:\nAB + AC = BBD.',
    expression: 'AB + AC = BBD (A, B, C, D là các chữ số khác nhau)',
    steps: [
      {
        label: 'Giá trị của A',
        placeholder: 'Nhập chữ số',
        displayAnswer: '5',
        acceptedAnswers: clIntAccepted(5),
      },
      {
        label: 'Giá trị của B',
        placeholder: 'Nhập chữ số',
        displayAnswer: '1',
        acceptedAnswers: clIntAccepted(1),
      },
      {
        label: 'Giá trị của C',
        placeholder: 'Nhập chữ số',
        displayAnswer: '9',
        acceptedAnswers: clIntAccepted(9),
      },
      {
        label: 'Giá trị của D',
        placeholder: 'Nhập chữ số',
        displayAnswer: '0',
        acceptedAnswers: clIntAccepted(0),
      },
    ],
    hints: {
      step1: 'Tổng hai số có 2 chữ số luôn nhỏ hơn 200 ⇒ chữ số hàng trăm B chắc chắn bằng 1!',
      step2: 'Thay B = 1 vào: A1 + AC = 11D ⇒ tổng ở hàng chục là 2 × A (hoặc 2 × A + 1) = 11!',
      step3:
        '• Tổng 2 số có 2 chữ số < 200 ⇒ B = 1.\n• Phép cộng trở thành A1 + AC = 11D.\n• Vì hàng chục là 2 × A + (nhớ) = 11 (lẻ) nên phải có nhớ 1 từ hàng đơn vị và 2 × A + 1 = 11 ⇒ A = 5.\n• Ở hàng đơn vị có nhớ 1: 1 + C ≥ 10 ⇒ C = 9 và D = 0.\nThử lại: 51 + 59 = 110 (đúng!).\nĐáp số: A = 5, B = 1, C = 9, D = 0.',
    },
    rubricGuide: 'Đáp số: A = 5, B = 1, C = 9, D = 0 (51 + 59 = 110).',
  }),

  clFill({
    id: 'toan_cl_b109',
    lessonId: 'toan_cl_cd08',
    difficulty: 'nang_cao',
    prompt:
      'Bài 109: Tìm các chữ số khác nhau A, B, C, D (A ≠ 0, B ≠ 0) thỏa mãn phép cộng:\nAC + BA = BDB.',
    expression: 'AC + BA = BDB (A, B, C, D là các chữ số khác nhau)',
    steps: [
      {
        label: 'Giá trị của A',
        placeholder: 'Nhập chữ số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8),
      },
      {
        label: 'Giá trị của B',
        placeholder: 'Nhập chữ số',
        displayAnswer: '1',
        acceptedAnswers: clIntAccepted(1),
      },
      {
        label: 'Giá trị của C',
        placeholder: 'Nhập chữ số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3),
      },
      {
        label: 'Giá trị của D',
        placeholder: 'Nhập chữ số',
        displayAnswer: '0',
        acceptedAnswers: clIntAccepted(0),
      },
    ],
    hints: {
      step1: 'Tổng hai số có 2 chữ số < 200 ⇒ B = 1. Phép cộng thành: AC + 1A = 1D1.',
      step2: 'Ở hàng đơn vị: C + A tận cùng bằng 1 (có thể bằng 1 hoặc 11). Vì A + 1 + (nhớ) ≥ 10 nên A ≥ 8!',
      step3:
        '• B = 1 ⇒ AC + 1A = 1D1.\n• Để có nhớ sang hàng trăm: A + 1 + (nhớ từ hàng đơn vị) ≥ 10 ⇒ A = 8 hoặc A = 9.\n• Nếu A = 9: C + 9 tận cùng 1 ⇒ C = 2 (nhớ 1), khi đó hàng chục 9 + 1 + 1 = 11 ⇒ D = 1 = B (loại vì các chữ số phải khác nhau!).\n• Nếu A = 8: C + 8 tận cùng 1 ⇒ C = 3 (nhớ 1), hàng chục 8 + 1 + 1 = 10 ⇒ D = 0 (khác 8, 1, 3 — đúng!).\nThử lại: 83 + 18 = 101.\nĐáp số: A = 8, B = 1, C = 3, D = 0.',
    },
    rubricGuide: 'Đáp số: A = 8, B = 1, C = 3, D = 0 (83 + 18 = 101).',
  }),

  clFill({
    id: 'toan_cl_b110',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 110: Tìm các chữ số khác nhau T, O, G, U (T ≠ 0, G ≠ 0, O ≠ 0) thỏa mãn phép cộng:\nTO + GO = OUT.',
    expression: 'TO + GO = OUT (T, O, G, U là các chữ số khác nhau)',
    steps: [
      {
        label: 'Giá trị của T',
        placeholder: 'Nhập chữ số',
        displayAnswer: '2',
        acceptedAnswers: clIntAccepted(2),
      },
      {
        label: 'Giá trị của O',
        placeholder: 'Nhập chữ số',
        displayAnswer: '1',
        acceptedAnswers: clIntAccepted(1),
      },
      {
        label: 'Giá trị của G',
        placeholder: 'Nhập chữ số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8),
      },
      {
        label: 'Giá trị của U',
        placeholder: 'Nhập chữ số',
        displayAnswer: '0',
        acceptedAnswers: clIntAccepted(0),
      },
    ],
    hints: {
      step1: 'Tổng hai số có 2 chữ số < 200 ⇒ O = 1!',
      step2: 'Thay O = 1 vào hàng đơn vị: 1 + 1 = T ⇒ T = 2 (không nhớ!). Thay vào hàng chục: 2 + G = 10 + U!',
      step3:
        '• Tổng 2 số có 2 chữ số < 200 ⇒ O = 1.\n• Hàng đơn vị: O + O = 1 + 1 = 2 ⇒ T = 2 (không nhớ).\n• Hàng chục: T + G = 10 + U ⇒ 2 + G = 10 + U.\n• Vì G ≤ 9 nên 2 + G ≤ 11 ⇒ U = 0 hoặc U = 1. Mà O = 1 nên U ≠ 1 ⇒ U = 0 ⇒ G = 8.\nThử lại: 21 + 81 = 102 (đúng!).\nĐáp số: T = 2, O = 1, G = 8, U = 0.',
    },
    rubricGuide: 'Đáp số: T = 2, O = 1, G = 8, U = 0 (21 + 81 = 102).',
  }),

  clFill({
    id: 'toan_cl_b111',
    lessonId: 'toan_cl_cd08',
    difficulty: 'nang_cao',
    prompt:
      'Bài 111: Tìm số có 4 chữ số ABCD (A ≠ 0, D ≠ 0) sao cho:\nABCD × 9 = DCBA.',
    expression: 'ABCD × 9 = DCBA ⇒ Tìm số ABCD',
    steps: [
      {
        label: 'Số ABCD cần tìm',
        placeholder: 'Nhập số có 4 chữ số',
        displayAnswer: '1089',
        acceptedAnswers: clIntAccepted(1089),
      },
    ],
    hints: {
      step1: 'Số có 4 chữ số nhân với 9 vẫn ra số có 4 chữ số ⇒ A bắt buộc bằng mấy? (A = 1, kéo theo D = 9!).',
      step2: 'Vì 1 × 9 = 9 nên ở phép nhân B × 9 KHÔNG được nhớ sang hàng nghìn ⇒ B = 0 hoặc B = 1. Kiểm tra cả hai!',
      step3:
        '• ABCD × 9 vẫn có 4 chữ số ⇒ A = 1 ⇒ D = 9 (vì 1 × 9 = 9, hoặc 9 × 9 = 81 tận cùng 1).\n• Hàng trăm không nhớ sang hàng nghìn ⇒ B = 0 hoặc B = 1.\n• Ở hàng đơn vị: 9 × 9 = 81 (viết 1 nhớ 8). Xét hàng chục: (9 × C + 8) tận cùng bằng B.\n  – Nếu B = 0: 9 × C + 8 tận cùng 0 ⇒ 9 × C tận cùng 2 ⇒ C = 8! Kiểm tra: 1089 × 9 = 9801 (đúng!).\n  – Nếu B = 1: 9 × C + 8 tận cùng 1 ⇒ C = 7; nhưng 1179 × 9 = 10611 (5 chữ số — loại).\nĐáp số: 1089.',
    },
    rubricGuide: 'Đáp số: 1089 (1089 × 9 = 9801).',
  }),

  clFill({
    id: 'toan_cl_b112',
    lessonId: 'toan_cl_cd08',
    difficulty: 'nang_cao',
    prompt:
      'Bài 112: Tìm số có 3 chữ số bằng đúng 11 lần tổng các chữ số của nó.',
    expression: 'abc = 11 × (a + b + c) ⇒ Tìm số abc',
    steps: [
      {
        label: 'Số có 3 chữ số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '198',
        acceptedAnswers: clIntAccepted(198),
      },
    ],
    hints: {
      step1: 'Phân tích cấu tạo số: 100 × a + 10 × b + c = 11 × a + 11 × b + 11 × c.',
      step2: 'Rút gọn hai vế: 89 × a = b + 10 × c = cb! Vì cb ≤ 99 nên a chỉ có thể bằng 1!',
      step3:
        'Gọi số cần tìm là abc (1 ≤ a ≤ 9; 0 ≤ b, c ≤ 9). Theo đề bài:\n100 × a + 10 × b + c = 11 × (a + b + c) = 11 × a + 11 × b + 11 × c\n⇒ 89 × a = b + 10 × c.\nVì b + 10 × c ≤ 9 + 90 = 99 và a ≥ 1 nên a = 1.\nKhi đó 10 × c + b = 89 ⇒ c = 8 và b = 9 ⇒ số cần tìm là 198.\nThử lại: 11 × (1 + 9 + 8) = 11 × 18 = 198 (đúng!).\nĐáp số: 198.',
    },
    rubricGuide: 'Đáp số: 198 (11 × (1 + 9 + 8) = 198).',
  }),

  clFill({
    id: 'toan_cl_b113',
    lessonId: 'toan_cl_cd08',
    difficulty: 'nang_cao',
    prompt:
      'Bài 113: Tìm số tự nhiên lớn nhất có 3 chữ số mà khi chia cho 7 thì dư 3 và khi chia cho 5 thì dư 4.',
    expression: 'Số 3 chữ số lớn nhất chia 7 dư 3 và chia 5 dư 4 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '969',
        acceptedAnswers: clIntAccepted(969),
      },
    ],
    hints: {
      step1: 'Tìm số nhỏ nhất thỏa mãn cả hai điều kiện: thử các số chia 7 dư 3 (3, 10, 17, 24, 31) xem số nào chia 5 dư 4 → số 24!',
      step2: 'Mọi số thỏa mãn đều có dạng 35 × k + 24 (vì 35 = 7 × 5). Tìm k lớn nhất để 35 × k + 24 ≤ 999!',
      step3:
        '• Các số chia 7 dư 3 là: 3, 10, 17, 24, … Trong đó 24 chia 5 dư 4.\n• Số thỏa mãn cả hai điều kiện có dạng 35 × k + 24 (do 7 × 5 = 35).\n• Ta cần 35 × k + 24 ≤ 999 ⇒ 35 × k ≤ 975 ⇒ k ≤ 27 (vì 35 × 27 = 945).\n• Số lớn nhất là: 945 + 24 = 969.\nThử lại: 969 = 7 × 138 + 3 và 969 = 5 × 193 + 4 (đúng!).\nĐáp số: 969.',
    },
    rubricGuide: 'Đáp số: 969 (35 × 27 + 24 = 969).',
  }),

  clFill({
    id: 'toan_cl_b114',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 114: Tìm số tự nhiên nhỏ nhất có 3 chữ số mà khi chia cho 4 dư 1, chia cho 5 dư 2 và chia cho 6 dư 3.',
    expression: 'Số 3 chữ số nhỏ nhất chia 4 dư 1, chia 5 dư 2, chia 6 dư 3 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '117',
        acceptedAnswers: clIntAccepted(117),
      },
    ],
    hints: {
      step1: 'Nhận xét hiệu giữa số chia và số dư: 4 − 1 = 3; 5 − 2 = 3; 6 − 3 = 3 — đều thiếu đúng 3!',
      step2: 'Vậy (N + 3) chia hết cho cả 4, 5 và 6 (tức chia hết cho 60). Tìm bội của 60 nhỏ nhất sao cho N ≥ 100!',
      step3:
        'Gọi số cần tìm là N. Vì 4 − 1 = 5 − 2 = 6 − 3 = 3 nên (N + 3) chia hết cho cả 4, 5 và 6.\nSố nhỏ nhất khác 0 chia hết cho 4, 5, 6 là 60 ⇒ N + 3 là bội của 60: 60, 120, 180, …\n• N + 3 = 60 ⇒ N = 57 (chỉ có 2 chữ số — loại).\n• N + 3 = 120 ⇒ N = 117 (3 chữ số nhỏ nhất!).\nĐáp số: 117.',
    },
    rubricGuide: 'Đáp số: 117 (120 − 3 = 117).',
  }),

  clFill({
    id: 'toan_cl_b115',
    lessonId: 'toan_cl_cd08',
    difficulty: 'co_ban',
    prompt:
      'Bài 115: Tìm số tự nhiên nhỏ nhất mà khi chia cho 7 dư 5 và khi chia cho 9 dư 7.',
    expression: 'Số tự nhiên nhỏ nhất chia 7 dư 5 và chia 9 dư 7 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '61',
        acceptedAnswers: clIntAccepted(61),
      },
    ],
    hints: {
      step1: 'Nhận xét: 7 − 5 = 2 và 9 − 7 = 2 — đều thiếu đúng 2!',
      step2: 'Vậy (N + 2) chia hết cho cả 7 và 9 ⇒ nhỏ nhất là 7 × 9 = 63.',
      step3:
        'Gọi số cần tìm là N. Vì 7 − 5 = 9 − 7 = 2 nên (N + 2) chia hết cho cả 7 và 9.\nSố nhỏ nhất khác 0 chia hết cho 7 và 9 là 7 × 9 = 63.\nSuy ra N = 63 − 2 = 61.\nĐáp số: 61.',
    },
    rubricGuide: 'Đáp số: 61 (63 − 2 = 61).',
  }),

  clFill({
    id: 'toan_cl_b116',
    lessonId: 'toan_cl_cd08',
    difficulty: 'van_dung',
    prompt:
      'Bài 116: Tìm số tự nhiên nhỏ nhất (lớn hơn 0) mà khi chia cho 9 dư 8, chia cho 10 dư 9 và chia cho 11 dư 10.',
    expression: 'Số tự nhiên nhỏ nhất chia 9 dư 8, chia 10 dư 9, chia 11 dư 10 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '989',
        acceptedAnswers: clIntAccepted(989),
      },
    ],
    hints: {
      step1: 'Nhận xét: 9 − 8 = 10 − 9 = 11 − 10 = 1 — đều thiếu đúng 1!',
      step2: 'Do đó (N + 1) chia hết cho cả 9, 10 và 11; vì 9, 10, 11 đôi một nguyên tố cùng nhau nên bội chung nhỏ nhất là 9 × 10 × 11 = 990.',
      step3:
        'Gọi số cần tìm là N. Vì 9 − 8 = 10 − 9 = 11 − 10 = 1 nên (N + 1) chia hết cho 9, 10 và 11.\nSố nhỏ nhất khác 0 chia hết cho 9, 10 và 11 là 9 × 10 × 11 = 990.\nSuy ra N = 990 − 1 = 989.\nĐáp số: 989.',
    },
    rubricGuide: 'Đáp số: 989 (990 − 1 = 989).',
  }),
];
