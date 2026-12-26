import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

const L2 = 'toan_iq_cd11_b34_66';

/**
 * Chuyên đề 11: Dạng tăng, giảm, ít hơn, nhiều hơn — Phần B, Tập 2: Bài 34 → Bài 66 (tr. 14–16, 24–30)
 * Lưu ý kiểm định:
 *  - Bài 46: Đề gốc tr. 26 in nhầm 1975 × 63 = 71100 (thực ra là tích sai 1975 × 36). Tích đúng là 124 425.
 *  - Bài 49–56: Đáp án tài liệu gốc tr. 27–28 bị đánh lệch số thứ tự (đáp án #49 là của Bài 56, #50→Bài 49, ..., #56→Bài 55); đã đối chiếu chính xác 1-1.
 *  - Bài 56: Đề gốc tr. 27 tính đúng 2010 + 435 + 49 = 2494 nhưng in nhầm dòng Đáp số là 2949; đã chỉnh về 2494.
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD11_PART3_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd11_b34',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 34 (tr. 14, 24)',
    difficulty: 'co_ban',
    prompt:
      'Bài 34: Một phép chia hết có thương là 287. Nếu tăng số bị chia lên 14 lần và giữ nguyên số chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 287 × 14',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '4018',
        acceptedAnswers: iqIntAccepted(4018),
      },
    ],
    hints: {
      step1: 'Tăng số bị chia lên 14 lần và giữ nguyên số chia thì thương tăng 14 lần.',
      step2: 'Tính 287 × 14.',
      step3: 'Đáp số: 4018.',
    },
    rubricGuide: 'Thương mới là: 287 × 14 = 4018.\nĐáp số: 4018.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b35',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 35 (tr. 14, 24)',
    difficulty: 'van_dung',
    prompt:
      'Bài 35: Cho hai số có tích bằng 73 313. Nếu thừa số thứ nhất tăng thêm 52 đơn vị thì tích tăng thêm 8684 đơn vị. Tính tổng của hai số đó.',
    expression: 'Thừa số thứ hai = 8684 : 52;  Thừa số thứ nhất = 73 313 : Thừa số thứ hai',
    steps: [
      {
        label: 'Tổng của hai số đó là',
        placeholder: 'Nhập số',
        displayAnswer: '606',
        acceptedAnswers: iqIntAccepted(606),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai là: 8684 : 52 = 167.',
      step2: 'Thừa số thứ nhất là: 73 313 : 167 = 439.',
      step3: 'Tổng hai số là: 167 + 439 = 606.',
    },
    rubricGuide:
      'Thừa số thứ hai là: 8684 : 52 = 167.\nThừa số thứ nhất là: 73 313 : 167 = 439.\nTổng của hai số là: 167 + 439 = 606.\nĐáp số: 606.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b36',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 36 (tr. 14, 24–25)',
    difficulty: 'van_dung',
    prompt:
      'Bài 36: Tích của hai số tự nhiên bằng 6450. Nếu tăng thừa số thứ nhất thêm 8 đơn vị thì tích tăng thêm 600 đơn vị. Tìm 2 thừa số đó.',
    expression: 'Thừa số thứ hai = 600 : 8;  Thừa số thứ nhất = 6450 : Thừa số thứ hai',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '86',
        acceptedAnswers: iqIntAccepted(86),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '75',
        acceptedAnswers: iqIntAccepted(75),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai là 600 : 8 = 75.',
      step2: 'Thừa số thứ nhất là 6450 : 75 = 86.',
      step3: 'Hai thừa số là 86 và 75.',
    },
    rubricGuide:
      'Thừa số thứ hai là: 600 : 8 = 75.\nThừa số thứ nhất là: 6450 : 75 = 86.\nĐáp số: 86; 75.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b37',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 37 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt:
      'Bài 37: Khi thực hiện phép nhân, lẽ ra phải nhân số 1945 với 25 bạn An sơ ý viết nhầm số 1945 thành 1954. Hỏi tích tăng bao nhiêu đơn vị?',
    expression: 'Tích tăng = (1954 − 1945) × 25',
    steps: [
      {
        label: 'Tích tăng thêm (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '225',
        acceptedAnswers: iqIntAccepted(225, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Thừa số tăng thêm: 1954 − 1945 = 9.',
      step2: 'Tính 9 × 25.',
      step3: 'Đáp số: 225 đơn vị.',
    },
    rubricGuide: 'Tích tăng số đơn vị là: (1954 − 1945) × 25 = 9 × 25 = 225 (đơn vị).\nĐáp số: 225 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b38',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 38 (tr. 14, 25)',
    difficulty: 'van_dung',
    prompt:
      'Bài 38: Tích của hai số bằng 5355. Nếu thừa số thứ hai giảm đi 13 đơn vị thì tích giảm đi 1105 đơn vị. Tìm hai số đó.',
    expression: 'Thừa số thứ nhất = 1105 : 13;  Thừa số thứ hai = 5355 : Thừa số thứ nhất',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '85',
        acceptedAnswers: iqIntAccepted(85),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '63',
        acceptedAnswers: iqIntAccepted(63),
      },
    ],
    hints: {
      step1: 'Thừa số thứ nhất là 1105 : 13 = 85.',
      step2: 'Thừa số thứ hai là 5355 : 85 = 63.',
      step3: 'Hai số là 85 và 63.',
    },
    rubricGuide:
      'Thừa số thứ nhất là: 1105 : 13 = 85.\nThừa số thứ hai là: 5355 : 85 = 63.\nĐáp số: 85; 63.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b39',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 39 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 39: Cho số 145, số này sẽ gấp lên bao nhiêu lần nếu viết thêm chữ số 0 vào bên phải số đó?',
    expression: '1450 : 145',
    steps: [
      {
        label: 'Số đó gấp lên (lần)',
        placeholder: 'Nhập số',
        displayAnswer: '10',
        acceptedAnswers: iqIntAccepted(10, 'lần'),
      },
    ],
    hints: {
      step1: 'Viết thêm chữ số 0 vào bên phải số 145 ta được số 1450.',
      step2: 'Tính 1450 : 145.',
      step3: 'Đáp số: 10 lần.',
    },
    rubricGuide: 'Số mới là 1450. Số này gấp lên số lần là: 1450 : 145 = 10 (lần).\nĐáp số: 10 lần.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b40',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 40 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt:
      'Bài 40: Tích của hai thừa số là 2010. Nếu thừa số thứ nhất gấp lên 2 lần và thừa số thứ hai gấp lên 5 lần thì được tích mới là bao nhiêu?',
    expression: 'Tích mới = 2010 × 2 × 5',
    steps: [
      {
        label: 'Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '20100',
        acceptedAnswers: iqIntAccepted(20100),
      },
    ],
    hints: {
      step1: 'Gấp thừa số thứ nhất 2 lần và thừa số thứ hai 5 lần thì tích gấp lên 2 × 5 = 10 lần.',
      step2: 'Tính 2010 × 10.',
      step3: 'Đáp số: 20 100.',
    },
    rubricGuide: 'Tích mới là: 2010 × 2 × 5 = 20 100.\nĐáp số: 20 100.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b41',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 41 (tr. 14, 25)',
    difficulty: 'co_ban',
    prompt:
      'Bài 41: Một phép chia hết có thương bằng 7125. Nếu giữ nguyên số bị chia và gấp số chia lên 25 lần thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 7125 : 25',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '285',
        acceptedAnswers: iqIntAccepted(285),
      },
    ],
    hints: {
      step1: 'Gấp số chia lên 25 lần thì thương giảm đi 25 lần.',
      step2: 'Tính 7125 : 25.',
      step3: 'Đáp số: 285.',
    },
    rubricGuide: 'Thương mới là: 7125 : 25 = 285.\nĐáp số: 285.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b42',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 42 (tr. 14, 25)',
    difficulty: 'van_dung',
    prompt:
      'Bài 42: Cho hai số có tích bằng 12 878. Nếu thừa số thứ nhất tăng thêm 63 đơn vị thì tích mới bằng 21 509. Tính tổng của hai số đó.',
    expression: 'Thừa số thứ hai = (21 509 − 12 878) : 63',
    steps: [
      {
        label: 'Tổng của hai số đó là',
        placeholder: 'Nhập số',
        displayAnswer: '231',
        acceptedAnswers: iqIntAccepted(231),
      },
    ],
    hints: {
      step1: 'Tích tăng thêm: 21 509 − 12 878 = 8631 ⇒ Thừa số thứ hai là 8631 : 63 = 137.',
      step2: 'Thừa số thứ nhất là 12 878 : 137 = 94.',
      step3: 'Tổng hai số là 137 + 94 = 231.',
    },
    rubricGuide:
      'Thừa số thứ hai là: (21 509 − 12 878) : 63 = 8631 : 63 = 137.\nThừa số thứ nhất là: 12 878 : 137 = 94.\nTổng hai số đó là: 137 + 94 = 231.\nĐáp số: 231.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b43',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 43 (tr. 15, 26)',
    difficulty: 'co_ban',
    prompt:
      'Bài 43: Tích của hai số là 450. Nếu tăng thừa số thứ nhất thêm 9 đơn vị thì tích tăng thêm 162 đơn vị. Tìm hai số đó.',
    expression: 'Thừa số thứ hai = 162 : 9;  Thừa số thứ nhất = 450 : Thừa số thứ hai',
    steps: [
      {
        label: 'Thừa số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '25',
        acceptedAnswers: iqIntAccepted(25),
      },
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '18',
        acceptedAnswers: iqIntAccepted(18),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai là 162 : 9 = 18.',
      step2: 'Thừa số thứ nhất là 450 : 18 = 25.',
      step3: 'Hai số là 25 và 18.',
    },
    rubricGuide:
      'Thừa số thứ hai là: 162 : 9 = 18.\nThừa số thứ nhất là: 450 : 18 = 25.\nĐáp số: 25; 18.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b44',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 44 (tr. 15, 26)',
    difficulty: 'van_dung',
    prompt:
      'Bài 44: Khi nhân một số tự nhiên với 45, bạn An sơ ý viết nhầm số 45 thành 54 nên tích tăng thêm 1134 đơn vị. Em hãy tìm tích đúng.',
    expression: 'Số tự nhiên cần tìm = 1134 : (54 − 45)',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '5670',
        acceptedAnswers: iqIntAccepted(5670),
      },
    ],
    hints: {
      step1: '54 − 45 = 9 ⇒ Số tự nhiên cần tìm là 1134 : 9 = 126.',
      step2: 'Tích đúng là 126 × 45.',
      step3: 'Đáp số: 5670.',
    },
    rubricGuide:
      'Số tự nhiên cần tìm là: 1134 : (54 − 45) = 1134 : 9 = 126.\nTích đúng là: 126 × 45 = 5670.\nĐáp số: 5670.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b45',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 45 (tr. 15, 26)',
    difficulty: 'co_ban',
    prompt:
      'Bài 45: Biết thương của một phép chia là 270. Nếu giảm số bị chia 6 lần và tăng số chia lên 5 lần thì thương mới là bao nhiêu?',
    expression: 'Thương mới = 270 : 6 : 5',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9),
      },
    ],
    hints: {
      step1: 'Giảm số bị chia 6 lần thì thương chia 6; tăng số chia 5 lần thì thương chia tiếp cho 5.',
      step2: 'Tính 270 : 6 : 5 = 45 : 5.',
      step3: 'Đáp số: 9.',
    },
    rubricGuide: 'Thương mới là: 270 : 6 : 5 = 9.\nĐáp số: 9.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b46',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 46 (tr. 15, 26)',
    difficulty: 'van_dung',
    prompt:
      'Bài 46: Khi nhân một số tự nhiên với 63, bạn An sơ ý viết nhầm số 63 thành số 36 nên tích giảm đi 53 325 đơn vị. Em hãy tìm tích đúng.',
    expression: 'Thừa số thứ nhất = 53 325 : (63 − 36);  Tích đúng = Thừa số thứ nhất × 63',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '124425',
        acceptedAnswers: iqIntAccepted(124425),
      },
    ],
    hints: {
      step1: '63 hơn 36 là: 63 − 36 = 27.',
      step2: 'Thừa số thứ nhất là: 53 325 : 27 = 1975.',
      step3: 'Tích đúng là: 1975 × 63 = 124 425.',
    },
    rubricGuide:
      '63 hơn 36 là: 63 − 36 = 27.\nThừa số thứ nhất là: 53 325 : 27 = 1975.\nTích đúng là: 1975 × 63 = 124 425.\n(Lưu ý hiệu đính: tài liệu gốc tr. 26 in nhầm "1975 × 63 = 71100", thực ra 71 100 là tích sai 1975 × 36; kết quả đúng của 1975 × 63 là 124 425.)\nĐáp số: 124 425.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b47',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 47 (tr. 15, 26)',
    difficulty: 'van_dung',
    prompt:
      'Bài 47: Tìm tích của hai số tự nhiên biết, nếu tăng thừa số thứ nhất thêm 4 đơn vị và giữ nguyên thừa số thứ hai, thì tích tăng thêm 100 đơn vị, còn nếu giữ nguyên thừa số thứ nhất và giảm thừa số thứ hai đi 5 đơn vị thì tích giảm đi 180 đơn vị.',
    expression: 'Thừa số thứ hai = 100 : 4;  Thừa số thứ nhất = 180 : 5',
    steps: [
      {
        label: 'Tích của hai số là',
        placeholder: 'Nhập số',
        displayAnswer: '900',
        acceptedAnswers: iqIntAccepted(900),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai = 100 : 4 = 25; thừa số thứ nhất = 180 : 5 = 36.',
      step2: 'Tính tích 25 × 36.',
      step3: 'Đáp số: 900.',
    },
    rubricGuide:
      'Thừa số thứ hai là: 100 : 4 = 25.\nThừa số thứ nhất là: 180 : 5 = 36.\nTích hai số là: 25 × 36 = 900.\nĐáp số: 900.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b48',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 48 (tr. 15, 26–27)',
    difficulty: 'co_ban',
    prompt:
      'Bài 48: Khi cộng một số tự nhiên với 302, bạn An đã viết nhầm số 302 thành 3002. Hỏi tổng tăng thêm bao nhiêu đơn vị?',
    expression: 'Tổng tăng thêm = 3002 − 302',
    steps: [
      {
        label: 'Tổng tăng thêm (đơn vị)',
        placeholder: 'Nhập số',
        displayAnswer: '2700',
        acceptedAnswers: iqIntAccepted(2700, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Số hạng thứ hai tăng thêm bao nhiêu thì tổng tăng thêm bấy nhiêu.',
      step2: 'Tính 3002 − 302.',
      step3: 'Đáp số: 2700 đơn vị.',
    },
    rubricGuide: 'Tổng tăng thêm số đơn vị là: 3002 − 302 = 2700 (đơn vị).\nĐáp số: 2700 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b49',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 49 (tr. 15; đáp án in tại mục 50 tr. 27)',
    difficulty: 'co_ban',
    prompt:
      'Bài 49: Tìm tổng của hai số, biết rằng thêm 735 đơn vị vào số hạng thứ nhất và bớt 375 đơn vị ở số hạng thứ hai thì được tổng mới bằng 2011.',
    expression: 'Tổng ban đầu = 2011 − 735 + 375',
    steps: [
      {
        label: 'Tổng ban đầu của hai số là',
        placeholder: 'Nhập số',
        displayAnswer: '1651',
        acceptedAnswers: iqIntAccepted(1651),
      },
    ],
    hints: {
      step1: 'Để quay về tổng ban đầu, ta bớt 735 và cộng thêm 375 vào tổng mới 2011.',
      step2: 'Tính 2011 − 735 + 375.',
      step3: 'Đáp số: 1651.',
    },
    rubricGuide:
      'Tổng ban đầu là: 2011 − 735 + 375 = 1651.\n(Lưu ý: ở phần đáp án tr. 27 tài liệu gốc đánh lệch số mục thành 50.)\nĐáp số: 1651.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b50',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 50 (tr. 15; đáp án in tại mục 51 tr. 27)',
    difficulty: 'van_dung',
    prompt:
      'Bài 50: Tìm tích của hai số tự nhiên, biết nếu giảm thừa số thứ nhất đi 6 đơn vị thì tích giảm đi 486 đơn vị, còn nếu tăng thừa số thứ hai thêm 4 đơn vị thì tích tăng thêm 424 đơn vị.',
    expression: 'Thừa số thứ hai = 486 : 6;  Thừa số thứ nhất = 424 : 4',
    steps: [
      {
        label: 'Tích cần tìm là',
        placeholder: 'Nhập số',
        displayAnswer: '8586',
        acceptedAnswers: iqIntAccepted(8586),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai là 486 : 6 = 81; thừa số thứ nhất là 424 : 4 = 106.',
      step2: 'Tính tích 106 × 81.',
      step3: 'Đáp số: 8586.',
    },
    rubricGuide:
      'Thừa số thứ hai là: 486 : 6 = 81.\nThừa số thứ nhất là: 424 : 4 = 106.\nTích cần tìm là: 106 × 81 = 8586.\nĐáp số: 8586.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b51',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 51 (tr. 15; đáp án in tại mục 52 tr. 27)',
    difficulty: 'co_ban',
    prompt:
      'Bài 51: Tích của hai số là 5320. Nếu gấp một thừa số lên 5 lần, giảm thừa số kia đi 2 lần thì tích mới là bao nhiêu?',
    expression: 'Tích mới = 5320 × 5 : 2',
    steps: [
      {
        label: 'Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '13300',
        acceptedAnswers: iqIntAccepted(13300),
      },
    ],
    hints: {
      step1: 'Gấp một thừa số 5 lần thì tích nhân 5; giảm thừa số kia 2 lần thì tích chia 2.',
      step2: 'Tính 5320 : 2 × 5 = 2660 × 5.',
      step3: 'Đáp số: 13 300.',
    },
    rubricGuide: 'Tích mới là: 5320 × 5 : 2 = 13 300.\nĐáp số: 13 300.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b52',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 52 (tr. 15; đáp án in tại mục 53 tr. 27–28)',
    difficulty: 'van_dung',
    prompt:
      'Bài 52: Khi nhân một số với 136 bạn Bắc đã sơ ý đặt các tích riêng thẳng cột như trong phép cộng nên tìm ra kết quả là 2500. Hãy tìm tích đúng của phép nhân đó giúp Bắc.',
    expression: 'Đặt thẳng cột ⇒ nhân với (1 + 3 + 6) = 10',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '34000',
        acceptedAnswers: iqIntAccepted(34000),
      },
    ],
    hints: {
      step1: 'Đặt các tích riêng thẳng cột nên phép nhân thành nhân với 1 + 3 + 6 = 10.',
      step2: 'Thừa số còn lại là 2500 : 10 = 250.',
      step3: 'Tích đúng là 250 × 136 = 34 000.',
    },
    rubricGuide:
      'Khi đặt tích riêng thẳng cột thì phép nhân thành nhân với: 1 + 3 + 6 = 10.\nThừa số còn lại là: 2500 : 10 = 250.\nTích đúng là: 136 × 250 = 34 000.\nĐáp số: 34 000.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b53',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 53 (tr. 15; đáp án in tại mục 54 tr. 28)',
    difficulty: 'van_dung',
    prompt:
      'Bài 53: Khi nhân một số với 46 một bạn học sinh đã sơ ý đặt hai tích riêng thẳng cột với nhau rồi cộng như cộng hai số tự nhiên nên tìm được tích là 1250. Em hãy tìm tích đúng.',
    expression: 'Đặt thẳng cột ⇒ nhân với (4 + 6) = 10',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '5750',
        acceptedAnswers: iqIntAccepted(5750),
      },
    ],
    hints: {
      step1: 'Đặt hai tích riêng thẳng cột tức là nhân với 4 + 6 = 10.',
      step2: 'Thừa số còn lại là 1250 : 10 = 125.',
      step3: 'Tích đúng là 46 × 125 = 5750.',
    },
    rubricGuide:
      'Khi đặt tích riêng thẳng cột thì phép nhân thành nhân với: 4 + 6 = 10.\nThừa số còn lại là: 1250 : 10 = 125.\nTích đúng là: 46 × 125 = 5750.\nĐáp số: 5750.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b54',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 54 (tr. 15; đáp án in tại mục 55 tr. 28)',
    difficulty: 'van_dung',
    prompt:
      'Bài 54: Cho một phép chia hết có thương bằng 25. Tìm số bị chia biết rằng nếu ta tăng thương lên 6 đơn vị thì số bị chia tăng 966 đơn vị.',
    expression: 'Số chia = 966 : 6;  Số bị chia = 25 × Số chia',
    steps: [
      {
        label: 'Số bị chia là',
        placeholder: 'Nhập số',
        displayAnswer: '4025',
        acceptedAnswers: iqIntAccepted(4025),
      },
    ],
    hints: {
      step1: 'Tăng thương 6 đơn vị làm số bị chia tăng 6 lần số chia ⇒ Số chia = 966 : 6 = 161.',
      step2: 'Số bị chia là 25 × 161.',
      step3: 'Đáp số: 4025.',
    },
    rubricGuide: 'Số chia là: 966 : 6 = 161.\nSố bị chia là: 25 × 161 = 4025.\nĐáp số: 4025.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b55',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 55 (tr. 15; đáp án in tại mục 56 tr. 28)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 55: Tổng 2 số bằng 64. Nếu gấp số thứ nhất lên 6 lần và gấp số thứ hai lên 4 lần thì tổng mới bằng 356. Tìm hiệu hai số đó.',
    expression: 'Gấp cả hai số lên 4 lần ⇒ tổng = 64 × 4 = 256;  2 lần số thứ nhất = 356 − 256',
    steps: [
      {
        label: 'Hiệu hai số đó là',
        placeholder: 'Nhập số',
        displayAnswer: '36',
        acceptedAnswers: iqIntAccepted(36),
      },
    ],
    hints: {
      step1: 'Gấp cả hai số lên 4 lần được tổng là 64 × 4 = 256.',
      step2: '2 lần số thứ nhất là 356 − 256 = 100 ⇒ Số thứ nhất là 50, số thứ hai là 64 − 50 = 14.',
      step3: 'Hiệu hai số là 50 − 14 = 36.',
    },
    rubricGuide:
      'Nếu tăng cả hai số lên 4 lần ta được tổng mới: 64 × 4 = 256.\n2 lần số thứ nhất là: 356 − 256 = 100 ⇒ Số thứ nhất là: 100 : 2 = 50.\nSố thứ hai là: 64 − 50 = 14.\nHiệu hai số là: 50 − 14 = 36.\nĐáp số: 36.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b56',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 56 (tr. 15; đáp án in tại mục 49 tr. 27)',
    difficulty: 'van_dung',
    prompt:
      'Bài 56: Tìm hiệu của hai số, biết nếu bớt 435 đơn vị ở số bị trừ và thêm 49 đơn vị vào số trừ thì hiệu mới bằng 2010.',
    expression: 'Hiệu ban đầu = 2010 + 435 + 49',
    steps: [
      {
        label: 'Hiệu của hai số đã cho là',
        placeholder: 'Nhập số',
        displayAnswer: '2494',
        acceptedAnswers: iqIntAccepted(2494),
      },
    ],
    hints: {
      step1: 'Bớt số bị trừ 435 làm hiệu giảm 435; thêm số trừ 49 làm hiệu giảm tiếp 49.',
      step2: 'Vậy hiệu ban đầu = 2010 + 435 + 49.',
      step3: 'Đáp số: 2494.',
    },
    rubricGuide:
      'Hiệu ban đầu là: 2010 + 435 + 49 = 2494.\n(Lưu ý hiệu đính: tài liệu gốc mục 49 tr. 27 tính đúng 2010 + 435 + 49 = 2494 nhưng in nhầm dòng Đáp số là "2949"; đáp số đúng là 2494.)\nĐáp số: 2494.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b57',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 57 (tr. 16, 28)',
    difficulty: 'co_ban',
    prompt:
      'Bài 57: Tìm tổng của hai số, biết nếu thêm 735 đơn vị vào số thứ nhất và bớt 357 đơn vị ở số thứ hai thì tổng mới bằng 2005.',
    expression: 'Tổng ban đầu = 2005 − 735 + 357',
    steps: [
      {
        label: 'Tổng của hai số đã cho là',
        placeholder: 'Nhập số',
        displayAnswer: '1627',
        acceptedAnswers: iqIntAccepted(1627),
      },
    ],
    hints: {
      step1: 'Tổng mới tăng 735 và giảm 357 so với tổng ban đầu.',
      step2: 'Tổng ban đầu = 2005 − 735 + 357.',
      step3: 'Đáp số: 1627.',
    },
    rubricGuide: 'Tổng của hai số đã cho là: 2005 − 735 + 357 = 1627.\nĐáp số: 1627.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b58',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 58 (tr. 16, 28)',
    difficulty: 'co_ban',
    prompt: 'Bài 58: Tích hai số bằng 123. Nếu 1 thừa số gấp lên 10 lần thì tích mới là bao nhiêu?',
    expression: 'Tích mới = 123 × 10',
    steps: [
      {
        label: 'Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '1230',
        acceptedAnswers: iqIntAccepted(1230),
      },
    ],
    hints: {
      step1: 'Gấp một thừa số lên 10 lần thì tích gấp lên 10 lần.',
      step2: 'Tính 123 × 10.',
      step3: 'Đáp số: 1230.',
    },
    rubricGuide: 'Tích mới là: 123 × 10 = 1230.\nĐáp số: 1230.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b59',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 59 (tr. 16, 29)',
    difficulty: 'co_ban',
    prompt:
      'Bài 59: Tích hai số bằng 201. Nếu 1 thừa số gấp lên 5 lần và thừa số kia gấp lên 2 lần thì tích mới là bao nhiêu?',
    expression: 'Tích mới = 201 × 5 × 2',
    steps: [
      {
        label: 'Tích mới là',
        placeholder: 'Nhập số',
        displayAnswer: '2010',
        acceptedAnswers: iqIntAccepted(2010),
      },
    ],
    hints: {
      step1: 'Tích mới gấp lên 5 × 2 = 10 lần.',
      step2: 'Tính 201 × 10.',
      step3: 'Đáp số: 2010.',
    },
    rubricGuide: 'Tích mới là: 201 × 5 × 2 = 2010.\nĐáp số: 2010.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b60',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 60 (tr. 16, 29)',
    difficulty: 'van_dung',
    prompt:
      'Bài 60: Thừa số thứ nhất là 328. Nếu tăng thừa số thứ hai thêm 3 đơn vị thì tích bằng 14 760. Tìm thừa số thứ hai.',
    expression: 'Thừa số thứ hai = 14 760 : 328 − 3',
    steps: [
      {
        label: 'Thừa số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '42',
        acceptedAnswers: iqIntAccepted(42),
      },
    ],
    hints: {
      step1: 'Thừa số thứ hai sau khi tăng là: 14 760 : 328 = 45.',
      step2: 'Thừa số thứ hai ban đầu là: 45 − 3.',
      step3: 'Đáp số: 42.',
    },
    rubricGuide: 'Thừa số thứ hai là: 14 760 : 328 − 3 = 45 − 3 = 42.\nĐáp số: 42.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b61',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 61 (tr. 16, 29)',
    difficulty: 'van_dung',
    prompt:
      'Bài 61: Tích 2 số bằng 21 315. Nếu tăng số thứ nhất thêm 5 đơn vị thì tích bằng 21 560. Tìm số thứ nhất và số thứ hai.',
    expression: 'Số thứ hai = (21 560 − 21 315) : 5',
    steps: [
      {
        label: 'Số thứ nhất là',
        placeholder: 'Nhập số',
        displayAnswer: '435',
        acceptedAnswers: iqIntAccepted(435),
      },
      {
        label: 'Số thứ hai là',
        placeholder: 'Nhập số',
        displayAnswer: '49',
        acceptedAnswers: iqIntAccepted(49),
      },
    ],
    hints: {
      step1: 'Tích tăng thêm: 21 560 − 21 315 = 245 ⇒ Số thứ hai là 245 : 5 = 49.',
      step2: 'Số thứ nhất là: 21 315 : 49 = 435.',
      step3: 'Đáp số: 435; 49.',
    },
    rubricGuide:
      'Thừa số thứ hai là: (21 560 − 21 315) : 5 = 245 : 5 = 49.\nThừa số thứ nhất là: 21 315 : 49 = 435.\nĐáp số: 435; 49.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b62',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 62 (tr. 16, 29)',
    difficulty: 'co_ban',
    prompt:
      'Bài 62: Thương của 1 phép chia bằng 2010. Nếu giữ nguyên số bị chia, tăng số chia lên 6 lần thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 2010 : 6',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '335',
        acceptedAnswers: iqIntAccepted(335),
      },
    ],
    hints: {
      step1: 'Tăng số chia lên 6 lần thì thương giảm đi 6 lần.',
      step2: 'Tính 2010 : 6.',
      step3: 'Đáp số: 335.',
    },
    rubricGuide: 'Thương mới là: 2010 : 6 = 335.\nĐáp số: 335.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b63',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 63 (tr. 16, 29)',
    difficulty: 'co_ban',
    prompt:
      'Bài 63: Thương của 1 phép chia bằng 2010. Nếu giảm số bị chia đi 5 lần, giữ nguyên số chia thì thương mới bằng bao nhiêu?',
    expression: 'Thương mới = 2010 : 5',
    steps: [
      {
        label: 'Thương mới là',
        placeholder: 'Nhập số',
        displayAnswer: '402',
        acceptedAnswers: iqIntAccepted(402),
      },
    ],
    hints: {
      step1: 'Giảm số bị chia 5 lần thì thương giảm 5 lần.',
      step2: 'Tính 2010 : 5.',
      step3: 'Đáp số: 402.',
    },
    rubricGuide: 'Thương mới là: 2010 : 5 = 402.\nĐáp số: 402.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b64',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 64 (tr. 16, 29)',
    difficulty: 'van_dung',
    prompt:
      'Bài 64: Thương của 2 số bằng 7. Nếu giảm thương đi 3 đơn vị thì số bị chia giảm đi 654 đơn vị. Tìm số chia và số bị chia.',
    expression: 'Số chia = 654 : 3;  Số bị chia = Số chia × 7',
    steps: [
      {
        label: 'Số chia là',
        placeholder: 'Nhập số',
        displayAnswer: '218',
        acceptedAnswers: iqIntAccepted(218),
      },
      {
        label: 'Số bị chia là',
        placeholder: 'Nhập số',
        displayAnswer: '1526',
        acceptedAnswers: iqIntAccepted(1526),
      },
    ],
    hints: {
      step1: 'Số chia là 654 : 3 = 218.',
      step2: 'Số bị chia là 218 × 7 = 1526.',
      step3: 'Đáp số: 218; 1526.',
    },
    rubricGuide: 'Số chia là: 654 : 3 = 218.\nSố bị chia là: 218 × 7 = 1526.\nĐáp số: 218; 1526.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b65',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 65 (tr. 16, 29)',
    difficulty: 'van_dung',
    prompt:
      'Bài 65: Khi nhân 1 số với 36, một bạn đã đặt tính thẳng cột nên được tích bằng 1935. Tìm tích đúng.',
    expression: 'Đặt thẳng cột ⇒ nhân với (3 + 6) = 9',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '7740',
        acceptedAnswers: iqIntAccepted(7740),
      },
    ],
    hints: {
      step1: 'Đặt tính thẳng cột thành nhân với 3 + 6 = 9.',
      step2: 'Thừa số cần tìm là 1935 : 9 = 215.',
      step3: 'Tích đúng là 215 × 36 = 7740.',
    },
    rubricGuide:
      'Do đặt tính thẳng cột nên phép nhân với 36 thành nhân với: 3 + 6 = 9.\nThừa số cần tìm là: 1935 : 9 = 215.\nTích đúng là: 215 × 36 = 7740.\nĐáp số: 7740.',
  }),

  iqFill({
    id: 'toan_iq_cd11_b66',
    lessonId: L2,
    sourceRef: 'Chuyên đề 11 – B. Bài tập, Bài 66 (tr. 16, 29–30)',
    difficulty: 'van_dung',
    prompt:
      'Bài 66: Khi nhân 1 số với 245, một bạn đã đặt tính thẳng cột nên được tích bằng 4257. Tìm tích đúng.',
    expression: 'Đặt thẳng cột ⇒ nhân với (2 + 4 + 5) = 11',
    steps: [
      {
        label: 'Tích đúng là',
        placeholder: 'Nhập số',
        displayAnswer: '94815',
        acceptedAnswers: iqIntAccepted(94815),
      },
    ],
    hints: {
      step1: 'Đặt tính thẳng cột thành nhân với 2 + 4 + 5 = 11.',
      step2: 'Thừa số cần tìm là 4257 : 11 = 387.',
      step3: 'Tích đúng là 387 × 245 = 94 815.',
    },
    rubricGuide:
      'Do đặt tính thẳng cột nên phép nhân với 245 thành nhân với: 2 + 4 + 5 = 11.\nThừa số cần tìm là: 4257 : 11 = 387.\nTích đúng là: 387 × 245 = 94 815.\nĐáp số: 94 815.',
  }),
];
