import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L3_6 = 'toan_iq_cd4_l3_6';

export const TOAN_IQ_CD4_PART2_QUESTIONS: Question[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 3: VIẾT THÊM CHỮ SỐ VÀO BÊN TRÁI MỘT SỐ TỰ NHIÊN
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l3_vd',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 3 – Ví dụ 1, 2, 3 (trang 7)',
    difficulty: 'van_dung',
    prompt: 'Loại 3 – Ví dụ 1, 2, 3: Viết thêm chữ số vào bên trái một số tự nhiên.',
    expression: 'Khi viết thêm chữ số k vào bên trái số có n chữ số, số mới tăng thêm k × 10ⁿ đơn vị',
    steps: [
      {
        label: 'Ví dụ 1: Tìm số tự nhiên có 3 chữ số, biết viết thêm chữ số 3 vào bên trái thì được số mới gấp 25 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '125',
        acceptedAnswers: iqIntAccepted(125),
      },
      {
        label: 'Ví dụ 2: Tìm số có 3 chữ số, biết viết thêm số 32 vào bên trái thì số đó tăng lên 81 lần:',
        placeholder: 'Nhập số',
        displayAnswer: '400',
        acceptedAnswers: iqIntAccepted(400),
      },
      {
        label: 'Ví dụ 3: Tìm số tự nhiên có 2 chữ số, biết viết thêm chữ số 9 vào bên trái thì được số mới gấp 13 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '75',
        acceptedAnswers: iqIntAccepted(75),
      },
    ],
    hints: {
      step1: 'Phân tích cấu tạo số: 3abc = 3000 + abc; 32abc = 32 000 + abc; 9ab = 900 + ab.',
      step2: 'Trừ cả hai vế cho số cần tìm: 24 × abc = 3000; 80 × abc = 32 000; 12 × ab = 900.',
      step3: 'Ví dụ 1: 3000 : 24 = 125; Ví dụ 2: 32 000 : 80 = 400; Ví dụ 3: 900 : 12 = 75.',
    },
    rubricGuide:
      '• Ví dụ 1: 3000 + abc = 25 × abc ⇒ 24 × abc = 3000 ⇒ abc = 125.\n• Ví dụ 2: 32 000 + abc = 81 × abc ⇒ 80 × abc = 32 000 ⇒ abc = 400.\n• Ví dụ 3: 900 + ab = 13 × ab ⇒ 12 × ab = 900 ⇒ ab = 75.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l3_b1_6',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 3 – Bài tập tự luyện 1 → 6 (trang 8, 30–31)',
    difficulty: 'van_dung',
    prompt: 'Loại 3 – Bài 1 đến Bài 6: Tìm số tự nhiên khi viết thêm chữ số vào bên trái được số mới gấp k lần số cũ.',
    expression: 'Phân tích số mới thành phần giá trị thêm vào cộng số cần tìm',
    steps: [
      {
        label: 'Bài 1: Số có 3 chữ số, viết thêm chữ số 9 vào bên trái được số gấp 26 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '360',
        acceptedAnswers: iqIntAccepted(360),
      },
      {
        label: 'Bài 2: Số có 2 chữ số, viết thêm số 12 vào bên trái được số gấp 26 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '48',
        acceptedAnswers: iqIntAccepted(48),
      },
      {
        label: 'Bài 3: Số có 2 chữ số, viết thêm số 21 vào bên trái được số gấp 31 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '70',
        acceptedAnswers: iqIntAccepted(70),
      },
      {
        label: 'Bài 4: Số có 3 chữ số, viết thêm chữ số 3 vào bên trái được số gấp 5 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '750',
        acceptedAnswers: iqIntAccepted(750),
      },
      {
        label: 'Bài 5: Số có 3 chữ số, viết thêm chữ số 3 vào bên trái được số gấp 25 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '125',
        acceptedAnswers: iqIntAccepted(125),
      },
      {
        label: 'Bài 6: Số có 3 chữ số, viết thêm số 90 vào bên trái được số mới chia cho số đã cho được thương 721 (không dư):',
        placeholder: 'Nhập số',
        displayAnswer: '125',
        acceptedAnswers: iqIntAccepted(125),
      },
    ],
    hints: {
      step1: 'Bài 1: 9000 : (26 − 1). Bài 2: 1200 : (26 − 1). Bài 3: 2100 : (31 − 1).',
      step2: 'Bài 4: 3000 : (5 − 1). Bài 5: 3000 : (25 − 1). Bài 6: 90 000 : (721 − 1).',
      step3: 'Bài 1: 360; Bài 2: 48; Bài 3: 70; Bài 4: 750; Bài 5: 125; Bài 6: 125.',
    },
    rubricGuide:
      '• Bài 1: 9000 : 25 = 360.\n• Bài 2: 1200 : 25 = 48.\n• Bài 3: 2100 : 30 = 70.\n• Bài 4: 3000 : 4 = 750.\n• Bài 5: 3000 : 24 = 125.\n• Bài 6: 90 000 : 720 = 125.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l3_b7_11',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 3 – Bài tập tự luyện 7 → 11 (trang 8, 31–33)',
    difficulty: 'van_dung',
    prompt: 'Loại 3 – Bài 7 đến Bài 11: Tìm hiệu tăng thêm và tìm hai số biết tổng khi viết thêm chữ số vào bên trái.',
    expression: 'Bài toán tổng – hiệu ẩn qua phép viết thêm chữ số vào bên trái',
    steps: [
      {
        label: 'Bài 7: Viết thêm chữ số 5 vào bên trái số có 3 chữ số thì số mới hơn số cũ bao nhiêu đơn vị?',
        placeholder: 'Nhập kết quả',
        displayAnswer: '5000',
        acceptedAnswers: iqIntAccepted(5000, 'đơn vị'),
      },
      {
        label: 'Bài 8: Viết thêm chữ số 3 vào bên trái số có 4 chữ số thì số đó tăng thêm bao nhiêu đơn vị?',
        placeholder: 'Nhập kết quả',
        displayAnswer: '30 000',
        acceptedAnswers: iqIntAccepted(30000, 'đơn vị'),
      },
      {
        label: 'Bài 9: Hai số có tổng bằng 454; thêm chữ số 4 vào bên trái số thứ hai được số thứ nhất. Tìm hai số (số bé; số lớn):',
        placeholder: 'VD: 27; 427',
        displayAnswer: '27; 427',
        acceptedAnswers: ['27; 427', '427; 27', '27 và 427', '427 và 27', '27, 427', '427, 27'],
      },
      {
        label: 'Bài 10: Tổng hai số bằng 2870; viết thêm chữ số 1 vào bên trái số bé được số lớn. Tìm hai số (số bé; số lớn):',
        placeholder: 'VD: 935; 1935',
        displayAnswer: '935; 1935',
        acceptedAnswers: ['935; 1935', '1935; 935', '935 và 1935', '1935 và 935', '935, 1935', '935; 1 935'],
      },
      {
        label: 'Bài 11: Tổng hai số bằng 270; viết thêm chữ số 2 vào bên trái số bé được số lớn. Tìm hai số (số bé; số lớn):',
        placeholder: 'VD: 35; 235',
        displayAnswer: '35; 235',
        acceptedAnswers: ['35; 235', '235; 35', '35 và 235', '235 và 35', '35, 235'],
      },
    ],
    hints: {
      step1: 'Bài 7: 5abc − abc = 5000. Bài 8: 3abcd − abcd = 30 000.',
      step2: 'Bài 9: 4ab + ab = 454 ⇒ 2 × ab = 54. Bài 10: 1abc + abc = 2870 ⇒ 2 × abc = 1870. Bài 11: 2ab + ab = 270 ⇒ 2 × ab = 70.',
      step3: 'Bài 7: 5000; Bài 8: 30 000; Bài 9: 27; 427; Bài 10: 935; 1935; Bài 11: 35; 235.',
    },
    rubricGuide:
      '• Bài 7: 5abc − abc = 5000 (đơn vị).\n• Bài 8: 3abcd − abcd = 30 000 (đơn vị). (Lưu ý: bản in PDF trang 32 giải nhầm thành viết thêm chữ số 4 nên ghi 40 000; theo đúng đề viết thêm chữ số 3 thì tăng thêm 30 000 đơn vị).\n• Bài 9: Số bé = (454 − 400) : 2 = 27; số lớn = 427.\n• Bài 10: Số bé = (2870 − 1000) : 2 = 935; số lớn = 1935.\n• Bài 11: Số bé = (270 − 200) : 2 = 35; số lớn = 235.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l3_b12_15',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 3 – Bài tập tự luyện 12 → 15 (trang 8, 33–35)',
    difficulty: 'van_dung',
    prompt: 'Loại 3 – Bài 12 đến Bài 15: Tìm số đã cho / số bé khi biết tổng hoặc trung bình cộng.',
    expression: 'Xác định số chữ số của số bé từ tổng rồi đưa về tìm hiệu',
    steps: [
      {
        label: 'Bài 12: Viết thêm chữ số 5 vào bên trái một số, tổng của số mới và số đã cho là 6472. Tìm số đó:',
        placeholder: 'Nhập số',
        displayAnswer: '736',
        acceptedAnswers: iqIntAccepted(736),
      },
      {
        label: 'Bài 13: Tổng hai số tự nhiên bằng 2426; viết thêm chữ số 1 vào bên trái số bé được số lớn. Tìm số bé:',
        placeholder: 'Nhập số bé',
        displayAnswer: '713',
        acceptedAnswers: iqIntAccepted(713),
      },
      {
        label: 'Bài 14: Trung bình cộng của 2 số bằng 2375; viết thêm chữ số 3 vào bên trái số bé được số lớn. Tìm số bé:',
        placeholder: 'Nhập số bé',
        displayAnswer: '875',
        acceptedAnswers: iqIntAccepted(875),
      },
      {
        label: 'Bài 15: Cho số có 2 chữ số; viết thêm chữ số 6 vào bên trái được số mới, tổng hai số là 746. Tìm số đã cho:',
        placeholder: 'Nhập số',
        displayAnswer: '73',
        acceptedAnswers: iqIntAccepted(73),
      },
    ],
    hints: {
      step1: 'Bài 14: Trước hết tính tổng hai số = 2375 × 2 = 4750.',
      step2: 'Bài 12: (6472 − 5000) : 2. Bài 13: (2426 − 1000) : 2. Bài 14: (4750 − 3000) : 2. Bài 15: (746 − 600) : 2.',
      step3: 'Bài 12: 736; Bài 13: 713; Bài 14: 875; Bài 15: 73.',
    },
    rubricGuide:
      '• Bài 12: Số bé có 3 chữ số, 5abc + abc = 6472 ⇒ abc = (6472 − 5000) : 2 = 736.\n• Bài 13: 1abc + abc = 2426 ⇒ abc = (2426 − 1000) : 2 = 713 (số lớn là 1713).\n• Bài 14: Tổng hai số = 2375 × 2 = 4750; 3abc + abc = 4750 ⇒ abc = (4750 − 3000) : 2 = 875 (số lớn 3875).\n• Bài 15: 6ab + ab = 746 ⇒ ab = (746 − 600) : 2 = 73.',
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 4: VIẾT THÊM CHỮ SỐ VÀO BÊN PHẢI MỘT SỐ TỰ NHIÊN
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l4_vd',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 4 – Ví dụ 1 và Ví dụ 2 (trang 9)',
    difficulty: 'van_dung',
    prompt:
      'Loại 4 – Ví dụ 1 và Ví dụ 2: Quan sát sơ đồ đoạn thẳng minh họa và tìm số khi viết thêm chữ số vào bên phải.',
    expression: 'Viết thêm 1 chữ số d vào bên phải: số mới = 10 × số cũ + d (hiệu = 9 × số cũ + d)',
    image: 'cd4_l4_so_do_doan_thang.svg',
    imageCaption: 'Sơ đồ đoạn thẳng cho Ví dụ 1 (Loại 4): Viết thêm chữ số 5 vào bên phải số có 2 chữ số',
    steps: [
      {
        label: 'Ví dụ 1: Tìm số có 2 chữ số, biết viết thêm chữ số 5 vào bên phải được số mới hơn số cần tìm 689 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '76',
        acceptedAnswers: iqIntAccepted(76),
      },
      {
        label: 'Ví dụ 2a: Cho số có 2 chữ số; viết thêm vào bên phải hai chữ số nữa được số mới lớn hơn số cũ 1986 đơn vị. Số đã cho là:',
        placeholder: 'Nhập số đã cho',
        displayAnswer: '20',
        acceptedAnswers: iqIntAccepted(20),
      },
      {
        label: 'Ví dụ 2b: Hai chữ số viết thêm trong Ví dụ 2 lần lượt là (viết dạng: chữ số 1; chữ số 2):',
        placeholder: 'VD: 0; 6',
        displayAnswer: '0; 6',
        acceptedAnswers: ['0; 6', '0 và 6', '0, 6', '06', '0;6'],
      },
    ],
    hints: {
      step1: 'Ví dụ 1: ab5 = 10 × ab + 5 ⇒ 9 × ab = 689 − 5 = 684.',
      step2: 'Ví dụ 2: abcd − ab = 99 × ab + cd = 1986 nên ab là thương, cd là số dư của phép chia 1986 : 99.',
      step3: 'Ví dụ 1: 684 : 9 = 76. Ví dụ 2: 1986 : 99 = 20 dư 6 ⇒ số đã cho là 20, hai chữ số viết thêm là 0 và 6.',
    },
    rubricGuide:
      '• Ví dụ 1: ab5 = ab + 689 ⇒ 10 × ab + 5 = ab + 689 ⇒ 9 × ab = 684 ⇒ ab = 76.\n• Ví dụ 2: 99 × ab + cd = 1986; chia 1986 cho 99 được thương 20 dư 6 ⇒ ab = 20, cd = 06 (hai chữ số viết thêm là 0 và 6).',
  }),

  iqFill({
    id: 'toan_iq_cd4_l4_b1_6',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 4 – Bài tập tự luyện 1 → 6 (trang 10, 35–37)',
    difficulty: 'van_dung',
    prompt: 'Loại 4 – Bài 1 đến Bài 6: Tìm số tự nhiên khi viết thêm chữ số hoặc số có hai chữ số vào bên phải.',
    expression: 'Thêm 1 chữ số d: hiệu = 9 × số cũ + d  |  Thêm 2 chữ số cd: hiệu = 99 × số cũ + cd',
    steps: [
      {
        label: 'Bài 1: Số có 3 chữ số, viết thêm chữ số 6 vào bên phải được số mới hơn số cần tìm 6063 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '673',
        acceptedAnswers: iqIntAccepted(673),
      },
      {
        label: 'Bài 2: Số có 3 chữ số, viết thêm chữ số 2 vào bên phải thì số đó tăng thêm 4106 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '456',
        acceptedAnswers: iqIntAccepted(456),
      },
      {
        label: 'Bài 3: Số có 2 chữ số, viết thêm chữ số 5 vào bên phải được số mới hơn số cần tìm 230 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25),
      },
      {
        label: 'Bài 4: Số có 3 chữ số, viết thêm số 12 vào bên phải được số mới hơn số cần tìm 53 769 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '543',
        acceptedAnswers: iqIntAccepted(543),
      },
      {
        label: 'Bài 5: Viết thêm số 65 vào bên phải một số tự nhiên thì số đó tăng thêm 97 778 đơn vị. Tìm số đó:',
        placeholder: 'Nhập số',
        displayAnswer: '987',
        acceptedAnswers: iqIntAccepted(987),
      },
      {
        label: 'Bài 6: Viết thêm số 99 vào bên phải một số tự nhiên được số mới lớn hơn số đã cho 4950 đơn vị. Tìm số đó:',
        placeholder: 'Nhập số',
        displayAnswer: '49',
        acceptedAnswers: iqIntAccepted(49),
      },
    ],
    hints: {
      step1: 'Bài 1–3: Trừ đi chữ số viết thêm rồi chia cho 9.',
      step2: 'Bài 4–6: Trừ đi số có hai chữ số viết thêm rồi chia cho 99.',
      step3: 'Bài 1: 673; Bài 2: 456; Bài 3: 25; Bài 4: 543; Bài 5: 987; Bài 6: 49.',
    },
    rubricGuide:
      '• Bài 1: (6063 − 6) : 9 = 6057 : 9 = 673.\n• Bài 2: (4106 − 2) : 9 = 4104 : 9 = 456.\n• Bài 3: (230 − 5) : 9 = 225 : 9 = 25.\n• Bài 4: (53 769 − 12) : 99 = 53 757 : 99 = 543.\n• Bài 5: (97 778 − 65) : 99 = 97 713 : 99 = 987.\n• Bài 6: (4950 − 99) : 99 = 4851 : 99 = 49.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l4_b7_11_13',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 4 – Bài tập tự luyện 7, 8, 9, 10, 11 và 13 (trang 10, 37–39)',
    difficulty: 'nang_cao',
    prompt: 'Loại 4 – Bài 7, 8, 9, 10, 11 và 13: Tìm số tự nhiên và các chữ số viết thêm vào bên phải.',
    expression: 'Kết hợp phép chia có dư cho 9, cho 99 và phương pháp tổng – hiệu',
    steps: [
      {
        label: 'Bài 7: Viết thêm 1 chữ số vào bên phải một số thì số ấy tăng thêm 383 đơn vị. Số đã cho và chữ số viết thêm là (số cũ; chữ số):',
        placeholder: 'VD: 42; 5',
        displayAnswer: '42; 5',
        acceptedAnswers: ['42; 5', '42 và 5', '42, 5', '42;5'],
      },
      {
        label: 'Bài 8: Số có 2 chữ số, viết thêm vào bên phải 2 chữ số nữa thì tăng thêm 1998 đơn vị. Số đã cho và 2 chữ số viết thêm là (số cũ; 2 chữ số):',
        placeholder: 'VD: 20; 18',
        displayAnswer: '20; 18',
        acceptedAnswers: ['20; 18', '20; 1; 8', '20 và 1; 8', '20 và 18', '20, 18', '20, 1, 8'],
      },
      {
        label: 'Bài 9: Viết thêm chữ số 6 vào bên phải một số thì số đó tăng lên 3228 đơn vị. Tìm số đã cho:',
        placeholder: 'Nhập số',
        displayAnswer: '358',
        acceptedAnswers: iqIntAccepted(358),
      },
      {
        label: 'Bài 10: Hai số có tổng bằng 5883; viết số 25 vào bên phải số bé được số lớn. Tìm hai số (số bé; số lớn):',
        placeholder: 'VD: 58; 5825',
        displayAnswer: '58; 5825',
        acceptedAnswers: ['58; 5825', '5825; 58', '58 và 5825', '5825 và 58', '58, 5825'],
      },
      {
        label: 'Bài 11: Tìm 1 số, biết viết chữ số 4 vào bên phải số đó thì số đó tăng thêm 319 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '35',
        acceptedAnswers: iqIntAccepted(35),
      },
      {
        label: 'Bài 13: Mai nghĩ ra một số, nếu thêm chữ số 0 vào bên phải thì được số mới hơn số Mai nghĩ 1269 đơn vị. Tìm số Mai nghĩ:',
        placeholder: 'Nhập số',
        displayAnswer: '141',
        acceptedAnswers: iqIntAccepted(141),
      },
    ],
    hints: {
      step1: 'Bài 7: 383 : 9 = 42 dư 5 ⇒ số cũ là 42, chữ số viết thêm là 5. Bài 8: 1998 : 99 = 20 dư 18.',
      step2: 'Bài 10: ab + (100 × ab + 25) = 5883 ⇒ 101 × ab = 5858 ⇒ ab = 58. Bài 13: 9 × a = 1269.',
      step3: 'Bài 7: 42; 5. Bài 8: 20; 18 (1 và 8). Bài 9: 358. Bài 10: 58; 5825. Bài 11: 35. Bài 13: 141.',
    },
    rubricGuide:
      '• Bài 7: 9 × ab + c = 383 ⇒ 383 : 9 = 42 dư 5 ⇒ số đã cho là 42, chữ số viết thêm là 5.\n• Bài 8: 99 × ab + cd = 1998 ⇒ 1998 : 99 = 20 dư 18 ⇒ số đã cho là 20, hai chữ số viết thêm là 1 và 8.\n• Bài 9: (3228 − 6) : 9 = 3222 : 9 = 358.\n• Bài 10: 101 × ab = 5883 − 25 = 5858 ⇒ ab = 58; số lớn = 5825.\n• Bài 11: (319 − 4) : 9 = 315 : 9 = 35.\n• Bài 13: 9 × a = 1269 ⇒ a = 1269 : 9 = 141.',
  }),

  iqMc({
    id: 'toan_iq_cd4_l4_b12',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 4 – Bài tập tự luyện 12 (trang 10, 39)',
    difficulty: 'co_ban',
    prompt:
      'Loại 4 – Bài 12: Nếu viết thêm 1 chữ số 0 vào tận cùng bên phải một số tự nhiên (khác 0) thì số đó sẽ thay đổi như thế nào?',
    options: [
      'Số đó tăng thêm 10 đơn vị',
      'Số đó gấp lên 10 lần số ban đầu',
      'Số đó giảm đi 10 lần số ban đầu',
      'Số đó không thay đổi',
    ],
    correctIndex: 1,
    explanation:
      'Khi viết thêm một chữ số 0 vào tận cùng bên phải một số tự nhiên A thì mỗi chữ số dịch sang trái một hàng, nên số mới là A0 = A × 10, tức là gấp lên 10 lần số ban đầu. Chọn B.',
    hints: {
      step1: 'Lấy ví dụ số 25, viết thêm chữ số 0 vào bên phải được 250.',
      step2: 'So sánh 250 với 25: 250 : 25 = 10.',
      step3: 'Số đó gấp lên 10 lần số ban đầu (đáp án B).',
    },
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 5: VIẾT THÊM CHỮ SỐ VÀO BÊN PHẢI VÀ BÊN TRÁI MỘT SỐ TỰ NHIÊN
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l5_all',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 5 – Bài 1 → Bài 5 (trang 11, 39–41)',
    difficulty: 'nang_cao',
    prompt: 'Loại 5 – Bài 1 đến Bài 5: Viết thêm chữ số vào hai bên (hoặc xen giữa) một số tự nhiên.',
    expression: 'Phân tích cấu tạo số: 1ab1 = 1001 + 10 × ab; 2ab2 = 2002 + 10 × ab; nabn = 1001 × n + 10 × ab',
    steps: [
      {
        label: 'Bài 1 (mẫu): Số có 2 chữ số, viết thêm chữ số 1 vào bên phải và bên trái được số mới gấp 87 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '13',
        acceptedAnswers: iqIntAccepted(13),
      },
      {
        label: 'Bài 2: Số có 2 chữ số, viết thêm chữ số 2 vào bên phải và bên trái được số mới gấp 36 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '77',
        acceptedAnswers: iqIntAccepted(77),
      },
      {
        label: 'Bài 3: Số có 3 chữ số, viết thêm chữ số 2 xen giữa hàng trăm và hàng chục được số mới gấp 9 lần số cần tìm (viết các số cách nhau dấu chấm phẩy):',
        placeholder: 'VD: 250; 475',
        displayAnswer: '250; 475',
        acceptedAnswers: ['250; 475', '250 và 475', '250, 475', '475; 250', '250;475'],
      },
      {
        label: 'Bài 4: Số có 2 chữ số, cùng viết thêm chữ số n vào bên trái và bên phải thì số đó gấp lên 21 lần (tăng thành 21 lần). Tìm số đó:',
        placeholder: 'Nhập số',
        displayAnswer: '91',
        acceptedAnswers: iqIntAccepted(91),
      },
      {
        label: 'Bài 5: Số có 2 chữ số, viết thêm chữ số 1 vào bên phải và bên trái được số mới gấp 23 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '77',
        acceptedAnswers: iqIntAccepted(77),
      },
    ],
    hints: {
      step1: 'Bài 1: 1001 + 10 × ab = 87 × ab ⇒ 77 × ab = 1001. Bài 2: 2002 + 10 × ab = 36 × ab ⇒ 26 × ab = 2002.',
      step2: 'Bài 3: a2bc = 9 × abc ⇒ 100 × a + 200 = 8 × bc ⇒ bc chia hết cho 25 nên bc ∈ {50; 75}. Bài 4: 1001 × n = 11 × ab ⇒ ab = 91 × n ⇒ n = 1.',
      step3: 'Bài 1: 13; Bài 2: 77; Bài 3: 250; 475; Bài 4: 91; Bài 5: 77.',
    },
    rubricGuide:
      '• Bài 1: 1001 = 77 × ab ⇒ ab = 1001 : 77 = 13.\n• Bài 2: 2002 = 26 × ab ⇒ ab = 2002 : 26 = 77.\n• Bài 3: 100 × a + 200 = 8 × bc (vế trái tròn trăm ⇒ bc ∈ {25; 50; 75}); bc = 25 loại (a = 0), bc = 50 ⇒ a = 2 (250), bc = 75 ⇒ a = 4 (475).\n• Bài 4: 1001 × n + 10 × ab = 21 × ab ⇒ 11 × ab = 11 × 91 × n ⇒ ab = 91 × n; vì ab có 2 chữ số nên n = 1, ab = 91.\n• Bài 5: 1001 = 13 × ab ⇒ ab = 1001 : 13 = 77.',
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 6: VIẾT THÊM CHỮ SỐ XEN GIỮA CÁC CHỮ SỐ CỦA MỘT SỐ TỰ NHIÊN
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l6_all',
    lessonId: L3_6,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 6 – Bài 1 → Bài 6 (trang 11–12, 41–43)',
    difficulty: 'nang_cao',
    prompt: 'Loại 6 – Bài 1 đến Bài 6: Viết thêm chữ số xen giữa các chữ số của một số tự nhiên.',
    expression: 'Phân tích cấu tạo số và rút gọn về hệ thức đơn giản giữa các chữ số',
    steps: [
      {
        label: 'Bài 1 (mẫu): Số có 2 chữ số, viết thêm chữ số 0 xen giữa 2 chữ số được số mới gấp 6 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '18',
        acceptedAnswers: iqIntAccepted(18),
      },
      {
        label: 'Bài 2: Số có 2 chữ số, viết thêm chữ số 0 xen giữa 2 chữ số được số mới gấp 9 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: iqIntAccepted(45),
      },
      {
        label: 'Bài 3: Số có 2 chữ số, viết thêm hai chữ số 0 xen giữa 2 chữ số được số mới gấp 89 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: iqIntAccepted(45),
      },
      {
        label: 'Bài 4: Số có 2 chữ số, viết thêm số 12 xen giữa 2 chữ số được số mới gấp 85 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25),
      },
      {
        label: 'Bài 5: Số có 3 chữ số, viết thêm chữ số 1 xen giữa hàng trăm và hàng chục được số mới gấp 9 lần số cần tìm (viết đủ các số tìm được):',
        placeholder: 'VD: 125; 350; 575',
        displayAnswer: '125; 350; 575',
        acceptedAnswers: [
          '125; 350; 575',
          '125, 350, 575',
          '125; 350 và 575',
          '125; 350',
          '125 và 350',
        ],
      },
      {
        label: 'Bài 6: Số có 2 chữ số, viết thêm chữ số 0 xen giữa hàng chục và hàng đơn vị được số mới gấp 7 lần số ban đầu:',
        placeholder: 'Nhập số',
        displayAnswer: '15',
        acceptedAnswers: iqIntAccepted(15),
      },
    ],
    hints: {
      step1: 'Bài 1: 100a + b = 6(10a + b) ⇒ 8a = b ⇒ 18. Bài 2: 5a = 4b ⇒ 45. Bài 3: 110a = 88b ⇒ 5a = 4b ⇒ 45.',
      step2: 'Bài 4: 150a + 120 = 84b ⇒ b = 5, a = 2. Bài 5: 100a + 100 = 8 × bc ⇒ bc ∈ {25; 50; 75} ⇒ 125; 350; 575. Bài 6: 5a = b ⇒ 15.',
      step3: 'Bài 1: 18; Bài 2: 45; Bài 3: 45; Bài 4: 25; Bài 5: 125; 350; 575; Bài 6: 15.',
    },
    rubricGuide:
      '• Bài 1: 40 × a = 5 × b ⇒ 8 × a = b ⇒ a = 1, b = 8 ⇒ 18.\n• Bài 2: 10 × a = 8 × b ⇒ 5 × a = 4 × b ⇒ a = 4, b = 5 ⇒ 45.\n• Bài 3: 110 × a = 88 × b ⇒ 5 × a = 4 × b ⇒ a = 4, b = 5 ⇒ 45.\n• Bài 4: 150 × a + 120 = 84 × b; vế trái tròn chục nên b = 5 ⇒ 150 × a = 300 ⇒ a = 2 ⇒ 25.\n• Bài 5: 100 × a + 100 = 8 × bc; vế trái tròn trăm nên bc ∈ {25; 50; 75} ⇒ a ∈ {1; 3; 5} ⇒ 125; 350; 575. (Lưu ý: bản in PDF trang 43 chỉ xét bc = 25 và bc = 50 nên ghi thiếu nghiệm 575; kiểm tra 5175 = 9 × 575 hoàn toàn thỏa mãn).\n• Bài 6: 30 × a = 6 × b ⇒ 5 × a = b ⇒ a = 1, b = 5 ⇒ 15.',
  }),
];
