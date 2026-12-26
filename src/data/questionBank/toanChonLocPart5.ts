import { Question } from '../../types/curriculum';
import { clFill, clFracAccepted, clIntAccepted } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 5: Chủ đề 9 (Bài 117 → Bài 132) & Chủ đề 10 (Bài 133 → Bài 148) — 32 bài.
 */
export const TOAN_CHON_LOC_PART5_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 9: ĐẾM CÓ ĐIỀU KIỆN – TỔ HỢP SƠ CẤP (Bài 117 → Bài 132)
  // =========================================================================
  clFill({
    id: 'toan_cl_b117',
    lessonId: 'toan_cl_cd09',
    difficulty: 'co_ban',
    prompt:
      'Bài 117: Có bao nhiêu số có 4 chữ số khác nhau đôi một được lập từ các chữ số 1, 2, 3, 4, 5?',
    expression: 'Số các số có 4 chữ số khác nhau lập từ {1; 2; 3; 4; 5} = ?',
    steps: [
      {
        label: 'Số lượng số lập được',
        placeholder: 'Nhập số',
        displayAnswer: '120',
        acceptedAnswers: clIntAccepted(120, 'số'),
      },
    ],
    hints: {
      step1: 'Áp dụng quy tắc nhân chọn lần lượt 4 chữ số từ trái sang phải.',
      step2: 'Hàng nghìn: 5 cách; hàng trăm: 4 cách; hàng chục: 3 cách; hàng đơn vị: 2 cách.',
      step3:
        '• Chọn chữ số hàng nghìn: 5 cách.\n• Chọn chữ số hàng trăm (khác hàng nghìn): 4 cách.\n• Chọn chữ số hàng chục: 3 cách.\n• Chọn chữ số hàng đơn vị: 2 cách.\nSố các số lập được là: 5 × 4 × 3 × 2 = 120 (số).\nĐáp số: 120 số.',
    },
    rubricGuide: 'Đáp số: 120 số (5 × 4 × 3 × 2 = 120).',
  }),

  clFill({
    id: 'toan_cl_b118',
    lessonId: 'toan_cl_cd09',
    difficulty: 'co_ban',
    prompt:
      'Bài 118: Có bao nhiêu số tự nhiên có 3 chữ số chia hết cho 5?',
    expression: 'Số các số có 3 chữ số chia hết cho 5 = ?',
    steps: [
      {
        label: 'Số lượng số',
        placeholder: 'Nhập số',
        displayAnswer: '180',
        acceptedAnswers: clIntAccepted(180, 'số'),
      },
    ],
    hints: {
      step1: 'Cách 1 (quy tắc nhân): hàng trăm 9 cách (1..9), hàng chục 10 cách (0..9), hàng đơn vị 2 cách (0 hoặc 5).',
      step2: 'Cách 2 (dãy cách đều): các số từ 100 đến 995 cách nhau 5 đơn vị ⇒ (995 − 100) : 5 + 1.',
      step3:
        '• Hàng trăm có 9 cách chọn (1 đến 9).\n• Hàng chục có 10 cách chọn (0 đến 9).\n• Hàng đơn vị có 2 cách chọn (0 hoặc 5).\nSố các số có 3 chữ số chia hết cho 5 là: 9 × 10 × 2 = 180 (số).\n(Hoặc (995 − 100) : 5 + 1 = 180 số.)\nĐáp số: 180 số.',
    },
    rubricGuide: 'Đáp số: 180 số (9 × 10 × 2 = 180).',
  }),

  clFill({
    id: 'toan_cl_b119',
    lessonId: 'toan_cl_cd09',
    difficulty: 'co_ban',
    prompt:
      'Bài 119: Có 10 đội bóng thi đấu vòng tròn 2 lượt (lượt đi và lượt về, tức mỗi cặp đội gặp nhau đúng 2 lần). Hỏi có tất cả bao nhiêu trận đấu?',
    expression: 'Tổng số trận đấu của 10 đội (vòng tròn 2 lượt) = ?',
    steps: [
      {
        label: 'Tổng số trận đấu',
        placeholder: 'Nhập số',
        displayAnswer: '90',
        acceptedAnswers: clIntAccepted(90, 'trận'),
      },
    ],
    hints: {
      step1: 'Mỗi đội thi đấu sân nhà gặp 9 đội còn lại đúng 1 lần!',
      step2: 'Hoặc tính số trận 1 lượt (10 × 9 : 2 = 45) rồi nhân đôi!',
      step3:
        'Mỗi trong 10 đội đều đá 1 trận lượt đi (sân nhà) với 9 đội còn lại.\nTổng số trận đấu cả giải là: 10 × 9 = 90 (trận).\nĐáp số: 90 trận đấu.',
    },
    rubricGuide: 'Đáp số: 90 trận đấu (10 × 9 = 90).',
  }),

  clFill({
    id: 'toan_cl_b120',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 120: Một tổ có 5 bạn nam và 4 bạn nữ. Hỏi có bao nhiêu cách chọn 2 bạn cùng giới tính đi trực nhật?',
    expression: 'Số cách chọn 2 bạn cùng giới tính từ 5 nam và 4 nữ = ?',
    steps: [
      {
        label: 'Tổng số cách chọn',
        placeholder: 'Nhập số',
        displayAnswer: '16',
        acceptedAnswers: clIntAccepted(16, 'cách'),
      },
    ],
    hints: {
      step1: 'Chia thành 2 trường hợp rời nhau: chọn 2 bạn nam HOẶC chọn 2 bạn nữ.',
      step2: 'Số cách chọn 2 nam: 5 × 4 : 2 = 10 cách; số cách chọn 2 nữ: 4 × 3 : 2 = 6 cách.',
      step3:
        '• Chọn 2 bạn nam trong 5 bạn nam: 5 × 4 : 2 = 10 (cách).\n• Chọn 2 bạn nữ trong 4 bạn nữ: 4 × 3 : 2 = 6 (cách).\n• Theo quy tắc cộng, tổng số cách chọn 2 bạn cùng giới tính là: 10 + 6 = 16 (cách).\nĐáp số: 16 cách.',
    },
    rubricGuide: 'Đáp số: 16 cách (10 + 6 = 16).',
  }),

  clFill({
    id: 'toan_cl_b121',
    lessonId: 'toan_cl_cd09',
    difficulty: 'co_ban',
    prompt:
      'Bài 121: Có bao nhiêu số có 2 chữ số mà tổng hai chữ số của nó bằng 9?',
    expression: 'Số các số có 2 chữ số ab sao cho a + b = 9',
    steps: [
      {
        label: 'Số lượng số',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: clIntAccepted(9, 'số'),
      },
    ],
    hints: {
      step1: 'Chữ số hàng chục a chạy từ 1 đến 9; với mỗi giá trị của a, chữ số hàng đơn vị là b = 9 − a.',
      step2: 'Liệt kê: 18, 27, 36, 45, 54, 63, 72, 81, 90.',
      step3:
        'Với chữ số hàng chục a nhận các giá trị từ 1 đến 9, ta có tương ứng 1 chữ số hàng đơn vị b = 9 − a:\n18, 27, 36, 45, 54, 63, 72, 81, 90.\nCó tất cả 9 số.\nĐáp số: 9 số.',
    },
    rubricGuide: 'Đáp số: 9 số (18, 27, 36, 45, 54, 63, 72, 81, 90).',
  }),

  clFill({
    id: 'toan_cl_b122',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 122: Từ 5 thẻ số ghi các chữ số 1, 2, 3, 4, 5, chọn ra 3 thẻ rồi xếp thành một số có 3 chữ số lẻ (các chữ số khác nhau). Hỏi lập được tất cả bao nhiêu số như vậy?',
    expression: 'Số các số lẻ có 3 chữ số khác nhau lập từ 5 thẻ {1; 2; 3; 4; 5} = ?',
    steps: [
      {
        label: 'Số lượng số lẻ lập được',
        placeholder: 'Nhập số',
        displayAnswer: '36',
        acceptedAnswers: clIntAccepted(36, 'số'),
      },
    ],
    hints: {
      step1: 'Luôn chọn hàng có điều kiện chặt nhất trước: chữ số hàng đơn vị phải là số lẻ!',
      step2: 'Hàng đơn vị có 3 cách chọn (1, 3 hoặc 5); hàng trăm còn 4 thẻ (4 cách); hàng chục còn 3 thẻ (3 cách).',
      step3:
        '• Chọn chữ số hàng đơn vị (lẻ): 3 cách (1, 3 hoặc 5).\n• Chọn chữ số hàng trăm (trong 4 thẻ còn lại): 4 cách.\n• Chọn chữ số hàng chục (trong 3 thẻ còn lại): 3 cách.\nSố các số lẻ lập được là: 3 × 4 × 3 = 36 (số).\nĐáp số: 36 số.',
    },
    rubricGuide: 'Đáp số: 36 số (3 × 4 × 3 = 36).',
  }),

  clFill({
    id: 'toan_cl_b123',
    lessonId: 'toan_cl_cd09',
    difficulty: 'co_ban',
    prompt:
      'Bài 123: Gieo đồng thời 2 con xúc xắc (một con màu đỏ và một con màu xanh, mỗi con có 6 mặt đánh chấm từ 1 đến 6). Có bao nhiêu kết quả khác nhau sao cho tổng số chấm trên hai con xúc xắc bằng 8?',
    expression: 'Số cặp (đỏ ; xanh) với 1 ≤ đỏ, xanh ≤ 6 sao cho đỏ + xanh = 8',
    steps: [
      {
        label: 'Số kết quả thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '5',
        acceptedAnswers: clIntAccepted(5, 'kết quả'),
      },
    ],
    hints: {
      step1: 'Chú ý hai con xúc xắc phân biệt màu (đỏ và xanh), nên (2; 6) và (6; 2) là hai kết quả khác nhau!',
      step2: 'Liệt kê các cặp (đỏ; xanh) có tổng bằng 8 với mỗi số từ 1 đến 6.',
      step3:
        'Các cặp kết quả (xúc xắc đỏ ; xúc xắc xanh) có tổng số chấm bằng 8 là:\n(2; 6), (3; 5), (4; 4), (5; 3), (6; 2).\nCó tất cả 5 kết quả.\nĐáp số: 5 kết quả.',
    },
    rubricGuide: 'Đáp số: 5 kết quả: (2;6), (3;5), (4;4), (5;3), (6;2).',
  }),

  clFill({
    id: 'toan_cl_b124',
    lessonId: 'toan_cl_cd09',
    difficulty: 'nang_cao',
    prompt:
      'Bài 124: Một cầu thang có 10 bậc. Mỗi bước đi, An có thể bước lên 1 bậc hoặc 2 bậc. Hỏi An có tất cả bao nhiêu cách bước lên hết 10 bậc cầu thang đó?',
    expression: 'Số cách bước lên cầu thang 10 bậc (mỗi bước 1 hoặc 2 bậc) = ?',
    steps: [
      {
        label: 'Tổng số cách bước lên 10 bậc',
        placeholder: 'Nhập số',
        displayAnswer: '89',
        acceptedAnswers: clIntAccepted(89, 'cách'),
      },
    ],
    hints: {
      step1: 'Gọi F(n) là số cách lên n bậc: để đến bậc n, bước cuối cùng phải đi từ bậc (n − 1) lên 1 bậc hoặc từ bậc (n − 2) lên 2 bậc ⇒ F(n) = F(n − 1) + F(n − 2)!',
      step2: 'Tính lần lượt: F(1) = 1, F(2) = 2, F(3) = 3, F(4) = 5, F(5) = 8, … (dãy Phi-bô-na-xi) đến F(10)!',
      step3:
        'Gọi F(n) là số cách lên n bậc. Ta có F(1) = 1, F(2) = 2 và từ bậc 3 trở đi F(n) = F(n − 1) + F(n − 2):\nF(1) = 1; F(2) = 2; F(3) = 3; F(4) = 5; F(5) = 8;\nF(6) = 13; F(7) = 21; F(8) = 34; F(9) = 55; F(10) = 89.\nĐáp số: 89 cách.',
    },
    rubricGuide: 'Đáp số: 89 cách (dãy Phi-bô-na-xi: 1, 2, 3, 5, 8, 13, 21, 34, 55, 89).',
  }),

  clFill({
    id: 'toan_cl_b125',
    lessonId: 'toan_cl_cd09',
    difficulty: 'nang_cao',
    prompt:
      'Bài 125: Có bao nhiêu cách xếp 5 bạn ngồi quanh một bàn tròn (hai cách xếp chỉ khác nhau bởi phép xoay quanh bàn tròn được coi là giống nhau)?',
    expression: 'Số cách xếp 5 bạn ngồi quanh bàn tròn = ?',
    steps: [
      {
        label: 'Số cách xếp',
        placeholder: 'Nhập số',
        displayAnswer: '24',
        acceptedAnswers: clIntAccepted(24, 'cách'),
      },
    ],
    hints: {
      step1: 'Vì xoay bàn tròn không tạo ra cách xếp mới nên hãy CỐ ĐỊNH chỗ ngồi của 1 bạn làm mốc trước!',
      step2: 'Xếp 4 bạn còn lại vào 4 ghế còn lại theo chiều kim đồng hồ: 4 × 3 × 2 × 1.',
      step3:
        'Cố định vị trí của 1 bạn (ví dụ bạn thứ nhất) để tránh đếm trùng khi xoay bàn tròn.\n4 bạn còn lại xếp vào 4 vị trí còn lại có: 4 × 3 × 2 × 1 = 24 (cách).\n(Hoặc tính theo hàng ngang 5! = 120 rồi chia cho 5 phép xoay: 120 : 5 = 24 cách.)\nĐáp số: 24 cách.',
    },
    rubricGuide: 'Đáp số: 24 cách (4 × 3 × 2 × 1 = 24).',
  }),

  clFill({
    id: 'toan_cl_b126',
    lessonId: 'toan_cl_cd09',
    difficulty: 'nang_cao',
    prompt:
      'Bài 126: Có bao nhiêu số có 3 chữ số mà chữ số hàng trăm lớn hơn chữ số hàng chục và chữ số hàng chục lớn hơn chữ số hàng đơn vị (a > b > c)?',
    expression: 'Số các số abc thỏa mãn a > b > c',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '120',
        acceptedAnswers: clIntAccepted(120, 'số'),
      },
    ],
    hints: {
      step1: 'Mỗi cách chọn ra 3 chữ số KHÁC NHAU bất kì từ 10 chữ số {0; 1; 2; …; 9} đều chỉ xếp được DUY NHẤT 1 số giảm dần a > b > c (và a tự động khác 0)!',
      step2: 'Tính số cách chọn 3 chữ số khác nhau từ 10 chữ số: (10 × 9 × 8) : (3 × 2 × 1)!',
      step3:
        '• Chọn 3 chữ số khác nhau bất kì từ 10 chữ số 0, 1, 2, …, 9 rồi xếp theo thứ tự giảm dần: chữ số lớn nhất (chắc chắn ≥ 2 > 0) làm hàng trăm, tiếp theo làm hàng chục, nhỏ nhất làm hàng đơn vị.\n• Số cách chọn bộ 3 chữ số khác nhau từ 10 chữ số là:\n  (10 × 9 × 8) : (3 × 2 × 1) = 720 : 6 = 120 (số).\nĐáp số: 120 số.',
    },
    rubricGuide: 'Đáp số: 120 số ((10 × 9 × 8) : 6 = 120).',
  }),

  clFill({
    id: 'toan_cl_b127',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 127: Trên lưới ô vuông cỡ 3 × 3 (như hình vẽ), một chú kiến đi dọc theo các đường kẻ từ góc dưới trái A đến góc trên phải B, chỉ được đi sang phải hoặc đi lên trên. Hỏi chú kiến có tất cả bao nhiêu đường đi ngắn nhất từ A đến B?',
    image: 'cl_b127_luoi_3x3.svg',
    imageCaption: 'Hình vẽ Bài 127: Lưới ô vuông 3 × 3 từ góc dưới trái A đến góc trên phải B.',
    expression: 'Số đường đi ngắn nhất từ A đến B trên lưới 3 × 3 = ?',
    steps: [
      {
        label: 'Tổng số đường đi',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20, 'đường đi'),
      },
    ],
    hints: {
      step1: 'Đánh số tại mỗi nút lưới là tổng số đường đi đến nút ngay bên trái và nút ngay bên dưới nó!',
      step2: 'Các nút dọc cạnh dưới và cạnh trái đều bằng 1. Tính từng hàng từ dưới lên: (1, 1, 1, 1) → (1, 2, 3, 4) → (1, 3, 6, 10) → (1, 4, 10, 20)!',
      step3:
        'Đánh số đường đi tại từng nút của lưới (từ hàng dưới lên hàng trên):\n• Hàng 0 (đáy): 1, 1, 1, 1\n• Hàng 1: 1, 2, 3, 4\n• Hàng 2: 1, 3, 6, 10\n• Hàng 3 (đỉnh): 1, 4, 10, 20.\n(Hoặc mỗi đường đi gồm 6 bước: 3 phải + 3 lên ⇒ (6 × 5 × 4) : (3 × 2 × 1) = 20 đường đi.)\nĐáp số: 20 đường đi.',
    },
    rubricGuide: 'Đáp số: 20 đường đi.',
  }),

  clFill({
    id: 'toan_cl_b128',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 128: Trên lưới ô vuông cỡ 3 × 3 (như hình vẽ), hỏi có tất cả bao nhiêu hình chữ nhật (kể cả hình vuông)?',
    image: 'cl_b127_luoi_3x3.svg',
    imageCaption: 'Hình vẽ Bài 128: Lưới ô vuông 3 × 3 gồm 4 đường dọc và 4 đường ngang.',
    expression: 'Số hình chữ nhật (kể cả hình vuông) trong lưới 3 × 3 = ?',
    steps: [
      {
        label: 'Tổng số hình chữ nhật',
        placeholder: 'Nhập số',
        displayAnswer: '36',
        acceptedAnswers: clIntAccepted(36, 'hình'),
      },
    ],
    hints: {
      step1: 'Mỗi hình chữ nhật được xác định duy nhất bởi 2 đường kẻ dọc (chọn từ 4 đường dọc) và 2 đường kẻ ngang (chọn từ 4 đường ngang)!',
      step2: 'Số cách chọn 2 đường trong 4 đường là: 4 × 3 : 2 = 6 cách (hay 1 + 2 + 3 = 6). Nhân hai chiều với nhau!',
      step3:
        'Lưới 3 × 3 có 4 đường kẻ dọc và 4 đường kẻ ngang.\n• Số cách chọn 2 đường dọc: 4 × 3 : 2 = 6 (cách).\n• Số cách chọn 2 đường ngang: 4 × 3 : 2 = 6 (cách).\n• Tổng số hình chữ nhật (kể cả hình vuông) là: 6 × 6 = 36 (hình).\nĐáp số: 36 hình chữ nhật.',
    },
    rubricGuide: 'Đáp số: 36 hình chữ nhật (6 × 6 = 36).',
  }),

  clFill({
    id: 'toan_cl_b129',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 129: Cho 6 điểm phân biệt nằm trên một đường tròn (như hình vẽ, không có 3 điểm nào thẳng hàng). Nối các điểm đó với nhau thì tạo được bao nhiêu đoạn thẳng và bao nhiêu hình tam giác có 3 đỉnh là 3 trong 6 điểm đó?',
    image: 'cl_b129_6_diem_tron.svg',
    imageCaption: 'Hình vẽ Bài 129: 6 điểm phân biệt nằm trên một đường tròn.',
    expression: '6 điểm trên đường tròn ⇒ Số đoạn thẳng và số tam giác = ?',
    steps: [
      {
        label: 'Số đoạn thẳng',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: clIntAccepted(15, 'đoạn thẳng'),
      },
      {
        label: 'Số hình tam giác',
        placeholder: 'Nhập số',
        displayAnswer: '20',
        acceptedAnswers: clIntAccepted(20, 'tam giác'),
      },
    ],
    hints: {
      step1: 'Cứ 2 điểm tạo đúng 1 đoạn thẳng; cứ 3 điểm (không thẳng hàng) tạo đúng 1 tam giác.',
      step2: 'Số đoạn thẳng = 6 × 5 : 2; số tam giác = (6 × 5 × 4) : (3 × 2 × 1).',
      step3:
        '• Số đoạn thẳng: 6 × 5 : 2 = 15 (đoạn thẳng).\n• Vì không có 3 điểm nào thẳng hàng nên cứ chọn 3 điểm bất kì tạo đúng 1 tam giác.\n• Số hình tam giác: (6 × 5 × 4) : (3 × 2 × 1) = 120 : 6 = 20 (tam giác).\nĐáp số: 15 đoạn thẳng; 20 tam giác.',
    },
    rubricGuide: 'Đáp số: 15 đoạn thẳng; 20 tam giác.',
  }),

  clFill({
    id: 'toan_cl_b130',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 130: Có bao nhiêu số tự nhiên có 3 chữ số mà tổng các chữ số của nó bằng 5?',
    expression: 'Số các số abc (a ≥ 1) thỏa mãn a + b + c = 5',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: clIntAccepted(15, 'số'),
      },
    ],
    hints: {
      step1: 'Phân loại theo chữ số hàng trăm a (a nhận các giá trị 1, 2, 3, 4, 5).',
      step2: 'Với mỗi giá trị a, b + c = 5 − a nên b chạy từ 0 đến (5 − a), có (6 − a) cách chọn!',
      step3:
        'Xét theo chữ số hàng trăm a:\n• a = 1 ⇒ b + c = 4: 5 số (104, 113, 122, 131, 140).\n• a = 2 ⇒ b + c = 3: 4 số (203, 212, 221, 230).\n• a = 3 ⇒ b + c = 2: 3 số (302, 311, 320).\n• a = 4 ⇒ b + c = 1: 2 số (401, 410).\n• a = 5 ⇒ b + c = 0: 1 số (500).\nTổng cộng: 5 + 4 + 3 + 2 + 1 = 15 (số).\nĐáp số: 15 số.',
    },
    rubricGuide: 'Đáp số: 15 số (5 + 4 + 3 + 2 + 1 = 15).',
  }),

  clFill({
    id: 'toan_cl_b131',
    lessonId: 'toan_cl_cd09',
    difficulty: 'van_dung',
    prompt:
      'Bài 131: Trên lưới ô vuông cỡ 2 × 4 (2 hàng, 4 cột như hình vẽ), có tất cả bao nhiêu hình chữ nhật (kể cả hình vuông)?',
    image: 'cl_b131_luoi_2x4.svg',
    imageCaption: 'Hình vẽ Bài 131: Lưới ô vuông 2 × 4 gồm 3 đường ngang và 5 đường dọc.',
    expression: 'Số hình chữ nhật (kể cả hình vuông) trên lưới 2 × 4 = ?',
    steps: [
      {
        label: 'Tổng số hình chữ nhật',
        placeholder: 'Nhập số',
        displayAnswer: '30',
        acceptedAnswers: clIntAccepted(30, 'hình'),
      },
    ],
    hints: {
      step1: 'Lưới 2 × 4 có 3 đường kẻ ngang và 5 đường kẻ dọc.',
      step2: 'Chọn 2 đường ngang từ 3 đường (3 cách) và chọn 2 đường dọc từ 5 đường (5 × 4 : 2 = 10 cách).',
      step3:
        '• Số cách chọn 2 đường ngang từ 3 đường: 3 × 2 : 2 = 3 (cách).\n• Số cách chọn 2 đường dọc từ 5 đường: 5 × 4 : 2 = 10 (cách).\n• Tổng số hình chữ nhật: 3 × 10 = 30 (hình).\nĐáp số: 30 hình chữ nhật.',
    },
    rubricGuide: 'Đáp số: 30 hình chữ nhật (3 × 10 = 30).',
  }),

  clFill({
    id: 'toan_cl_b132',
    lessonId: 'toan_cl_cd09',
    difficulty: 'nang_cao',
    prompt:
      'Bài 132: Có 6 bạn (trong đó có An và Bình) xếp thành một hàng ngang để chụp ảnh. Hỏi có bao nhiêu cách xếp sao cho An và Bình luôn đứng cạnh nhau?',
    expression: 'Số cách xếp 6 bạn hàng ngang sao cho An và Bình đứng cạnh nhau = ?',
    steps: [
      {
        label: 'Tổng số cách xếp',
        placeholder: 'Nhập số',
        displayAnswer: '240',
        acceptedAnswers: clIntAccepted(240, 'cách'),
      },
    ],
    hints: {
      step1: 'Phương pháp “buộc khối”: gộp An và Bình thành 1 khối duy nhất (An–Bình). Lúc này bài toán thành xếp 5 phần tử!',
      step2: 'Số cách xếp 5 phần tử là 5 × 4 × 3 × 2 × 1 = 120 cách. Đừng quên trong nội bộ khối có 2 cách đổi chỗ (An–Bình hoặc Bình–An)!',
      step3:
        '• Coi An và Bình là 1 “khối” duy nhất. Xếp 1 khối này cùng 4 bạn còn lại (tổng 5 phần tử) thành hàng ngang có: 5 × 4 × 3 × 2 × 1 = 120 (cách).\n• Trong mỗi cách đó, An và Bình đổi chỗ cho nhau được 2 cách (An đứng trái Bình hoặc Bình đứng trái An).\n• Tổng số cách xếp là: 120 × 2 = 240 (cách).\nĐáp số: 240 cách.',
    },
    rubricGuide: 'Đáp số: 240 cách (5! × 2 = 240).',
  }),

  // =========================================================================
  // CHỦ ĐỀ 10: DÃY SỐ VÀ QUY LUẬT NÂNG CAO (Bài 133 → Bài 148)
  // =========================================================================
  clFill({
    id: 'toan_cl_b133',
    lessonId: 'toan_cl_cd10',
    difficulty: 'co_ban',
    prompt:
      'Bài 133: Dãy số cách đều 4, 7, 10, 13, …, 301 có tất cả bao nhiêu số hạng?',
    expression: 'Số số hạng của dãy 4, 7, 10, 13, …, 301 = ?',
    steps: [
      {
        label: 'Số số hạng',
        placeholder: 'Nhập số',
        displayAnswer: '100',
        acceptedAnswers: clIntAccepted(100, 'số hạng'),
      },
    ],
    hints: {
      step1: 'Xác định số đầu (4), số cuối (301) và khoảng cách giữa hai số liên tiếp (7 − 4 = 3).',
      step2: 'Áp dụng công thức: Số số hạng = (Số cuối − Số đầu) : Khoảng cách + 1.',
      step3:
        'Khoảng cách của dãy là 7 − 4 = 3.\nSố số hạng của dãy là: (301 − 4) : 3 + 1 = 297 : 3 + 1 = 99 + 1 = 100 (số hạng).\nĐáp số: 100 số hạng.',
    },
    rubricGuide: 'Đáp số: 100 số hạng ((301 − 4) : 3 + 1 = 100).',
  }),

  clFill({
    id: 'toan_cl_b134',
    lessonId: 'toan_cl_cd10',
    difficulty: 'co_ban',
    prompt:
      'Bài 134: Tính tổng của dãy số lẻ: 1 + 3 + 5 + 7 + … + 199.',
    expression: '1 + 3 + 5 + 7 + … + 199 = ?',
    steps: [
      {
        label: 'Tổng của dãy',
        placeholder: 'Nhập số',
        displayAnswer: '10 000',
        acceptedAnswers: clIntAccepted(10000),
      },
    ],
    hints: {
      step1: 'Tìm số số hạng: (199 − 1) : 2 + 1 = 100 số hạng.',
      step2: 'Tính tổng: (Số đầu + Số cuối) × Số số hạng : 2 (hoặc tổng n số lẻ đầu tiên bằng n × n!).',
      step3:
        '• Số số hạng: (199 − 1) : 2 + 1 = 100 (số hạng).\n• Tổng của dãy: (1 + 199) × 100 : 2 = 200 × 100 : 2 = 10 000.\nĐáp số: 10 000.',
    },
    rubricGuide: 'Đáp số: 10 000 (100 × 100 = 10 000).',
  }),

  clFill({
    id: 'toan_cl_b135',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 135: Cho dãy số: 2, 5, 10, 17, 26, … Hãy tìm quy luật và xác định số hạng thứ 20 của dãy số đó.',
    expression: 'Dãy 2, 5, 10, 17, 26, … ⇒ Số hạng thứ 20 = ?',
    steps: [
      {
        label: 'Số hạng thứ 20',
        placeholder: 'Nhập số',
        displayAnswer: '401',
        acceptedAnswers: clIntAccepted(401),
      },
    ],
    hints: {
      step1: 'So sánh từng số hạng với số chính phương 1, 4, 9, 16, 25: 2 = 1 × 1 + 1; 5 = 2 × 2 + 1; 10 = 3 × 3 + 1; …',
      step2: 'Số hạng thứ n có công thức là n × n + 1! Thay n = 20 vào.',
      step3:
        'Nhận xét quy luật:\n• Số thứ 1: 2 = 1 × 1 + 1\n• Số thứ 2: 5 = 2 × 2 + 1\n• Số thứ 3: 10 = 3 × 3 + 1\n• Số thứ 4: 17 = 4 × 4 + 1\n• Số thứ 5: 26 = 5 × 5 + 1\nVậy số hạng thứ 20 là: 20 × 20 + 1 = 400 + 1 = 401.\nĐáp số: 401.',
    },
    rubricGuide: 'Đáp số: 401 (20 × 20 + 1 = 401).',
  }),

  clFill({
    id: 'toan_cl_b136',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 136: Cho dãy số: 1, 3, 7, 15, 31, … Tìm số hạng thứ 10 của dãy số đó.',
    expression: 'Dãy 1, 3, 7, 15, 31, … ⇒ Số hạng thứ 10 = ?',
    steps: [
      {
        label: 'Số hạng thứ 10',
        placeholder: 'Nhập số',
        displayAnswer: '1023',
        acceptedAnswers: clIntAccepted(1023),
      },
    ],
    hints: {
      step1: 'Tìm mối liên hệ giữa hai số liên tiếp: 3 = 1 × 2 + 1; 7 = 3 × 2 + 1; 15 = 7 × 2 + 1; 31 = 15 × 2 + 1.',
      step2: 'Cộng thêm 1 vào mỗi số được dãy 2, 4, 8, 16, 32, … (lũy thừa của 2) ⇒ số hạng thứ n là 2ⁿ − 1!',
      step3:
        'Quy luật: từ số thứ 2 trở đi, mỗi số bằng số liền trước nhân 2 rồi cộng 1 (hay số thứ n bằng 2ⁿ − 1).\nTính tiếp: u₅ = 31; u₆ = 63; u₇ = 127; u₈ = 255; u₉ = 511; u₁₀ = 511 × 2 + 1 = 1023.\nĐáp số: 1023.',
    },
    rubricGuide: 'Đáp số: 1023 (2¹⁰ − 1 = 1023).',
  }),

  clFill({
    id: 'toan_cl_b137',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 137: Cho dãy số cách đều: 1, 4, 7, 10, … Hỏi số 2026 có thuộc dãy số đó không? Nếu có, số 2026 là số hạng thứ mấy của dãy?',
    expression: 'Dãy 1, 4, 7, 10, … ⇒ Kiểm tra số 2026',
    steps: [
      {
        label: '2026 có thuộc dãy không? (Có / Không)',
        placeholder: 'Có hoặc Không',
        displayAnswer: 'Có',
        acceptedAnswers: ['Có', 'có', 'Co', 'co'],
      },
      {
        label: 'Số hạng thứ mấy',
        placeholder: 'Nhập số',
        displayAnswer: '676',
        acceptedAnswers: clIntAccepted(676),
      },
    ],
    hints: {
      step1: 'Mọi số hạng của dãy 1, 4, 7, 10, … đều chia cho 3 dư 1!',
      step2: 'Kiểm tra tổng các chữ số của 2026: 2 + 0 + 2 + 6 = 10 (chia 3 dư 1) ⇒ CÓ thuộc dãy! Tính thứ tự: (2026 − 1) : 3 + 1.',
      step3:
        '• Các số hạng của dãy 1, 4, 7, 10, … đều chia cho 3 dư 1.\n• Tổng các chữ số của 2026 là 2 + 0 + 2 + 6 = 10 (chia 3 dư 1) nên 2026 chia 3 dư 1 ⇒ 2026 có thuộc dãy.\n• Vị trí của 2026 trong dãy là: (2026 − 1) : 3 + 1 = 2025 : 3 + 1 = 675 + 1 = 676.\nĐáp số: Có; số hạng thứ 676.',
    },
    rubricGuide: 'Đáp số: Có; là số hạng thứ 676.',
  }),

  clFill({
    id: 'toan_cl_b138',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 138: Tính nhanh tổng các phân số sau:\n1/2 + 1/6 + 1/12 + 1/20 + 1/30.',
    expression: '1/2 + 1/6 + 1/12 + 1/20 + 1/30 = ?',
    steps: [
      {
        label: 'Kết quả (phân số tối giản)',
        placeholder: 'Ví dụ: 5/6',
        displayAnswer: '5/6',
        acceptedAnswers: clFracAccepted(5, 6),
      },
    ],
    hints: {
      step1: 'Viết mẫu số thành tích 2 số tự nhiên liên tiếp: 2 = 1 × 2; 6 = 2 × 3; 12 = 3 × 4; 20 = 4 × 5; 30 = 5 × 6.',
      step2: 'Áp dụng công thức tách hiệu: 1/(n × (n + 1)) = 1/n − 1/(n + 1) để khử liên tiếp!',
      step3:
        '1/2 + 1/6 + 1/12 + 1/20 + 1/30\n= 1/(1 × 2) + 1/(2 × 3) + 1/(3 × 4) + 1/(4 × 5) + 1/(5 × 6)\n= (1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + (1/4 − 1/5) + (1/5 − 1/6)\n= 1 − 1/6 = 5/6.\nĐáp số: 5/6.',
    },
    rubricGuide: 'Đáp số: 5/6 (kĩ thuật khử liên tiếp: 1 − 1/6 = 5/6).',
  }),

  clFill({
    id: 'toan_cl_b139',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 139: Cho dãy số: 1, 2, 3, 5, 7, 10, 13, 17, … Tìm quy luật và xác định số hạng thứ 10 của dãy số đó.',
    expression: 'Dãy 1, 2, 3, 5, 7, 10, 13, 17, … ⇒ Số hạng thứ 10 = ?',
    steps: [
      {
        label: 'Số hạng thứ 10',
        placeholder: 'Nhập số',
        displayAnswer: '26',
        acceptedAnswers: clIntAccepted(26),
      },
    ],
    hints: {
      step1: 'Tính hiệu giữa hai số hạng liên tiếp của dãy: 2 − 1, 3 − 2, 5 − 3, 7 − 5, 10 − 7, 13 − 10, 17 − 13.',
      step2: 'Dãy hiệu là: 1, 1, 2, 2, 3, 3, 4, … ⇒ hai hiệu tiếp theo là 4 và 5!',
      step3:
        'Xét dãy hiệu hai số liên tiếp:\n2 − 1 = 1; 3 − 2 = 1; 5 − 3 = 2; 7 − 5 = 2; 10 − 7 = 3; 13 − 10 = 3; 17 − 13 = 4.\nQuy luật hiệu lặp đôi tăng dần: 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, …\n• Số hạng thứ 9: 17 + 4 = 21.\n• Số hạng thứ 10: 21 + 5 = 26.\nĐáp số: 26.',
    },
    rubricGuide: 'Đáp số: 26 (số thứ 9 là 21, số thứ 10 là 26).',
  }),

  clFill({
    id: 'toan_cl_b140',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 140: Tính tổng của dãy số giảm đều: 100 + 97 + 94 + … + 7 + 4.',
    expression: '100 + 97 + 94 + … + 7 + 4 = ?',
    steps: [
      {
        label: 'Tổng của dãy',
        placeholder: 'Nhập số',
        displayAnswer: '1716',
        acceptedAnswers: clIntAccepted(1716),
      },
    ],
    hints: {
      step1: 'Đây là dãy cách đều có khoảng cách 3 (từ 4 đến 100). Tìm số số hạng: (100 − 4) : 3 + 1.',
      step2: 'Số số hạng là 96 : 3 + 1 = 33. Tính tổng: (100 + 4) × 33 : 2.',
      step3:
        '• Số số hạng của dãy: (100 − 4) : 3 + 1 = 96 : 3 + 1 = 33 (số hạng).\n• Tổng của dãy: (100 + 4) × 33 : 2 = 104 × 33 : 2 = 52 × 33 = 1716.\nĐáp số: 1716.',
    },
    rubricGuide: 'Đáp số: 1716 (33 số hạng; 52 × 33 = 1716).',
  }),

  clFill({
    id: 'toan_cl_b141',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 141: Cho dãy số cách đều: 5, 9, 13, 17, … Hỏi trong dãy số này có tất cả bao nhiêu số hạng là số có 3 chữ số?',
    expression: 'Số các số hạng có 3 chữ số trong dãy 5, 9, 13, 17, … = ?',
    steps: [
      {
        label: 'Số lượng số hạng có 3 chữ số',
        placeholder: 'Nhập số',
        displayAnswer: '225',
        acceptedAnswers: clIntAccepted(225, 'số hạng'),
      },
    ],
    hints: {
      step1: 'Mọi số hạng của dãy đều chia cho 4 dư 1. Tìm số có 3 chữ số nhỏ nhất và lớn nhất chia 4 dư 1!',
      step2: 'Nhỏ nhất là 101 (= 4 × 25 + 1), lớn nhất là 997 (= 4 × 249 + 1). Áp dụng công thức đếm số hạng!',
      step3:
        'Các số trong dãy đều chia cho 4 dư 1.\n• Số hạng có 3 chữ số nhỏ nhất trong dãy là 101 (vì 100 chia hết cho 4).\n• Số hạng có 3 chữ số lớn nhất trong dãy là 997 (vì 996 chia hết cho 4).\n• Số lượng số hạng có 3 chữ số là: (997 − 101) : 4 + 1 = 896 : 4 + 1 = 224 + 1 = 225 (số hạng).\nĐáp số: 225 số hạng.',
    },
    rubricGuide: 'Đáp số: 225 số hạng ((997 − 101) : 4 + 1 = 225).',
  }),

  clFill({
    id: 'toan_cl_b142',
    lessonId: 'toan_cl_cd10',
    difficulty: 'nang_cao',
    prompt:
      'Bài 142: Viết các số lẻ liên tiếp thành từng nhóm theo quy luật: (1); (3; 5); (7; 9; 11); (13; 15; 17; 19); … (nhóm thứ n gồm đúng n số lẻ). Tính tổng các số trong nhóm thứ 10.',
    expression: 'Tổng các số trong nhóm thứ 10 = ?',
    steps: [
      {
        label: 'Tổng nhóm thứ 10',
        placeholder: 'Nhập số',
        displayAnswer: '1000',
        acceptedAnswers: clIntAccepted(1000),
      },
    ],
    hints: {
      step1: 'Cách 1: Tính xem tổng của nhóm 1, 2, 3, 4 bằng bao nhiêu? Nhóm 1 = 1; Nhóm 2 = 8; Nhóm 3 = 27; Nhóm 4 = 64 — phát hiện quy luật n × n × n!',
      step2: 'Cách 2 (chứng minh chắc chắn): 9 nhóm đầu có 1 + 2 + … + 9 = 45 số lẻ ⇒ nhóm thứ 10 gồm 10 số lẻ từ số lẻ thứ 46 (là 91) đến số lẻ thứ 55 (là 109)!',
      step3:
        '• Tổng số số lẻ trong 9 nhóm đầu tiên: 1 + 2 + 3 + … + 9 = 45 (số lẻ).\n• Nhóm thứ 10 gồm 10 số lẻ tiếp theo, bắt đầu từ số lẻ thứ 46 là: 2 × 46 − 1 = 91 và kết thúc ở số lẻ thứ 55 là: 2 × 55 − 1 = 109.\n• Tổng các số trong nhóm thứ 10 là: (91 + 109) × 10 : 2 = 200 × 10 : 2 = 1000.\n(Cũng đúng bằng quy luật đẹp: 10 × 10 × 10 = 1000!)\nĐáp số: 1000.',
    },
    rubricGuide: 'Đáp số: 1000 (nhóm thứ 10 gồm 10 số lẻ từ 91 đến 109; tổng = 1000).',
  }),

  clFill({
    id: 'toan_cl_b143',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 143: Đánh số nhà liên tiếp từ 1 đến 2026 trên một con phố. Hỏi cần dùng tất cả bao nhiêu lượt chữ số?',
    expression: 'Số chữ số cần dùng để đánh số từ 1 đến 2026 = ?',
    steps: [
      {
        label: 'Tổng số chữ số cần dùng',
        placeholder: 'Nhập số',
        displayAnswer: '6997',
        acceptedAnswers: clIntAccepted(6997, 'chữ số'),
      },
    ],
    hints: {
      step1: 'Chia theo số lượng chữ số: 1 chữ số (1..9), 2 chữ số (10..99), 3 chữ số (100..999) và 4 chữ số (1000..2026).',
      step2: '9 × 1 + 90 × 2 + 900 × 3 + 1027 × 4.',
      step3:
        '• Từ 1 đến 9: 9 số × 1 = 9 chữ số.\n• Từ 10 đến 99: 90 số × 2 = 180 chữ số.\n• Từ 100 đến 999: 900 số × 3 = 2700 chữ số.\n• Từ 1000 đến 2026: (2026 − 1000 + 1) = 1027 số × 4 = 4108 chữ số.\nTổng cộng: 9 + 180 + 2700 + 4108 = 6997 (chữ số).\nĐáp số: 6997 chữ số.',
    },
    rubricGuide: 'Đáp số: 6997 chữ số (9 + 180 + 2700 + 4108 = 6997).',
  }),

  clFill({
    id: 'toan_cl_b144',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 144: Cho dãy số: 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, … (mỗi số tự nhiên k xuất hiện đúng k lần liên tiếp). Hỏi số hạng thứ 100 của dãy là số nào?',
    expression: 'Dãy 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … ⇒ Số hạng thứ 100 = ?',
    steps: [
      {
        label: 'Số hạng thứ 100',
        placeholder: 'Nhập số',
        displayAnswer: '14',
        acceptedAnswers: clIntAccepted(14),
      },
    ],
    hints: {
      step1: 'Tổng số lượng số hạng từ nhóm 1 đến nhóm k là: 1 + 2 + … + k = k × (k + 1) : 2.',
      step2: 'Thử k = 13: 13 × 14 : 2 = 91; thử k = 14: 14 × 15 : 2 = 105 ⇒ vị trí 100 rơi vào nhóm nào?',
      step3:
        '• Tổng số lượng số hạng từ số 1 đến hết nhóm số 13 là: 1 + 2 + … + 13 = 13 × 14 : 2 = 91.\n• Tiếp theo là 14 số 14, chiếm từ vị trí thứ 92 đến vị trí thứ 91 + 14 = 105.\n• Vì 92 ≤ 100 ≤ 105 nên số hạng thứ 100 của dãy là 14.\nĐáp số: 14.',
    },
    rubricGuide: 'Đáp số: 14 (hết nhóm 13 có 91 số; nhóm 14 từ vị trí 92 đến 105).',
  }),

  clFill({
    id: 'toan_cl_b145',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 145: Cho dãy số: 1, 1, 2, 4, 7, 13, 24, … (kể từ số hạng thứ tư, mỗi số bằng tổng của 3 số hạng đứng liền trước nó). Tìm số hạng thứ 10 của dãy số đó.',
    expression: 'Dãy 1, 1, 2, 4, 7, 13, 24, … ⇒ Số hạng thứ 10 = ?',
    steps: [
      {
        label: 'Số hạng thứ 10',
        placeholder: 'Nhập số',
        displayAnswer: '149',
        acceptedAnswers: clIntAccepted(149),
      },
    ],
    hints: {
      step1: 'Đếm xem đề bài đã cho sẵn mấy số hạng: 1 (1), 1 (2), 2 (3), 4 (4), 7 (5), 13 (6), 24 (7) — đã có 7 số hạng!',
      step2: 'Tính tiếp lần lượt số hạng thứ 8, thứ 9 rồi thứ 10 bằng cách cộng 3 số liền trước.',
      step3:
        '• Số thứ 7: 24\n• Số thứ 8: 7 + 13 + 24 = 44\n• Số thứ 9: 13 + 24 + 44 = 81\n• Số thứ 10: 24 + 44 + 81 = 149.\nĐáp số: 149.',
    },
    rubricGuide: 'Đáp số: 149 (u₈ = 44, u₉ = 81, u₁₀ = 149).',
  }),

  clFill({
    id: 'toan_cl_b146',
    lessonId: 'toan_cl_cd10',
    difficulty: 'nang_cao',
    prompt:
      'Bài 146: Viết liên tiếp các số tự nhiên từ 1 đến 1000. Hỏi chữ số 1 xuất hiện tất cả bao nhiêu lần?',
    expression: 'Số lần xuất hiện của chữ số 1 trong các số từ 1 đến 1000 = ?',
    steps: [
      {
        label: 'Số lần xuất hiện chữ số 1',
        placeholder: 'Nhập số',
        displayAnswer: '301',
        acceptedAnswers: clIntAccepted(301, 'lần'),
      },
    ],
    hints: {
      step1: 'Xét các số từ 000 đến 999 (gồm 1000 số viết đủ 3 chữ số) trước, rồi cộng thêm 1 chữ số 1 ở số 1000!',
      step2: 'Trong 000..999, chữ số 1 xuất hiện ở hàng đơn vị 100 lần, hàng chục 100 lần và hàng trăm 100 lần!',
      step3:
        'Xét từng hàng trong các số từ 1 đến 999:\n• Ở hàng đơn vị: có 100 số dạng ab1 (ab từ 00 đến 99) ⇒ 100 lần.\n• Ở hàng chục: có 100 số dạng a1c (a từ 0..9, c từ 0..9) ⇒ 100 lần.\n• Ở hàng trăm: từ 100 đến 199 có 100 số ⇒ 100 lần.\n• Riêng số 1000 có thêm 1 chữ số 1 ở hàng nghìn.\nTổng số lần chữ số 1 xuất hiện: 100 + 100 + 100 + 1 = 301 (lần).\nĐáp số: 301 lần.',
    },
    rubricGuide: 'Đáp số: 301 lần (100 + 100 + 100 + 1 = 301).',
  }),

  clFill({
    id: 'toan_cl_b147',
    lessonId: 'toan_cl_cd10',
    difficulty: 'co_ban',
    prompt:
      'Bài 147: Để đánh số trang một cuốn sách dày 200 trang (từ trang 1 đến trang 200), cần dùng tất cả bao nhiêu lượt chữ số?',
    expression: 'Số chữ số cần dùng đánh số trang từ 1 đến 200 = ?',
    steps: [
      {
        label: 'Tổng số chữ số',
        placeholder: 'Nhập số',
        displayAnswer: '492',
        acceptedAnswers: clIntAccepted(492, 'chữ số'),
      },
    ],
    hints: {
      step1: 'Tách 3 nhóm: trang 1..9 (1 chữ số), trang 10..99 (2 chữ số) và trang 100..200 (3 chữ số).',
      step2: '9 × 1 + 90 × 2 + (200 − 100 + 1) × 3 = 9 + 180 + 101 × 3.',
      step3:
        '• Từ trang 1 đến 9: 9 × 1 = 9 (chữ số).\n• Từ trang 10 đến 99: 90 × 2 = 180 (chữ số).\n• Từ trang 100 đến 200: 101 × 3 = 303 (chữ số).\nTổng số chữ số cần dùng: 9 + 180 + 303 = 492 (chữ số).\nĐáp số: 492 chữ số.',
    },
    rubricGuide: 'Đáp số: 492 chữ số (9 + 180 + 303 = 492).',
  }),

  clFill({
    id: 'toan_cl_b148',
    lessonId: 'toan_cl_cd10',
    difficulty: 'van_dung',
    prompt:
      'Bài 148: Để đánh số trang một cuốn sách từ trang 1 đến trang cuối cùng, người ta đã dùng hết đúng 1002 lượt chữ số. Hỏi cuốn sách đó dày bao nhiêu trang?',
    expression: 'Dùng hết 1002 chữ số để đánh số trang từ 1 ⇒ Số trang của cuốn sách = ?',
    steps: [
      {
        label: 'Số trang của cuốn sách',
        placeholder: 'Nhập số',
        displayAnswer: '370',
        acceptedAnswers: clIntAccepted(370, 'trang'),
      },
    ],
    hints: {
      step1: 'Các trang có 1 và 2 chữ số (từ 1 đến 99) dùng hết 9 + 180 = 189 chữ số.',
      step2: 'Số chữ số còn lại dành cho các trang có 3 chữ số: 1002 − 189 = 813 chữ số ⇒ số trang có 3 chữ số là 813 : 3!',
      step3:
        '• Trang 1 đến 99 dùng: 9 × 1 + 90 × 2 = 189 (chữ số).\n• Số chữ số dùng cho các trang có 3 chữ số: 1002 − 189 = 813 (chữ số).\n• Số trang có 3 chữ số là: 813 : 3 = 271 (trang).\n• Tổng số trang của cuốn sách là: 99 + 271 = 370 (trang).\nĐáp số: 370 trang.',
    },
    rubricGuide: 'Đáp số: 370 trang (99 + (1002 − 189) : 3 = 370).',
  }),
];
