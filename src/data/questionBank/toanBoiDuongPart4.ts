import { Question } from '../../types/curriculum';
import {
  fracAccepted,
  intAccepted,
  tdhFill,
  tdhMatch,
  tdhMc,
  tdhTf,
  tdhWordProblem,
} from './toanBoiDuongHelpers';

/**
 * Ngân hàng câu hỏi Bồi dưỡng Toán 4 (Trần Diên Hiển) — Phần 4: Tuần 23 đến Tuần 26.
 * Phân bổ 100% vào các chuyên đề / bài học Toán lớp 4 hiện có, đồng bộ định dạng Toán học và hình vẽ SVG.
 */
export const TOAN_BOI_DUONG_PART4_QUESTIONS: Question[] = [
  // ===========================================================================
  // TUẦN 23
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w23_p1_b1',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Bài 1) Đúng ghi Đ, sai ghi S về quy tắc cộng hai phân số:',
    points: 1.5,
    items: [
      {
        text: 'Khi cộng hai phân số, ta cộng tử số với tử số và cộng mẫu số với mẫu số.',
        isTrue: false,
        explanation:
          'Không bao giờ cộng mẫu số với mẫu số khi cộng phân số → Sai (S).',
      },
      {
        text: 'Khi cộng hai phân số có cùng mẫu số, ta cộng tử số với tử số và giữ nguyên mẫu số.',
        isTrue: true,
        explanation: 'Quy tắc chuẩn cộng hai phân số cùng mẫu số → Đúng (Đ).',
      },
      {
        text: 'Khi cộng hai phân số không cùng mẫu số, ta quy đồng mẫu số rồi cộng tử số với tử số và giữ nguyên mẫu số chung.',
        isTrue: true,
        explanation: 'Quy tắc chuẩn cộng hai phân số khác mẫu số → Đúng (Đ).',
      },
    ],
    hints: [
      'Cộng hai phân số cùng mẫu: cộng hai tử số, giữ nguyên mẫu số.',
      'Cộng hai phân số khác mẫu: quy đồng mẫu số rồi cộng hai phân số cùng mẫu đó.',
      'Đáp án lần lượt là: S, Đ, Đ.',
    ],
    rubricGuide: 'a) S · b) Đ · c) Đ.',
  }),

  tdhFill({
    id: 'toan_tdh_w23_p1_b2_3_4',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Bài 2, 3, 4) Tìm số thích hợp, tìm phân số bằng số tự nhiên và sắp xếp phân số:',
    points: 3,
    steps: [
      {
        label: 'Bài 2a: 7/16 + ?/8 = 17/16. Số thích hợp thay cho dấu ? là:',
        accepted: intAccepted(5),
        display: '5',
      },
      {
        label: 'Bài 2b: ?/12 + 13/24 = 23/24. Số thích hợp thay cho dấu ? là:',
        accepted: intAccepted(5),
        display: '5',
      },
      {
        label: 'Bài 3: Trung bình cộng của tử số và mẫu số bằng 8; phân số đó bằng một số tự nhiên. Viết một phân số thoả mãn (ví dụ 8/8; 12/4; 14/2 hoặc 15/1):',
        accepted: ['8/8', '12/4', '14/2', '15/1'],
        display: '8/8 (hoặc 12/4; 14/2; 15/1)',
      },
      {
        label: 'Bài 4a: Xếp 17/26; 16/25; 15/29; 14/33 theo thứ tự từ BÉ đến LỚN:',
        accepted: [
          '14/33; 15/29; 16/25; 17/26',
          '14/33, 15/29, 16/25, 17/26',
        ],
        display: '14/33; 15/29; 16/25; 17/26',
      },
      {
        label: 'Bài 4b: Xếp 23/12; 5/2; 33/17; 8/3 theo thứ tự từ LỚN đến BÉ:',
        accepted: [
          '8/3; 5/2; 33/17; 23/12',
          '8/3, 5/2, 33/17, 23/12',
        ],
        display: '8/3; 5/2; 33/17; 23/12',
      },
    ],
    hints: [
      'Bài 2a: ?/8 = 17/16 − 7/16 = 10/16 = 5/8 → ? = 5. Bài 2b: ?/12 = 10/24 = 5/12 → ? = 5.',
      'Bài 3: Tổng tử và mẫu là 8 × 2 = 16 và tử chia hết cho mẫu → 8/8, 12/4, 14/2, 15/1.',
      'Bài 4a: 14/33 < 15/29 < 16/25 < 17/26 (tử tăng, mẫu giảm hoặc so sánh phần bù 9/25 > 9/26). Bài 4b: 8/3 > 5/2 > 2 > 33/17 > 23/12.',
    ],
    rubricGuide: 'B2: 5; 5 · B3: 8/8; 12/4; 14/2; 15/1 · B4a: 14/33; 15/29; 16/25; 17/26 · B4b: 8/3; 5/2; 33/17; 23/12.',
  }),

  tdhFill({
    id: 'toan_tdh_w23_p1_b5_6_7_8',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Bài 5 – Bài 8) Dãy số quy luật, cộng ba phân số và cắt mảnh bìa hình chữ nhật:',
    points: 3.5,
    steps: [
      {
        label: 'Bài 5a: Hai số hạng tiếp theo của dãy 1; 3; 6; 10; ...:',
        accepted: ['15; 21', '15, 21', '15 và 21'],
        display: '15; 21',
      },
      {
        label: 'Bài 5b: Hai số hạng tiếp theo của dãy 1; 2; 2; 4; 8; ...:',
        accepted: ['32; 256', '32, 256', '32 và 256'],
        display: '32; 256',
      },
      {
        label: 'Bài 5c: Hai số hạng tiếp theo của dãy 1; 2; 6; 24; ...:',
        accepted: ['120; 720', '120, 720', '120 và 720'],
        display: '120; 720',
      },
      {
        label: 'Bài 5d: Hai số hạng tiếp theo của dãy 1; 1; 2; 2; 4; 16; ... (mỗi số từ số thứ 4 bằng tích 3 số liền trước):',
        accepted: ['128; 8192', '128, 8192', '128; 8 192', '128 và 8 192'],
        display: '128; 8 192',
      },
      {
        label: 'Bài 6: Tích tử và mẫu bằng 315, trung bình cộng bằng 34. Viết một phân số thoả mãn:',
        accepted: ['5/63', '63/5'],
        display: '5/63 (hoặc 63/5)',
      },
      {
        label: 'Bài 7a: Tổng của ba phân số 1/6; 1/14 và 5/7 (rút gọn tối giản):',
        accepted: fracAccepted(20, 21),
        display: '20/21',
      },
      {
        label: 'Bài 7b: Tổng của ba phân số 1/3; 4/5 và 5/7:',
        accepted: fracAccepted(194, 105),
        display: '194/105',
      },
      {
        label: 'Bài 8: Mảnh bìa chữ nhật 14 cm × 2 dm cắt thành 2 mảnh có hiệu diện tích 120 cm². Diện tích mảnh nhỏ và mảnh lớn lần lượt là (cm²):',
        accepted: ['80; 200', '80, 200', '80 cm² và 200 cm²', '80 và 200'],
        display: '80 cm² và 200 cm²',
      },
    ],
    hints: [
      'Bài 5: a) +2,+3,+4,+5,+6 → 15; 21; b) tích 2 số trước → 32; 256; c) ×2,×3,×4,×5,×6 → 120; 720; d) tích 3 số trước: 2 × 4 × 16 = 128; 4 × 16 × 128 = 8 192.',
      'Bài 6: Tổng 68, tích 315 = 63 × 5 → 5/63 hoặc 63/5. Bài 7a: (7 + 3 + 30)/42 = 40/42 = 20/21; 7b: (35 + 84 + 75)/105 = 194/105.',
      'Bài 8: 2 dm = 20 cm → tổng S = 280 cm², hiệu 120 cm² → mảnh nhỏ 80 cm², mảnh lớn 200 cm².',
    ],
    rubricGuide:
      'B5: (15;21), (32;256), (120;720), (128;8192) · B6: 5/63 hoặc 63/5 · B7: 20/21 và 194/105 · B8: 80 cm² và 200 cm².',
  }),

  tdhFill({
    id: 'toan_tdh_w23_p1_b9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Bài 9) Quan sát Bảng số 4 × 4 (bên trái trong hình vẽ) và tìm số thích hợp thay cho dấu ?:',
    image: 'tdh_w23_bang_4x4_va_hbh.svg',
    imageCaption: 'Bảng số quy luật 4 × 4 (Bài 9) và hình bình hành AMCN (Tự luận Bài 2).',
    points: 1,
    steps: [
      {
        label: 'Số thích hợp thay cho dấu ? ở hàng 4, cột 4 là:',
        accepted: intAccepted(26),
        display: '26',
      },
    ],
    hints: [
      'Xét mối liên hệ giữa 3 số đầu và số cuối cùng trong mỗi hàng.',
      'Hàng 1: 1 × 2 + 3 = 5; Hàng 2: 2 × 3 + 4 = 10; Hàng 3: 3 × 4 + 5 = 17.',
      'Hàng 4: 4 × 5 + 6 = 26.',
    ],
    rubricGuide: 'Số cần điền là 26 (vì 4 × 5 + 6 = 26).',
  }),

  tdhFill({
    id: 'toan_tdh_w23_p2_b1_2',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Tự luận Bài 1, 2) Rút gọn biểu thức tích và tính diện tích hình bình hành AMCN trong hình chữ nhật ABCD:',
    image: 'tdh_w23_bang_4x4_va_hbh.svg',
    imageCaption: 'Hình chữ nhật ABCD có AB = 4 m, BC = 15 dm; M, N là trung điểm AB, CD.',
    points: 2.5,
    steps: [
      {
        label: 'Bài 1a: Tính hợp lí (42 × 15 × 11)/(33 × 30 × 35) =',
        accepted: fracAccepted(1, 5),
        display: '1/5',
      },
      {
        label: 'Bài 1b: Tính hợp lí (132 × 34 × 7)/(24 × 35 × 22) =',
        accepted: fracAccepted(17, 10),
        display: '17/10',
      },
      {
        label: 'Bài 2: Diện tích hình bình hành AMCN bằng bao nhiêu đề-xi-mét vuông (dm²)?',
        accepted: [...intAccepted(300), '300 dm²', '3 m²'],
        display: '300 dm² (hay 3 m²)',
      },
    ],
    hints: [
      'Bài 1a: 42 = 6 × 7, 33 = 3 × 11, 30 = 2 × 15, 35 = 5 × 7 → rút gọn được 1/5.',
      'Bài 1b: 132 = 6 × 22, 34 = 2 × 17, 24 = 6 × 4, 35 = 5 × 7 → rút gọn được 17/10.',
      'Bài 2: Đổi AB = 4 m = 40 dm → đáy AM = 40 : 2 = 20 dm, chiều cao BC = 15 dm → S(AMCN) = 20 × 15 = 300 dm² = 3 m².',
    ],
    rubricGuide: 'B1: 1/5 và 17/10 · B2: 300 dm² (3 m²).',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w23_p2_b3',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Tự luận Bài 3) Giải bài toán cộng ba phân số khác mẫu:',
    problemText:
      'Ba đội vận tải được giao vận chuyển một lô hàng. Trong ngày đầu, đội thứ nhất vận chuyển được 1/5 số hàng, đội thứ hai vận chuyển được 1/4 số hàng và đội thứ ba vận chuyển được 4/15 số hàng. Hỏi cả ba đội đã vận chuyển được bao nhiêu phần số hàng?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tính tổng số phần lô hàng đội thứ nhất và đội thứ hai đã vận chuyển',
        statementOptions: [
          'Cả hai đội đầu đã vận chuyển được số phần lô hàng là:',
          'Đội thứ nhất vận chuyển nhiều hơn đội thứ hai là:',
          'Số phần lô hàng còn lại là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['1/5 + 1/4', '1/4 + 1/5'],
        displayExpression: '1/5 + 1/4',
        acceptedResults: fracAccepted(9, 20),
        displayResult: '9/20',
        unit: 'số hàng',
      },
      {
        stepTitle: 'Bước 2: Tính tổng số phần lô hàng cả ba đội đã vận chuyển',
        statementOptions: [
          'Số phần lô hàng đội thứ ba vận chuyển thêm là:',
          'Cả ba đội đã vận chuyển được số phần lô hàng là:',
          'Hiệu giữa đội thứ ba và hai đội đầu là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['9/20 + 4/15', '1/5 + 1/4 + 4/15'],
        displayExpression: '9/20 + 4/15',
        acceptedResults: fracAccepted(43, 60),
        displayResult: '43/60',
        unit: 'số hàng',
      },
    ],
    acceptedFinalAnswers: fracAccepted(43, 60),
    displayFinalAnswer: '43/60',
    finalAnswerUnit: 'số hàng',
    hints: [
      'Quy đồng mẫu số chung nhỏ nhất của 5, 4 và 15 là 60.',
      '1/5 = 12/60; 1/4 = 15/60; 4/15 = 16/60.',
      'Tổng cả ba đội = (12 + 15 + 16)/60 = 43/60 (số hàng).',
    ],
    rubricGuide: '1/5 + 1/4 + 4/15 = 43/60 số hàng.',
  }),

  tdhFill({
    id: 'toan_tdh_w23_p2_b4_5_6_7',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Tự luận Bài 4 – Bài 7) Các bài toán nâng cao về chia có dư, đếm số và dãy số cách đều:',
    points: 3,
    steps: [
      {
        label: 'Bài 4: Số lẻ nhỏ nhất có ba chữ số khác nhau khi chia cho 3 dư 2 và chia cho 5 dư 3 là:',
        accepted: intAccepted(143),
        display: '143',
      },
      {
        label: 'Bài 5: Có bao nhiêu số có năm chữ số khác nhau chia hết cho 5 và có chữ số hàng trăm bằng 4?',
        accepted: intAccepted(630),
        display: '630',
      },
      {
        label: 'Bài 6: Tổng các số chẵn có bốn chữ số khi chia cho 5 dư 2 là:',
        accepted: intAccepted(4947300),
        display: '4 947 300',
      },
      {
        label: 'Bài 7a: Dãy cách đều ...; 237; 243; 249 có 40 số hạng. Số hạng đầu tiên của dãy là:',
        accepted: intAccepted(15),
        display: '15',
      },
      {
        label: 'Bài 7b: Số hạng thứ 25 của dãy số trên là:',
        accepted: intAccepted(159),
        display: '159',
      },
    ],
    hints: [
      'Bài 4: Số lẻ chia 5 dư 3 phải tận cùng bằng 3 → thử 103, 123, 143 → 143 chia 3 dư 2 và 3 chữ số khác nhau.',
      'Bài 5: Tận cùng là 0 có 8 × 7 × 6 = 336 số; tận cùng là 5 có 7 × 7 × 6 = 294 số → tổng 630 số.',
      'Bài 6: Dãy 1 002; 1 012; ...; 9 992 có 900 số → tổng (1 002 + 9 992) × 900 : 2 = 4 947 300. Bài 7: Khoảng cách 6 → u1 = 249 − 39 × 6 = 15; u25 = 15 + 24 × 6 = 159.',
    ],
    rubricGuide: 'B4: 143 · B5: 630 · B6: 4 947 300 · B7a: 15 · B7b: 159.',
  }),

  tdhMc({
    id: 'toan_tdh_w23_p2_b8',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 23 · Tự luận Bài 8) Quan sát 5 hình (A), (B), (C), (D), (E) và hình mẫu ở phía dưới. Hỏi hình nào có NHIỀU đặc điểm giống hình mẫu nhất và hình nào có NHIỀU đặc điểm khác hình mẫu nhất?',
    image: 'tdh_w23_hinh_giong_khac.svg',
    imageCaption: 'So sánh 5 hình (A)–(E) với hình mẫu (Bài 8 – Tuần 23).',
    options: [
      'Giống nhất: Hình (D) · Khác nhất: Hình (C)',
      'Giống nhất: Hình (A) · Khác nhất: Hình (B)',
      'Giống nhất: Hình (B) · Khác nhất: Hình (E)',
      'Giống nhất: Hình (E) · Khác nhất: Hình (D)',
    ],
    correct: 'a',
    explanation:
      'Hình mẫu có: hình thoi đặt giữa, ngôi sao bên trong hình thoi ở phía trên, hình tròn nằm dưới cùng trong hình thoi và trái tim nằm bên trong hình tròn. Hình (D) giống nhiều đặc điểm nhất (cả 3 chi tiết nằm trong hình thoi, vị trí tròn ở dưới, sao ở trên phải); Hình (C) khác nhiều đặc điểm nhất (trái tim và sao đều nằm ngoài hình thoi, hình tròn lệch góc trái dưới).',
    hints: [
      'Liệt kê vị trí từng chi tiết của hình mẫu: hình thoi, hình tròn, ngôi sao 4 cánh và trái tim.',
      'So sánh số đặc điểm trùng khớp với hình mẫu của từng hình (A), (B), (C), (D), (E).',
      'Hình (D) có nhiều đặc điểm giống nhất và Hình (C) có nhiều đặc điểm khác nhất.',
    ],
    rubricGuide: 'Chọn A (Giống nhất: D; Khác nhất: C).',
  }),

  // ===========================================================================
  // TUẦN 24
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w24_p1_b1_2',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 1, 2) Tìm y và tính giá trị biểu thức cộng, trừ phân số (nhập phân số tối giản dạng a/b):',
    points: 4,
    steps: [
      {
        label: 'Bài 1a: y + 2/7 = 17/12 − 5/6 → y =',
        accepted: fracAccepted(25, 84),
        display: '25/84',
      },
      {
        label: 'Bài 1b: y − 3/5 = 13/14 − 2/7 → y =',
        accepted: fracAccepted(87, 70),
        display: '87/70',
      },
      {
        label: 'Bài 1c: 11/18 − y = 7/12 − 5/18 → y =',
        accepted: fracAccepted(11, 36),
        display: '11/36',
      },
      {
        label: 'Bài 1d: 2/7 + y = 16/21 − 5/14 → y =',
        accepted: fracAccepted(5, 42),
        display: '5/42',
      },
      {
        label: 'Bài 2a: 3/5 + 4/7 − 6/11 =',
        accepted: fracAccepted(241, 385),
        display: '241/385',
      },
      {
        label: 'Bài 2b: 11/18 − 7/24 + 5/12 =',
        accepted: fracAccepted(53, 72),
        display: '53/72',
      },
      {
        label: 'Bài 2c: 13/5 − (4/7 + 6/11) =',
        accepted: fracAccepted(571, 385),
        display: '571/385',
      },
      {
        label: 'Bài 2d: 7/3 − (4/7 − 6/11) =',
        accepted: fracAccepted(533, 231),
        display: '533/231',
      },
    ],
    hints: [
      'Bài 1: Tính vế phải trước: 1a) 7/12 − 2/7 = 25/84; 1b) 9/14 + 3/5 = 87/70; 1c) 11/18 − 11/36 = 11/36; 1d) 17/42 − 2/7 = 5/42.',
      'Bài 2a, 2c: Mẫu chung 5 × 7 × 11 = 385 → 2a) (231 + 220 − 210)/385 = 241/385; 2c) (1 001 − 430)/385 = 571/385.',
      'Bài 2b: MSC 72 → (44 − 21 + 30)/72 = 53/72; 2d: 4/7 − 6/11 = 2/77 → 7/3 − 2/77 = (539 − 6)/231 = 533/231.',
    ],
    rubricGuide: 'B1: 25/84; 87/70; 11/36; 5/42 · B2: 241/385; 53/72; 571/385; 533/231.',
  }),

  tdhFill({
    id: 'toan_tdh_w24_p1_b3_4_5',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 3, 4, 5) Giải nhanh các bài toán lời văn về cộng, trừ phân số:',
    points: 2.5,
    steps: [
      {
        label: 'Bài 3a: Tổng hai phân số bằng 9/5, phân số thứ hai bằng 2/7. Phân số thứ nhất là:',
        accepted: fracAccepted(53, 35),
        display: '53/35',
      },
      {
        label: 'Bài 3b: Tổng hai phân số bằng 5/6; tổng của hai lần phân số thứ nhất với phân số thứ hai bằng 11/9. Hai phân số đó là (viết a/b và c/d):',
        accepted: ['7/18 và 4/9', '7/18; 4/9', '7/18, 4/9', '4/9 và 7/18'],
        display: '7/18 và 4/9',
      },
      {
        label: 'Bài 3c: Hiệu hai phân số bằng 2/5, phân số thứ nhất (số bị trừ) bằng 5/3. Phân số thứ hai là:',
        accepted: fracAccepted(19, 15),
        display: '19/15',
      },
      {
        label: 'Bài 4: Ô tô giờ đầu chạy 2/9 quãng đường, giờ hai chạy 1/7 quãng đường. Xe còn phải chạy (... quãng đường):',
        accepted: fracAccepted(40, 63),
        display: '40/63',
      },
      {
        label: 'Bài 5: Ba đội đắp được 1/3 quãng đường, đội 1 đắp 1/6, đội 2 đắp 1/9 quãng đường. Đội 3 đắp được (... quãng đường):',
        accepted: fracAccepted(1, 18),
        display: '1/18',
      },
    ],
    hints: [
      'Bài 3b: Lấy (11/9 − 5/6) ra ngay phân số thứ nhất = 7/18 → phân số thứ hai = 5/6 − 7/18 = 8/18 = 4/9.',
      'Bài 4: 1 − (2/9 + 1/7) = 1 − 23/63 = 40/63 quãng đường.',
      'Bài 5: 1/3 − 1/6 − 1/9 = (6 − 3 − 2)/18 = 1/18 quãng đường.',
    ],
    rubricGuide: 'B3: 53/35; (7/18 và 4/9); 19/15 · B4: 40/63 · B5: 1/18.',
  }),

  tdhMc({
    id: 'toan_tdh_w24_p1_b6a',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 6a) Tổng của hai phân số 13/18 và 7/9 là:',
    options: ['20/27', '20/9', '3/2', '27/9'],
    correct: 'c',
    explanation: '13/18 + 7/9 = 13/18 + 14/18 = 27/18 = 3/2.',
    hints: [
      'Quy đồng 7/9 về mẫu số 18: 7/9 = 14/18.',
      '13/18 + 14/18 = 27/18.',
      'Rút gọn 27/18 (chia cả tử và mẫu cho 9) được 3/2.',
    ],
    rubricGuide: 'Chọn C (3/2).',
  }),

  tdhMc({
    id: 'toan_tdh_w24_p1_b6b',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 6b) Hiệu của hai phân số 37/36 và 11/12 là:',
    options: ['26/24', '6/36', '26/12', '1/9'],
    correct: 'd',
    explanation: '37/36 − 11/12 = 37/36 − 33/36 = 4/36 = 1/9.',
    hints: [
      'Quy đồng 11/12 = 33/36.',
      '37/36 − 33/36 = 4/36.',
      'Rút gọn 4/36 = 1/9.',
    ],
    rubricGuide: 'Chọn D (1/9).',
  }),

  tdhMc({
    id: 'toan_tdh_w24_p1_b7a',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 7a) Giá trị của biểu thức 5/6 − (7/12 − 1/4) là:',
    options: ['1/6', '1/2', '1/3', '2/3'],
    correct: 'b',
    explanation: '7/12 − 1/4 = 7/12 − 3/12 = 4/12 = 1/3; sau đó 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2.',
    hints: [
      'Tính trong ngoặc trước: 7/12 − 1/4 = 7/12 − 3/12 = 4/12 = 1/3.',
      '5/6 − 1/3 = 5/6 − 2/6 = 3/6.',
      'Rút gọn 3/6 = 1/2.',
    ],
    rubricGuide: 'Chọn B (1/2).',
  }),

  tdhMc({
    id: 'toan_tdh_w24_p1_b7b',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 7b) Giá trị của biểu thức 23/9 − (5/6 + 1/2) là:',
    options: ['11/9', '20/9', '19/5', '17'],
    correct: 'a',
    explanation: '5/6 + 1/2 = 5/6 + 3/6 = 8/6 = 4/3; sau đó 23/9 − 4/3 = 23/9 − 12/9 = 11/9.',
    hints: [
      'Tính trong ngoặc: 5/6 + 3/6 = 8/6 = 4/3.',
      'Quy đồng 4/3 = 12/9.',
      '23/9 − 12/9 = 11/9.',
    ],
    rubricGuide: 'Chọn A (11/9).',
  }),

  tdhMatch({
    id: 'toan_tdh_w24_p1_b8',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 8) Nối mỗi biểu thức cộng, trừ phân số ở Cột A với giá trị đúng của nó ở Cột B:',
    leftTitle: 'Biểu thức',
    rightTitle: 'Giá trị',
    pairs: [
      ['1/2 + 1/3 − 1/6', '2/3'],
      ['5/6 − (1/3 + 1/9)', '7/18'],
      ['11/12 − (1/3 − 1/4)', '5/6'],
      ['9/14 + 2/7 + 1/2', '10/7'],
      ['11/6 − (1/2 + 1/3)', '1'],
    ],
    hints: [
      '1) (3 + 2 − 1)/6 = 4/6 = 2/3; 2) 15/18 − 8/18 = 7/18.',
      '3) 11/12 − 1/12 = 10/12 = 5/6; 4) (9 + 4 + 7)/14 = 20/14 = 10/7.',
      '5) 11/6 − 5/6 = 6/6 = 1.',
    ],
    rubricGuide: '1–2/3 · 2–7/18 · 3–5/6 · 4–10/7 · 5–1.',
  }),

  tdhMc({
    id: 'toan_tdh_w24_p1_b9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Bài 9) Quan sát quy luật dãy hình chữ A, B, C, D trong hình vẽ. Hình nào trong 4 đáp án A, B, C, D thích hợp để thay vào ô dấu ?:',
    image: 'tdh_w24_day_hinh_chu.svg',
    imageCaption: 'Dãy hình quy luật chữ cái (Bài 9 – Tuần 24).',
    options: [
      'Hình A (1 chữ A, 4 chữ B, 3 chữ C, 2 chữ D)',
      'Hình B (0 chữ A, 4 chữ B, 3 chữ C, 2 chữ D)',
      'Hình C (1 chữ A, 3 chữ B, 2 chữ C, 2 chữ D)',
      'Hình D (2 chữ A, 2 chữ B, 2 chữ C, 1 chữ D)',
    ],
    correct: 'b',
    explanation:
      'Qua mỗi hình từ trái sang phải: số chữ A giảm dần 4 → 3 → 2 → 1 → 0; số chữ B là 1 → 1 → 2 → 3 → 4; số chữ C là 0 → 0 → 1 → 2 → 3; số chữ D là 0 → 0 → 0 → 1 → 2. Vậy ô thứ 5 là Hình B.',
    hints: [
      'Đếm số lượng từng chữ cái A, B, C, D ở 4 hình đầu tiên.',
      'Chữ A: 4, 3, 2, 1 → tiếp theo là 0 chữ A!',
      'Chữ B: 1, 1, 2, 3 → 4 chữ B; chữ C → 3 chữ C; chữ D → 2 chữ D → chọn Hình B.',
    ],
    rubricGuide: 'Chọn B (Hình B: BBBB / CCC / DD).',
  }),

  tdhFill({
    id: 'toan_tdh_w24_p2_b1_6',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Tự luận Bài 1 và Bài 6) Tính giá trị các biểu thức phân số bằng cách hợp lí nhất:',
    points: 2.5,
    steps: [
      {
        label: 'Bài 1a: 64/17 + 230/47 + 38/17 + 52/47 =',
        accepted: intAccepted(12),
        display: '12',
      },
      {
        label: 'Bài 1b: 16/15 + 69/27 − 5/9 + 8/5 =',
        accepted: fracAccepted(14, 3),
        display: '14/3',
      },
      {
        label: 'Bài 6a: 59/18 + 75/14 + 46/9 + 5/2 + 47/18 + 15/7 =',
        accepted: intAccepted(21),
        display: '21',
      },
      {
        label: 'Bài 6b: 37/7 + 123/15 − 6/5 + 26/7 =',
        accepted: intAccepted(16),
        display: '16',
      },
    ],
    hints: [
      'Bài 1a: (64/17 + 38/17) + (230/47 + 52/47) = 102/17 + 282/47 = 6 + 6 = 12.',
      'Bài 1b: (16/15 + 24/15) + (23/9 − 5/9) = 40/15 + 18/9 = 8/3 + 2 = 14/3.',
      'Bài 6a: (59/18 + 47/18 + 46/9) + (75/14 + 30/14 + 35/14) = 99/9 + 140/14 = 11 + 10 = 21. Bài 6b: 63/7 + (41/5 − 6/5) = 9 + 7 = 16.',
    ],
    rubricGuide: 'B1: 12 và 14/3 · B6: 21 và 16.',
  }),

  tdhFill({
    id: 'toan_tdh_w24_p2_b2_3_4_5',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Tự luận Bài 2 – Bài 5) Giải các bài toán tìm phần còn lại và so sánh tổng phân số:',
    points: 2.5,
    steps: [
      {
        label: 'Bài 2: Đội 1 chở 2/7 số hàng, đội 2 chở 2/5 số hàng. Đội 3 chở mấy phần số hàng?',
        accepted: fracAccepted(11, 35),
        display: '11/35',
      },
      {
        label: 'Bài 3: Vòi 1 chảy 1/5 bể, vòi 2 chảy 1/6 bể, vòi 3 chảy 1/4 bể. Vòi 1 và vòi 2 chảy nhiều hơn vòi 3 mấy phần bể?',
        accepted: fracAccepted(7, 60),
        display: '7/60',
      },
      {
        label: 'Bài 4: Trong 3 giờ đi được 5/7 quãng đường; giờ 1 đi 1/5, giờ 2 đi 2/7. Giờ 3 đi được mấy phần quãng đường?',
        accepted: fracAccepted(8, 35),
        display: '8/35',
      },
      {
        label: 'Bài 5: Chú Tư dành 2/5 vườn trồng hoa, 1/6 vườn đào ao, còn lại trồng cây ăn quả. Phần trồng cây ăn quả là:',
        accepted: fracAccepted(13, 30),
        display: '13/30',
      },
    ],
    hints: [
      'Bài 2: 1 − (2/7 + 2/5) = 1 − 24/35 = 11/35. Bài 3: 1/5 + 1/6 − 1/4 = (12 + 10 − 15)/60 = 7/60.',
      'Bài 4: 5/7 − 2/7 − 1/5 = 3/7 − 1/5 = 8/35.',
      'Bài 5: 1 − (2/5 + 1/6) = 1 − 17/30 = 13/30.',
    ],
    rubricGuide: 'B2: 11/35 · B3: 7/60 · B4: 8/35 · B5: 13/30.',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w24_p2_b7_8_9',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Tự luận Bài 7) Giải bài toán vòi nước nhiều hơn – ít hơn:',
    problemText:
      'Hai vòi cùng chảy vào một bể nước, vòi thứ nhất chảy được 2/5 bể, vòi thứ hai chảy được ít hơn vòi thứ nhất 1/7 bể. Hỏi cả hai vòi chảy được mấy phần bể nước?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số phần bể vòi thứ hai chảy được',
        statementOptions: [
          'Vòi thứ hai chảy được số phần bể nước là:',
          'Tổng hai vòi chảy được là:',
          'Phần bể còn trống là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['2/5 - 1/7', '2/5 − 1/7'],
        displayExpression: '2/5 − 1/7',
        acceptedResults: fracAccepted(9, 35),
        displayResult: '9/35',
        unit: 'bể nước',
      },
      {
        stepTitle: 'Bước 2: Tính số phần bể cả hai vòi chảy được',
        statementOptions: [
          'Hiệu giữa hai vòi nước là:',
          'Cả hai vòi chảy được số phần bể nước là:',
          'Vòi thứ nhất chảy nhiều hơn là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['2/5 + 9/35', '9/35 + 2/5'],
        displayExpression: '2/5 + 9/35',
        acceptedResults: fracAccepted(23, 35),
        displayResult: '23/35',
        unit: 'bể nước',
      },
    ],
    acceptedFinalAnswers: fracAccepted(23, 35),
    displayFinalAnswer: '23/35',
    finalAnswerUnit: 'bể nước',
    hints: [
      'Vòi 2: 2/5 − 1/7 = (14 − 5)/35 = 9/35 bể.',
      'Cả hai vòi: 2/5 + 9/35 = 14/35 + 9/35 = 23/35 bể.',
      'Đáp số: 23/35 bể nước.',
    ],
    rubricGuide: 'Bài 7: 23/35 bể nước.',
  }),

  tdhFill({
    id: 'toan_tdh_w24_p2_b8_9',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Tự luận Bài 8, 9) Giải bài toán vòi nước và tính chiều cao hình bình hành:',
    points: 1.5,
    steps: [
      {
        label: 'Bài 8: Hai vòi cùng chảy vào bể, vòi 1 chảy 3/8 bể, vòi 2 chảy nhiều hơn vòi 1 là 1/5 bể. Cả hai vòi chảy được mấy phần bể?',
        accepted: [...fracAccepted(19, 20), '19/20 bể'],
        display: '19/20 bể',
      },
      {
        label: 'Bài 9: Miếng đất hình bình hành đáy 84 m có cùng diện tích với hình chữ nhật dài 84 m, rộng 25 m. Chiều cao hình bình hành là (... m):',
        accepted: [...intAccepted(25), '25 m'],
        display: '25 m',
      },
    ],
    hints: [
      'Bài 8: Vòi 2 chảy 3/8 + 1/5 = 23/40 bể → cả hai vòi chảy 15/40 + 23/40 = 38/40 = 19/20 bể.',
      'Bài 9: Diện tích hình bình hành = diện tích hình chữ nhật = 84 × 25 (m²).',
      'Chiều cao hình bình hành = (84 × 25) : 84 = 25 m.',
    ],
    rubricGuide: 'Bài 8: 19/20 bể · Bài 9: 25 m.',
  }),

  tdhMc({
    id: 'toan_tdh_w24_p2_b10',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 24 · Tự luận Bài 10) Dùng đúng 22 que diêm bằng nhau xếp thành 13 hình vuông theo cách nào dưới đây?',
    options: [
      'Xếp lưới 3 × 3 gồm 9 ô vuông đơn (14 hình vuông) rồi bỏ 2 que ở một góc (mất 3 hình vuông nên chỉ còn 11 hình)',
      'Xếp lưới 2 × 3 (17 que, 8 hình vuông), ghép thêm 1 ô vuông cạnh dưới phải (3 que → 9 hình) rồi đặt 2 que chia dấu cộng ô đó thành 4 ô nhỏ (tổng 22 que và 13 hình vuông)',
      'Xếp 13 hình vuông rời nhau hoàn toàn (cần tới 52 que diêm)',
      'Xếp 2 hàng mỗi hàng 4 ô vuông đơn liền nhau (22 que nhưng chỉ có 11 hình vuông)',
    ],
    correct: 'b',
    explanation:
      'Xếp lưới 2 × 3 cần 2 × 4 + 3 × 3 = 17 que diêm, tạo thành 6 hình vuông 1 × 1 và 2 hình vuông 2 × 2 (tổng 8 hình vuông). Ghép thêm 1 ô vuông 1 × 1 vào cạnh phải hàng dưới cần 3 que (tổng 20 que, 9 hình vuông). Đặt thêm 2 que tạo dấu cộng chia ô vuông vừa thêm thành 4 ô vuông nhỏ → dùng đúng 22 que diêm và có tất cả 8 + 1 + 4 = 13 hình vuông.',
    hints: [
      'Lưới 2 × 3 gồm 6 ô vuông 1 × 1 dùng 17 que diêm và tạo được 6 + 2 = 8 hình vuông.',
      'Ghép thêm 1 ô vuông 1 × 1 ở góc dưới phải dùng thêm 3 que diêm (tổng 20 que, 9 hình vuông).',
      'Đặt 2 que diêm tạo dấu cộng chia ô vuông vừa ghép thành 4 hình vuông nhỏ → tổng 22 que và 9 + 4 = 13 hình vuông.',
    ],
    rubricGuide: 'Chọn B (lưới 2 × 3 ghép thêm 1 ô vuông chia 4 ô nhỏ bằng 2 que diêm → 22 que, 13 hình vuông).',
  }),

  // ===========================================================================
  // TUẦN 25
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w25_p1_b1',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Bài 1) Điền dấu >, < hoặc = vào ô trống sau khi tính giá trị hai vế:',
    points: 1.5,
    steps: [
      {
        label: 'a) 1/2 + 3/4 − 5/12 ... 5/12 + 1/4 + 1/2',
        accepted: ['<'],
        display: '< (10/12 < 14/12)',
      },
      {
        label: 'b) 11/12 − (1/4 + 1/3) ... 3/7 + 5/14 − 1/2',
        accepted: ['>'],
        display: '> (1/3 > 2/7)',
      },
      {
        label: 'c) 7/5 − (1/6 + 4/15) ... 13/14 − 2/7 − 1/2',
        accepted: ['>'],
        display: '> (29/30 > 1/7)',
      },
    ],
    hints: [
      'a) Vế trái = (6 + 9 − 5)/12 = 10/12; Vế phải = (5 + 3 + 6)/12 = 14/12 → dấu <.',
      'b) Vế trái = 11/12 − 7/12 = 1/3; Vế phải = (6 + 5 − 7)/14 = 2/7. Vì 1/3 = 7/21 > 6/21 = 2/7 → dấu >.',
      'c) Vế trái = 42/30 − 13/30 = 29/30; Vế phải = (13 − 4 − 7)/14 = 1/7 → dấu >.',
    ],
    rubricGuide: 'a) < · b) > · c) >.',
  }),

  tdhMatch({
    id: 'toan_tdh_w25_p1_b2',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Bài 2) Nối mỗi biểu thức nhân phân số ở Cột A với kết quả rút gọn tương ứng ở Cột B:',
    leftTitle: 'Biểu thức',
    rightTitle: 'Giá trị',
    pairs: [
      ['1/2 × 4/5 × 10/6', '2/3'],
      ['5/6 × (1/3 + 1/9)', '10/27'],
      ['(1/3 + 1/4) × 3/14', '1/8'],
      ['35/24 × (5/7 − 1/2)', '5/16'],
      ['(7/6 + 7/12) × 6/14', '3/4'],
    ],
    hints: [
      '1) 40/60 = 2/3; 2) 5/6 × 4/9 = 20/54 = 10/27.',
      '3) 7/12 × 3/14 = 1/8; 4) 35/24 × 3/14 = 5/16.',
      '5) 21/12 × 6/14 = 7/4 × 3/7 = 3/4.',
    ],
    rubricGuide: '1–2/3 · 2–10/27 · 3–1/8 · 4–5/16 · 5–3/4.',
  }),

  tdhFill({
    id: 'toan_tdh_w25_p1_b3',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Bài 3) Tìm phân số y (viết dưới dạng tối giản a/b):',
    points: 2,
    steps: [
      {
        label: 'a) y + 2/7 = 14/15 × 10/21 → y =',
        accepted: fracAccepted(10, 63),
        display: '10/63',
      },
      {
        label: 'b) y − 3/5 = 10/21 × 28/15 → y =',
        accepted: fracAccepted(67, 45),
        display: '67/45',
      },
      {
        label: 'c) 11/7 − y = 4/3 × 9/16 → y =',
        accepted: fracAccepted(23, 28),
        display: '23/28',
      },
      {
        label: 'd) 2/7 + y = 16/21 × 9/14 → y =',
        accepted: fracAccepted(10, 49),
        display: '10/49',
      },
    ],
    hints: [
      'Rút gọn tích ở vế phải trước: a) 4/9; b) 8/9; c) 3/4; d) 24/49.',
      'a) 4/9 − 2/7 = 10/63; b) 8/9 + 3/5 = 67/45.',
      'c) 11/7 − 3/4 = 23/28; d) 24/49 − 14/49 = 10/49.',
    ],
    rubricGuide: 'a) 10/63 · b) 67/45 · c) 23/28 · d) 10/49.',
  }),

  tdhFill({
    id: 'toan_tdh_w25_p1_b4_5_6_7_8_9',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Bài 4 – Bài 9) Diện tích hình chữ nhật, trung bình cộng phân số và quy luật nhóm số:',
    points: 3.5,
    steps: [
      {
        label: 'Bài 4: Mảnh bìa hình chữ nhật dài 5/6 m, hơn chiều rộng 1/12 m. Diện tích hình chữ nhật là (... m²):',
        accepted: [...fracAccepted(5, 8), '5/8 m²'],
        display: '5/8 m²',
      },
      {
        label: 'Bài 5: TBC của hai phân số là 5/12; tăng phân số thứ nhất gấp 2 lần thì TBC là 2/3. Hai phân số đó là:',
        accepted: ['1/2 và 1/3', '1/2; 1/3', '1/2, 1/3'],
        display: '1/2 và 1/3',
      },
      {
        label: 'Bài 6: TBC ba phân số là 31/90; tăng phân số thứ nhất gấp 2 lần thì TBC là 23/45; phân số thứ hai hơn phân số thứ ba 2/15. Ba phân số đó là:',
        accepted: ['1/2; 1/3; 1/5', '1/2, 1/3, 1/5'],
        display: '1/2; 1/3; 1/5',
      },
      {
        label: 'Bài 7: TBC hai phân số là 7/24; tăng phân số thứ hai gấp 3 lần thì TBC là 13/24. Hai phân số đó là:',
        accepted: ['1/3 và 1/4', '1/4 và 1/3', '1/3; 1/4', '1/4; 1/3'],
        display: '1/3 và 1/4',
      },
      {
        label: 'Bài 8: Nửa chu vi hình chữ nhật là 145/4 m, chiều rộng kém chiều dài 9/4 m. Diện tích hình chữ nhật là (... m²):',
        accepted: [...fracAccepted(1309, 4), '1309/4 m²', '1 309/4 m²'],
        display: '1 309/4 m²',
      },
      {
        label: 'Bài 9: Theo quy luật 1 (2) 2 ; 2 (3) 6 ; 4 (2) 8 thì trong nhóm 15 (?) 60, số thay cho dấu ? là:',
        accepted: intAccepted(4),
        display: '4',
      },
    ],
    hints: [
      'Bài 4: Rộng = 5/6 − 1/12 = 3/4 m → S = 5/6 × 3/4 = 5/8 m². Bài 5: PS1 = 4/3 − 5/6 = 1/2; PS2 = 1/3.',
      'Bài 6: Tổng = 31/30; tổng mới = 46/30 → PS1 = 15/30 = 1/2; tổng (PS2 + PS3) = 8/15, hiệu 2/15 → 1/3 và 1/5. Bài 7: 2 × PS2 = 13/12 − 7/12 = 1/2 → PS2 = 1/4, PS1 = 1/3.',
      'Bài 8: Dài = (145/4 + 9/4) : 2 = 77/4 m, rộng = 17 m → S = 1 309/4 m². Bài 9: 60 : 15 = 4.',
    ],
    rubricGuide: 'B4: 5/8 m² · B5: 1/2; 1/3 · B6: 1/2; 1/3; 1/5 · B7: 1/3; 1/4 · B8: 1 309/4 m² · B9: 4.',
  }),

  tdhFill({
    id: 'toan_tdh_w25_p2_b1_2_5_6',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Tự luận Bài 1, 2, 5, 6) Giải các bài toán tìm phân số biết trung bình cộng và hiệu:',
    points: 3,
    steps: [
      {
        label: 'Bài 1: TBC hai phân số bằng 5/12, phân số thứ nhất hơn phân số thứ hai 1/6. Hai phân số là:',
        accepted: ['1/2 và 1/3', '1/2; 1/3', '1/2, 1/3'],
        display: '1/2 và 1/3',
      },
      {
        label: 'Bài 2: TBC ba phân số bằng 31/90; PS2 hơn PS3 là 2/15 và kém PS1 là 1/6. Ba phân số (PS1; PS2; PS3) là:',
        accepted: ['1/2; 1/3; 1/5', '1/2, 1/3, 1/5'],
        display: '1/2; 1/3; 1/5',
      },
      {
        label: 'Bài 5: TBC ba phân số bằng 13/36; gấp đôi PS1 thì TBC là 19/36; PS2 hơn PS3 là 1/12. Ba phân số là:',
        accepted: ['1/2; 1/3; 1/4', '1/2, 1/3, 1/4'],
        display: '1/2; 1/3; 1/4',
      },
      {
        label: 'Bài 6: TBC hai phân số bằng 11/28; gấp đôi PS1 thì TBC là 13/28. Hai phân số (PS1 và PS2) là:',
        accepted: ['1/7 và 9/14', '1/7; 9/14', '1/7, 9/14'],
        display: '1/7 và 9/14',
      },
    ],
    hints: [
      'Bài 1: Tổng = 5/6, hiệu = 1/6 → PS1 = 1/2, PS2 = 1/3.',
      'Bài 2: Tổng = 31/30; 3 × PS2 = 31/30 − 1/6 + 2/15 = 1 → PS2 = 1/3 → PS1 = 1/2, PS3 = 1/5.',
      'Bài 5: PS1 = 19/12 − 13/12 = 1/2; PS2 + PS3 = 7/12, hiệu 1/12 → 1/3 và 1/4. Bài 6: PS1 = 13/14 − 11/14 = 1/7 → PS2 = 11/14 − 1/7 = 9/14.',
    ],
    rubricGuide: 'B1: 1/2; 1/3 · B2: 1/2; 1/3; 1/5 · B5: 1/2; 1/3; 1/4 · B6: 1/7 và 9/14.',
  }),

  tdhFill({
    id: 'toan_tdh_w25_p2_b3_4_7_8',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Tự luận Bài 3, 4, 7, 8) Tìm y, tính giá trị biểu thức phân số và tính diện tích miếng tôn:',
    points: 4,
    steps: [
      {
        label: 'Bài 3a: y + 3/8 = 14/9 × 10/35 → y =',
        accepted: fracAccepted(5, 72),
        display: '5/72',
      },
      {
        label: 'Bài 3b: y − 2/7 = 21/10 × 15/28 → y =',
        accepted: fracAccepted(79, 56),
        display: '79/56',
      },
      {
        label: 'Bài 3c: 11/7 − y = 8/3 × 9/32 → y =',
        accepted: fracAccepted(23, 28),
        display: '23/28',
      },
      {
        label: 'Bài 3d: 2/5 + y = 12/35 × 14/9 → y =',
        accepted: fracAccepted(2, 15),
        display: '2/15',
      },
      {
        label: 'Bài 4a: 5/3 − (3/4 − 1/5) =',
        accepted: fracAccepted(67, 60),
        display: '67/60',
      },
      {
        label: 'Bài 4b: 6/17 × (2/5 + 1/6) =',
        accepted: fracAccepted(1, 5),
        display: '1/5',
      },
      {
        label: 'Bài 7a: Tính hợp lí 14/15 × 27/35 × 25/22 × 44/9 =',
        accepted: intAccepted(4),
        display: '4',
      },
      {
        label: 'Bài 7b: Tính 4/7 × 113/120 + 7/120 × 21/4 =',
        accepted: fracAccepted(2837, 3360),
        display: '2837/3360',
      },
      {
        label: 'Bài 8: Diện tích miếng tôn chữ nhật rộng 13/8 m, dài gấp 3 lần rộng là (... m²):',
        accepted: [...fracAccepted(507, 64), '507/64 m²'],
        display: '507/64 m²',
      },
    ],
    hints: [
      'Bài 3: Rút gọn vế phải lần lượt được 4/9; 9/8; 3/4; 8/15 → tính y.',
      'Bài 4: a) 5/3 − 11/20 = 67/60; b) 6/17 × 17/30 = 1/5. Bài 7a: Khử hết các thừa số chung 3, 5, 7, 9, 22 còn 2 × 2 = 4.',
      'Bài 8: Chiều dài = 13/8 × 3 = 39/8 m → S = 13/8 × 39/8 = 507/64 m².',
    ],
    rubricGuide: 'B3: 5/72; 79/56; 23/28; 2/15 · B4: 67/60; 1/5 · B7: 4 và 2 837/3 360 · B8: 507/64 m².',
  }),

  tdhFill({
    id: 'toan_tdh_w25_p2_b9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 25 · Tự luận Bài 9) Tìm quy luật của Bảng số A để điền ba số còn thiếu vào Bảng số B trong hình vẽ:',
    image: 'tdh_w25_bang_so_3x3.svg',
    imageCaption: 'Bảng số A và Bảng số B (Bài 9 – Tuần 25).',
    points: 1.5,
    steps: [
      {
        label: 'Cột 1, hàng 2 (dưới số 1, trên số 5):',
        accepted: intAccepted(4),
        display: '4',
      },
      {
        label: 'Cột 2, hàng 1 (trên số 20 và 64):',
        accepted: intAccepted(44),
        display: '44',
      },
      {
        label: 'Cột 3, hàng 3 (dưới số 57 và 13):',
        accepted: intAccepted(70),
        display: '70',
      },
    ],
    hints: [
      'Quan sát từng cột của Bảng A: 50 + 12 = 62; 15 + 10 = 25; 25 + 78 = 103.',
      'Quy luật: trong mỗi cột, số ở hàng 3 bằng tổng hai số ở hàng 1 và hàng 2.',
      'Bảng B: 5 − 1 = 4; 64 − 20 = 44; 57 + 13 = 70.',
    ],
    rubricGuide: 'Cột 1 hàng 2: 4 · Cột 2 hàng 1: 44 · Cột 3 hàng 3: 70.',
  }),

  // ===========================================================================
  // TUẦN 26
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w26_p1_b1',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Bài 1) Điền dấu >, < hoặc = vào ô trống:',
    points: 1.5,
    steps: [
      {
        label: 'a) 2/3 × 15/4 − 5/12 ... 5/12 + 1/4 : 1/2',
        accepted: ['>'],
        display: '> (25/12 > 11/12)',
      },
      {
        label: 'b) 11/12 : (1/3 − 1/4) ... 3/7 + 5/14 : 1/2',
        accepted: ['>'],
        display: '> (11 > 8/7)',
      },
      {
        label: 'c) 7/5 × 1/6 : 4/15 ... 13/14 : 2/7 : 1/2',
        accepted: ['<'],
        display: '< (7/8 < 13/2)',
      },
    ],
    hints: [
      'a) VT = 5/2 − 5/12 = 25/12; VP = 5/12 + 1/2 = 11/12 → >.',
      'b) VT = 11/12 : 1/12 = 11; VP = 3/7 + 5/7 = 8/7 → >.',
      'c) VT = 7/30 × 15/4 = 7/8; VP = 13/14 × 7/2 × 2 = 13/2 → <.',
    ],
    rubricGuide: 'a) > · b) > · c) <.',
  }),

  tdhMatch({
    id: 'toan_tdh_w26_p1_b2',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Bài 2) Nối mỗi biểu thức nhân, chia phân số ở Cột A với giá trị đúng ở Cột B:',
    leftTitle: 'Biểu thức',
    rightTitle: 'Giá trị',
    pairs: [
      ['1/2 × 4/5 : 6/10', '2/3'],
      ['8/9 : (1/3 + 1/9)', '2'],
      ['(2/3 − 1/4) : 5/4', '1/3'],
      ['24/35 : (4/5 × 8/7)', '3/4'],
      ['(7/6 + 7/12) : 14/3', '3/8'],
    ],
    hints: [
      '1) 2/5 × 10/6 = 2/3; 2) 8/9 : 4/9 = 2.',
      '3) 5/12 × 4/5 = 1/3; 4) 24/35 : 32/35 = 24/32 = 3/4.',
      '5) 21/12 × 3/14 = 7/4 × 3/14 = 3/8.',
    ],
    rubricGuide: '1–2/3 · 2–2 · 3–1/3 · 4–3/4 · 5–3/8.',
  }),

  tdhFill({
    id: 'toan_tdh_w26_p1_b3',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Bài 3) Tìm y (nhập phân số tối giản dạng a/b):',
    points: 2,
    steps: [
      {
        label: 'a) y − 2/7 = 14/15 : 7/5 → y =',
        accepted: fracAccepted(20, 21),
        display: '20/21',
      },
      {
        label: 'b) y − 1/3 = 10/21 : 15/28 → y =',
        accepted: fracAccepted(11, 9),
        display: '11/9',
      },
      {
        label: 'c) 12/7 − y = 4/9 : 16/27 → y =',
        accepted: fracAccepted(27, 28),
        display: '27/28',
      },
      {
        label: 'd) 2/7 : y = 16/21 × 9/14 → y =',
        accepted: fracAccepted(7, 12),
        display: '7/12',
      },
    ],
    hints: [
      'Tính vế phải: a) 2/3; b) 8/9; c) 3/4; d) 24/49.',
      'a) 2/3 + 2/7 = 20/21; b) 8/9 + 1/3 = 11/9.',
      'c) 12/7 − 3/4 = 27/28; d) y = 2/7 : 24/49 = 2/7 × 49/24 = 7/12.',
    ],
    rubricGuide: 'a) 20/21 · b) 11/9 · c) 27/28 · d) 7/12.',
  }),

  tdhFill({
    id: 'toan_tdh_w26_p1_b4_5_6_7_8',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b65',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Bài 4 – Bài 8) Giải các bài toán tìm phân số của một số, trung bình cộng phân số và chu vi hình chữ nhật:',
    points: 3,
    steps: [
      {
        label: 'Bài 4: Khu đất chữ nhật dài 120 m, rộng bằng 3/4 dài. Diện tích khu đất là (... m²):',
        accepted: [...intAccepted(10800), '10800 m²', '10 800 m²'],
        display: '10 800 m²',
      },
      {
        label: 'Bài 5: Ba đội chở 876 tấn hàng; đội 1 chở 1/3, đội 2 chở 1/4 số hàng. Đội 3 chở (... tấn):',
        accepted: [...intAccepted(365), '365 tấn'],
        display: '365 tấn',
      },
      {
        label: 'Bài 6: Ba vòi chảy lần lượt 1/4, 2/5 và 1/3 bể. Trung bình mỗi vòi chảy được (... bể):',
        accepted: fracAccepted(59, 180),
        display: '59/180',
      },
      {
        label: 'Bài 7: Giờ đầu đi 3/14 quãng đường, giờ hai gấp đôi giờ đầu, giờ ba bằng TBC hai giờ đầu. Giờ ba đi được:',
        accepted: fracAccepted(9, 28),
        display: '9/28',
      },
      {
        label: 'Bài 8: Khu đất chữ nhật diện tích 540 m², chiều rộng bằng 3/5 chiều dài. Chu vi khu đất là (... m):',
        accepted: [...intAccepted(96), '96 m'],
        display: '96 m',
      },
    ],
    hints: [
      'Bài 4: Rộng 90 m → S = 120 × 90 = 10 800 m². Bài 5: Đội 3 = 1 − 1/3 − 1/4 = 5/12 → 876 × 5/12 = 365 tấn.',
      'Bài 6: (1/4 + 2/5 + 1/3) : 3 = 59/60 : 3 = 59/180. Bài 7: (3/14 + 6/14) : 2 = 9/28.',
      'Bài 8: Chia thành 3 × 5 = 15 ô vuông → mỗi ô 540 : 15 = 36 m² → cạnh ô 6 m → rộng 18 m, dài 30 m → chu vi (18 + 30) × 2 = 96 m.',
    ],
    rubricGuide: 'B4: 10 800 m² · B5: 365 tấn · B6: 59/180 · B7: 9/28 · B8: 96 m.',
  }),

  tdhFill({
    id: 'toan_tdh_w26_p1_b9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Bài 9) Quan sát quy luật 4 số trong các hình tròn A, B, C để tìm số thay cho dấu ? trong hình D:',
    image: 'tdh_w26_hinh_tron_so.svg',
    imageCaption: 'Bốn hình tròn A, B, C, D chia 4 phần (Bài 9 – Tuần 26).',
    points: 1,
    steps: [
      {
        label: 'Số cần điền thay cho dấu ? trong hình D là:',
        accepted: intAccepted(30),
        display: '30',
      },
    ],
    hints: [
      'Tính tổng cả 4 số trong từng hình tròn A, B, C.',
      'Hình A: 2 + 5 + 30 + 13 = 50; Hình B: 12 + 13 + 19 + 6 = 50; Hình C: 10 + 15 + 24 + 1 = 50.',
      'Hình D: ? = 50 − (2 + 6 + 12) = 30.',
    ],
    rubricGuide: 'Số cần điền là 30 (tổng 4 số trong mỗi hình tròn đều bằng 50).',
  }),

  tdhFill({
    id: 'toan_tdh_w26_p2_b1_2_3_8',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b70',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Tự luận Bài 1, 2, 3, 8) Tính nhanh và so sánh các biểu thức phân số nâng cao:',
    points: 3.5,
    steps: [
      {
        label: 'Bài 1: Tính 1/(1 + 2) + 1/(1 + 2 + 3) + 1/(1 + 2 + 3 + 4) + ... + 1/(1 + 2 + ... + 2 012) =',
        accepted: fracAccepted(2011, 2013),
        display: '2011/2013',
      },
      {
        label: 'Bài 2: So sánh A = 2010/2011 + 2011/2012 + 2012/2013 với B = (2 010 + 2 011 + 2 012)/(2 011 + 2 012 + 2 013). Điền dấu (>, < hoặc =): A ... B',
        accepted: ['>'],
        display: '> (A > B)',
      },
      {
        label: 'Bài 3a: 5/17 + 27/13 + 3/16 + 12/13 + 46/17 + 29/16 =',
        accepted: intAccepted(8),
        display: '8',
      },
      {
        label: 'Bài 3b: 2007/2009 × 2002/2005 × 2009/2006 × 2005/2007 × 1003/1001 =',
        accepted: intAccepted(1),
        display: '1',
      },
      {
        label: 'Bài 8: Tính (1 × 101 + 2 × 100 + 3 × 99 + ... + 101 × 1) : (1 + (1 + 2) + (1 + 2 + 3) + ... + (1 + 2 + ... + 101)) =',
        accepted: intAccepted(1),
        display: '1',
      },
    ],
    hints: [
      'Bài 1: 1 + 2 + ... + n = n × (n + 1) : 2 nên mỗi số hạng bằng 2/(n × (n + 1)) = 2 × (1/n − 1/(n + 1)) → tổng = 2 × (1/2 − 1/2013) = 2011/2013.',
      'Bài 2: Mỗi phân số trong A đều lớn hơn phần tương ứng trong B (ví dụ 2010/2011 > 2010/(2 011 + 2 012 + 2 013)) nên A > B. Bài 3a: 51/17 + 39/13 + 32/16 = 3 + 3 + 2 = 8.',
      'Bài 3b: Rút gọn chéo còn (2 002 × 1 003)/(2 006 × 1 001) = 1. Bài 8: Ở mẫu số, số 1 xuất hiện 101 lần, số 2 xuất hiện 100 lần, ..., số 101 xuất hiện 1 lần → mẫu số bằng đúng tử số → kết quả bằng 1.',
    ],
    rubricGuide: 'B1: 2011/2013 · B2: A > B · B3a: 8 · B3b: 1 · B8: 1.',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w26_p2_b4',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Tự luận Bài 4) Giải bài toán tìm số tiền mang đi mua sách của hai bạn An và Cường:',
    problemText:
      'Hai bạn An và Cường mang tiền đi mua sách. Sau khi An mua hết 1/3 số tiền mang đi và Cường mua hết 2/5 số tiền mang đi thì cả hai bạn còn lại 120 000 đồng, trong đó số tiền còn lại của An ít hơn số tiền còn lại của Cường 12 000 đồng. Hỏi mỗi bạn đã mang bao nhiêu tiền đi mua sách?',
    points: 2.5,
    steps: [
      {
        stepTitle: 'Bước 1: Tính số tiền còn lại của bạn An',
        statementOptions: [
          'Số tiền còn lại của bạn An là:',
          'Số tiền bạn An đã tiêu là:',
          'Tổng số tiền hai bạn mang đi là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '(120000 - 12000) : 2',
          '(120000 − 12000) : 2',
          '(120 000 − 12 000) : 2',
        ],
        displayExpression: '(120 000 − 12 000) : 2',
        acceptedResults: intAccepted(54000),
        displayResult: '54 000',
        unit: 'đồng',
      },
      {
        stepTitle: 'Bước 2: Tìm số tiền lúc đầu của bạn An (54 000 đồng ứng với 1 − 1/3 = 2/3)',
        statementOptions: [
          'Số tiền bạn Cường còn lại là:',
          'Số tiền bạn An mang đi lúc đầu là:',
          'Số tiền bạn Cường mang đi lúc đầu là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: [
          '54000 : 2 × 3',
          '54000 : 2/3',
          '54 000 : 2 × 3',
        ],
        displayExpression: '54 000 : 2 × 3',
        acceptedResults: intAccepted(81000),
        displayResult: '81 000',
        unit: 'đồng',
      },
      {
        stepTitle: 'Bước 3: Tìm số tiền lúc đầu của bạn Cường (còn 66 000 đồng ứng với 1 − 2/5 = 3/5)',
        statementOptions: [
          'Số tiền bạn Cường mang đi lúc đầu là:',
          'Hiệu số tiền hai bạn mang đi là:',
          'Số tiền bạn Cường đã tiêu là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '66000 : 3 × 5',
          '66000 : 3/5',
          '66 000 : 3 × 5',
        ],
        displayExpression: '66 000 : 3 × 5',
        acceptedResults: intAccepted(110000),
        displayResult: '110 000',
        unit: 'đồng',
      },
    ],
    acceptedFinalAnswers: [
      'An 81 000 đồng, Cường 110 000 đồng',
      '81000 và 110000',
      '81 000 và 110 000',
      '110000',
      '110 000',
    ],
    displayFinalAnswer: 'An 81 000 đồng, Cường 110 000 đồng',
    finalAnswerUnit: '',
    hints: [
      'Số tiền còn lại của An = (120 000 − 12 000) : 2 = 54 000 đồng; của Cường = 54 000 + 12 000 = 66 000 đồng.',
      'An còn 1 − 1/3 = 2/3 số tiền → An mang 54 000 : 2 × 3 = 81 000 đồng.',
      'Cường còn 1 − 2/5 = 3/5 số tiền → Cường mang 66 000 : 3 × 5 = 110 000 đồng.',
    ],
    rubricGuide: 'An mang 81 000 đồng; Cường mang 110 000 đồng.',
  }),

  tdhFill({
    id: 'toan_tdh_w26_p2_b5_6_7',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b65',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 26 · Tự luận Bài 5, 6, 7) Giải các bài toán tìm phân số tổng hợp về trồng cây, đắp đường và diện tích lối đi:',
    points: 3,
    steps: [
      {
        label: 'Bài 5a: Khối 3 trồng bằng 1/3 hai khối kia, Khối 4 bằng 1/2 hai khối kia, Khối 5 trồng 715 cây. Số cây Khối 3 trồng được là:',
        accepted: [...intAccepted(429), '429 cây'],
        display: '429 cây',
      },
      {
        label: 'Bài 5b: Số cây Khối 4 trồng được là:',
        accepted: [...intAccepted(572), '572 cây'],
        display: '572 cây',
      },
      {
        label: 'Bài 6: Tuần đầu đắp 3/11 con đường và gấp 3 lần tuần hai. Đội còn lại mấy phần công việc?',
        accepted: fracAccepted(7, 11),
        display: '7/11',
      },
      {
        label: 'Bài 7: Khu đất 1 260 m², dành 2/3 trồng rau, 3/5 phần còn lại đào ao, còn lại là lối đi. Diện tích lối đi là (... m²):',
        accepted: [...intAccepted(168), '168 m²'],
        display: '168 m²',
      },
    ],
    hints: [
      'Bài 5: Khối 3 = 1/4 tổng, Khối 4 = 1/3 tổng → Khối 5 = 1 − 1/4 − 1/3 = 5/12 tổng = 715 cây → tổng = 1 716 cây → Khối 3: 429 cây, Khối 4: 572 cây.',
      'Bài 6: Tuần hai = 3/11 : 3 = 1/11 → còn lại 1 − (3/11 + 1/11) = 7/11 công việc.',
      'Bài 7: Sau trồng rau còn 1 260 × 1/3 = 420 m² → lối đi = 420 × (1 − 3/5) = 168 m².',
    ],
    rubricGuide: 'B5: Khối 3 = 429 cây, Khối 4 = 572 cây · B6: 7/11 · B7: 168 m².',
  }),
];
