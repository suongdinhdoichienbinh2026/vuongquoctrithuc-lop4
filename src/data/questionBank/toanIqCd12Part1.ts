import { Question } from '../../types/curriculum';
import { iqDivRemAccepted, iqFill, iqIntAccepted } from './toanIqHelpers';

const L_LT = 'toan_iq_cd12_lt';

/**
 * Chuyên đề 12: Phép chia – Số dư — Phần A: Lý thuyết & Bài tập minh họa (BTMH 1 → BTMH 26)
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD12_PART1_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd12_lt_btmh1',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 1 (tr. 1)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 1: Thực hiện phép chia nhẩm và biểu diễn phép chia có dư cho các số sau:',
    expression: '27 000 : 9   |   234 : 7   |   998 : 9',
    steps: [
      { label: '27 000 : 9 =', placeholder: 'Nhập thương', displayAnswer: '3000', acceptedAnswers: iqIntAccepted(3000) },
      { label: '234 : 7 (thương dư số dư)', placeholder: 'VD: 33 dư 3', displayAnswer: '33 dư 3', acceptedAnswers: iqDivRemAccepted(33, 3) },
      { label: '998 : 9 (thương dư số dư)', placeholder: 'VD: 110 dư 8', displayAnswer: '110 dư 8', acceptedAnswers: iqDivRemAccepted(110, 8) },
    ],
    hints: {
      step1: 'Lấy 27 : 9 = 3 rồi viết thêm 3 chữ số 0 vào tận cùng.',
      step2: 'Dùng công thức: Số bị chia = Số chia × Thương + Số dư (số dư < số chia).',
      step3: '27 000 : 9 = 3000; 234 = 7 × 33 + 3; 998 = 9 × 110 + 8.',
    },
    rubricGuide: '27 000 : 9 = 3000.\n234 : 7 = 33 dư 3 (vì 7 × 33 + 3 = 234).\n998 : 9 = 110 dư 8 (vì 9 × 110 + 8 = 998).',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh2',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 2 (tr. 1–2)',
    difficulty: 'van_dung',
    prompt: 'Bài tập minh họa 2: Một phép chia có số bị chia bằng 59, thương bằng 9 và số dư là số dư lớn nhất có thể. Tìm số chia của phép chia đó.',
    expression: 'Số bị chia = 59;  Thương = 9;  Số dư = Số chia − 1',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '6', acceptedAnswers: iqIntAccepted(6) }],
    hints: {
      step1: 'Thêm 1 đơn vị vào số bị chia để phép chia trở thành phép chia hết và thương tăng thêm 1.',
      step2: 'Số bị chia mới: 59 + 1 = 60; thương mới: 9 + 1 = 10.',
      step3: 'Số chia = 60 : 10 = 6 (kiểm tra: 59 : 6 = 9 dư 5).',
    },
    rubricGuide: 'Thêm 1 vào số bị chia được 59 + 1 = 60; thương tăng thêm 1 thành 9 + 1 = 10.\nSố chia là: 60 : 10 = 6. Thử lại: 59 : 6 = 9 dư 5.\nĐáp số: 6.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh3',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 3 (tr. 2)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 3:\na) Tính nhanh (45 × 2) : (9 × 2) và (45 : 9) : (9 : 9).\nb) Một phép chia có thương bằng 18. Nếu gấp cả số bị chia và số chia lên 4 lần thì thương mới bằng bao nhiêu?',
    expression: 'Cùng nhân hoặc chia số bị chia và số chia với cùng một số (> 0) thì thương không đổi',
    steps: [
      { label: 'a) Giá trị (45 × 2) : (9 × 2) =', placeholder: 'Nhập số', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5) },
      { label: 'b) Thương mới là', placeholder: 'Nhập số', displayAnswer: '18', acceptedAnswers: iqIntAccepted(18) },
    ],
    hints: {
      step1: 'Cùng nhân/chia cả số bị chia và số chia cho cùng một số thì thương giữ nguyên.',
      step2: 'a) 45 : 9 = 5; b) Thương mới vẫn là 18.',
      step3: 'a) 5; b) 18.',
    },
    rubricGuide: 'a) (45 × 2) : (9 × 2) = 45 : 9 = 5; (45 : 9) : (9 : 9) = 5.\nb) Thương mới không đổi, vẫn là 18.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh4',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 4 (tr. 2)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 4: Biết 47 : 5 = 9 dư 2 và 58 : 8 = 7 dư 2. Tìm kết quả khi cùng gấp hoặc giảm số bị chia và số chia:',
    expression: '(47 × 2) : (5 × 2)   |   (58 : 2) : (8 : 2)',
    steps: [
      { label: '(47 × 2) : (5 × 2) =', placeholder: 'VD: 9 dư 4', displayAnswer: '9 dư 4', acceptedAnswers: iqDivRemAccepted(9, 4) },
      { label: '(58 : 2) : (8 : 2) =', placeholder: 'VD: 7 dư 1', displayAnswer: '7 dư 1', acceptedAnswers: iqDivRemAccepted(7, 1) },
    ],
    hints: {
      step1: 'Cùng nhân hoặc chia cả số bị chia và số chia cho k lần thì thương giữ nguyên, còn số dư cũng nhân hoặc chia cho k.',
      step2: 'Dư mới lần lượt là 2 × 2 = 4 và 2 : 2 = 1.',
      step3: '9 dư 4 và 7 dư 1.',
    },
    rubricGuide: '(47 × 2) : (5 × 2) = 9 dư 4.\n(58 : 2) : (8 : 2) = 7 dư 1.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh5',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 5 (tr. 2)',
    difficulty: 'van_dung',
    prompt: 'Bài tập minh họa 5: Nam thực hiện một phép chia có số dư lớn nhất có thể. Sau khi gấp cả số bị chia và số chia lên 3 lần, phép chia mới có thương là 12 và số dư là 24. Tìm số bị chia và số chia ban đầu.',
    expression: 'Gấp 3 lần ⇒ thương vẫn là 12; số dư cũ = 24 : 3',
    steps: [
      { label: 'Số bị chia ban đầu là', placeholder: 'Nhập số', displayAnswer: '116', acceptedAnswers: iqIntAccepted(116) },
      { label: 'Số chia ban đầu là', placeholder: 'Nhập số', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9) },
    ],
    hints: {
      step1: 'Thương ban đầu là 12; số dư ban đầu là 24 : 3 = 8.',
      step2: 'Vì 8 là số dư lớn nhất nên số chia ban đầu là 8 + 1 = 9.',
      step3: 'Số bị chia ban đầu là 12 × 9 + 8 = 116 (phép chia: 116 : 9 = 12 dư 8).',
    },
    rubricGuide: 'Thương ban đầu là 12; số dư ban đầu là: 24 : 3 = 8.\nSố chia ban đầu là: 8 + 1 = 9.\nSố bị chia ban đầu là: 12 × 9 + 8 = 116.\nPhép chia ban đầu: 116 : 9 = 12 dư 8 (lưu ý: dòng kết luận tr. 2 tài liệu gốc in nhầm vị trí 9 và 12).',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh6',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 6 (tr. 2–3)',
    difficulty: 'nang_cao',
    image: 'cd12_btmh6_so_do_ghe.svg',
    imageCaption: 'Sơ đồ đoạn thẳng minh họa khi gấp đôi lượng ghế và năng suất của người thứ nhất',
    prompt: 'Bài tập minh họa 6: Hai thợ mộc cùng bắt đầu đóng ghế cùng một ngày. Người thứ nhất nhận 26 cái ghế và mỗi ngày đóng 4 cái; người thứ hai nhận 34 cái ghế và mỗi ngày đóng 5 cái. Hỏi sau mấy ngày thì số ghế còn lại của người thứ nhất bằng 1/2 số ghế còn lại của người thứ hai?',
    expression: 'Gấp đôi người (1): 52 cái ghế, 8 cái/ngày ⇒ số ghế còn lại bằng người (2)',
    steps: [{ label: 'Số ngày cần làm (ngày)', placeholder: 'Nhập số ngày', displayAnswer: '6', acceptedAnswers: iqIntAccepted(6, 'ngày') }],
    hints: {
      step1: 'Gấp đôi số ghế và năng suất của người thứ nhất: 26 × 2 = 52 (cái), 4 × 2 = 8 (cái/ngày).',
      step2: 'Hiệu số ghế: 52 − 34 = 18 (cái); hiệu năng suất mỗi ngày: 8 − 5 = 3 (cái).',
      step3: 'Số ngày = 18 : 3 = 6 (ngày).',
    },
    rubricGuide: 'Gấp đôi phần của người thứ nhất: 26 × 2 = 52 (cái), mỗi ngày 4 × 2 = 8 (cái) thì số ghế còn lại của hai người bằng nhau.\nChênh lệch số ghế: 52 − 34 = 18 (cái); mỗi ngày chênh: 8 − 5 = 3 (cái).\nSố ngày là: 18 : 3 = 6 (ngày). Thử lại: 26 − 4 × 6 = 2; 34 − 5 × 6 = 4.\nĐáp số: 6 ngày.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh7a',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 7a (tr. 3)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 7a: Từ 36 : 4 = 9 và 36 : 3 = 12, hãy tính nhanh các biểu thức sau:',
    expression: '(36 × 2) : 4   |   (36 : 2) : 3',
    steps: [
      { label: '(36 × 2) : 4 =', placeholder: 'Nhập số', displayAnswer: '18', acceptedAnswers: iqIntAccepted(18) },
      { label: '(36 : 2) : 3 =', placeholder: 'Nhập số', displayAnswer: '6', acceptedAnswers: iqIntAccepted(6) },
    ],
    hints: {
      step1: 'Giữ nguyên số chia: số bị chia gấp/giảm mấy lần thì thương gấp/giảm bấy nhiêu lần.',
      step2: '9 × 2 = 18 và 12 : 2 = 6.',
      step3: '18 và 6.',
    },
    rubricGuide: '(36 × 2) : 4 = 9 × 2 = 18.\n(36 : 2) : 3 = 12 : 2 = 6.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh7b',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 7b (tr. 3)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 7b: Một phép chia có thương là 70. Nếu gấp số bị chia lên 2 lần và giữ nguyên số chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 70 × 2',
    steps: [{ label: 'Thương mới là', placeholder: 'Nhập số', displayAnswer: '140', acceptedAnswers: iqIntAccepted(140) }],
    hints: {
      step1: 'Số bị chia gấp 2 lần thì thương gấp 2 lần.',
      step2: 'Tính 70 × 2.',
      step3: 'Đáp số: 140.',
    },
    rubricGuide: 'Thương mới là: 70 × 2 = 140.\nĐáp số: 140.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh7c',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 7c (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 7c: Một phép chia có thương là 70. Nếu giảm số bị chia đi 2 lần và giữ nguyên số chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 70 : 2',
    steps: [{ label: 'Thương mới là', placeholder: 'Nhập số', displayAnswer: '35', acceptedAnswers: iqIntAccepted(35) }],
    hints: {
      step1: 'Số bị chia giảm 2 lần thì thương giảm 2 lần.',
      step2: 'Tính 70 : 2.',
      step3: 'Đáp số: 35.',
    },
    rubricGuide: 'Thương mới là: 70 : 2 = 35.\nĐáp số: 35.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh8',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 8 (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 8: Biết 36 : 9 = 4. Áp dụng quy tắc giữ nguyên số bị chia và thay đổi số chia, hãy tính:',
    expression: '36 : (9 × 2)   |   36 : (9 : 3)',
    steps: [
      { label: '36 : (9 × 2) =', placeholder: 'Nhập số', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2) },
      { label: '36 : (9 : 3) =', placeholder: 'Nhập số', displayAnswer: '12', acceptedAnswers: iqIntAccepted(12) },
    ],
    hints: {
      step1: 'Gấp số chia 2 lần thì thương giảm 2 lần; giảm số chia 3 lần thì thương tăng 3 lần.',
      step2: '4 : 2 = 2 và 4 × 3 = 12.',
      step3: '2 và 12.',
    },
    rubricGuide: '36 : (9 × 2) = 4 : 2 = 2.\n36 : (9 : 3) = 4 × 3 = 12.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh9',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 9 (tr. 4)',
    difficulty: 'van_dung',
    prompt: 'Bài tập minh họa 9: Trong một phép chia, thương bằng 1/6 số bị chia và số chia nhỏ hơn thương 18 đơn vị. Tìm số bị chia.',
    expression: 'Thương = 1/6 số bị chia ⇒ Số chia = 6',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '144', acceptedAnswers: iqIntAccepted(144) }],
    hints: {
      step1: 'Thương bằng 1/6 số bị chia nên số bị chia gấp 6 lần thương ⇒ Số chia = 6.',
      step2: 'Thương = 6 + 18 = 24.',
      step3: 'Số bị chia = 24 × 6 = 144.',
    },
    rubricGuide: 'Số chia là 6; thương là: 18 + 6 = 24.\nSố bị chia là: 24 × 6 = 144.\nĐáp số: 144.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh10',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 10 (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 10: Trong một phép chia hết, số bị chia gấp 8 lần thương. Tìm số chia.',
    expression: 'Số bị chia : Thương = Số chia',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8) }],
    hints: {
      step1: 'Số bị chia gấp thương một số lần đúng bằng số chia.',
      step2: 'Vậy số chia bằng 8.',
      step3: 'Đáp số: 8.',
    },
    rubricGuide: 'Vì số bị chia gấp 8 lần thương nên số chia là 8.\nĐáp số: 8.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh11a',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 11a (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 11a: Phép chia hết có thương là 20. Giảm số chia đi 4 lần và giữ nguyên số bị chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 20 × 4',
    steps: [{ label: 'Thương mới là', placeholder: 'Nhập số', displayAnswer: '80', acceptedAnswers: iqIntAccepted(80) }],
    hints: {
      step1: 'Giảm số chia 4 lần thì thương tăng 4 lần.',
      step2: 'Tính 20 × 4.',
      step3: 'Đáp số: 80.',
    },
    rubricGuide: 'Thương mới là: 20 × 4 = 80.\nĐáp số: 80.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh11b',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 11b (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 11b: Phép chia hết có thương là 20. Tăng số chia lên 4 lần và giữ nguyên số bị chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 20 : 4',
    steps: [{ label: 'Thương mới là', placeholder: 'Nhập số', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5) }],
    hints: {
      step1: 'Tăng số chia 4 lần thì thương giảm 4 lần.',
      step2: 'Tính 20 : 4.',
      step3: 'Đáp số: 5.',
    },
    rubricGuide: 'Thương mới là: 20 : 4 = 5.\nĐáp số: 5.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh12',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 12 (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 12: Tìm số dư lớn nhất có thể có trong phép chia một số tự nhiên cho 7.',
    expression: 'Số dư lớn nhất = 7 − 1',
    steps: [{ label: 'Số dư lớn nhất là', placeholder: 'Nhập số', displayAnswer: '6', acceptedAnswers: iqIntAccepted(6) }],
    hints: {
      step1: 'Số dư lớn nhất kém số chia 1 đơn vị.',
      step2: 'Tính 7 − 1.',
      step3: 'Đáp số: 6.',
    },
    rubricGuide: 'Số dư lớn nhất khi chia cho 7 là: 7 − 1 = 6.\nĐáp số: 6.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh13',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 13 (tr. 4)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 13: Trong phép chia hai số tự nhiên có số dư bằng 4, tìm số chia bé nhất có thể.',
    expression: 'Số chia bé nhất = 4 + 1',
    steps: [{ label: 'Số chia bé nhất là', placeholder: 'Nhập số', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5) }],
    hints: {
      step1: 'Số chia luôn lớn hơn số dư ít nhất 1 đơn vị.',
      step2: 'Tính 4 + 1.',
      step3: 'Đáp số: 5.',
    },
    rubricGuide: 'Số chia bé nhất có thể là: 4 + 1 = 5.\nĐáp số: 5.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh14',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 14 (tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 14: Trong một phép chia có thương là 3, số dư là 4 (với số chia lớn hơn 12). Nếu gấp số bị chia lên 3 lần và giữ nguyên số chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 3 × 3',
    steps: [{ label: 'Thương mới là', placeholder: 'Nhập số', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9) }],
    hints: {
      step1: 'Với số chia lớn hơn 4 × 3 = 12, tăng số bị chia 3 lần làm thương tăng 3 lần.',
      step2: 'Tính 3 × 3.',
      step3: 'Đáp số: 9.',
    },
    rubricGuide: 'Thương mới là: 3 × 3 = 9 (điều kiện để 3 lần số dư không vượt quá số chia là số chia > 12).\nĐáp số: 9.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh15',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 15 (tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 15: Theo quy tắc ở mục Lý thuyết (tr. 5), một phép chia có thương là 12, số dư là 3. Nếu giảm phần chia hết của số bị chia đi 4 lần thì thương mới và số dư mới là bao nhiêu?',
    expression: '12 : 4 = 3;  số dư giữ là 3',
    steps: [{ label: 'Thương mới và số dư mới (ghi: thương dư số dư)', placeholder: 'VD: 3 dư 3', displayAnswer: '3 dư 3', acceptedAnswers: iqDivRemAccepted(3, 3) }],
    hints: {
      step1: 'Thương giảm 4 lần: 12 : 4 = 3.',
      step2: 'Số dư theo quy tắc bài học giữ là 3.',
      step3: 'Đáp số: 3 dư 3.',
    },
    rubricGuide: 'Thương mới là: 12 : 4 = 3, số dư là 3 ⇒ 3 dư 3.\nĐáp số: 3 dư 3.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh16',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 16 (tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 16: Phép chia có số chia là 5, số dư là 3. Phải bớt số bị chia ít nhất bao nhiêu đơn vị để được phép chia hết và thương không đổi?',
    expression: 'Cần bớt ít nhất = Số dư',
    steps: [{ label: 'Cần bớt ít nhất (đơn vị)', placeholder: 'Nhập số', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3, 'đơn vị') }],
    hints: {
      step1: 'Bớt đi đúng bằng số dư thì thành phép chia hết và thương giữ nguyên.',
      step2: 'Số dư là 3.',
      step3: 'Đáp số: 3 đơn vị.',
    },
    rubricGuide: 'Phải bớt ở số bị chia ít nhất đúng bằng số dư là 3 đơn vị.\nĐáp số: 3 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh17',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 17 (tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 17: Phép chia có số chia là 5, số dư là 3. Để thành phép chia hết phải thêm vào số bị chia ít nhất bao nhiêu đơn vị?',
    expression: 'Cần thêm ít nhất = 5 − 3',
    steps: [{ label: 'Cần thêm ít nhất (đơn vị)', placeholder: 'Nhập số', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'đơn vị') }],
    hints: {
      step1: 'Thêm ít nhất bằng hiệu giữa số chia và số dư.',
      step2: 'Tính 5 − 3.',
      step3: 'Đáp số: 2 đơn vị.',
    },
    rubricGuide: 'Phải thêm vào số bị chia ít nhất: 5 − 3 = 2 (đơn vị).\nĐáp số: 2 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh18',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 18 (tr. 5)',
    difficulty: 'van_dung',
    prompt: 'Bài tập minh họa 18: Một phép chia có số chia là 5, thương là 2, số dư là 3. Muốn phép chia thành phép chia hết và thương tăng thêm 3 đơn vị thì phải thêm vào số bị chia bao nhiêu đơn vị?',
    expression: 'Số đơn vị cần thêm = 5 × 3 − 3',
    steps: [{ label: 'Số bị chia cần tăng thêm (đơn vị)', placeholder: 'Nhập số', displayAnswer: '12', acceptedAnswers: iqIntAccepted(12, 'đơn vị') }],
    hints: {
      step1: 'Dùng công thức: Số chia × số đơn vị thương tăng − số dư = 5 × 3 − 3.',
      step2: 'Hoặc tính trực tiếp: SBC cũ = 13, SBC mới = 5 × 5 = 25 ⇒ tăng 25 − 13.',
      step3: 'Đáp số: 12 đơn vị.',
    },
    rubricGuide: 'Cách 1: 5 × 3 − 3 = 12 (đơn vị).\nCách 2: SBC cũ = 5 × 2 + 3 = 13; SBC mới = 5 × (2 + 3) = 25 ⇒ tăng 25 − 13 = 12 (đơn vị).\nĐáp số: 12 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh19',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 19 (tr. 6)',
    difficulty: 'van_dung',
    prompt: 'Bài tập minh họa 19: Một phép chia có số chia là 5, thương là 7, số dư là 3. Muốn phép chia thành phép chia hết và thương giảm đi 3 đơn vị thì phải bớt ở số bị chia bao nhiêu đơn vị?',
    expression: 'Số đơn vị cần bớt = 5 × 3 + 3',
    steps: [{ label: 'Số bị chia cần giảm đi (đơn vị)', placeholder: 'Nhập số', displayAnswer: '18', acceptedAnswers: iqIntAccepted(18, 'đơn vị') }],
    hints: {
      step1: 'Dùng công thức: Số chia × số đơn vị thương giảm + số dư = 5 × 3 + 3.',
      step2: 'Hoặc tính trực tiếp: SBC cũ = 38, SBC mới = 5 × 4 = 20 ⇒ bớt 38 − 20.',
      step3: 'Đáp số: 18 đơn vị.',
    },
    rubricGuide: 'Cách 1: 5 × 3 + 3 = 18 (đơn vị).\nCách 2: SBC cũ = 5 × 7 + 3 = 38; SBC mới = 5 × (7 − 3) = 20 ⇒ bớt 38 − 20 = 18 (đơn vị).\nĐáp số: 18 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh20',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 20 (tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 20: Tìm số bị chia trong phép chia có số chia bằng 6, thương bằng 34 và số dư là số dư lớn nhất có thể.',
    expression: 'Số dư = 5;  Số bị chia = 34 × 6 + 5',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '209', acceptedAnswers: iqIntAccepted(209) }],
    hints: {
      step1: 'Số dư lớn nhất là 6 − 1 = 5.',
      step2: 'Tính 34 × 6 + 5.',
      step3: 'Đáp số: 209.',
    },
    rubricGuide: 'Số dư lớn nhất là 5.\nSố bị chia là: 34 × 6 + 5 = 209.\nĐáp số: 209.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh21',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 21 (tr. 6)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 21: Tìm số chia biết số bị chia là số lớn nhất có hai chữ số, thương bằng 5 và số dư kém thương 1 đơn vị.',
    expression: 'Số bị chia = 99;  Số dư = 4;  Số chia = (99 − 4) : 5',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '19', acceptedAnswers: iqIntAccepted(19) }],
    hints: {
      step1: 'Số bị chia là 99; số dư là 5 − 1 = 4.',
      step2: 'Số chia = (99 − 4) : 5.',
      step3: 'Đáp số: 19.',
    },
    rubricGuide: 'Số bị chia là 99; số dư là 5 − 1 = 4.\nSố chia là: (99 − 4) : 5 = 19.\nĐáp số: 19.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh22',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 22 (tr. 7)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 22: Một số chia hết cho 6 được thương là 8. Lấy số đó chia cho 3 thì được thương bằng bao nhiêu?',
    expression: 'Số đó = 8 × 6;  Thương mới = 48 : 3',
    steps: [{ label: 'Thương khi chia cho 3 là', placeholder: 'Nhập số', displayAnswer: '16', acceptedAnswers: iqIntAccepted(16) }],
    hints: {
      step1: 'Số đó là 8 × 6 = 48.',
      step2: 'Chia 48 cho 3.',
      step3: 'Đáp số: 16.',
    },
    rubricGuide: 'Số ban đầu là: 8 × 6 = 48.\nChia số đó cho 3 được: 48 : 3 = 16.\nĐáp số: 16.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh23',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 23 (tr. 7)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 23: Phép chia có số dư bằng 8, số chia là số chia nhỏ nhất có thể, thương là số lớn nhất có hai chữ số. Tìm số bị chia.',
    expression: 'Số chia = 9;  Thương = 99;  Số bị chia = 99 × 9 + 8',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '899', acceptedAnswers: iqIntAccepted(899) }],
    hints: {
      step1: 'Số chia nhỏ nhất là 8 + 1 = 9; thương là 99.',
      step2: 'Tính 99 × 9 + 8.',
      step3: 'Đáp số: 899.',
    },
    rubricGuide: 'Số chia là 9; thương là 99.\nSố bị chia là: 99 × 9 + 8 = 899.\nĐáp số: 899.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh24',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 24 (tr. 7–8)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 24: Có 35 anh bộ đội cần qua sông. Mỗi chuyến đò chở tối đa 8 người kể cả bác lái đò. Hỏi cần chở mấy chuyến để đưa hết 35 anh bộ đội qua sông?',
    expression: 'Mỗi chuyến chở: 8 − 1 = 7 (bộ đội);  Số chuyến = 35 : 7',
    steps: [{ label: 'Số chuyến đò cần chở (chuyến)', placeholder: 'Nhập số chuyến', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5, 'chuyến') }],
    hints: {
      step1: 'Trừ bác lái đò, mỗi chuyến chở được 8 − 1 = 7 người.',
      step2: 'Tính 35 : 7.',
      step3: 'Đáp số: 5 chuyến.',
    },
    rubricGuide: 'Mỗi chuyến đò chở được số bộ đội là: 8 − 1 = 7 (người).\nSố chuyến đò cần chở là: 35 : 7 = 5 (chuyến).\nĐáp số: 5 chuyến.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh25',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 25 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 25: Lớp 3A có 8 bàn, mỗi bàn ngồi 4 học sinh. Nếu đổi sang bàn loại 2 chỗ ngồi thì cần kê ít nhất bao nhiêu bàn cho cả lớp?',
    expression: 'Tổng số học sinh = 8 × 4 = 32;  Số bàn = 32 : 2',
    steps: [{ label: 'Số bàn cần kê ít nhất (bàn)', placeholder: 'Nhập số bàn', displayAnswer: '16', acceptedAnswers: iqIntAccepted(16, 'bàn') }],
    hints: {
      step1: 'Số học sinh của lớp: 8 × 4 = 32 (bạn).',
      step2: 'Số bàn 2 chỗ ngồi: 32 : 2.',
      step3: 'Đáp số: 16 bàn.',
    },
    rubricGuide: 'Số học sinh lớp 3A là: 8 × 4 = 32 (học sinh).\nSố bàn 2 chỗ cần kê là: 32 : 2 = 16 (bàn).\nĐáp số: 16 bàn.',
  }),

  iqFill({
    id: 'toan_iq_cd12_lt_btmh26',
    lessonId: L_LT,
    sourceRef: 'Chuyên đề 12 – A. Lý thuyết, Bài tập minh họa 26 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 26: Mẹ mua 78 kg gạo và chia vào các túi, mỗi túi đựng được 8 kg. Hỏi mẹ cần ít nhất bao nhiêu túi để đựng hết số gạo đó?',
    expression: '78 : 8 = 9 (túi) dư 6 kg ⇒ 9 + 1 (túi)',
    steps: [{ label: 'Số túi cần ít nhất (túi)', placeholder: 'Nhập số túi', displayAnswer: '10', acceptedAnswers: iqIntAccepted(10, 'túi') }],
    hints: {
      step1: 'Chia 78 : 8 = 9 (túi) dư 6 kg.',
      step2: '6 kg gạo dư cần thêm 1 túi nữa.',
      step3: 'Số túi ít nhất là 9 + 1 = 10 (túi).',
    },
    rubricGuide: 'Ta có: 78 : 8 = 9 (túi) dư 6 kg.\nCần thêm 1 túi để đựng 6 kg còn dư nên số túi ít nhất là: 9 + 1 = 10 (túi).\nĐáp số: 10 túi.',
  }),
];
