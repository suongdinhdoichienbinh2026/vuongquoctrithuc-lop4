import { Question } from '../../types/curriculum';
import { iqFill, iqFormatNum, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd13_p1_1';

function conv1(
  num: number,
  page: string,
  expr: string,
  ans: number,
  unit: string,
  hint1: string,
  hint2: string,
  guide: string,
  diff: 'co_ban' | 'van_dung' | 'nang_cao' = 'co_ban',
): Question {
  const disp = iqFormatNum(ans);
  return iqFill({
    id: `toan_iq_cd13_p1_b${num}`,
    lessonId: L,
    sourceRef: `Chuyên đề 13 (Phần I – Bài ${num}, ${page})`,
    difficulty: diff,
    prompt: `Điền số thích hợp vào chỗ chấm: ${expr}`,
    expression: expr,
    steps: [
      {
        label: `Số cần điền (${unit})`,
        placeholder: `Nhập số (${unit})`,
        displayAnswer: disp,
        acceptedAnswers: iqIntAccepted(ans, unit),
      },
    ],
    hints: {
      step1: hint1,
      step2: hint2,
      step3: `Kết quả đúng là ${disp} ${unit}.`,
    },
    rubricGuide: guide,
  });
}

export const TOAN_IQ_CD13_PART1_QUESTIONS: Question[] = [
  // =========================================================================
  // LÝ THUYẾT & BÀI TẬP MINH HỌA (tr. 2–8)
  // =========================================================================
  iqFill({
    id: 'toan_iq_cd13_lt_btmh1',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Lý thuyết – Bài tập minh họa 1, tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Quan sát bảng hệ thống đơn vị đo độ dài và điền số thích hợp vào các chỗ chấm sau:',
    expression: '2 km = ... m ;   8 hm = ... m ;   16 dam = ... m',
    image: 'cd13_bang_don_vi_do.svg',
    imageCaption: 'Bảng đơn vị đo khối lượng, độ dài và diện tích (Chuyên đề 13)',
    steps: [
      {
        label: '2 km = ... m',
        placeholder: 'Nhập số (m)',
        displayAnswer: '2000',
        acceptedAnswers: iqIntAccepted(2000, 'm'),
      },
      {
        label: '8 hm = ... m',
        placeholder: 'Nhập số (m)',
        displayAnswer: '800',
        acceptedAnswers: iqIntAccepted(800, 'm'),
      },
      {
        label: '16 dam = ... m',
        placeholder: 'Nhập số (m)',
        displayAnswer: '160',
        acceptedAnswers: iqIntAccepted(160, 'm'),
      },
    ],
    hints: {
      step1: 'Hai đơn vị đo độ dài liền kề gấp kém nhau 10 lần: 1 km = 1000 m, 1 hm = 100 m, 1 dam = 10 m.',
      step2: 'Nhân lần lượt: 2 × 1000; 8 × 100; 16 × 10.',
      step3: '2 km = 2000 m; 8 hm = 800 m; 16 dam = 160 m.',
    },
    rubricGuide:
      '• 1 km = 1000 m ⇒ 2 km = 2000 m.\n• 1 hm = 100 m ⇒ 8 hm = 800 m.\n• 1 dam = 10 m ⇒ 16 dam = 160 m.',
  }),

  iqFill({
    id: 'toan_iq_cd13_lt_tg',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Lý thuyết – Các phép tính số đo thời gian, tr. 4–7)',
    difficulty: 'van_dung',
    prompt: 'Vận dụng quy tắc đổi và tính số đo thời gian để hoàn thành 4 phép tính mẫu sau:',
    expression:
      'a) 8 phút 1/4 phút = ... giây   |   b) 4 ngày 10 giờ − 2 ngày 16 giờ = ... giờ\nc) 2 phút 35 giây × 4 = ... giây   |   d) 10 phút 24 giây : 4 = ... giây',
    steps: [
      {
        label: 'a) 8 phút 1/4 phút (giây)',
        placeholder: 'Nhập số giây',
        displayAnswer: '495',
        acceptedAnswers: iqIntAccepted(495, 'giây'),
      },
      {
        label: 'b) 4 ngày 10 giờ − 2 ngày 16 giờ (đổi ra giờ)',
        placeholder: 'Nhập số giờ',
        displayAnswer: '42',
        acceptedAnswers: [...iqIntAccepted(42, 'giờ'), '1 ngày 18 giờ'],
      },
      {
        label: 'c) 2 phút 35 giây × 4 (đổi ra giây)',
        placeholder: 'Nhập số giây',
        displayAnswer: '620',
        acceptedAnswers: [...iqIntAccepted(620, 'giây'), '10 phút 20 giây'],
      },
      {
        label: 'd) 10 phút 24 giây : 4 (đổi ra giây)',
        placeholder: 'Nhập số giây',
        displayAnswer: '156',
        acceptedAnswers: [...iqIntAccepted(156, 'giây'), '2 phút 36 giây'],
      },
    ],
    hints: {
      step1: 'Đổi cùng về một đơn vị nhỏ (giây hoặc giờ) rồi thực hiện phép tính, sau đó có thể đổi ngược về đơn vị lớn.',
      step2: 'a) 8 × 60 + 60 : 4; b) 106 − 64; c) 155 × 4; d) 624 : 4.',
      step3: 'Kết quả: 495 giây; 42 giờ (= 1 ngày 18 giờ); 620 giây (= 10 phút 20 giây); 156 giây (= 2 phút 36 giây).',
    },
    rubricGuide:
      '• a) 8 phút 1/4 phút = 480 + 15 = 495 giây (tương tự 7 phút = 420 giây; 1/3 giờ = 20 phút; 2 phút 35 giây = 155 giây).\n' +
      '• b) 4 ngày 10 giờ − 2 ngày 16 giờ = 106 giờ − 64 giờ = 42 giờ = 1 ngày 18 giờ.\n' +
      '• c) 2 phút 35 giây × 4 = 155 giây × 4 = 620 giây = 10 phút 20 giây.\n' +
      '• d) 10 phút 24 giây : 4 = 624 giây : 4 = 156 giây = 2 phút 36 giây.',
  }),

  // =========================================================================
  // PHẦN I – BÀI 1 ĐẾN BÀI 65 (tr. 8–10, đáp án tr. 21–24)
  // =========================================================================
  conv1(1, 'tr. 8', '9 tạ 6 hg = ... hg', 9006, 'hg', '1 tạ = 100 kg = 1000 hg.', '9 tạ = 9000 hg, cộng thêm 6 hg.', '9 tạ 6 hg = 9000 hg + 6 hg = 9006 hg.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 2, tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Có 4 gói kẹo và 3 gói bánh. Mỗi gói kẹo nặng 500 g, mỗi gói bánh nặng 250 g. Hỏi cả bánh và kẹo nặng tất cả bao nhiêu gam?',
    expression: '4 × 500 g + 3 × 250 g = ... g',
    steps: [
      {
        label: 'Tổng khối lượng bánh và kẹo (g)',
        placeholder: 'Nhập số gam',
        displayAnswer: '2750',
        acceptedAnswers: [...iqIntAccepted(2750, 'g'), ...iqIntAccepted(2750, 'gam')],
      },
    ],
    hints: {
      step1: 'Tính riêng khối lượng 4 gói kẹo và khối lượng 3 gói bánh.',
      step2: 'Kẹo: 4 × 500 = 2000 g; bánh: 3 × 250 = 750 g.',
      step3: 'Tổng khối lượng: 2000 + 750 = 2750 g.',
    },
    rubricGuide: '• 4 gói kẹo nặng: 4 × 500 = 2000 (g).\n• 3 gói bánh nặng: 3 × 250 = 750 (g).\n• Tổng cộng: 2000 + 750 = 2750 (g).',
  }),

  conv1(3, 'tr. 8', '3 giờ 24 phút = ... phút', 204, 'phút', '1 giờ = 60 phút.', '3 × 60 + 24 = 204.', '3 giờ 24 phút = 180 phút + 24 phút = 204 phút.'),
  conv1(4, 'tr. 8', '6 tấn 5 kg = ... kg', 6005, 'kg', '1 tấn = 1000 kg.', '6 × 1000 + 5 = 6005.', '6 tấn 5 kg = 6000 kg + 5 kg = 6005 kg.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 5, tr. 8)',
    difficulty: 'van_dung',
    prompt: 'Trong một cuộc thi chạy, Hùng chạy hết 3 phút 12 giây, Nam chạy hết 2 phút 45 giây và Toàn chạy hết 3 phút 5 giây. Tính tổng thời gian chạy của cả ba bạn.',
    expression: '3 phút 12 giây + 2 phút 45 giây + 3 phút 5 giây = ... phút ... giây',
    steps: [
      {
        label: 'Số phút',
        placeholder: 'Nhập số phút',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9, 'phút'),
      },
      {
        label: 'Số giây',
        placeholder: 'Nhập số giây',
        displayAnswer: '2',
        acceptedAnswers: iqIntAccepted(2, 'giây'),
      },
    ],
    hints: {
      step1: 'Cộng riêng số phút với số phút, số giây với số giây.',
      step2: 'Tổng: 8 phút 62 giây. Đổi 62 giây = 1 phút 2 giây.',
      step3: 'Tổng thời gian là 9 phút 2 giây.',
    },
    rubricGuide: '3 phút 12 giây + 2 phút 45 giây + 3 phút 5 giây = 8 phút 62 giây = 9 phút 2 giây.',
  }),

  conv1(6, 'tr. 8', '1/4 giờ = ... phút', 15, 'phút', '1 giờ = 60 phút.', 'Lấy 60 : 4.', '1/4 giờ = 60 : 4 = 15 phút.'),
  conv1(7, 'tr. 8', '1 nửa thế kỉ và 6 năm = ... năm', 56, 'năm', '1 thế kỉ = 100 năm nên nửa thế kỉ = 50 năm.', '50 + 6 = 56.', '1 nửa thế kỉ và 6 năm = 50 + 6 = 56 năm.'),
  conv1(8, 'tr. 8', '1/4 tạ = ... kg', 25, 'kg', '1 tạ = 100 kg.', '100 : 4 = 25.', '1/4 tạ = 100 : 4 = 25 kg.'),
  conv1(9, 'tr. 8', '6 tạ + 15 yến = ... kg', 750, 'kg', '1 tạ = 100 kg; 1 yến = 10 kg.', '600 + 150 = 750.', '6 tạ + 15 yến = 600 kg + 150 kg = 750 kg.'),
  conv1(10, 'tr. 8', '12 kg 85 g = ... g', 12085, 'g', '1 kg = 1000 g.', '12 × 1000 + 85 = 12 085.', '12 kg 85 g = 12 000 g + 85 g = 12 085 g.'),

  iqMc({
    id: 'toan_iq_cd13_p1_b11',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 11, tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Chọn dấu thích hợp (> ; < ; =) để điền vào chỗ chấm: 1 phút 10 giây ... 100 giây.',
    options: ['<', '>', '=', 'Không so sánh được'],
    correctIndex: 0,
    explanation: 'Đổi 1 phút 10 giây = 60 giây + 10 giây = 70 giây. Vì 70 giây < 100 giây nên điền dấu <.',
    hints: {
      step1: 'Đổi 1 phút 10 giây sang đơn vị giây.',
      step2: '1 phút 10 giây = 70 giây.',
      step3: '70 giây < 100 giây nên chọn dấu <.',
    },
  }),

  conv1(12, 'tr. 8', '6 tấn 6 tạ 6 kg = ... kg', 6606, 'kg', '1 tấn = 1000 kg; 1 tạ = 100 kg.', '6000 + 600 + 6 = 6606.', '6 tấn 6 tạ 6 kg = 6000 + 600 + 6 = 6606 kg.'),
  conv1(13, 'tr. 9', '15 tấn 3 tạ 8 kg = ... kg', 15308, 'kg', '1 tấn = 1000 kg; 1 tạ = 100 kg.', '15 000 + 300 + 8 = 15 308.', '15 tấn 3 tạ 8 kg = 15 000 + 300 + 8 = 15 308 kg.'),
  conv1(14, 'tr. 9', '5 tấn 6 kg = ... kg', 5006, 'kg', '1 tấn = 1000 kg.', '5000 + 6 = 5006.', '5 tấn 6 kg = 5000 + 6 = 5006 kg.'),
  conv1(15, 'tr. 9', '4 tấn 15 tạ = ... kg', 5500, 'kg', '4 tấn = 4000 kg; 15 tạ = 1500 kg.', '4000 + 1500 = 5500.', '4 tấn 15 tạ = 4000 kg + 1500 kg = 5500 kg.'),
  conv1(16, 'tr. 9', '2000 kg = ... tấn', 2, 'tấn', '1000 kg = 1 tấn.', '2000 : 1000 = 2.', '2000 kg = 2 tấn.'),
  conv1(17, 'tr. 9', '229 g + 571 g = ... hg', 8, 'hg', 'Cộng theo gam trước, rồi đổi sang hg (100 g = 1 hg).', '229 + 571 = 800 g = 8 hg.', '229 g + 571 g = 800 g = 8 hg.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b18',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 18, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm: 225 giây = ... phút ... giây.',
    expression: '225 giây = ... phút ... giây',
    steps: [
      { label: 'Số phút', placeholder: 'Nhập số phút', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3, 'phút') },
      { label: 'Số giây', placeholder: 'Nhập số giây', displayAnswer: '45', acceptedAnswers: iqIntAccepted(45, 'giây') },
    ],
    hints: {
      step1: 'Lấy 225 chia cho 60 để tìm số phút (thương) và số giây dư.',
      step2: '225 : 60 = 3 (dư 45).',
      step3: '225 giây = 3 phút 45 giây.',
    },
    rubricGuide: 'Vì 225 : 60 = 3 dư 45 nên 225 giây = 3 phút 45 giây.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b19',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 19, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Năm 40 Hai Bà Trưng khởi nghĩa. Năm đó thuộc thế kỉ thứ mấy?',
    expression: 'Năm 40 thuộc thế kỉ thứ ...',
    steps: [
      {
        label: 'Thế kỉ thứ',
        placeholder: 'Nhập 1 hoặc I',
        displayAnswer: '1',
        acceptedAnswers: ['1', 'I', 'thứ 1', 'thế kỉ 1', 'thế kỉ I'],
      },
    ],
    hints: {
      step1: 'Từ năm 1 đến năm 100 thuộc thế kỉ thứ nhất (thế kỉ I).',
      step2: 'Năm 40 nằm trong khoảng từ năm 1 đến năm 100.',
      step3: 'Năm 40 thuộc thế kỉ thứ 1 (thế kỉ I).',
    },
    rubricGuide: 'Từ năm 1 đến năm 100 là thế kỉ thứ nhất ⇒ năm 40 thuộc thế kỉ thứ 1 (I).',
  }),

  conv1(20, 'tr. 9', '4 kg 5 g = ... g', 4005, 'g', '1 kg = 1000 g.', '4000 + 5 = 4005.', '4 kg 5 g = 4000 + 5 = 4005 g.'),
  conv1(21, 'tr. 9', '5 tạ 23 yến = ... kg', 730, 'kg', '5 tạ = 500 kg; 23 yến = 230 kg.', '500 + 230 = 730.', '5 tạ 23 yến = 500 kg + 230 kg = 730 kg.'),

  iqMc({
    id: 'toan_iq_cd13_p1_b22',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 22, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Trong các số đo khối lượng dưới đây, số đo nào lớn nhất?',
    options: ['1 kg 45 g', '1 kg 50 g', '1 kg 350 g', '12 hg 50 g'],
    correctIndex: 2,
    explanation: 'Đổi sang gam: 1 kg 45 g = 1045 g; 1 kg 50 g = 1050 g; 1 kg 350 g = 1350 g; 12 hg 50 g = 1250 g. Số đo lớn nhất là 1 kg 350 g.',
    hints: {
      step1: 'Đổi cả bốn số đo về cùng đơn vị gam (g).',
      step2: 'So sánh 1045 g, 1050 g, 1350 g và 1250 g.',
      step3: 'Số đo lớn nhất là 1 kg 350 g.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b23',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 23, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Con voi nặng 2 tấn 6 tạ. Con bò nhẹ hơn con voi 24 tạ. Hỏi cả hai con nặng tất cả bao nhiêu tạ?',
    expression: 'Tổng cân nặng của voi và bò = ... tạ',
    steps: [
      { label: 'Tổng cân nặng (tạ)', placeholder: 'Nhập số tạ', displayAnswer: '28', acceptedAnswers: iqIntAccepted(28, 'tạ') },
    ],
    hints: {
      step1: 'Đổi 2 tấn 6 tạ = 26 tạ.',
      step2: 'Con bò nặng: 26 − 24 = 2 tạ.',
      step3: 'Cả hai con nặng: 26 + 2 = 28 tạ.',
    },
    rubricGuide: '• Đổi: 2 tấn 6 tạ = 26 tạ.\n• Con bò nặng: 26 − 24 = 2 (tạ).\n• Cả hai con nặng: 26 + 2 = 28 (tạ).',
  }),

  conv1(24, 'tr. 9', '2 yến = ... kg', 20, 'kg', '1 yến = 10 kg.', '2 × 10 = 20.', '2 yến = 20 kg.'),
  conv1(25, 'tr. 9', '905 yến : 5 = ... yến', 181, 'yến', 'Thực hiện phép chia số tự nhiên rồi giữ nguyên đơn vị yến.', '905 : 5 = 181.', '905 yến : 5 = 181 yến.'),
  conv1(26, 'tr. 9', '400 kg = ... tạ', 4, 'tạ', '100 kg = 1 tạ.', '400 : 100 = 4.', '400 kg = 4 tạ.'),
  conv1(27, 'tr. 9', '8 tạ = ... yến', 80, 'yến', '1 tạ = 10 yến.', '8 × 10 = 80.', '8 tạ = 80 yến.'),
  conv1(28, 'tr. 9', '2 kg = ... hg', 20, 'hg', '1 kg = 10 hg.', '2 × 10 = 20.', '2 kg = 20 hg.'),
  conv1(29, 'tr. 9', '2 yến = ... kg', 20, 'kg', '1 yến = 10 kg.', '2 × 10 = 20.', '2 yến = 20 kg (câu ôn tập lại quy đổi yến sang kg theo đề gốc).'),
  conv1(30, 'tr. 9', '713 tấn − 96 tấn = ... tấn', 617, 'tấn', 'Trừ hai số đo cùng đơn vị tấn.', '713 − 96 = 617.', '713 tấn − 96 tấn = 617 tấn.'),
  conv1(31, 'tr. 9', '3 phút 15 giây = ... giây', 195, 'giây', '1 phút = 60 giây.', '3 × 60 + 15 = 195.', '3 phút 15 giây = 180 + 15 = 195 giây.'),
  conv1(32, 'tr. 9', '2 km 3 dam = ... m', 2030, 'm', '1 km = 1000 m; 1 dam = 10 m.', '2000 + 30 = 2030.', '2 km 3 dam = 2000 m + 30 m = 2030 m.'),
  conv1(33, 'tr. 9', '3 hm 5 m = ... m', 305, 'm', '1 hm = 100 m.', '300 + 5 = 305.', '3 hm 5 m = 300 m + 5 m = 305 m.'),
  conv1(34, 'tr. 9', '33 hm 33 dm = ... dm', 33033, 'dm', '1 hm = 100 m = 1000 dm.', '33 × 1000 + 33 = 33 033.', '33 hm 33 dm = 33 000 dm + 33 dm = 33 033 dm.'),
  conv1(35, 'tr. 9', '2 hm 5 m = ... m', 205, 'm', '1 hm = 100 m.', '200 + 5 = 205.', '2 hm 5 m = 200 m + 5 m = 205 m.'),
  conv1(36, 'tr. 9', '3 tấn 36 kg = ... kg', 3036, 'kg', '1 tấn = 1000 kg.', '3000 + 36 = 3036.', '3 tấn 36 kg = 3000 kg + 36 kg = 3036 kg.'),
  conv1(37, 'tr. 9', '1/5 giờ và 6 phút = ... phút', 18, 'phút', '1/5 giờ = 60 : 5 = 12 phút.', '12 + 6 = 18.', '1/5 giờ + 6 phút = 12 phút + 6 phút = 18 phút.'),
  conv1(38, 'tr. 9', '20 yến = ... kg', 200, 'kg', '1 yến = 10 kg.', '20 × 10 = 200.', '20 yến = 200 kg.'),
  conv1(39, 'tr. 9', '1500 yến = ... tấn', 15, 'tấn', '1 tấn = 100 yến.', '1500 : 100 = 15.', '1500 yến = 15 tấn.'),
  conv1(40, 'tr. 9', '95 000 kg = ... tạ', 950, 'tạ', '1 tạ = 100 kg.', '95 000 : 100 = 950.', '95 000 kg = 950 tạ.'),
  conv1(41, 'tr. 9', '37 000 dm² = ... m²', 370, 'm²', '1 m² = 100 dm².', '37 000 : 100 = 370.', '37 000 dm² = 370 m².'),

  iqFill({
    id: 'toan_iq_cd13_p1_b42',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 42, tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Mỗi bao gạo nặng 50 kg. Một xe tải chở được 160 bao gạo như thế. Hỏi xe tải đó chở được bao nhiêu tấn gạo?',
    expression: '160 × 50 kg = ... tấn',
    steps: [
      { label: 'Số tấn gạo', placeholder: 'Nhập số tấn', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8, 'tấn') },
    ],
    hints: {
      step1: 'Tính tổng khối lượng gạo theo ki-lô-gam.',
      step2: '160 × 50 = 8000 kg.',
      step3: 'Đổi 8000 kg = 8 tấn.',
    },
    rubricGuide: '• Xe tải chở số gạo là: 160 × 50 = 8000 (kg).\n• Đổi: 8000 kg = 8 tấn.',
  }),

  conv1(43, 'tr. 10', '3 m² = ... cm²', 30000, 'cm²', '1 m² = 10 000 cm².', '3 × 10 000 = 30 000.', '3 m² = 30 000 cm².'),
  conv1(44, 'tr. 10', '17 m² = ... cm²', 170000, 'cm²', '1 m² = 10 000 cm².', '17 × 10 000 = 170 000.', '17 m² = 170 000 cm².'),
  conv1(45, 'tr. 10', '135 000 cm² = ... dm²', 1350, 'dm²', '1 dm² = 100 cm².', '135 000 : 100 = 1350.', '135 000 cm² = 1350 dm².'),
  conv1(46, 'tr. 10', '2 m² 4 dm² = ... cm²', 20400, 'cm²', '1 m² = 10 000 cm²; 1 dm² = 100 cm².', '20 000 + 400 = 20 400.', '2 m² 4 dm² = 20 000 cm² + 400 cm² = 20 400 cm².'),
  conv1(47, 'tr. 10', '3 m² 200 cm² = ... dm²', 302, 'dm²', '3 m² = 300 dm²; 200 cm² = 2 dm².', '300 + 2 = 302.', '3 m² 200 cm² = 300 dm² + 2 dm² = 302 dm².'),

  iqFill({
    id: 'toan_iq_cd13_p1_b48',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 48, tr. 10)',
    difficulty: 'van_dung',
    prompt: 'Đội xe thứ nhất chở được 3 tấn 5 tạ xi măng. Đội xe thứ hai chở gấp đôi đội thứ nhất. Hỏi cả hai đội chở được tất cả bao nhiêu tạ xi măng?',
    expression: 'Tổng xi măng cả hai đội = ... tạ',
    steps: [
      { label: 'Tổng số tạ xi măng', placeholder: 'Nhập số tạ', displayAnswer: '105', acceptedAnswers: iqIntAccepted(105, 'tạ') },
    ],
    hints: {
      step1: 'Đổi 3 tấn 5 tạ = 35 tạ.',
      step2: 'Đội hai chở: 35 × 2 = 70 tạ.',
      step3: 'Cả hai đội chở: 35 + 70 = 105 tạ.',
    },
    rubricGuide: '• Đổi: 3 tấn 5 tạ = 35 tạ.\n• Đội hai chở: 35 × 2 = 70 (tạ).\n• Cả hai đội chở: 35 + 70 = 105 (tạ).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b49',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 49, tr. 10)',
    difficulty: 'van_dung',
    prompt: 'Vụ mùa vừa qua, nhà bác Loan thu được 1 tấn 545 kg thóc, gấp 3 lần số thóc nhà bác Hoàng. Hỏi cả hai gia đình thu được bao nhiêu ki-lô-gam thóc?',
    expression: 'Tổng số thóc cả hai gia đình = ... kg',
    steps: [
      { label: 'Tổng số thóc (kg)', placeholder: 'Nhập số kg', displayAnswer: '2060', acceptedAnswers: iqIntAccepted(2060, 'kg') },
    ],
    hints: {
      step1: 'Đổi 1 tấn 545 kg = 1545 kg.',
      step2: 'Nhà bác Hoàng thu được: 1545 : 3 = 515 kg.',
      step3: 'Cả hai nhà thu được: 1545 + 515 = 2060 kg.',
    },
    rubricGuide: '• Đổi: 1 tấn 545 kg = 1545 kg.\n• Nhà bác Hoàng: 1545 : 3 = 515 (kg).\n• Cả hai gia đình: 1545 + 515 = 2060 (kg).',
  }),

  conv1(50, 'tr. 10', '1 tấn = ... kg', 1000, 'kg', '1 tấn bằng 1000 kg.', 'Điền 1000.', '1 tấn = 1000 kg.'),
  conv1(51, 'tr. 10', '15 tạ = ... kg', 1500, 'kg', '1 tạ = 100 kg.', '15 × 100 = 1500.', '15 tạ = 1500 kg.'),
  conv1(52, 'tr. 10', '75 000 kg = ... tấn', 75, 'tấn', '1000 kg = 1 tấn.', '75 000 : 1000 = 75.', '75 000 kg = 75 tấn.'),
  conv1(53, 'tr. 10', '12 hg = ... g', 1200, 'g', '1 hg = 100 g.', '12 × 100 = 1200.', '12 hg = 1200 g.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b54',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 54, tr. 10)',
    difficulty: 'van_dung',
    prompt: 'Một ngày có 24 giờ. Hỏi cả hai tháng 10 và tháng 11 có tất cả bao nhiêu giờ?',
    expression: '(31 + 30) ngày × 24 giờ = ... giờ',
    steps: [
      { label: 'Tổng số giờ', placeholder: 'Nhập số giờ', displayAnswer: '1464', acceptedAnswers: iqIntAccepted(1464, 'giờ') },
    ],
    hints: {
      step1: 'Tháng 10 có 31 ngày, tháng 11 có 30 ngày.',
      step2: 'Tổng số ngày là 31 + 30 = 61 ngày.',
      step3: 'Tổng số giờ: 61 × 24 = 1464 giờ.',
    },
    rubricGuide:
      '• Tháng 10 có 31 ngày, tháng 11 có 30 ngày ⇒ tổng cộng: 31 + 30 = 61 (ngày).\n' +
      '• Tổng số giờ: 61 × 24 = 1464 (giờ).\n' +
      '• Lưu ý đính chính tài liệu gốc: đáp án in nhầm 31 + 30 = 31 (ra 744 giờ), kết quả toán học chính xác là 1464 giờ.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b55',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 55, tr. 10)',
    difficulty: 'co_ban',
    prompt: 'Mỗi bao gạo cân nặng 65 kg. Hỏi 8 bao gạo như vậy nặng bao nhiêu yến?',
    expression: '8 × 65 kg = ... yến',
    steps: [
      { label: 'Khối lượng 8 bao gạo (yến)', placeholder: 'Nhập số yến', displayAnswer: '52', acceptedAnswers: iqIntAccepted(52, 'yến') },
    ],
    hints: {
      step1: 'Tính tổng khối lượng 8 bao gạo theo kg.',
      step2: '8 × 65 = 520 kg.',
      step3: 'Đổi 520 kg = 52 yến.',
    },
    rubricGuide: '• 8 bao gạo nặng: 8 × 65 = 520 (kg).\n• Đổi: 520 kg = 52 yến.',
  }),

  conv1(56, 'tr. 10', '3 km² 125 m² = ... m²', 3000125, 'm²', '1 km² = 1 000 000 m².', '3 000 000 + 125 = 3 000 125.', '3 km² 125 m² = 3 000 000 m² + 125 m² = 3 000 125 m².'),
  conv1(57, 'tr. 10', '4 phút 8 giây = ... giây', 248, 'giây', '1 phút = 60 giây.', '4 × 60 + 8 = 248.', '4 phút 8 giây = 240 + 8 = 248 giây.'),
  conv1(58, 'tr. 10', '9 dam 9 cm = ... cm', 9009, 'cm', '1 dam = 10 m = 1000 cm.', '9000 + 9 = 9009.', '9 dam 9 cm = 9000 cm + 9 cm = 9009 cm.'),
  conv1(59, 'tr. 10', '6 km 8 m = ... m', 6008, 'm', '1 km = 1000 m.', '6000 + 8 = 6008.', '6 km 8 m = 6000 m + 8 m = 6008 m.'),
  conv1(60, 'tr. 10', '6 km 6 cm = ... cm', 600006, 'cm', '1 km = 1000 m = 100 000 cm.', '600 000 + 6 = 600 006.', '6 km 6 cm = 600 000 cm + 6 cm = 600 006 cm.'),
  conv1(61, 'tr. 10', '9 dm 9 mm = ... mm', 909, 'mm', '1 dm = 100 mm.', '900 + 9 = 909.', '9 dm 9 mm = 900 mm + 9 mm = 909 mm.'),
  conv1(62, 'tr. 10', '7 hm 6 m = ... m', 706, 'm', '1 hm = 100 m.', '700 + 6 = 706.', '7 hm 6 m = 700 m + 6 m = 706 m.'),
  conv1(63, 'tr. 10', '3 km 5 dm = ... dm', 30005, 'dm', '1 km = 1000 m = 10 000 dm.', '30 000 + 5 = 30 005.', '3 km 5 dm = 30 000 dm + 5 dm = 30 005 dm.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b64',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 64, tr. 10)',
    difficulty: 'van_dung',
    prompt: 'Một ô tô chuyến đầu chở 3 tạ 56 kg muối, chuyến sau chở nhiều hơn chuyến đầu 3 yến muối. Hỏi trung bình mỗi chuyến ô tô chở bao nhiêu ki-lô-gam muối?',
    expression: 'Trung bình mỗi chuyến = ... kg',
    steps: [
      { label: 'Trung bình mỗi chuyến (kg)', placeholder: 'Nhập số kg', displayAnswer: '371', acceptedAnswers: iqIntAccepted(371, 'kg') },
    ],
    hints: {
      step1: 'Đổi 3 tạ 56 kg = 356 kg và 3 yến = 30 kg.',
      step2: 'Chuyến sau chở: 356 + 30 = 386 kg.',
      step3: 'Trung bình mỗi chuyến: (356 + 386) : 2 = 371 kg.',
    },
    rubricGuide:
      '• Đổi: 3 tạ 56 kg = 356 kg; 3 yến = 30 kg.\n' +
      '• Chuyến sau chở: 356 + 30 = 386 (kg).\n' +
      '• Trung bình mỗi chuyến chở: (356 + 386) : 2 = 371 (kg).\n' +
      '• Lưu ý đính chính tài liệu gốc: lời giải in bị thiếu bước tính trung bình (mới dừng ở 386 kg của chuyến sau).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b65',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 65, tr. 10)',
    difficulty: 'van_dung',
    prompt: 'Một đội có 4 xe ô tô chở xi măng, mỗi xe chở 50 bao và mỗi bao nặng 50 kg. Hỏi cả đội xe chở được bao nhiêu tấn xi măng?',
    expression: '4 × 50 × 50 kg = ... tấn',
    steps: [
      { label: 'Tổng xi măng cả đội (tấn)', placeholder: 'Nhập số tấn', displayAnswer: '10', acceptedAnswers: iqIntAccepted(10, 'tấn') },
    ],
    hints: {
      step1: 'Tính số kg xi măng 1 xe chở: 50 × 50 = 2500 kg.',
      step2: 'Tính cả 4 xe: 2500 × 4 = 10 000 kg.',
      step3: 'Đổi 10 000 kg = 10 tấn.',
    },
    rubricGuide: '• Mỗi xe chở: 50 × 50 = 2500 (kg).\n• Cả 4 xe chở: 2500 × 4 = 10 000 (kg) = 10 tấn.',
  }),
];
