import { Question } from '../../types/curriculum';
import { clFill, clIntAccepted, clMc, clTf } from './toanChonLocHelpers';

/**
 * 216 Bài toán chọn lọc – nâng cao Lớp 4 (Thầy Trần Hữu Hiếu – MATHX)
 * Phần 7: Chủ đề 13 (Bài 185 → Bài 202) & Chủ đề 14 (Bài 203 → Bài 216) — 32 bài.
 */
export const TOAN_CHON_LOC_PART7_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 13: THỰC TẾ: LỊCH, CHU KÌ, THỜI GIAN (Bài 185 → Bài 202)
  // =========================================================================
  clFill({
    id: 'toan_cl_b185',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 185: Một ô tô đi trên quãng đường dài 210 km. Trong 3 giờ đầu, ô tô đi với vận tốc 40 km/giờ. Phần quãng đường còn lại ô tô đi trong 3 giờ nữa thì đến đích. Tính vận tốc của ô tô trên phần quãng đường còn lại.',
    expression: 'Quãng đường 210 km; 3 giờ đầu 40 km/giờ; 3 giờ sau = ? km/giờ',
    steps: [
      {
        label: 'Vận tốc trên phần quãng đường còn lại (km/giờ)',
        placeholder: 'Nhập số',
        displayAnswer: '30',
        acceptedAnswers: clIntAccepted(30, 'km/giờ'),
      },
    ],
    hints: {
      step1: 'Tính quãng đường ô tô đi được trong 3 giờ đầu: 40 × 3 = 120 km.',
      step2: 'Tính quãng đường còn lại (210 − 120 = 90 km) rồi chia cho 3 giờ!',
      step3:
        '• Quãng đường đi được trong 3 giờ đầu: 40 × 3 = 120 (km).\n• Quãng đường còn lại: 210 − 120 = 90 (km).\n• Vận tốc trên phần quãng đường còn lại: 90 : 3 = 30 (km/giờ).\nĐáp số: 30 km/giờ.',
    },
    rubricGuide: 'Đáp số: 30 km/giờ ((210 − 120) : 3 = 30).',
  }),

  clFill({
    id: 'toan_cl_b186',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 186: Một ca nô đi từ bến A đến bến B cách nhau 36 km với vận tốc 12 km/giờ, rồi quay ngay trở về từ B về A với vận tốc 18 km/giờ. Tính tổng thời gian cả đi và về của ca nô.',
    expression: 'AB = 36 km; đi 12 km/giờ, về 18 km/giờ ⇒ Tổng thời gian = ? giờ',
    steps: [
      {
        label: 'Tổng thời gian cả đi và về (giờ)',
        placeholder: 'Nhập số',
        displayAnswer: '5',
        acceptedAnswers: clIntAccepted(5, 'giờ'),
      },
    ],
    hints: {
      step1: 'Tính riêng thời gian đi (36 : 12) và thời gian về (36 : 18).',
      step2: 'Cộng hai khoảng thời gian lại!',
      step3:
        '• Thời gian đi từ A đến B: 36 : 12 = 3 (giờ).\n• Thời gian đi từ B về A: 36 : 18 = 2 (giờ).\n• Tổng thời gian cả đi và về: 3 + 2 = 5 (giờ).\nĐáp số: 5 giờ.',
    },
    rubricGuide: 'Đáp số: 5 giờ (3 + 2 = 5 giờ).',
  }),

  clFill({
    id: 'toan_cl_b187',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 187: Một đoàn tàu dài 120 m chạy qua một cây cầu dài 480 m mất đúng 1 phút (tính từ lúc đầu tàu bắt đầu lên cầu đến lúc toa cuối cùng ra khỏi cầu). Tính vận tốc của đoàn tàu theo đơn vị m/giây.',
    expression: 'Đoàn tàu dài 120 m qua cầu dài 480 m hết 1 phút ⇒ Vận tốc = ? m/giây',
    steps: [
      {
        label: 'Vận tốc đoàn tàu (m/giây)',
        placeholder: 'Nhập số',
        displayAnswer: '10',
        acceptedAnswers: clIntAccepted(10, 'm/giây'),
      },
    ],
    hints: {
      step1: 'Khi đầu tàu vào cầu đến khi đuôi tàu ra khỏi cầu, đoàn tàu đi được quãng đường bằng (chiều dài cầu + chiều dài tàu)!',
      step2: 'Đổi 1 phút = 60 giây, rồi tính (480 + 120) : 60!',
      step3:
        '• Tổng quãng đường đoàn tàu đi được: 480 + 120 = 600 (m).\n• Đổi: 1 phút = 60 giây.\n• Vận tốc của đoàn tàu: 600 : 60 = 10 (m/giây).\nĐáp số: 10 m/giây.',
    },
    rubricGuide: 'Đáp số: 10 m/giây ((120 + 480) : 60 = 10).',
  }),

  clMc({
    id: 'toan_cl_b188',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 188: Hôm nay là thứ Bảy. Hỏi sau đúng 2026 ngày nữa sẽ là thứ mấy trong tuần?',
    options: ['Thứ Ba', 'Thứ Hai', 'Thứ Tư', 'Chủ nhật'],
    correctIndex: 0,
    explanation:
      'Một tuần có 7 ngày nên cứ sau 7 ngày thứ trong tuần lại lặp lại.\nThực hiện phép chia: 2026 : 7 = 289 (dư 3).\nĐếm tiến 3 ngày kể từ thứ Bảy: Chủ nhật (1) → thứ Hai (2) → thứ Ba (3).\nĐáp số: Thứ Ba.',
    hints: {
      step1: 'Lấy 2026 chia cho 7 để tìm số dư.',
      step2: '2026 = 7 × 289 + 3 (dư 3). Cộng thêm 3 ngày từ thứ Bảy!',
      step3:
        '• 2026 : 7 = 289 tuần và dư 3 ngày.\n• Sau 289 tuần tròn vẫn là thứ Bảy; thêm 3 ngày nữa: Chủ nhật, thứ Hai, thứ Ba.\nĐáp số: Thứ Ba.',
    },
  }),

  clFill({
    id: 'toan_cl_b189',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 189: Một chuỗi hạt được xâu lặp lại theo quy luật: xanh, đỏ, đỏ, vàng, xanh, đỏ, đỏ, vàng, … Hỏi hạt thứ 100 có màu gì và trong 100 hạt đầu tiên có bao nhiêu hạt màu đỏ?',
    expression: 'Chu kì 4 hạt (xanh, đỏ, đỏ, vàng) ⇒ Hạt thứ 100 và số hạt đỏ',
    steps: [
      {
        label: 'Màu của hạt thứ 100',
        placeholder: 'Ví dụ: Vàng',
        displayAnswer: 'Vàng',
        acceptedAnswers: ['Vàng', 'vàng', 'Vang', 'vang', 'màu vàng'],
      },
      {
        label: 'Số hạt đỏ trong 100 hạt đầu',
        placeholder: 'Nhập số',
        displayAnswer: '50',
        acceptedAnswers: clIntAccepted(50, 'hạt'),
      },
    ],
    hints: {
      step1: 'Mỗi chu kì gồm 4 hạt (xanh, đỏ, đỏ, vàng), trong đó có 2 hạt đỏ.',
      step2: '100 : 4 = 25 chu kì tròn (không dư) ⇒ hạt thứ 100 là hạt cuối cùng của chu kì thứ 25!',
      step3:
        '• Mỗi nhóm gồm 4 hạt (xanh, đỏ, đỏ, vàng).\n• 100 : 4 = 25 (nhóm tròn, dư 0) ⇒ hạt thứ 100 là hạt cuối của nhóm, tức màu vàng.\n• Mỗi nhóm có 2 hạt đỏ nên trong 25 nhóm (100 hạt đầu) có: 25 × 2 = 50 (hạt đỏ).\nĐáp số: Hạt thứ 100 màu vàng; có 50 hạt đỏ.',
    },
    rubricGuide: 'Đáp số: Màu vàng; 50 hạt đỏ.',
  }),

  clFill({
    id: 'toan_cl_b190',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 190: Một ca nô đi xuôi dòng sông với vận tốc 18 km/giờ và đi ngược dòng với vận tốc 12 km/giờ. Tính vận tốc của dòng nước.',
    expression: 'v xuôi = 18 km/giờ; v ngược = 12 km/giờ ⇒ v dòng nước = ? km/giờ',
    steps: [
      {
        label: 'Vận tốc dòng nước (km/giờ)',
        placeholder: 'Nhập số',
        displayAnswer: '3',
        acceptedAnswers: clIntAccepted(3, 'km/giờ'),
      },
    ],
    hints: {
      step1: 'v xuôi = v thực + v nước; v ngược = v thực − v nước ⇒ hiệu (v xuôi − v ngược) = 2 × v nước!',
      step2: 'v dòng nước = (v xuôi − v ngược) : 2 = (18 − 12) : 2.',
      step3:
        'Vận tốc của dòng nước là: (18 − 12) : 2 = 3 (km/giờ).\nĐáp số: 3 km/giờ.',
    },
    rubricGuide: 'Đáp số: 3 km/giờ ((18 − 12) : 2 = 3).',
  }),

  clFill({
    id: 'toan_cl_b191',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 191: Biết ngày 1 tháng 12 năm 2026 là thứ Ba. Hỏi ngày 25 tháng 12 năm 2026 là thứ mấy và tháng 12 năm 2026 có bao nhiêu ngày Chủ nhật?',
    expression: 'Ngày 1/12/2026 là thứ Ba ⇒ Ngày 25/12/2026 và số ngày Chủ nhật trong tháng 12',
    steps: [
      {
        label: 'Ngày 25/12/2026 là thứ mấy',
        placeholder: 'Ví dụ: Thứ Sáu',
        displayAnswer: 'Thứ Sáu',
        acceptedAnswers: ['Thứ Sáu', 'thứ Sáu', 'Thứ sáu', 'thứ sáu', 'Thứ 6', 'thứ 6'],
      },
      {
        label: 'Số ngày Chủ nhật trong tháng 12/2026',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: clIntAccepted(4, 'ngày'),
      },
    ],
    hints: {
      step1: 'Từ ngày 1 đến ngày 25 cách nhau 25 − 1 = 24 ngày; 24 : 7 = 3 dư 3 ⇒ cộng 3 ngày từ thứ Ba!',
      step2: 'Ngày Chủ nhật đầu tiên của tháng 12 là ngày mồng 6 (1 là thứ Ba → 6 là Chủ nhật). Cộng thêm 7 ngày liên tiếp trong tháng 12 (31 ngày)!',
      step3:
        '• Từ ngày 1 đến ngày 25 cách nhau: 25 − 1 = 24 (ngày). Vì 24 = 7 × 3 + 3 nên đếm tiến 3 ngày từ thứ Ba: thứ Tư, thứ Năm, thứ Sáu ⇒ ngày 25/12 là thứ Sáu.\n• Ngày 1 là thứ Ba ⇒ ngày Chủ nhật đầu tiên là ngày 6. Các ngày Chủ nhật trong tháng 12 (31 ngày) là: 6, 13, 20, 27 (ngày tiếp theo là 34 > 31) ⇒ có đúng 4 ngày Chủ nhật.\nĐáp số: Ngày 25/12 là thứ Sáu; tháng 12 có 4 ngày Chủ nhật.',
    },
    rubricGuide: 'Đáp số: Thứ Sáu; 4 ngày Chủ nhật (6, 13, 20, 27).',
  }),

  clFill({
    id: 'toan_cl_b192',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 192: Một xe buýt xuất phát lúc 6 giờ 30 phút để đi quãng đường dài 150 km với vận tốc 50 km/giờ. Giữa đường xe dừng nghỉ 30 phút. Hỏi xe buýt đến nơi lúc mấy giờ?',
    expression: 'Xuất phát 6 giờ 30 phút; đi 150 km (50 km/giờ); nghỉ 30 phút ⇒ Đến lúc ? giờ',
    steps: [
      {
        label: 'Giờ xe đến nơi (giờ)',
        placeholder: 'Nhập số giờ',
        displayAnswer: '10',
        acceptedAnswers: ['10', '10 giờ', '10:00', '10h'],
      },
    ],
    hints: {
      step1: 'Tính thời gian xe thực chạy: 150 : 50 = 3 giờ.',
      step2: 'Cộng thời gian xuất phát (6 giờ 30 phút) + 3 giờ chạy + 30 phút nghỉ!',
      step3:
        '• Thời gian xe chạy trên đường: 150 : 50 = 3 (giờ).\n• Thời điểm xe đến nơi: 6 giờ 30 phút + 3 giờ + 30 phút = 10 giờ.\nĐáp số: 10 giờ.',
    },
    rubricGuide: 'Đáp số: 10 giờ (6 giờ 30 phút + 3 giờ + 30 phút).',
  }),

  clFill({
    id: 'toan_cl_b193',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 193: Người ta trồng cây ở CẢ HAI BÊN của một đoạn đường thẳng dài 120 m, các cây cách đều nhau 4 m và ở cả hai đầu đường đều có trồng cây. Hỏi cần trồng tất cả bao nhiêu cây?',
    expression: 'Đường dài 120 m, cách 4 m, trồng cả 2 đầu và cả 2 bên ⇒ Tổng số cây = ?',
    steps: [
      {
        label: 'Tổng số cây cần trồng',
        placeholder: 'Nhập số',
        displayAnswer: '62',
        acceptedAnswers: clIntAccepted(62, 'cây'),
      },
    ],
    hints: {
      step1: 'Tính số cây ở MỘT bên đường trước: trồng cả 2 đầu nên số cây = số khoảng cách + 1!',
      step2: 'Một bên có 120 : 4 + 1 = 31 cây. Nhân đôi vì trồng cả hai bên đường!',
      step3:
        '• Số cây trồng ở một bên đường là: 120 : 4 + 1 = 31 (cây).\n• Tổng số cây trồng ở cả hai bên đường là: 31 × 2 = 62 (cây).\nĐáp số: 62 cây.',
    },
    rubricGuide: 'Đáp số: 62 cây ((120 : 4 + 1) × 2 = 62).',
  }),

  clFill({
    id: 'toan_cl_b194',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 194: Cho dãy số lặp theo chu kì: 1, 4, 2, 8, 5, 7, 1, 4, 2, 8, 5, 7, … Tìm số hạng thứ 2026 và tính tổng của 2026 số hạng đầu tiên của dãy.',
    expression: 'Chu kì 6 số (1, 4, 2, 8, 5, 7) ⇒ Số thứ 2026 và tổng 2026 số đầu',
    steps: [
      {
        label: 'Số hạng thứ 2026',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8),
      },
      {
        label: 'Tổng 2026 số hạng đầu tiên',
        placeholder: 'Nhập số',
        displayAnswer: '9114',
        acceptedAnswers: clIntAccepted(9114),
      },
    ],
    hints: {
      step1: 'Mỗi chu kì gồm 6 số (1, 4, 2, 8, 5, 7) có tổng 1 + 4 + 2 + 8 + 5 + 7 = 27.',
      step2: 'Chia 2026 cho 6: 2026 = 6 × 337 + 4 (dư 4) ⇒ số thứ 2026 là số thứ 4 của chu kì, và tổng = 337 × 27 + (tổng 4 số đầu)!',
      step3:
        '• Mỗi chu kì có 6 số: (1, 4, 2, 8, 5, 7), tổng mỗi chu kì: 1 + 4 + 2 + 8 + 5 + 7 = 27.\n• Ta có: 2026 = 6 × 337 + 4 (gồm 337 chu kì trọn vẹn và dư 4 số đầu: 1, 4, 2, 8).\n• Số hạng thứ 2026 là số thứ 4 của chu kì, tức là 8.\n• Tổng 2026 số hạng đầu tiên: 337 × 27 + (1 + 4 + 2 + 8) = 9099 + 15 = 9114.\nĐáp số: Số hạng thứ 2026 là 8; tổng 2026 số đầu là 9114.',
    },
    rubricGuide: 'Đáp số: Số hạng thứ 2026 là 8; tổng 2026 số đầu là 9114.',
  }),

  clFill({
    id: 'toan_cl_b195',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 195: Có 3 bóng đèn nhấp nháy đều đặn: bóng thứ nhất cứ 2 giây sáng 1 lần, bóng thứ hai cứ 3 giây sáng 1 lần, bóng thứ ba cứ 4 giây sáng 1 lần. Lúc 0 giây cả ba bóng cùng sáng. Hỏi từ giây thứ 0 đến giây thứ 60 (tính cả mốc 0 giây và mốc 60 giây), cả ba bóng cùng sáng tất cả bao nhiêu lần?',
    expression: 'Chu kì 2 s, 3 s, 4 s; từ 0 s đến 60 s (kể cả 2 mốc) ⇒ Cùng sáng ? lần',
    steps: [
      {
        label: 'Số lần cả ba bóng cùng sáng',
        placeholder: 'Nhập số',
        displayAnswer: '6',
        acceptedAnswers: clIntAccepted(6, 'lần'),
      },
    ],
    hints: {
      step1: 'Tìm chu kì lặp lại cả 3 bóng cùng sáng: số nhỏ nhất khác 0 chia hết cho 2, 3 và 4 là 12 giây!',
      step2: 'Đếm số mốc từ 0 đến 60 cách đều 12 giây (nhớ tính cả mốc 0 và mốc 60): 60 : 12 + 1!',
      step3:
        '• Cả ba bóng cùng sáng trở lại sau chu kì là bội chung nhỏ nhất của 2, 3 và 4, tức là 12 giây.\n• Các mốc cả ba bóng cùng sáng từ giây 0 đến giây 60 là: 0, 12, 24, 36, 48, 60.\n• Tổng số lần là: 60 : 12 + 1 = 6 (lần).\nĐáp số: 6 lần.',
    },
    rubricGuide: 'Đáp số: 6 lần (tại các mốc 0, 12, 24, 36, 48, 60 giây).',
  }),

  clFill({
    id: 'toan_cl_b196',
    lessonId: 'toan_cl_cd13',
    difficulty: 'co_ban',
    prompt:
      'Bài 196: An cứ 3 ngày lại đi bơi một lần, Bình cứ 4 ngày lại đi bơi một lần. Hôm nay hai bạn cùng đi bơi. Hỏi sau ít nhất bao nhiêu ngày nữa hai bạn lại cùng đi bơi?',
    expression: 'An: 3 ngày/lần; Bình: 4 ngày/lần ⇒ Sau ít nhất ? ngày gặp lại',
    steps: [
      {
        label: 'Số ngày ít nhất',
        placeholder: 'Nhập số',
        displayAnswer: '12',
        acceptedAnswers: clIntAccepted(12, 'ngày'),
      },
    ],
    hints: {
      step1: 'Số ngày phải đồng thời chia hết cho 3 và chia hết cho 4!',
      step2: 'Tìm số nhỏ nhất lớn hơn 0 chia hết cho cả 3 và 4.',
      step3:
        'Số ngày ít nhất để hai bạn lại cùng đi bơi là số nhỏ nhất khác 0 vừa chia hết cho 3 vừa chia hết cho 4, tức là 3 × 4 = 12 (ngày).\nĐáp số: 12 ngày.',
    },
    rubricGuide: 'Đáp số: 12 ngày.',
  }),

  clFill({
    id: 'toan_cl_b197',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 197: Lan mang tiền đi nhà sách: Lan mua sách hết một nửa số tiền mang đi, sau đó mua bút hết 1/3 số tiền còn lại thì cuối cùng còn 20 nghìn đồng. Hỏi lúc đầu Lan mang đi bao nhiêu nghìn đồng?',
    expression: 'Tiêu 1/2, rồi tiêu 1/3 số còn lại ⇒ còn 20 nghìn đồng. Ban đầu = ?',
    steps: [
      {
        label: 'Số tiền lúc đầu (nghìn đồng)',
        placeholder: 'Nhập số',
        displayAnswer: '60',
        acceptedAnswers: clIntAccepted(60, 'nghìn đồng'),
      },
    ],
    hints: {
      step1: 'Tính ngược từ cuối: 20 nghìn đồng là phần còn lại sau khi mua bút hết 1/3, nên 20 nghìn ứng với 2/3 số tiền sau khi mua sách!',
      step2: 'Số tiền sau khi mua sách là 20 : 2 × 3 = 30 nghìn đồng; đó là một nửa số tiền ban đầu!',
      step3:
        '• Sau khi mua bút hết 1/3 số tiền còn lại, phần còn lại (20 nghìn đồng) chiếm: 1 − 1/3 = 2/3 (số tiền sau khi mua sách).\n• Số tiền sau khi mua sách là: 20 : 2 × 3 = 30 (nghìn đồng).\n• Vì mua sách hết một nửa số tiền ban đầu nên lúc đầu Lan mang đi: 30 × 2 = 60 (nghìn đồng).\nĐáp số: 60 nghìn đồng.',
    },
    rubricGuide: 'Đáp số: 60 nghìn đồng.',
  }),

  clFill({
    id: 'toan_cl_b198',
    lessonId: 'toan_cl_cd13',
    difficulty: 'nang_cao',
    prompt:
      'Bài 198: Một chiếc đồng hồ bị chạy nhanh: cứ mỗi giờ đúng (60 phút thật) thì đồng hồ đó chạy được 65 phút. Lúc 6 giờ sáng, người ta chỉnh đồng hồ chạy đúng giờ. Hỏi khi chiếc đồng hồ đó chỉ 9 giờ 15 phút cùng ngày thì giờ đúng là mấy giờ?',
    expression: '60 phút thật → đồng hồ chạy 65 phút; từ 6:00 đến 9:15 ⇒ Giờ đúng = ?',
    steps: [
      {
        label: 'Giờ đúng (giờ)',
        placeholder: 'Nhập số giờ',
        displayAnswer: '9',
        acceptedAnswers: ['9', '9 giờ', '9:00', '9h'],
      },
    ],
    hints: {
      step1: 'Tính xem chiếc đồng hồ sai đã chạy được bao nhiêu phút kể từ lúc 6 giờ đến 9 giờ 15 phút!',
      step2: 'Từ 6 giờ đến 9 giờ 15 phút là 3 giờ 15 phút = 195 phút đồng hồ sai. Chia cho 65 phút/giờ thật!',
      step3:
        '• Khoảng thời gian trên đồng hồ sai từ 6 giờ đến 9 giờ 15 phút là: 3 giờ 15 phút = 3 × 60 + 15 = 195 (phút).\n• Vì cứ 1 giờ đúng đồng hồ sai chạy 65 phút nên thời gian thật đã trôi qua là: 195 : 65 = 3 (giờ).\n• Vậy giờ đúng là: 6 giờ + 3 giờ = 9 giờ.\nĐáp số: 9 giờ.',
    },
    rubricGuide: 'Đáp số: 9 giờ (195 : 65 = 3 giờ thật; 6 + 3 = 9 giờ).',
  }),

  clFill({
    id: 'toan_cl_b199',
    lessonId: 'toan_cl_cd13',
    difficulty: 'nang_cao',
    prompt:
      'Bài 199: Có 4 người muốn qua một cây cầu hẹp vào ban đêm với duy nhất 1 chiếc đèn pin. Mỗi lần qua cầu chỉ được tối đa 2 người và bắt buộc phải cầm theo đèn pin; khi 2 người cùng đi thì thời gian tính theo người đi chậm hơn. Thời gian qua cầu một mình của 4 người lần lượt là 1 phút, 2 phút, 5 phút và 10 phút. Hỏi thời gian ngắn nhất để cả 4 người qua hết cầu là bao nhiêu phút?',
    expression: '4 người (1, 2, 5, 10 phút), tối đa 2 người/lượt + 1 đèn pin ⇒ Ngắn nhất = ? phút',
    steps: [
      {
        label: 'Thời gian ngắn nhất (phút)',
        placeholder: 'Nhập số',
        displayAnswer: '17',
        acceptedAnswers: clIntAccepted(17, 'phút'),
      },
    ],
    hints: {
      step1: 'Nếu chỉ dùng người 1 phút đưa từng người qua thì mất 10 + 1 + 5 + 1 + 2 = 19 phút — chưa tối ưu! Hãy cho hai người CHẬM NHẤT (5 và 10 phút) đi CÙNG NHAU!',
      step2: 'Để 5 và 10 phút đi cùng nhau mà không ai trong hai người phải quay lại, trước đó phải để sẵn người nhanh (1 hoặc 2 phút) ở bờ bên kia!',
      step3:
        'Cách đi tối ưu hết đúng 17 phút:\n1. Người 1 và người 2 cùng qua cầu: mất 2 phút.\n2. Người 1 cầm đèn quay về: mất 1 phút.\n3. Người 5 và người 10 cùng qua cầu: mất 10 phút.\n4. Người 2 cầm đèn quay về: mất 2 phút.\n5. Người 1 và người 2 cùng qua cầu: mất 2 phút.\nTổng thời gian ngắn nhất: 2 + 1 + 10 + 2 + 2 = 17 (phút).\nĐáp số: 17 phút.',
    },
    rubricGuide: 'Đáp số: 17 phút (2 + 1 + 10 + 2 + 2 = 17 phút).',
  }),

  clFill({
    id: 'toan_cl_b200',
    lessonId: 'toan_cl_cd13',
    difficulty: 'nang_cao',
    prompt:
      'Bài 200: Một chiếc đồng hồ bị chạy chậm: cứ mỗi giờ đúng (60 phút thật) thì đồng hồ đó chỉ chạy được 56 phút (chậm 4 phút). Lúc 7 giờ sáng, người ta chỉnh đồng hồ đúng giờ. Hỏi khi chiếc đồng hồ đó chỉ 11 giờ 40 phút cùng ngày thì giờ đúng là mấy giờ?',
    expression: '60 phút thật → đồng hồ chạy 56 phút; từ 7:00 đến 11:40 ⇒ Giờ đúng = ?',
    steps: [
      {
        label: 'Giờ đúng (giờ)',
        placeholder: 'Nhập số giờ',
        displayAnswer: '12',
        acceptedAnswers: ['12', '12 giờ', '12:00', '12h'],
      },
    ],
    hints: {
      step1: 'Tính số phút đồng hồ chậm đã chạy từ 7 giờ đến 11 giờ 40 phút: 4 giờ 40 phút = 280 phút.',
      step2: 'Cứ 1 giờ thật đồng hồ chạy 56 phút ⇒ thời gian thật = 280 : 56 = 5 giờ!',
      step3:
        '• Khoảng thời gian trên đồng hồ sai từ 7 giờ đến 11 giờ 40 phút là: 4 giờ 40 phút = 4 × 60 + 40 = 280 (phút).\n• Thời gian thật đã trôi qua là: 280 : 56 = 5 (giờ).\n• Vậy giờ đúng là: 7 giờ + 5 giờ = 12 giờ.\nĐáp số: 12 giờ.',
    },
    rubricGuide: 'Đáp số: 12 giờ (280 : 56 = 5 giờ thật; 7 + 5 = 12 giờ).',
  }),

  clFill({
    id: 'toan_cl_b201',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 201: Hai vận động viên cùng xuất phát tại một điểm và chạy cùng chiều trên một đường chạy vòng tròn dài 400 m với vận tốc lần lượt là 250 m/phút và 150 m/phút. Hỏi sau bao nhiêu phút thì người chạy nhanh hơn vượt người chạy chậm hơn đúng 1 vòng (hai người gặp nhau lần đầu tiên sau khi xuất phát)?',
    expression: 'Đường vòng 400 m; chạy cùng chiều 250 m/phút và 150 m/phút ⇒ ? phút',
    steps: [
      {
        label: 'Thời gian để vượt đúng 1 vòng (phút)',
        placeholder: 'Nhập số',
        displayAnswer: '4',
        acceptedAnswers: clIntAccepted(4, 'phút'),
      },
    ],
    hints: {
      step1: 'Tính hiệu vận tốc của hai người: mỗi phút người nhanh hơn bỏ xa người chậm bao nhiêu mét?',
      step2: 'Hiệu vận tốc = 250 − 150 = 100 m/phút. Để vượt đúng 1 vòng (400 m) cần 400 : 100 phút!',
      step3:
        '• Mỗi phút người nhanh hơn chạy nhiều hơn người chậm là: 250 − 150 = 100 (m/phút).\n• Thời gian để người nhanh vượt người chậm đúng 1 vòng (400 m) là: 400 : 100 = 4 (phút).\nĐáp số: 4 phút.',
    },
    rubricGuide: 'Đáp số: 4 phút (400 : (250 − 150) = 4 phút).',
  }),

  clFill({
    id: 'toan_cl_b202',
    lessonId: 'toan_cl_cd13',
    difficulty: 'van_dung',
    prompt:
      'Bài 202: Lúc 7 giờ sáng, một xe máy xuất phát từ A đi với vận tốc 36 km/giờ. Đến 8 giờ sáng, một ô tô cũng xuất phát từ A đuổi theo xe máy với vận tốc 54 km/giờ. Hỏi ô tô đuổi kịp xe máy lúc mấy giờ?',
    expression: 'Xe máy đi lúc 7:00 (36 km/giờ); ô tô đuổi lúc 8:00 (54 km/giờ) ⇒ Gặp lúc ? giờ',
    steps: [
      {
        label: 'Thời điểm ô tô đuổi kịp xe máy (giờ)',
        placeholder: 'Nhập số giờ',
        displayAnswer: '10',
        acceptedAnswers: ['10', '10 giờ', '10:00', '10h'],
      },
    ],
    hints: {
      step1: 'Lúc 8 giờ (khi ô tô bắt đầu đi), xe máy đã đi trước 1 giờ nên cách A là 36 km.',
      step2: 'Mỗi giờ ô tô rút ngắn khoảng cách: 54 − 36 = 18 km ⇒ thời gian đuổi kịp là 36 : 18 = 2 giờ (tính từ 8 giờ)!',
      step3:
        '• Lúc 8 giờ, xe máy đã đi trước ô tô quãng đường: 36 × (8 − 7) = 36 (km).\n• Hiệu vận tốc của hai xe: 54 − 36 = 18 (km/giờ).\n• Thời gian để ô tô đuổi kịp xe máy: 36 : 18 = 2 (giờ).\n• Ô tô đuổi kịp xe máy lúc: 8 giờ + 2 giờ = 10 giờ.\nĐáp số: 10 giờ.',
    },
    rubricGuide: 'Đáp số: 10 giờ (8 giờ + 36 : 18 = 10 giờ).',
  }),

  // =========================================================================
  // CHỦ ĐỀ 14: BÀI TOÁN HAY ÔN THI HỌC BỔNG (Bài 203 → Bài 216)
  // =========================================================================
  clFill({
    id: 'toan_cl_b203',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 203: Trong một bài thi có 20 câu hỏi. Mỗi câu trả lời đúng được cộng 4 điểm, mỗi câu trả lời sai bị trừ 1 điểm (học sinh trả lời hết tất cả 20 câu). Bạn An đạt tổng cộng 60 điểm. Hỏi bạn An đã trả lời đúng bao nhiêu câu?',
    expression: '20 câu; đúng +4 điểm, sai −1 điểm; tổng 60 điểm ⇒ Số câu đúng = ?',
    steps: [
      {
        label: 'Số câu trả lời đúng',
        placeholder: 'Nhập số',
        displayAnswer: '16',
        acceptedAnswers: clIntAccepted(16, 'câu'),
      },
    ],
    hints: {
      step1: 'Dùng phương pháp giả thiết tạm: giả sử An làm đúng cả 20 câu thì được 20 × 4 = 80 điểm.',
      step2: 'Mỗi lần thay 1 câu đúng bằng 1 câu sai, số điểm giảm đi 4 + 1 = 5 điểm (chú ý là 4 + 1 = 5 chứ không phải 4 − 1)!',
      step3:
        '• Giả sử An trả lời đúng cả 20 câu thì tổng số điểm là: 20 × 4 = 80 (điểm).\n• Số điểm hụt đi so với giả sử là: 80 − 60 = 20 (điểm).\n• Mỗi câu sai thay cho câu đúng làm điểm giảm đi: 4 + 1 = 5 (điểm).\n• Số câu trả lời sai là: 20 : 5 = 4 (câu).\n• Số câu trả lời đúng là: 20 − 4 = 16 (câu).\nĐáp số: 16 câu đúng.',
    },
    rubricGuide: 'Đáp số: 16 câu đúng (sai 4 câu; thử lại: 16 × 4 − 4 × 1 = 60 điểm).',
  }),

  clFill({
    id: 'toan_cl_b204',
    lessonId: 'toan_cl_cd14',
    difficulty: 'co_ban',
    prompt:
      'Bài 204: Tích của 10 số tự nhiên liên tiếp đầu tiên: 1 × 2 × 3 × 4 × 5 × 6 × 7 × 8 × 9 × 10 tận cùng bằng bao nhiêu chữ số 0?',
    expression: 'Số chữ số 0 tận cùng của tích 1 × 2 × 3 × … × 10 = ?',
    steps: [
      {
        label: 'Số chữ số 0 tận cùng',
        placeholder: 'Nhập số',
        displayAnswer: '2',
        acceptedAnswers: clIntAccepted(2, 'chữ số 0'),
      },
    ],
    hints: {
      step1: 'Mỗi chữ số 0 tận cùng được tạo bởi một cặp thừa số (2 × 5) hoặc thừa số 10!',
      step2: 'Trong 1..10 có thừa số 5 (ghép với một số chẵn tạo 1 chữ số 0) và thừa số 10 (tạo thêm 1 chữ số 0)!',
      step3:
        'Trong tích từ 1 đến 10 có hai số chia hết cho 5 là 5 và 10 (tức có 2 thừa số 5), trong khi số thừa số 2 nhiều hơn hẳn.\nMỗi thừa số 5 ghép với một thừa số 2 tạo thành 10 (1 chữ số 0 tận cùng) ⇒ tích tận cùng bằng 2 chữ số 0.\n(Cụ thể: 1 × 2 × … × 10 = 3 628 800.)\nĐáp số: 2 chữ số 0.',
    },
    rubricGuide: 'Đáp số: 2 chữ số 0 (tích có đúng 2 thừa số 5 từ 5 và 10).',
  }),

  clFill({
    id: 'toan_cl_b205',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 205: Tìm số tự nhiên nhỏ nhất mà khi chia cho 3 dư 1, chia cho 4 dư 2 và chia cho 5 dư 3.',
    expression: 'Số tự nhiên nhỏ nhất chia 3 dư 1, chia 4 dư 2, chia 5 dư 3 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '58',
        acceptedAnswers: clIntAccepted(58),
      },
    ],
    hints: {
      step1: 'Nhận xét hiệu giữa số chia và số dư: 3 − 1 = 2; 4 − 2 = 2; 5 − 3 = 2 — đều thiếu đúng 2!',
      step2: 'Vậy (N + 2) chia hết cho cả 3, 4 và 5 ⇒ nhỏ nhất là 3 × 4 × 5 = 60!',
      step3:
        'Gọi số cần tìm là N. Vì 3 − 1 = 4 − 2 = 5 − 3 = 2 nên (N + 2) chia hết cho cả 3, 4 và 5.\nSố nhỏ nhất khác 0 chia hết cho 3, 4 và 5 là: 3 × 4 × 5 = 60.\nSuy ra N = 60 − 2 = 58.\nĐáp số: 58.',
    },
    rubricGuide: 'Đáp số: 58 (60 − 2 = 58).',
  }),

  clFill({
    id: 'toan_cl_b206',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 206: Có bao nhiêu số có 2 chữ số mà khi chia cho 4 dư 3 và khi chia cho 6 dư 5?',
    expression: 'Số các số có 2 chữ số chia 4 dư 3 và chia 6 dư 5 = ?',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8, 'số'),
      },
    ],
    hints: {
      step1: 'Vì 4 − 3 = 6 − 5 = 1 nên (N + 1) chia hết cho cả 4 và 6 (tức chia hết cho 12)!',
      step2: 'Các số có 2 chữ số dạng 12 × k − 1 là: 11, 23, 35, 47, 59, 71, 83, 95.',
      step3:
        '• Vì 4 − 3 = 6 − 5 = 1 nên (N + 1) chia hết cho cả 4 và 6, tức (N + 1) chia hết cho 12.\n• Các bội của 12 để N có 2 chữ số là: 12, 24, 36, 48, 60, 72, 84, 96.\n• Tương ứng có 8 số N là: 11, 23, 35, 47, 59, 71, 83, 95.\nĐáp số: 8 số.',
    },
    rubricGuide: 'Đáp số: 8 số (11, 23, 35, 47, 59, 71, 83, 95).',
  }),

  clFill({
    id: 'toan_cl_b207',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 207: Một lớp học có 36 học sinh. Trong đó 1/2 số học sinh biết bơi, 1/3 số học sinh biết chơi cờ vua và 1/6 số học sinh biết cả hai môn. Hỏi có bao nhiêu học sinh không biết cả hai môn đó?',
    expression: '36 HS; 1/2 biết bơi; 1/3 biết cờ vua; 1/6 biết cả hai ⇒ Không biết cả hai = ?',
    steps: [
      {
        label: 'Số học sinh không biết cả hai môn',
        placeholder: 'Nhập số',
        displayAnswer: '12',
        acceptedAnswers: clIntAccepted(12, 'học sinh'),
      },
    ],
    hints: {
      step1: 'Tính số bạn biết bơi (36 × 1/2 = 18), số bạn biết cờ vua (36 × 1/3 = 12) và số bạn biết cả hai (36 × 1/6 = 6).',
      step2: 'Dùng sơ đồ Ven: số bạn biết ÍT NHẤT 1 môn = 18 + 12 − 6 = 24 bạn!',
      step3:
        '• Số học sinh biết bơi: 36 : 2 = 18 (bạn).\n• Số học sinh biết chơi cờ vua: 36 : 3 = 12 (bạn).\n• Số học sinh biết cả hai môn: 36 : 6 = 6 (bạn).\n• Số học sinh biết ít nhất 1 trong 2 môn: 18 + 12 − 6 = 24 (bạn).\n• Số học sinh không biết cả hai môn: 36 − 24 = 12 (học sinh).\nĐáp số: 12 học sinh.',
    },
    rubricGuide: 'Đáp số: 12 học sinh (36 − (18 + 12 − 6) = 12).',
  }),

  clFill({
    id: 'toan_cl_b208',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 208: Có bao nhiêu số tự nhiên có 3 chữ số mà khi chia cho 4 dư 1 và khi chia cho 5 cũng dư 1?',
    expression: 'Số các số có 3 chữ số chia 4 dư 1 và chia 5 dư 1 = ?',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: clIntAccepted(45, 'số'),
      },
    ],
    hints: {
      step1: 'Gọi số cần tìm là N. Khi bớt 1 thì (N − 1) chia hết cho cả 4 và 5, tức chia hết cho 20!',
      step2: 'Các số có 3 chữ số dạng 20 × k + 1 chạy từ 101 đến 981 (khoảng cách 20) ⇒ (981 − 101) : 20 + 1!',
      step3:
        '• (N − 1) chia hết cho cả 4 và 5 nên (N − 1) chia hết cho 20 ⇒ N có dạng 20 × k + 1.\n• Số có 3 chữ số nhỏ nhất thỏa mãn là 101 (20 × 5 + 1); lớn nhất là 981 (20 × 49 + 1).\n• Số lượng các số là: (981 − 101) : 20 + 1 = 880 : 20 + 1 = 45 (số).\nĐáp số: 45 số.',
    },
    rubricGuide: 'Đáp số: 45 số ((981 − 101) : 20 + 1 = 45).',
  }),

  clFill({
    id: 'toan_cl_b209',
    lessonId: 'toan_cl_cd14',
    difficulty: 'nang_cao',
    prompt:
      'Bài 209: Có bao nhiêu cách đổi 100 nghìn đồng thành các tờ tiền mệnh giá 2 nghìn đồng và 5 nghìn đồng (có thể chỉ dùng một loại mệnh giá)?',
    expression: '2 × x + 5 × y = 100 (x, y là các số tự nhiên ≥ 0) ⇒ Số cách đổi = ?',
    steps: [
      {
        label: 'Tổng số cách đổi',
        placeholder: 'Nhập số',
        displayAnswer: '11',
        acceptedAnswers: clIntAccepted(11, 'cách'),
      },
    ],
    hints: {
      step1: 'Gọi x là số tờ 2 nghìn, y là số tờ 5 nghìn (x, y ≥ 0). Ta có: 2 × x + 5 × y = 100.',
      step2: 'Vì 100 và 2 × x đều là số chẵn nên 5 × y phải là số chẵn ⇒ y là SỐ CHẴN từ 0 đến 20 (0, 2, 4, …, 20)!',
      step3:
        'Gọi số tờ 2 nghìn là x, số tờ 5 nghìn là y (x ≥ 0, y ≥ 0). Ta có: 2 × x + 5 × y = 100.\n• Vì 2 × x và 100 đều chẵn nên 5 × y chẵn ⇒ y là số chẵn.\n• Mặt khác 5 × y ≤ 100 ⇒ y ≤ 20.\n• Vậy y có thể nhận các giá trị chẵn: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20 (mỗi giá trị y cho đúng 1 giá trị x = (100 − 5 × y) : 2).\n• Tổng số cách đổi là: (20 − 0) : 2 + 1 = 11 (cách).\nĐáp số: 11 cách.',
    },
    rubricGuide: 'Đáp số: 11 cách (y ∈ {0; 2; 4; …; 20}).',
  }),

  clFill({
    id: 'toan_cl_b210',
    lessonId: 'toan_cl_cd14',
    difficulty: 'co_ban',
    prompt:
      'Bài 210: Lớp 4B có 30 học sinh. Trong đó có 18 bạn thích môn Toán, 20 bạn thích môn Tiếng Việt và bạn nào cũng thích ít nhất một trong hai môn đó. Hỏi có bao nhiêu bạn thích cả hai môn Toán và Tiếng Việt?',
    expression: '30 HS; 18 thích Toán; 20 thích Tiếng Việt (ai cũng thích ≥ 1 môn) ⇒ Thích cả hai = ?',
    steps: [
      {
        label: 'Số bạn thích cả hai môn',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: clIntAccepted(8, 'bạn'),
      },
    ],
    hints: {
      step1: 'Cộng số bạn thích Toán và số bạn thích Tiếng Việt: 18 + 20 = 38 (lượt).',
      step2: 'Phần vượt quá 30 bạn chính là số bạn được đếm hai lần (tức số bạn thích cả hai môn)!',
      step3:
        'Số học sinh thích cả hai môn Toán và Tiếng Việt là:\n18 + 20 − 30 = 8 (bạn).\nĐáp số: 8 bạn.',
    },
    rubricGuide: 'Đáp số: 8 bạn (18 + 20 − 30 = 8).',
  }),

  clFill({
    id: 'toan_cl_b211',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 211: Dùng đúng 3 nhát cắt thẳng để cắt một chiếc bánh pi-da hình tròn (như hình vẽ minh họa). Hỏi ta có thể chia chiếc bánh thành nhiều nhất bao nhiêu miếng?',
    image: 'cl_b211_cat_pizza.svg',
    imageCaption: 'Hình vẽ Bài 211: Cắt chiếc bánh hình tròn bằng 3 nhát cắt thẳng đôi một cắt nhau trong bánh.',
    expression: 'Số miếng bánh tối đa với 3 nhát cắt thẳng = ?',
    steps: [
      {
        label: 'Số miếng bánh nhiều nhất',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: clIntAccepted(7, 'miếng'),
      },
    ],
    hints: {
      step1: 'Để nhiều miếng nhất, mỗi nhát cắt mới phải cắt TẤT CẢ các nhát cắt cũ tại các điểm phân biệt nằm bên trong chiếc bánh (không cắt đồng quy tại 1 điểm)!',
      step2: 'Ban đầu 1 miếng; nhát 1 thêm +1 (= 2); nhát 2 thêm +2 (= 4); nhát 3 thêm +3 (= 7)!',
      step3:
        '• Ban đầu: 1 miếng.\n• Nhát 1: thêm 1 miếng ⇒ 1 + 1 = 2 (miếng).\n• Nhát 2 (cắt nhát 1 bên trong bánh): thêm 2 miếng ⇒ 2 + 2 = 4 (miếng).\n• Nhát 3 (cắt cả 2 nhát trước tại 2 điểm phân biệt bên trong bánh): thêm 3 miếng ⇒ 4 + 3 = 7 (miếng).\nĐáp số: 7 miếng.',
    },
    rubricGuide: 'Đáp số: 7 miếng (1 + 1 + 2 + 3 = 7 miếng).',
  }),

  clFill({
    id: 'toan_cl_b212',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 212: Cho lưới gồm 9 điểm xếp đều thành hình vuông 3 × 3 (như hình vẽ). Hỏi có tất cả bao nhiêu hình vuông có 4 đỉnh nằm trong 9 điểm đó (tính cả các hình vuông đặt nghiêng)?',
    image: 'cl_b212_luoi_9_diem.svg',
    imageCaption: 'Hình vẽ Bài 212: Lưới 9 điểm 3 × 3 và hình vuông nghiêng ở bên trong.',
    expression: 'Số hình vuông tạo bởi 4 đỉnh từ lưới 9 điểm 3 × 3 = ?',
    steps: [
      {
        label: 'Tổng số hình vuông',
        placeholder: 'Nhập số',
        displayAnswer: '6',
        acceptedAnswers: clIntAccepted(6, 'hình vuông'),
      },
    ],
    hints: {
      step1: 'Đừng quên các hình vuông đặt NGHIÊNG (đỉnh là 4 trung điểm của 4 cạnh lưới)!',
      step2: 'Đếm từng loại: hình vuông thẳng cỡ 1 × 1 (4 hình), hình vuông thẳng cỡ 2 × 2 (1 hình), và hình vuông nghiêng (1 hình)!',
      step3:
        '• Hình vuông thẳng cạnh 1 đơn vị: 4 hình.\n• Hình vuông thẳng cạnh 2 đơn vị (bao ngoài): 1 hình.\n• Hình vuông nghiêng (nối 4 điểm giữa của 4 cạnh): 1 hình.\nTổng cộng: 4 + 1 + 1 = 6 (hình vuông).\nĐáp số: 6 hình vuông.',
    },
    rubricGuide: 'Đáp số: 6 hình vuông (4 + 1 + 1 = 6).',
  }),

  clFill({
    id: 'toan_cl_b213',
    lessonId: 'toan_cl_cd14',
    difficulty: 'nang_cao',
    prompt:
      'Bài 213: Một cầu thang có 6 bậc. Mỗi bước đi, Minh có thể bước lên 1 bậc, 2 bậc hoặc 3 bậc. Hỏi Minh có tất cả bao nhiêu cách bước lên hết 6 bậc cầu thang đó?',
    expression: 'Số cách bước lên 6 bậc cầu thang (mỗi bước 1, 2 hoặc 3 bậc) = ?',
    steps: [
      {
        label: 'Tổng số cách bước lên 6 bậc',
        placeholder: 'Nhập số',
        displayAnswer: '24',
        acceptedAnswers: clIntAccepted(24, 'cách'),
      },
    ],
    hints: {
      step1: 'Gọi F(n) là số cách lên n bậc. Với n ≥ 4, bước cuối có thể lên 1, 2 hoặc 3 bậc nên F(n) = F(n − 1) + F(n − 2) + F(n − 3)!',
      step2: 'Tính các giá trị khởi đầu: F(1) = 1; F(2) = 2 (1+1, 2); F(3) = 4 (1+1+1, 1+2, 2+1, 3). Rồi cộng 3 số liền trước đến F(6)!',
      step3:
        'Gọi F(n) là số cách lên n bậc:\n• F(1) = 1\n• F(2) = 2\n• F(3) = 4\n• F(4) = 1 + 2 + 4 = 7\n• F(5) = 2 + 4 + 7 = 13\n• F(6) = 4 + 7 + 13 = 24.\nĐáp số: 24 cách.',
    },
    rubricGuide: 'Đáp số: 24 cách (1, 2, 4, 7, 13, 24).',
  }),

  clTf({
    id: 'toan_cl_b214',
    lessonId: 'toan_cl_cd14',
    difficulty: 'nang_cao',
    prompt:
      'Bài 214: Điền 9 số từ 1 đến 9 vào bảng ô vuông 3 × 3 (như hình vẽ) để tạo thành bảng ma phương (tổng mỗi hàng, mỗi cột và mỗi đường chéo đều bằng nhau). Xét các bước chứng tỏ ô chính giữa bắt buộc phải là số 5:',
    image: 'cl_b214_ma_phuong_3x3.svg',
    imageCaption: 'Hình vẽ Bài 214: Bảng ma phương 3 × 3 điền 9 số từ 1 đến 9.',
    statements: [
      {
        label: 'a)',
        text: 'Tổng của cả 9 số từ 1 đến 9 là 45, nên tổng mỗi hàng, mỗi cột và mỗi đường chéo đều bằng 45 : 3 = 15.',
        isTrue: true,
        explanation: '3 hàng có tổng bằng nhau và tổng chung là 45 ⇒ hằng số ma phương bằng 45 : 3 = 15.',
      },
      {
        label: 'b)',
        text: 'Xét 4 đường đi qua ô chính giữa (1 hàng giữa, 1 cột giữa và 2 đường chéo): tổng cả 4 đường này là 4 × 15 = 60.',
        isTrue: true,
        explanation: 'Mỗi đường có tổng 15 nên 4 đường có tổng 4 × 15 = 60.',
      },
      {
        label: 'c)',
        text: 'Trong 4 đường đi qua tâm, 8 ô xung quanh mỗi ô xuất hiện đúng 1 lần, riêng ô chính giữa x xuất hiện 4 lần ⇒ 45 + 3 × x = 60 ⇒ x = 5.',
        isTrue: true,
        explanation: 'Tổng 4 đường = (tổng cả 9 ô) + 3 × x = 45 + 3 × x = 60 ⇒ 3 × x = 15 ⇒ x = 5!',
      },
      {
        label: 'd)',
        text: 'Các ô ở 4 góc của bảng ma phương 3 × 3 (điền 1..9) có thể điền các số lẻ 1, 3, 7, 9.',
        isTrue: false,
        explanation: 'Sai! 4 góc nằm trên 3 đường tổng 15 nên phải là 4 số chẵn (2, 4, 6, 8); ví dụ bảng 8–1–6 / 3–5–7 / 4–9–2.',
      },
    ],
    hints: {
      step1: 'Tính tổng 9 số 1 + 2 + … + 9 = 45 ⇒ tổng mỗi hàng, cột, đường chéo bằng 45 : 3 = 15.',
      step2: 'Cộng 4 đường đi qua ô chính giữa x (hàng giữa + cột giữa + 2 đường chéo): tổng bằng 4 × 15 = 60, và bằng (tổng 9 ô) + 3 × x!',
      step3:
        '• Tổng cả 9 số từ 1 đến 9 là: (1 + 9) × 9 : 2 = 45 ⇒ tổng mỗi hàng, mỗi cột, mỗi đường chéo đều là: 45 : 3 = 15.\n• Gọi số ở ô chính giữa là x. Cộng 4 đường đi qua tâm (hàng giữa, cột giữa và 2 đường chéo), ta thấy 8 ô xung quanh mỗi ô tính 1 lần, riêng ô giữa x tính 4 lần (dư 3 lần).\n• Ta có: 45 + 3 × x = 4 × 15 = 60 ⇒ 3 × x = 15 ⇒ x = 5.\nVậy ô chính giữa bắt buộc phải là số 5.',
    },
    rubricGuide: 'Tổng 4 đường qua tâm = 4 × 15 = 60 = 45 + 3 × x ⇒ ô chính giữa x = 5.',
  }),

  clFill({
    id: 'toan_cl_b215',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 215: Trong các số tự nhiên từ 1 đến 100, có tất cả bao nhiêu số chia hết cho 2 hoặc chia hết cho 3?',
    expression: 'Số các số trong 1..100 chia hết cho 2 hoặc chia hết cho 3 = ?',
    steps: [
      {
        label: 'Số lượng số thỏa mãn',
        placeholder: 'Nhập số',
        displayAnswer: '67',
        acceptedAnswers: clIntAccepted(67, 'số'),
      },
    ],
    hints: {
      step1: 'Dùng nguyên lí bù trừ (sơ đồ Ven): (chia hết cho 2) + (chia hết cho 3) − (chia hết cho cả 2 và 3, tức chia hết cho 6)!',
      step2: 'Trong 1..100: chia hết cho 2 có 100 : 2 = 50 số; chia hết cho 3 có 99 : 3 = 33 số; chia hết cho 6 có 96 : 6 = 16 số!',
      step3:
        '• Số các số từ 1 đến 100 chia hết cho 2 là: 100 : 2 = 50 (số).\n• Số các số từ 1 đến 100 chia hết cho 3 là: (99 − 3) : 3 + 1 = 33 (số).\n• Số các số chia hết cho cả 2 và 3 (tức chia hết cho 6) là: (96 − 6) : 6 + 1 = 16 (số).\n• Số các số chia hết cho 2 hoặc chia hết cho 3 là: 50 + 33 − 16 = 67 (số).\nĐáp số: 67 số.',
    },
    rubricGuide: 'Đáp số: 67 số (50 + 33 − 16 = 67).',
  }),

  clFill({
    id: 'toan_cl_b216',
    lessonId: 'toan_cl_cd14',
    difficulty: 'van_dung',
    prompt:
      'Bài 216: Tìm số tự nhiên lớn nhất có 3 chữ số mà khi chia cho 7 dư 2 và khi chia cho 11 cũng dư 2.',
    expression: 'Số 3 chữ số lớn nhất chia 7 dư 2 và chia 11 dư 2 = ?',
    steps: [
      {
        label: 'Số cần tìm',
        placeholder: 'Nhập số',
        displayAnswer: '926',
        acceptedAnswers: clIntAccepted(926),
      },
    ],
    hints: {
      step1: 'Gọi số cần tìm là N. Khi bớt 2 thì (N − 2) chia hết cho cả 7 và 11, tức chia hết cho 7 × 11 = 77!',
      step2: 'Tìm bội lớn nhất của 77 sao cho 77 × k + 2 ≤ 999: 997 : 77 = 12 dư 73 ⇒ k = 12!',
      step3:
        'Gọi số cần tìm là N (N ≤ 999). Vì N chia cho 7 dư 2 và chia cho 11 dư 2 nên (N − 2) chia hết cho cả 7 và 11 ⇒ (N − 2) chia hết cho 7 × 11 = 77.\nTa có: (999 − 2) : 77 = 997 : 77 = 12 (dư 73).\nVậy số lớn nhất cần tìm là: 77 × 12 + 2 = 924 + 2 = 926.\nThử lại: 926 = 7 × 132 + 2; 926 = 11 × 84 + 2 (đúng!).\nĐáp số: 926.',
    },
    rubricGuide: 'Đáp số: 926 (77 × 12 + 2 = 926).',
  }),
];
