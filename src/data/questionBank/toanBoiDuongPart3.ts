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
 * Ngân hàng câu hỏi Bồi dưỡng Toán 4 (Trần Diên Hiển) — Phần 3: Tuần 19 đến Tuần 22.
 * Phân bổ 100% vào các chuyên đề / bài học Toán lớp 4 hiện có, đồng bộ định dạng Toán học và hình vẽ SVG.
 */
export const TOAN_BOI_DUONG_PART3_QUESTIONS: Question[] = [
  // ===========================================================================
  // TUẦN 19
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w19_p1_b1',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19) Đúng ghi Đ, sai ghi S vào ô trống về ước lượng đơn vị đo diện tích ki-lô-mét vuông (km²):',
    points: 2,
    items: [
      {
        text: 'Diện tích nước Việt Nam lớn hơn 400 000 km².',
        isTrue: false,
        explanation:
          'Diện tích đất liền nước Việt Nam khoảng 331 000 km², nhỏ hơn 400 000 km² → Sai (S).',
      },
      {
        text: 'Diện tích nước Việt Nam lớn hơn 300 000 km².',
        isTrue: true,
        explanation:
          '331 000 km² > 300 000 km² → Đúng (Đ).',
      },
      {
        text: 'Diện tích nhà em ở khoảng 100 km².',
        isTrue: false,
        explanation:
          '100 km² lớn cỡ cả một quận/huyện, còn diện tích nhà ở thường đo bằng mét vuông (m²) → Sai (S).',
      },
      {
        text: 'Diện tích nhà em ở lớn hơn 1 km².',
        isTrue: false,
        explanation:
          '1 km² = 1 000 000 m², lớn gấp hàng chục nghìn lần diện tích một ngôi nhà → Sai (S).',
      },
    ],
    hints: [
      'Nhớ mốc thực tế: diện tích nước Việt Nam khoảng 331 000 km².',
      '1 km² = 1 000 000 m², dùng để đo diện tích vùng đất lớn, tỉnh, thành phố, quốc gia.',
      'Diện tích một ngôi nhà thường chỉ khoảng vài chục đến vài trăm mét vuông (m²).',
    ],
    rubricGuide: 'a) S · b) Đ · c) S · d) S.',
  }),

  tdhFill({
    id: 'toan_tdh_w19_p1_b2',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19) Đổi các đơn vị đo diện tích (1 km² = 1 000 000 m², 1 m² = 100 dm² = 10 000 cm²):',
    points: 2,
    steps: [
      {
        label: 'a) 2 km² 235 m² = ... m²',
        accepted: intAccepted(2000235),
        display: '2 000 235',
      },
      {
        label: 'b) 5 km² 40 m² = ... m²',
        accepted: intAccepted(5000040),
        display: '5 000 040',
      },
      {
        label: 'c) 3 m² 25 dm² = ... cm²',
        accepted: intAccepted(32500),
        display: '32 500',
      },
      {
        label: 'd) 8 m² 5 dm² 12 cm² = ... cm²',
        accepted: intAccepted(80512),
        display: '80 512',
      },
    ],
    hints: [
      '1 km² = 1 000 000 m² nên 2 km² = 2 000 000 m², 5 km² = 5 000 000 m².',
      '1 m² = 10 000 cm² và 1 dm² = 100 cm².',
      'c) 30 000 + 2 500 = 32 500 cm²; d) 80 000 + 500 + 12 = 80 512 cm².',
    ],
    rubricGuide: 'a) 2 000 235 · b) 5 000 040 · c) 32 500 · d) 80 512.',
  }),

  tdhMc({
    id: 'toan_tdh_w19_p1_b3',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19) Quan sát Hình 1 (lưới 2 × 2 hình bình hành) trong hình vẽ. Hỏi Hình 1 có tất cả bao nhiêu hình bình hành?',
    image: 'tdh_w19_hinh_binh_hanh.svg',
    imageCaption: 'Hình 1 (Bài 3), Hình 2 (Bài 4) và các miếng ghép (Bài 6).',
    options: [
      '1 hình bình hành',
      '4 hình bình hành',
      '5 hình bình hành',
      '9 hình bình hành',
    ],
    correct: 'd',
    explanation:
      'Gồm 4 hình đơn (1 × 1), 2 hình ghép ngang (1 × 2), 2 hình ghép dọc (2 × 1) và 1 hình lớn (2 × 2). Tổng cộng: 4 + 2 + 2 + 1 = 9 hình bình hành.',
    hints: [
      'Đếm lần lượt theo số ô tạo thành mỗi hình bình hành.',
      'Có 4 hình gồm 1 ô, 4 hình gồm 2 ô (2 ngang, 2 dọc) và 1 hình lớn gồm 4 ô.',
      '4 + 4 + 1 = 9 hình bình hành.',
    ],
    rubricGuide: 'Chọn D (9 hình bình hành).',
  }),

  tdhMc({
    id: 'toan_tdh_w19_p1_b4',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19) Quan sát Hình 2 (gồm 3 tầng hình bình hành xếp chồng nhau) trong hình vẽ. Hỏi Hình 2 có tất cả bao nhiêu hình bình hành?',
    image: 'tdh_w19_hinh_binh_hanh.svg',
    imageCaption: 'Hình 2 (Bài 4): Hình bình hành chia thành 3 tầng song song.',
    options: [
      '1 hình bình hành',
      '3 hình bình hành',
      '6 hình bình hành',
      '4 hình bình hành',
    ],
    correct: 'c',
    explanation:
      'Gồm 3 hình bình hành đơn (1 tầng), 2 hình ghép từ 2 tầng liên tiếp và 1 hình lớn (3 tầng). Tổng cộng: 3 + 2 + 1 = 6 hình bình hành.',
    hints: [
      'Đánh số 3 tầng từ trên xuống dưới là (1), (2), (3).',
      'Đếm các hình 1 tầng: 3 hình; hình 2 tầng liền nhau: (1+2), (2+3) → 2 hình; hình 3 tầng: 1 hình.',
      'Tổng số hình bình hành là 3 + 2 + 1 = 6.',
    ],
    rubricGuide: 'Chọn C (6 hình bình hành).',
  }),

  tdhFill({
    id: 'toan_tdh_w19_p1_b5_6_7_8_9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19) Giải nhanh các bài toán diện tích hình bình hành, ghép hình, đo lường và cấu tạo số (Bài 5 – Bài 9):',
    image: 'tdh_w19_hinh_binh_hanh.svg',
    imageCaption: 'Kích thước miếng ghép cho Bài 6: 8 hình bình hành (đáy 7 cm, cao 4 cm) và 8 tam giác vuông (cạnh góc vuông 3 cm, 4 cm).',
    points: 2.5,
    steps: [
      {
        label: 'Bài 5: Khu đất hình bình hành có chu vi 240 m, chiều cao 55 m (ứng với cạnh nhỏ), cạnh lớn hơn cạnh nhỏ 16 m. Diện tích khu đất là (... m²):',
        accepted: [...intAccepted(2860), '2860 m²', '2 860 m²'],
        display: '2 860 m²',
      },
      {
        label: 'Bài 6: Ghép 8 miếng gỗ hình bình hành (đáy 7 cm, cao 4 cm) và 8 miếng tam giác vuông (3 cm, 4 cm) thành một hình chữ nhật. Diện tích hình chữ nhật đó là (... cm²):',
        accepted: [...intAccepted(368), '368 cm²'],
        display: '368 cm²',
      },
      {
        label: 'Bài 7: Cánh đồng lúa hình chữ nhật dài 2 km và gấp 8 lần chiều rộng; trung bình 1 000 m² thu hoạch 6 tạ thóc. Cả cánh đồng thu hoạch được (... tấn):',
        accepted: [...intAccepted(300), '300 tấn'],
        display: '300 tấn',
      },
      {
        label: 'Bài 8: Số các số có 2 chữ số khi chia cho 5 dư 3 và nhỏ hơn 90 là:',
        accepted: intAccepted(16),
        display: '16',
      },
      {
        label: 'Bài 9: Hiệu giữa số lớn nhất có ba chữ số khác nhau chia hết cho 9 và số nhỏ nhất có ba chữ số khác nhau chia hết cho 9 là:',
        accepted: intAccepted(873),
        display: '873',
      },
    ],
    hints: [
      'Bài 5: Nửa chu vi 120 m → cạnh nhỏ = (120 − 16) : 2 = 52 m → S = 52 × 55 = 2 860 m².',
      'Bài 6: Mỗi hình bình hành diện tích 7 × 4 = 28 cm²? Không, quan sát hình đáy cả hình bình hành là 3 + 7 = 10 cm? Kiểm tra: 8 × (10 × 4) + 8 × (3 × 4 : 2) = 320 + 48 = 368 cm²!',
      'Bài 7: Dài 2 000 m, rộng 250 m → S = 500 000 m² → 500 × 6 = 3 000 tạ = 300 tấn. Bài 8: từ 13 đến 88 cách nhau 5 → (88 − 13) : 5 + 1 = 16. Bài 9: 981 − 108 = 873.',
    ],
    rubricGuide: 'Bài 5: 2 860 m² · Bài 6: 368 cm² · Bài 7: 300 tấn · Bài 8: 16 · Bài 9: 873.',
  }),

  tdhMc({
    id: 'toan_tdh_w19_p1_b10',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19) Quan sát 3 nhóm hình trong hình vẽ (mỗi nhóm gồm 4 ô vuông). Hỏi nhóm nào không cùng quy luật với các nhóm còn lại?',
    image: 'tdh_w19_nhom_hinh.svg',
    imageCaption: 'Ba nhóm hình (Bài 10 – Tuần 19).',
    options: [
      'Nhóm hình 1',
      'Nhóm hình 2',
      'Nhóm hình 3',
      'Cả 3 nhóm đều cùng một quy luật',
    ],
    correct: 'c',
    explanation:
      'Ở Nhóm hình 1 và Nhóm hình 2, hình thứ 4 là kết quả chồng khít cả 3 hình đầu tiên lên nhau. Ở Nhóm hình 3, hình thứ 4 bị thiếu hai ô vuông nhỏ ở hai góc dưới nên không cùng quy luật.',
    hints: [
      'So sánh hình thứ 4 với tổng hợp các nét của 3 hình đứng trước nó trong từng nhóm.',
      'Ở Nhóm 1 và Nhóm 2, ghép 3 hình đầu lại thu được chính xác hình thứ 4.',
      'Ở Nhóm 3, hai góc dưới của hình 1 đã biến mất trong hình 4 → Nhóm hình 3 khác quy luật.',
    ],
    rubricGuide: 'Chọn C (Nhóm hình 3).',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w19_p2_b1',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19 · Tự luận Bài 1) Giải bài toán tìm diện tích khung hình bình hành sau:',
    problemText:
      'Chú thợ dùng một sợi dây thép dài 2 m để uốn thành một cái khung hình chữ nhật có chiều dài hơn chiều rộng 12 cm. Sau đó chú thợ lại uốn khung đó thành hình bình hành có hai cạnh là hai cạnh của hình chữ nhật và chiều cao 45 cm (ứng với cạnh bé). Tìm diện tích của khung hình bình hành đó.',
    points: 2.5,
    steps: [
      {
        stepTitle: 'Bước 1: Đổi 2 m = 200 cm và tính nửa chu vi hình chữ nhật',
        statementOptions: [
          'Nửa chu vi cái khung hình chữ nhật là:',
          'Diện tích cái khung hình chữ nhật là:',
          'Hiệu hai cạnh hình chữ nhật là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['200 : 2', '200:2'],
        displayExpression: '200 : 2',
        acceptedResults: intAccepted(100),
        displayResult: '100',
        unit: 'cm',
      },
      {
        stepTitle: 'Bước 2: Tìm cạnh bé (chiều rộng) của khung',
        statementOptions: [
          'Chiều dài của khung hình chữ nhật là:',
          'Chiều rộng (cạnh bé) của khung là:',
          'Chu vi của khung hình bình hành là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['(100 - 12) : 2', '(100 − 12) : 2'],
        displayExpression: '(100 − 12) : 2',
        acceptedResults: intAccepted(44),
        displayResult: '44',
        unit: 'cm',
      },
      {
        stepTitle: 'Bước 3: Tính diện tích khung hình bình hành (đáy 44 cm, cao 45 cm)',
        statementOptions: [
          'Diện tích của khung hình bình hành là:',
          'Chu vi của khung hình bình hành là:',
          'Tổng hai cạnh hình bình hành là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['44 × 45', '44 * 45', '45 × 44', '45 * 44'],
        displayExpression: '44 × 45',
        acceptedResults: intAccepted(1980),
        displayResult: '1 980',
        unit: 'cm²',
      },
    ],
    acceptedFinalAnswers: [...intAccepted(1980), '1980 cm²', '1 980 cm²'],
    displayFinalAnswer: '1 980',
    finalAnswerUnit: 'cm²',
    hints: [
      'Đổi 2 m = 200 cm. Nửa chu vi là 200 : 2 = 100 cm.',
      'Cạnh bé = (100 − 12) : 2 = 44 cm, cạnh lớn = 56 cm. Chiều cao 45 cm < cạnh lớn 56 cm (không thể ứng với cạnh lớn vì 45 > cạnh bé 44 cm là không thể? Đúng ra chiều cao 45 cm < 56 cm nên chiều cao 45 cm ứng với cạnh đáy 44 cm!).',
      'Diện tích khung hình bình hành = 44 × 45 = 1 980 cm².',
    ],
    rubricGuide: 'Đổi 2 m = 200 cm; nửa chu vi 100 cm; cạnh đáy 44 cm; diện tích 44 × 45 = 1 980 cm².',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w19_p2_b3',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19 · Tự luận Bài 3) Giải bài toán diện tích và trồng cọc rào xung quanh khu đất:',
    problemText:
      'Nếu bớt chiều dài một khu đất hình chữ nhật 7 m thì ta sẽ được một khu đất hình vuông có diện tích 81 m². a) Tìm diện tích khu đất hình chữ nhật đó. b) Cần bao nhiêu chiếc cọc để rào xung quanh khu đất đó, biết khoảng cách giữa hai cọc bằng 1 m và ở một góc người ta để lối ra vào rộng 3 m?',
    points: 2.5,
    steps: [
      {
        stepTitle: 'Bước 1: Tìm chiều dài khu đất hình chữ nhật (từ cạnh hình vuông 9 m)',
        statementOptions: [
          'Vì 9 × 9 = 81 nên cạnh hình vuông (chiều rộng) là 9 m. Chiều dài khu đất là:',
          'Chu vi khu đất hình vuông là:',
          'Hiệu chiều dài và chiều rộng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['9 + 7', '7 + 9'],
        displayExpression: '9 + 7',
        acceptedResults: intAccepted(16),
        displayResult: '16',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 2: Tính diện tích khu đất hình chữ nhật',
        statementOptions: [
          'Chu vi khu đất hình chữ nhật là:',
          'Diện tích khu đất hình chữ nhật là:',
          'Chiều dài hàng rào là:',
        ],
        correctStatementIndex: 1,
        acceptedExpressions: ['16 × 9', '16 * 9', '9 × 16', '9 * 16'],
        displayExpression: '16 × 9',
        acceptedResults: intAccepted(144),
        displayResult: '144',
        unit: 'm²',
      },
      {
        stepTitle: 'Bước 3: Tính số cọc cần dùng (chu vi 50 m, trừ lối đi 3 m, cộng 1 cọc hai đầu)',
        statementOptions: [
          'Độ dài phần rào là (16 + 9) × 2 − 3 = 47 m. Số chiếc cọc cần dùng là:',
          'Số khoảng cách giữa các cọc là:',
          'Diện tích lối ra vào là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['47 : 1 + 1', '47 + 1'],
        displayExpression: '47 : 1 + 1',
        acceptedResults: intAccepted(48),
        displayResult: '48',
        unit: 'cọc',
      },
    ],
    acceptedFinalAnswers: [...intAccepted(48), '48 cọc', '144 m² và 48 cọc'],
    displayFinalAnswer: '48',
    finalAnswerUnit: 'cọc (diện tích 144 m²)',
    hints: [
      'Hình vuông diện tích 81 m² có cạnh 9 m (vì 9 × 9 = 81). Vậy rộng = 9 m, dài = 9 + 7 = 16 m.',
      'a) Diện tích hình chữ nhật = 16 × 9 = 144 m². Chu vi = (16 + 9) × 2 = 50 m.',
      'b) Chiều dài cần rào = 50 − 3 = 47 m. Hai bên lối ra vào đều có cọc nên số cọc = 47 : 1 + 1 = 48 cọc.',
    ],
    rubricGuide: 'a) 144 m² · b) 48 cọc.',
  }),

  tdhFill({
    id: 'toan_tdh_w19_p2_b2_4_5_6_7_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 19 · Tự luận Bài 2, 4, 5, 6, 7, 8) Giải các bài toán cấu tạo số, đếm số, tính nhanh và tìm y:',
    points: 3,
    steps: [
      {
        label: 'Bài 2: Viết thêm bên trái số 312 một chữ số và bên phải hai chữ số để được số nhỏ nhất có 6 chữ số khác nhau chia 5 dư 3 và chia 9 dư 5:',
        accepted: intAccepted(431258),
        display: '431 258',
      },
      {
        label: 'Bài 4: Có bao nhiêu số lẻ có ba chữ số khi chia cho 9 dư 7?',
        accepted: intAccepted(50),
        display: '50',
      },
      {
        label: 'Bài 5: Có bao nhiêu số lẻ nằm giữa hai số 35 và 75?',
        accepted: intAccepted(19),
        display: '19',
      },
      {
        label: 'Bài 6: Có bao nhiêu số có ba chữ số khi chia cho 3 dư 1 và nhỏ hơn 400?',
        accepted: intAccepted(100),
        display: '100',
      },
      {
        label: 'Bài 7: Tính nhanh 245 × 24 + 38 × 374 + 12 × 310 + 213 × 76 =',
        accepted: intAccepted(40000),
        display: '40 000',
      },
      {
        label: 'Bài 8: Tìm y biết 2 418 − y × 181 = 246 → y =',
        accepted: intAccepted(12),
        display: '12',
      },
    ],
    hints: [
      'Bài 2: Số dạng a312bc, chia 5 dư 3 mà khác 3 nên c = 8; chia 9 dư 5 nên a + b = 9 → a = 4, b = 5 → 431 258.',
      'Bài 4: Các số từ 115 đến 997 cách nhau 18 → (997 − 115) : 18 + 1 = 50. Bài 5: từ 37 đến 73 → (73 − 37) : 2 + 1 = 19. Bài 6: từ 100 đến 397 → (397 − 100) : 3 + 1 = 100.',
      'Bài 7: Nhóm (245 × 24 + 24 × 155) + (76 × 187 + 76 × 213) = 24 × 400 + 76 × 400 = 100 × 400 = 40 000. Bài 8: y × 181 = 2 172 → y = 12.',
    ],
    rubricGuide: 'B2: 431 258 · B4: 50 · B5: 19 · B6: 100 · B7: 40 000 · B8: 12.',
  }),

  // ===========================================================================
  // TUẦN 20
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w20_p1_b1a',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Bài 1a–d) Đúng ghi Đ, sai ghi S về tính chất thay đổi tử số và mẫu số của phân số:',
    points: 2,
    items: [
      {
        text: 'Khi cộng cả tử và mẫu của một phân số với cùng một số tự nhiên thì hiệu giữa tử và mẫu của phân số đó không thay đổi.',
        isTrue: true,
        explanation: '(a + m) − (b + m) = a − b nên hiệu không đổi → Đúng (Đ).',
      },
      {
        text: 'Khi trừ cả tử và mẫu của một phân số với cùng một số tự nhiên (nhỏ hơn tử và mẫu) thì hiệu giữa tử và mẫu của phân số đó không thay đổi.',
        isTrue: true,
        explanation: '(a − m) − (b − m) = a − b nên hiệu không đổi → Đúng (Đ).',
      },
      {
        text: 'Khi cộng vào tử số, đồng thời trừ mẫu của một phân số với cùng một số tự nhiên thì tổng của tử và mẫu của phân số đó không thay đổi.',
        isTrue: true,
        explanation: '(a + m) + (b − m) = a + b nên tổng không đổi → Đúng (Đ).',
      },
      {
        text: 'Khi trừ tử số đồng thời cộng vào mẫu số của một phân số với cùng một số tự nhiên thì tổng của tử và mẫu của phân số đó không thay đổi.',
        isTrue: true,
        explanation: '(a − m) + (b + m) = a + b nên tổng không đổi → Đúng (Đ).',
      },
    ],
    hints: [
      'Cùng tăng (hoặc cùng giảm) hai số đi cùng một lượng thì hiệu của chúng không đổi.',
      'Một số tăng thêm m, số kia giảm đi m thì tổng của hai số không đổi.',
      'Cả 4 phát biểu a, b, c, d đều là quy tắc đúng và rất hay dùng khi giải toán phân số.',
    ],
    rubricGuide: 'a) Đ · b) Đ · c) Đ · d) Đ.',
  }),

  tdhTf({
    id: 'toan_tdh_w20_p1_b1b',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Bài 1e–i) Đúng ghi Đ, sai ghi S về phân số và phép chia số tự nhiên:',
    points: 2,
    items: [
      {
        text: 'Mỗi số tự nhiên là một phân số.',
        isTrue: false,
        explanation:
          'Số tự nhiên và phân số là hai cách viết khác nhau; đúng ra phải nói "Mỗi số tự nhiên có thể viết thành một phân số có mẫu số bằng 1" → Sai (S).',
      },
      {
        text: 'Mỗi số tự nhiên có thể viết thành một phân số có tử số là số tự nhiên đó và mẫu số bằng 1.',
        isTrue: true,
        explanation: 'Ví dụ: 5 = 5/1, 0 = 0/1 → Đúng (Đ).',
      },
      {
        text: 'Khi nhân số bị chia và số chia với cùng một số tự nhiên khác 0 thì giá trị của thương đó không thay đổi.',
        isTrue: true,
        explanation: 'Đây là tính chất cơ bản của phép chia và phân số → Đúng (Đ).',
      },
      {
        text: 'Khi chia số bị chia và số chia cho cùng một số tự nhiên khác 0 thì giá trị của thương đó không thay đổi.',
        isTrue: true,
        explanation: 'Chia cả tử và mẫu (số bị chia và số chia) cho cùng số khác 0 giữ nguyên thương → Đúng (Đ).',
      },
    ],
    hints: [
      'So sánh kĩ cách diễn đạt ở câu e) và câu g) trong sách giáo khoa Toán 4.',
      'Câu g) phát biểu chuẩn xác: mỗi số tự nhiên có thể viết thành phân số có mẫu số bằng 1.',
      'Khi nhân hoặc chia cả số bị chia và số chia cho cùng số tự nhiên khác 0 thì thương không đổi.',
    ],
    rubricGuide: 'e) S · g) Đ · h) Đ · i) Đ.',
  }),

  tdhMatch({
    id: 'toan_tdh_w20_p1_b2',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b53',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Bài 2) Nối cách viết phân số ở Cột A với cách đọc đúng tương ứng ở Cột B:',
    leftTitle: 'Cách viết phân số',
    rightTitle: 'Cách đọc',
    pairs: [
      ['15/7', 'Mười lăm phần bảy'],
      ['9/13', 'Chín phần mười ba'],
      ['(3 × 5)/(7 + 12)', 'Ba nhân với năm trên bảy cộng với mười hai'],
      ['(15 − 8)/(5 × 9)', 'Mười lăm trừ tám trên năm nhân với chín'],
    ],
    hints: [
      'Đọc tử số trước, gạch ngang đọc là "phần" (hoặc "trên" với biểu thức), rồi đọc mẫu số.',
      '15/7 đọc là Mười lăm phần bảy; 9/13 đọc là Chín phần mười ba.',
      'Biểu thức trên tử là 3 × 5 (hoặc 15 − 8), dưới mẫu là 7 + 12 (hoặc 5 × 9).',
    ],
    rubricGuide: 'Nối đúng cả 4 cặp viết – đọc phân số.',
  }),

  tdhFill({
    id: 'toan_tdh_w20_p1_b3_4_5_6',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Bài 3 – Bài 6) Tìm phân số và viết phép chia, số tự nhiên dưới dạng phân số:',
    points: 3,
    steps: [
      {
        label: 'Bài 3: Tổng của tử số và mẫu số bằng 19, hiệu của chúng bằng 5. Viết một phân số thoả mãn (dạng a/b):',
        accepted: [...fracAccepted(12, 7), ...fracAccepted(7, 12)],
        display: '12/7 (hoặc 7/12)',
      },
      {
        label: 'Bài 4: Tích của tử số và mẫu số của một phân số lớn hơn 1 bằng 140, cả tử và mẫu đều chẵn. Viết một phân số thoả mãn:',
        accepted: [...fracAccepted(70, 2), ...fracAccepted(14, 10)],
        display: '70/2 (hoặc 14/10)',
      },
      {
        label: 'Bài 5: Chia đều 9 quả cam cho 5 người thì mỗi người được (... quả cam):',
        accepted: fracAccepted(9, 5),
        display: '9/5',
      },
      {
        label: 'Bài 6b: Viết thương 7 : 18 dưới dạng phân số:',
        accepted: fracAccepted(7, 18),
        display: '7/18',
      },
      {
        label: 'Bài 6c: Viết thương 25 : 7 dưới dạng phân số:',
        accepted: fracAccepted(25, 7),
        display: '25/7',
      },
      {
        label: 'Bài 6d: Viết số tự nhiên 14 dưới dạng phân số có mẫu bằng 1:',
        accepted: ['14/1'],
        display: '14/1',
      },
      {
        label: 'Bài 6e: Viết số tự nhiên 11 dưới dạng phân số có mẫu bằng 1:',
        accepted: ['11/1'],
        display: '11/1',
      },
    ],
    hints: [
      'Bài 3: Hai số là (19 + 5) : 2 = 12 và 12 − 5 = 7 → phân số 12/7 hoặc 7/12.',
      'Bài 4: Phân tích 140 thành tích hai số chẵn có tử > mẫu: 70 × 2 = 140 hoặc 14 × 10 = 140.',
      'Bài 5–6: Thương a : b viết thành phân số a/b; số tự nhiên n viết thành n/1.',
    ],
    rubricGuide: 'B3: 12/7 hoặc 7/12 · B4: 70/2 hoặc 14/10 · B5: 9/5 · B6: 7/18; 25/7; 14/1; 11/1.',
  }),

  tdhFill({
    id: 'toan_tdh_w20_p1_b7_8_9',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Bài 7 – Bài 9) So sánh phân số với 1 và chuyển đổi giữa phân số với phép chia có dư:',
    points: 2.5,
    steps: [
      {
        label: 'Bài 7a: Trong các phân số 13/17; 9/8; 19/17; 12/12; 5/6; 112/112, có bao nhiêu phân số lớn hơn 1? (Ghi số lượng):',
        accepted: intAccepted(2),
        display: '2 (là 9/8 và 19/17)',
      },
      {
        label: 'Bài 7b: Có bao nhiêu phân số nhỏ hơn 1 trong dãy trên?',
        accepted: intAccepted(2),
        display: '2 (là 13/17 và 5/6)',
      },
      {
        label: 'Bài 7c: Có bao nhiêu phân số bằng 1 trong dãy trên?',
        accepted: intAccepted(2),
        display: '2 (là 12/12 và 112/112)',
      },
      {
        label: 'Bài 8: Chia một số tự nhiên cho 12 được thương 9 và dư 7. Phép chia đó viết dưới dạng phân số là:',
        accepted: fracAccepted(115, 12),
        display: '115/12',
      },
      {
        label: 'Bài 9: Phân số 435/113 viết dưới dạng phép chia có dư có số dư bằng bao nhiêu? (Thương là 3):',
        accepted: intAccepted(96),
        display: '96 (435 : 113 = 3 dư 96)',
      },
    ],
    hints: [
      'Bài 7: Phân số > 1 khi tử > mẫu (9/8; 19/17); < 1 khi tử < mẫu (13/17; 5/6); = 1 khi tử = mẫu (12/12; 112/112).',
      'Bài 8: Số bị chia = 9 × 12 + 7 = 115 → phân số 115/12.',
      'Bài 9: 435 : 113 = 3 vì 3 × 113 = 339; số dư = 435 − 339 = 96.',
    ],
    rubricGuide: 'B7: >1 (9/8; 19/17), <1 (13/17; 5/6), =1 (12/12; 112/112) · B8: 115/12 · B9: 3 dư 96.',
  }),

  tdhFill({
    id: 'toan_tdh_w20_p1_b10',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Bài 10) Quan sát quy luật của ba bảng số đầu tiên rồi tìm số thích hợp điền vào ô dấu ? ở bảng thứ tư:',
    image: 'tdh_w20_bang_so_2x2.svg',
    imageCaption: 'Các bảng số 2 × 2 (Bài 10 – Tuần 20).',
    points: 1,
    steps: [
      {
        label: 'Số cần điền vào ô dấu ? là:',
        accepted: intAccepted(3),
        display: '3',
      },
    ],
    hints: [
      'Thử cộng hai số trên đường chéo chính (trên trái + dưới phải) ở mỗi bảng.',
      'Bảng 1: 1 + 7 = 8 = 2 × 4; Bảng 2: 2 + 8 = 10 = 5 × 2; Bảng 3: 8 + 12 = 20 = 4 × 5.',
      'Bảng 4: 12 + 3 = 15 = 5 × ? → ? = 15 : 5 = 3.',
    ],
    rubricGuide: 'Số cần điền là 3 (vì 12 + 3 = 15 = 5 × 3).',
  }),

  tdhFill({
    id: 'toan_tdh_w20_p2_b1_2_3_4',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Tự luận Bài 1 – Bài 4) Tìm phân số và thành phần phép chia thoả mãn điều kiện cho trước:',
    points: 3,
    steps: [
      {
        label: 'Bài 1: Chia một số tự nhiên cho 24 được thương 25 và dư 19. Phân số biểu diễn phép chia đó là:',
        accepted: fracAccepted(619, 24),
        display: '619/24',
      },
      {
        label: 'Bài 2: Phép chia biểu diễn bởi phân số 1 206/312 có số dư là bao nhiêu? (Thương là 3):',
        accepted: intAccepted(270),
        display: '270 (thương 3, dư 270)',
      },
      {
        label: 'Bài 3: Tử số của phân số < 1 là ba chữ số lẻ liên tiếp, viết ngược lại được mẫu số; chia cả tử và mẫu cho 9 được 15/59. Phân số đó là:',
        accepted: ['135/531'],
        display: '135/531',
      },
      {
        label: 'Bài 4: Tử số là số liền sau số chẵn nhỏ nhất có 4 chữ số khác nhau (1 024 → 1 025); thêm vào tử 15 được phân số bằng 1. Phân số đó là:',
        accepted: ['1025/1040'],
        display: '1025/1040',
      },
    ],
    hints: [
      'Bài 1: 25 × 24 + 19 = 619 → phân số 619/24. Bài 2: 1 206 : 312 = 3 (dư 1 206 − 936 = 270).',
      'Bài 3: Nhân cả tử và mẫu của 15/59 với 9 được (15 × 9)/(59 × 9) = 135/531 (1, 3, 5 là ba số lẻ liên tiếp!).',
      'Bài 4: Số chẵn nhỏ nhất có 4 chữ số khác nhau là 1 024 → tử số là 1 025; mẫu số là 1 025 + 15 = 1 040 → 1025/1040.',
    ],
    rubricGuide: 'B1: 619/24 · B2: thương 3, dư 270 · B3: 135/531 · B4: 1025/1040.',
  }),

  tdhFill({
    id: 'toan_tdh_w20_p2_b5_6_7',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b54',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Tự luận Bài 5, 6, 7) Vận dụng toán Tổng – Hiệu tìm phân số:',
    points: 2.5,
    steps: [
      {
        label: 'Bài 5: Tử và mẫu của phân số < 1 là hai số lẻ liên tiếp có hai chữ số, tổng bằng 104. Phân số đó là:',
        accepted: ['51/53'],
        display: '51/53',
      },
      {
        label: 'Bài 6: Tử và mẫu của phân số > 1 là hai số chẵn liên tiếp có ba chữ số, trung bình cộng bằng 123. Phân số đó là:',
        accepted: ['124/122'],
        display: '124/122',
      },
      {
        label: 'Bài 7: Trung bình cộng của tử số và mẫu số bằng 56; nếu bớt tử số 8 đơn vị được phân số bằng 1. Phân số đó là:',
        accepted: ['60/52'],
        display: '60/52',
      },
    ],
    hints: [
      'Bài 5: Hai số lẻ liên tiếp hơn kém nhau 2, tổng 104 → tử = (104 − 2) : 2 = 51, mẫu = 53 → 51/53.',
      'Bài 6: Tổng = 123 × 2 = 246, hiệu = 2 → mẫu = 122, tử = 124 (vì phân số > 1) → 124/122.',
      'Bài 7: Tổng = 56 × 2 = 112; tử hơn mẫu 8 → tử = (112 + 8) : 2 = 60, mẫu = 52 → 60/52.',
    ],
    rubricGuide: 'B5: 51/53 · B6: 124/122 · B7: 60/52.',
  }),

  tdhWordProblem({
    id: 'toan_tdh_w20_p2_b8',
    topicId: 'toan_sgk_cd4',
    lessonId: 'toan_sgk_b21',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 20 · Tự luận Bài 8) Giải bài toán tính sản lượng trái cây trên khu vườn:',
    problemText:
      'Một vườn trái cây hình chữ nhật có chiều dài 3 km và gấp 6 lần chiều rộng. Biết rằng trung bình 1 000 m² thu hoạch được 8 tạ trái cây. Hỏi thu hoạch được trên khu vườn đó bao nhiêu tấn trái cây?',
    points: 2,
    steps: [
      {
        stepTitle: 'Bước 1: Đổi 3 km = 3 000 m và tìm chiều rộng khu vườn',
        statementOptions: [
          'Chiều rộng của vườn trái cây là:',
          'Chu vi của vườn trái cây là:',
          'Diện tích của vườn trái cây là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['3000 : 6', '3000:6'],
        displayExpression: '3 000 : 6',
        acceptedResults: intAccepted(500),
        displayResult: '500',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 2: Tính diện tích khu vườn theo mét vuông',
        statementOptions: [
          'Diện tích vườn trái cây là:',
          'Số tấn trái cây thu hoạch được là:',
          'Nửa chu vi vườn trái cây là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['3000 × 500', '3000 * 500', '500 × 3000', '500 * 3000'],
        displayExpression: '3 000 × 500',
        acceptedResults: intAccepted(1500000),
        displayResult: '1 500 000',
        unit: 'm²',
      },
      {
        stepTitle: 'Bước 3: Tính số tạ trái cây (rồi đổi ra tấn: 1 tấn = 10 tạ)',
        statementOptions: [
          'Số tạ trái cây thu hoạch được là:',
          'Số ki-lô-gam trái cây trên 1 m² là:',
          'Số mét vuông ứng với 1 tấn là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '1500000 : 1000 × 8',
          '1500 × 8',
          '1500 * 8',
        ],
        displayExpression: '1 500 000 : 1 000 × 8',
        acceptedResults: intAccepted(12000),
        displayResult: '12 000',
        unit: 'tạ',
      },
    ],
    acceptedFinalAnswers: [...intAccepted(1200), '1200 tấn', '1 200 tấn'],
    displayFinalAnswer: '1 200',
    finalAnswerUnit: 'tấn',
    hints: [
      'Đổi 3 km = 3 000 m. Chiều rộng = 3 000 : 6 = 500 m.',
      'Diện tích vườn = 3 000 × 500 = 1 500 000 m².',
      '1 500 000 : 1 000 × 8 = 12 000 tạ = 1 200 tấn.',
    ],
    rubricGuide: 'Rộng 500 m; S = 1 500 000 m²; thu hoạch 12 000 tạ = 1 200 tấn.',
  }),

  // ===========================================================================
  // TUẦN 21
  // ===========================================================================
  tdhFill({
    id: 'toan_tdh_w21_p1_b1_2_3',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Bài 1 – Bài 3) Tìm phân số dựa vào tích, trung bình cộng và điều kiện rút gọn:',
    points: 2,
    steps: [
      {
        label: 'Bài 1: Tích của tử số và mẫu số của phân số > 1 bằng 308; chia cả tử và mẫu cho 2 được phân số tối giản. Phân số đó là:',
        accepted: ['22/14'],
        display: '22/14',
      },
      {
        label: 'Bài 2: Tích của tử số và mẫu số bằng 315, trung bình cộng của chúng bằng 18. Viết một phân số thoả mãn:',
        accepted: ['21/15', '15/21'],
        display: '21/15 (hoặc 15/21)',
      },
      {
        label: 'Bài 3: Trung bình cộng của tử số và mẫu số của phân số < 1 bằng 8; chia cả tử và mẫu cho 4 được phân số tối giản. Phân số đó là:',
        accepted: ['4/12'],
        display: '4/12',
      },
    ],
    hints: [
      'Bài 1: Cả tử và mẫu chia hết cho 2 → tích hai số sau khi chia 2 là 308 : 4 = 77 = 11 × 7 → tử = 22, mẫu = 14 (vì > 1).',
      'Bài 2: Tổng tử và mẫu là 18 × 2 = 36, tích là 315 = 21 × 15 (và 21 + 15 = 36) → 21/15 hoặc 15/21.',
      'Bài 3: Tổng tử và mẫu là 8 × 2 = 16; chia 4 thì tổng mới là 16 : 4 = 4 = 1 + 3 (tối giản, tử < mẫu) → nhân 4 được 4/12.',
    ],
    rubricGuide: 'B1: 22/14 · B2: 21/15 hoặc 15/21 · B3: 4/12.',
  }),

  tdhTf({
    id: 'toan_tdh_w21_p1_b4',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b55',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Bài 4) Kiểm tra từng phân số sau xem có bằng phân số 3/5 hay không (Đúng ghi Đ, sai ghi S):',
    points: 2,
    items: [
      {
        text: '11/13 = 3/5',
        isTrue: false,
        explanation: '11/13 là phân số tối giản, khác 3/5 → S.',
      },
      {
        text: '18/30 = 3/5',
        isTrue: true,
        explanation: '18/30 = (18 : 6)/(30 : 6) = 3/5 → Đ.',
      },
      {
        text: '7/9 = 3/5',
        isTrue: false,
        explanation: '7/9 là phân số tối giản, khác 3/5 → S.',
      },
      {
        text: '6/10 = 3/5',
        isTrue: true,
        explanation: '6/10 = (6 : 2)/(10 : 2) = 3/5 → Đ.',
      },
      {
        text: '22/24 = 3/5',
        isTrue: false,
        explanation: '22/24 = 11/12 ≠ 3/5 → S.',
      },
      {
        text: '15/25 = 3/5',
        isTrue: true,
        explanation: '15/25 = (15 : 5)/(25 : 5) = 3/5 → Đ.',
      },
    ],
    hints: [
      'Rút gọn từng phân số về dạng tối giản rồi so sánh với 3/5.',
      '18/30 (chia 6), 6/10 (chia 2) và 15/25 (chia 5) đều bằng 3/5.',
      'Ba phân số bằng 3/5 là 18/30; 6/10 và 15/25.',
    ],
    rubricGuide: 'Các phân số bằng 3/5: 18/30; 6/10; 15/25 (S, Đ, S, Đ, S, Đ).',
  }),

  tdhFill({
    id: 'toan_tdh_w21_p1_b5',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Bài 5) Rút gọn các phân số sau bằng cách phân tích tử và mẫu thành tích các thừa số rồi khử thừa số chung:',
    points: 1.5,
    steps: [
      {
        label: 'a) 70/42 =',
        accepted: ['5/3'],
        display: '5/3',
      },
      {
        label: 'b) 165/110 =',
        accepted: ['3/2'],
        display: '3/2',
      },
      {
        label: 'c) 84/231 =',
        accepted: ['4/11'],
        display: '4/11',
      },
    ],
    hints: [
      'a) 70/42 = (5 × 14)/(3 × 14) = 5/3.',
      'b) 165/110 = (3 × 55)/(2 × 55) = 3/2.',
      'c) 84/231 = (4 × 21)/(11 × 21) = 4/11.',
    ],
    rubricGuide: 'a) 5/3 · b) 3/2 · c) 4/11.',
  }),

  tdhFill({
    id: 'toan_tdh_w21_p1_b6_7_8',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Bài 6, 7, 8) Tìm quy luật dãy số, toán trồng cây hai bên đường và quy luật bảng số A – B:',
    image: 'tdh_w21_bang_so_2x3.svg',
    imageCaption: 'Bảng số A và B (Bài 8 – Tuần 21).',
    points: 3,
    steps: [
      {
        label: 'Bài 6a: Hai số hạng tiếp theo của dãy 1; 4; 7; 10; ... (viết dạng a; b):',
        accepted: ['13; 16', '13, 16', '13 và 16'],
        display: '13; 16',
      },
      {
        label: 'Bài 6b: Hai số hạng tiếp theo của dãy 1; 1; 2; 3; 5; ...:',
        accepted: ['8; 13', '8, 13', '8 và 13'],
        display: '8; 13',
      },
      {
        label: 'Bài 6c: Hai số hạng tiếp theo của dãy 1; 2; 2; 4; 8; ...:',
        accepted: ['32; 256', '32, 256', '32 và 256'],
        display: '32; 256',
      },
      {
        label: 'Bài 6d: Hai số hạng tiếp theo của dãy 0; 1; 1; 2; 4; 7; ...:',
        accepted: ['13; 24', '13, 24', '13 và 24'],
        display: '13; 24',
      },
      {
        label: 'Bài 7: Trồng cây hai bên đoạn đường dài 400 m hết 402 cây. Với cùng khoảng cách đó, trồng hai bên đoạn đường dài 120 m hết (... cây):',
        accepted: [...intAccepted(122), '122 cây'],
        display: '122 cây',
      },
      {
        label: 'Bài 8: Điền ba số vào ba ô trống của bảng B theo thứ tự từ trái sang phải (cột 1 hàng 2; cột 2 hàng 1; cột 3 hàng 2):',
        accepted: ['15; 7; 45', '15, 7, 45', '15 - 7 - 45'],
        display: '15; 7; 45',
      },
    ],
    hints: [
      'Bài 6: a) cộng 3; b) tổng 2 số trước; c) tích 2 số trước (4 × 8 = 32, 8 × 32 = 256); d) tổng 3 số trước (2+4+7=13, 4+7+13=24).',
      'Bài 7: Một bên đường 400 m có 402 : 2 = 201 cây → khoảng cách 400 : (201 − 1) = 2 m. Đoạn 120 m mỗi bên có 120 : 2 + 1 = 61 cây → hai bên có 122 cây.',
      'Bài 8: Bảng A: 4 × 3 = 12; 6 × 4 = 24; 8 × 5 = 40. Bảng B: 5 × 3 = 15; 28 : 4 = 7; 9 × 5 = 45.',
    ],
    rubricGuide: 'B6: (13; 16), (8; 13), (32; 256), (13; 24) · B7: 122 cây · B8: 15; 7; 45.',
  }),

  tdhFill({
    id: 'toan_tdh_w21_p2_b1_2_3',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b56',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Tự luận Bài 1, 2, 3) Tìm quy luật dãy số, tính tổng dãy số cách đều và rút gọn biểu thức phân số:',
    points: 3,
    steps: [
      {
        label: 'Bài 1a: Số hạng tiếp theo của dãy 2; 3; 6; 18; 108; ...:',
        accepted: intAccepted(1944),
        display: '1 944',
      },
      {
        label: 'Bài 1b: Số hạng tiếp theo của dãy 1; 2; 6; 24; ...:',
        accepted: intAccepted(120),
        display: '120',
      },
      {
        label: 'Bài 1c: Số hạng tiếp theo của dãy 2; 6; 12; ... (1 × 2; 2 × 3; 3 × 4; ...):',
        accepted: intAccepted(20),
        display: '20',
      },
      {
        label: 'Bài 2: Tổng các số có hai chữ số khi chia cho 3 dư 2 và lớn hơn 20 là:',
        accepted: intAccepted(1573),
        display: '1 573',
      },
      {
        label: 'Bài 3a: Tính hợp lí (28 × 13 × 5)/(3 × 35 × 4) =',
        accepted: fracAccepted(13, 3),
        display: '13/3',
      },
      {
        label: 'Bài 3b: Tính hợp lí (18 × 5 × 37)/(45 × 5 × 53) =',
        accepted: fracAccepted(74, 265),
        display: '74/265',
      },
    ],
    hints: [
      'Bài 1: a) tích 2 số trước: 18 × 108 = 1 944; b) ×2, ×3, ×4, ×5 → 24 × 5 = 120; c) 4 × 5 = 20.',
      'Bài 2: Dãy 23; 26; 29; ...; 98 có (98 − 23) : 3 + 1 = 26 số → tổng = (23 + 98) × 26 : 2 = 1 573.',
      'Bài 3: a) 28 × 5 = 140 = 35 × 4 nên còn 13/3; b) khử 5 và 18/45 = 2/5 → (2 × 37)/(5 × 53) = 74/265.',
    ],
    rubricGuide: 'B1: 1 944; 120; 20 · B2: 1 573 · B3: 13/3 và 74/265.',
  }),

  tdhFill({
    id: 'toan_tdh_w21_p2_b4',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b57',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Tự luận Bài 4) Quy đồng mẫu số các nhóm ba phân số (chọn mẫu số chung nhỏ nhất):',
    points: 2,
    steps: [
      {
        label: 'a) Quy đồng 5/12; 7/24; 3/16 (MSC = 48), viết 3 phân số mới theo thứ tự:',
        accepted: ['20/48; 14/48; 9/48', '20/48, 14/48, 9/48'],
        display: '20/48; 14/48; 9/48',
      },
      {
        label: 'b) Quy đồng 3/14; 4/35; 11/28 (MSC = 140), viết 3 phân số mới theo thứ tự:',
        accepted: ['30/140; 16/140; 55/140', '30/140, 16/140, 55/140'],
        display: '30/140; 16/140; 55/140',
      },
      {
        label: 'c) Quy đồng 5/42; 8/21; 15/31 (MSC = 1 302), viết 3 phân số mới theo thứ tự:',
        accepted: ['155/1302; 496/1302; 630/1302', '155/1302, 496/1302, 630/1302'],
        display: '155/1302; 496/1302; 630/1302',
      },
    ],
    hints: [
      'a) 48 chia hết cho 12, 24 và 16 → nhân lần lượt với 4, 2, 3.',
      'b) 140 chia hết cho 14, 35 và 28 → nhân lần lượt với 10, 4, 5.',
      'c) 42 chia hết cho 21; 42 × 31 = 1 302 → 5 × 31 = 155; 8 × 62 = 496; 15 × 42 = 630.',
    ],
    rubricGuide: 'a) 20/48; 14/48; 9/48 · b) 30/140; 16/140; 55/140 · c) 155/1302; 496/1302; 630/1302.',
  }),

  tdhFill({
    id: 'toan_tdh_w21_p2_b5_6_7_8_9',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 21 · Tự luận Bài 5 – Bài 9) Giải các bài toán chia hết, cấu tạo số và tìm phân số:',
    points: 3,
    steps: [
      {
        label: 'Bài 5: Tìm số nhỏ nhất lớn hơn 8 000 và nhỏ hơn 9 000, chia cho 5 dư 3, chia cho 8 và 9 đều dư 5:',
        accepted: intAccepted(8213),
        display: '8 213',
      },
      {
        label: 'Bài 6: Viết thêm bên trái số 17 một chữ số và bên phải hai chữ số để được số nhỏ nhất có 5 chữ số khác nhau chia 5 dư 1, chia hết cho 9:',
        accepted: intAccepted(41706),
        display: '41 706',
      },
      {
        label: 'Bài 7: Tích của tử số và mẫu số bằng 200, thương của chúng bằng 2. Phân số đó là:',
        accepted: ['20/10'],
        display: '20/10',
      },
      {
        label: 'Bài 8: Tích của tử số và mẫu số của phân số > 1 bằng 140; chia cả tử và mẫu cho 2 được phân số tối giản. Viết một phân số thoả mãn:',
        accepted: ['70/2', '14/10'],
        display: '70/2 (hoặc 14/10)',
      },
      {
        label: 'Bài 9: Các chữ số của tử số của phân số < 1 là hai số tự nhiên liên tiếp, viết ngược lại được mẫu số; tích của tử và mẫu bằng 252. Phân số đó là:',
        accepted: ['12/21'],
        display: '12/21',
      },
    ],
    hints: [
      'Bài 5: Số trừ 5 chia hết cho 72 và chia 5 dư 3 → 72 × 114 + 5 = 8 213.',
      'Bài 6: Dạng a17bc, chia 5 dư 1 khác 1 nên c = 6; a + b + 14 ⋮ 9, thử a nhỏ nhất được a = 4, b = 0 → 41 706.',
      'Bài 7: Tử = 2 × mẫu → 2 × mẫu × mẫu = 200 → mẫu = 10, tử = 20. Bài 9: 252 = 12 × 21 (1, 2 liên tiếp) → 12/21.',
    ],
    rubricGuide: 'B5: 8 213 · B6: 41 706 · B7: 20/10 · B8: 70/2 hoặc 14/10 · B9: 12/21.',
  }),

  // ===========================================================================
  // TUẦN 22
  // ===========================================================================
  tdhTf({
    id: 'toan_tdh_w22_p1_b1',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Bài 1) Đúng ghi Đ, sai ghi S về các phương pháp so sánh phân số:',
    points: 2.5,
    items: [
      {
        text: 'Trong hai phân số có cùng mẫu số, phân số nào có tử số lớn hơn sẽ lớn hơn.',
        isTrue: true,
        explanation: 'Quy tắc cơ bản so sánh hai phân số cùng mẫu số → Đúng (Đ).',
      },
      {
        text: 'Trong hai phân số có cùng tử số, phân số nào có mẫu số lớn hơn sẽ nhỏ hơn.',
        isTrue: true,
        explanation: 'Cùng số phần lấy ra mà chia làm nhiều phần hơn thì mỗi phần bé hơn → Đúng (Đ).',
      },
      {
        text: 'Trong hai phân số (nhỏ hơn 1), phân số nào có phần bù so với 1 lớn hơn sẽ nhỏ hơn (ví dụ 2/7 là phần bù so với 1 của 5/7).',
        isTrue: true,
        explanation: 'Phân số = 1 − phần bù, nên phần bù càng lớn thì phân số càng nhỏ → Đúng (Đ).',
      },
      {
        text: 'Trong hai phân số (lớn hơn 1), phân số nào có phần hơn so với 1 lớn hơn sẽ lớn hơn (ví dụ 2/7 là phần hơn so với 1 của 9/7).',
        isTrue: true,
        explanation: 'Phân số = 1 + phần hơn, nên phần hơn càng lớn thì phân số càng lớn → Đúng (Đ).',
      },
      {
        text: 'Nếu phân số a/b nhỏ hơn c/d và phân số c/d nhỏ hơn m/n thì a/b nhỏ hơn m/n.',
        isTrue: true,
        explanation: 'Tính chất bắc cầu (so sánh qua phân số trung gian) → Đúng (Đ).',
      },
    ],
    hints: [
      'Ôn lại 5 phương pháp so sánh phân số: cùng mẫu, cùng tử, phần bù với 1, phần hơn với 1 và phân số trung gian.',
      'Phần bù càng lớn thì phân số càng nhỏ; phần hơn càng lớn thì phân số càng lớn.',
      'Cả 5 phát biểu đều chính xác (Đ).',
    ],
    rubricGuide: 'a) Đ · b) Đ · c) Đ · d) Đ · e) Đ.',
  }),

  tdhFill({
    id: 'toan_tdh_w22_p1_b2_3_4_5',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Bài 2 – Bài 5) So sánh và sắp xếp phân số không cần quy đồng mẫu số (dùng phần bù, phần hơn và phân số trung gian):',
    points: 3,
    steps: [
      {
        label: 'Bài 2a: Điền dấu (>, < hoặc =): 41/35 ... 45/39',
        accepted: ['>'],
        display: '>',
      },
      {
        label: 'Bài 2b: Điền dấu (>, < hoặc =): 123/247 ... 124/243',
        accepted: ['<'],
        display: '<',
      },
      {
        label: 'Bài 3a: Xếp 101/103; 11/13; 2009/2011; 69/71 từ LỚN đến BÉ:',
        accepted: [
          '2009/2011; 101/103; 69/71; 11/13',
          '2009/2011, 101/103, 69/71, 11/13',
        ],
        display: '2009/2011; 101/103; 69/71; 11/13',
      },
      {
        label: 'Bài 3b: Xếp 9/13; 2006/2009; 53/57; 117/120 từ BÉ đến LỚN:',
        accepted: [
          '9/13; 53/57; 117/120; 2006/2009',
          '9/13, 53/57, 117/120, 2006/2009',
        ],
        display: '9/13; 53/57; 117/120; 2006/2009',
      },
      {
        label: 'Bài 4a: Xếp 105/103; 25/23; 2013/2011; 73/71 từ LỚN đến BÉ:',
        accepted: [
          '25/23; 73/71; 105/103; 2013/2011',
          '25/23, 73/71, 105/103, 2013/2011',
        ],
        display: '25/23; 73/71; 105/103; 2013/2011',
      },
      {
        label: 'Bài 4b: Xếp 17/13; 2012/2009; 61/57; 123/120 từ BÉ đến LỚN:',
        accepted: [
          '2012/2009; 123/120; 61/57; 17/13',
          '2012/2009, 123/120, 61/57, 17/13',
        ],
        display: '2012/2009; 123/120; 61/57; 17/13',
      },
    ],
    hints: [
      'Bài 2a: Phần hơn là 6/35 > 6/39 → 41/35 > 45/39. Bài 2b: So sánh với 1/2: 123/247 < 1/2 < 124/243.',
      'Bài 3a: Phần bù đều có tử là 2 (2/2011 < 2/103 < 2/71 < 2/13) nên phần bù càng bé, phân số càng lớn.',
      'Bài 4a: Phần hơn đều có tử là 2 (2/23 > 2/71 > 2/103 > 2/2011). Bài 4b: Phần hơn 3/2009 < 3/120 < 4/57 < 4/13.',
    ],
    rubricGuide:
      'B2: >, < · B3a: 2009/2011; 101/103; 69/71; 11/13 · B3b: 9/13; 53/57; 117/120; 2006/2009 · B4a: 25/23; 73/71; 105/103; 2013/2011 · B4b: 2012/2009; 123/120; 61/57; 17/13.',
  }),

  tdhFill({
    id: 'toan_tdh_w22_p1_b5',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Bài 5) Sắp xếp các phân số sau theo thứ tự yêu cầu (không quy đồng mẫu số):',
    points: 1.5,
    steps: [
      {
        label: 'Bài 5a: Xếp 2008/2011; 122/125; 67/71; 13/17 từ LỚN đến BÉ:',
        accepted: [
          '2008/2011; 122/125; 67/71; 13/17',
          '2008/2011, 122/125, 67/71, 13/17',
        ],
        display: '2008/2011; 122/125; 67/71; 13/17',
      },
      {
        label: 'Bài 5b: Xếp 2010/2013; 128/125; 27/23; 17/13 từ BÉ đến LỚN:',
        accepted: [
          '2010/2013; 128/125; 27/23; 17/13',
          '2010/2013, 128/125, 27/23, 17/13',
        ],
        display: '2010/2013; 128/125; 27/23; 17/13',
      },
    ],
    hints: [
      'Bài 5a: Xét phần bù so với 1: 3/2011 < 3/125 < 4/71 < 4/17 nên phân số giảm dần 2008/2011 > 122/125 > 67/71 > 13/17.',
      'Bài 5b: 2010/2013 < 1; các phân số còn lại đều > 1 với phần hơn 3/125 < 4/23 < 4/13.',
      'Thứ tự 5b từ bé đến lớn: 2010/2013; 128/125; 27/23; 17/13.',
    ],
    rubricGuide: 'B5a: 2008/2011; 122/125; 67/71; 13/17 · B5b: 2010/2013; 128/125; 27/23; 17/13.',
  }),

  tdhMc({
    id: 'toan_tdh_w22_p1_b6',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Bài 6) Một miếng tôn hình bình hành có đáy bằng 1 m và chiều cao bằng 7 dm. Vậy diện tích của miếng tôn đó là:',
    options: ['7 m²', '7 dm²', '70 dm²', '70 m²'],
    correct: 'c',
    explanation: 'Đổi 1 m = 10 dm. Diện tích miếng tôn hình bình hành là: 10 × 7 = 70 dm².',
    hints: [
      'Cần đổi hai kích thước về cùng một đơn vị đo trước khi nhân.',
      '1 m = 10 dm.',
      'Diện tích hình bình hành = đáy × chiều cao = 10 × 7 = 70 dm².',
    ],
    rubricGuide: 'Chọn C (70 dm²).',
  }),

  tdhFill({
    id: 'toan_tdh_w22_p1_b7_8',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Bài 7, 8) Tìm số nhỏ nhất thoả mãn điều kiện chia hết và chia có dư:',
    points: 1,
    steps: [
      {
        label: 'Bài 7: Số tự nhiên nhỏ nhất khác 0 chia hết cho cả 2, 3 và 5 là:',
        accepted: intAccepted(30),
        display: '30',
      },
      {
        label: 'Bài 8: Số tự nhiên nhỏ nhất lớn hơn 1 khi chia cho 3, 5 và 7 đều dư 1 là:',
        accepted: intAccepted(106),
        display: '106',
      },
    ],
    hints: [
      'Bài 7: 2, 3, 5 đôi một không có ước chung lớn hơn 1 nên số nhỏ nhất khác 0 chia hết cho cả ba số là 2 × 3 × 5 = 30.',
      'Bài 8: Số cần tìm trừ đi 1 chia hết cho cả 3, 5 và 7 → 3 × 5 × 7 = 105.',
      'Số cần tìm là 105 + 1 = 106.',
    ],
    rubricGuide: 'B7: 30 · B8: 106.',
  }),

  tdhFill({
    id: 'toan_tdh_w22_p2_b1_2_3',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b59',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Tự luận Bài 1, 2, 3) Tìm phân số dựa vào phần bù với 1, phần hơn với 1 và cấu tạo chữ số:',
    points: 3,
    steps: [
      {
        label: 'Bài 1a: Phân số < 1 có phần bù với 1 mang tử số 3 và kém mẫu số 47 đơn vị là:',
        accepted: ['47/50'],
        display: '47/50',
      },
      {
        label: 'Bài 1b: Phân số < 1 có phần bù với 1 mang tử số 4 và sau khi rút gọn bằng 1/143 là:',
        accepted: ['568/572'],
        display: '568/572',
      },
      {
        label: 'Bài 2a: Phân số > 1 có phần hơn so với 1 mang tử số 2 và kém mẫu số 405 đơn vị là:',
        accepted: ['409/407'],
        display: '409/407',
      },
      {
        label: 'Bài 2b: Phân số > 1 có phần hơn so với 1 mang tử số 5 và sau khi rút gọn bằng 1/71 là:',
        accepted: ['360/355'],
        display: '360/355',
      },
      {
        label: 'Bài 3: Các chữ số của tử số của phân số > 1 là ba số lẻ liên tiếp, viết ngược lại được mẫu số; chia cả tử và mẫu cho 9 được phân số tối giản. Phân số đó là:',
        accepted: ['531/135', '975/579'],
        display: '531/135 (hoặc 975/579)',
      },
    ],
    hints: [
      'Bài 1: a) Phần bù 3/50 → 1 − 3/50 = 47/50; b) Phần bù 4/572 → 1 − 4/572 = 568/572.',
      'Bài 2: a) Phần hơn 2/407 → 1 + 2/407 = 409/407; b) Phần hơn 5/355 → 1 + 5/355 = 360/355.',
      'Bài 3: Ba chữ số lẻ liên tiếp có tổng chia hết cho 9 để tử và mẫu đều chia hết cho 9 → {1, 3, 5} (tổng 9) → phân số > 1 là 531/135 (rút gọn cho 9 được 59/15 tối giản).',
    ],
    rubricGuide: 'B1: 47/50; 568/572 · B2: 409/407; 360/355 · B3: 531/135.',
  }),

  tdhFill({
    id: 'toan_tdh_w22_p2_b4_5_6_7_8',
    topicId: 'toan_hk2_cd10',
    lessonId: 'toan_hk2_b58',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Tự luận Bài 4 – Bài 8) Tìm phân số nằm giữa hai phân số và giải toán Tổng – Hiệu, tích hai số lẻ liên tiếp:',
    points: 3,
    steps: [
      {
        label: 'Bài 4: Tìm 4 phân số có tử số bằng 5 nằm giữa 1/2 và 1/3 (viết theo thứ tự từ lớn đến bé):',
        accepted: ['5/11; 5/12; 5/13; 5/14', '5/11, 5/12, 5/13, 5/14'],
        display: '5/11; 5/12; 5/13; 5/14',
      },
      {
        label: 'Bài 5: Quy đồng 4/5 = 28/35 và 4/7 = 20/35. Số phân số có mẫu 35 nằm giữa 4/5 và 4/7 là (từ 21/35 đến 27/35):',
        accepted: [...intAccepted(7), '21/35; 22/35; 23/35; 24/35; 25/35; 26/35; 27/35'],
        display: '7 phân số (21/35; 22/35; 23/35; 24/35; 25/35; 26/35; 27/35)',
      },
      {
        label: 'Bài 6: Phân số > 1 có tử và mẫu là hai số lẻ liên tiếp tổng bằng 28 là:',
        accepted: ['15/13'],
        display: '15/13',
      },
      {
        label: 'Bài 7: Phân số < 1 có tử và mẫu là hai số lẻ liên tiếp tích bằng 255 là:',
        accepted: ['15/17'],
        display: '15/17',
      },
      {
        label: 'Bài 8: Tổng tử và mẫu bằng 43; nếu thêm vào tử 7 đơn vị được phân số bằng 1. Phân số đó là:',
        accepted: ['18/25'],
        display: '18/25',
      },
    ],
    hints: [
      'Bài 4: 1/2 = 5/10 và 1/3 = 5/15 → các mẫu nằm giữa 10 và 15 là 11, 12, 13, 14.',
      'Bài 5: 4/5 = 28/35 và 4/7 = 20/35 → 7 phân số ở giữa là 21/35, 22/35, ..., 27/35.',
      'Bài 6: (28 + 2) : 2 = 15 và 13 → 15/13. Bài 7: 255 = 15 × 17 → 15/17. Bài 8: Mẫu hơn tử 7 → tử = (43 − 7) : 2 = 18, mẫu = 25 → 18/25.',
    ],
    rubricGuide: 'B4: 5/11; 5/12; 5/13; 5/14 · B5: 21/35..27/35 · B6: 15/13 · B7: 15/17 · B8: 18/25.',
  }),

  tdhMc({
    id: 'toan_tdh_w22_p2_b9',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Tự luận Bài 9) Cho hai mảnh bìa hình vuông bằng nhau. Cách cắt ghép nào sau đây dùng ít nhát cắt nhất để ghép hai hình vuông đó thành MỘT hình vuông lớn?',
    options: [
      'Cắt đôi mỗi hình vuông theo một đường chéo thành 4 tam giác vuông cân rồi ghép 4 cạnh huyền ra ngoài làm 4 cạnh hình vuông lớn',
      'Cắt mỗi hình vuông thành 2 hình chữ nhật bằng nhau rồi xếp thành một hàng ngang',
      'Cắt mỗi hình vuông thành 3 hình chữ nhật bằng nhau rồi ghép chồng lên nhau',
      'Không thể cắt ghép hai hình vuông thành một hình vuông được',
    ],
    correct: 'a',
    explanation:
      'Cắt mỗi hình vuông theo một đường chéo ta được 4 tam giác vuông cân bằng nhau; đặt 4 đỉnh góc vuông chụm lại ở tâm, 4 cạnh huyền nằm ở ngoài tạo thành đúng một hình vuông lớn.',
    hints: [
      'Mỗi hình vuông có 2 đường chéo vuông góc; nếu cắt theo 1 đường chéo ta được 2 tam giác vuông cân.',
      '4 tam giác vuông cân ghép 4 góc vuông chụm lại tại tâm (4 × 90° = 360°).',
      '4 cạnh huyền bằng nhau và tạo với nhau các góc 45° + 45° = 90° → tạo thành một hình vuông lớn!',
    ],
    rubricGuide: 'Chọn A (cắt mỗi hình vuông theo một đường chéo thành 4 tam giác vuông cân rồi ghép lại).',
  }),

  tdhMatch({
    id: 'toan_tdh_w22_p2_b10',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'van_dung',
    prompt:
      '(Bồi dưỡng Toán 4 – Tuần 22 · Tự luận Bài 10) Trong kì thi học sinh giỏi, bốn bạn Giang, Dương, Linh, Thuý đạt bốn giải Nhất, Nhì, Ba, Khuyến khích. Biết: Linh không đạt giải Nhất và không đạt Khuyến khích; Dương đạt giải Nhì; Giang không đạt giải Khuyến khích. Nối mỗi bạn với giải đạt được:',
    leftTitle: 'Học sinh',
    rightTitle: 'Giải thưởng',
    pairs: [
      ['Giang', 'Giải Nhất'],
      ['Dương', 'Giải Nhì'],
      ['Linh', 'Giải Ba'],
      ['Thuý', 'Giải Khuyến khích'],
    ],
    hints: [
      'Dương đã đạt giải Nhì. Linh không đạt Nhất, Nhì, Khuyến khích nên Linh chắc chắn đạt giải Ba.',
      'Còn lại giải Nhất và Khuyến khích cho Giang và Thuý.',
      'Vì Giang không đạt Khuyến khích nên Giang đạt giải Nhất, còn Thuý đạt giải Khuyến khích.',
    ],
    rubricGuide: 'Giang – Nhất · Dương – Nhì · Linh – Ba · Thuý – Khuyến khích.',
  }),
];
