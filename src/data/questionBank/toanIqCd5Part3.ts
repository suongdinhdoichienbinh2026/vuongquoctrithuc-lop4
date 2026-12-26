import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const P3 = 'toan_iq_cd5_p3';

export const TOAN_IQ_CD5_PART3_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd5_b75_80',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài tập 75 → 80 (trang 7, 25–27)',
    difficulty: 'nang_cao',
    prompt: 'Bài 75 đến Bài 80: Toán đổi đơn vị tấn – kg, chuyển kho và bài toán hiệu tuổi thay đổi theo năm.',
    expression: 'Mỗi năm tuổi mẹ tăng 1 tuổi còn tổng tuổi 2 con tăng 2 tuổi nên khoảng cách giảm 1 tuổi mỗi năm',
    steps: [
      {
        label: 'Bài 75: Kho A có 5 tấn 76 kg thóc và ít hơn kho B là 848 kg. Cả hai kho có bao nhiêu tấn thóc?',
        placeholder: 'Nhập số tấn',
        displayAnswer: '11',
        acceptedAnswers: iqIntAccepted(11, 'tấn'),
      },
      {
        label: 'Bài 76: Chuyển 3200 kg gạo từ kho A sang kho B thì kho B nhiều hơn kho A là 1250 kg. Lúc đầu kho A nhiều hơn kho B bao nhiêu kg?',
        placeholder: 'Nhập số kg',
        displayAnswer: '5150',
        acceptedAnswers: iqIntAccepted(5150, 'kg'),
      },
      {
        label: 'Bài 77: Năm 2014 mẹ 40 tuổi, con gái 12 tuổi, con trai 6 tuổi. Năm bao nhiêu tuổi mẹ bằng tổng số tuổi của hai con?',
        placeholder: 'Nhập năm',
        displayAnswer: '2036',
        acceptedAnswers: iqIntAccepted(2036),
      },
      {
        label: 'Bài 78: Hiện nay (tính từ năm 2014) mẹ 40 tuổi, con gái 12 tuổi, con trai 7 tuổi. Năm bao nhiêu tuổi mẹ bằng tổng số tuổi của hai con?',
        placeholder: 'Nhập năm',
        displayAnswer: '2035',
        acceptedAnswers: iqIntAccepted(2035),
      },
      {
        label: 'Bài 79: Hiện nay tổng số tuổi của An, Bình, Chi kém cô giáo 12 tuổi. Sau bao nhiêu năm nữa tổng tuổi ba bạn bằng tuổi cô giáo?',
        placeholder: 'Nhập số năm',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'năm'),
      },
      {
        label: 'Bài 80: Hộp đựng 15 gói kẹo (250 g/gói), 12 gói bánh (220 g/gói) và vỏ hộp nặng 300 g. Cả hộp nặng bao nhiêu gam?',
        placeholder: 'Nhập số gam',
        displayAnswer: '6690',
        acceptedAnswers: iqIntAccepted(6690, 'g'),
      },
    ],
    hints: {
      step1: 'Bài 76: Chuyển 3200 kg làm hiệu thay đổi 3200 × 2 = 6400 kg ⇒ lúc đầu A hơn B là 6400 − 1250 = 5150 kg.',
      step2: 'Bài 77: 40 − (12 + 6) = 22 năm ⇒ 2014 + 22. Bài 78: 40 − (12 + 7) = 21 năm ⇒ 2014 + 21. Bài 79: Mỗi năm tổng 3 bạn tăng hơn cô 3 − 1 = 2 tuổi ⇒ 12 : 2.',
      step3: 'Bài 75: 11 tấn; Bài 76: 5150 kg; Bài 77: 2036; Bài 78: 2035; Bài 79: 6 năm; Bài 80: 6690 g.',
    },
    rubricGuide:
      '• Bài 75: 5076 + (5076 + 848) = 11 000 (kg) = 11 tấn.\n• Bài 76: 3200 × 2 − 1250 = 5150 (kg).\n• Bài 77: Hiệu năm 2014 = 40 − 12 − 6 = 22 (tuổi); mỗi năm giảm 1 tuổi ⇒ sau 22 năm: 2014 + 22 = 2036.\n• Bài 78: Hiệu năm 2014 = 40 − 12 − 7 = 21 (tuổi) ⇒ sau 21 năm: 2014 + 21 = 2035.\n• Bài 79: Mỗi năm tổng tuổi 3 bạn tăng hơn cô 3 − 1 = 2 (tuổi) ⇒ 12 : 2 = 6 (năm).\n• Bài 80: 15 × 250 + 12 × 220 + 300 = 3750 + 2640 + 300 = 6690 (g).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b81_85',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài tập 81 → 85 (trang 7–8, 27–28)',
    difficulty: 'van_dung',
    prompt: 'Bài 81 đến Bài 85: Tính tiền hàng, khối lượng hàng hóa và tìm số bút trong mỗi hộp nguyên.',
    expression: 'Bài 85: Số bút lấy ra ở 60 hộp bằng đúng số bút của 60 − 36 = 24 hộp nguyên',
    steps: [
      {
        label: 'Bài 81: Quầy hàng bán 5 gói bánh (21 000 đ/gói) và 5 gói kẹo (14 000 đ/gói). Tổng số tiền bán được là (đồng):',
        placeholder: 'Nhập số đồng',
        displayAnswer: '175 000',
        acceptedAnswers: iqIntAccepted(175000, 'đồng'),
      },
      {
        label: 'Bài 82: Mỗi thùng nặng 45 kg. Nếu mua 12 thùng và 35 kg thì được tất cả bao nhiêu kg?',
        placeholder: 'Nhập số kg',
        displayAnswer: '575',
        acceptedAnswers: iqIntAccepted(575, 'kg'),
      },
      {
        label: 'Bài 83: Đội có 5 xe: xe 1 chở 160 hộp, 4 xe còn lại mỗi xe chở 120 hộp, mỗi hộp nặng 250 g. Đội chở được tất cả bao nhiêu kg?',
        placeholder: 'Nhập số kg',
        displayAnswer: '160',
        acceptedAnswers: iqIntAccepted(160, 'kg'),
      },
      {
        label: 'Bài 84: Có 75 gói mì chính, mỗi gói nặng 454 g, đã bán 25 gói. Còn lại bao nhiêu gam mì chính?',
        placeholder: 'Nhập số gam',
        displayAnswer: '22 700',
        acceptedAnswers: iqIntAccepted(22700, 'g'),
      },
      {
        label: 'Bài 85: Có 60 hộp bút, lấy ra mỗi hộp 12 bút thì số bút còn lại bằng số bút trong 36 hộp nguyên. Một hộp nguyên có bao nhiêu bút?',
        placeholder: 'Nhập số bút',
        displayAnswer: '30',
        acceptedAnswers: iqIntAccepted(30, 'bút'),
      },
    ],
    hints: {
      step1: 'Bài 81: 5 × (21 000 + 14 000). Bài 83: Tổng số hộp = 160 + 4 × 120 = 640 (hộp) ⇒ 640 × 250 g = 160 000 g = 160 kg.',
      step2: 'Bài 85: Số bút lấy ra = 60 × 12 = 720 (bút) ứng với 60 − 36 = 24 hộp ⇒ mỗi hộp = 720 : 24.',
      step3: 'Bài 81: 175 000 đồng; Bài 82: 575 kg; Bài 83: 160 kg; Bài 84: 22 700 g; Bài 85: 30 bút.',
    },
    rubricGuide:
      '• Bài 81: 5 × (21 000 + 14 000) = 175 000 (đồng).\n• Bài 82: 12 × 45 + 35 = 575 (kg).\n• Bài 83: (160 + 4 × 120) × 250 = 640 × 250 = 160 000 (g) = 160 kg.\n• Bài 84: (75 − 25) × 454 = 50 × 454 = 22 700 (g).\n• Bài 85: (60 × 12) : (60 − 36) = 720 : 24 = 30 (bút).',
  }),

  iqMc({
    id: 'toan_iq_cd5_b86',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài 86 (trang 8, 28)',
    difficulty: 'van_dung',
    prompt:
      'Bài 86: Một cây cầu dài 100 m gồm 5 nhịp; có 4 nhịp bằng nhau và nhịp chính giữa dài hơn mỗi nhịp kia là 10 m. Vậy nhịp chính giữa dài số mét là:',
    options: ['24 m', '26 m', '28 m', '30 m'],
    correctIndex: 2,
    explanation:
      'Nếu nhịp chính giữa bớt đi 10 m thì 5 nhịp dài bằng nhau và mỗi nhịp dài: (100 − 10) : 5 = 18 (m). Vậy nhịp chính giữa dài: 18 + 10 = 28 (m). Chọn C.',
    hints: {
      step1: 'Bớt đi 10 m ở nhịp chính giữa thì tổng độ dài còn 90 m ứng với 5 nhịp bằng nhau.',
      step2: 'Mỗi nhịp bên dài 90 : 5 = 18 (m).',
      step3: 'Nhịp chính giữa dài 18 + 10 = 28 m (đáp án C).',
    },
  }),

  iqFill({
    id: 'toan_iq_cd5_b87_93',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài tập 87 → 93 (trang 8, 28–29)',
    difficulty: 'nang_cao',
    prompt: 'Bài 87 đến Bài 93: Bài toán suy luận, giá trị lớn nhất của biểu thức và toán tuổi.',
    expression: 'Bài 90: Thương 2004 : m lớn nhất khi số chia m là số tự nhiên khác 0 nhỏ nhất (m = 1)',
    steps: [
      {
        label: 'Bài 87: Có 2 con mèo cứ 2 giờ ăn hết 2 con chuột thì 4 con mèo trong 4 giờ ăn hết bao nhiêu con chuột?',
        placeholder: 'Nhập số con chuột',
        displayAnswer: '8',
        acceptedAnswers: iqIntAccepted(8, 'con chuột'),
      },
      {
        label: 'Bài 88: Cửa hàng nhập 75 kg gạo tẻ, gấp 3 lần số gạo nếp. Cửa hàng nhập tất cả bao nhiêu kg gạo?',
        placeholder: 'Nhập số kg',
        displayAnswer: '100',
        acceptedAnswers: iqIntAccepted(100, 'kg'),
      },
      {
        label: 'Bài 89: Năm nay mẹ 36 tuổi, gấp 6 lần tuổi con. Hỏi 4 năm nữa tuổi mẹ gấp mấy lần tuổi con?',
        placeholder: 'Nhập số lần',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4, 'lần'),
      },
      {
        label: 'Bài 90: Cho biểu thức M = 2004 : m × 5 (m là số tự nhiên khác 0 và 2004 chia hết cho m). Tìm m để M lớn nhất:',
        placeholder: 'Nhập m',
        displayAnswer: '1',
        acceptedAnswers: iqIntAccepted(1),
      },
      {
        label: 'Bài 91: Có 3 bao gạo: bao 1 nặng 45 kg, bao 2 gấp đôi bao 1, bao 3 nặng hơn bao 1 là 35 kg. Cả 3 bao nặng bao nhiêu kg?',
        placeholder: 'Nhập số kg',
        displayAnswer: '215',
        acceptedAnswers: iqIntAccepted(215, 'kg'),
      },
      {
        label: 'Bài 92: Nhà bác Hùng thu 456 kg thóc và nhiều hơn nhà bác Mạnh 46 kg. Cả hai gia đình thu được bao nhiêu kg thóc?',
        placeholder: 'Nhập số kg',
        displayAnswer: '866',
        acceptedAnswers: iqIntAccepted(866, 'kg'),
      },
      {
        label: 'Bài 93: Tuổi con được bao nhiêu ngày thì tuổi bố được bấy nhiêu tuần, biết năm nay con 6 tuổi. Hai năm nữa bố bao nhiêu tuổi?',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '44',
        acceptedAnswers: iqIntAccepted(44, 'tuổi'),
      },
    ],
    hints: {
      step1: 'Bài 87: 1 mèo trong 2 giờ ăn 1 chuột ⇒ trong 4 giờ ăn 2 chuột ⇒ 4 mèo ăn 4 × 2 = 8 chuột.',
      step2: 'Bài 93: 1 tuần = 7 ngày nên tuổi bố gấp 7 lần tuổi con ⇒ bố năm nay 6 × 7 = 42 tuổi ⇒ 2 năm nữa 44 tuổi.',
      step3: 'Bài 87: 8; Bài 88: 100 kg; Bài 89: 4 lần; Bài 90: m = 1; Bài 91: 215 kg; Bài 92: 866 kg; Bài 93: 44 tuổi.',
    },
    rubricGuide:
      '• Bài 87: 1 mèo trong 2 giờ ăn 1 chuột ⇒ 1 mèo trong 4 giờ ăn 2 chuột ⇒ 4 mèo trong 4 giờ ăn 8 chuột.\n• Bài 88: 75 + 75 : 3 = 100 (kg).\n• Bài 89: Con hiện nay 36 : 6 = 6 tuổi; 4 năm nữa mẹ 40, con 10 ⇒ 40 : 10 = 4 (lần).\n• Bài 90: M lớn nhất khi 2004 : m lớn nhất ⇒ m nhỏ nhất (m ≠ 0) ⇒ m = 1.\n• Bài 91: 45 + 90 + 80 = 215 (kg).\n• Bài 92: 456 + (456 − 46) = 866 (kg).\n• Bài 93: 1 tuần = 7 ngày ⇒ bố năm nay 6 × 7 = 42 tuổi ⇒ 2 năm nữa 42 + 2 = 44 (tuổi).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b94_101',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài tập 94 → 101 (trang 8–9, 30–31)',
    difficulty: 'van_dung',
    prompt: 'Bài 94 đến Bài 101: Toán phân số 1/3, 1/2, rút về đơn vị thùng dầu và sản xuất giày.',
    expression: 'Đổi 8 m 4 dm = 84 dm; tính cẩn thận số phần gấp đôi, gấp ba',
    steps: [
      {
        label: 'Bài 94: Ngày 1 bán 2346 lít dầu, ngày 2 bán bằng 1/3 ngày 1. Cả hai ngày bán bao nhiêu lít dầu?',
        placeholder: 'Nhập số lít',
        displayAnswer: '3128',
        acceptedAnswers: iqIntAccepted(3128, 'lít'),
      },
      {
        label: 'Bài 95: Ngày 1 bán 45 m vải, ngày 2 bán gấp 3 lần ngày 1. Cả hai ngày bán bao nhiêu mét vải?',
        placeholder: 'Nhập số mét',
        displayAnswer: '180',
        acceptedAnswers: iqIntAccepted(180, 'm'),
      },
      {
        label: 'Bài 96: Nhà bác Mai thu 556 kg thóc tẻ, gấp 4 lần thóc nếp. Nhà bác thu tất cả bao nhiêu kg thóc?',
        placeholder: 'Nhập số kg',
        displayAnswer: '695',
        acceptedAnswers: iqIntAccepted(695, 'kg'),
      },
      {
        label: 'Bài 97: Con lợn cân nặng 125 kg, con ngỗng nặng 5 kg. Con lợn nặng gấp mấy lần con ngỗng?',
        placeholder: 'Nhập số lần',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25, 'lần'),
      },
      {
        label: 'Bài 98: Lấy 4 thùng dầu như nhau và 20 lít thì được 140 lít. Hỏi lấy 5 thùng bớt ra 15 lít được bao nhiêu lít dầu?',
        placeholder: 'Nhập số lít',
        displayAnswer: '135',
        acceptedAnswers: iqIntAccepted(135, 'lít'),
      },
      {
        label: 'Bài 99: Quý I phân xưởng sản xuất 23 451 đôi giày, quý II gấp 3 lần quý I. Quý II sản xuất hơn quý I bao nhiêu đôi giày?',
        placeholder: 'Nhập số đôi',
        displayAnswer: '46 902',
        acceptedAnswers: iqIntAccepted(46902, 'đôi'),
      },
      {
        label: 'Bài 100: Sợi dây dài 8 m 4 dm; mẹ dùng 1/2 sợi dây buộc 2 gói đồ như nhau. Mỗi gói đồ mẹ buộc hết bao nhiêu đề-xi-mét?',
        placeholder: 'Nhập số dm',
        displayAnswer: '21',
        acceptedAnswers: iqIntAccepted(21, 'dm'),
      },
      {
        label: 'Bài 101: Quý I sản xuất 47 894 đôi giày, quý II gấp đôi quý I. Cả hai quý sản xuất được bao nhiêu đôi giày?',
        placeholder: 'Nhập số đôi',
        displayAnswer: '143 682',
        acceptedAnswers: iqIntAccepted(143682, 'đôi'),
      },
    ],
    hints: {
      step1: 'Bài 98: 1 thùng = (140 − 20) : 4 = 30 (lít) ⇒ 5 × 30 − 15. Bài 100: 84 : 2 : 2 = 21 dm.',
      step2: 'Bài 99: Quý II hơn quý I là 2 lần quý I = 23 451 × 2. Bài 101: Cả 2 quý = 3 lần quý I = 47 894 × 3.',
      step3: 'Bài 94: 3128 l; Bài 95: 180 m; Bài 96: 695 kg; Bài 97: 25 lần; Bài 98: 135 l; Bài 99: 46 902 đôi; Bài 100: 21 dm; Bài 101: 143 682 đôi.',
    },
    rubricGuide:
      '• Bài 94: 2346 + 2346 : 3 = 3128 (lít).\n• Bài 95: 45 + 45 × 3 = 180 (m).\n• Bài 96: 556 + 556 : 4 = 695 (kg).\n• Bài 97: 125 : 5 = 25 (lần).\n• Bài 98: 1 thùng = (140 − 20) : 4 = 30 l ⇒ 5 × 30 − 15 = 135 (lít).\n• Bài 99: 23 451 × 3 − 23 451 = 46 902 (đôi).\n• Bài 100: 84 : 2 : 2 = 21 (dm).\n• Bài 101: 47 894 + 47 894 × 2 = 143 682 (đôi).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b102_105',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài tập 102 → 105 (trang 9, 31)',
    difficulty: 'co_ban',
    prompt: 'Bài 102 đến Bài 105: Tìm thành phần chưa biết của bốn phép tính cộng, trừ, nhân, chia.',
    expression: 'Áp dụng quy tắc tìm số hạng, số trừ, thừa số và số chia chưa biết',
    steps: [
      {
        label: 'Bài 102: Tìm một số biết nếu lấy 2348 cộng với số đó thì được tổng là 5247:',
        placeholder: 'Nhập số',
        displayAnswer: '2899',
        acceptedAnswers: iqIntAccepted(2899),
      },
      {
        label: 'Bài 103: Tìm một số biết nếu lấy 7259 trừ đi số đó thì được 3475:',
        placeholder: 'Nhập số',
        displayAnswer: '3784',
        acceptedAnswers: iqIntAccepted(3784),
      },
      {
        label: 'Bài 104: Tìm một số biết nếu lấy 72 nhân với số đó thì được 14 328:',
        placeholder: 'Nhập số',
        displayAnswer: '199',
        acceptedAnswers: iqIntAccepted(199),
      },
      {
        label: 'Bài 105: Tìm một số biết nếu lấy 57 024 chia cho số đó thì được 36:',
        placeholder: 'Nhập số',
        displayAnswer: '1584',
        acceptedAnswers: iqIntAccepted(1584),
      },
    ],
    hints: {
      step1: 'Bài 102: 5247 − 2348. Bài 103: 7259 − 3475.',
      step2: 'Bài 104: 14 328 : 72. Bài 105: 57 024 : 36.',
      step3: 'Bài 102: 2899; Bài 103: 3784; Bài 104: 199; Bài 105: 1584.',
    },
    rubricGuide:
      '• Bài 102: 5247 − 2348 = 2899.\n• Bài 103: 7259 − 3475 = 3784.\n• Bài 104: 14 328 : 72 = 199.\n• Bài 105: 57 024 : 36 = 1584.',
  }),

  iqFill({
    id: 'toan_iq_cd5_b106_110',
    lessonId: P3,
    sourceRef: 'Chuyên đề 5 – Bài tập 106 → 110 (trang 9, 32)',
    difficulty: 'nang_cao',
    prompt: 'Bài 106 đến Bài 110: Quan hệ giữa số lớn (số bị chia), số bé (số chia) và thương trong phép chia hết.',
    expression: 'Số lớn = Số bé × Thương  ⇒  Số lớn gấp mấy lần số bé thì thương bằng bấy nhiêu; gấp mấy lần thương thì số bé bằng bấy nhiêu',
    steps: [
      {
        label: 'Bài 106: Số lớn gấp 7 lần số bé và số bé gấp 5 lần thương. Tìm hai số (số lớn; số bé):',
        placeholder: 'VD: 245; 35',
        displayAnswer: '245; 35',
        acceptedAnswers: ['245; 35', '35; 245', '245 và 35', '35 và 245', '245, 35'],
      },
      {
        label: 'Bài 107: Số lớn gấp 9 lần thương và thương gấp 4 lần số bé. Tìm hai số (số lớn; số bé):',
        placeholder: 'VD: 324; 9',
        displayAnswer: '324; 9',
        acceptedAnswers: ['324; 9', '9; 324', '324 và 9', '9 và 324', '324, 9'],
      },
      {
        label: 'Bài 108: Số bé bằng 1/5 số lớn và số lớn gấp 8 lần thương. Tìm hai số (số lớn; số bé):',
        placeholder: 'VD: 40; 8',
        displayAnswer: '40; 8',
        acceptedAnswers: ['40; 8', '8; 40', '40 và 8', '8 và 40', '40, 8'],
      },
      {
        label: 'Bài 109: Thương bằng 1/4 số lớn và gấp 8 lần số bé. Tìm hai số (số lớn; số bé):',
        placeholder: 'VD: 128; 4',
        displayAnswer: '128; 4',
        acceptedAnswers: ['128; 4', '4; 128', '128 và 4', '4 và 128', '128, 4'],
      },
      {
        label: 'Bài 110: Số bé bằng 1/3 thương và thương bằng 1/9 số lớn. Tìm hai số (số lớn; số bé):',
        placeholder: 'VD: 243; 9',
        displayAnswer: '243; 9',
        acceptedAnswers: ['243; 9', '9; 243', '243 và 9', '9 và 243', '243, 9'],
      },
    ],
    hints: {
      step1: 'Bài 106: Thương = 7 ⇒ số bé = 7 × 5 = 35 ⇒ số lớn = 35 × 7 = 245. Bài 107: Số bé = 9 ⇒ thương = 36 ⇒ số lớn = 324.',
      step2: 'Bài 108: Thương = 5, số bé = 8 ⇒ số lớn = 40. Bài 109: Số bé = 4, thương = 32 ⇒ số lớn = 128. Bài 110: Số bé = 9, thương = 27 ⇒ số lớn = 243.',
      step3: 'Bài 106: 245; 35. Bài 107: 324; 9. Bài 108: 40; 8. Bài 109: 128; 4. Bài 110: 243; 9.',
    },
    rubricGuide:
      '• Bài 106: Thương = 7; số bé = 7 × 5 = 35; số lớn = 35 × 7 = 245.\n• Bài 107: Số bé = 9; thương = 9 × 4 = 36; số lớn = 36 × 9 = 324.\n• Bài 108: Thương = 5; số bé = 8; số lớn = 5 × 8 = 40.\n• Bài 109: Số bé = 4; thương = 4 × 8 = 32; số lớn = 32 × 4 = 128.\n• Bài 110: Số bé = 9; thương = 9 × 3 = 27; số lớn = 9 × 27 = 243.',
  }),
];
