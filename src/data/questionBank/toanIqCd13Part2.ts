import { Question } from '../../types/curriculum';
import { iqFill, iqFormatNum, iqIntAccepted, iqMatch, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd13_p1_2';

function conv2(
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

export const TOAN_IQ_CD13_PART2_QUESTIONS: Question[] = [
  conv2(66, 'tr. 10', '1/20 km = ... m', 50, 'm', '1 km = 1000 m.', '1000 : 20 = 50.', '1/20 km = 1000 : 20 = 50 m.'),
  conv2(67, 'tr. 11', '25 phút ... giây = 1525 giây', 25, 'giây', 'Đổi 25 phút ra giây: 25 × 60 = 1500 giây.', '1525 − 1500 = 25 giây.', '25 phút = 1500 giây ⇒ phần còn lại là 1525 − 1500 = 25 giây.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b68',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 68, tr. 11)',
    difficulty: 'van_dung',
    prompt: 'Đường từ nhà Loan đến trường đi qua trạm y tế. Từ nhà đến trạm y tế dài 85 dam, từ trạm y tế đến trường dài 500 m. Hỏi mỗi ngày đi học (cả đi và về), Loan đi tất cả bao nhiêu héc-tô-mét?',
    expression: '(85 dam + 500 m) × 2 = ... hm',
    steps: [
      { label: 'Quãng đường cả đi và về (hm)', placeholder: 'Nhập số hm', displayAnswer: '27', acceptedAnswers: iqIntAccepted(27, 'hm') },
    ],
    hints: {
      step1: 'Đổi 500 m = 50 dam để tính quãng đường lượt đi.',
      step2: 'Lượt đi: 85 + 50 = 135 dam. Cả đi và về: 135 × 2 = 270 dam.',
      step3: 'Đổi 270 dam = 27 hm.',
    },
    rubricGuide: '• Đổi: 500 m = 50 dam.\n• Lượt đi dài: 85 + 50 = 135 (dam).\n• Cả đi và về: 135 × 2 = 270 (dam) = 27 hm.',
  }),

  conv2(69, 'tr. 11', '3 m 3 dm 5 cm = ... cm', 335, 'cm', '3 m = 300 cm; 3 dm = 30 cm.', '300 + 30 + 5 = 335.', '3 m 3 dm 5 cm = 300 + 30 + 5 = 335 cm.'),
  conv2(70, 'tr. 11', '56 cm × 15 = ... cm', 840, 'cm', 'Nhân 56 với 15 rồi giữ nguyên đơn vị cm.', '56 × 15 = 840.', '56 cm × 15 = 840 cm.'),
  conv2(71, 'tr. 11', '65 cm × 5 + 25 cm = ... dm', 35, 'dm', 'Tính theo cm rồi đổi sang dm (10 cm = 1 dm).', '65 × 5 + 25 = 325 + 25 = 350 cm = 35 dm.', '65 cm × 5 + 25 cm = 350 cm = 35 dm.'),
  conv2(72, 'tr. 11', '3 m 60 cm : 6 = ... dm', 6, 'dm', 'Đổi 3 m 60 cm = 36 dm.', '36 dm : 6 = 6 dm.', '3 m 60 cm = 36 dm ⇒ 36 dm : 6 = 6 dm.'),
  conv2(73, 'tr. 11', '65 cm × 5 + 10 cm = ... cm', 335, 'cm', 'Thực hiện phép nhân trước, cộng sau.', '325 + 10 = 335.', '65 cm × 5 + 10 cm = 325 cm + 10 cm = 335 cm.'),
  conv2(74, 'tr. 11', '56 cm × 5 = ... cm', 280, 'cm', 'Nhân 56 với 5.', '56 × 5 = 280.', '56 cm × 5 = 280 cm.'),
  conv2(75, 'tr. 11', '3 dm 5 cm = ... cm', 35, 'cm', '1 dm = 10 cm.', '30 + 5 = 35.', '3 dm 5 cm = 35 cm.'),
  conv2(76, 'tr. 11', '300 cm : 6 = ... dm', 5, 'dm', '300 cm : 6 = 50 cm.', '50 cm = 5 dm.', '300 cm : 6 = 50 cm = 5 dm.'),
  conv2(77, 'tr. 11', '4 m 80 cm : 6 = ... dm', 8, 'dm', 'Đổi 4 m 80 cm = 48 dm.', '48 dm : 6 = 8 dm.', '4 m 80 cm = 48 dm ⇒ 48 dm : 6 = 8 dm.'),

  // 4 bảng Violympic 20 ô (Bài 78–81) kèm SVG chuẩn
  iqMc({
    id: 'toan_iq_cd13_p1_b78',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 78, tr. 11)',
    difficulty: 'van_dung',
    prompt: 'Quan sát bảng 20 ô số đo diện tích dưới đây. Dãy số thứ tự các ô nào xếp đúng theo thứ tự giá trị tăng dần từ bé đến lớn?',
    image: 'cd13_b78_bang.svg',
    imageCaption: 'Bảng 20 ô số đo diện tích – Bài 78',
    options: [
      '2 → 18 → 17 → 8 → 7 → 3 → 5 → 15 → 1 → 9 → 13 → 11 → 10 → 12 → 19 → 6 → 20 → 4 → 14 → 16',
      '2 → 18 → 17 → 8 → 7 → 3 → 5 → 1 → 15 → 9 → 13 → 11 → 10 → 12 → 19 → 6 → 20 → 4 → 14 → 16',
      '2 → 18 → 17 → 8 → 7 → 3 → 5 → 15 → 1 → 9 → 13 → 11 → 10 → 12 → 6 → 19 → 20 → 4 → 14 → 16',
      '2 → 18 → 17 → 8 → 7 → 3 → 5 → 15 → 1 → 9 → 13 → 11 → 10 → 12 → 19 → 6 → 20 → 14 → 4 → 16',
    ],
    correctIndex: 0,
    explanation:
      'Phân nhóm theo đơn vị (cm² < dm² < km²):\n' +
      '• Nhóm cm²: 3 (ô 2) < 5 (ô 18) < 20 (ô 17) < 30 (ô 8) < 35 (ô 7) < 61 (ô 3) < 88 (ô 5).\n' +
      '• Nhóm dm²: 1 dm² 8 cm² (ô 15) < 1 dm² 11 cm² (ô 1) < 1 dm² 20 cm² (ô 9) < 2 dm² 20 cm² (ô 13) < 3 dm² 43 cm² (ô 11) < 5 dm² 70 cm² (ô 10) < 7 dm² 80 cm² (ô 12).\n' +
      '• Nhóm km²: 1 km² 8 dm² (ô 19) < 2 km² 11 cm² (ô 6) < 3 km² 20 cm² (ô 20) < 6 km² 43 dm² (ô 4) < 6 km² 45 dm² (ô 14) < 24 km² 80 cm² (ô 16).',
    hints: {
      step1: 'Tách 20 ô thành 3 nhóm: chỉ có cm², có dm² và có km².',
      step2: 'So sánh cẩn thận các cặp gần nhau: 1 dm² 8 cm² (ô 15) < 1 dm² 11 cm² (ô 1) và 6 km² 43 dm² (ô 4) < 6 km² 45 dm² (ô 14).',
      step3: 'Dãy tăng dần chính xác là phương án A.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p1_b79',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 79, tr. 11)',
    difficulty: 'van_dung',
    prompt: 'Quan sát bảng 20 ô số đo diện tích dưới đây. Dãy số thứ tự các ô nào xếp đúng theo thứ tự giá trị tăng dần từ bé đến lớn?',
    image: 'cd13_b79_bang.svg',
    imageCaption: 'Bảng 20 ô số đo diện tích – Bài 79',
    options: [
      '10 → 3 → 13 → 8 → 1 → 15 → 2 → 9 → 20 → 7 → 14 → 19 → 12 → 6 → 17 → 4 → 18 → 5 → 16 → 11',
      '10 → 3 → 13 → 8 → 1 → 15 → 2 → 20 → 9 → 7 → 14 → 19 → 12 → 6 → 17 → 4 → 18 → 5 → 16 → 11',
      '10 → 3 → 13 → 8 → 15 → 1 → 2 → 20 → 9 → 7 → 14 → 19 → 12 → 6 → 17 → 4 → 18 → 5 → 16 → 11',
      '10 → 3 → 13 → 8 → 1 → 15 → 2 → 20 → 9 → 7 → 14 → 19 → 6 → 12 → 17 → 4 → 18 → 5 → 16 → 11',
    ],
    correctIndex: 1,
    explanation:
      '• Nhóm cm²: 10 (ô 10) < 15 (ô 3) < 28 (ô 13) < 38 (ô 8) < 85 (ô 1) < 88 (ô 15) < 90 (ô 2).\n' +
      '• Nhóm dm²: 1 dm² 11 cm² (ô 20) < 1 dm² 15 cm² (ô 9) < 1 dm² 20 cm² (ô 7) < 4 dm² 61 cm² (ô 14) < 8 dm² 85 cm² (ô 19) < 18 dm² 88 cm² (ô 12) < 22 dm² 90 cm² (ô 6).\n' +
      '• Nhóm km²: 2 km² 11 cm² (ô 17) < 4 km² 8 cm² (ô 4) < 5 km² 15 cm² (ô 18) < 15 km² (ô 5) < 38 km² (ô 16) < 52 km² 90 cm² (ô 11).',
    hints: {
      step1: 'Xếp riêng từng nhóm cm², dm², km² rồi ghép nối theo thứ tự tăng dần.',
      step2: 'Kiểm tra cặp 85 cm² (ô 1) < 88 cm² (ô 15) và 1 dm² 11 cm² (ô 20) < 1 dm² 15 cm² (ô 9).',
      step3: 'Dãy tăng dần đúng là phương án B.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p1_b80',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 80, tr. 11–12)',
    difficulty: 'van_dung',
    prompt: 'Quan sát bảng 20 ô số đo diện tích dưới đây. Dãy số thứ tự các ô nào xếp đúng theo thứ tự giá trị tăng dần từ bé đến lớn?',
    image: 'cd13_b80_bang.svg',
    imageCaption: 'Bảng 20 ô số đo diện tích – Bài 80',
    options: [
      '10 → 17 → 3 → 16 → 7 → 2 → 19 → 4 → 9 → 6 → 15 → 12 → 18 → 1 → 14 → 8 → 13 → 11 → 20 → 5',
      '10 → 17 → 3 → 16 → 7 → 2 → 19 → 9 → 4 → 6 → 15 → 12 → 18 → 1 → 14 → 8 → 13 → 20 → 11 → 5',
      '10 → 17 → 3 → 16 → 7 → 2 → 19 → 9 → 4 → 6 → 15 → 12 → 18 → 1 → 14 → 8 → 13 → 11 → 20 → 5',
      '10 → 17 → 3 → 16 → 2 → 7 → 19 → 9 → 4 → 6 → 15 → 12 → 18 → 1 → 14 → 8 → 13 → 11 → 20 → 5',
    ],
    correctIndex: 2,
    explanation:
      '• Nhóm cm²: 8 (ô 10) < 11 (ô 17) < 35 (ô 3) < 73 (ô 16) < 80 (ô 7) < 85 (ô 2) < 90 (ô 19).\n' +
      '• Nhóm dm²: 1 dm² 8 cm² (ô 9) < 1 dm² 10 cm² (ô 4) < 1 dm² 18 cm² (ô 6) < 3 dm² 45 cm² (ô 15) < 4 dm² 61 cm² (ô 12) < 6 dm² 73 cm² (ô 18) < 8 dm² 85 cm² (ô 1).\n' +
      '• Nhóm km²: 1 km² 5 cm² (ô 14) < 2 km² 18 cm² (ô 8) < 5 km² 15 cm² (ô 13) < 6 km² 20 cm² (ô 11) < 6 km² 48 dm² (ô 20) < 26 km² 81 cm² (ô 5).',
    hints: {
      step1: 'Chú ý 1 dm² 8 cm² (ô 9) < 1 dm² 10 cm² (ô 4).',
      step2: 'Chú ý 6 km² 20 cm² (ô 11) < 6 km² 48 dm² (ô 20) vì 48 dm² = 4800 cm² > 20 cm².',
      step3: 'Dãy đúng là phương án C.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p1_b81',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 81, tr. 12)',
    difficulty: 'van_dung',
    prompt: 'Quan sát bảng 20 ô số đo diện tích dưới đây. Dãy số thứ tự các ô nào xếp đúng theo thứ tự giá trị tăng dần từ bé đến lớn?',
    image: 'cd13_b81_bang.svg',
    imageCaption: 'Bảng 20 ô số đo diện tích – Bài 81',
    options: [
      '8 → 9 → 6 → 10 → 1 → 20 → 7 → 13 → 19 → 18 → 3 → 16 → 11 → 2 → 5 → 15 → 17 → 12 → 4 → 14',
      '8 → 9 → 6 → 10 → 1 → 20 → 7 → 19 → 13 → 18 → 3 → 16 → 11 → 2 → 5 → 15 → 17 → 4 → 12 → 14',
      '8 → 9 → 6 → 10 → 1 → 7 → 20 → 19 → 13 → 18 → 3 → 16 → 11 → 2 → 5 → 15 → 17 → 12 → 4 → 14',
      '8 → 9 → 6 → 10 → 1 → 20 → 7 → 19 → 13 → 18 → 3 → 16 → 11 → 2 → 5 → 15 → 17 → 12 → 4 → 14',
    ],
    correctIndex: 3,
    explanation:
      '• Nhóm cm²: 3 (ô 8) < 5 (ô 9) < 20 (ô 6) < 30 (ô 10) < 35 (ô 1) < 61 (ô 20) < 88 (ô 7).\n' +
      '• Nhóm dm²: 1 dm² 8 cm² (ô 19) < 1 dm² 11 cm² (ô 13) < 1 dm² 20 cm² (ô 18) < 2 dm² 20 cm² (ô 3) < 3 dm² 43 cm² (ô 16) < 5 dm² 70 cm² (ô 11) < 7 dm² 80 cm² (ô 2).\n' +
      '• Nhóm km²: 1 km² 8 dm² (ô 5) < 2 km² 11 cm² (ô 15) < 3 km² 20 cm² (ô 17) < 6 km² 43 dm² (ô 12) < 6 km² 45 dm² (ô 4) < 24 km² 80 cm² (ô 14).',
    hints: {
      step1: 'Gom thành 3 nhóm đơn vị cm², dm², km² rồi so sánh từng nhóm.',
      step2: 'Kiểm tra 61 cm² (ô 20) < 88 cm² (ô 7), 1 dm² 8 cm² (ô 19) < 1 dm² 11 cm² (ô 13) và 6 km² 43 dm² (ô 12) < 6 km² 45 dm² (ô 4).',
      step3: 'Dãy đúng là phương án D.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b82',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 82, tr. 12)',
    difficulty: 'van_dung',
    prompt: 'Hai thửa ruộng thu hoạch được tất cả 5 tấn 2 tạ thóc. Thửa thứ nhất thu nhiều hơn thửa thứ hai 8 tạ. Hỏi thửa ruộng thứ nhất thu được bao nhiêu ki-lô-gam thóc?',
    expression: 'Thửa thứ nhất = (5200 + 800) : 2 = ... kg',
    steps: [
      { label: 'Số thóc thửa thứ nhất (kg)', placeholder: 'Nhập số kg', displayAnswer: '3000', acceptedAnswers: iqIntAccepted(3000, 'kg') },
    ],
    hints: {
      step1: 'Đổi 5 tấn 2 tạ = 5200 kg và 8 tạ = 800 kg.',
      step2: 'Áp dụng bài toán Tổng – Hiệu: Số lớn = (Tổng + Hiệu) : 2.',
      step3: '(5200 + 800) : 2 = 3000 kg.',
    },
    rubricGuide: '• Đổi: 5 tấn 2 tạ = 5200 kg; 8 tạ = 800 kg.\n• Thửa thứ nhất thu được: (5200 + 800) : 2 = 3000 (kg).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b83',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 83, tr. 12)',
    difficulty: 'van_dung',
    prompt: 'Tính khoảng thời gian từ 9 giờ 30 phút sáng đến 1 giờ 25 phút chiều cùng ngày.',
    expression: 'Từ 9 giờ 30 phút đến 13 giờ 25 phút = ... giờ ... phút',
    steps: [
      { label: 'Số giờ', placeholder: 'Nhập số giờ', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3, 'giờ') },
      { label: 'Số phút', placeholder: 'Nhập số phút', displayAnswer: '55', acceptedAnswers: iqIntAccepted(55, 'phút') },
    ],
    hints: {
      step1: 'Đổi 1 giờ 25 phút chiều = 13 giờ 25 phút.',
      step2: 'Lấy 13 giờ 25 phút − 9 giờ 30 phút = 12 giờ 85 phút − 9 giờ 30 phút.',
      step3: 'Khoảng thời gian là 3 giờ 55 phút.',
    },
    rubricGuide: '• 1 giờ 25 phút chiều = 13 giờ 25 phút = 12 giờ 85 phút.\n• Hiệu: 12 giờ 85 phút − 9 giờ 30 phút = 3 giờ 55 phút.',
  }),

  conv2(84, 'tr. 12', '81 dm² 5 cm² = ... cm²', 8105, 'cm²', '1 dm² = 100 cm².', '8100 + 5 = 8105.', '81 dm² 5 cm² = 8100 + 5 = 8105 cm².'),
  conv2(85, 'tr. 12', '3 m² 5 dm² = ... cm²', 30500, 'cm²', '3 m² = 30 000 cm²; 5 dm² = 500 cm².', '30 000 + 500 = 30 500.', '3 m² 5 dm² = 30 000 + 500 = 30 500 cm².'),
  conv2(86, 'tr. 12', '65 m² 4 dm² = ... dm²', 6504, 'dm²', '1 m² = 100 dm².', '6500 + 4 = 6504.', '65 m² 4 dm² = 6500 + 4 = 6504 dm².'),

  iqMatch({
    id: 'toan_iq_cd13_p1_b87',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 87, tr. 12)',
    difficulty: 'van_dung',
    prompt: 'Nối các cặp số đo khối lượng có giá trị bằng nhau (từ bảng 20 ô Bài 87):',
    pairs: [
      { left: '46 yến', right: '4 tạ 6 yến' },
      { left: '1 kg 2 hg', right: '120 dag' },
      { left: '400 kg', right: '4 tạ' },
      { left: '808 kg', right: '8 tạ 8 kg' },
      { left: '1 kg 2 dag', right: '1020 g' },
      { left: '3500 kg', right: '3 tấn 500 kg' },
      { left: '1002 g', right: '1 kg 2 g' },
      { left: '430 kg', right: '4 tạ 30 kg' },
      { left: '3 tấn 59 kg', right: '3059 kg' },
      { left: '12 tạ 5 kg', right: '1205 kg' },
    ],
    hints: {
      step1: 'Đổi các số đo trong từng cặp về cùng một đơn vị (kg, dag hoặc g) để đối chiếu.',
      step2: 'Chú ý: 1 kg 2 hg = 12 hg = 120 dag; 1 kg 2 dag = 1000 g + 20 g = 1020 g.',
      step3: 'Ghép đủ 10 cặp giá trị bằng nhau tương ứng.',
    },
    rubricGuide:
      '10 cặp bằng nhau: 46 yến = 4 tạ 6 yến; 1 kg 2 hg = 120 dag; 400 kg = 4 tạ; 808 kg = 8 tạ 8 kg; 1 kg 2 dag = 1020 g; 3500 kg = 3 tấn 500 kg; 1002 g = 1 kg 2 g; 430 kg = 4 tạ 30 kg; 3 tấn 59 kg = 3059 kg; 12 tạ 5 kg = 1205 kg.',
  }),

  iqMatch({
    id: 'toan_iq_cd13_p1_b88',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 88, tr. 12)',
    difficulty: 'van_dung',
    prompt: 'Nối các cặp số đo và biểu thức khối lượng có giá trị bằng nhau (từ bảng 20 ô Bài 88):',
    pairs: [
      { left: '808 kg', right: '8 tạ 8 kg' },
      { left: '430 kg', right: '4 tạ 30 kg' },
      { left: '1 kg 2 hg', right: '120 dag' },
      { left: '654 dag', right: '928 dag − 274 dag' },
      { left: '2 kg 300 g', right: '2300 g' },
      { left: '380 g + 195 g', right: '575 g' },
      { left: '3080 kg', right: '3 tấn 80 kg' },
      { left: '12 tạ 5 kg', right: '1205 kg' },
      { left: '1000 kg', right: '1 tấn' },
      { left: '3 tấn 500 kg', right: '3500 kg' },
    ],
    hints: {
      step1: 'Tính giá trị các biểu thức: 928 − 274 = 654 (dag) và 380 + 195 = 575 (g).',
      step2: 'Đổi các số đo còn lại về cùng đơn vị để ghép cặp chính xác.',
      step3: 'Ghép đủ 10 cặp tương đương.',
    },
    rubricGuide:
      '10 cặp bằng nhau: 808 kg = 8 tạ 8 kg; 430 kg = 4 tạ 30 kg; 1 kg 2 hg = 120 dag; 654 dag = 928 dag − 274 dag; 2 kg 300 g = 2300 g; 380 g + 195 g = 575 g; 3080 kg = 3 tấn 80 kg; 12 tạ 5 kg = 1205 kg; 1000 kg = 1 tấn; 3 tấn 500 kg = 3500 kg.',
  }),

  conv2(89, 'tr. 12', '5000 dm² = ... m²', 50, 'm²', '100 dm² = 1 m².', '5000 : 100 = 50.', '5000 dm² = 50 m².'),
  conv2(90, 'tr. 12', '2 000 000 m² = ... km²', 2, 'km²', '1 000 000 m² = 1 km².', '2 000 000 : 1 000 000 = 2.', '2 000 000 m² = 2 km².'),
  conv2(91, 'tr. 12', '3 km² 125 m² = ... m²', 3000125, 'm²', '1 km² = 1 000 000 m².', '3 000 000 + 125 = 3 000 125.', '3 km² 125 m² = 3 000 125 m².'),
  conv2(92, 'tr. 12', '912 m² = ... dm²', 91200, 'dm²', '1 m² = 100 dm².', '912 × 100 = 91 200.', '912 m² = 91 200 dm².'),
  conv2(93, 'tr. 13', '10 km² = ... m²', 10000000, 'm²', '1 km² = 1 000 000 m².', '10 × 1 000 000 = 10 000 000.', '10 km² = 10 000 000 m².'),
  conv2(94, 'tr. 13', '5 hm 3 dam = ... m', 530, 'm', '5 hm = 500 m; 3 dam = 30 m.', '500 + 30 = 530.', '5 hm 3 dam = 500 m + 30 m = 530 m.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b95',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 95, tr. 13)',
    difficulty: 'van_dung',
    prompt: 'Bạn Bình thực hiện 1 phép tính hết 3 phút 36 giây. Hỏi bạn Bình thực hiện 3 phép tính như thế hết bao nhiêu giây?',
    expression: '(3 phút 36 giây) × 3 = ... giây',
    steps: [
      { label: 'Thời gian làm 3 phép tính (giây)', placeholder: 'Nhập số giây', displayAnswer: '648', acceptedAnswers: iqIntAccepted(648, 'giây') },
    ],
    hints: {
      step1: 'Đổi 3 phút 36 giây sang giây: 3 × 60 + 36 = 216 giây.',
      step2: 'Nhân với 3 phép tính: 216 × 3.',
      step3: '216 × 3 = 648 giây.',
    },
    rubricGuide: '• Đổi: 3 phút 36 giây = 216 giây.\n• Thời gian thực hiện 3 phép tính: 216 × 3 = 648 (giây).',
  }),

  conv2(96, 'tr. 13', '1 giờ 15 phút + 1 giờ 25 phút = ... phút', 160, 'phút', 'Cộng thành 2 giờ 40 phút rồi đổi ra phút.', '2 × 60 + 40 = 160.', '1 giờ 15 phút + 1 giờ 25 phút = 2 giờ 40 phút = 160 phút.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b97',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 97, tr. 13)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm: 107 phút = ... giờ ... phút.',
    expression: '107 phút = ... giờ ... phút',
    steps: [
      { label: 'Số giờ', placeholder: 'Nhập số giờ', displayAnswer: '1', acceptedAnswers: iqIntAccepted(1, 'giờ') },
      { label: 'Số phút', placeholder: 'Nhập số phút', displayAnswer: '47', acceptedAnswers: iqIntAccepted(47, 'phút') },
    ],
    hints: {
      step1: 'Chia 107 cho 60.',
      step2: '107 : 60 = 1 (dư 47).',
      step3: '107 phút = 1 giờ 47 phút.',
    },
    rubricGuide: 'Vì 107 : 60 = 1 dư 47 nên 107 phút = 1 giờ 47 phút.',
  }),

  conv2(98, 'tr. 13', '2/3 của 45 kg = ... kg', 30, 'kg', 'Tìm phân số của một số: lấy 45 × 2/3.', '45 : 3 × 2 = 30.', '2/3 của 45 kg là: 45 × 2/3 = 30 kg.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b99',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 99, tr. 13)',
    difficulty: 'van_dung',
    prompt: 'Nếu 3/2 của x ngày là 36 giờ thì x bằng bao nhiêu?',
    expression: '3/2 của x ngày = 36 giờ  ⇒  x = ...',
    steps: [
      { label: 'Giá trị của x', placeholder: 'Nhập x', displayAnswer: '1', acceptedAnswers: iqIntAccepted(1) },
    ],
    hints: {
      step1: 'Tìm x ngày theo giờ: 36 : 3/2 = 36 × 2 : 3 = 24 giờ.',
      step2: 'Mà 24 giờ = 1 ngày.',
      step3: 'Vậy x = 1.',
    },
    rubricGuide: '• x ngày ứng với: 36 : 3/2 = 24 (giờ) = 1 ngày.\n• Vậy x = 1.',
  }),

  conv2(100, 'tr. 13', '2 km 5 m × 2 − 333 m × 2 = ... m', 3344, 'm', 'Đổi 2 km 5 m = 2005 m rồi đặt thừa số chung 2.', '(2005 − 333) × 2 = 1672 × 2 = 3344.', '2 km 5 m × 2 − 333 m × 2 = (2005 − 333) × 2 = 1672 × 2 = 3344 m.', 'van_dung'),
  conv2(101, 'tr. 13', '8 tấn 6 yến = ... kg', 8060, 'kg', '8 tấn = 8000 kg; 6 yến = 60 kg.', '8000 + 60 = 8060.', '8 tấn 6 yến = 8000 + 60 = 8060 kg.'),
  conv2(102, 'tr. 13', '429 kg + 567 kg + 571 kg + 433 kg = ... yến', 200, 'yến', 'Nhóm thuận tiện: (429 + 571) + (567 + 433).', '1000 + 1000 = 2000 kg = 200 yến.', '(429 + 571) + (567 + 433) = 2000 kg = 200 yến.', 'van_dung'),
  conv2(103, 'tr. 13', '2 giờ 10 phút − 1 giờ 15 phút = ... phút', 55, 'phút', 'Đổi ra phút: 130 phút − 75 phút.', '130 − 75 = 55.', '2 giờ 10 phút − 1 giờ 15 phút = 130 phút − 75 phút = 55 phút.'),
  conv2(104, 'tr. 13', '3 giờ kém 25 phút − 1 giờ 45 phút = ... phút', 50, 'phút', '3 giờ kém 25 phút = 2 giờ 35 phút = 155 phút.', '155 − 105 = 50.', '2 giờ 35 phút − 1 giờ 45 phút = 155 phút − 105 phút = 50 phút.', 'van_dung'),
  conv2(105, 'tr. 13', '37 cm² + 82 dm² = ... cm²', 8237, 'cm²', '82 dm² = 8200 cm².', '37 + 8200 = 8237.', '37 cm² + 82 dm² = 37 + 8200 = 8237 cm².'),
  conv2(106, 'tr. 13', '3883 cm² − 269 × 7 cm² = ... cm²', 2000, 'cm²', 'Tính 269 × 7 = 1883 trước.', '3883 − 1883 = 2000.', '3883 cm² − 1883 cm² = 2000 cm².', 'van_dung'),

  iqFill({
    id: 'toan_iq_cd13_p1_b107',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 107, tr. 13)',
    difficulty: 'van_dung',
    prompt: 'Một chiếc thuyền chở 36 thùng hàng, mỗi thùng nặng 5/9 tạ. Hỏi chiếc thuyền đó chở bao nhiêu tấn hàng?',
    expression: '36 × 5/9 tạ = ... tấn',
    steps: [
      { label: 'Số tấn hàng', placeholder: 'Nhập số tấn', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'tấn') },
    ],
    hints: {
      step1: 'Tính tổng khối lượng theo tạ: 36 × 5/9 = 20 tạ.',
      step2: 'Đổi 20 tạ ra tấn (10 tạ = 1 tấn).',
      step3: '20 tạ = 2 tấn.',
    },
    rubricGuide: '• Thuyền chở số hàng: 36 × 5/9 = 20 (tạ) = 2 tấn.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p1_b108',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 108, tr. 13)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm: 10 069 g = ... kg ... g.',
    expression: '10 069 g = ... kg ... g',
    steps: [
      { label: 'Số kg', placeholder: 'Nhập số kg', displayAnswer: '10', acceptedAnswers: iqIntAccepted(10, 'kg') },
      { label: 'Số g', placeholder: 'Nhập số g', displayAnswer: '69', acceptedAnswers: iqIntAccepted(69, 'g') },
    ],
    hints: {
      step1: 'Tách 10 069 g = 10 000 g + 69 g.',
      step2: '10 000 g = 10 kg.',
      step3: '10 069 g = 10 kg 69 g.',
    },
    rubricGuide: '10 069 g = 10 000 g + 69 g = 10 kg 69 g.',
  }),

  iqMc({
    id: 'toan_iq_cd13_p1_b109',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 109, tr. 13)',
    difficulty: 'co_ban',
    prompt: 'Khoảng thời gian nào sau đây là lớn nhất?',
    options: ['5 phút 6 giây', '4 phút 59 giây', '310 giây', '1/12 giờ'],
    correctIndex: 2,
    explanation: 'Đổi sang giây: 5 phút 6 giây = 306 giây; 4 phút 59 giây = 299 giây; 310 giây; 1/12 giờ = 5 phút = 300 giây. Lớn nhất là 310 giây.',
    hints: {
      step1: 'Đổi cả 4 khoảng thời gian sang đơn vị giây.',
      step2: 'So sánh 306 giây, 299 giây, 310 giây và 300 giây.',
      step3: 'Lớn nhất là 310 giây.',
    },
  }),

  conv2(110, 'tr. 13', '345 600 giây = ... ngày', 4, 'ngày', '1 ngày = 24 × 60 × 60 = 86 400 giây.', '345 600 : 86 400 = 4.', '1 ngày = 86 400 giây ⇒ 345 600 giây = 345 600 : 86 400 = 4 ngày.', 'van_dung'),
  conv2(111, 'tr. 13', '6 km² = ... m²', 6000000, 'm²', '1 km² = 1 000 000 m².', '6 × 1 000 000 = 6 000 000.', '6 km² = 6 000 000 m².'),
  conv2(112, 'tr. 13', '8 km² = ... m²', 8000000, 'm²', '1 km² = 1 000 000 m².', '8 × 1 000 000 = 8 000 000.', '8 km² = 8 000 000 m².'),
  conv2(113, 'tr. 13', '1 ngày 23 giờ 18 phút = ... phút', 2838, 'phút', '1 ngày 23 giờ = 47 giờ.', '47 × 60 + 18 = 2820 + 18 = 2838.', '1 ngày 23 giờ 18 phút = 47 × 60 + 18 = 2838 phút.', 'van_dung'),

  iqFill({
    id: 'toan_iq_cd13_p1_b114',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 114, tr. 13)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm: 723 407 cm² = ... dm² ... cm².',
    expression: '723 407 cm² = ... dm² ... cm²',
    steps: [
      { label: 'Số dm²', placeholder: 'Nhập số dm²', displayAnswer: '7234', acceptedAnswers: iqIntAccepted(7234, 'dm²') },
      { label: 'Số cm²', placeholder: 'Nhập số cm²', displayAnswer: '7', acceptedAnswers: iqIntAccepted(7, 'cm²') },
    ],
    hints: {
      step1: '1 dm² = 100 cm², lấy 723 407 chia cho 100.',
      step2: '723 407 : 100 = 7234 (dư 7).',
      step3: '723 407 cm² = 7234 dm² 7 cm².',
    },
    rubricGuide: '723 407 cm² = 723 400 cm² + 7 cm² = 7234 dm² 7 cm².',
  }),

  conv2(115, 'tr. 13', '45 dm² 6 cm² = ... cm²', 4506, 'cm²', '1 dm² = 100 cm².', '4500 + 6 = 4506.', '45 dm² 6 cm² = 4500 + 6 = 4506 cm².'),
  conv2(116, 'tr. 13', '1 230 000 m² = ... hm²', 123, 'hm²', '1 hm² = 10 000 m².', '1 230 000 : 10 000 = 123.', '1 230 000 m² = 123 hm².'),
  conv2(117, 'tr. 13', '693 500 cm² = ... dm²', 6935, 'dm²', '1 dm² = 100 cm².', '693 500 : 100 = 6935.', '693 500 cm² = 6935 dm².'),
  conv2(118, 'tr. 13', '1/8 km² = ... m²', 125000, 'm²', '1 km² = 1 000 000 m².', '1 000 000 : 8 = 125 000.', '1/8 km² = 1 000 000 : 8 = 125 000 m².'),
  conv2(119, 'tr. 13', '12 m² 61 dm² = ... dm²', 1261, 'dm²', '12 m² = 1200 dm².', '1200 + 61 = 1261.', '12 m² 61 dm² = 1261 dm².'),
  conv2(120, 'tr. 14', '65 dam² 28 m² = ... m²', 6528, 'm²', '1 dam² = 100 m².', '6500 + 28 = 6528.', '65 dam² 28 m² = 6528 m².'),
  conv2(121, 'tr. 14', '1 km 3 dam 2 m = ... m', 1032, 'm', '1000 m + 30 m + 2 m.', '1000 + 30 + 2 = 1032.', '1 km 3 dam 2 m = 1032 m.'),
  conv2(122, 'tr. 14', '1440 giây = ... phút', 24, 'phút', '60 giây = 1 phút.', '1440 : 60 = 24.', '1440 giây = 24 phút.'),
  conv2(123, 'tr. 14', '3 m² 2 dm² + 49 dm² 5 cm² = ... cm²', 35105, 'cm²', '3 m² 2 dm² = 30 200 cm²; 49 dm² 5 cm² = 4905 cm².', '30 200 + 4905 = 35 105.', '30 200 cm² + 4905 cm² = 35 105 cm².', 'van_dung'),

  iqFill({
    id: 'toan_iq_cd13_p1_b124',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 124, tr. 14)',
    difficulty: 'nang_cao',
    prompt: 'Từ 8 giờ sáng đến 5 giờ chiều cùng ngày, kim giờ và kim phút trên đồng hồ gặp nhau mấy lần?',
    expression: 'Số lần kim giờ và kim phút gặp nhau = ... lần',
    steps: [
      { label: 'Số lần gặp nhau', placeholder: 'Nhập số lần', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8, 'lần') },
    ],
    hints: {
      step1: 'Từ 8 giờ sáng đến 5 giờ chiều (17 giờ) có 17 − 8 = 9 giờ.',
      step2: 'Mỗi khoảng 1 giờ hai kim gặp nhau 1 lần (vào khoảng 8h43, 9h49, 10h54, 12h00, 1h05, 2h10, 3h16, 4h21), riêng khoảng 11h–12h và 12h–1h chỉ gặp đúng 1 lần tại 12 giờ.',
      step3: 'Tổng cộng có 9 − 1 = 8 lần gặp nhau.',
    },
    rubricGuide:
      '• Từ 8 giờ đến 17 giờ có 9 khoảng giờ.\n' +
      '• Hai kim gặp nhau đúng tại các mốc: giữa 8h–9h, 9h–10h, 10h–11h, đúng 12h00, giữa 13h–14h, 14h–15h, 15h–16h, 16h–17h (trong khoảng sau 12h đến 13h không gặp thêm lần nào).\n' +
      '• Vậy số lần gặp nhau là: 9 − 1 = 8 (lần).',
  }),

  conv2(125, 'tr. 14', '2 km 7 dam 14 m = ... m', 2084, 'm', '2000 m + 70 m + 14 m.', '2000 + 70 + 14 = 2084.', '2 km 7 dam 14 m = 2000 + 70 + 14 = 2084 m.'),
  conv2(126, 'tr. 14', '6 km 4 dam + 5 hm 3 m = ... m', 6543, 'm', '6 km 4 dam = 6040 m; 5 hm 3 m = 503 m.', '6040 + 503 = 6543.', '6040 m + 503 m = 6543 m.'),
  conv2(127, 'tr. 14', '3 yến 6 hg + 44 g = ... g', 30644, 'g', '3 yến = 30 kg = 30 000 g; 6 hg = 600 g.', '30 000 + 600 + 44 = 30 644.', '3 yến 6 hg + 44 g = 30 000 + 600 + 44 = 30 644 g.'),

  iqFill({
    id: 'toan_iq_cd13_p1_b128',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 128, tr. 14)',
    difficulty: 'van_dung',
    prompt: 'Trong các số đo: 903 hg; 9 kg 3 dag; 930 dag; 90 hg 3 g. Số đo lớn nhất có giá trị bằng bao nhiêu gam?',
    expression: 'Số đo lớn nhất = ... g',
    steps: [
      { label: 'Giá trị lớn nhất (g)', placeholder: 'Nhập số gam', displayAnswer: '90 300', acceptedAnswers: iqIntAccepted(90300, 'g') },
    ],
    hints: {
      step1: 'Đổi cả bốn số đo sang đơn vị gam (1 hg = 100 g; 1 dag = 10 g).',
      step2: '903 hg = 90 300 g; 9 kg 3 dag = 9030 g; 930 dag = 9300 g; 90 hg 3 g = 9003 g.',
      step3: 'Số đo lớn nhất là 903 hg = 90 300 g.',
    },
    rubricGuide:
      '• 903 hg = 90 300 g; 9 kg 3 dag = 9030 g; 930 dag = 9300 g; 90 hg 3 g = 9003 g.\n' +
      '• Vậy số đo lớn nhất là 903 hg = 90 300 g.\n' +
      '• Lưu ý đính chính tài liệu gốc: đáp án in nhầm là 9 kg 3 dag = 9030 g (bỏ sót 903 hg = 90 300 g).',
  }),

  iqMc({
    id: 'toan_iq_cd13_p1_b129',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần I – Bài 129, tr. 14)',
    difficulty: 'co_ban',
    prompt: 'Phép tính nào dưới đây có kết quả lớn hơn 10 km?',
    options: ['5000 m + 4990 m', '16 km − 5320 m', '100 km : 10', '3203 m × 2'],
    correctIndex: 1,
    explanation:
      'Đổi 10 km = 10 000 m.\n' +
      '• A: 5000 + 4990 = 9990 m < 10 000 m.\n' +
      '• B: 16 000 − 5320 = 10 680 m > 10 000 m (đúng).\n' +
      '• C: 100 km : 10 = 10 km.\n' +
      '• D: 3203 × 2 = 6406 m < 10 000 m.',
    hints: {
      step1: 'Đổi các phép tính sang mét rồi so sánh với 10 km = 10 000 m.',
      step2: '16 km − 5320 m = 16 000 m − 5320 m = 10 680 m.',
      step3: 'Chọn B.',
    },
  }),

  conv2(130, 'tr. 14', '2 giờ 15 phút − 45 phút = ... phút', 90, 'phút', '2 giờ 15 phút = 135 phút.', '135 − 45 = 90.', '2 giờ 15 phút − 45 phút = 135 phút − 45 phút = 90 phút.'),
];
