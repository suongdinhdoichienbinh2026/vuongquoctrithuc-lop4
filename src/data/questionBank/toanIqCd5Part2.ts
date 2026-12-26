import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc, iqWordProblem } from './toanIqHelpers';

const P2 = 'toan_iq_cd5_p2';

export const TOAN_IQ_CD5_PART2_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd5_b37_42',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài tập 37 → 42 (trang 4–5, 17–18)',
    difficulty: 'van_dung',
    prompt: 'Bài 37 đến Bài 42: Toán tiền mua vải, tuổi mẹ – con, xếp hàng và hai vòi nước chảy.',
    expression: 'Hiệu số tuổi không đổi theo thời gian; đổi đúng giờ – phút trước khi nhân',
    steps: [
      {
        label: 'Bài 37: Vải xanh 24 000 đ/m, vải trắng 28 000 đ/m. Mẹ mua 2 m vải xanh và 4 m vải trắng hết bao nhiêu đồng?',
        placeholder: 'Nhập số đồng',
        displayAnswer: '160 000',
        acceptedAnswers: iqIntAccepted(160000, 'đồng'),
      },
      {
        label: 'Bài 38: Hải có 245 viên bi và gấp 5 lần số bi của Hùng. Cả hai bạn có bao nhiêu viên bi?',
        placeholder: 'Nhập số viên',
        displayAnswer: '294',
        acceptedAnswers: iqIntAccepted(294, 'viên bi'),
      },
      {
        label: 'Bài 39: Hiện nay mẹ 36 tuổi. Ba năm nữa tuổi mẹ gấp 3 lần tuổi con. Tính tuổi con hiện nay:',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '10',
        acceptedAnswers: iqIntAccepted(10, 'tuổi'),
      },
      {
        label: 'Bài 40: Bố hơn con 35 tuổi, năm nay con 11 tuổi. Hỏi 5 năm nữa tuổi bố là bao nhiêu?',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '51',
        acceptedAnswers: iqIntAccepted(51, 'tuổi'),
      },
      {
        label: 'Bài 41: Khối 3 xếp thành 15 hàng, mỗi hàng 24 bạn. Khối 3 có tất cả bao nhiêu bạn?',
        placeholder: 'Nhập số bạn',
        displayAnswer: '360',
        acceptedAnswers: iqIntAccepted(360, 'bạn'),
      },
      {
        label: 'Bài 42: Vòi 1 chảy 26 l/phút, vòi 2 chảy 32 l/phút. Sau 1 giờ 25 phút cả hai vòi chảy được bao nhiêu lít nước?',
        placeholder: 'Nhập số lít',
        displayAnswer: '4930',
        acceptedAnswers: iqIntAccepted(4930, 'lít'),
      },
    ],
    hints: {
      step1: 'Bài 39: 3 năm nữa mẹ 36 + 3 = 39 tuổi ⇒ 3 năm nữa con 39 : 3 = 13 tuổi ⇒ hiện nay con 13 − 3 = 10 tuổi.',
      step2: 'Bài 42: 1 giờ 25 phút = 85 phút ⇒ (26 + 32) × 85 = 58 × 85.',
      step3: 'Bài 37: 160 000 đồng; Bài 38: 294 viên; Bài 39: 10 tuổi; Bài 40: 51 tuổi; Bài 41: 360 bạn; Bài 42: 4930 lít.',
    },
    rubricGuide:
      '• Bài 37: 2 × 24 000 + 4 × 28 000 = 48 000 + 112 000 = 160 000 (đồng).\n• Bài 38: 245 + 245 : 5 = 245 + 49 = 294 (viên bi).\n• Bài 39: (36 + 3) : 3 − 3 = 13 − 3 = 10 (tuổi).\n• Bài 40: 11 + 35 + 5 = 51 (tuổi).\n• Bài 41: 15 × 24 = 360 (bạn).\n• Bài 42: 85 × (26 + 32) = 4930 (lít).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b43_45',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài tập 43, 44, 45 (trang 5, 18–19)',
    difficulty: 'van_dung',
    prompt: 'Bài 43, 44, 45: Toán chở dầu, chuyển động ngược chiều gặp nhau và chuyển gạo giữa hai túi.',
    expression: 'Chuyển động ngược chiều: Quãng đường = (v₁ + v₂) × thời gian gặp nhau',
    steps: [
      {
        label: 'Bài 43: Xe 1 chở 27 can dầu (20 l/can); xe 2 chở các thùng 45 l và chở nhiều hơn xe 1 là 90 l. Số thùng dầu xe 2 chở là:',
        placeholder: 'Nhập số thùng',
        displayAnswer: '14',
        acceptedAnswers: iqIntAccepted(14, 'thùng'),
      },
      {
        label: 'Bài 44: Hai ô tô chạy ngược chiều gặp nhau; ô tô 1 đi 800 m/phút, ô tô 2 đi 700 m/phút. Sau 1 giờ 22 phút gặp nhau. Quãng đường dài bao nhiêu km?',
        placeholder: 'Nhập số km',
        displayAnswer: '123',
        acceptedAnswers: iqIntAccepted(123, 'km'),
      },
      {
        label: 'Bài 45: Túi 1 đựng 18 kg gạo và gấp 3 lần túi 2. Phải chuyển bao nhiêu kg từ túi 1 sang túi 2 để hai túi bằng nhau?',
        placeholder: 'Nhập số kg',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'kg'),
      },
    ],
    hints: {
      step1: 'Bài 43: Xe 1 chở 27 × 20 = 540 (lít) ⇒ xe 2 chở 630 (lít) ⇒ 630 : 45.',
      step2: 'Bài 44: 1 giờ 22 phút = 82 phút ⇒ (800 + 700) × 82 = 123 000 m = 123 km. Bài 45: Túi 2 có 6 kg ⇒ TBC = 12 kg ⇒ chuyển 18 − 12 = 6 kg.',
      step3: 'Bài 43: 14 thùng; Bài 44: 123 km; Bài 45: 6 kg.',
    },
    rubricGuide:
      '• Bài 43: (27 × 20 + 90) : 45 = 630 : 45 = 14 (thùng).\n• Bài 44: 82 × (800 + 700) = 123 000 (m) = 123 km.\n• Bài 45: Túi 2 = 18 : 3 = 6 (kg); mỗi túi lúc bằng nhau có (18 + 6) : 2 = 12 (kg) ⇒ cần chuyển 18 − 12 = 6 (kg).',
  }),

  iqWordProblem({
    id: 'toan_iq_cd5_b46',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài 46 (trang 5, 19)',
    difficulty: 'nang_cao',
    prompt: 'Bài 46: Quan sát sơ đồ đoạn thẳng và tìm lượng mì chính cần chuyển từ thùng thứ hai sang thùng thứ nhất.',
    problemText:
      'Hai thùng mì chính chứa tất cả 84 kg. Thùng thứ hai chứa 27 kg. Hỏi phải chuyển bao nhiêu ki-lô-gam từ thùng thứ hai sang thùng thứ nhất để số mì chính ở thùng thứ nhất gấp 3 lần số mì chính của thùng thứ hai?',
    image: 'cd5_b46_michinh.svg',
    imageCaption: 'Sơ đồ hai thùng mì chính sau khi chuyển (tổng 84 kg không đổi)',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số mì chính ở thùng thứ hai sau khi chuyển',
        statementOptions: [
          'Tổng số phần bằng nhau là 3 + 1 = 4 phần, nên thùng thứ hai lúc sau có số ki-lô-gam là:',
          'Thùng thứ nhất lúc sau có số ki-lô-gam là:',
          'Hiệu số phần bằng nhau là 3 − 1 = 2 phần, nên thùng thứ hai có:',
        ],
        correctStatementIndex: 0,
        displayExpression: '84 : 4',
        acceptedExpressions: ['84 : 4', '84 : (3 + 1)'],
        displayResult: '21',
        acceptedResults: iqIntAccepted(21, 'kg'),
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 2: Tìm số mì chính cần chuyển từ thùng thứ hai sang thùng thứ nhất',
        statementOptions: [
          'Số ki-lô-gam mì chính phải chuyển từ thùng thứ hai sang thùng thứ nhất là:',
          'Số ki-lô-gam mì chính lúc đầu ở thùng thứ nhất là:',
          'Tổng số mì chính hai thùng lúc sau là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '27 − 21',
        acceptedExpressions: ['27 − 21', '27 - 21'],
        displayResult: '6',
        acceptedResults: iqIntAccepted(6, 'kg'),
        unit: 'kg',
      },
    ],
    displayFinalAnswer: '6',
    acceptedFinalAnswers: iqIntAccepted(6, 'kg'),
    finalAnswerUnit: 'kg',
    hints: {
      step1: 'Khi chuyển từ thùng này sang thùng kia thì tổng số mì chính 84 kg không đổi.',
      step2: 'Lúc sau thùng 1 gấp 3 lần thùng 2 ⇒ tổng 4 phần = 84 kg ⇒ thùng 2 lúc sau = 84 : 4 = 21 kg.',
      step3: 'Cần chuyển từ thùng thứ hai sang thùng thứ nhất: 27 − 21 = 6 (kg).',
    },
    rubricGuide:
      'Tổng số phần bằng nhau lúc sau: 3 + 1 = 4 (phần).\nThùng thứ hai lúc sau có: 84 : 4 = 21 (kg).\nSố ki-lô-gam cần chuyển là: 27 − 21 = 6 (kg).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b47_52',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài tập 47 → 52 (trang 5, 19–20)',
    difficulty: 'van_dung',
    prompt: 'Bài 47 đến Bài 52: Toán phân số 1/4, vòi nước, chia đều và đổi đơn vị đo.',
    expression: '1 tấn = 1000 kg; 1 m = 100 cm; phân số 1/4 tức là chia làm 4 phần bằng nhau',
    steps: [
      {
        label: 'Bài 47: Nhập 44 can nước mắm (5 l/can), đã bán 1/4 số nước mắm đó. Cửa hàng còn lại bao nhiêu lít nước mắm?',
        placeholder: 'Nhập số lít',
        displayAnswer: '165',
        acceptedAnswers: iqIntAccepted(165, 'lít'),
      },
      {
        label: 'Bài 48: Nhập 6 bao gạo (150 kg/bao), đã bán 1/4 số gạo đó. Cửa hàng đã bán bao nhiêu kg gạo?',
        placeholder: 'Nhập số kg',
        displayAnswer: '225',
        acceptedAnswers: iqIntAccepted(225, 'kg'),
      },
      {
        label: 'Bài 49: Vòi 1 chảy 38 l/phút, vòi 2 chảy 32 l/phút. Sau 1 giờ 20 phút cả hai vòi chảy được bao nhiêu lít nước?',
        placeholder: 'Nhập số lít',
        displayAnswer: '5600',
        acceptedAnswers: iqIntAccepted(5600, 'lít'),
      },
      {
        label: 'Bài 50: Có 4710 lít nước mắm chia đều vào 15 thùng. Mỗi thùng có bao nhiêu lít nước mắm?',
        placeholder: 'Nhập số lít',
        displayAnswer: '314',
        acceptedAnswers: iqIntAccepted(314, 'lít'),
      },
      {
        label: 'Bài 51: Mỗi bao cát nặng 50 kg. Để có 6 tấn cát thì cần bao nhiêu bao cát như vậy?',
        placeholder: 'Nhập số bao',
        displayAnswer: '120',
        acceptedAnswers: iqIntAccepted(120, 'bao'),
      },
      {
        label: 'Bài 52: Sợi dây dài 15 m, An cắt thành các đoạn dài 75 cm. An cắt được bao nhiêu đoạn?',
        placeholder: 'Nhập số đoạn',
        displayAnswer: '20',
        acceptedAnswers: iqIntAccepted(20, 'đoạn'),
      },
    ],
    hints: {
      step1: 'Bài 47 hỏi số CÒN LẠI (220 − 55 = 165 lít); Bài 48 hỏi số ĐÃ BÁN (900 : 4 = 225 kg).',
      step2: 'Bài 49: 1 giờ 20 phút = 80 phút ⇒ 70 × 80. Bài 51: 6 tấn = 6000 kg. Bài 52: 15 m = 1500 cm.',
      step3: 'Bài 47: 165 lít; Bài 48: 225 kg; Bài 49: 5600 lít; Bài 50: 314 lít; Bài 51: 120 bao; Bài 52: 20 đoạn.',
    },
    rubricGuide:
      '• Bài 47: Tổng = 44 × 5 = 220 (lít); đã bán = 220 : 4 = 55 (lít); còn lại = 165 (lít).\n• Bài 48: (6 × 150) : 4 = 225 (kg).\n• Bài 49: (38 + 32) × 80 = 5600 (lít).\n• Bài 50: 4710 : 15 = 314 (lít).\n• Bài 51: 6000 : 50 = 120 (bao).\n• Bài 52: 1500 : 75 = 20 (đoạn).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b53_58',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài tập 53 → 58 (trang 5–6, 20–21)',
    difficulty: 'van_dung',
    prompt: 'Bài 53 đến Bài 58: Tìm thừa số, số hạng chưa biết và bài toán hai bể nước.',
    expression: 'Áp dụng tính chất phân phối và tính ngược lượng nước từ lúc bằng nhau',
    steps: [
      {
        label: 'Bài 53: Bác Thanh nhập lần 1 là 105 bao, lần 2 là 178 bao, mỗi bao 25 kg gạo. Tổng số gạo nhập cả hai lần (kg):',
        placeholder: 'Nhập số kg',
        displayAnswer: '7075',
        acceptedAnswers: iqIntAccepted(7075, 'kg'),
      },
      {
        label: 'Bài 54: Bác Loan nhập lần 1 là 24 bao, lần 2 là 18 bao, mỗi bao 25 kg gạo. Tổng số gạo nhập cả hai lần (kg):',
        placeholder: 'Nhập số kg',
        displayAnswer: '1050',
        acceptedAnswers: iqIntAccepted(1050, 'kg'),
      },
      {
        label: 'Bài 55: Một tích bằng 127 504, thừa số thứ hai bằng 613. Tìm thừa số thứ nhất:',
        placeholder: 'Nhập số',
        displayAnswer: '208',
        acceptedAnswers: iqIntAccepted(208),
      },
      {
        label: 'Bài 56: Một tích bằng 41 300, thừa số thứ nhất bằng 236. Tìm thừa số thứ hai:',
        placeholder: 'Nhập số',
        displayAnswer: '175',
        acceptedAnswers: iqIntAccepted(175),
      },
      {
        label: 'Bài 57: Hai số có tổng bằng 277, biết một số bằng 89 (đề nguồn ghi: số lớn bằng 89). Tìm số còn lại:',
        placeholder: 'Nhập số',
        displayAnswer: '188',
        acceptedAnswers: iqIntAccepted(188),
      },
      {
        label: 'Bài 58: Hai bể chứa tất cả 3000 l; mở vòi lấy bể 1 mỗi phút 15 l, bể 2 mỗi phút 20 l, sau nửa giờ hai bể còn lại bằng nhau. Lúc đầu mỗi bể chứa bao nhiêu lít (Bể 1; Bể 2)?',
        placeholder: 'VD: 1425; 1575',
        displayAnswer: '1425; 1575',
        acceptedAnswers: ['1425; 1575', '1425 l; 1575 l', '1425 và 1575', '1425, 1575'],
      },
    ],
    hints: {
      step1: 'Bài 53: (105 + 178) × 25. Bài 55: 127 504 : 613. Bài 56: 41 300 : 236.',
      step2: 'Bài 58: Nửa giờ = 30 phút; tổng nước chảy ra = 30 × (15 + 20) = 1050 lít ⇒ còn lại 1950 lít ⇒ mỗi bể còn 975 lít ⇒ Bể 1 = 975 + 450, Bể 2 = 975 + 600.',
      step3: 'Bài 53: 7075 kg; Bài 54: 1050 kg; Bài 55: 208; Bài 56: 175; Bài 57: 188; Bài 58: Bể 1 là 1425 l, Bể 2 là 1575 l.',
    },
    rubricGuide:
      '• Bài 53: (105 + 178) × 25 = 283 × 25 = 7075 (kg).\n• Bài 54: (24 + 18) × 25 = 42 × 25 = 1050 (kg).\n• Bài 55: 127 504 : 613 = 208.\n• Bài 56: 41 300 : 236 = 175.\n• Bài 57: 277 − 89 = 188.\n• Bài 58: Sau 30 phút hai bể chảy ra 30 × (15 + 20) = 1050 (lít); mỗi bể còn (3000 − 1050) : 2 = 975 (lít) ⇒ Bể 1 = 975 + 15 × 30 = 1425 (lít); Bể 2 = 3000 − 1425 = 1575 (lít).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b59_62',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài tập 59 → 62 (trang 6, 21–22)',
    difficulty: 'co_ban',
    prompt: 'Bài 59 đến Bài 62: Tính tiền hàng, chia đều dầu và chia nhóm học sinh.',
    expression: 'Gộp các đại lượng cùng loại để tính gọn gàng',
    steps: [
      {
        label: 'Bài 59: Minh mua 3 bút, Hùng mua 6 bút, mỗi cái bút giá 6000 đồng. Cả hai bạn phải trả bao nhiêu đồng?',
        placeholder: 'Nhập số đồng',
        displayAnswer: '54 000',
        acceptedAnswers: iqIntAccepted(54000, 'đồng'),
      },
      {
        label: 'Bài 60: Bán 225 hộp kẹo và 85 hộp bánh; mỗi hộp bánh bằng giá 3 hộp kẹo, mỗi hộp kẹo giá 15 nghìn đồng. Tổng tiền thu được (nghìn đồng):',
        placeholder: 'Nhập số nghìn đồng',
        displayAnswer: '7200',
        acceptedAnswers: [...iqIntAccepted(7200, 'nghìn đồng'), ...iqIntAccepted(7200000, 'đồng')],
      },
      {
        label: 'Bài 61: Chia đều 1288 lít dầu vào 8 thùng. Mỗi thùng chứa bao nhiêu lít dầu?',
        placeholder: 'Nhập số lít',
        displayAnswer: '161',
        acceptedAnswers: iqIntAccepted(161, 'lít'),
      },
      {
        label: 'Bài 62: Lớp 4A có 32 học sinh, lớp 4B có 28 học sinh, chia thành các nhóm 4 học sinh. Cả 2 lớp được chia thành bao nhiêu nhóm?',
        placeholder: 'Nhập số nhóm',
        displayAnswer: '15',
        acceptedAnswers: iqIntAccepted(15, 'nhóm'),
      },
    ],
    hints: {
      step1: 'Bài 59: (3 + 6) × 6000. Bài 60: Giá mỗi hộp bánh = 15 × 3 = 45 (nghìn đồng).',
      step2: 'Bài 61: 1288 : 8. Bài 62: (32 + 28) : 4.',
      step3: 'Bài 59: 54 000 đồng; Bài 60: 7200 nghìn đồng; Bài 61: 161 lít; Bài 62: 15 nhóm.',
    },
    rubricGuide:
      '• Bài 59: (3 + 6) × 6000 = 54 000 (đồng).\n• Bài 60: 225 × 15 + 85 × (15 × 3) = 3375 + 3825 = 7200 (nghìn đồng).\n• Bài 61: 1288 : 8 = 161 (lít).\n• Bài 62: (32 + 28) : 4 = 15 (nhóm).',
  }),

  iqWordProblem({
    id: 'toan_iq_cd5_b63',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài 63 (trang 6, 22–23)',
    difficulty: 'nang_cao',
    prompt: 'Bài 63: Quan sát sơ đồ đoạn thẳng và tìm số học sinh khối lớp Năm.',
    problemText:
      'Ở một trường tiểu học, tổng số học sinh khối lớp Ba, lớp Bốn và lớp Năm là 704 học sinh. Khối lớp Ba nhiều hơn khối lớp Bốn là 17 học sinh, khối lớp Bốn nhiều hơn khối lớp Năm là 12 học sinh. Hỏi khối lớp Năm có bao nhiêu học sinh?',
    image: 'cd5_b63_khoilop.svg',
    imageCaption: 'Sơ đồ đoạn thẳng số học sinh 3 khối lớp Ba, Bốn, Năm',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm xem khối lớp Ba nhiều hơn khối lớp Năm bao nhiêu học sinh',
        statementOptions: [
          'Khối lớp Ba nhiều hơn khối lớp Năm số học sinh là:',
          'Khối lớp Ba ít hơn khối lớp Năm số học sinh là:',
          'Tổng số học sinh khối Ba và khối Bốn là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '12 + 17',
        acceptedExpressions: ['12 + 17', '17 + 12'],
        displayResult: '29',
        acceptedResults: iqIntAccepted(29, 'học sinh'),
        unit: 'học sinh',
      },
      {
        stepTitle: 'Bước 2: Tìm số học sinh khối lớp Năm',
        statementOptions: [
          'Ba lần số học sinh khối lớp Năm là 704 − 12 − 29 = 663, nên khối lớp Năm có số học sinh là:',
          'Khối lớp Năm có số học sinh là (704 − 12 − 17) : 3 =',
          'Khối lớp Năm có số học sinh là (704 + 12 + 29) : 3 =',
        ],
        correctStatementIndex: 0,
        displayExpression: '(704 − 12 − 29) : 3',
        acceptedExpressions: ['(704 − 12 − 29) : 3', '(704 - 12 - 29) : 3', '663 : 3'],
        displayResult: '221',
        acceptedResults: iqIntAccepted(221, 'học sinh'),
        unit: 'học sinh',
      },
    ],
    displayFinalAnswer: '221',
    acceptedFinalAnswers: iqIntAccepted(221, 'học sinh'),
    finalAnswerUnit: 'học sinh',
    hints: {
      step1: 'Nhìn sơ đồ: Khối 4 = Khối 5 + 12; Khối 3 = Khối 4 + 17 = Khối 5 + 12 + 17 = Khối 5 + 29.',
      step2: '3 lần số học sinh Khối 5 = 704 − 12 − 29 = 663.',
      step3: 'Khối lớp Năm có 663 : 3 = 221 (học sinh).',
    },
    rubricGuide:
      'Khối Bốn hơn khối Năm 12 hs; khối Ba hơn khối Năm 12 + 17 = 29 hs.\nSố học sinh khối Năm là: (704 − 12 − 29) : 3 = 663 : 3 = 221 (học sinh). Kiểm tra: 221 + 233 + 250 = 704.\n(Lưu ý: bản in PDF trang 23 tính (704 − 12 − 17) : 3 = 225 do quên trừ thêm một lần 12 ở khối Ba; kiểm tra 225 + 237 + 254 = 716 ≠ 704).',
  }),

  iqFill({
    id: 'toan_iq_cd5_b64_65',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài 64 và Bài 65 (trang 6, 23–24)',
    difficulty: 'nang_cao',
    prompt: 'Bài 64 và Bài 65: Toán phân số về đường gấp khúc và đổi thời gian ra giây.',
    expression: '1 phút = 60 giây; với phân số tìm giá trị 3/5 độ dài cả đường gấp khúc',
    steps: [
      {
        label: 'Bài 64: Đường gấp khúc gồm 5 đoạn; 2 đoạn đầu bằng nhau và mỗi đoạn ngắn hơn 1/5 cả đường là 15 cm; 3 đoạn sau bằng nhau mỗi đoạn 35 cm. Tổng độ dài đường gấp khúc là (cm):',
        placeholder: 'Nhập số cm',
        displayAnswer: '125',
        acceptedAnswers: iqIntAccepted(125, 'cm'),
      },
      {
        label: 'Bài 65: Hùng chạy hết 3 phút 12 giây, Nam chạy hết 2 phút 45 giây, Toàn chạy hết 3 phút 5 giây. Tổng thời gian chạy của cả ba bạn (tính theo giây) là:',
        placeholder: 'Nhập số giây',
        displayAnswer: '542',
        acceptedAnswers: iqIntAccepted(542, 'giây'),
      },
    ],
    hints: {
      step1: 'Bài 64: 2 đoạn đầu ngắn hơn 2/5 cả đường là 15 × 2 = 30 cm nên 3 đoạn sau (105 cm) dài hơn 3/5 cả đường là 30 cm ⇒ 3/5 cả đường = 105 − 30 = 75 cm.',
      step2: 'Bài 65: Đổi ra giây: 192 + 165 + 185.',
      step3: 'Bài 64: 75 : 3 × 5 = 125 cm; Bài 65: 542 giây.',
    },
    rubricGuide:
      '• Bài 64: 3 đoạn sau dài 35 × 3 = 105 (cm); 2 đoạn đầu ngắn hơn 2/5 cả đường là 15 × 2 = 30 (cm) ⇒ 3/5 cả đường dài 105 − 30 = 75 (cm) ⇒ cả đường dài 75 : 3 × 5 = 125 (cm).\n• Bài 65: 3 phút 12 giây = 192 giây; 2 phút 45 giây = 165 giây; 3 phút 5 giây = 185 giây ⇒ 192 + 165 + 185 = 542 (giây).',
  }),

  iqMc({
    id: 'toan_iq_cd5_b66',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài 66 (trang 6, 24)',
    difficulty: 'co_ban',
    prompt:
      'Bài 66: Trong một cuộc thi chạy, Hùng chạy hết 3 phút 12 giây, Nam chạy hết 2 phút 45 giây, Toàn chạy hết 3 phút 5 giây. Tổng thời gian chạy của cả ba bạn là:',
    options: ['8 phút 57 giây', '9 phút', '9 phút 2 giây', '92 giây'],
    correctIndex: 2,
    explanation:
      '3 phút 12 giây + 2 phút 45 giây + 3 phút 5 giây = 8 phút 62 giây = 9 phút 2 giây. Chọn C.',
    hints: {
      step1: 'Cộng số phút với nhau và cộng số giây với nhau.',
      step2: '8 phút 62 giây đổi 62 giây = 1 phút 2 giây.',
      step3: 'Tổng thời gian là 9 phút 2 giây (đáp án C).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd5_b67',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài 67 (trang 6, 24)',
    difficulty: 'co_ban',
    prompt:
      'Bài 67: Một nông trường trồng 498 217 cây lấy gỗ và 75 306 cây ăn quả. Nông trường trồng được tất cả số cây là:',
    options: ['583 523 cây', '573 532 cây', '558 3532 cây', '573 523 cây'],
    correctIndex: 3,
    explanation: 'Tổng số cây nông trường trồng được là: 498 217 + 75 306 = 573 523 (cây). Chọn D.',
    hints: {
      step1: 'Đặt tính cộng thẳng hàng các chữ số.',
      step2: '7 + 6 = 13 (viết 3 nhớ 1); 1 + 0 + 1 = 2; 2 + 3 = 5; 8 + 5 = 13 (viết 3 nhớ 1)...',
      step3: 'Kết quả là 573 523 cây (đáp án D).',
    },
  }),

  iqFill({
    id: 'toan_iq_cd5_b68_74',
    lessonId: P2,
    sourceRef: 'Chuyên đề 5 – Bài tập 68 → 74 (trang 6–7, 24–25)',
    difficulty: 'nang_cao',
    prompt: 'Bài 68 đến Bài 74: Toán phép tính tổng hợp, khử – thế và suy luận logic.',
    expression: 'Dùng phương pháp thế (Bài 70) và chặn số chẵn (Bài 74)',
    steps: [
      {
        label: 'Bài 68: Cơ quan mua 9 hộp bóng điện, mỗi hộp 12 bóng, giá 3500 đồng/bóng. Phải trả bao nhiêu đồng?',
        placeholder: 'Nhập số đồng',
        displayAnswer: '378 000',
        acceptedAnswers: iqIntAccepted(378000, 'đồng'),
      },
      {
        label: 'Bài 69: Bác Lan đổ đầy gạo vào 12 thùng (45 kg/thùng) và còn thừa 35 kg. Bác Lan đã mua bao nhiêu kg gạo?',
        placeholder: 'Nhập số kg',
        displayAnswer: '575',
        acceptedAnswers: iqIntAccepted(575, 'kg'),
      },
      {
        label: 'Bài 70: Biết 2 cái đĩa và 2 cái ấm nặng bằng 14 cái chén; 1 cái ấm nặng bằng 1 cái đĩa và 1 cái chén. Hỏi 1 cái ấm nặng bằng bao nhiêu cái chén?',
        placeholder: 'Nhập số chén',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4, 'cái chén'),
      },
      {
        label: 'Bài 71: Lớp 4C có 24 bạn nam, số bạn nữ bằng một nửa số bạn nam. Lớp 4C có tất cả bao nhiêu học sinh?',
        placeholder: 'Nhập số học sinh',
        displayAnswer: '36',
        acceptedAnswers: iqIntAccepted(36, 'học sinh'),
      },
      {
        label: 'Bài 72: Hiện nay cháu kém ông 54 tuổi. Hỏi 15 năm nữa ông hơn cháu bao nhiêu tuổi?',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '54',
        acceptedAnswers: iqIntAccepted(54, 'tuổi'),
      },
      {
        label: 'Bài 73: Nhà bác An thu 825 kg thóc. Nếu nhà bác Bình thu thêm 32 kg nữa thì số thóc kém nhà bác An 3 lần. Nhà bác Bình thu được bao nhiêu kg thóc?',
        placeholder: 'Nhập số kg',
        displayAnswer: '243',
        acceptedAnswers: iqIntAccepted(243, 'kg'),
      },
      {
        label: 'Bài 74: Lúc đầu Mai làm được nhiều hơn 24 bông hoa, cho bạn đúng một nửa rồi làm thêm một số bông thì có 14 bông. Lúc đầu Mai làm bao nhiêu bông hoa?',
        placeholder: 'Nhập số bông',
        displayAnswer: '26',
        acceptedAnswers: iqIntAccepted(26, 'bông hoa'),
      },
    ],
    hints: {
      step1: 'Bài 70: 1 đĩa + 1 ấm = 7 chén; thay 1 ấm = 1 đĩa + 1 chén ⇒ 2 đĩa = 6 chén ⇒ 1 đĩa = 3 chén ⇒ 1 ấm = 4 chén.',
      step2: 'Bài 74: Cho được đúng 1 nửa nên số hoa ban đầu là số chẵn; sau khi cho còn ít hơn 14 bông nên lúc đầu ít hơn 14 × 2 = 28 bông và nhiều hơn 24 bông ⇒ 26 bông.',
      step3: 'Bài 68: 378 000 đ; Bài 69: 575 kg; Bài 70: 4 cái chén; Bài 71: 36 hs; Bài 72: 54 tuổi; Bài 73: 243 kg; Bài 74: 26 bông.',
    },
    rubricGuide:
      '• Bài 68: 9 × 12 × 3500 = 378 000 (đồng).\n• Bài 69: 12 × 45 + 35 = 575 (kg).\n• Bài 70: 1 đĩa + 1 ấm = 7 chén ⇒ 2 đĩa + 1 chén = 7 chén ⇒ 1 đĩa = 3 chén ⇒ 1 ấm = 3 + 1 = 4 (cái chén).\n• Bài 71: 24 + 24 : 2 = 36 (học sinh).\n• Bài 72: Hiệu số tuổi không đổi nên vẫn là 54 tuổi.\n• Bài 73: 825 : 3 − 32 = 275 − 32 = 243 (kg).\n• Bài 74: Số hoa ban đầu là số chẵn thỏa mãn 24 < x < 14 × 2 = 28 ⇒ x = 26 (bông hoa).',
  }),
];
