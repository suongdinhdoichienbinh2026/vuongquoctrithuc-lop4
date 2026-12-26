import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqWordProblem } from './toanIqHelpers';

const P1 = 'toan_iq_cd5_p1';

export const TOAN_IQ_CD5_PART1_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd5_mh1_3',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5: Kỹ thuật tính và quan hệ giữa các thành phần phép tính – Bài tập minh họa 1, 2, 3 (trang 1–2)',
    difficulty: 'co_ban',
    prompt: 'Bài tập minh họa 1, 2, 3: Vận dụng quy tắc cộng, trừ, nhân để giải các bài toán thực tế.',
    expression: 'Tóm tắt rõ dữ kiện đã biết và câu hỏi của từng bài',
    steps: [
      {
        label: 'Bài minh họa 1: Buổi sáng bán 120 kg táo, buổi chiều bán 150 kg táo. Cả ngày cửa hàng bán được bao nhiêu kg táo?',
        placeholder: 'Nhập số kg',
        displayAnswer: '270',
        acceptedAnswers: iqIntAccepted(270, 'kg'),
      },
      {
        label: 'Bài minh họa 2: Ba hộp có 56 viên bi; hộp 1 + hộp 2 = 35 viên; hộp 2 + hộp 3 = 41 viên. Số bi mỗi hộp lần lượt là (Hộp 1; Hộp 2; Hộp 3):',
        placeholder: 'VD: 15; 20; 21',
        displayAnswer: '15; 20; 21',
        acceptedAnswers: ['15; 20; 21', '15, 20, 21', '15;20;21'],
      },
      {
        label: 'Bài minh họa 3: Hoa có 20 gói kẹo, mỗi gói 6 cái; Hoa cho Lan 38 cái. Hỏi Hoa còn lại bao nhiêu cái kẹo?',
        placeholder: 'Nhập số cái',
        displayAnswer: '82',
        acceptedAnswers: iqIntAccepted(82, 'cái'),
      },
    ],
    hints: {
      step1: 'Bài 1: 120 + 150. Bài 2: Tìm hộp 3 = 56 − 35 = 21, suy ra hộp 2 = 41 − 21 = 20, hộp 1 = 35 − 20 = 15.',
      step2: 'Bài 3: Tổng kẹo ban đầu = 20 × 6 = 120 (cái), sau đó trừ 38 cái đã cho.',
      step3: 'Bài 1: 270 kg; Bài 2: Hộp 1 là 15 viên, Hộp 2 là 20 viên, Hộp 3 là 21 viên; Bài 3: 82 cái kẹo.',
    },
    rubricGuide:
      '• Bài minh họa 1: 120 + 150 = 270 (kg).\n• Bài minh họa 2: Hộp 3 = 56 − 35 = 21 (viên); Hộp 2 = 41 − 21 = 20 (viên); Hộp 1 = 35 − 20 = 15 (viên).\n• Bài minh họa 3: 20 × 6 − 38 = 120 − 38 = 82 (cái kẹo).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b1_2_4_6',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài tập 1, 2, 4, 5, 6 (trang 2, 10–11)',
    difficulty: 'co_ban',
    prompt: 'Bài 1, 2, 4, 5, 6: Thực hiện phép cộng, trừ, nhân, chia trong các bài toán có lời văn.',
    expression: 'Đọc kỹ quan hệ nhiều hơn, ít hơn và gấp k lần trước khi đặt phép tính',
    steps: [
      {
        label: 'Bài 1: Một nông trường trồng 498 217 cây lấy gỗ và 75 306 cây ăn quả. Nông trường trồng tất cả bao nhiêu cây?',
        placeholder: 'Nhập số cây',
        displayAnswer: '573 523',
        acceptedAnswers: iqIntAccepted(573523, 'cây'),
      },
      {
        label: 'Bài 2: Mẹ Huy mua hàng hai lần hết tất cả 925 176 đồng; lần thứ nhất hết 492 595 đồng. Lần thứ hai mẹ mua hết bao nhiêu đồng?',
        placeholder: 'Nhập số đồng',
        displayAnswer: '432 581',
        acceptedAnswers: iqIntAccepted(432581, 'đồng'),
      },
      {
        label: 'Bài 4: Cửa hàng nhập 3456 kg gạo tẻ, số gạo tẻ nhập về gấp 4 lần số gạo nếp. Tổng số gạo tẻ và gạo nếp nhập về là bao nhiêu kg?',
        placeholder: 'Nhập số kg',
        displayAnswer: '4320',
        acceptedAnswers: iqIntAccepted(4320, 'kg'),
      },
      {
        label: 'Bài 5: Đội xe thứ nhất chở 35 560 kg mía, đội xe thứ hai chở ít hơn đội thứ nhất 250 kg mía. Cả hai đội chở bao nhiêu kg mía?',
        placeholder: 'Nhập số kg',
        displayAnswer: '70 870',
        acceptedAnswers: iqIntAccepted(70870, 'kg'),
      },
      {
        label: 'Bài 6: Một bao gạo đựng 65 kg. Hỏi 22 bao như thế nặng bao nhiêu ki-lô-gam?',
        placeholder: 'Nhập số kg',
        displayAnswer: '1430',
        acceptedAnswers: iqIntAccepted(1430, 'kg'),
      },
    ],
    hints: {
      step1: 'Bài 4: Đọc thật kỹ — gạo tẻ (3456 kg) gấp 4 lần gạo nếp nên số gạo nếp là 3456 : 4 = 864 (kg).',
      step2: 'Bài 5: Đội hai = 35 560 − 250 = 35 310 (kg), rồi cộng với đội một. Bài 6: 65 × 22.',
      step3: 'Bài 1: 573 523 cây; Bài 2: 432 581 đồng; Bài 4: 4320 kg; Bài 5: 70 870 kg; Bài 6: 1430 kg.',
    },
    rubricGuide:
      '• Bài 1: 498 217 + 75 306 = 573 523 (cây).\n• Bài 2: 925 176 − 492 595 = 432 581 (đồng).\n• Bài 4: Số gạo nếp = 3456 : 4 = 864 (kg) ⇒ tổng = 3456 + 864 = 4320 (kg). (Lưu ý: bản in PDF trang 10 nhân ngược 3456 × 4 nên ra 17 280 kg; theo đúng đề "gạo tẻ nhập về gấp 4 lần gạo nếp" thì tổng đúng là 4320 kg).\n• Bài 5: 35 560 + (35 560 − 250) = 70 870 (kg).\n• Bài 6: 65 × 22 = 1430 (kg).',
  }),

  iqWordProblem({
    id: 'toan_iq_cd5_b3',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài 3 (trang 2, 10)',
    difficulty: 'co_ban',
    prompt: 'Bài 3: Quan sát sơ đồ đoạn thẳng và tìm số bi Tuấn phải cho Tú để hai bạn có số bi bằng nhau.',
    problemText:
      'Tuấn có nhiều hơn Tú 12 hòn bi. Hỏi Tuấn phải cho Tú bao nhiêu hòn bi để số bi của hai bạn bằng nhau?',
    image: 'cd5_b3_tuantu.svg',
    imageCaption: 'Sơ đồ đoạn thẳng minh họa Tuấn có nhiều hơn Tú 12 hòn bi',
    steps: [
      {
        stepTitle: 'Tìm số bi Tuấn cần chuyển sang cho Tú',
        statementOptions: [
          'Để số bi của hai bạn bằng nhau thì Tuấn phải cho Tú số hòn bi là:',
          'Tổng số bi của hai bạn là:',
          'Hiệu số bi của hai bạn sau khi cho là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '12 : 2',
        acceptedExpressions: ['12 : 2', '12 / 2'],
        displayResult: '6',
        acceptedResults: iqIntAccepted(6, 'viên bi'),
        unit: 'hòn bi',
      },
    ],
    displayFinalAnswer: '6',
    acceptedFinalAnswers: iqIntAccepted(6, 'hòn bi'),
    finalAnswerUnit: 'hòn bi',
    hints: {
      step1: 'Nhìn trên sơ đồ: phần hơn 12 hòn bi phải chia đều làm 2 phần bằng nhau.',
      step2: 'Tuấn giữ lại một nửa phần hơn và cho Tú một nửa phần hơn: 12 : 2.',
      step3: 'Tuấn phải cho Tú 6 hòn bi.',
    },
    rubricGuide: 'Để số bi hai bạn bằng nhau, Tuấn phải cho Tú nửa phần chênh lệch: 12 : 2 = 6 (hòn bi).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b7_12',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài tập 7 → 12 (trang 2–3, 11–12)',
    difficulty: 'van_dung',
    prompt: 'Bài 7 đến Bài 12: Giải các bài toán nhiều bước về khối lượng, thời gian và số lượng.',
    expression: 'Đổi đơn vị thời gian (1 giờ = 60 phút) và tính từng phần trước khi cộng',
    steps: [
      {
        label: 'Bài 7: Lần đầu đoàn chuyển 3455 kg muối, lần sau chuyển gấp đôi lần đầu. Cả hai lần chuyển bao nhiêu kg muối?',
        placeholder: 'Nhập số kg',
        displayAnswer: '10 365',
        acceptedAnswers: iqIntAccepted(10365, 'kg'),
      },
      {
        label: 'Bài 8: Lần 1 nhập 645 kg gạo, lần 2 nhập 2455 kg gạo, lần 3 nhập gấp đôi lần 1. Cả ba lần nhập bao nhiêu kg gạo?',
        placeholder: 'Nhập số kg',
        displayAnswer: '4390',
        acceptedAnswers: iqIntAccepted(4390, 'kg'),
      },
      {
        label: 'Bài 9: Đợt 1 trồng 4564 cây bạch đàn và gấp 4 lần đợt 2. Cả hai đợt trồng được bao nhiêu cây?',
        placeholder: 'Nhập số cây',
        displayAnswer: '5705',
        acceptedAnswers: iqIntAccepted(5705, 'cây'),
      },
      {
        label: 'Bài 10: Vòi 1 chảy 25 l/phút, vòi 2 chảy 34 l/phút. Sau 2 giờ 15 phút cả hai vòi chảy được bao nhiêu lít nước?',
        placeholder: 'Nhập số lít',
        displayAnswer: '7965',
        acceptedAnswers: iqIntAccepted(7965, 'lít'),
      },
      {
        label: 'Bài 11: Khán đài A có 24 hàng, mỗi hàng 11 chỗ; khán đài B có 28 hàng, mỗi hàng 12 chỗ. Tổng số chỗ ngồi cả hai khán đài là:',
        placeholder: 'Nhập số chỗ',
        displayAnswer: '600',
        acceptedAnswers: iqIntAccepted(600, 'chỗ'),
      },
      {
        label: 'Bài 12: Đoàn 1 có 8 xe, mỗi xe chở 25 tạ gạo; đoàn 2 có 12 xe, mỗi xe chở 35 tạ gạo. Cả hai đoàn chở tất cả bao nhiêu tạ gạo?',
        placeholder: 'Nhập số tạ',
        displayAnswer: '620',
        acceptedAnswers: iqIntAccepted(620, 'tạ'),
      },
    ],
    hints: {
      step1: 'Bài 8: Lần 3 = 645 × 2 = 1290 (kg); tổng = 645 + 2455 + 1290 = 3100 + 1290 = 4390 (kg).',
      step2: 'Bài 10: Đổi 2 giờ 15 phút = 135 phút; mỗi phút hai vòi chảy 25 + 34 = 59 (lít).',
      step3: 'Bài 7: 10 365 kg; Bài 8: 4390 kg; Bài 9: 5705 cây; Bài 10: 7965 lít; Bài 11: 600 chỗ; Bài 12: 620 tạ.',
    },
    rubricGuide:
      '• Bài 7: 3455 + 3455 × 2 = 10 365 (kg).\n• Bài 8: Lần 3 = 645 × 2 = 1290 (kg); tổng = 645 + 2455 + 1290 = 4390 (kg). (Lưu ý: bản in PDF trang 11 cộng nhầm 645 + 2455 + 1290 = 5390; tổng đúng là 4390 kg).\n• Bài 9: 4564 + 4564 : 4 = 4564 + 1141 = 5705 (cây).\n• Bài 10: 2 giờ 15 phút = 135 phút ⇒ (25 + 34) × 135 = 59 × 135 = 7965 (lít).\n• Bài 11: 24 × 11 + 28 × 12 = 264 + 336 = 600 (chỗ).\n• Bài 12: 8 × 25 + 12 × 35 = 200 + 420 = 620 (tạ).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b13_18',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài tập 13 → 18 (trang 3, 12–13)',
    difficulty: 'van_dung',
    prompt: 'Bài 13 đến Bài 18: Giải toán về năng suất, tiền mua hàng, tuổi và xếp hàng.',
    expression: '1 năm có 12 tháng; tính đúng giá trị mỗi phần trước khi cộng hoặc chia',
    steps: [
      {
        label: 'Bài 13: Đội sản xuất mỗi ngày làm 120 sản phẩm, mỗi tháng làm 22 ngày. Trong 1 năm (12 tháng) đội làm được bao nhiêu sản phẩm?',
        placeholder: 'Nhập số sản phẩm',
        displayAnswer: '31 680',
        acceptedAnswers: iqIntAccepted(31680, 'sản phẩm'),
      },
      {
        label: 'Bài 14: Bác Loan mua 11 bao gạo, mỗi bao nặng 25 kg. Số gạo bác Loan mua tất cả là bao nhiêu kg?',
        placeholder: 'Nhập số kg',
        displayAnswer: '275',
        acceptedAnswers: iqIntAccepted(275, 'kg'),
      },
      {
        label: 'Bài 15: Năm nay mẹ 44 tuổi, tuổi mẹ gấp 4 lần tuổi con. Hỏi mẹ hơn con bao nhiêu tuổi?',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '33',
        acceptedAnswers: iqIntAccepted(33, 'tuổi'),
      },
      {
        label: 'Bài 16: Ba bạn cùng mua bút, mỗi bạn mua 2 cái bút và tất cả trả 9000 đồng. Tính giá tiền mỗi cái bút (đồng):',
        placeholder: 'Nhập số đồng',
        displayAnswer: '1500',
        acceptedAnswers: iqIntAccepted(1500, 'đồng'),
      },
      {
        label: 'Bài 17: 275 học sinh khối 4 xếp mỗi hàng 11 em; 372 học sinh khối 5 xếp mỗi hàng 12 em. Cả hai khối xếp tất cả bao nhiêu hàng?',
        placeholder: 'Nhập số hàng',
        displayAnswer: '56',
        acceptedAnswers: iqIntAccepted(56, 'hàng'),
      },
      {
        label: 'Bài 18: Cửa hàng bán 16 kg gạo tẻ giá 3800 đồng/kg và 14 kg gạo nếp giá 6200 đồng/kg. Tổng số tiền thu được là (đồng):',
        placeholder: 'Nhập số đồng',
        displayAnswer: '147 600',
        acceptedAnswers: iqIntAccepted(147600, 'đồng'),
      },
    ],
    hints: {
      step1: 'Bài 13: 22 × 12 = 264 (ngày) ⇒ 264 × 120. Bài 15: Tuổi con = 44 : 4 = 11 ⇒ hiệu = 44 − 11.',
      step2: 'Bài 16: Tổng số bút = 3 × 2 = 6 (cái). Bài 17: 275 : 11 + 372 : 12. Bài 18: 16 × 3800 + 14 × 6200.',
      step3: 'Bài 13: 31 680; Bài 14: 275 kg; Bài 15: 33 tuổi; Bài 16: 1500 đồng; Bài 17: 56 hàng; Bài 18: 147 600 đồng.',
    },
    rubricGuide:
      '• Bài 13: 22 × 12 × 120 = 31 680 (sản phẩm).\n• Bài 14: 11 × 25 = 275 (kg).\n• Bài 15: 44 − 44 : 4 = 33 (tuổi).\n• Bài 16: 9000 : (3 × 2) = 1500 (đồng).\n• Bài 17: 275 : 11 + 372 : 12 = 25 + 31 = 56 (hàng).\n• Bài 18: 16 × 3800 + 14 × 6200 = 60 800 + 86 800 = 147 600 (đồng).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b19_24',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài tập 19 → 24 (trang 3, 13–14)',
    difficulty: 'van_dung',
    prompt: 'Bài 19 đến Bài 24: Đổi đơn vị đo độ dài, khối lượng và tính toán tiền hàng.',
    expression: '1 km = 1000 m; 1 yến = 10 kg; 1 kg = 1000 g',
    steps: [
      {
        label: 'Bài 19: Giờ thứ nhất ô tô chạy 42 640 m, giờ thứ hai chạy ít hơn giờ thứ nhất 6280 m. Trong hai giờ ô tô chạy được bao nhiêu ki-lô-mét?',
        placeholder: 'Nhập số km',
        displayAnswer: '79',
        acceptedAnswers: iqIntAccepted(79, 'km'),
      },
      {
        label: 'Bài 20: Đổ đều 193 400 lít xăng vào 8 bể. Hỏi mỗi bể có bao nhiêu lít xăng?',
        placeholder: 'Nhập số lít',
        displayAnswer: '24 175',
        acceptedAnswers: iqIntAccepted(24175, 'lít'),
      },
      {
        label: 'Bài 21: Có 3 học sinh, mỗi bạn mua 5 quyển vở cùng loại và tất cả trả 187 500 đồng. Giá tiền mỗi quyển vở là (đồng):',
        placeholder: 'Nhập số đồng',
        displayAnswer: '12 500',
        acceptedAnswers: iqIntAccepted(12500, 'đồng'),
      },
      {
        label: 'Bài 22: Cửa hàng có 24 yến gạo tẻ và 160 kg gạo nếp, chia đều vào các túi nhỏ 5 kg. Có tất cả bao nhiêu túi gạo 5 kg?',
        placeholder: 'Nhập số túi',
        displayAnswer: '80',
        acceptedAnswers: iqIntAccepted(80, 'túi'),
      },
      {
        label: 'Bài 23: Có 6 gói bánh mỗi gói 125 g và 5 gói kẹo mỗi gói 250 g. Cả bánh và kẹo nặng bao nhiêu ki-lô-gam?',
        placeholder: 'Nhập số kg',
        displayAnswer: '2',
        acceptedAnswers: iqIntAccepted(2, 'kg'),
      },
      {
        label: 'Bài 24: Bác Lan bán 5 thùng bánh (210 000 đ/thùng), 6 két bia (175 000 đ/két) và 4 thùng sữa (350 000 đ/thùng). Tổng số tiền thu được (đồng):',
        placeholder: 'Nhập số đồng',
        displayAnswer: '3 500 000',
        acceptedAnswers: iqIntAccepted(3500000, 'đồng'),
      },
    ],
    hints: {
      step1: 'Bài 19: 42 640 + 36 360 = 79 000 m = 79 km. Bài 22: Đổi 24 yến = 240 kg ⇒ tổng 400 kg.',
      step2: 'Bài 23: 6 × 125 + 5 × 250 = 750 + 1250 = 2000 g = 2 kg. Bài 24: 1 050 000 + 1 050 000 + 1 400 000.',
      step3: 'Bài 19: 79 km; Bài 20: 24 175 lít; Bài 21: 12 500 đồng; Bài 22: 80 túi; Bài 23: 2 kg; Bài 24: 3 500 000 đồng.',
    },
    rubricGuide:
      '• Bài 19: 42 640 + (42 640 − 6280) = 79 000 (m) = 79 km.\n• Bài 20: 193 400 : 8 = 24 175 (lít).\n• Bài 21: 187 500 : (3 × 5) = 12 500 (đồng).\n• Bài 22: (240 + 160) : 5 = 80 (túi).\n• Bài 23: 6 × 125 + 5 × 250 = 2000 (g) = 2 kg.\n• Bài 24: 5 × 210 000 + 6 × 175 000 + 4 × 350 000 = 3 500 000 (đồng).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b25_30',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài tập 25 → 30 (trang 4, 15–16)',
    difficulty: 'van_dung',
    prompt: 'Bài 25 đến Bài 30: Toán tiền hàng, phân số, tuổi và bài toán hai bể nước cùng tháo.',
    expression: 'Với bài toán hai bể tháo nước: Thời gian gặp nhau = Hiệu lượng nước ban đầu : Hiệu tốc độ tháo mỗi phút',
    steps: [
      {
        label: 'Bài 25: Lan mua 15 quyển vở (8400 đ/quyển) và 5 bút bi hết tất cả 150 000 đồng. Giá tiền một chiếc bút bi là (đồng):',
        placeholder: 'Nhập số đồng',
        displayAnswer: '4800',
        acceptedAnswers: iqIntAccepted(4800, 'đồng'),
      },
      {
        label: 'Bài 26: Lớp 3A có 36 học sinh, lớp 3B có 30 học sinh, mỗi lớp chia thành các nhóm 6 học sinh. Cả hai lớp có bao nhiêu nhóm?',
        placeholder: 'Nhập số nhóm',
        displayAnswer: '11',
        acceptedAnswers: iqIntAccepted(11, 'nhóm'),
      },
      {
        label: 'Bài 27: Tổ 1 sửa 234 m đê; tổ 2 sửa bằng 1/3 của tổ 1 và kém tổ 3 là 35 m. Cả ba tổ sửa được bao nhiêu mét đê?',
        placeholder: 'Nhập số mét',
        displayAnswer: '425',
        acceptedAnswers: iqIntAccepted(425, 'm'),
      },
      {
        label: 'Bài 28: Hiện nay con 9 tuổi, tuổi con kém mẹ 4 lần. Hỏi 3 năm nữa mẹ bao nhiêu tuổi?',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '39',
        acceptedAnswers: iqIntAccepted(39, 'tuổi'),
      },
      {
        label: 'Bài 29: Bể 1 chứa 1600 lít, bể 2 chứa 1300 lít; tháo cùng lúc bể 1 mỗi phút 30 lít, bể 2 mỗi phút 10 lít. Sau bao nhiêu phút hai bể còn lại bằng nhau?',
        placeholder: 'Nhập số phút',
        displayAnswer: '15',
        acceptedAnswers: iqIntAccepted(15, 'phút'),
      },
      {
        label: 'Bài 30: Mẹ bán lần đầu 24 quả cam, lần thứ hai bán gấp đôi lần đầu. Cả hai lần mẹ bán bao nhiêu quả cam?',
        placeholder: 'Nhập số quả',
        displayAnswer: '72',
        acceptedAnswers: iqIntAccepted(72, 'quả'),
      },
    ],
    hints: {
      step1: 'Bài 27: Tổ 2 = 234 : 3 = 78 (m); tổ 3 = 78 + 35 = 113 (m).',
      step2: 'Bài 29: Mỗi phút bể 1 tháo nhiều hơn bể 2 là 30 − 10 = 20 (lít); hiệu ban đầu = 1600 − 1300 = 300 (lít) ⇒ 300 : 20.',
      step3: 'Bài 25: 4800 đồng; Bài 26: 11 nhóm; Bài 27: 425 m; Bài 28: 39 tuổi; Bài 29: 15 phút; Bài 30: 72 quả.',
    },
    rubricGuide:
      '• Bài 25: (150 000 − 15 × 8400) : 5 = 24 000 : 5 = 4800 (đồng).\n• Bài 26: 36 : 6 + 30 : 6 = 6 + 5 = 11 (nhóm).\n• Bài 27: Tổ 2 = 78 m, Tổ 3 = 113 m ⇒ 234 + 78 + 113 = 425 (m).\n• Bài 28: 9 × 4 + 3 = 39 (tuổi).\n• Bài 29: (1600 − 1300) : (30 − 10) = 300 : 20 = 15 (phút).\n• Bài 30: 24 + 24 × 2 = 72 (quả).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b31_36',
    lessonId: P1,
    sourceRef: 'Chuyên đề 5 – Bài tập 31 → 36 (trang 4, 16–17)',
    difficulty: 'co_ban',
    prompt: 'Bài 31 đến Bài 36: Bài toán mua bán, đóng gói và chia đều.',
    expression: 'Chú ý đơn vị nghìn đồng và chục (1 chục = 10)',
    steps: [
      {
        label: 'Bài 31: Lần đầu mẹ bán 6 chục trứng, lần sau bán 9 chục trứng gà. Cả hai lần mẹ bán bao nhiêu quả trứng gà?',
        placeholder: 'Nhập số quả',
        displayAnswer: '150',
        acceptedAnswers: iqIntAccepted(150, 'quả'),
      },
      {
        label: 'Bài 32: Xếp đều 360 bộ bàn ghế vào 24 phòng học. Mỗi phòng xếp được bao nhiêu bộ bàn ghế?',
        placeholder: 'Nhập số bộ',
        displayAnswer: '15',
        acceptedAnswers: iqIntAccepted(15, 'bộ'),
      },
      {
        label: 'Bài 33: Bác Lan nhập 17 bao gạo mỗi bao 245 kg, sau đó nhập bổ sung thêm 268 kg. Tổng số gạo bác đã nhập là (kg):',
        placeholder: 'Nhập số kg',
        displayAnswer: '4433',
        acceptedAnswers: iqIntAccepted(4433, 'kg'),
      },
      {
        label: 'Bài 34: Một thùng sữa có 10 vỉ, mỗi vỉ 4 hộp, mỗi hộp giá 3000 đồng. Mua 3 thùng sữa hết bao nhiêu đồng?',
        placeholder: 'Nhập số đồng',
        displayAnswer: '360 000',
        acceptedAnswers: iqIntAccepted(360000, 'đồng'),
      },
      {
        label: 'Bài 35: Cửa hàng bán 5 thùng bánh (455 nghìn đồng/thùng) và 6 thùng kẹo (345 nghìn đồng/thùng). Tổng tiền thu được là (nghìn đồng):',
        placeholder: 'Nhập số nghìn đồng',
        displayAnswer: '4345',
        acceptedAnswers: [...iqIntAccepted(4345, 'nghìn đồng'), ...iqIntAccepted(4345000, 'đồng')],
      },
      {
        label: 'Bài 36: Bút chì 1500 đồng/cái, bút bi 2500 đồng/cái. Mẹ mua 3 bút chì và 2 bút bi phải trả tất cả bao nhiêu đồng?',
        placeholder: 'Nhập số đồng',
        displayAnswer: '9500',
        acceptedAnswers: iqIntAccepted(9500, 'đồng'),
      },
    ],
    hints: {
      step1: 'Bài 31: 60 + 90. Bài 32: 360 : 24. Bài 33: 17 × 245 + 268.',
      step2: 'Bài 34: 3 × 10 × 4 × 3000. Bài 35: 5 × 455 + 6 × 345 (nghìn đồng). Bài 36: 3 × 1500 + 2 × 2500.',
      step3: 'Bài 31: 150 quả; Bài 32: 15 bộ; Bài 33: 4433 kg; Bài 34: 360 000 đồng; Bài 35: 4345 nghìn đồng; Bài 36: 9500 đồng.',
    },
    rubricGuide:
      '• Bài 31: 60 + 90 = 150 (quả).\n• Bài 32: 360 : 24 = 15 (bộ).\n• Bài 33: 17 × 245 + 268 = 4165 + 268 = 4433 (kg).\n• Bài 34: 3 × 10 × 4 × 3000 = 360 000 (đồng).\n• Bài 35: 5 × 455 + 6 × 345 = 2275 + 2070 = 4345 (nghìn đồng).\n• Bài 36: 3 × 1500 + 2 × 2500 = 9500 (đồng).',
  }),
];
