import { Question } from '../../types/curriculum';
import {
  intAccepted,
  tdhFill,
  tdhMatch,
  tdhMc,
  tdhTf,
  tdhWordProblem,
} from './toanBoiDuongHelpers';

/**
 * Ngân hàng câu hỏi Bồi dưỡng Toán 4 (Trần Diên Hiển) — Phần 1: Tuần 1 đến Tuần 9.
 * Phân bổ 100% vào các chuyên đề / bài học Toán lớp 4 hiện có, đồng bộ định dạng Toán học và hình vẽ SVG.
 */
export const TOAN_BOI_DUONG_PART1_QUESTIONS: Question[] = [
  // ===========================================================================
  // TUẦN 1
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w01_p1_b1',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Điền dấu thích hợp (>, < hoặc =) vào ô trống khi so sánh giá trị hai biểu thức:',
    points: 2,
    steps: [
      {
        label: 'a) (70 549 − 12 425) × 3  □  70 549 − 12 425 × 3',
        placeholder: '>, < hoặc =',
        accepted: ['>'],
        display: '>',
      },
      {
        label: 'b) 34 506 − (21 312 − 12 216)  □  34 506 − 21 312 − 12 216',
        placeholder: '>, < hoặc =',
        accepted: ['>'],
        display: '>',
      },
      {
        label: 'c) 42 106 − (13 421 + 23 345)  □  42 106 − 13 421 + 23 345',
        placeholder: '>, < hoặc =',
        accepted: ['<'],
        display: '<',
      },
      {
        label: 'd) (4 × 35 463) : 3  □  4 × (35 463 : 3)',
        placeholder: '>, < hoặc =',
        accepted: ['='],
        display: '=',
      },
    ],
    hints: [
      'Không cần tính hết toàn bộ, hãy dùng tính chất phép tính và quy tắc dấu ngoặc để so sánh.',
      'a) Vế trái là 70 549 × 3 − 12 425 × 3 lớn hơn 70 549 − 12 425 × 3. b) Trừ đi một hiệu bằng trừ số bị trừ rồi cộng số trừ.',
      'c) Trừ đi một tổng nhỏ hơn trừ số thứ nhất rồi cộng số thứ hai. d) Chia một tích cho một số: (a × b) : c = a × (b : c).',
    ],
    rubricGuide:
      'Điền đúng: a) >; b) >; c) <; d) =. Áp dụng tính chất ngoặc và nhân/chia để so sánh nhanh.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p1_b2',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Tìm giá trị thích hợp của x trong mỗi biểu thức sau:',
    points: 2,
    steps: [
      {
        label: 'a) x + 21 609 : 3 = 17 068  →  x =',
        accepted: intAccepted(9865),
        display: '9865',
      },
      {
        label: 'b) 81 609 : 3 − x = 11 005  →  x =',
        accepted: intAccepted(16198),
        display: '16 198',
      },
      {
        label: 'c) x : 3 − 6854 = 20 107  →  x =',
        accepted: intAccepted(80883),
        display: '80 883',
      },
      {
        label: 'd) (x − 23 654) : 5 = 6142  →  x =',
        accepted: intAccepted(54364),
        display: '54 364',
      },
    ],
    hints: [
      'Tính giá trị các phép chia có sẵn trước, hoặc coi cụm chứa x là thành phần chưa biết.',
      'a) 21 609 : 3 = 7203 nên x = 17 068 − 7203. b) 81 609 : 3 = 27 203 nên x = 27 203 − 11 005.',
      'c) x : 3 = 20 107 + 6854 = 26 961 → x = 80 883. d) x − 23 654 = 6142 × 5 = 30 710 → x = 54 364.',
    ],
    rubricGuide: 'Kết quả: a) 9865; b) 16 198; c) 80 883; d) 54 364.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p1_b3',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Tính giá trị của các biểu thức chứa một chữ sau:',
    points: 2,
    steps: [
      {
        label: 'a) 12 816 − 6546 : a với a = 6',
        accepted: intAccepted(11725),
        display: '11 725',
      },
      {
        label: 'b) 40 215 + 10 078 × b với b = 5',
        accepted: intAccepted(90605),
        display: '90 605',
      },
      {
        label: 'c) 523 × (36 : c) với c = 9',
        accepted: intAccepted(2092),
        display: '2092',
      },
      {
        label: 'd) 72 816 − d × 6126 với d = 8',
        accepted: intAccepted(23808),
        display: '23 808',
      },
    ],
    hints: [
      'Thay giá trị của chữ vào biểu thức rồi thực hiện đúng thứ tự phép tính.',
      'Nhân chia trước, cộng trừ sau; trong ngoặc trước, ngoài ngoặc sau.',
      'a) 12 816 − 1091 = 11 725; b) 40 215 + 50 390 = 90 605; c) 523 × 4 = 2092; d) 72 816 − 49 008 = 23 808.',
    ],
    rubricGuide: 'a) 11 725; b) 90 605; c) 2092; d) 23 808.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p1_b4',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Quan sát tia số dưới đây (các vạch chia cách đều nhau) và điền điểm, đoạn thẳng hoặc số thích hợp vào chỗ trống:',
    image: 'tdh_w01_tia_so.svg',
    imageCaption: 'Tia số gồm các điểm A, B, C, D, E, F cách đều nhau',
    points: 2,
    steps: [
      {
        label: 'a) Điểm biểu diễn số 20 000 là trung điểm của đoạn thẳng nào?',
        placeholder: 'Ví dụ: AC',
        accepted: ['AC', 'CA', 'ac', 'ca'],
        display: 'AC',
      },
      {
        label: 'b) Trung điểm của đoạn CE trên tia số biểu diễn số nào?',
        accepted: intAccepted(60000),
        display: '60 000',
      },
      {
        label: 'c) Điểm biểu diễn số 60 000 là trung điểm của đoạn CE và đoạn nào nữa?',
        placeholder: 'Ví dụ: BF',
        accepted: ['BF', 'FB', 'bf', 'fb'],
        display: 'BF',
      },
      {
        label: 'd) Các điểm nằm giữa hai điểm A và E trên tia số là những điểm nào (viết theo thứ tự, cách nhau bởi dấu phẩy)?',
        placeholder: 'Ví dụ: B, C, D',
        accepted: ['B, C, D', 'B,C,D', 'b, c, d', 'B; C; D', 'BCD'],
        display: 'B, C, D (ứng với 20 000; 40 000; 60 000)',
      },
    ],
    hints: [
      'Mỗi khoảng cách đều trên tia số ứng với 20 000 đơn vị: A(0), B(20 000), C(40 000), D(60 000), E(80 000), F(100 000).',
      'Trung điểm chia đoạn thẳng thành hai phần bằng nhau: B ở chính giữa A và C; D ở chính giữa C và E, đồng thời ở chính giữa B và F.',
      'Giữa A(0) và E(80 000) có ba điểm B, C, D biểu diễn 20 000; 40 000; 60 000.',
    ],
    rubricGuide: 'a) AC; b) 60 000; c) BF; d) B, C, D (20 000; 40 000; 60 000).',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p1_b5_6',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Bài toán đổi tiền Việt Nam (100 000 đồng): điền số tờ thích hợp vào chỗ trống:',
    points: 2,
    steps: [
      {
        label:
          'a) Đổi 100 000 đồng lấy đủ 4 loại giấy bạc 50 000, 20 000, 10 000, 5000 đồng. Cách 1: 1 tờ 50 000, 1 tờ 20 000, 1 tờ 10 000 và mấy tờ 5000 đồng?',
        accepted: intAccepted(4),
        display: '4 tờ 5000 đồng',
      },
      {
        label:
          'b) Vẫn đổi lấy đủ 4 loại trên. Cách 2: 1 tờ 50 000, 1 tờ 20 000, 2 tờ 10 000 và mấy tờ 5000 đồng?',
        accepted: intAccepted(2),
        display: '2 tờ 5000 đồng',
      },
      {
        label:
          'c) Đổi 100 000 đồng lấy đủ 3 loại 50 000, 20 000, 5000 đồng. Cách 1: 1 tờ 50 000, 1 tờ 20 000 và mấy tờ 5000 đồng?',
        accepted: intAccepted(6),
        display: '6 tờ 5000 đồng',
      },
      {
        label:
          'd) Vẫn đổi lấy đủ 3 loại trên. Cách 2: 1 tờ 50 000, 2 tờ 20 000 và mấy tờ 5000 đồng?',
        accepted: intAccepted(2),
        display: '2 tờ 5000 đồng',
      },
    ],
    hints: [
      'Vì có ít nhất 1 tờ mỗi loại nên chỉ có thể lấy đúng 1 tờ 50 000 đồng (nếu 2 tờ đã đủ 100 000 đồng).',
      'Số tiền còn lại cần đổi là 50 000 đồng. Ở câu a và b, lấy 1 tờ 20 000 đồng thì còn 30 000 đồng cho loại 10 000 và 5000.',
      'Ở câu c và d, 50 000 = 20 000 + 6 × 5000 = 2 × 20 000 + 2 × 5000.',
    ],
    rubricGuide: 'a) 4 tờ; b) 2 tờ; c) 6 tờ; d) 2 tờ.',
  }),

  tdhMc({
    id: 'toan_tdh_w01_p1_b7',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Cho hình chữ nhật ABCD được chia bởi đoạn thẳng MN song song với AB (hình bên). Biết AB = 8 cm, AM = MD = 2 cm. Tổng chu vi của TẤT CẢ các hình chữ nhật tạo thành trong hình là:',
    image: 'tdh_w01_hcn_mn.svg',
    imageCaption: 'Hình chữ nhật ABCD với đoạn thẳng MN chia đôi chiều rộng',
    options: ['24 cm', '40 cm', '64 cm', '48 cm'],
    correct: 'c',
    explanation:
      'Trong hình có 3 hình chữ nhật: ABNM (chu vi (8 + 2) × 2 = 20 cm), MNCD (chu vi 20 cm), ABCD (chu vi (8 + 4) × 2 = 24 cm). Tổng chu vi là 20 + 20 + 24 = 64 cm.',
    hints: [
      'Hãy đếm xem trong hình vẽ có tất cả bao nhiêu hình chữ nhật (gồm các hình nhỏ và hình ghép lớn).',
      'Có 3 hình chữ nhật: ABNM, MNCD và ABCD.',
      'Chu vi ABNM = 20 cm, chu vi MNCD = 20 cm, chu vi ABCD = 24 cm. Cộng lại được 64 cm.',
    ],
    rubricGuide: 'Chọn C (64 cm).',
  }),

  tdhMc({
    id: 'toan_tdh_w01_p1_b8',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Cũng với hình chữ nhật ABCD chia bởi đoạn MN như hình bên, biết AB = 10 cm, AM = 3 cm và MD = 2 cm. Tổng diện tích của TẤT CẢ các hình chữ nhật tạo thành trong hình là:',
    image: 'tdh_w01_hcn_mn.svg',
    imageCaption: 'Hình chữ nhật ABCD với đoạn thẳng MN song song với AB',
    options: ['50 cm²', '100 cm²', '80 cm²', '70 cm²'],
    correct: 'b',
    explanation:
      'Diện tích ABNM = 10 × 3 = 30 cm²; diện tích MNCD = 10 × 2 = 20 cm²; diện tích ABCD = 10 × (3 + 2) = 50 cm². Tổng diện tích 3 hình chữ nhật là 30 + 20 + 50 = 100 cm².',
    hints: [
      'Trong hình có 3 hình chữ nhật: ABNM, MNCD và hình lớn ABCD.',
      'Tính riêng diện tích từng hình rồi cộng lại: 30 cm², 20 cm² và 50 cm².',
      'Tổng diện tích = 30 + 20 + 50 = 100 cm².',
    ],
    rubricGuide: 'Chọn B (100 cm²).',
  }),

  tdhTf({
    id: 'toan_tdh_w01_p1_b9',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Xét các khẳng định về GIÁ TRỊ của biểu thức chứa chữ sau. Chọn Đ (Đúng) hoặc S (Sai) cho mỗi ý:',
    points: 3,
    items: [
      {
        text: 'a) Giá trị của biểu thức 3165 − 2106 : n với n = 3 là: 3165 − 2106 : 3',
        isTrue: false,
        explanation:
          'Sai: 3165 − 2106 : 3 mới chỉ là biểu thức số sau khi thay n = 3, chưa phải là kết quả (giá trị) của biểu thức.',
      },
      {
        text: 'b) Giá trị của biểu thức 3165 − 2106 : n với n = 3 là: 2463',
        isTrue: true,
        explanation: 'Đúng: 3165 − 2106 : 3 = 3165 − 702 = 2463.',
      },
      {
        text: 'c) Giá trị của biểu thức 3165 − 2106 : n với n = 3 là: 353',
        isTrue: false,
        explanation: 'Sai: lỗi tính trừ trước rồi mới chia: (3165 − 2106) : 3 = 353.',
      },
      {
        text: 'd) Giá trị của biểu thức 5 × (b − 9054) với b = 12 173 là: 5 × (12 173 − 9054)',
        isTrue: false,
        explanation: 'Sai: đây mới là biểu thức sau khi thay chữ, chưa phải giá trị số.',
      },
      {
        text: 'e) Giá trị của biểu thức 5 × (b − 9054) với b = 12 173 là: 15 595',
        isTrue: true,
        explanation: 'Đúng: 5 × (12 173 − 9054) = 5 × 3119 = 15 595.',
      },
      {
        text: 'f) Giá trị của biểu thức 5 × (b − 9054) với b = 12 173 là: 51 531',
        isTrue: false,
        explanation: 'Sai: lỗi nhân 5 × 12 173 trước rồi mới trừ 9054.',
      },
    ],
    hints: [
      'Phân biệt "biểu thức sau khi thay số" và "giá trị của biểu thức" (là một con số cụ thể).',
      'Với 3165 − 2106 : 3, thực hiện phép chia 2106 : 3 = 702 trước.',
      'Với 5 × (12 173 − 9054), thực hiện phép trừ trong ngoặc trước được 3119 rồi nhân 5.',
    ],
    rubricGuide: 'Thứ tự đúng: a) S; b) Đ; c) S; d) S; e) Đ; f) S.',
  }),

  tdhMc({
    id: 'toan_tdh_w01_p1_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Quan sát quy luật của dãy hình dưới đây và chọn hình thích hợp thay cho dấu ?:',
    image: 'tdh_w01_day_hinh.svg',
    imageCaption: 'Dãy hình theo quy luật số đoạn thẳng / số cạnh',
    options: [
      'Hình (A) — hình lục giác (6 cạnh)',
      'Hình (B) — hình ngũ giác (5 cạnh)',
      'Hình (C) — hình bát giác (8 cạnh)',
      'Hình (D) — hình chữ thập (12 cạnh)',
    ],
    correct: 'c',
    explanation:
      'Số cạnh (đoạn thẳng) của mỗi hình trong dãy lần lượt là: 1, 2, 4 — mỗi hình sau có số cạnh gấp đôi hình liền trước. Vậy hình thứ tư có 4 × 2 = 8 cạnh, đó là hình (C).',
    hints: [
      'Hãy đếm số đoạn thẳng tạo nên từng hình trong dãy đầu tiên.',
      'Hình 1 có 1 đoạn, hình 2 có 2 đoạn, hình 3 có 4 đoạn.',
      'Quy luật: gấp đôi số cạnh của hình liền trước → 4 × 2 = 8 cạnh (hình C).',
    ],
    rubricGuide: 'Chọn C (hình bát giác có 8 cạnh).',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w01_p2_b1',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 1) Giải bài toán có ba bước tính sau:',
    problemText:
      'Một cửa hàng buổi sáng bán được 5678 kg gạo. Người bán hàng thấy rằng nếu buổi sáng bán thêm 214 kg nữa thì sẽ gấp ba lần số gạo bán được trong buổi chiều. Hỏi cả ngày hôm đó cửa hàng bán được bao nhiêu ki-lô-gam gạo?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số gạo buổi sáng nếu bán thêm 214 kg (bằng 3 lần buổi chiều)',
        statementOptions: [
          'Số gạo buổi sáng nếu bán thêm 214 kg là:',
          'Số gạo buổi chiều bán được là:',
          'Hiệu số gạo buổi sáng và buổi chiều là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['5678 + 214', '214 + 5678'],
        displayExpression: '5678 + 214',
        acceptedResults: intAccepted(5892),
        displayResult: '5892',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 2: Tìm số gạo bán được trong buổi chiều',
        statementOptions: [
          'Số gạo bán được trong buổi chiều là:',
          'Số gạo bán được trong cả ngày là:',
          'Ba lần số gạo buổi chiều là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['5892 : 3', '5892 / 3'],
        displayExpression: '5892 : 3',
        acceptedResults: intAccepted(1964),
        displayResult: '1964',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 3: Tính tổng số gạo bán được cả ngày',
        statementOptions: [
          'Cả ngày hôm đó cửa hàng bán được số gạo là:',
          'Buổi sáng bán nhiều hơn buổi chiều số gạo là:',
          'Trung bình mỗi buổi bán được số gạo là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['5678 + 1964', '1964 + 5678'],
        displayExpression: '5678 + 1964',
        acceptedResults: intAccepted(7642),
        displayResult: '7642',
        unit: 'kg',
      },
    ],
    acceptedFinalAnswers: intAccepted(7642),
    displayFinalAnswer: '7642',
    finalAnswerUnit: 'kg gạo',
    hints: [
      'Cộng thêm 214 kg vào số gạo buổi sáng để được đúng 3 lần số gạo buổi chiều.',
      'Số gạo buổi chiều = (5678 + 214) : 3 = 5892 : 3 = 1964 (kg).',
      'Cả ngày cửa hàng bán được: 5678 + 1964 = 7642 (kg).',
    ],
    rubricGuide: 'Đáp số: 7642 kg gạo.',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w01_p2_b2',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 1) Giải bài toán sau:',
    problemText:
      'Một phân xưởng dệt trong quý I sản xuất được 23 470 m vải hoa. Nếu bớt số vải hoa đi 322 m thì số vải hoa gấp 4 lần số vải trắng. Hỏi trong quý I phân xưởng đó dệt được tất cả bao nhiêu mét vải hoa và vải trắng?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tính số mét vải hoa sau khi bớt 322 m',
        statementOptions: [
          'Số mét vải hoa sau khi bớt đi 322 m là:',
          'Tổng số mét vải hoa và vải trắng là:',
          'Số mét vải trắng dệt được là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['23470 - 322', '23470 − 322', '23 470 - 322', '23 470 − 322'],
        displayExpression: '23 470 − 322',
        acceptedResults: intAccepted(23148),
        displayResult: '23 148',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 2: Tính số mét vải trắng',
        statementOptions: [
          'Số mét vải trắng phân xưởng dệt được là:',
          'Số mét vải hoa nhiều hơn vải trắng là:',
          'Bốn lần số mét vải trắng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['23148 : 4', '23 148 : 4', '23148 / 4'],
        displayExpression: '23 148 : 4',
        acceptedResults: intAccepted(5787),
        displayResult: '5787',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 3: Tính tổng số mét vải hoa và vải trắng',
        statementOptions: [
          'Tổng số mét vải hoa và vải trắng dệt được trong quý I là:',
          'Hiệu số mét vải hoa và vải trắng là:',
          'Số mét vải dệt trung bình mỗi tháng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['23470 + 5787', '23 470 + 5787', '5787 + 23470'],
        displayExpression: '23 470 + 5787',
        acceptedResults: intAccepted(29257),
        displayResult: '29 257',
        unit: 'm',
      },
    ],
    acceptedFinalAnswers: intAccepted(29257),
    displayFinalAnswer: '29 257',
    finalAnswerUnit: 'm vải',
    hints: [
      'Bớt số vải hoa đi 322 m: 23 470 − 322 = 23 148 (m).',
      'Số vải trắng = 23 148 : 4 = 5787 (m).',
      'Cả hai loại vải: 23 470 + 5787 = 29 257 (m).',
    ],
    rubricGuide: 'Đáp số: 29 257 m vải.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p2_b3_4_5',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Giải các bài toán lời văn nhiều bước sau (gồm bài trồng rừng và bài toán mẫu theo sơ đồ/hai phép tính):',
    points: 2,
    steps: [
      {
        label:
          'a) Đội I trồng 12 460 cây, đội II trồng 6125 cây. Đội I trồng nhiều hơn 2 lần số cây đội II bao nhiêu cây?',
        accepted: intAccepted(210),
        display: '210 cây',
      },
      {
        label:
          'b) Theo sơ đồ đoạn thẳng: Số tiền mua áo gấp 4 lần số tiền mua mũ, áo giá 120 000 đồng. Hỏi tổng số tiền mua cả áo và mũ là bao nhiêu đồng?',
        accepted: intAccepted(150000),
        display: '150 000 đồng',
      },
      {
        label:
          'c) Có 5 thùng, mỗi thùng có 4 hộp, mỗi hộp có 12 cái bánh (bài toán hai phép nhân). Có tất cả bao nhiêu cái bánh?',
        accepted: intAccepted(240),
        display: '240 cái bánh',
      },
      {
        label:
          'd) Có 480 quyển vở chia đều cho 4 lớp, mỗi lớp chia đều cho 6 tổ (bài toán hai phép chia). Mỗi tổ nhận bao nhiêu quyển vở?',
        accepted: intAccepted(20),
        display: '20 quyển vở',
      },
    ],
    hints: [
      'a) Hai lần số cây đội II là 6125 × 2 = 12 250 cây; hiệu là 12 460 − 12 250 = 210 cây.',
      'b) Giá mũ là 120 000 : 4 = 30 000 đồng; tổng là 120 000 + 30 000 = 150 000 đồng.',
      'c) 5 × 4 × 12 = 240; d) 480 : 4 : 6 = 20.',
    ],
    rubricGuide: 'a) 210; b) 150 000; c) 240; d) 20.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p2_b6',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 1) Tìm y trong mỗi đẳng thức sau:',
    points: 2,
    steps: [
      {
        label: 'a) 16 575 + 3 × y = 32 406  →  y =',
        accepted: intAccepted(5277),
        display: '5277',
      },
      {
        label: 'b) 25 618 − (y + 1762) = 16 072  →  y =',
        accepted: intAccepted(7784),
        display: '7784',
      },
      {
        label: 'c) 34 608 − y : 5 = 32 874  →  y =',
        accepted: intAccepted(8670),
        display: '8670',
      },
      {
        label: 'd) 4200 : (y × 5) = 4  →  y =',
        accepted: intAccepted(210),
        display: '210',
      },
    ],
    hints: [
      'a) 3 × y = 32 406 − 16 575 = 15 831 → y = 15 831 : 3.',
      'b) y + 1762 = 25 618 − 16 072 = 9546 → y = 9546 − 1762.',
      'c) y : 5 = 34 608 − 32 874 = 1734 → y = 8670. d) y × 5 = 4200 : 4 = 1050 → y = 210.',
    ],
    rubricGuide: 'a) 5277; b) 7784; c) 8670; d) 210.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p2_b7',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 1) Tính giá trị của mỗi biểu thức sau:',
    points: 2,
    steps: [
      {
        label: 'a) 32 402 − a × 1076 với a = 4',
        accepted: intAccepted(28098),
        display: '28 098',
      },
      {
        label: 'b) 68 784 : (42 : b) với b = 7',
        accepted: intAccepted(11464),
        display: '11 464',
      },
      {
        label: 'c) 5 × (7645 − c) với c = 2018',
        accepted: intAccepted(28135),
        display: '28 135',
      },
      {
        label: 'd) d − 24 784 : 8 với d = 74 028',
        accepted: intAccepted(70930),
        display: '70 930',
      },
    ],
    hints: [
      'a) 32 402 − 4 × 1076 = 32 402 − 4304 = 28 098.',
      'b) 42 : 7 = 6 → 68 784 : 6 = 11 464. c) 7645 − 2018 = 5627 → 5 × 5627 = 28 135.',
      'd) 24 784 : 8 = 3098 → 74 028 − 3098 = 70 930.',
    ],
    rubricGuide: 'a) 28 098; b) 11 464; c) 28 135; d) 70 930.',
  }),

  tdhFill({
    id: 'toan_tdh_w01_p2_b8_9',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1) Tìm thành phần phép chia và phép nhân trong hai bài toán suy luận sau:',
    points: 2,
    steps: [
      {
        label:
          'a) Khi chia một số tự nhiên cho 8 ta được thương lớn gấp 142 lần số chia. Tìm số bị chia của phép chia đó:',
        accepted: intAccepted(9088),
        display: '9088 (phép chia: 9088 : 8 = 1136)',
      },
      {
        label:
          'b) Khi nhân một số tự nhiên với 9 ta được tích lớn gấp 102 lần thừa số thứ hai. Tìm tích của phép nhân đó:',
        accepted: intAccepted(918),
        display: '918 (phép nhân: 102 × 9 = 918)',
      },
    ],
    hints: [
      'a) Số chia là 8 nên thương = 142 × 8 = 1136. Số bị chia = thương × số chia.',
      'b) Tích gấp 102 lần thừa số thứ hai (là 9) nên thừa số thứ nhất chính bằng 102.',
      'a) 1136 × 8 = 9088; b) 102 × 9 = 918.',
    ],
    rubricGuide: 'a) 9088 (9088 : 8 = 1136); b) 918 (102 × 9 = 918).',
  }),

  tdhMc({
    id: 'toan_tdh_w01_p2_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 1 – Trò chơi "Đoán trước tổng") Lan viết số 4569 lên bảng; sau đó mỗi lần ba bạn Cúc, Hồng, Phượng đưa ra một số có không quá 4 chữ số (3405; 309; 99), Lan đều viết ngay bên dưới một số tương ứng (6594; 9690; 9900). Cuối cùng tổng 7 số đúng bằng 34 566 mà Lan đã ghi sẵn trong phong bì. Bí quyết để Lan đoán trước đúng tổng là gì?',
    options: [
      'Mỗi cặp số bạn đưa ra và số Lan góp đều có tổng bằng 9999, nên tổng 7 số luôn là 4569 + 3 × 9999 = 34 566',
      'Mỗi cặp số bạn đưa ra và số Lan góp đều có tổng bằng 10 000, nên tổng 7 số là 4569 + 30 000',
      'Lan cộng ngẫu nhiên rồi đổi tờ giấy trong phong bì',
      'Các số ba bạn chọn bắt buộc phải chia hết cho 9',
    ],
    correct: 'a',
    explanation:
      'Kiểm tra từng cặp: 3405 + 6594 = 9999; 309 + 9690 = 9999; 99 + 9900 = 9999. Vì vậy tổng 7 số luôn bằng 4569 + 3 × 9999 = 4569 + 29 997 = 34 566, không phụ thuộc vào ba số các bạn chọn.',
    hints: [
      'Hãy thử cộng từng cặp số: 3405 + 6594, 309 + 9690 và 99 + 9900.',
      'Mỗi cặp đều cho đúng kết quả 9999.',
      'Tổng 7 số = 4569 + 3 × 9999 = 34 566.',
    ],
    rubricGuide: 'Chọn A — quy luật ghép cặp có tổng 9999.',
  }),

  // ===========================================================================
  // TUẦN 2
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w02_p1_b1_2_3',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Ôn tập viết số, đọc số và cấu tạo hàng, lớp của các số có sáu chữ số:',
    points: 2,
    steps: [
      {
        label: 'a) Viết số đọc là "Ba trăm nghìn tám mươi lăm":',
        accepted: intAccepted(300085),
        display: '300 085',
      },
      {
        label: 'b) Viết số gồm 8 trăm nghìn, 5 nghìn, 2 trăm, 2 chục và 5 đơn vị:',
        accepted: intAccepted(805225),
        display: '805 225',
      },
      {
        label: 'c) Số 520 002 gồm 5 trăm nghìn, 2 chục nghìn và mấy đơn vị?',
        accepted: intAccepted(2),
        display: '2',
      },
      {
        label: 'd) Viết số 840 205 thành tổng: 800 000 + … + 200 + 5. Số cần điền vào chỗ trống là:',
        accepted: intAccepted(40000),
        display: '40 000',
      },
    ],
    hints: [
      'Tách các lớp theo từng nhóm 3 chữ số kể từ phải sang trái: lớp đơn vị và lớp nghìn.',
      'Chữ số 0 ở hàng nào thì hàng đó có 0 đơn vị của hàng ấy.',
      'a) 300 085; b) 805 225; c) 2 đơn vị; d) chữ số 4 ở hàng chục nghìn có giá trị 40 000.',
    ],
    rubricGuide: 'a) 300 085; b) 805 225; c) 2; d) 40 000.',
  }),

  tdhFill({
    id: 'toan_tdh_w02_p1_b4_5',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b12',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Hoàn thành các số theo hàng và lớp nghìn, lớp triệu dưới đây:',
    points: 2,
    steps: [
      {
        label: 'a) Số gồm 9 nghìn, 0 trăm, 1 chục và 5 đơn vị là:',
        accepted: intAccepted(9015),
        display: '9015',
      },
      {
        label: 'b) Số đọc là "Hai mươi lăm nghìn hai mươi lăm" viết là:',
        accepted: intAccepted(25025),
        display: '25 025',
      },
      {
        label: 'c) Số đọc là "Bốn mươi tư triệu" viết là:',
        accepted: intAccepted(44000000),
        display: '44 000 000',
      },
      {
        label: 'd) Số gồm 2 chục triệu và 5 triệu (các hàng còn lại bằng 0) viết là:',
        accepted: intAccepted(25000000),
        display: '25 000 000',
      },
    ],
    hints: [
      'Mỗi lớp (lớp đơn vị, lớp nghìn, lớp triệu) có đúng 3 hàng: trăm, chục, đơn vị.',
      'b) Lớp nghìn là 25, lớp đơn vị là 025 → 25 025.',
      'c) 44 triệu = 44 000 000; d) 25 triệu = 25 000 000.',
    ],
    rubricGuide: 'a) 9015; b) 25 025; c) 44 000 000; d) 25 000 000.',
  }),

  tdhFill({
    id: 'toan_tdh_w02_p1_b6_7',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b16',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Đếm số lượng và tìm số lớn nhất, nhỏ nhất có sáu chữ số:',
    points: 2,
    steps: [
      {
        label: 'a) Có bao nhiêu số có sáu chữ số (từ 100 000 đến 999 999)?',
        accepted: intAccepted(900000),
        display: '900 000',
      },
      {
        label: 'b) Có bao nhiêu số có sáu chữ số khác nhau?',
        accepted: intAccepted(136080),
        display: '136 080',
      },
      {
        label: 'c) Số nhỏ nhất có sáu chữ số khác nhau là:',
        accepted: intAccepted(102345),
        display: '102 345',
      },
      {
        label: 'd) Số tròn chục lớn nhất có sáu chữ số khác nhau là:',
        accepted: intAccepted(987650),
        display: '987 650',
      },
    ],
    hints: [
      'a) (999 999 − 100 000) : 1 + 1 = 900 000 số.',
      'b) Quy tắc nhân: hàng trăm nghìn có 9 cách chọn (1..9), các hàng tiếp theo lần lượt có 9, 8, 7, 6, 5 cách → 9 × 9 × 8 × 7 × 6 × 5 = 136 080.',
      'c) Ghép các chữ số nhỏ nhất từ trái sang phải (tránh 0 ở đầu): 102 345. d) Tận cùng là 0, các chữ số đầu lớn nhất: 987 650 (có 15 120 số tròn chục có 6 chữ số khác nhau).',
    ],
    rubricGuide: 'a) 900 000; b) 136 080; c) 102 345; d) 987 650.',
  }),

  tdhMc({
    id: 'toan_tdh_w02_p1_b8_9a',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Chữ số 5 trong lớp nghìn của số 507 125 có giá trị lớn hơn chữ số 5 trong lớp đơn vị của số đó là bao nhiêu?',
    options: ['450', '499 995', '507 120', '0 đơn vị'],
    correct: 'b',
    explanation:
      'Chữ số 5 ở lớp nghìn thuộc hàng trăm nghìn nên có giá trị 500 000; chữ số 5 ở lớp đơn vị thuộc hàng đơn vị có giá trị 5. Hiệu là 500 000 − 5 = 499 995.',
    hints: [
      'Xác định đúng hàng của hai chữ số 5 trong số 507 125.',
      'Chữ số 5 đầu tiên có giá trị 500 000; chữ số 5 cuối cùng có giá trị 5.',
      'Tính 500 000 − 5 = 499 995.',
    ],
    rubricGuide: 'Chọn B (499 995).',
  }),

  tdhMc({
    id: 'toan_tdh_w02_p1_b8_9b',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Chữ số 8 trong lớp nghìn của số 814 604 có giá trị lớn gấp mấy lần chữ số 4 trong lớp đơn vị của số đó?',
    options: ['2 lần', '20 lần', '200 000 lần', '79 996 lần'],
    correct: 'c',
    explanation:
      'Chữ số 8 ở lớp nghìn có giá trị 800 000; chữ số 4 ở lớp đơn vị có giá trị 4. Ta có 800 000 : 4 = 200 000 (lần).',
    hints: [
      'Chữ số 8 đứng ở hàng trăm nghìn nên giá trị là 800 000.',
      'Chữ số 4 ở lớp đơn vị đứng ở hàng đơn vị nên giá trị là 4.',
      '800 000 : 4 = 200 000 lần.',
    ],
    rubricGuide: 'Chọn C (200 000 lần).',
  }),

  tdhMc({
    id: 'toan_tdh_w02_p1_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Quan sát quy luật bảng 3 × 3 hình vẽ dưới đây và chọn hình thích hợp điền vào ô trống góc dưới bên phải:',
    image: 'tdh_w02_ma_tran_hinh.svg',
    imageCaption: 'Bảng ma trận 3 × 3 hình học và 6 phương án (A)–(H)',
    options: [
      'Hình (A) — hình vuông chứa ngôi sao 5 cánh',
      'Hình (B) — hình vuông chứa sao 4 cánh',
      'Hình (D) — hình tròn chứa sao 4 cánh',
      'Hình (H) — hình tam giác chứa sao 4 cánh',
    ],
    correct: 'b',
    explanation:
      'Mỗi hàng và mỗi cột đều có đủ 3 hình ngoài (vuông, tam giác, tròn) và đủ 3 hình trong (sao 4 cánh, trái tim, sao 5 cánh). Ở hàng 3 đã có tam giác (trái tim) và hình tròn (sao 5 cánh) → ô còn thiếu là hình vuông chứa sao 4 cánh (Hình B).',
    hints: [
      'Kiểm tra xem mỗi hàng gồm những hình lớn nào bên ngoài.',
      'Kiểm tra xem mỗi hàng gồm những hình nhỏ nào bên trong.',
      'Hàng 3 thiếu hình vuông (bên ngoài) và sao 4 cánh (bên trong) → Hình (B).',
    ],
    rubricGuide: 'Chọn B (Hình B).',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w02_p2_b1_2',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 2) Giải bài toán về tỉ số gấp lần sau:',
    problemText:
      'Trong đợt Tết trồng cây gây rừng, khối lớp Năm trồng được 2460 cây và gấp 5 lần số cây của khối lớp Hai đã trồng. Hỏi khối lớp Hai trồng được ít hơn khối lớp Năm bao nhiêu cây?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số cây khối lớp Hai trồng được',
        statementOptions: [
          'Số cây khối lớp Hai trồng được là:',
          'Tổng số cây cả hai khối trồng được là:',
          'Năm lần số cây khối lớp Năm là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['2460 : 5', '2460 / 5'],
        displayExpression: '2460 : 5',
        acceptedResults: intAccepted(492),
        displayResult: '492',
        unit: 'cây',
      },
      {
        stepTitle: 'Bước 2: Tính số cây khối lớp Hai trồng ít hơn khối lớp Năm',
        statementOptions: [
          'Khối lớp Hai trồng được ít hơn khối lớp Năm số cây là:',
          'Tổng số cây hai khối trồng được là:',
          'Trung bình mỗi khối trồng được số cây là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['2460 - 492', '2460 − 492'],
        displayExpression: '2460 − 492',
        acceptedResults: intAccepted(1968),
        displayResult: '1968',
        unit: 'cây',
      },
    ],
    acceptedFinalAnswers: intAccepted(1968),
    displayFinalAnswer: '1968',
    finalAnswerUnit: 'cây',
    hints: [
      'Khối Năm gấp 5 lần khối Hai nên khối Hai = 2460 : 5.',
      '2460 : 5 = 492 (cây).',
      'Hiệu số cây: 2460 − 492 = 1968 (cây). (Tương tự bài nhà Mai: 42 con gà, vịt gấp 4 lần nên vịt nhiều hơn gà 42 × 3 = 126 con.)',
    ],
    rubricGuide: 'Đáp số: 1968 cây.',
  }),

  tdhFill({
    id: 'toan_tdh_w02_p2_b3_4_5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Giải các bài toán rút về đơn vị sau (cũng gồm bài gà – vịt của nhà Mai):',
    points: 2,
    steps: [
      {
        label: 'a) Nhà Mai nuôi 42 con gà, số vịt gấp 4 lần số gà. Đàn vịt nhiều hơn đàn gà mấy con?',
        accepted: intAccepted(126),
        display: '126 con',
      },
      {
        label: 'b) Có 72 lít dầu chia đều vào 9 can. Cần ít nhất bao nhiêu can như thế để đựng hết 150 lít dầu?',
        accepted: intAccepted(19),
        display: '19 can',
      },
      {
        label: 'c) 36 lít nước mắm loại I đổ đầy 6 can. 102 lít loại II đổ vào các can cùng loại thì nhiều hơn loại I mấy can?',
        accepted: intAccepted(11),
        display: '11 can',
      },
      {
        label: 'd) Đổ đầy 6 can như nhau hết 48 lít dầu. Có 25 can như thế đựng được nhiều nhất bao nhiêu lít dầu?',
        accepted: intAccepted(200),
        display: '200 lít',
      },
    ],
    hints: [
      'a) Số vịt = 42 × 4 = 168; hiệu = 168 − 42 = 126 con.',
      'b) Mỗi can đựng 72 : 9 = 8 lít; 150 : 8 = 18 (dư 6 lít) nên cần thêm 1 can nữa → 19 can.',
      'c) Mỗi can 6 lít → 102 : 6 = 17 can → nhiều hơn 17 − 6 = 11 can. d) Mỗi can 8 lít → 25 × 8 = 200 lít.',
    ],
    rubricGuide: 'a) 126; b) 19; c) 11; d) 200.',
  }),

  tdhFill({
    id: 'toan_tdh_w02_p2_b6_7',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b16',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Giải các bài toán đếm và lập số có sáu chữ số theo điều kiện:',
    points: 3,
    steps: [
      {
        label: 'a) Có bao nhiêu số có sáu chữ số khác nhau mà chữ số hàng chục nghìn bằng 5?',
        accepted: intAccepted(13440),
        display: '13 440',
      },
      {
        label: 'b) Có bao nhiêu số có sáu chữ số tròn trăm?',
        accepted: intAccepted(9000),
        display: '9000 (nhỏ nhất: 100 000; lớn nhất: 999 900)',
      },
      {
        label: 'c) Có bao nhiêu số có sáu chữ số mà các chữ số lớp đơn vị đều bằng 5?',
        accepted: intAccepted(900),
        display: '900 (từ 100 555 đến 999 555)',
      },
      {
        label: 'd) Số lớn nhất có sáu chữ số khác nhau có hàng nghìn bằng 9 là:',
        accepted: intAccepted(879654),
        display: '879 654',
      },
      {
        label: 'e) Số nhỏ nhất có sáu chữ số khác nhau có hàng chục nghìn bằng 1 là:',
        accepted: intAccepted(210345),
        display: '210 345',
      },
      {
        label: 'f) Có bao nhiêu số có sáu chữ số khác nhau mà chữ số hàng trăm gấp 3 lần chữ số hàng trăm nghìn?',
        accepted: intAccepted(5040),
        display: '5040',
      },
    ],
    hints: [
      'a) Hàng chục nghìn cố định là 5 (1 cách); hàng trăm nghìn khác 0 và 5 (8 cách); bốn hàng còn lại có 8 × 7 × 6 × 5 → 8 × 8 × 7 × 6 × 5 = 13 440.',
      'b) 9 × 10 × 10 × 10 × 1 × 1 = 9000. c) Lớp nghìn từ 100 đến 999 có 900 số.',
      'f) Cặp (trăm nghìn, trăm) có 3 trường hợp: (1,3), (2,6), (3,9). Mỗi trường hợp 4 hàng còn lại có 8 × 7 × 6 × 5 = 1680 → 3 × 1680 = 5040.',
    ],
    rubricGuide: 'a) 13 440; b) 9000; c) 900; d) 879 654; e) 210 345; f) 5040.',
  }),

  tdhFill({
    id: 'toan_tdh_w02_p2_b8_9',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2) Quan sát hai sơ đồ đoạn thẳng dưới đây (biểu diễn đại lượng lớn gấp 4 lần đại lượng bé và tìm phần hơn) và giải hai bài toán tương ứng:',
    image: 'tdh_w02_so_do_doan_thang.svg',
    imageCaption: 'Sơ đồ đoạn thẳng cho Bài 8 (kg) và Bài 9 (lít)',
    points: 2,
    steps: [
      {
        label:
          'a) (Sơ đồ Bài 8) Bao gạo nếp nặng 120 kg và gấp 4 lần bao gạo tẻ. Hỏi bao gạo nếp nặng hơn bao gạo tẻ bao nhiêu ki-lô-gam?',
        accepted: intAccepted(90),
        display: '90 kg',
      },
      {
        label:
          'b) (Sơ đồ Bài 9) Thùng nhỏ đựng 18 lít dầu, thùng lớn đựng gấp 4 lần thùng nhỏ. Hỏi thùng lớn đựng nhiều hơn thùng nhỏ bao nhiêu lít dầu?',
        accepted: intAccepted(54),
        display: '54 lít',
      },
    ],
    hints: [
      'Trên cả hai sơ đồ, đoạn trên gồm 4 phần bằng nhau, đoạn dưới gồm 1 phần; dấu ? chỉ hiệu số phần là 4 − 1 = 3 phần.',
      'a) Một phần = 120 : 4 = 30 kg → 3 phần = 90 kg.',
      'b) Một phần = 18 lít → 3 phần = 18 × 3 = 54 lít.',
    ],
    rubricGuide: 'a) 90 kg; b) 54 lít.',
  }),

  tdhMc({
    id: 'toan_tdh_w02_p2_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 2 – Trò chơi bốc diêm) Trên bàn có 25 que diêm, hai người lần lượt lấy từ 1 đến 5 que, ai lấy được que cuối cùng là thắng. Để CHẮC CHẮN thắng cuộc, em phải chọn chiến thuật nào?',
    options: [
      'Đi trước, lần đầu lấy 1 que; mỗi lần sau lấy số que bằng 6 − số que đối phương vừa lấy',
      'Đi sau; mỗi lần lấy số que bằng 6 − số que đối phương vừa lấy',
      'Đi trước, lần đầu lấy 5 que; các lần sau luôn lấy 5 que',
      'Đi trước, lần đầu lấy 4 que; mỗi lần sau lấy số que bằng 5 − số que đối phương vừa lấy',
    ],
    correct: 'a',
    explanation:
      'Mỗi lượt hai người có thể giữ tổng cố định 1 + 5 = 6 que. Vì 25 = 6 × 4 + 1 (dư 1), người đi trước lấy 1 que để còn 24 que (chia hết cho 6). Sau đó cứ đối phương lấy k que thì mình lấy 6 − k que, chắc chắn lấy que thứ 25.',
    hints: [
      'Mỗi lần lấy từ 1 đến 5 que, tổng cặp đôi kiểm soát là 1 + 5 = 6.',
      'Chia 25 cho 6 được 4 dư 1.',
      'Người đi trước lấy đúng số dư (1 que) rồi luôn bổ sung cho đủ 6 que mỗi cặp lượt.',
    ],
    rubricGuide: 'Chọn A.',
  }),

  // ===========================================================================
  // TUẦN 3
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w03_p1_b1_6_7',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b12',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Viết số đến lớp triệu, lớp tỉ và phân tích theo chục, trăm, nghìn:',
    points: 2.5,
    steps: [
      {
        label: 'a) Viết số đọc là "Bốn triệu ba trăm linh năm nghìn không trăm mười bốn":',
        accepted: intAccepted(4305014),
        display: '4 305 014',
      },
      {
        label: 'b) Viết số gồm 1 chục triệu, 3 trăm nghìn, 4 chục nghìn, 5 nghìn, 7 chục, 4 đơn vị:',
        accepted: intAccepted(10345074),
        display: '10 345 074',
      },
      {
        label: 'c) Số 15 000 000 000 đọc là mấy tỉ?',
        accepted: [...intAccepted(15), '15 tỉ', '15 tỷ'],
        display: '15 tỉ (mười lăm tỉ)',
      },
      {
        label: 'd) Viết số "Ba trăm linh năm tỉ":',
        accepted: intAccepted(305000000000),
        display: '305 000 000 000',
      },
      {
        label: 'e) Số 204 452 có bao nhiêu trăm (và 52 đơn vị)?',
        accepted: intAccepted(2044),
        display: '2044 trăm (hoặc 204 nghìn và 452 đơn vị)',
      },
    ],
    hints: [
      'Lớp tỉ đứng ngay trước lớp triệu: 1 tỉ = 1 000 000 000 (9 chữ số 0).',
      'a) 4 305 014; b) 10 345 074.',
      'e) Bỏ 2 chữ số cuối để tìm số trăm: 204 452 có 2044 trăm và 52 đơn vị (tương tự 1257 có 12 trăm 57 đơn vị; 5 000 000 000 có 5 000 000 nghìn).',
    ],
    rubricGuide: 'a) 4 305 014; b) 10 345 074; c) 15 tỉ; d) 305 000 000 000; e) 2044.',
  }),

  tdhFill({
    id: 'toan_tdh_w03_p1_b2',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b16',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Điền số thích hợp về các số có chín chữ số:',
    points: 2,
    steps: [
      {
        label: 'a) Có bao nhiêu số có chín chữ số (từ 100 000 000 đến 999 999 999)?',
        accepted: intAccepted(900000000),
        display: '900 000 000',
      },
      {
        label: 'b) Có bao nhiêu số có chín chữ số khác nhau?',
        accepted: intAccepted(3265920),
        display: '3 265 920',
      },
      {
        label: 'c) Số nhỏ nhất có chín chữ số khác nhau là:',
        accepted: intAccepted(102345678),
        display: '102 345 678',
      },
      {
        label: 'd) Số lớn nhất có chín chữ số khác nhau là:',
        accepted: intAccepted(987654321),
        display: '987 654 321',
      },
    ],
    hints: [
      'a) 999 999 999 − 100 000 000 + 1 = 900 000 000 số.',
      'b) 9 × 9 × 8 × 7 × 6 × 5 × 4 × 3 × 2 = 3 265 920 số.',
      'c) 102 345 678 (số nhỏ nhất 9 chữ số là 100 000 000); d) 987 654 321 (số lớn nhất 9 chữ số là 999 999 999).',
    ],
    rubricGuide: 'a) 900 000 000; b) 3 265 920; c) 102 345 678; d) 987 654 321.',
  }),

  tdhMc({
    id: 'toan_tdh_w03_p1_b3',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b12',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Chữ số 7 trong số 470 235 000 có giá trị là bao nhiêu? (Đồng thời chữ số 5 trong lớp triệu của 256 560 431 thuộc hàng chục triệu)',
    options: ['7', '70', '70 000 000', '70 235 000'],
    correct: 'c',
    explanation:
      'Trong số 470 235 000, chữ số 7 đứng ở hàng chục triệu nên có giá trị là 70 000 000.',
    hints: [
      'Tách số 470 235 000 thành ba lớp: lớp triệu (470), lớp nghìn (235), lớp đơn vị (000).',
      'Chữ số 7 nằm ở vị trí thứ hai của lớp triệu → hàng chục triệu.',
      'Giá trị của 7 chục triệu là 70 000 000.',
    ],
    rubricGuide: 'Chọn C (70 000 000).',
  }),

  tdhMc({
    id: 'toan_tdh_w03_p1_b4',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b12',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Chữ số 5 trong lớp triệu của số 507 653 125 có giá trị lớn hơn chữ số 5 trong lớp nghìn của số đó là bao nhiêu?',
    options: ['450', '499 950 000', '507 600 000', '0 đơn vị'],
    correct: 'b',
    explanation:
      'Chữ số 5 lớp triệu ở hàng trăm triệu (500 000 000); chữ số 5 lớp nghìn ở hàng chục nghìn (50 000). Hiệu: 500 000 000 − 50 000 = 499 950 000.',
    hints: [
      'Xác định hàng của hai chữ số 5 ở lớp triệu và lớp nghìn.',
      '5 trăm triệu = 500 000 000; 5 chục nghìn = 50 000.',
      '500 000 000 − 50 000 = 499 950 000.',
    ],
    rubricGuide: 'Chọn B (499 950 000).',
  }),

  tdhMc({
    id: 'toan_tdh_w03_p1_b4b',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b12',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3 · Bài 4b) Trong số 84 072 604, giá trị chữ số 8 ở lớp triệu gấp mấy lần giá trị chữ số 4 ở lớp đơn vị?',
    options: ['2 lần', '20 000 lần', '2 000 000 lần', '20 000 000 lần'],
    correct: 'd',
    explanation:
      'Chữ số 8 lớp triệu ở hàng chục triệu có giá trị 80 000 000; chữ số 4 lớp đơn vị ở hàng đơn vị có giá trị 4. Thương: 80 000 000 : 4 = 20 000 000 lần.',
    hints: [
      'Xác định hàng của chữ số 8 (hàng chục triệu) và chữ số 4 ở lớp đơn vị (hàng đơn vị).',
      'Giá trị của 8 chục triệu là 80 000 000; giá trị của 4 đơn vị là 4.',
      '80 000 000 : 4 = 20 000 000 lần.',
    ],
    rubricGuide: 'Chọn D (20 000 000 lần).',
  }),

  tdhMc({
    id: 'toan_tdh_w03_p1_b5',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Quan sát hình vẽ dưới đây và cho biết trong hình có tất cả bao nhiêu hình tam giác:',
    image: 'tdh_w03_dem_tam_giac.svg',
    imageCaption: 'Hình tam giác lớn được chia bởi đường cao và các đoạn bên trong',
    options: ['6 hình tam giác', '9 hình tam giác', '11 hình tam giác', '13 hình tam giác'],
    correct: 'd',
    explanation:
      'Đếm theo kích thước: có 6 tam giác đơn; 4 tam giác ghép 2 mảnh; 2 tam giác ghép 3 mảnh (nửa trái và nửa phải đường cao); 1 tam giác lớn nhất ghép cả 6 mảnh. Tổng: 6 + 4 + 2 + 1 = 13 hình tam giác.',
    hints: [
      'Đếm lần lượt tam giác gồm 1 mảnh, 2 mảnh, 3 mảnh và toàn bộ hình lớn.',
      'Có 6 tam giác nhỏ (1 mảnh): 2 ở trên đỉnh, 4 ở phần đáy.',
      'Ghép 2 mảnh có 4 tam giác, ghép 3 mảnh có 2 tam giác, ghép 6 mảnh có 1 tam giác → tổng 13.',
    ],
    rubricGuide: 'Chọn D (13 hình tam giác).',
  }),

  tdhFill({
    id: 'toan_tdh_w03_p1_b8',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b14',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Sắp xếp các số có nhiều chữ số theo thứ tự yêu cầu (điền số đứng đầu và số đứng cuối):',
    points: 2,
    steps: [
      {
        label: 'a) Xếp từ bé đến lớn: 302 458 164; 458 302 164; 302 164 458; 458 164 302. Số BÉ NHẤT là:',
        accepted: intAccepted(302164458),
        display: '302 164 458 (thứ tự: 302 164 458; 302 458 164; 458 164 302; 458 302 164)',
      },
      {
        label: 'b) Trong dãy câu a), số LỚN NHẤT là:',
        accepted: intAccepted(458302164),
        display: '458 302 164',
      },
      {
        label: 'c) Xếp từ lớn đến bé: 702 346; 702 496; 710 346; 709 112. Số LỚN NHẤT là:',
        accepted: intAccepted(710346),
        display: '710 346 (thứ tự: 710 346; 709 112; 702 496; 702 346)',
      },
      {
        label: 'd) Trong dãy câu c), số BÉ NHẤT là:',
        accepted: intAccepted(702346),
        display: '702 346',
      },
    ],
    hints: [
      'Các số có cùng số chữ số thì so sánh từng cặp chữ số cùng hàng từ trái sang phải.',
      'a) 302 164 458 < 302 458 164 < 458 164 302 < 458 302 164.',
      'c) 710 346 > 709 112 > 702 496 > 702 346.',
    ],
    rubricGuide: 'a) 302 164 458; b) 458 302 164; c) 710 346; d) 702 346.',
  }),

  tdhMc({
    id: 'toan_tdh_w03_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Quan sát bảng 3 × 3 đa giác dưới đây, tìm quy luật số cạnh trên mỗi hàng rồi chọn hình thích hợp điền vào ô trống:',
    image: 'tdh_w03_ma_tran_da_giac.svg',
    imageCaption: 'Ma trận quy luật số cạnh đa giác và 6 hình lựa chọn (A)–(H)',
    options: [
      'Hình (B) — mũi tên đơn (7 cạnh)',
      'Hình (C) — mũi tên hai đầu (10 cạnh)',
      'Hình (E) — hình bát giác (8 cạnh)',
      'Hình (H) — hình chữ nhật gắn mũi tên (9 cạnh)',
    ],
    correct: 'b',
    explanation:
      'Trong mỗi hàng, số cạnh của hình ở giữa bằng tổng số cạnh của hai hình bên trái và bên phải: Hàng 1: 3 + 5 = 8; Hàng 2: 4 + 6 = 10 (ngôi sao 5 cánh có 10 cạnh); Hàng 3: 5 + 5 = 10 cạnh → Hình (C).',
    hints: [
      'Đếm số cạnh của từng hình trong hàng 1: tam giác (3), bát giác (8), ngũ giác (5).',
      'Kiểm tra hàng 2: hình vuông (4), ngôi sao 5 cánh (10 cạnh), lục giác (6). Nhận thấy 4 + 6 = 10.',
      'Hàng 3 có hai ngũ giác (5 và 5) → hình ở giữa phải có 5 + 5 = 10 cạnh, tức là Hình (C).',
    ],
    rubricGuide: 'Chọn B (Hình C — 10 cạnh).',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w03_p2_b1',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 3) Giải bài toán liên quan đến phân số 1/3 sau:',
    problemText:
      'Một cửa hàng tuần đầu bán được 428 m vải. Người bán hàng thấy rằng nếu bán thêm 34 m nữa thì sẽ bằng 1/3 số vải bán được trong tuần thứ hai. Hỏi cả hai tuần cửa hàng bán được tất cả bao nhiêu mét vải?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tính 1/3 số vải bán được trong tuần thứ hai',
        statementOptions: [
          'Nếu tuần đầu bán thêm 34 m thì số vải là (bằng 1/3 tuần thứ hai):',
          'Số mét vải bán trong tuần thứ hai là:',
          'Tổng số mét vải bán trong hai tuần là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['428 + 34', '34 + 428'],
        displayExpression: '428 + 34',
        acceptedResults: intAccepted(462),
        displayResult: '462',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 2: Tính số vải bán trong tuần thứ hai',
        statementOptions: [
          'Số mét vải bán được trong tuần thứ hai là:',
          'Hiệu số vải hai tuần là:',
          'Trung bình mỗi tuần bán được là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['462 × 3', '462 x 3', '462 * 3', '3 × 462'],
        displayExpression: '462 × 3',
        acceptedResults: intAccepted(1386),
        displayResult: '1386',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 3: Tính tổng số vải bán trong cả hai tuần',
        statementOptions: [
          'Cả hai tuần cửa hàng bán được tất cả số mét vải là:',
          'Tuần thứ hai bán nhiều hơn tuần đầu số mét vải là:',
          'Một nửa số vải hai tuần là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['428 + 1386', '1386 + 428'],
        displayExpression: '428 + 1386',
        acceptedResults: intAccepted(1814),
        displayResult: '1814',
        unit: 'm',
      },
    ],
    acceptedFinalAnswers: intAccepted(1814),
    displayFinalAnswer: '1814',
    finalAnswerUnit: 'm vải',
    hints: [
      '428 + 34 = 462 (m) chính bằng 1/3 số vải tuần thứ hai.',
      'Số vải tuần thứ hai là 462 × 3 = 1386 (m).',
      'Cả hai tuần: 428 + 1386 = 1814 (m).',
    ],
    rubricGuide: 'Đáp số: 1814 m vải.',
  }),

  tdhFill({
    id: 'toan_tdh_w03_p2_b2_3_6_8_9',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Giải các bài toán tìm số và giải toán có lời văn sau:',
    points: 2.5,
    steps: [
      {
        label:
          'a) Phân xưởng dệt 3470 m vải xanh. Nếu dệt thêm 322 m vải hoa thì vải hoa gấp 4 lần vải xanh. Tổng số mét vải hoa và vải xanh đã dệt là:',
        accepted: intAccepted(17028),
        display: '17 028 m',
      },
      {
        label:
          'b) Đội I trồng 24 400 cây, đội II trồng 6125 cây. Đội I trồng nhiều hơn 3 lần số cây đội II bao nhiêu cây?',
        accepted: intAccepted(6025),
        display: '6025 cây',
      },
      {
        label:
          'c) Một phần năm của một số có năm chữ số gấp 3 lần số 1043. Tìm số có năm chữ số đó:',
        accepted: intAccepted(15645),
        display: '15 645',
      },
      {
        label:
          'd) Giảm một số có năm chữ số đi 6 lần ta được số lớn gấp 2 lần số nhỏ nhất có bốn chữ số khác nhau. Tìm số có năm chữ số đó:',
        accepted: intAccepted(12276),
        display: '12 276',
      },
      {
        label:
          'e) (Bài 6 sơ đồ Khối 4 & Khối 5) Khối Bốn trồng 120 cây, ít hơn Khối Năm 35 cây. Cả hai khối trồng được tất cả bao nhiêu cây?',
        accepted: intAccepted(275),
        display: '275 cây',
      },
    ],
    hints: [
      'a) Vải hoa = 3470 × 4 − 322 = 13 558 m → tổng = 13 558 + 3470 = 17 028 m.',
      'b) 24 400 − 6125 × 3 = 24 400 − 18 375 = 6025 cây. c) 1043 × 3 × 5 = 15 645.',
      'd) Số nhỏ nhất có 4 chữ số khác nhau là 1023 → 1023 × 2 × 6 = 12 276. e) 120 + (120 + 35) = 275.',
    ],
    rubricGuide: 'a) 17 028; b) 6025; c) 15 645; d) 12 276; e) 275.',
  }),

  tdhFill({
    id: 'toan_tdh_w03_p2_b4_5',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b16',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Giải các bài toán đếm và lập số có chín chữ số:',
    points: 3,
    steps: [
      {
        label: 'a) Có bao nhiêu số có chín chữ số khác nhau có chữ số hàng chục triệu bằng 5?',
        accepted: intAccepted(322560),
        display: '322 560',
      },
      {
        label: 'b) Có bao nhiêu số có chín chữ số mà hàng trăm, hàng trăm nghìn và hàng trăm triệu đều bằng 3?',
        accepted: intAccepted(1000000),
        display: '1 000 000',
      },
      {
        label: 'c) Có bao nhiêu số có chín chữ số tròn trăm?',
        accepted: intAccepted(9000000),
        display: '9 000 000 (nhỏ nhất: 100 000 000; lớn nhất: 999 999 900)',
      },
      {
        label: 'd) Số lớn nhất có chín chữ số khác nhau có hàng chục triệu bằng 9 là:',
        accepted: intAccepted(897654321),
        display: '897 654 321',
      },
      {
        label: 'e) Số nhỏ nhất có chín chữ số khác nhau có hàng trăm triệu bằng 6 là:',
        accepted: intAccepted(601234578),
        display: '601 234 578',
      },
      {
        label: 'f) Có bao nhiêu số có chín chữ số khác nhau mà hàng trăm triệu gấp 3 lần hàng trăm?',
        accepted: intAccepted(120960),
        display: '120 960',
      },
    ],
    hints: [
      'a) Hàng chục triệu = 5 (1 cách); hàng trăm triệu có 8 cách (khác 0 và 5); 7 hàng còn lại: 8 × 7 × 6 × 5 × 4 × 3 × 2 = 40 320 → 8 × 40 320 = 322 560.',
      'b) 3 vị trí cố định bằng 3, 6 vị trí còn lại mỗi vị trí có 10 cách → 1 000 000 số. c) 9 × 10 × 10 × 10 × 10 × 10 × 10 = 9 000 000.',
      'f) Cặp (trăm triệu, trăm) ∈ {(3,1), (6,2), (9,3)} (3 cách); 7 hàng còn lại có 8 × 7 × 6 × 5 × 4 × 3 × 2 = 40 320 → 3 × 40 320 = 120 960.',
    ],
    rubricGuide: 'a) 322 560; b) 1 000 000; c) 9 000 000; d) 897 654 321; e) 601 234 578; f) 120 960.',
  }),

  tdhFill({
    id: 'toan_tdh_w03_p2_b7_10',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b51',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 3) Giải hai bài toán tổ hợp hình học sau:',
    points: 2,
    steps: [
      {
        label: 'a) Cho 5 điểm A, B, C, D, E (không có 3 điểm nào thẳng hàng). Khi nối từng cặp điểm ta được tất cả bao nhiêu đoạn thẳng?',
        accepted: intAccepted(10),
        display: '10 đoạn thẳng',
      },
      {
        label:
          'b) Có 16 cây cau xếp thành lưới vuông 4 × 4 (4 hàng ngang, 4 hàng dọc và 2 đường chéo chính). Như vậy ta xếp được tất cả bao nhiêu hàng mà mỗi hàng có đúng 4 cây?',
        accepted: intAccepted(10),
        display: '10 hàng',
      },
    ],
    hints: [
      'a) Từ mỗi điểm nối tới 4 điểm còn lại, mỗi đoạn tính hai lần nên có (5 × 4) : 2 = 10 đoạn.',
      'b) Lưới vuông 4 × 4 gồm 4 hàng ngang + 4 hàng dọc + 2 đường chéo = 10 hàng, mỗi hàng 4 cây.',
      'Kết quả: a) 10; b) 10.',
    ],
    rubricGuide: 'a) 10 đoạn thẳng; b) 10 hàng.',
  }),

  // ===========================================================================
  // TUẦN 4
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w04_p1_b1',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b14',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 4) Thay dấu ★ bởi chữ số thích hợp (nhập số hoàn chỉnh sau khi điền):',
    points: 1.5,
    steps: [
      {
        label: 'a) 107 ★★9 < 107 110 (điền số ở vế trái có hai chữ số giống nhau hoặc 107 109 / 107 009):',
        accepted: [...intAccepted(107109), ...intAccepted(107009)],
        display: '107 109',
      },
      {
        label: 'b) 396 ★98 < 3★6 189 (điền hai chữ số lần lượt vào hai dấu ★, cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 0, 9',
        accepted: ['0, 9', '0,9', '0; 9', '0 và 9'],
        display: '0, 9',
      },
      {
        label: 'c) 17★ 101 > ★79 ★91 (điền ba chữ số lần lượt vào ba dấu ★, cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 9, 1, 0',
        accepted: ['9, 1, 0', '9,1,0', '9; 1; 0', '9, 1 và 0'],
        display: '9, 1, 0',
      },
    ],
    hints: [
      'So sánh từ hàng cao nhất (trái sang phải) để tìm điều kiện buộc của từng chữ số.',
      'b) Hàng chục nghìn vế phải phải là 9 (vì ≥ 9); khi đó hàng trăm vế trái phải < 1 nên là 0.',
      'c) Vế phải có hàng trăm nghìn là 1; vế trái hàng nghìn phải là 9 (≥ 9); hàng trăm vế phải phải là 0 (< 1).',
    ],
    rubricGuide: 'a) 107 109 hoặc 107 009; b) 0, 9; c) 9, 1, 0.',
  }),

  tdhMatch({
    id: 'toan_tdh_w04_p1_b2',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 4) Nối mỗi số đo khối lượng ở Cột A với giá trị bằng nó ở Cột B:',
    leftTitle: 'Số đo khối lượng',
    rightTitle: 'Đổi sang kg',
    points: 2,
    pairs: [
      ['4 tấn 3 tạ 2 yến', '4320 kg'],
      ['3 tấn 2 tạ 8 kg', '3208 kg'],
      ['5 tấn 8 yến 12 kg', '5092 kg'],
      ['2 tạ 4 yến 6 kg', '246 kg'],
      ['7 tấn 12 yến 135 kg', '7255 kg'],
    ],
    hints: [
      '1 tấn = 1000 kg; 1 tạ = 100 kg; 1 yến = 10 kg.',
      '5 tấn 8 yến 12 kg = 5000 + 80 + 12 = 5092 kg.',
      '7 tấn 12 yến 135 kg = 7000 + 120 + 135 = 7255 kg.',
    ],
    rubricGuide: '1–4320 kg; 2–3208 kg; 3–5092 kg; 4–246 kg; 5–7255 kg.',
  }),

  tdhMatch({
    id: 'toan_tdh_w04_p1_b3',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 4) Nối mỗi khối lượng (kg) ở Cột A với cách viết tương ứng ở Cột B:',
    leftTitle: 'Khối lượng (kg)',
    rightTitle: 'Tấn, tạ, yến, kg',
    points: 2,
    pairs: [
      ['354 kg', '3 tạ 5 yến 4 kg'],
      ['4060 kg', '4 tấn 6 yến'],
      ['805 kg', '8 tạ 5 kg'],
      ['12 035 kg', '12 tấn 3 yến 5 kg'],
      ['740 kg', '7 tạ 4 yến'],
    ],
    hints: [
      'Tách từng chữ số theo hàng: hàng nghìn là tấn, hàng trăm là tạ, hàng chục là yến, hàng đơn vị là kg.',
      '4060 kg = 4000 kg + 60 kg = 4 tấn 6 yến.',
      '12 035 kg = 12 tấn 3 yến 5 kg.',
    ],
    rubricGuide: '354 kg–3 tạ 5 yến 4 kg; 4060 kg–4 tấn 6 yến; 805 kg–8 tạ 5 kg; 12 035 kg–12 tấn 3 yến 5 kg; 740 kg–7 tạ 4 yến.',
  }),

  tdhMatch({
    id: 'toan_tdh_w04_p1_b4',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 4) Tính và nối mỗi biểu thức khối lượng ở Cột A với kết quả đúng ở Cột B:',
    leftTitle: 'Biểu thức khối lượng',
    rightTitle: 'Kết quả (kg)',
    points: 2,
    pairs: [
      ['3 tạ + 12 yến + 45 kg', '465 kg'],
      ['8 tấn − (6 yến + 12 kg)', '7928 kg'],
      ['5 yến 8 kg × 6 − 2 tạ', '148 kg'],
      ['12 tấn 8 yến : 4 + 35 kg', '3055 kg'],
      ['(8 tấn + 2 tấn 6 yến) : 2', '5030 kg'],
    ],
    hints: [
      'Đổi tất cả số đo về đơn vị ki-lô-gam trước khi tính.',
      '8000 − (60 + 12) = 7928 kg; 58 × 6 − 200 = 348 − 200 = 148 kg.',
      '12 080 : 4 + 35 = 3020 + 35 = 3055 kg; (8000 + 2060) : 2 = 5030 kg.',
    ],
    rubricGuide: 'Nối đúng cả 5 phép tính sau khi quy đổi về kg.',
  }),

  tdhFill({
    id: 'toan_tdh_w04_p1_b5_6_7',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 4) Đổi đơn vị đo thời gian (giờ, phút, giây, thế kỉ):',
    points: 3.5,
    steps: [
      {
        label: 'a) 2 giờ 35 phút = … phút:',
        accepted: intAccepted(155),
        display: '155 phút',
      },
      {
        label: 'b) Đổi tiếp 2 giờ 35 phút (= 155 phút) = … giây:',
        accepted: intAccepted(9300),
        display: '9300 giây',
      },
      {
        label: 'c) 1 giờ 12 phút 20 giây = … giây:',
        accepted: intAccepted(4340),
        display: '4340 giây',
      },
      {
        label: 'd) 342 phút = 5 giờ … phút; và 3665 giây = 1 giờ 1 phút … giây. Nhập hai số phút và giây (cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 42, 5',
        accepted: ['42, 5', '42,5', '42; 5'],
        display: '42 phút và 5 giây',
      },
      {
        label: 'e) Nguyễn Du sinh năm 1766 và mất năm 1820. Ông mất vào thế kỉ thứ mấy (viết số tự nhiên hoặc số La Mã)?',
        accepted: ['19', 'XIX', 'xix'],
        display: 'XIX',
      },
      {
        label: 'f) Hồ Quý Ly lên ngôi năm 1400; khởi nghĩa Lam Sơn (1418–1427) thuộc thế kỉ thứ mấy?',
        accepted: ['15', 'XV', 'xv'],
        display: 'XV',
      },
      {
        label: 'g) Từ năm 901 đến năm 2012 có 11 thế kỉ và mấy năm?',
        accepted: intAccepted(12),
        display: '12 năm',
      },
    ],
    hints: [
      '1 giờ = 60 phút = 3600 giây. 155 × 60 = 9300 giây; 1 giờ 12 phút 20 giây = 3600 + 720 + 20 = 4340 giây.',
      'Năm tròn trăm (1400, 1700, 1800) thuộc thế kỉ kết thúc ở năm đó (XIV, XVII, XVIII); năm 1820 thuộc thế kỉ XIX.',
      'g) Từ 901 đến 2000 là đúng 11 thế kỉ; từ 2001 đến 2012 là 12 năm.',
    ],
    rubricGuide: 'a) 155; b) 9300; c) 4340; d) 42, 5; e) XIX; f) XV; g) 12.',
  }),

  tdhFill({
    id: 'toan_tdh_w04_p1_b8',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 4) Cho 4 mảnh bìa tam giác vuông cân Hình A (cạnh 3 cm, 3 cm) và 2 mảnh bìa tam giác vuông Hình B (cạnh 6 cm, 3 cm) như hình vẽ. Ghép cả 6 mảnh bìa đó thành một hình vuông. Tính chu vi của hình vuông ghép được (cm):',
    image: 'tdh_w04_ghep_6_tam_giac.svg',
    imageCaption: '4 mảnh tam giác Hình A (3 cm × 3 cm) và 2 mảnh Hình B (6 cm × 3 cm)',
    points: 1.5,
    steps: [
      {
        label: 'Tổng diện tích 6 mảnh bìa (cm²):',
        accepted: intAccepted(36),
        display: '36 cm²',
      },
      {
        label: 'Cạnh hình vuông ghép được (cm):',
        accepted: intAccepted(6),
        display: '6 cm',
      },
      {
        label: 'Chu vi hình vuông đó (cm):',
        accepted: intAccepted(24),
        display: '24 cm',
      },
    ],
    hints: [
      '2 mảnh Hình A ghép thành 1 hình vuông cạnh 3 cm (diện tích 9 cm²), nên 4 mảnh Hình A có diện tích 18 cm².',
      '2 mảnh Hình B ghép thành 1 hình chữ nhật 6 cm × 3 cm (diện tích 18 cm²). Tổng diện tích = 18 + 18 = 36 cm².',
      'Hình vuông có diện tích 36 cm² thì cạnh bằng 6 cm → chu vi = 6 × 4 = 24 cm.',
    ],
    rubricGuide: 'Diện tích 36 cm² → cạnh 6 cm → chu vi 24 cm.',
  }),

  tdhMc({
    id: 'toan_tdh_w04_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 4) Quan sát kim tự tháp chữ cái dưới đây và chọn hình thích hợp thay cho dấu ? trên đỉnh:',
    image: 'tdh_w04_kim_tu_thap_chu.svg',
    imageCaption: 'Kim tự tháp chữ cái và 5 hình chọn H1–H5',
    options: ['H1 (AB)', 'H2 (CD)', 'H4 (ABCD)', 'H5 (ACD)'],
    correct: 'c',
    explanation:
      'Quy luật: mỗi ô ở hàng trên chứa hợp tất cả các chữ cái có mặt trong hai ô liền kề ngay bên dưới nó. Đỉnh hợp từ ABC và ABD nên chứa A, B, C, D → H4 (ABCD).',
    hints: [
      'So sánh từng ô với hai ô ngay bên dưới nó: AC và AB hợp thành ABC; AB và B hợp thành AB; B và BD hợp thành BD.',
      'Tiếp tục: ABC và AB → ABC; AB và BD → ABD.',
      'Hợp của ABC và ABD là ABCD (H4).',
    ],
    rubricGuide: 'Chọn C (H4 — ABCD).',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w04_p2_b1_2_3',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 4) Giải bài toán về khối lượng (tấn – kg) sau:',
    problemText:
      'Một hợp tác xã đánh cá trong tháng Hai đánh bắt được 46 tấn cá. Nếu tháng Giêng hợp tác xã đánh bắt thêm 124 kg nữa thì bằng một nửa số cá của tháng Hai. Hỏi cả hai tháng hợp tác xã đó đánh bắt được bao nhiêu ki-lô-gam cá?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Đổi 46 tấn = 46 000 kg và tìm một nửa số cá tháng Hai',
        statementOptions: [
          'Một nửa số cá đánh bắt được trong tháng Hai là:',
          'Tổng số cá hai tháng là:',
          'Số cá tháng Giêng đánh bắt được là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['46000 : 2', '46 000 : 2', '46000 / 2'],
        displayExpression: '46 000 : 2',
        acceptedResults: intAccepted(23000),
        displayResult: '23 000',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 2: Tính số cá tháng Giêng đánh bắt được',
        statementOptions: [
          'Số cá tháng Giêng hợp tác xã đánh bắt được là:',
          'Số cá tháng Hai nhiều hơn tháng Giêng là:',
          'Số cá tháng Giêng nếu đánh thêm 124 kg là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['23000 - 124', '23000 − 124', '23 000 - 124', '23 000 − 124'],
        displayExpression: '23 000 − 124',
        acceptedResults: intAccepted(22876),
        displayResult: '22 876',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 3: Tính tổng số cá cả hai tháng',
        statementOptions: [
          'Cả hai tháng hợp tác xã đánh bắt được tất cả số cá là:',
          'Trung bình mỗi tháng đánh bắt được là:',
          'Hiệu số cá hai tháng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['46000 + 22876', '46 000 + 22 876', '22876 + 46000'],
        displayExpression: '46 000 + 22 876',
        acceptedResults: intAccepted(68876),
        displayResult: '68 876',
        unit: 'kg',
      },
    ],
    acceptedFinalAnswers: intAccepted(68876),
    displayFinalAnswer: '68 876',
    finalAnswerUnit: 'kg cá',
    hints: [
      'Đổi 46 tấn = 46 000 kg; một nửa là 23 000 kg.',
      'Tháng Giêng đánh bắt được 23 000 − 124 = 22 876 kg.',
      'Cả hai tháng: 46 000 + 22 876 = 68 876 kg.',
    ],
    rubricGuide: 'Tháng Giêng: 22 876 kg; cả hai tháng: 68 876 kg.',
  }),

  tdhFill({
    id: 'toan_tdh_w04_p2_b1_3_4_5_6_7',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 4) Giải các bài toán về đơn vị đo khối lượng, thời gian và rút về đơn vị:',
    points: 3,
    steps: [
      {
        label: 'a) Đội I chở 246 tấn; nếu đội II chở thêm 8 tấn thì gấp 3 lần đội I. Cả hai đội chở được bao nhiêu tấn?',
        accepted: intAccepted(976),
        display: '976 tấn (đội II chở 730 tấn)',
      },
      {
        label: 'b) Chú Tư thu hoạch thửa thứ nhất được 3 tấn 2 tạ lúa và ít hơn thửa thứ hai 245 kg. Cả hai thửa thu được bao nhiêu kg lúa?',
        accepted: intAccepted(6645),
        display: '6645 kg',
      },
      {
        label: 'c) Hai Bà Trưng khởi nghĩa năm 40 (thế kỉ I). Tính đến năm 2012 là bao nhiêu năm?',
        accepted: intAccepted(1972),
        display: '1972 năm',
      },
      {
        label: 'd) Một chụp đèn giá 14 000 đồng; giá 2 chụp đèn bằng giá 8 bóng điện. Giá 1 bóng điện là bao nhiêu đồng?',
        accepted: intAccepted(3500),
        display: '3500 đồng',
      },
      {
        label: 'e) Cần chở 243 tấn hàng trong 1 chuyến, mỗi xe chở được 8 tấn. Phải huy động ít nhất bao nhiêu xe?',
        accepted: intAccepted(31),
        display: '31 xe',
      },
      {
        label: 'f) Triều đại nhà Trần từ năm 1225 đến năm 1400 (thế kỉ XIII và XIV) kéo dài bao nhiêu năm?',
        accepted: intAccepted(175),
        display: '175 năm',
      },
    ],
    hints: [
      'a) Đội II = 246 × 3 − 8 = 730 tấn → cả hai đội = 246 + 730 = 976 tấn.',
      'b) 3 tấn 2 tạ = 3200 kg; thửa hai = 3200 + 245 = 3445 kg → tổng = 6645 kg.',
      'd) 2 × 14 000 : 8 = 3500 đồng; e) 243 : 8 = 30 dư 3 → cần ít nhất 31 xe; f) 1400 − 1225 = 175 năm.',
    ],
    rubricGuide: 'a) 976; b) 6645; c) 1972; d) 3500; e) 31; f) 175.',
  }),

  tdhFill({
    id: 'toan_tdh_w04_p2_b8_9',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b16',
    difficulty: 'nang_cao',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 4) Tìm số tự nhiên thoả mãn điều kiện cho trước:',
    points: 2,
    steps: [
      {
        label: 'a) Gấp 4 lần một số có năm chữ số ta được số nhỏ hơn số lớn nhất có năm chữ số khác nhau 265 đơn vị. Số đó là:',
        accepted: intAccepted(24625),
        display: '24 625',
      },
      {
        label: 'b) Gấp 5 lần một số có bốn chữ số ta được số lớn hơn số nhỏ nhất có năm chữ số khác nhau 26 đơn vị. Số đó là:',
        accepted: intAccepted(2052),
        display: '2052',
      },
    ],
    hints: [
      'a) Số lớn nhất có 5 chữ số khác nhau là 98 765 → 4 lần số đó = 98 765 − 265 = 98 500.',
      'b) Số nhỏ nhất có 5 chữ số khác nhau là 10 234 → 5 lần số đó = 10 234 + 26 = 10 260.',
      'a) 98 500 : 4 = 24 625; b) 10 260 : 5 = 2052.',
    ],
    rubricGuide: 'a) 24 625; b) 2052.',
  }),

  tdhMc({
    id: 'toan_tdh_w04_p2_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 4 – Trò chơi bốc diêm ngược) Trên bàn có 40 que diêm, hai người lần lượt lấy từ 1 đến 5 que, ai lấy que cuối cùng là THUA cuộc. Để CHẮC CHẮN thắng, chiến thuật đúng là:',
    options: [
      'Đi trước, lần đầu lấy 3 que; mỗi lần sau lấy số que bằng 6 − số que đối phương vừa lấy',
      'Đi trước, lần đầu lấy 4 que; mỗi lần sau lấy số que bằng 6 − số que đối phương vừa lấy',
      'Đi sau; mỗi lần lấy số que bằng 6 − số que đối phương vừa lấy',
      'Đi trước, lần đầu lấy 1 que; mỗi lần sau lấy số que bằng 5 − số que đối phương vừa lấy',
    ],
    correct: 'a',
    explanation:
      'Để ép đối phương lấy que thứ 40, ta cần lấy được que thứ 39. Vì 39 = 6 × 6 + 3 (dư 3), ta đi trước lấy 3 que, sau đó mỗi lượt lấy 6 − k que để luôn chiếm các mốc 3, 9, 15, 21, 27, 33, 39.',
    hints: [
      'Người lấy que cuối cùng (que thứ 40) sẽ thua, nên ai lấy được que thứ 39 sẽ thắng.',
      'Mỗi cặp lượt có tổng kiểm soát 1 + 5 = 6. Chia 39 cho 6 được 6 dư 3.',
      'Đi trước lấy 3 que, các lượt sau lấy 6 − số que đối phương vừa lấy.',
    ],
    rubricGuide: 'Chọn A.',
  }),

  // ===========================================================================
  // TUẦN 5
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w05_p1_b1',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 5) Điền dấu thích hợp (>, < hoặc =) vào chỗ trống:',
    points: 1.5,
    steps: [
      {
        label: 'a) Số ngày của 1/3 năm nhuận  □  số ngày 4 tháng đầu của năm nhuận đó',
        placeholder: '>, < hoặc =',
        accepted: ['>'],
        display: '>',
      },
      {
        label: 'b) Số năm của 1/4 thế kỉ  □  25 năm',
        placeholder: '>, < hoặc =',
        accepted: ['='],
        display: '=',
      },
      {
        label: 'c) 1/5 thế kỉ  □  1/4 thế kỉ',
        placeholder: '>, < hoặc =',
        accepted: ['<'],
        display: '<',
      },
    ],
    hints: [
      'Năm nhuận có 366 ngày → 1/3 năm nhuận = 366 : 3 = 122 ngày.',
      '4 tháng đầu năm nhuận (tháng 1, 2, 3, 4) có 31 + 29 + 31 + 30 = 121 ngày → 122 > 121.',
      '1 thế kỉ = 100 năm → 1/4 thế kỉ = 25 năm, 1/5 thế kỉ = 20 năm.',
    ],
    rubricGuide: 'a) >; b) =; c) <.',
  }),

  tdhFill({
    id: 'toan_tdh_w05_p1_b2_3_4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 5) Giải các bài toán về số trung bình cộng:',
    points: 1.5,
    steps: [
      {
        label: 'a) Trung bình cộng của hai số bằng 42. Bổ sung thêm số thứ ba bằng 48 thì TBC của ba số là:',
        accepted: intAccepted(44),
        display: '44',
      },
      {
        label: 'b) TBC của bốn số bằng 45; không kể số thứ tư thì TBC của ba số còn lại bằng 40. Số thứ tư lớn hơn TBC của bốn số là:',
        accepted: intAccepted(15),
        display: '15',
      },
      {
        label: 'c) Tuổi trung bình 11 cầu thủ là 23; không kể đội trưởng thì tuổi TB 10 cầu thủ còn lại là 22. Đội trưởng hơn tuổi TB cả đội mấy tuổi?',
        accepted: intAccepted(10),
        display: '10 tuổi',
      },
    ],
    hints: [
      'a) Tổng ba số = 42 × 2 + 48 = 132 → TBC = 132 : 3 = 44.',
      'b) Số thứ tư = 45 × 4 − 40 × 3 = 180 − 120 = 60 → hơn 60 − 45 = 15.',
      'c) Tuổi đội trưởng = 23 × 11 − 22 × 10 = 253 − 220 = 33 → hơn 33 − 23 = 10 tuổi.',
    ],
    rubricGuide: 'a) 44; b) 15; c) 10 tuổi.',
  }),

  tdhFill({
    id: 'toan_tdh_w05_p1_b5_6_7_8',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 5) Giải các bài toán về lịch, ngày tháng và đếm đoạn thẳng:',
    points: 2.5,
    steps: [
      {
        label: 'a) Học sinh nghỉ thứ Bảy, Chủ nhật. Ngày 1 tháng Hai năm nhuận là Chủ nhật. Tháng Hai đó học sinh đi học mấy ngày?',
        accepted: intAccepted(20),
        display: '20 ngày',
      },
      {
        label: 'b) Mỗi năm nhuận có bao nhiêu ngày? (Năm thường có 365 ngày)',
        accepted: intAccepted(366),
        display: '366 ngày',
      },
      {
        label: 'c) Ngày 1 tháng Giêng là thứ Bảy. Tháng Giêng đó có tất cả bao nhiêu ngày Chủ nhật?',
        accepted: intAccepted(5),
        display: '5 ngày Chủ nhật (2, 9, 16, 23, 30)',
      },
      {
        label: 'd) Công nhân nghỉ thứ Bảy, Chủ nhật, làm 8 giờ/ngày. Ngày 1 tháng 6 là thứ Hai. Tháng 6 đó công nhân làm tất cả bao nhiêu giờ?',
        accepted: intAccepted(176),
        display: '176 giờ',
      },
      {
        label: 'e) Cho 6 điểm không có 3 điểm nào thẳng hàng. Nối từng cặp điểm ta được bao nhiêu đoạn thẳng?',
        accepted: intAccepted(15),
        display: '15 đoạn thẳng',
      },
    ],
    hints: [
      'a) Tháng Hai năm nhuận có 29 ngày: các Chủ nhật là 1, 8, 15, 22, 29 (5 ngày); các thứ Bảy là 7, 14, 21, 28 (4 ngày) → đi học 29 − 9 = 20 ngày.',
      'd) Tháng 6 có 30 ngày, 1/6 là thứ Hai nên có 4 thứ Bảy và 4 Chủ nhật (8 ngày nghỉ) → 22 ngày làm × 8 = 176 giờ.',
      'e) (6 × 5) : 2 = 15 đoạn thẳng.',
    ],
    rubricGuide: 'a) 20; b) 366; c) 5; d) 176; e) 15.',
  }),

  tdhMc({
    id: 'toan_tdh_w05_p1_b9',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 5) Chọn đáp án đúng cho cả hai phép đổi: (1) 2 giờ 5 giây = … ; (2) 3 tấn 5 kg = … kg.',
    options: [
      '(1) 125 giây ; (2) 35 kg',
      '(1) 7205 giây ; (2) 3005 kg',
      '(1) 7205 giây ; (2) 305 kg',
      '(1) 206 giây ; (2) 30 005 kg',
    ],
    correct: 'b',
    explanation:
      '2 giờ 5 giây = 2 × 3600 + 5 = 7205 giây; 3 tấn 5 kg = 3000 + 5 = 3005 kg.',
    hints: [
      '1 giờ = 3600 giây nên 2 giờ = 7200 giây.',
      '1 tấn = 1000 kg nên 3 tấn = 3000 kg.',
      'Vậy 2 giờ 5 giây = 7205 giây và 3 tấn 5 kg = 3005 kg.',
    ],
    rubricGuide: 'Chọn B (7205 giây và 3005 kg).',
  }),

  tdhMc({
    id: 'toan_tdh_w05_p1_b10',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 5) Quan sát quy luật dãy hình dưới đây và chọn hình thích hợp thay cho dấu ?:',
    image: 'tdh_w05_day_hinh_canh.svg',
    imageCaption: 'Dãy hình tăng dần số cạnh và 5 hình H1–H5',
    options: [
      'H1 — hình chữ nhật (4 cạnh)',
      'H2 — hình bát giác (8 cạnh)',
      'H3 — hình lục giác (6 cạnh)',
      'H5 — hình tròn',
    ],
    correct: 'c',
    explanation:
      'Số cạnh của các hình trong dãy tăng dần thêm 1: 2, 3, 4, 5 → hình tiếp theo có 6 cạnh, đó là hình lục giác H3.',
    hints: [
      'Đếm số đoạn thẳng ở mỗi hình: 2 đoạn, 3 cạnh, 4 cạnh, 5 cạnh.',
      'Quy luật: hình sau nhiều hơn hình trước 1 cạnh.',
      '5 + 1 = 6 cạnh → H3.',
    ],
    rubricGuide: 'Chọn C (H3).',
  }),

  tdhFill({
    id: 'toan_tdh_w05_p2_b1_2_3_4_5_7',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 5) Giải các bài toán tự luận nâng cao về thế kỉ và số trung bình cộng:',
    points: 3,
    steps: [
      {
        label: 'a) Năm 2010 kỉ niệm 630 năm ngày sinh Nguyễn Trãi. Ông sinh năm nào (thuộc thế kỉ XIV)?',
        accepted: intAccepted(1380),
        display: '1380 (thế kỉ XIV)',
      },
      {
        label: 'b) TBC của ba số là 24; TBC số thứ nhất và thứ hai là 21; TBC số thứ hai và thứ ba là 26. Tìm ba số đó (cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 20, 22, 30',
        accepted: ['20, 22, 30', '20,22,30', '20; 22; 30'],
        display: '20; 22; 30',
      },
      {
        label: 'c) TBC của 6 số bằng 10; TBC 5 số cuối bằng 11; TBC 5 số đầu bằng 9. TBC của 4 số ở giữa là:',
        accepted: intAccepted(10),
        display: '10',
      },
      {
        label: 'd) TBC của hai số là 32; tăng số thứ nhất gấp 2 lần thì TBC là 46. Tìm hai số (số thứ nhất, số thứ hai):',
        placeholder: 'Ví dụ: 28, 36',
        accepted: ['28, 36', '28,36', '28; 36'],
        display: '28 và 36',
      },
      {
        label: 'e) TBC của hai số là 57; tăng số thứ hai gấp 3 lần thì TBC là 105. Tìm hai số (số thứ nhất, số thứ hai):',
        placeholder: 'Ví dụ: 66, 48',
        accepted: ['66, 48', '66,48', '66; 48'],
        display: '66 và 48',
      },
      {
        label: 'f) Tuổi bốn cô Đào, Hồng, Cúc, Mai là 26, 34, 28, 36. Cô Đào ít hơn tuổi TB bốn cô mấy tuổi (cũng bằng số tuổi cô Mai nhiều hơn TB)?',
        accepted: intAccepted(5),
        display: '5 tuổi (TB = 31 tuổi)',
      },
    ],
    hints: [
      'b) Tổng 3 số = 72; số thứ ba = 72 − 42 = 30; số thứ nhất = 72 − 52 = 20; số thứ hai = 22.',
      'c) Số đầu = 60 − 55 = 5; số cuối = 60 − 45 = 15 → 4 số giữa có tổng 60 − 20 = 40 → TBC = 10.',
      'd) Số thứ nhất = 46 × 2 − 32 × 2 = 28 → số thứ hai = 36. e) 2 lần số thứ hai = 210 − 114 = 96 → số thứ hai = 48, số thứ nhất = 66.',
    ],
    rubricGuide: 'a) 1380; b) 20, 22, 30; c) 10; d) 28, 36; e) 66, 48; f) 5.',
  }),

  tdhFill({
    id: 'toan_tdh_w05_p2_b6',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 5) Quan sát biểu đồ số lương thực thu hoạch của xã A trong 4 năm (mỗi ô chữ nhật biểu diễn 40 tấn thóc) và trả lời:',
    image: 'tdh_w05_bieu_do_thoc.svg',
    imageCaption: 'Biểu đồ lượng thóc thu hoạch của xã A (2008–2011)',
    points: 2,
    steps: [
      {
        label: 'a) Năm nào xã A thu hoạch nhiều thóc nhất?',
        accepted: intAccepted(2008),
        display: '2008 (6 ô = 240 tấn)',
      },
      {
        label: 'b) Năm nào xã A thu hoạch ít thóc nhất?',
        accepted: intAccepted(2010),
        display: '2010 (3 ô = 120 tấn)',
      },
      {
        label: 'c) Trung bình mỗi năm (trong cả 4 năm) xã A thu hoạch bao nhiêu tấn thóc?',
        accepted: intAccepted(180),
        display: '180 tấn',
      },
      {
        label: 'd) Trong 3 năm cuối (2009, 2010, 2011), trung bình mỗi năm thu hoạch bao nhiêu tấn thóc?',
        accepted: intAccepted(160),
        display: '160 tấn',
      },
    ],
    hints: [
      'Đếm số ô từng năm: 2008 có 6 ô (240 tấn), 2009 có 4 ô (160 tấn), 2010 có 3 ô (120 tấn), 2011 có 5 ô (200 tấn).',
      'Tổng 4 năm = 18 ô × 40 = 720 tấn → TBC = 720 : 4 = 180 tấn.',
      'Tổng 3 năm cuối = (4 + 3 + 5) × 40 = 480 tấn → TBC = 480 : 3 = 160 tấn.',
    ],
    rubricGuide: 'a) 2008; b) 2010; c) 180 tấn; d) 160 tấn.',
  }),

  tdhMc({
    id: 'toan_tdh_w05_p2_b8',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b51',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 5) Có 14 cây cau, muốn trồng thành 7 hàng sao cho mỗi hàng đều có đúng 4 cây thì cách sắp xếp nào sau đây thoả mãn?',
    options: [
      'Trồng 14 cây thành 1 hàng thẳng dài duy nhất',
      'Lấy lưới 3 × 3 (9 cây ở 4 cạnh, 4 góc và tâm), thêm 4 cây trên các tia kéo dài và 1 cây góc tạo thành 3 hàng ngang, 2 hàng dọc và 2 đường chéo mỗi hàng 4 cây',
      'Trồng 7 nhóm rời nhau, mỗi nhóm 2 cây',
      'Không thể trồng được vì 7 × 4 = 28 > 14',
    ],
    correct: 'b',
    explanation:
      'Mỗi cây cau có thể nằm tại giao điểm của 2 hoặc 3 hàng khác nhau. Với cách bố trí lưới gồm 3 hàng ngang (4 cây), 2 hàng dọc (4 cây) và 2 đường chéo (4 cây) giao nhau tại các nút chung, chỉ cần đúng 14 cây để tạo ra 7 hàng mỗi hàng 4 cây.',
    hints: [
      'Các hàng có thể cắt nhau tại vị trí của một cây chung để tiết kiệm số cây.',
      'Nếu không giao nhau mới cần 7 × 4 = 28 cây; khi giao nhau nhiều điểm, chỉ cần 14 cây.',
      'Sơ đồ chuẩn gồm 3 hàng ngang, 2 hàng dọc và 2 đường chéo giao nhau tạo đúng 14 vị trí.',
    ],
    rubricGuide: 'Chọn B.',
  }),

  // ===========================================================================
  // TUẦN 6
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w06_p1_b1',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6) Quan sát biểu đồ vật nuôi của bốn gia đình dưới đây và điền thông tin thích hợp:',
    image: 'tdh_w06_bieu_do_vat_nuoi.svg',
    imageCaption: 'Biểu đồ vật nuôi của 4 gia đình cô Hoa, cô Lan, cô Hạnh, cô Phúc',
    points: 2,
    steps: [
      {
        label: 'a) Gia đình cô Hạnh nuôi mấy con ngựa và mấy con chó (nhập hai số cách nhau bởi dấu phẩy)?',
        placeholder: 'Ví dụ: 1, 1',
        accepted: ['1, 1', '1,1', '1; 1'],
        display: '1 con ngựa và 1 con chó',
      },
      {
        label: 'b) Gia đình cô nào nuôi nhiều ngựa nhất?',
        placeholder: 'Nhập tên cô...',
        accepted: ['Phúc', 'cô Phúc', 'phúc', 'co phuc'],
        display: 'Phúc (2 con ngựa)',
      },
      {
        label: 'c) Cả bốn gia đình nuôi tất cả mấy con chó và mấy con ngựa (nhập số chó, số ngựa)?',
        placeholder: 'Ví dụ: 3, 4',
        accepted: ['3, 4', '3,4', '3; 4'],
        display: '3 con chó và 4 con ngựa',
      },
      {
        label: 'd) Gia đình cô nào nuôi được ít con vật nhất?',
        placeholder: 'Nhập tên cô...',
        accepted: ['Lan', 'cô Lan', 'lan', 'co lan'],
        display: 'Lan (chỉ có 1 con ngựa)',
      },
    ],
    hints: [
      'Đếm từng hàng: cô Hoa (2 chó), cô Lan (1 ngựa), cô Hạnh (1 chó, 1 ngựa), cô Phúc (2 ngựa).',
      'Tổng số chó = 2 + 1 = 3; tổng số ngựa = 1 + 1 + 2 = 4.',
      'Cô Hoa nuôi nhiều chó nhất (2), cô Phúc nhiều ngựa nhất (2), cô Lan ít vật nuôi nhất (1).',
    ],
    rubricGuide: 'a) 1, 1; b) Phúc; c) 3, 4; d) Lan.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p1_b2',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6) Quan sát biểu đồ cột số cây các lớp khối Bốn và khối Năm đã trồng được và điền vào chỗ trống:',
    image: 'tdh_w06_bieu_do_cot_cay.svg',
    imageCaption: 'Biểu đồ số cây trồng được của các lớp 4A, 4B, 5A, 5B',
    points: 2,
    steps: [
      {
        label: 'a) Lớp trồng được nhiều cây nhất là lớp nào?',
        placeholder: 'Ví dụ: 5B',
        accepted: ['5B', '5b', 'lớp 5B'],
        display: '5B (600 cây)',
      },
      {
        label: 'b) Lớp trồng được ít cây nhất là lớp nào?',
        placeholder: 'Ví dụ: 5A',
        accepted: ['5A', '5a', 'lớp 5A'],
        display: '5A (300 cây)',
      },
      {
        label: 'c) Số cây của khối Bốn trồng được ít hơn khối Năm bao nhiêu cây?',
        accepted: intAccepted(60),
        display: '60 cây',
      },
      {
        label: 'd) Cả hai khối trồng được tất cả bao nhiêu cây?',
        accepted: intAccepted(1740),
        display: '1740 cây',
      },
    ],
    hints: [
      'Khối Bốn: 4A (350) + 4B (490) = 840 cây.',
      'Khối Năm: 5A (300) + 5B (600) = 900 cây.',
      'Hiệu: 900 − 840 = 60 cây; tổng: 840 + 900 = 1740 cây.',
    ],
    rubricGuide: 'a) 5B; b) 5A; c) 60; d) 1740.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p1_b3',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6) Quan sát biểu đồ số tiền quyên góp ủng hộ vùng lũ lụt của năm khối lớp và điền số thích hợp:',
    image: 'tdh_w06_bieu_do_quyen_gop.svg',
    imageCaption: 'Biểu đồ số tiền quyên góp của các khối Một đến Năm',
    points: 2,
    steps: [
      {
        label: 'a) Số tiền góp được của khối Năm nhiều hơn khối Một là bao nhiêu đồng?',
        accepted: intAccepted(60000),
        display: '60 000 đồng',
      },
      {
        label: 'b) Trung bình mỗi khối góp được bao nhiêu đồng?',
        accepted: intAccepted(123000),
        display: '123 000 đồng',
      },
    ],
    hints: [
      'Đọc chiều cao từng cột: Một (90 000), Hai (120 000), Ba (105 000 — giữa 90 000 và 120 000), Bốn (150 000), Năm (150 000).',
      'a) 150 000 − 90 000 = 60 000 đồng.',
      'b) Tổng 5 khối = 615 000 đồng → TBC = 615 000 : 5 = 123 000 đồng.',
    ],
    rubricGuide: 'a) 60 000 đồng; b) 123 000 đồng.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p1_b4',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b50',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6) Quan sát biểu đồ số táo bán được trong 7 ngày của một cửa hàng (mỗi giỏ biểu diễn 14 kg táo) và trả lời:',
    image: 'tdh_w06_bieu_do_tao.svg',
    imageCaption: 'Biểu đồ số giỏ táo bán được từ thứ Hai đến Chủ nhật',
    points: 2,
    steps: [
      {
        label: 'a) Số táo bán được trong bốn ngày đầu tuần (thứ Hai đến thứ Năm) là bao nhiêu kg?',
        accepted: intAccepted(196),
        display: '196 kg',
      },
      {
        label: 'b) Số táo bán được trong ngày thứ Bảy (cũng là ngày bán nhiều nhất) là bao nhiêu kg?',
        accepted: intAccepted(84),
        display: '84 kg (ngày thứ Bảy)',
      },
      {
        label: 'c) Trung bình mỗi ngày trong tuần cửa hàng bán được bao nhiêu kg táo?',
        accepted: intAccepted(50),
        display: '50 kg',
      },
    ],
    hints: [
      'Đếm số giỏ mỗi ngày: Hai (3), Ba (4), Tư (2), Năm (5), Sáu (1), Bảy (6), CN (4).',
      'a) 4 ngày đầu: (3 + 4 + 2 + 5) × 14 = 14 × 14 = 196 kg. b) Thứ Bảy: 6 × 14 = 84 kg.',
      'c) Tổng 7 ngày = 25 giỏ × 14 = 350 kg → TBC = 350 : 7 = 50 kg.',
    ],
    rubricGuide: 'a) 196 kg; b) 84 kg (thứ Bảy); c) 50 kg.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p1_b5_6',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b22',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 6) Lập số theo điều kiện rồi tính tổng và hiệu:',
    points: 2,
    steps: [
      {
        label:
          'a) Tổng của số lớn nhất có 6 chữ số khác nhau có hàng nghìn là 8 và số nhỏ nhất có 6 chữ số khác nhau có hàng chục nghìn là 1:',
        accepted: intAccepted(1188999),
        display: '1 188 999',
      },
      {
        label:
          'b) Hiệu của số nhỏ nhất có 6 chữ số khác nhau có hàng trăm nghìn là 8 và số nhỏ nhất có 6 chữ số khác nhau có hàng chục là 1:',
        accepted: intAccepted(597819),
        display: '597 819',
      },
    ],
    hints: [
      'a) Hai số đó là 978 654 và 210 345 → tổng = 978 654 + 210 345 = 1 188 999.',
      'b) Hai số đó là 801 234 và 203 415 → hiệu = 801 234 − 203 415 = 597 819.',
      'Kiểm tra kĩ từng hàng để tránh trùng chữ số.',
    ],
    rubricGuide: 'a) 1 188 999; b) 597 819.',
  }),

  tdhMatch({
    id: 'toan_tdh_w06_p1_b7',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 6) Tính giá trị và nối mỗi biểu thức ở Cột A với kết quả ở Cột B:',
    points: 2,
    pairs: [
      ['57 + 64 + 43 + 36 + 49', '249'],
      ['475 + 742 + 325 + 175 + 258', '1975'],
      ['5402 − 6 × (786 − 462 : 7)', '1082'],
      ['8464 : 4 + 1024 × 5', '7236'],
      ['4 × 248 × 25 − 6024 : 3 : 4', '24 298'],
    ],
    hints: [
      'Nhóm các cặp tròn trăm/tròn nghìn: (57 + 43) + (64 + 36) + 49 = 249.',
      '(475 + 325) + (742 + 258) + 175 = 800 + 1000 + 175 = 1975.',
      '5402 − 6 × 720 = 1082; 2116 + 5120 = 7236; 100 × 248 − 502 = 24 298.',
    ],
    rubricGuide: '1–249; 2–1975; 3–1082; 4–7236; 5–24 298.',
  }),

  tdhTf({
    id: 'toan_tdh_w06_p1_b8',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6) Cho số tự nhiên 638 523. Chọn Đ (Đúng) hoặc S (Sai) cho mỗi nhận xét sau:',
    points: 2.5,
    items: [
      {
        text: 'a) Giá trị chữ số 6 trong lớp nghìn lớn hơn giá trị chữ số 2 trong lớp đơn vị 4 đơn vị.',
        isTrue: false,
        explanation: 'Sai: 600 000 − 20 = 599 980, không phải 4.',
      },
      {
        text: 'b) Giá trị chữ số 6 trong lớp nghìn lớn hơn giá trị chữ số 2 trong lớp đơn vị 599 980 đơn vị.',
        isTrue: true,
        explanation: 'Đúng: 600 000 − 20 = 599 980.',
      },
      {
        text: 'c) Giá trị chữ số 6 trong lớp nghìn lớn hơn giá trị chữ số 2 trong lớp đơn vị 580 đơn vị.',
        isTrue: false,
        explanation: 'Sai: 600 000 − 20 = 599 980.',
      },
      {
        text: 'd) Giá trị chữ số 6 trong lớp nghìn lớn gấp giá trị chữ số 2 trong lớp đơn vị 3 lần.',
        isTrue: false,
        explanation: 'Sai: 600 000 : 20 = 30 000 lần.',
      },
      {
        text: 'e) Giá trị chữ số 6 trong lớp nghìn lớn gấp giá trị chữ số 2 trong lớp đơn vị 300 000 lần.',
        isTrue: false,
        explanation: 'Sai: 600 000 : 20 = 30 000 lần (không phải 300 000 lần).',
      },
    ],
    hints: [
      'Trong số 638 523, chữ số 6 ở hàng trăm nghìn có giá trị 600 000.',
      'Chữ số 2 ở hàng chục có giá trị 20.',
      'Hiệu là 599 980; thương là 600 000 : 20 = 30 000 lần.',
    ],
    rubricGuide: 'a) S; b) Đ; c) S; d) S; e) S.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6 & Tuần 7) Theo quy luật của bảng số mẫu 3 × 3 bên trái, hãy điền ba số thích hợp vào cột cuối của bảng số bên phải:',
    image: 'tdh_w06_bang_so_3x3.svg',
    imageCaption: 'Bảng số quy luật 3 × 3 (tổng hai ô đầu bằng ô thứ ba)',
    points: 1.5,
    steps: [
      { label: 'Hàng 1: 0 và 12 → ô thứ ba:', accepted: intAccepted(12), display: '12' },
      { label: 'Hàng 2: 1 và 15 → ô thứ ba:', accepted: intAccepted(16), display: '16' },
      { label: 'Hàng 3: 3 và 20 → ô thứ ba:', accepted: intAccepted(23), display: '23' },
    ],
    hints: [
      'Xét từng hàng ở bảng mẫu: 1 + 3 = 4; 10 + 15 = 25; 5 + 7 = 12.',
      'Quy luật: ô thứ ba bằng tổng hai ô đầu trong cùng hàng.',
      'Áp dụng: 0 + 12 = 12; 1 + 15 = 16; 3 + 20 = 23.',
    ],
    rubricGuide: 'Các số cần điền từ trên xuống: 12; 16; 23.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p2_b1_2',
    topicId: 'toan_hk2_cd9',
    lessonId: 'toan_hk2_b49',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 6) Khai thác dãy số liệu thống kê trước khi lập biểu đồ:\n• Cửa hàng vải năm 2011 — Quý I: 8650 m hoa, 5420 m trắng; Quý II: 7430 m hoa, 6420 m trắng; Quý III: 9240 m hoa, 10 340 m trắng; Quý IV: 12 050 m hoa, 9480 m trắng.\n• Ba đội trồng rừng quý I — Đội I: 12 400 cây; Đội II: 14 700 cây; Đội III: 9300 cây.',
    points: 2,
    steps: [
      {
        label: 'a) Cả năm 2011 cửa hàng bán được tất cả bao nhiêu mét vải hoa?',
        accepted: intAccepted(37370),
        display: '37 370 m',
      },
      {
        label: 'b) Cả năm 2011 cửa hàng bán được tất cả bao nhiêu mét vải trắng?',
        accepted: intAccepted(31660),
        display: '31 660 m',
      },
      {
        label: 'c) Trong ba đội trồng rừng, đội trồng nhiều nhất hơn đội trồng ít nhất bao nhiêu cây?',
        accepted: intAccepted(5400),
        display: '5400 cây',
      },
      {
        label: 'd) Trung bình mỗi đội trồng rừng quý I trồng được bao nhiêu cây?',
        accepted: intAccepted(12133),
        display: '12 133 cây (tổng 36 400 cây — chia 3 được 12 133 dư 1; hoặc tổng 3 đội = 36 400)',
      },
    ],
    hints: [
      'a) 8650 + 7430 + 9240 + 12 050 = 37 370 m.',
      'b) 5420 + 6420 + 10 340 + 9480 = 31 660 m.',
      'c) 14 700 − 9300 = 5400 cây; d) (12 400 + 14 700 + 9300) : 3 = 36 400 : 3 (làm tròn nguyên 12 133).',
    ],
    rubricGuide: 'a) 37 370; b) 31 660; c) 5400; d) 12 133.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p2_b3_4_5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 6) Giải các bài toán về thế kỉ và số trung bình cộng:',
    points: 2,
    steps: [
      {
        label: 'a) Năm 2010 kỉ niệm 1000 năm Thăng Long – Hà Nội. Vua Lý Công Uẩn dời đô về Thăng Long năm nào (thuộc thế kỉ XI)?',
        accepted: intAccepted(1010),
        display: '1010 (thế kỉ XI)',
      },
      {
        label: 'b) TBC ba số là 140; TBC số thứ nhất và thứ ba là 145; TBC số thứ hai và thứ ba là 135. Tìm ba số đó (cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 150, 130, 140',
        accepted: ['150, 130, 140', '150,130,140', '150; 130; 140'],
        display: '150; 130; 140',
      },
      {
        label: 'c) TBC bốn số bằng 25; TBC ba số đầu bằng 22; TBC ba số cuối bằng 20. Tìm TBC của số thứ hai và số thứ ba:',
        accepted: intAccepted(13),
        display: '13',
      },
    ],
    hints: [
      'a) 2010 − 1000 = 1010 (thế kỉ XI).',
      'b) Tổng 3 số = 420; số thứ hai = 420 − 290 = 130; số thứ nhất = 420 − 270 = 150; số thứ ba = 140.',
      'c) Tổng 4 số = 100; số thứ tư = 100 − 66 = 34; số thứ nhất = 100 − 60 = 40 → TBC 2 số giữa = (100 − 34 − 40) : 2 = 13.',
    ],
    rubricGuide: 'a) 1010; b) 150, 130, 140; c) 13.',
  }),

  tdhFill({
    id: 'toan_tdh_w06_p2_b6_7_8_9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 6) Giải các bài toán tư duy, dãy số và cấu tạo phép trừ:',
    points: 2.5,
    steps: [
      {
        label:
          'a) So sánh A = 1 + (1 + 2) + (1 + 2 + 3) + … + (1 + 2 + … + 2012) và B = 1 × 2012 + 2 × 2011 + … + 2012 × 1 (điền >, < hoặc =):',
        placeholder: '>, < hoặc =',
        accepted: ['='],
        display: '= (A = B)',
      },
      {
        label: 'b) Mẹ được nghỉ thứ Bảy, Chủ nhật. Ngày 1 tháng Ba là thứ Tư. Trong tháng Ba đó mẹ đi làm mấy ngày?',
        accepted: intAccepted(23),
        display: '23 ngày',
      },
      {
        label: 'c) Trong một phép trừ, hiệu kém số bị trừ 142 602 đơn vị và gấp 3 lần số trừ. Tìm số bị trừ:',
        accepted: intAccepted(570408),
        display: '570 408 (số trừ 142 602; hiệu 427 806)',
      },
      {
        label: 'd) Theo quy luật: 12 (14) 16 ; 21 (24) 27 ; 34 (40) 46. Tìm số thay dấu ? trong 105 (?) 141:',
        accepted: intAccepted(123),
        display: '123',
      },
    ],
    hints: [
      'a) Trong tổng A, số 1 xuất hiện 2012 lần, số 2 xuất hiện 2011 lần, ..., số 2012 xuất hiện 1 lần nên A = B.',
      'b) Tháng Ba có 31 ngày, 1/3 là thứ Tư → có 4 thứ Bảy (4, 11, 18, 25) và 4 Chủ nhật (5, 12, 19, 26) → 31 − 8 = 23 ngày.',
      'c) Hiệu kém số bị trừ chính là số trừ = 142 602 → hiệu = 142 602 × 3 = 427 806 → số bị trừ = 570 408. d) (105 + 141) : 2 = 123.',
    ],
    rubricGuide: 'a) =; b) 23; c) 570 408; d) 123.',
  }),

  // ===========================================================================
  // TUẦN 7
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w07_p1_b1_2_3_4',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b23',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7) Tìm kết quả ĐÚNG trong các bài toán học sinh mắc sơ suất khi tính cộng, trừ:',
    points: 2,
    steps: [
      {
        label: 'a) Cộng một số với 504 nhưng bỏ quên chữ số 0 của 504 nên được tổng 600. Tổng đúng là:',
        accepted: intAccepted(1050),
        display: '1050',
      },
      {
        label: 'b) Cộng 12 407 với một số nhưng bỏ quên chữ số 0 của 12 407 và chép nhầm + thành − nên được 893. Tổng đúng là:',
        accepted: intAccepted(12761),
        display: '12 761',
      },
      {
        label: 'c) Trừ 32 469 cho một số nhưng đổi chỗ hàng trăm và hàng chục của số trừ nên được 16 047. Hiệu đúng là:',
        accepted: intAccepted(16227),
        display: '16 227',
      },
      {
        label: 'd) Trừ một số cho 12 413 nhưng đổi chỗ hàng nghìn và chục nghìn của số bị trừ và chép nhầm − thành + nên được 59 182. Hiệu đúng là:',
        accepted: intAccepted(52356),
        display: '52 356',
      },
    ],
    hints: [
      'a) Số hạng thứ nhất = 600 − 54 = 546 → tổng đúng = 546 + 504 = 1050.',
      'b) 1247 − x = 893 → x = 354 → tổng đúng = 12 407 + 354 = 12 761.',
      'c) Số trừ nhầm = 32 469 − 16 047 = 16 422 → số trừ đúng = 16 242 → hiệu đúng = 16 227. d) Số bị trừ nhầm = 59 182 − 12 413 = 46 769 → đúng là 64 769 → 64 769 − 12 413 = 52 356.',
    ],
    rubricGuide: 'a) 1050; b) 12 761; c) 16 227; d) 52 356.',
  }),

  tdhFill({
    id: 'toan_tdh_w07_p1_b5_6',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7) Giải bài toán thời gian tháng Tám và tính giá trị biểu thức hai chữ:',
    points: 2.5,
    steps: [
      {
        label: 'a) Trụ sở xã đóng cửa thứ Bảy, Chủ nhật, làm 8 giờ/ngày. Ngày 1 tháng Tám là thứ Bảy. Tháng Tám đó làm tất cả bao nhiêu giờ?',
        accepted: intAccepted(168),
        display: '168 giờ',
      },
      {
        label: 'b) Giá trị của 607 402 − a × b với a = 1365 và b = 8:',
        accepted: intAccepted(596482),
        display: '596 482',
      },
      {
        label: 'c) Giá trị của 68 784 : (a : b) với a = 54 và b = 9:',
        accepted: intAccepted(11464),
        display: '11 464',
      },
      {
        label: 'd) Giá trị của 7 × (b − c) với b = 20 128 và c = 18 543:',
        accepted: intAccepted(11095),
        display: '11 095',
      },
      {
        label: 'e) Giá trị của a − 24 784 : b với a = 52 028 và b = 8:',
        accepted: intAccepted(48930),
        display: '48 930',
      },
    ],
    hints: [
      'a) Tháng Tám có 31 ngày; thứ Bảy (1, 8, 15, 22, 29), Chủ nhật (2, 9, 16, 23, 30) → nghỉ 10 ngày, làm 21 ngày × 8 = 168 giờ.',
      'b) 607 402 − 10 920 = 596 482; c) 68 784 : 6 = 11 464.',
      'd) 7 × 1585 = 11 095; e) 52 028 − 3098 = 48 930.',
    ],
    rubricGuide: 'a) 168; b) 596 482; c) 11 464; d) 11 095; e) 48 930.',
  }),

  tdhMc({
    id: 'toan_tdh_w07_p1_b7',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7) Tính đúng cả hai biểu thức: (1) a − (b − c × 5) với a = 384, b = 67, c = 3; và (2) a × (b + 24 048 : c) với a = 5, b = 5080, c = 8:',
    options: [
      '(1) 1570 và (2) 6181',
      '(1) 332 và (2) 40 430',
      '(1) 370 và (2) 18 205',
      '(1) 332 và (2) 28 406',
    ],
    correct: 'b',
    explanation:
      '(1) 384 − (67 − 3 × 5) = 384 − (67 − 15) = 384 − 52 = 332. (2) 5 × (5080 + 24 048 : 8) = 5 × (5080 + 3006) = 5 × 8086 = 40 430.',
    hints: [
      'Tính nhân/chia trong ngoặc trước.',
      '(1) 67 − 15 = 52 → 384 − 52 = 332.',
      '(2) 24 048 : 8 = 3006 → 5080 + 3006 = 8086 → 8086 × 5 = 40 430.',
    ],
    rubricGuide: 'Chọn B (332 và 40 430).',
  }),

  tdhMc({
    id: 'toan_tdh_w07_p1_b8_9',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7) Xét hai câu hỏi về giá trị chữ số: (1) Chữ số 8 lớp nghìn của số 807 185 hơn chữ số 8 lớp đơn vị bao nhiêu? (2) Chữ số 9 lớp triệu của số 904 634 552 gấp mấy lần chữ số 3 lớp nghìn?',
    options: [
      '(1) 720 và (2) 3 lần',
      '(1) 799 920 và (2) 30 000 lần',
      '(1) 799 920 và (2) 30 lần',
      '(1) 807 100 và (2) 899 970 000 lần',
    ],
    correct: 'b',
    explanation:
      '(1) 800 000 − 80 = 799 920. (2) 900 000 000 : 30 000 = 30 000 (lần).',
    hints: [
      'Trong 807 185: 8 lớp nghìn = 800 000, 8 lớp đơn vị = 80.',
      'Trong 904 634 552: 9 lớp triệu = 900 000 000, 3 lớp nghìn = 30 000.',
      '800 000 − 80 = 799 920 và 900 000 000 : 30 000 = 30 000 lần.',
    ],
    rubricGuide: 'Chọn B (799 920 và 30 000 lần).',
  }),

  tdhFill({
    id: 'toan_tdh_w07_p1_b8_9b',
    topicId: 'toan_sgk_cd3',
    lessonId: 'toan_sgk_b11',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7 · Bài 8b, 9b) Xác định giá trị và hàng của chữ số trong các số tự nhiên sau:',
    points: 1,
    steps: [
      {
        label: 'a) Giá trị của chữ số 3 trong số 346 056 là:',
        accepted: intAccepted(300000),
        display: '300 000',
      },
      {
        label: 'b) Chữ số 7 ở lớp nghìn của số 751 579 thuộc hàng nào?',
        placeholder: 'Ví dụ: trăm nghìn',
        accepted: ['trăm nghìn', 'hàng trăm nghìn', 'tram nghin', 'hang tram nghin'],
        display: 'trăm nghìn',
      },
    ],
    hints: [
      'Tách mỗi số thành lớp nghìn và lớp đơn vị (mỗi lớp gồm 3 chữ số).',
      'Trong 346 056, chữ số 3 ở hàng trăm nghìn → giá trị 300 000.',
      'Trong 751 579, chữ số 7 ở lớp nghìn đứng đầu tiên → hàng trăm nghìn.',
    ],
    rubricGuide: 'a) 300 000; b) hàng trăm nghìn.',
  }),

  tdhFill({
    id: 'toan_tdh_w07_p2_b1_2',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b22',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7) Khôi phục các phép tính có ẩn dấu ★ hoặc ẩn chữ cái (nhập kết quả phép tính hoặc số cần tìm):',
    points: 2.5,
    steps: [
      {
        label: 'a) ★5 6★7 + 6★ 54★ = 95★92. Tìm tổng đúng của phép cộng này:',
        accepted: intAccepted(95192),
        display: '95 192',
      },
      {
        label: 'b) ★★ 30★ − 9 ★68 = 32 5★8. Tìm số bị trừ của phép trừ này:',
        accepted: intAccepted(42306),
        display: '42 306',
      },
      {
        label: 'c) 2754 − abab = ab (số có 4 chữ số abab và 2 chữ số ab). Tìm số ab:',
        accepted: intAccepted(27),
        display: '27',
      },
      {
        label: 'd) 680 358 − abc = abcabc. Tìm số abc:',
        accepted: intAccepted(679),
        display: '679',
      },
      {
        label: 'e) abc6 + abc = dnn3i. Tìm số abc:',
        accepted: intAccepted(912),
        display: '912',
      },
    ],
    hints: [
      'c) abab + ab = 102 × ab = 2754 → ab = 2754 : 102 = 27.',
      'd) abcabc + abc = 1002 × abc = 680 358 → abc = 680 358 : 1002 = 679.',
      'e) Vì tổng có 5 chữ số nên d = 1, a = 9, n = 0 → 10 × abc + 6 + abc = 11 × abc + 6 = 10 03i → 9126 + 912 = 10 038.',
    ],
    rubricGuide: 'a) 95 192; b) 42 306; c) 27; d) 679; e) 912.',
  }),

  tdhFill({
    id: 'toan_tdh_w07_p2_b3_4_5_6',
    topicId: 'toan_sgk_cd5',
    lessonId: 'toan_sgk_b23',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 7) Quan sát sơ đồ đặt tính lệch cột sang trái một hàng (khiến số hạng / số trừ tăng gấp 10 lần) và tìm kết quả đúng cho từng bài toán:',
    image: 'tdh_w07_dat_tinh_lech.svg',
    imageCaption: 'Bốn trường hợp đặt tính lệch cột (Bài 3, 4, 5, 6 Tuần 7)',
    points: 2,
    steps: [
      {
        label: 'a) (Bài 3) Cộng 6354 với abc nhưng đặt lệch nên tổng tăng thêm 4824. Tổng đúng là:',
        accepted: intAccepted(6890),
        display: '6890 (abc = 536)',
      },
      {
        label: 'b) (Bài 4) Trừ 7205 cho abc nhưng đặt lệch và chép nhầm thành cộng nên kết quả tăng 5896. Hiệu đúng là:',
        accepted: intAccepted(6669),
        display: '6669 (abc = 536)',
      },
      {
        label: 'c) (Bài 5) Trừ abcde cho ikp nhưng đặt lệch nên được 39 125 (kết quả đúng là 41 987). Tìm số bị trừ abcde:',
        accepted: intAccepted(42305),
        display: '42 305 (số trừ ikp = 318)',
      },
      {
        label: 'd) (Bài 6) Cộng abcde với ikp, kết quả đúng là 39 125; đặt lệch cột sang trái một hàng nên được 42 626. Tìm số hạng ikp:',
        accepted: intAccepted(389),
        display: '389 (số hạng thứ nhất = 38 736)',
      },
    ],
    hints: [
      'Đặt lệch cột sang trái 1 hàng làm số đó tăng lên gấp 10 lần.',
      'a) 9 × abc = 4824 → abc = 536 → 6354 + 536 = 6890. b) 11 × abc = 5896 → abc = 536 → 7205 − 536 = 6669.',
      'c) 9 × ikp = 41 987 − 39 125 = 2862 → ikp = 318 → abcde = 42 305. d) 9 × ikp = 42 626 − 39 125 = 3501 → ikp = 389.',
    ],
    rubricGuide: 'a) 6890; b) 6669; c) 42 305; d) 389 (đã hiệu đính số liệu cộng lệch chuẩn xác).',
  }),

  tdhFill({
    id: 'toan_tdh_w07_p2_b7_8_9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 7) Giải ba bài toán tư duy logic sau:',
    points: 2,
    steps: [
      {
        label: 'a) Cắt một mảnh bìa hình chữ nhật thành 4 mảnh bìa hình chữ nhật có diện tích bằng nhau. Có tất cả bao nhiêu kiểu chia cơ bản khác nhau?',
        accepted: intAccepted(11),
        display: '11 cách',
      },
      {
        label: 'b) Số tự nhiên n có 4 chữ số; viết ngược các chữ số của n được m; biết n + m = 2332. Tìm giá trị NHỎ HƠN trong hai số n thoả mãn:',
        accepted: intAccepted(1121),
        display: '1121 (hoặc 1211)',
      },
      {
        label: 'c) Chảo rán vừa tối đa 4 miếng bánh mì, mỗi mặt rán 1 phút. Cần ít nhất bao nhiêu phút để rán chín cả hai mặt của 6 miếng bánh mì?',
        accepted: intAccepted(3),
        display: '3 phút',
      },
    ],
    hints: [
      'a) Gồm chia song song 4 phần, chia chữ thập 2×2, chia T-ngang/dọc… tổng cộng 11 cách chia.',
      'b) n = abcd, m = dcba → a + d = 2 (vì a, d ≥ 1 nên a = d = 1); b + c = 3 (không nhớ) nên (b, c) ∈ {(1,2), (2,1)} → 1121 hoặc 1211.',
      'c) Tổng cần 12 lượt mặt; mỗi phút rán tối đa 4 mặt → ít nhất 12 : 4 = 3 phút: Lần 1 (1A,2A,3A,4A); Lần 2 (1B,2B,5A,6A); Lần 3 (3B,4B,5B,6B).',
    ],
    rubricGuide: 'a) 11 cách; b) 1121 (hoặc 1211); c) 3 phút.',
  }),

  // ===========================================================================
  // TUẦN 8
  // ===========================================================================
  tdhMatch({
    id: 'toan_tdh_w08_p1_b1',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 8) Tính giá trị và nối mỗi biểu thức ở Cột A với kết quả tương ứng ở Cột B:',
    points: 2,
    pairs: [
      ['43 + 73 + 61 + 57 + 49', '283'],
      ['325 + 742 + 259 + 175 + 641', '2142'],
      ['3366 − 4 × (322 − 42 : 7)', '2102'],
      ['325 × 4 + 3648 : 4', '2212'],
      ['1247 + 246 + 352 + 53 + 354', '2252'],
    ],
    hints: [
      'Dùng tính chất giao hoán, kết hợp để nhóm các cặp tròn chục, tròn trăm.',
      '(43 + 57) + (61 + 49) + 73 = 283; (325 + 175) + (259 + 641) + 742 = 2142.',
      '3366 − 4 × 316 = 2102; 1300 + 912 = 2212; (1247 + 53) + (246 + 354) + 352 = 2252.',
    ],
    rubricGuide: '1–283; 2–2142; 3–2102; 4–2212; 5–2252.',
  }),

  tdhFill({
    id: 'toan_tdh_w08_p1_b2_3',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8) Quan sát hai hình vẽ dưới đây và đếm số góc nhọn, góc vuông, góc tù, góc bẹt:',
    image: 'tdh_w08_dem_goc_1.svg',
    imageCaption: 'Hình bài 2 (trái) và hình bài 3 (phải) đếm các loại góc',
    points: 2,
    steps: [
      {
        label: 'a) Hình bên trái (Bài 2) có bao nhiêu góc nhọn và bao nhiêu góc vuông (nhập hai số cách nhau bởi dấu phẩy)?',
        placeholder: 'Ví dụ: 12, 6',
        accepted: ['12, 6', '12,6', '12; 6'],
        display: '12 góc nhọn và 6 góc vuông (ngoài ra có 7 góc tù, 8 góc bẹt)',
      },
      {
        label: 'b) Hình bên trái (Bài 2) có bao nhiêu góc tù?',
        accepted: intAccepted(7),
        display: '7 góc tù',
      },
      {
        label: 'c) Hình bên phải (Bài 3) có bao nhiêu góc nhọn và bao nhiêu góc vuông (nhập hai số cách nhau bởi dấu phẩy)?',
        placeholder: 'Ví dụ: 7, 4',
        accepted: ['7, 4', '7,4', '7; 4'],
        display: '7 góc nhọn và 4 góc vuông',
      },
      {
        label: 'd) Hình bên phải (Bài 3) có bao nhiêu góc tù và bao nhiêu góc bẹt (nhập hai số cách nhau bởi dấu phẩy)?',
        placeholder: 'Ví dụ: 2, 4',
        accepted: ['2, 4', '2,4', '2; 4'],
        display: '2 góc tù và 4 góc bẹt',
      },
    ],
    hints: [
      'Đếm từng đỉnh một cách có hệ thống: góc đơn trước rồi góc ghép hai cạnh sau.',
      'Hình bài 2 có 12 góc nhọn, 6 góc vuông, 7 góc tù, 8 góc bẹt.',
      'Hình bài 3 (hình chữ nhật có 2 đường kẻ từ góc dưới trái) có 7 góc nhọn, 4 góc vuông, 2 góc tù, 4 góc bẹt.',
    ],
    rubricGuide: 'Bài 2: 12 nhọn, 6 vuông, 7 tù, 8 bẹt. Bài 3: 7 nhọn, 4 vuông, 2 tù, 4 bẹt.',
  }),

  tdhTf({
    id: 'toan_tdh_w08_p1_b4',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b2',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8) Chọn Đ (Đúng) hoặc S (Sai) cho mỗi kết quả tính giá trị biểu thức sau:',
    points: 3,
    items: [
      {
        text: 'a) Giá trị của 12 472 : (2 × 4) là 24 944.',
        isTrue: false,
        explanation: 'Sai: lỗi chia 2 rồi nhân 4.',
      },
      {
        text: 'b) Giá trị của 12 472 : (2 × 4) là 1559.',
        isTrue: true,
        explanation: 'Đúng: 12 472 : 8 = 1559.',
      },
      {
        text: 'c) Giá trị của 34 014 : (3 × 2) là 5669.',
        isTrue: true,
        explanation: 'Đúng: 34 014 : 6 = 5669.',
      },
      {
        text: 'd) Giá trị của 34 014 : (3 × 2) là 22 676.',
        isTrue: false,
        explanation: 'Sai: lỗi chia 3 rồi nhân 2.',
      },
      {
        text: 'e) Giá trị của 46 512 − 3 × 4 là 186 036.',
        isTrue: false,
        explanation: 'Sai: lỗi trừ trước rồi mới nhân.',
      },
      {
        text: 'f) Giá trị của 46 512 − 3 × 4 là 46 500.',
        isTrue: true,
        explanation: 'Đúng: 46 512 − 12 = 46 500.',
      },
    ],
    hints: [
      'Tính trong ngoặc trước, nhân chia trước cộng trừ sau.',
      '12 472 : 8 = 1559; 34 014 : 6 = 5669.',
      '46 512 − 12 = 46 500.',
    ],
    rubricGuide: 'a) S; b) Đ; c) Đ; d) S; e) S; f) Đ.',
  }),

  tdhMc({
    id: 'toan_tdh_w08_p1_b5',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b4',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8) Chọn đáp án đúng cho giá trị hai biểu thức: (1) a × (b − c : 3) với a = 1024, b = 9, c = 15; (2) a − (b + 7544 : c) với a = 84 032, b = 32 608, c = 8:',
    options: [
      '(1) 3067 và (2) 7371',
      '(1) 4096 và (2) 50 481',
      '(1) 4096 và (2) 79 013',
      '(1) 3067 và (2) 50 481',
    ],
    correct: 'b',
    explanation:
      '(1) 1024 × (9 − 15 : 3) = 1024 × (9 − 5) = 1024 × 4 = 4096. (2) 84 032 − (32 608 + 943) = 84 032 − 33 551 = 50 481.',
    hints: [
      '(1) 15 : 3 = 5 → 9 − 5 = 4 → 1024 × 4 = 4096.',
      '(2) 7544 : 8 = 943 → 32 608 + 943 = 33 551.',
      '84 032 − 33 551 = 50 481.',
    ],
    rubricGuide: 'Chọn B (4096 và 50 481).',
  }),

  tdhFill({
    id: 'toan_tdh_w08_p1_b6_7_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 8) Giải các bài toán về trung bình cộng và tổng – hiệu:',
    points: 2,
    steps: [
      {
        label: 'a) TBC hai số bằng 2012; tăng số thứ nhất gấp 3 lần thì TBC bằng 4020. Tìm hai số (số thứ nhất, số thứ hai):',
        placeholder: 'Ví dụ: 2008, 2016',
        accepted: ['2008, 2016', '2008,2016', '2008; 2016'],
        display: '2008 và 2016',
      },
      {
        label: 'b) TBC hai số bằng 540, số thứ nhất hơn số thứ hai 140. Tìm hai số (số thứ nhất, số thứ hai):',
        placeholder: 'Ví dụ: 610, 470',
        accepted: ['610, 470', '610,470', '610; 470'],
        display: '610 và 470',
      },
      {
        label: 'c) TBC ba số bằng 60; số thứ nhất hơn số thứ hai 14 và kém số thứ ba 8. Tìm ba số (thứ nhất, thứ hai, thứ ba):',
        placeholder: 'Ví dụ: 62, 48, 70',
        accepted: ['62, 48, 70', '62,48,70', '62; 48; 70'],
        display: '62; 48; 70',
      },
    ],
    hints: [
      'a) 2 lần số thứ nhất = 4020 × 2 − 2012 × 2 = 4016 → số thứ nhất = 2008, số thứ hai = 4024 − 2008 = 2016.',
      'b) Tổng = 1080, hiệu = 140 → số lớn = (1080 + 140) : 2 = 610, số bé = 470.',
      'c) Tổng 3 số = 180; 3 lần số thứ nhất = 180 + 14 − 8 = 186 → số thứ nhất = 62, thứ hai = 48, thứ ba = 70.',
    ],
    rubricGuide: 'a) 2008, 2016; b) 610, 470; c) 62, 48, 70.',
  }),

  tdhFill({
    id: 'toan_tdh_w08_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8) Áp dụng quy luật các số trong tam giác A để điền hai số thay cho dấu ? trong tam giác B:',
    image: 'tdh_w08_tam_giac_so.svg',
    imageCaption: 'Quy luật tam giác số A và B (Tuần 8)',
    points: 1.5,
    steps: [
      { label: 'Số ở góc trong bên trái (thay dấu ? bên trong hình B):', accepted: intAccepted(5), display: '5' },
      { label: 'Số ở góc ngoài bên phải (thay dấu ? bên ngoài hình B):', accepted: intAccepted(70), display: '70' },
    ],
    hints: [
      'Xét hình A: tích 3 số góc trong 3 × 5 × 4 = 60 (số ở giữa); tổng 3 số góc ngoài 5 + 40 + 15 = 60.',
      'Hình B có số ở giữa là 100: 1 × ? × 20 = 100 → ? = 5.',
      'Tổng 3 số góc ngoài = 100: 4 + 26 + ? = 100 → ? = 70.',
    ],
    rubricGuide: 'Số góc trong: 5; số góc ngoài: 70.',
  }),

  tdhFill({
    id: 'toan_tdh_w08_p2_b1_2_3_4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8) Tính nhanh bằng tính chất phép cộng và giải bài toán TBC các số tự nhiên liên tiếp:',
    points: 2.5,
    steps: [
      {
        label: 'a) Tính nhanh: 571 + 785 + 817 + 429 + 215 + 183 =',
        accepted: intAccepted(3000),
        display: '3000',
      },
      {
        label: 'b) Tính nhanh: 327 413 + 450 621 + 672 587 + 549 379 =',
        accepted: intAccepted(2000000),
        display: '2 000 000',
      },
      {
        label: 'c) TBC của ba số tự nhiên liên tiếp bằng 103. Ba số đó là (cách nhau bởi dấu phẩy):',
        placeholder: 'Ví dụ: 102, 103, 104',
        accepted: ['102, 103, 104', '102,103,104', '102; 103; 104'],
        display: '102; 103; 104',
      },
      {
        label: 'd) TBC của 7 số tự nhiên liên tiếp bằng 2011. TBC của 5 số cuối trong dãy đó là:',
        accepted: intAccepted(2012),
        display: '2012',
      },
      {
        label: 'e) TBC của 5 số tự nhiên liên tiếp bằng 2012. TBC của 3 số ở giữa trong dãy đó là:',
        accepted: intAccepted(2012),
        display: '2012',
      },
    ],
    hints: [
      'a) (571 + 429) + (785 + 215) + (817 + 183) = 3000. b) (327 413 + 672 587) + (450 621 + 549 379) = 2 000 000.',
      'TBC của số lẻ các số tự nhiên liên tiếp chính là số đứng chính giữa.',
      'd) 7 số là 2008..2014 → 5 số cuối là 2010..2014 có số chính giữa là 2012. e) 3 số giữa vẫn có tâm đối xứng là 2012.',
    ],
    rubricGuide: 'a) 3000; b) 2 000 000; c) 102, 103, 104; d) 2012; e) 2012.',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w08_p2_b5_6',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt: '(Bồi dưỡng Toán 4 – Tuần 8) Giải bài toán tổng – hiệu về tuổi cha và con:',
    problemText:
      'Năm năm trước, cha hơn con 32 tuổi. Năm nay tổng số tuổi của hai cha con bằng 48 tuổi. Tìm tuổi của cha hiện nay.',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Tìm tuổi con hiện nay (hiệu số tuổi không đổi là 32 tuổi)',
        statementOptions: [
          'Tuổi của con hiện nay là:',
          'Tuổi của cha 5 năm trước là:',
          'Hiệu số tuổi hai cha con hiện nay là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['(48 - 32) : 2', '(48 − 32) : 2', '(48 - 32) / 2'],
        displayExpression: '(48 − 32) : 2',
        acceptedResults: intAccepted(8),
        displayResult: '8',
        unit: 'tuổi',
      },
      {
        stepTitle: 'Bước 2: Tìm tuổi cha hiện nay',
        statementOptions: [
          'Tuổi của cha hiện nay là:',
          'Tổng số tuổi hai cha con 5 năm sau là:',
          'Tuổi con 5 năm trước là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['8 + 32', '32 + 8', '48 - 8', '48 − 8', '(48 + 32) : 2'],
        displayExpression: '8 + 32',
        acceptedResults: intAccepted(40),
        displayResult: '40',
        unit: 'tuổi',
      },
    ],
    acceptedFinalAnswers: intAccepted(40),
    displayFinalAnswer: '40',
    finalAnswerUnit: 'tuổi',
    hints: [
      'Hiệu số tuổi của hai người không thay đổi theo thời gian, nên năm nay cha vẫn hơn con 32 tuổi.',
      'Tuổi con = (48 − 32) : 2 = 8 tuổi.',
      'Tuổi cha = 8 + 32 = 40 tuổi.',
    ],
    rubricGuide: 'Con 8 tuổi, cha 40 tuổi.',
  }),

  tdhFill({
    id: 'toan_tdh_w08_p2_b6',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8 · Tự luận Bài 6) Tìm hai số có hiệu đúng bằng 540, biết rằng khi thực hiện phép trừ một học sinh đã chép nhầm dấu trừ (−) thành dấu cộng (+) nên nhận được kết quả bằng 2012:',
    points: 1.5,
    steps: [
      { label: 'a) Số lớn là:', accepted: intAccepted(1276), display: '1276' },
      { label: 'b) Số bé là:', accepted: intAccepted(736), display: '736' },
    ],
    hints: [
      'Vì chép nhầm dấu trừ thành dấu cộng nên 2012 chính là tổng của hai số.',
      'Số lớn = (2012 + 540) : 2 = 1276.',
      'Số bé = 1276 − 540 = 736.',
    ],
    rubricGuide: 'a) 1276; b) 736.',
  }),

  tdhFill({
    id: 'toan_tdh_w08_p2_b7_8',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8) Quan sát hai hình vẽ dưới đây và thực hiện yêu cầu đếm góc và phân loại tam giác:',
    image: 'tdh_w08_dem_goc_tam_giac.svg',
    imageCaption: 'Hình bài 7 (chùm tia đếm góc) và hình bài 8 (tam giác vuông ABC có đường cao AH)',
    points: 2.5,
    steps: [
      {
        label: 'a) Hình bên trái (Bài 7) có bao nhiêu góc nhọn?',
        accepted: intAccepted(7),
        display: '7 góc nhọn',
      },
      {
        label: 'b) Hình bên trái (Bài 7) có bao nhiêu góc tù?',
        accepted: intAccepted(4),
        display: '4 góc tù',
      },
      {
        label: 'c) Hình bên phải (Bài 8): tên tam giác có 3 góc nhọn là:',
        placeholder: 'Ví dụ: AMC',
        accepted: ['AMC', 'ACM', 'CAM', 'CMA', 'MAC', 'MCA', 'amc'],
        display: 'AMC',
      },
      {
        label: 'd) Hình bên phải (Bài 8): tên tam giác có 1 góc tù là:',
        placeholder: 'Ví dụ: ABM',
        accepted: ['ABM', 'AMB', 'BAM', 'BMA', 'MAB', 'MBA', 'abm'],
        display: 'ABM',
      },
      {
        label: 'e) Hình bên phải (Bài 8) có tất cả bao nhiêu tam giác vuông?',
        accepted: intAccepted(4),
        display: '4 tam giác vuông',
      },
    ],
    hints: [
      'Hình bài 7 có chùm 6 tia chung gốc: đếm các góc đơn và góc ghép sao cho bé hơn 90° (7 góc nhọn) hoặc lớn hơn 90° và bé hơn 180° (4 góc tù).',
      'Trong hình bài 8: góc AMB tù → tam giác ABM có 1 góc tù; tam giác AMC có 3 góc nhọn.',
      '4 tam giác vuông gồm: ABC (vuông ở A), AHB, AHM, AHC (vuông ở H).',
    ],
    rubricGuide: 'a) 7; b) 4; c) AMC; d) ABM; e) 4.',
  }),

  tdhMc({
    id: 'toan_tdh_w08_p2_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 8 – Trò chơi bốc diêm) Trên bàn có 30 que diêm, hai người lần lượt lấy từ 1 đến 4 que, ai lấy que cuối cùng là thắng. Chiến thuật chắc thắng là:',
    options: [
      'Chọn đi sau; mỗi lần lấy số que bằng 5 − số que đối phương vừa lấy',
      'Chọn đi trước lấy 1 que; mỗi lần sau lấy 5 − số que đối phương vừa lấy',
      'Chọn đi trước lấy 4 que; mỗi lần sau lấy 4 − số que đối phương vừa lấy',
      'Chọn đi sau; mỗi lần lấy đúng bằng số que đối phương vừa lấy',
    ],
    correct: 'a',
    explanation:
      'Tổng kiểm soát mỗi cặp lượt là 1 + 4 = 5. Vì 30 chia hết cho 5 (30 = 5 × 6), người đi sau luôn lấy 5 − k que sẽ chắc chắn lấy que thứ 30.',
    hints: [
      'Tổng tối thiểu + tối đa mỗi lần bốc là 1 + 4 = 5.',
      '30 chia hết cho 5 nên người đi trước luôn bị đẩy khỏi bội của 5.',
      'Người đi sau chỉ cần lấy 5 − k để giữ tổng mỗi cặp lượt bằng 5.',
    ],
    rubricGuide: 'Chọn A.',
  }),

  // ===========================================================================
  // TUẦN 9
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w09_p1_b1_2_p2_b4',
    topicId: 'toan_sgk_cd2',
    lessonId: 'toan_sgk_b8',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Quan sát ba hình vẽ về hai đường thẳng song song và vuông góc dưới đây rồi điền số lượng chính xác:',
    image: 'tdh_w09_song_song_vuong_goc.svg',
    imageCaption: 'Hình bài 1 (trái), bài 2 (giữa) và Tự luận bài 4 (phải)',
    points: 2,
    steps: [
      {
        label: 'a) Trong hình Bài 1 (ABCD với MN, HK), cạnh AB song song với mấy cạnh?',
        accepted: intAccepted(3),
        display: '3 cạnh',
      },
      {
        label: 'b) Trong hình Bài 1, cạnh AD vuông góc với mấy cạnh?',
        accepted: intAccepted(4),
        display: '4 cạnh',
      },
      {
        label: 'c) Hình Bài 2 (hình chữ nhật chia đôi nằm ngang) có tất cả mấy cặp đoạn thẳng song song?',
        accepted: intAccepted(4),
        display: '4 cặp',
      },
      {
        label: 'd) Hình Tự luận Bài 4 (MN, ABCD, EH) có tất cả mấy cặp đoạn thẳng song song?',
        accepted: intAccepted(7),
        display: '7 cặp',
      },
    ],
    hints: [
      'Hình 2 có 3 đoạn nằm ngang tạo 3 cặp song song và 2 đoạn thẳng đứng tạo 1 cặp → 4 cặp (chọn C trong đề gốc).',
      'Hình 4 có 4 đoạn nằm ngang (MN, AB, DC, EH) đôi một song song tạo (4 × 3) : 2 = 6 cặp, thêm cặp AD // BC thành 7 cặp.',
      'Kiểm tra lại từng cặp ngang và đứng.',
    ],
    rubricGuide: 'a) 3; b) 4; c) 4 cặp (đáp án C); d) 7 cặp.',
  }),

  tdhTf({
    id: 'toan_tdh_w09_p1_b4',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Cho 8 mảnh gỗ hình vuông kích thước như nhau. Ghép 4 mảnh thành một hình vuông (2 × 2) và 4 mảnh còn lại thành một hình chữ nhật (1 × 4). Chọn Đ (Đúng) hoặc S (Sai):',
    points: 3,
    items: [
      {
        text: 'a) Chu vi của hình vuông tạo thành bằng chu vi của hình chữ nhật tạo thành.',
        isTrue: false,
        explanation: 'Sai: chu vi hình vuông gồm 8 cạnh mảnh nhỏ, chu vi hình chữ nhật gồm 10 cạnh mảnh nhỏ.',
      },
      {
        text: 'b) Chu vi của hình vuông tạo thành nhỏ hơn chu vi của hình chữ nhật tạo thành.',
        isTrue: true,
        explanation: 'Đúng: 8 cạnh nhỏ < 10 cạnh nhỏ.',
      },
      {
        text: 'c) Chu vi của hình vuông tạo thành lớn hơn chu vi của hình chữ nhật tạo thành.',
        isTrue: false,
        explanation: 'Sai: chu vi hình vuông nhỏ hơn.',
      },
      {
        text: 'd) Diện tích của hình vuông tạo thành bằng diện tích của hình chữ nhật tạo thành.',
        isTrue: true,
        explanation: 'Đúng: cả hai hình đều ghép từ đúng 4 mảnh gỗ giống hệt nhau.',
      },
      {
        text: 'e) Diện tích của hình vuông tạo thành lớn hơn diện tích của hình chữ nhật tạo thành.',
        isTrue: false,
        explanation: 'Sai: diện tích hai hình bằng nhau.',
      },
      {
        text: 'f) Diện tích của hình vuông tạo thành nhỏ hơn diện tích của hình chữ nhật tạo thành.',
        isTrue: false,
        explanation: 'Sai: diện tích hai hình bằng nhau.',
      },
    ],
    hints: [
      'Giả sử mỗi mảnh gỗ là hình vuông cạnh 1 cm.',
      'Hình vuông 2 × 2 có chu vi 8 cm, diện tích 4 cm². Hình chữ nhật 1 × 4 có chu vi 10 cm, diện tích 4 cm².',
      'So sánh 8 < 10 và 4 = 4 để chọn Đ/S.',
    ],
    rubricGuide: 'a) S; b) Đ; c) S; d) Đ; e) S; f) S.',
  }),

  tdhFill({
    id: 'toan_tdh_w09_p1_b3_5_6_7_8',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Giải tổng hợp các bài toán đổi đơn vị đo, diện tích và số tự nhiên:',
    points: 3,
    steps: [
      {
        label: 'a) Cộng 10 000 với một số tự nhiên được kết quả bằng hiệu của 10 000 và số đó. Số tự nhiên đó là:',
        accepted: intAccepted(0),
        display: '0',
      },
      {
        label: 'b) Gấp đoạn dây thép dài 1 m 6 dm thành hình chữ nhật có chiều dài hơn chiều rộng 2 dm. Diện tích hình chữ nhật là bao nhiêu cm²?',
        accepted: intAccepted(1500),
        display: '1500 cm²',
      },
      {
        label: 'c) Đổi: 16 tấn 2 yến = … kg:',
        accepted: intAccepted(16020),
        display: '16 020 kg',
      },
      {
        label: 'd) Đổi: 25 tạ 8 yến = … kg:',
        accepted: intAccepted(2580),
        display: '2580 kg',
      },
      {
        label: 'e) Đổi: 5 giờ 25 giây = … giây:',
        accepted: intAccepted(18025),
        display: '18 025 giây',
      },
      {
        label: 'f) Tổng của số liền trước số lớn nhất có 6 chữ số khác nhau và số liền sau số nhỏ nhất có 6 chữ số khác nhau:',
        accepted: intAccepted(1089999),
        display: '1 089 999',
      },
      {
        label: 'g) Hiệu của số liền trước số lớn nhất có 6 chữ số khác nhau có hàng nghìn bằng 9 và số liền trước số nhỏ nhất có 6 chữ số khác nhau:',
        accepted: intAccepted(777309),
        display: '777 309',
      },
    ],
    hints: [
      'b) 1 m 6 dm = 160 cm → nửa chu vi = 80 cm, hiệu = 20 cm → dài 50 cm, rộng 30 cm → diện tích = 1500 cm².',
      'c–d) 16 tấn 2 yến = 16 020 kg; 25 tạ 8 yến = 2580 kg; e) 5 × 3600 + 25 = 18 025 giây.',
      'f) 987 653 + 102 346 = 1 089 999; g) 879 653 − 102 344 = 777 309.',
    ],
    rubricGuide: 'a) 0; b) 1500; c) 16 020; d) 2580; e) 18 025; f) 1 089 999; g) 777 309.',
  }),

  tdhFill({
    id: 'toan_tdh_w09_p1_b9',
    topicId: 'toan_sgk_cd7',
    lessonId: 'toan_sgk_b37',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Áp dụng quy luật của tam giác số A để điền hai số thay cho dấu ? trong tam giác số B:',
    image: 'tdh_w09_tam_giac_so.svg',
    imageCaption: 'Tam giác số A và B (Tuần 9)',
    points: 1.5,
    steps: [
      { label: 'Số góc trong bên trái (kề đỉnh có số 8 ở ngoài):', accepted: intAccepted(10), display: '10' },
      { label: 'Số góc ngoài bên phải (kề đỉnh có số 16 ở trong):', accepted: intAccepted(5), display: '5' },
    ],
    hints: [
      'Xét hình A: 5 × 12 = 60; 3 × 20 = 60; 15 × 4 = 60.',
      'Quy luật: tích của hai số kề cùng một đỉnh bằng số ở chính giữa.',
      'Hình B: 8 × ? = 80 → 10; 16 × ? = 80 → 5.',
    ],
    rubricGuide: 'Hai số cần điền là 10 và 5.',
  }),

  tdhFill({
    id: 'toan_tdh_w09_p2_b1_2_3_5',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Giải các bài toán tự luận về chu vi và diện tích hình vuông, hình chữ nhật:',
    points: 2,
    steps: [
      {
        label: 'a) Mảnh bìa hình chữ nhật có chu vi 60 cm, chiều rộng kém chiều dài 4 cm. Diện tích mảnh bìa là bao nhiêu cm²?',
        accepted: intAccepted(221),
        display: '221 cm²',
      },
      {
        label: 'b) Tấm biển hình chữ nhật có diện tích 300 cm², chiều dài gấp 3 lần chiều rộng. Cần bao nhiêu đề-xi-mét nhôm để viền xung quanh?',
        accepted: intAccepted(8),
        display: '8 dm (chu vi 80 cm)',
      },
      {
        label: 'c) Hình vuông có số đo chu vi bằng số đo diện tích thì cạnh hình vuông bằng bao nhiêu đơn vị độ dài?',
        accepted: intAccepted(4),
        display: '4',
      },
      {
        label: 'd) Hai đoạn dây đều dài 32 cm gấp thành 1 hình vuông và 1 hình chữ nhật (dài hơn rộng 4 cm). Diện tích hình vuông lớn hơn hình chữ nhật bao nhiêu cm²?',
        accepted: intAccepted(4),
        display: '4 cm² (64 − 60)',
      },
    ],
    hints: [
      'a) Nửa chu vi = 30 cm → dài 17 cm, rộng 13 cm → diện tích = 17 × 13 = 221 cm².',
      'b) Chia thành 3 hình vuông bằng nhau, mỗi hình có diện tích 100 cm² → cạnh 10 cm → rộng 10 cm, dài 30 cm → chu vi 80 cm = 8 dm.',
      'c) a × 4 = a × a → a = 4. d) Hình vuông cạnh 8 cm (64 cm²); HCN dài 10 cm, rộng 6 cm (60 cm²) → hơn 4 cm².',
    ],
    rubricGuide: 'a) 221; b) 8; c) 4; d) 4.',
  }),

  tdhFill({
    id: 'toan_tdh_w09_p2_b6_7',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Quan sát lưới hình vuông 2 × 2 (mỗi ô nhỏ cạnh 4 cm) dưới đây rồi trả lời:',
    image: 'tdh_w09_luoi_vuong_2x2.svg',
    imageCaption: 'Lưới hình vuông 2 × 2 với mỗi ô nhỏ có cạnh 4 cm',
    points: 2,
    steps: [
      { label: 'a) Trong hình có tất cả bao nhiêu hình vuông?', accepted: intAccepted(5), display: '5 hình vuông' },
      {
        label: 'b) Trong hình có bao nhiêu hình chữ nhật (không phải hình vuông)?',
        accepted: intAccepted(4),
        display: '4 hình chữ nhật',
      },
      {
        label: 'c) Tổng chu vi của 5 hình vuông tạo thành trong hình là bao nhiêu cm?',
        accepted: intAccepted(96),
        display: '96 cm',
      },
      {
        label: 'd) Tổng diện tích của 5 hình vuông tạo thành trong hình là bao nhiêu cm²?',
        accepted: intAccepted(128),
        display: '128 cm²',
      },
    ],
    hints: [
      'Có 4 hình vuông nhỏ cạnh 4 cm và 1 hình vuông lớn cạnh 8 cm → 5 hình vuông.',
      'Có 4 hình chữ nhật (2 ngang + 2 dọc kích thước 8 cm × 4 cm).',
      'Tổng chu vi = 4 × 16 + 32 = 96 cm; tổng diện tích = 4 × 16 + 64 = 128 cm².',
    ],
    rubricGuide: 'a) 5; b) 4; c) 96 cm; d) 128 cm².',
  }),

  tdhFill({
    id: 'toan_tdh_w09_p2_b8_9_10',
    topicId: 'toan_sgk_cd1',
    lessonId: 'toan_sgk_b5',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 9) Giải ba bài toán tổng – hiệu, đếm số tròn chục và chiến thuật trò chơi bốc diêm:',
    points: 2,
    steps: [
      {
        label: 'a) Cộng hai số nhưng chép nhầm + thành − nên được 1240; biết tổng đúng là 14 080. Tìm hai số (số lớn, số bé):',
        placeholder: 'Ví dụ: 7660, 6420',
        accepted: ['7660, 6420', '7660,6420', '7660; 6420'],
        display: '7660 và 6420',
      },
      {
        label: 'b) Có tất cả bao nhiêu số tròn chục có bốn chữ số?',
        accepted: intAccepted(900),
        display: '900 số (từ 1000 đến 9990)',
      },
      {
        label:
          'c) Trò chơi bốc diêm: có 40 que, mỗi lượt lấy 1..5 que, ai lấy que cuối cùng là THẮNG. Người đi trước cần lấy mấy que ở lượt đầu để chắc thắng?',
        accepted: intAccepted(4),
        display: '4 que (sau đó luôn lấy 6 − số que đối phương vừa lấy)',
      },
    ],
    hints: [
      'a) Tổng = 14 080, hiệu = 1240 → số lớn = (14 080 + 1240) : 2 = 7660; số bé = 6420.',
      'b) (9990 − 1000) : 10 + 1 = 900 số.',
      'c) 40 = 6 × 6 + 4 → đi trước lấy 4 que để còn 36 que (chia hết cho 6).',
    ],
    rubricGuide: 'a) 7660 và 6420; b) 900; c) 4 que.',
  }),
];
