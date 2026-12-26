import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd13_p2_2';

export const TOAN_IQ_CD13_PART5_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd13_p2_b22',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 22, tr. 18)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 9 phép đổi khối lượng sau:',
    expression:
      '7 yến 9 kg = ... kg ;  80 kg = ... yến ;  93 kg = ... yến ... kg\n5 tạ = ... kg ;  400 kg = ... yến ;  350 kg = ... tạ ... yến ... kg\n3 tấn = ... yến ;  6000 kg = ... tạ ;  4050 kg = ... tấn ... tạ ... yến ... kg',
    steps: [
      { label: '7 yến 9 kg = ... kg', placeholder: 'kg', displayAnswer: '79', acceptedAnswers: iqIntAccepted(79, 'kg'), points: 0.5 },
      { label: '80 kg = ... yến', placeholder: 'yến', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8, 'yến'), points: 0.5 },
      { label: '93 kg = ... yến ... kg', placeholder: 'VD: 9 yến 3 kg', displayAnswer: '9 yến 3 kg', acceptedAnswers: ['9 yến 3 kg', '9; 3'], points: 0.5 },
      { label: '5 tạ = ... kg', placeholder: 'kg', displayAnswer: '500', acceptedAnswers: iqIntAccepted(500, 'kg'), points: 0.5 },
      { label: '400 kg = ... yến', placeholder: 'yến', displayAnswer: '40', acceptedAnswers: iqIntAccepted(40, 'yến'), points: 0.5 },
      { label: '350 kg = ... tạ ... yến ... kg', placeholder: 'VD: 3 tạ 5 yến 0 kg', displayAnswer: '3 tạ 5 yến 0 kg', acceptedAnswers: ['3 tạ 5 yến 0 kg', '3 tạ 5 yến', '3; 5; 0'], points: 0.5 },
      { label: '3 tấn = ... yến', placeholder: 'yến', displayAnswer: '300', acceptedAnswers: iqIntAccepted(300, 'yến'), points: 0.5 },
      { label: '6000 kg = ... tạ', placeholder: 'tạ', displayAnswer: '60', acceptedAnswers: iqIntAccepted(60, 'tạ'), points: 0.5 },
      { label: '4050 kg = ... tấn ... tạ ... yến ... kg', placeholder: 'VD: 4 tấn 0 tạ 5 yến 0 kg', displayAnswer: '4 tấn 0 tạ 5 yến 0 kg', acceptedAnswers: ['4 tấn 0 tạ 5 yến 0 kg', '4 tấn 5 yến', '4; 0; 5; 0'], points: 0.5 },
    ],
    hints: {
      step1: '1 tấn = 10 tạ = 100 yến = 1000 kg.',
      step2: 'Đặc biệt chú ý: 3 tấn = 3 × 100 = 300 yến.',
      step3: 'Đáp án: 79; 8; 9 yến 3 kg; 500; 40; 3 tạ 5 yến 0 kg; 300; 60; 4 tấn 0 tạ 5 yến 0 kg.',
    },
    rubricGuide:
      '• 7 yến 9 kg = 79 kg; 80 kg = 8 yến; 93 kg = 9 yến 3 kg.\n' +
      '• 5 tạ = 500 kg; 400 kg = 40 yến; 350 kg = 3 tạ 5 yến 0 kg.\n' +
      '• 3 tấn = 300 yến (lưu ý đính chính tài liệu gốc in nhầm 100 yến); 6000 kg = 60 tạ; 4050 kg = 4 tấn 0 tạ 5 yến 0 kg.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b23',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 23, tr. 19)',
    difficulty: 'co_ban',
    prompt: 'Đổi các số đo khối lượng sau ra ki-lô-gam (kg):',
    expression: '5 tấn 6 kg = ... kg ;  4 tạ 15 kg = ... kg ;  15 tấn 3 tạ 8 kg = ... kg ;  6 tấn 6 tạ 6 kg = ... kg',
    steps: [
      { label: '5 tấn 6 kg (kg)', placeholder: 'kg', displayAnswer: '5006', acceptedAnswers: iqIntAccepted(5006, 'kg'), points: 0.5 },
      { label: '4 tạ 15 kg (kg)', placeholder: 'kg', displayAnswer: '415', acceptedAnswers: iqIntAccepted(415, 'kg'), points: 0.5 },
      { label: '15 tấn 3 tạ 8 kg (kg)', placeholder: 'kg', displayAnswer: '15 308', acceptedAnswers: iqIntAccepted(15308, 'kg'), points: 0.5 },
      { label: '6 tấn 6 tạ 6 kg (kg)', placeholder: 'kg', displayAnswer: '6606', acceptedAnswers: iqIntAccepted(6606, 'kg'), points: 0.5 },
    ],
    hints: {
      step1: '1 tấn = 1000 kg; 1 tạ = 100 kg.',
      step2: 'Cộng lần lượt các giá trị đã đổi ra kg.',
      step3: 'Đáp án: 5006 kg; 415 kg; 15 308 kg; 6606 kg.',
    },
    rubricGuide: '• 5 tấn 6 kg = 5006 kg; 4 tạ 15 kg = 415 kg; 15 tấn 3 tạ 8 kg = 15 308 kg; 6 tấn 6 tạ 6 kg = 6606 kg.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b24',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 24, tr. 19)',
    difficulty: 'co_ban',
    prompt: 'Một xe ô tô lần đầu chở 82 tạ cà phê, lần thứ hai chở ít hơn lần đầu 8 tạ. Hỏi cả hai lần ô tô đó chở được bao nhiêu tạ cà phê?',
    expression: '82 + (82 − 8) = ... tạ',
    steps: [
      { label: 'Tổng số tạ cà phê', placeholder: 'Nhập số tạ', displayAnswer: '156', acceptedAnswers: iqIntAccepted(156, 'tạ') },
    ],
    hints: {
      step1: 'Lần hai chở: 82 − 8 = 74 tạ.',
      step2: 'Cả hai lần chở: 82 + 74.',
      step3: 'Kết quả: 156 tạ.',
    },
    rubricGuide: '• Lần hai chở: 82 − 8 = 74 (tạ).\n• Cả hai lần chở: 82 + 74 = 156 (tạ).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b25',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 25, tr. 19)',
    difficulty: 'van_dung',
    prompt: 'Có 1798 kg gạo đựng vào các túi, mỗi túi chứa được nhiều nhất 8 kg. Cần ít nhất bao nhiêu túi để đựng hết số gạo đó?',
    expression: '1798 : 8 = 224 (dư 6) ⇒ cần ít nhất ... túi',
    steps: [
      { label: 'Số túi ít nhất', placeholder: 'Nhập số túi', displayAnswer: '225', acceptedAnswers: iqIntAccepted(225, 'túi') },
    ],
    hints: {
      step1: '1798 : 8 = 224 (túi) dư 6 kg.',
      step2: '6 kg gạo dư cũng cần thêm 1 túi.',
      step3: 'Cần ít nhất 224 + 1 = 225 túi.',
    },
    rubricGuide: '• 1798 : 8 = 224 (dư 6 kg).\n• Cần ít nhất: 224 + 1 = 225 (túi).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b26',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 26, tr. 19)',
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 12 phép đổi đơn vị đo khối lượng sau:',
    expression:
      '80 kg 9 g = ... g ;  9 kg 86 g = ... g ;  12 kg 3 g = ... g ;  90 hg = ... kg\n400 hg = ... kg ;  6000 kg = ... tấn ;  4005 kg = ... tấn ... tạ ... yến ... kg ;  3 tấn 4 tạ = ... kg\n80 000 kg = ... tấn ;  2013 kg = ... tấn ... tạ ... yến ... kg ;  1234 kg = ... tấn ... tạ ... yến ... kg ;  500 000 kg = ... tấn',
    steps: [
      { label: '80 kg 9 g (g)', placeholder: 'g', displayAnswer: '80 009', acceptedAnswers: iqIntAccepted(80009, 'g'), points: 0.5 },
      { label: '9 kg 86 g (g)', placeholder: 'g', displayAnswer: '9086', acceptedAnswers: iqIntAccepted(9086, 'g'), points: 0.5 },
      { label: '12 kg 3 g (g)', placeholder: 'g', displayAnswer: '12 003', acceptedAnswers: iqIntAccepted(12003, 'g'), points: 0.5 },
      { label: '90 hg (kg)', placeholder: 'kg', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9, 'kg'), points: 0.5 },
      { label: '400 hg (kg)', placeholder: 'kg', displayAnswer: '40', acceptedAnswers: iqIntAccepted(40, 'kg'), points: 0.5 },
      { label: '6000 kg (tấn)', placeholder: 'tấn', displayAnswer: '6', acceptedAnswers: iqIntAccepted(6, 'tấn'), points: 0.5 },
      { label: '4005 kg = ... tấn ... tạ ... yến ... kg', placeholder: 'VD: 4 tấn 0 tạ 0 yến 5 kg', displayAnswer: '4 tấn 0 tạ 0 yến 5 kg', acceptedAnswers: ['4 tấn 0 tạ 0 yến 5 kg', '4; 0; 0; 5'], points: 0.5 },
      { label: '3 tấn 4 tạ (kg)', placeholder: 'kg', displayAnswer: '3400', acceptedAnswers: iqIntAccepted(3400, 'kg'), points: 0.5 },
      { label: '80 000 kg (tấn)', placeholder: 'tấn', displayAnswer: '80', acceptedAnswers: iqIntAccepted(80, 'tấn'), points: 0.5 },
      { label: '2013 kg = ... tấn ... tạ ... yến ... kg', placeholder: 'VD: 2 tấn 0 tạ 1 yến 3 kg', displayAnswer: '2 tấn 0 tạ 1 yến 3 kg', acceptedAnswers: ['2 tấn 0 tạ 1 yến 3 kg', '2; 0; 1; 3'], points: 0.5 },
      { label: '1234 kg = ... tấn ... tạ ... yến ... kg', placeholder: 'VD: 1 tấn 2 tạ 3 yến 4 kg', displayAnswer: '1 tấn 2 tạ 3 yến 4 kg', acceptedAnswers: ['1 tấn 2 tạ 3 yến 4 kg', '1; 2; 3; 4'], points: 0.5 },
      { label: '500 000 kg (tấn)', placeholder: 'tấn', displayAnswer: '500', acceptedAnswers: iqIntAccepted(500, 'tấn'), points: 0.5 },
    ],
    hints: {
      step1: '1 kg = 10 hg = 1000 g; 1 tấn = 10 tạ = 100 yến = 1000 kg.',
      step2: 'Tách từng chữ số của số đo kg theo hàng nghìn (tấn), trăm (tạ), chục (yến), đơn vị (kg).',
      step3: 'Đáp án: 80 009; 9086; 12 003; 9; 40; 6; 4 tấn 0 tạ 0 yến 5 kg; 3400; 80; 2 tấn 0 tạ 1 yến 3 kg; 1 tấn 2 tạ 3 yến 4 kg; 500.',
    },
    rubricGuide:
      '• 80 kg 9 g = 80 009 g; 9 kg 86 g = 9086 g; 12 kg 3 g = 12 003 g; 90 hg = 9 kg.\n' +
      '• 400 hg = 40 kg; 6000 kg = 6 tấn; 4005 kg = 4 tấn 0 tạ 0 yến 5 kg; 3 tấn 4 tạ = 3400 kg.\n' +
      '• 80 000 kg = 80 tấn; 2013 kg = 2 tấn 0 tạ 1 yến 3 kg; 1234 kg = 1 tấn 2 tạ 3 yến 4 kg; 500 000 kg = 500 tấn.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b27',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 27, tr. 19)',
    difficulty: 'van_dung',
    prompt: 'Một thùng đựng đầy dầu nặng 41 kg. Nếu chỉ đựng nửa số dầu đó thì nặng 22 kg. Hỏi chiếc thùng không đựng dầu nặng bao nhiêu ki-lô-gam?',
    expression: 'Vỏ thùng = 22 − (41 − 22) = ... kg',
    steps: [
      { label: 'Khối lượng vỏ thùng (kg)', placeholder: 'Nhập số kg', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3, 'kg') },
    ],
    hints: {
      step1: 'Nửa số dầu nặng: 41 − 22 = 19 kg.',
      step2: 'Vỏ thùng nặng: 22 − 19.',
      step3: 'Thùng không đựng dầu nặng 3 kg.',
    },
    rubricGuide: '• Nửa số dầu nặng: 41 − 22 = 19 (kg).\n• Vỏ thùng nặng: 22 − 19 = 3 (kg).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b28',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 28, tr. 19)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 6 phép đổi thời gian sau:',
    expression:
      '2 giờ 23 phút = ... phút ;  1 giờ 23 phút = ... phút ;  8 ngày = ... giờ\n1/8 ngày = ... giờ ;  3 giờ 2 phút = ... phút ;  3 giờ 5 phút = ... phút',
    steps: [
      { label: '2 giờ 23 phút (phút)', placeholder: 'phút', displayAnswer: '143', acceptedAnswers: iqIntAccepted(143, 'phút'), points: 0.5 },
      { label: '1 giờ 23 phút (phút)', placeholder: 'phút', displayAnswer: '83', acceptedAnswers: iqIntAccepted(83, 'phút'), points: 0.5 },
      { label: '8 ngày (giờ)', placeholder: 'giờ', displayAnswer: '192', acceptedAnswers: iqIntAccepted(192, 'giờ'), points: 0.5 },
      { label: '1/8 ngày (giờ)', placeholder: 'giờ', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3, 'giờ'), points: 0.5 },
      { label: '3 giờ 2 phút (phút)', placeholder: 'phút', displayAnswer: '182', acceptedAnswers: iqIntAccepted(182, 'phút'), points: 0.5 },
      { label: '3 giờ 5 phút (phút)', placeholder: 'phút', displayAnswer: '185', acceptedAnswers: iqIntAccepted(185, 'phút'), points: 0.5 },
    ],
    hints: {
      step1: '1 giờ = 60 phút; 1 ngày = 24 giờ.',
      step2: 'Tính lần lượt 120 + 23; 60 + 23; 8 × 24; 24 : 8; 180 + 2; 180 + 5.',
      step3: 'Đáp án: 143; 83; 192; 3; 182; 185.',
    },
    rubricGuide: '• 2 giờ 23 phút = 143 phút; 1 giờ 23 phút = 83 phút; 8 ngày = 192 giờ; 1/8 ngày = 3 giờ; 3 giờ 2 phút = 182 phút; 3 giờ 5 phút = 185 phút.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b29',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 29, tr. 19)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 11 phép đổi đơn vị thời gian sau:',
    expression:
      '12 phút = ... giây ;  5 phút 50 giây = ... giây ;  480 giây = ... phút\n7 giờ = ... phút ;  300 giây = ... phút ;  500 giây = ... phút ... giây\n1/2 giờ = ... phút ;  1/12 phút = ... giây ;  450 giây = ... phút ... giây\n9 giờ = ... phút ;  116 phút = ... giờ ... phút',
    steps: [
      { label: '12 phút (giây)', placeholder: 'giây', displayAnswer: '720', acceptedAnswers: iqIntAccepted(720, 'giây'), points: 0.5 },
      { label: '5 phút 50 giây (giây)', placeholder: 'giây', displayAnswer: '350', acceptedAnswers: iqIntAccepted(350, 'giây'), points: 0.5 },
      { label: '480 giây (phút)', placeholder: 'phút', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8, 'phút'), points: 0.5 },
      { label: '7 giờ (phút)', placeholder: 'phút', displayAnswer: '420', acceptedAnswers: iqIntAccepted(420, 'phút'), points: 0.5 },
      { label: '300 giây (phút)', placeholder: 'phút', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5, 'phút'), points: 0.5 },
      { label: '500 giây = ... phút ... giây', placeholder: 'VD: 8 phút 20 giây', displayAnswer: '8 phút 20 giây', acceptedAnswers: ['8 phút 20 giây', '8; 20'], points: 0.5 },
      { label: '1/2 giờ (phút)', placeholder: 'phút', displayAnswer: '30', acceptedAnswers: iqIntAccepted(30, 'phút'), points: 0.5 },
      { label: '1/12 phút (giây)', placeholder: 'giây', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5, 'giây'), points: 0.5 },
      { label: '450 giây = ... phút ... giây', placeholder: 'VD: 7 phút 30 giây', displayAnswer: '7 phút 30 giây', acceptedAnswers: ['7 phút 30 giây', '7; 30'], points: 0.5 },
      { label: '9 giờ (phút)', placeholder: 'phút', displayAnswer: '540', acceptedAnswers: iqIntAccepted(540, 'phút'), points: 0.5 },
      { label: '116 phút = ... giờ ... phút', placeholder: 'VD: 1 giờ 56 phút', displayAnswer: '1 giờ 56 phút', acceptedAnswers: ['1 giờ 56 phút', '1; 56'], points: 0.5 },
    ],
    hints: {
      step1: '1 giờ = 60 phút; 1 phút = 60 giây.',
      step2: 'Với các phép đổi ngược (500 giây, 450 giây, 116 phút), thực hiện phép chia cho 60 để lấy thương và dư.',
      step3: 'Đáp án: 720; 350; 8; 420; 5; 8 phút 20 giây; 30; 5; 7 phút 30 giây; 540; 1 giờ 56 phút.',
    },
    rubricGuide:
      '• 12 phút = 720 giây; 5 phút 50 giây = 350 giây; 480 giây = 8 phút.\n' +
      '• 7 giờ = 420 phút; 300 giây = 5 phút; 500 giây = 8 phút 20 giây.\n' +
      '• 1/2 giờ = 30 phút; 1/12 phút = 5 giây; 450 giây = 7 phút 30 giây.\n' +
      '• 9 giờ = 540 phút; 116 phút = 1 giờ 56 phút.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b30',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 30, tr. 19)',
    difficulty: 'van_dung',
    prompt: 'Thùng đựng đầy dầu nặng 32 kg. Nếu đựng nửa số dầu đó thì nặng 17 kg. Hỏi thùng không đựng dầu nặng bao nhiêu ki-lô-gam?',
    expression: 'Vỏ thùng = 17 − (32 − 17) = ... kg',
    steps: [
      { label: 'Khối lượng vỏ thùng (kg)', placeholder: 'Nhập số kg', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2, 'kg') },
    ],
    hints: {
      step1: 'Nửa số dầu nặng: 32 − 17 = 15 kg.',
      step2: 'Vỏ thùng nặng: 17 − 15.',
      step3: 'Thùng không đựng dầu nặng 2 kg.',
    },
    rubricGuide: '• Nửa số dầu nặng: 32 − 17 = 15 (kg).\n• Vỏ thùng nặng: 17 − 15 = 2 (kg).',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b31',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 31, tr. 19)',
    difficulty: 'van_dung',
    prompt: 'Hùng làm 6 phép tính hết 12 phút 30 giây. Hỏi Hùng thực hiện 8 phép tính như thế hết bao nhiêu giây?',
    expression: '(12 phút 30 giây : 6) × 8 = ... giây',
    steps: [
      {
        label: 'Thời gian làm 8 phép tính (giây)',
        placeholder: 'Nhập số giây',
        displayAnswer: '1000',
        acceptedAnswers: [...iqIntAccepted(1000, 'giây'), '16 phút 40 giây'],
      },
    ],
    hints: {
      step1: 'Đổi 12 phút 30 giây = 750 giây.',
      step2: '1 phép tính hết: 750 : 6 = 125 giây (= 2 phút 5 giây).',
      step3: '8 phép tính hết: 125 × 8 = 1000 giây (= 16 phút 40 giây).',
    },
    rubricGuide:
      '• Đổi: 12 phút 30 giây = 750 giây.\n' +
      '• 1 phép tính hết: 750 : 6 = 125 (giây) = 2 phút 5 giây.\n' +
      '• 8 phép tính hết: 125 × 8 = 1000 (giây) = 16 phút 40 giây.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b32',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 32, tr. 20)',
    difficulty: 'co_ban',
    prompt: 'Điền số thích hợp vào chỗ chấm (đổi ra phút):',
    expression: '3 giờ 20 phút = ... phút ;  3 giờ 50 phút = ... phút ;  9 giờ 5 phút = ... phút ;  3 giờ 24 phút = ... phút',
    steps: [
      { label: '3 giờ 20 phút (phút)', placeholder: 'phút', displayAnswer: '200', acceptedAnswers: iqIntAccepted(200, 'phút'), points: 0.5 },
      { label: '3 giờ 50 phút (phút)', placeholder: 'phút', displayAnswer: '230', acceptedAnswers: iqIntAccepted(230, 'phút'), points: 0.5 },
      { label: '9 giờ 5 phút (phút)', placeholder: 'phút', displayAnswer: '545', acceptedAnswers: iqIntAccepted(545, 'phút'), points: 0.5 },
      { label: '3 giờ 24 phút (phút)', placeholder: 'phút', displayAnswer: '204', acceptedAnswers: iqIntAccepted(204, 'phút'), points: 0.5 },
    ],
    hints: {
      step1: 'Lấy số giờ nhân 60 rồi cộng số phút lẻ.',
      step2: '3 giờ = 180 phút; 9 giờ = 540 phút.',
      step3: 'Đáp án: 200; 230; 545; 204.',
    },
    rubricGuide: '• 3 giờ 20 phút = 200 phút; 3 giờ 50 phút = 230 phút; 9 giờ 5 phút = 545 phút; 3 giờ 24 phút = 204 phút.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b33',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 33, tr. 20)',
    difficulty: 'co_ban',
    prompt: 'Trong một cuộc thi chạy, Hùng chạy hết 3 phút 12 giây, Nam chạy hết 2 phút 45 giây và Toàn chạy hết 3 phút 5 giây. Hỏi tổng thời gian chạy của cả ba bạn là bao nhiêu giây?',
    expression: '3 phút 12 giây + 2 phút 45 giây + 3 phút 5 giây = ... giây',
    steps: [
      {
        label: 'Tổng thời gian (giây)',
        placeholder: 'Nhập số giây',
        displayAnswer: '542',
        acceptedAnswers: [...iqIntAccepted(542, 'giây'), '9 phút 2 giây'],
      },
    ],
    hints: {
      step1: 'Đổi sang giây: 192 giây, 165 giây, 185 giây.',
      step2: 'Cộng: 192 + 165 + 185.',
      step3: 'Tổng là 542 giây (= 9 phút 2 giây).',
    },
    rubricGuide: '• 3 phút 12 giây = 192 giây; 2 phút 45 giây = 165 giây; 3 phút 5 giây = 185 giây.\n• Tổng thời gian: 192 + 165 + 185 = 542 (giây) = 9 phút 2 giây.',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b34',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 34, tr. 20)',
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 12 phép đổi độ dài và diện tích sau:',
    expression:
      '567 890 m = ... km ... m ;  9 m² = ... dm² ;  4 m 9 dm = ... dm ;  490 m² = ... dm²\n5 km 79 m = ... m ;  172 dm² = ... cm² ;  7 hm 5 m = ... m ;  9657 dm² = ... m² ... dm²\n9 m² 3 dm² = ... dm² ;  4 m² 25 dm² = ... cm² ;  39 dm² 4 cm² = ... cm² ;  1 m² 78 dm² = ... cm²',
    steps: [
      { label: '567 890 m = ... km ... m', placeholder: 'VD: 567 km 890 m', displayAnswer: '567 km 890 m', acceptedAnswers: ['567 km 890 m', '567; 890'], points: 0.5 },
      { label: '9 m² (dm²)', placeholder: 'dm²', displayAnswer: '900', acceptedAnswers: iqIntAccepted(900, 'dm²'), points: 0.5 },
      { label: '4 m 9 dm (dm)', placeholder: 'dm', displayAnswer: '49', acceptedAnswers: iqIntAccepted(49, 'dm'), points: 0.5 },
      { label: '490 m² (dm²)', placeholder: 'dm²', displayAnswer: '49 000', acceptedAnswers: iqIntAccepted(49000, 'dm²'), points: 0.5 },
      { label: '5 km 79 m (m)', placeholder: 'm', displayAnswer: '5079', acceptedAnswers: iqIntAccepted(5079, 'm'), points: 0.5 },
      { label: '172 dm² (cm²)', placeholder: 'cm²', displayAnswer: '17 200', acceptedAnswers: iqIntAccepted(17200, 'cm²'), points: 0.5 },
      { label: '7 hm 5 m (m)', placeholder: 'm', displayAnswer: '705', acceptedAnswers: iqIntAccepted(705, 'm'), points: 0.5 },
      { label: '9657 dm² = ... m² ... dm²', placeholder: 'VD: 96 m² 57 dm²', displayAnswer: '96 m² 57 dm²', acceptedAnswers: ['96 m² 57 dm²', '96; 57'], points: 0.5 },
      { label: '9 m² 3 dm² (dm²)', placeholder: 'dm²', displayAnswer: '903', acceptedAnswers: iqIntAccepted(903, 'dm²'), points: 0.5 },
      { label: '4 m² 25 dm² (cm²)', placeholder: 'cm²', displayAnswer: '42 500', acceptedAnswers: iqIntAccepted(42500, 'cm²'), points: 0.5 },
      { label: '39 dm² 4 cm² (cm²)', placeholder: 'cm²', displayAnswer: '3904', acceptedAnswers: iqIntAccepted(3904, 'cm²'), points: 0.5 },
      { label: '1 m² 78 dm² (cm²)', placeholder: 'cm²', displayAnswer: '17 800', acceptedAnswers: iqIntAccepted(17800, 'cm²'), points: 0.5 },
    ],
    hints: {
      step1: '1 m² = 100 dm² = 10 000 cm²; 1 dm² = 100 cm².',
      step2: 'Kiểm tra kỹ: 4 m² 25 dm² = 40 000 + 2500 = 42 500 cm² và 1 m² 78 dm² = 10 000 + 7800 = 17 800 cm².',
      step3: 'Đáp án: 567 km 890 m; 900; 49; 49 000; 5079; 17 200; 705; 96 m² 57 dm²; 903; 42 500; 3904; 17 800.',
    },
    rubricGuide:
      '• 567 890 m = 567 km 890 m; 9 m² = 900 dm²; 4 m 9 dm = 49 dm; 490 m² = 49 000 dm².\n' +
      '• 5 km 79 m = 5079 m; 172 dm² = 17 200 cm²; 7 hm 5 m = 705 m; 9657 dm² = 96 m² 57 dm².\n' +
      '• 9 m² 3 dm² = 903 dm²; 4 m² 25 dm² = 42 500 cm²; 39 dm² 4 cm² = 3904 cm²; 1 m² 78 dm² = 17 800 cm².\n' +
      '• Lưu ý đính chính tài liệu gốc: đáp án in thừa chữ số 0 ở hai câu cuối (402500 và 107800); kết quả chuẩn là 42 500 cm² và 17 800 cm².',
  }),

  iqFill({
    id: 'toan_iq_cd13_p2_b35',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 35, tr. 20)',
    difficulty: 'van_dung',
    prompt: 'Điền số thích hợp vào chỗ chấm cho 10 phép đổi sau:',
    expression:
      '912 m² = ... dm² ;  10 km² = ... m² ;  7 dm² = ... cm² ;  4 hm 5 m + 5 km 3 dm = ... dm\n8 m² 79 dm² = ... dm² ;  30 000 m = ... km ;  2016 cm² = ... dm² ... cm²\n9 m² 9 dm² = ... dm² ;  7 m² 8 dm² = ... dm² ;  9000 m = ... km',
    steps: [
      { label: '912 m² (dm²)', placeholder: 'dm²', displayAnswer: '91 200', acceptedAnswers: iqIntAccepted(91200, 'dm²'), points: 0.5 },
      { label: '10 km² (m²)', placeholder: 'm²', displayAnswer: '10 000 000', acceptedAnswers: iqIntAccepted(10000000, 'm²'), points: 0.5 },
      { label: '7 dm² (cm²)', placeholder: 'cm²', displayAnswer: '700', acceptedAnswers: iqIntAccepted(700, 'cm²'), points: 0.5 },
      { label: '4 hm 5 m + 5 km 3 dm (dm)', placeholder: 'dm', displayAnswer: '54 053', acceptedAnswers: iqIntAccepted(54053, 'dm'), points: 0.5 },
      { label: '8 m² 79 dm² (dm²)', placeholder: 'dm²', displayAnswer: '879', acceptedAnswers: iqIntAccepted(879, 'dm²'), points: 0.5 },
      { label: '30 000 m (km)', placeholder: 'km', displayAnswer: '30', acceptedAnswers: iqIntAccepted(30, 'km'), points: 0.5 },
      { label: '2016 cm² = ... dm² ... cm²', placeholder: 'VD: 20 dm² 16 cm²', displayAnswer: '20 dm² 16 cm²', acceptedAnswers: ['20 dm² 16 cm²', '20; 16'], points: 0.5 },
      { label: '9 m² 9 dm² (dm²)', placeholder: 'dm²', displayAnswer: '909', acceptedAnswers: iqIntAccepted(909, 'dm²'), points: 0.5 },
      { label: '7 m² 8 dm² (dm²)', placeholder: 'dm²', displayAnswer: '708', acceptedAnswers: iqIntAccepted(708, 'dm²'), points: 0.5 },
      { label: '9000 m (km)', placeholder: 'km', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9, 'km'), points: 0.5 },
    ],
    hints: {
      step1: '4 hm 5 m = 4050 dm; 5 km 3 dm = 50 003 dm ⇒ tổng = 54 053 dm.',
      step2: '10 km² = 10 × 1 000 000 m² = 10 000 000 m².',
      step3: 'Đáp án: 91 200; 10 000 000; 700; 54 053; 879; 30; 20 dm² 16 cm²; 909; 708; 9.',
    },
    rubricGuide:
      '• 912 m² = 91 200 dm²; 10 km² = 10 000 000 m²; 7 dm² = 700 cm²; 4 hm 5 m + 5 km 3 dm = 54 053 dm.\n' +
      '• 8 m² 79 dm² = 879 dm²; 30 000 m = 30 km; 2016 cm² = 20 dm² 16 cm².\n' +
      '• 9 m² 9 dm² = 909 dm²; 7 m² 8 dm² = 708 dm²; 9000 m = 9 km.',
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b36',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 36, tr. 20)',
    difficulty: 'van_dung',
    prompt: 'Có một sợi dây dài 3 m 6 dm. Muốn cắt lấy một đoạn dài 9 dm mà không có thước đo thì phải gấp đôi sợi dây bao nhiêu lần rồi cắt lấy 1 phần?',
    options: [
      'Gấp đôi 1 lần (chia thành 2 phần) rồi cắt lấy 1 phần',
      'Gấp đôi liên tiếp 2 lần (chia thành 4 phần bằng nhau, mỗi phần 9 dm) rồi cắt lấy 1 phần',
      'Gấp đôi liên tiếp 3 lần (chia thành 8 phần) rồi cắt lấy 1 phần',
      'Gấp đôi liên tiếp 4 lần rồi cắt lấy 1 phần',
    ],
    correctIndex: 1,
    explanation:
      'Đổi 3 m 6 dm = 36 dm. Vì 36 : 9 = 4 nên 9 dm bằng 1/4 sợi dây. Để chia thành 4 phần bằng nhau ta cần gấp đôi liên tiếp 2 lần rồi cắt lấy 1 phần.\n' +
      '(Lưu ý đính chính tài liệu gốc: lời giải in nhầm "gấp 1 lần", trong khi chia 4 phần cần gấp đôi 2 lần liên tiếp.)',
    hints: {
      step1: 'Đổi 3 m 6 dm = 36 dm và tính 36 : 9 = 4 phần.',
      step2: 'Gấp đôi 1 lần chỉ được 2 phần (18 dm), gấp đôi lần thứ 2 mới được 4 phần (9 dm).',
      step3: 'Chọn phương án B.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b37',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 37, tr. 20)',
    difficulty: 'nang_cao',
    prompt: 'Có một sợi dây dài 1 m 2 dm. Không có thước đo, làm thế nào để cắt ra đúng một đoạn dài 4 dm 5 cm?',
    options: [
      'Gấp đôi liên tiếp 2 lần (được 4 đoạn bằng nhau) rồi cắt lấy 1 đoạn',
      'Gấp đôi liên tiếp 3 lần để chia sợi dây thành 8 đoạn bằng nhau (mỗi đoạn 15 cm) rồi cắt lấy 3 đoạn liền nhau',
      'Gấp đôi liên tiếp 3 lần (được 8 đoạn) rồi cắt lấy 5 đoạn liền nhau',
      'Gấp đôi liên tiếp 4 lần (được 16 đoạn) rồi cắt lấy 3 đoạn liền nhau',
    ],
    correctIndex: 1,
    explanation:
      'Đổi 1 m 2 dm = 120 cm; 4 dm 5 cm = 45 cm. Vì 120 : 8 = 15 (cm) và 45 : 15 = 3 nên 45 cm bằng 3/8 sợi dây. Ta gấp đôi sợi dây 3 lần liên tiếp để được 8 đoạn bằng nhau (mỗi đoạn 15 cm) rồi cắt lấy 3 đoạn liền nhau.',
    hints: {
      step1: 'Đổi 1 m 2 dm = 120 cm và 4 dm 5 cm = 45 cm.',
      step2: 'Rút gọn phân số 45/120 = 3/8.',
      step3: 'Gấp đôi 3 lần được 8 đoạn bằng nhau, cắt lấy 3 đoạn (chọn B).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd13_p2_b38',
    lessonId: L,
    sourceRef: 'Chuyên đề 13 (Phần II – Bài 38, tr. 20)',
    difficulty: 'nang_cao',
    prompt: 'Có một cân hai đĩa cùng một quả cân 1 kg và một quả cân 2 kg. Làm thế nào qua đúng hai lần cân để lấy ra được 9 kg gạo?',
    options: [
      'Lần 1 đặt quả 1 kg và 2 kg ở một đĩa để lấy 3 kg gạo; Lần 2 chuyển 3 kg gạo vừa cân sang chung đĩa với hai quả cân (tổng 6 kg) để cân thêm 6 kg gạo ⇒ tổng 3 + 6 = 9 kg',
      'Lần 1 cân 2 kg gạo; Lần 2 cân thêm 1 kg gạo rồi nhân 3 lần',
      'Lần 1 đặt hai quả cân ở hai bên để lấy 1 kg gạo; Lần 2 cân 8 kg gạo',
      'Không thể lấy ra 9 kg gạo chỉ với 2 lần cân',
    ],
    correctIndex: 0,
    explanation:
      '• Lần 1: Đặt hai quả cân 1 kg và 2 kg lên một đĩa, đổ gạo đĩa kia đến khi thăng bằng được 1 + 2 = 3 (kg) gạo.\n' +
      '• Lần 2: Chuyển 3 kg gạo vừa cân sang đĩa chứa hai quả cân (tổng 6 kg), đổ gạo đĩa kia đến khi thăng bằng được thêm 6 kg gạo.\n' +
      '• Tổng số gạo lấy được: 3 + 6 = 9 (kg).',
    hints: {
      step1: 'Lần 1 cân tối đa được 1 + 2 = 3 kg gạo.',
      step2: 'Dùng chính 3 kg gạo đó làm "quả cân" cùng 1 kg và 2 kg ở lần 2 để cân thêm 6 kg.',
      step3: 'Tổng 3 + 6 = 9 kg (chọn A).',
    },
  }),
];
