import { Question } from '../../types/curriculum';
import { iqDivRemAccepted, iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L2 = 'toan_iq_cd12_b37_73';

/**
 * Chuyên đề 12: Phép chia – Số dư — Phần B, Tập 2: Bài 37 → Bài 73 (tr. 11–13, 20–26)
 * Lưu ý kiểm định:
 *  - Phần đáp án tr. 24 in trùng số 59 hai lần nên mục 60..72 tr. 24–26 tương ứng với Bài 61..73.
 *  - Bài 62 (in tại mục 61 tr. 24): "thương gấp 24 lần số chia và có số dư lớn nhất là 78"
 *    ⇒ SC = 79, thương = 24 × 79 = 1896, SBC = 1896 × 79 + 78 = 149 862 (tài liệu gốc tính nhầm thương = 24).
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD12_PART3_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd12_b37',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 37 (tr. 11, 20)',
    difficulty: 'co_ban',
    prompt: 'Bài 37: Tìm số bị chia trong phép chia có thương là 25, số chia là 24 và số dư là số dư lớn nhất có thể.',
    expression: 'Số dư = 23;  Số bị chia = 25 × 24 + 23',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '623', acceptedAnswers: iqIntAccepted(623) }],
    hints: {
      step1: 'Số dư lớn nhất là 24 − 1 = 23.',
      step2: 'Tính 25 × 24 + 23 = 600 + 23.',
      step3: 'Đáp số: 623.',
    },
    rubricGuide: 'Số bị chia là: 25 × 24 + 23 = 623.\nĐáp số: 623.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b38',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 38 (tr. 11, 20–21)',
    difficulty: 'co_ban',
    prompt: 'Bài 38: Tìm thương và số dư của phép chia 289 654 : 354.',
    expression: '289 654 : 354',
    steps: [
      { label: 'Thương là', placeholder: 'Nhập thương', displayAnswer: '818', acceptedAnswers: iqIntAccepted(818) },
      { label: 'Số dư là', placeholder: 'Nhập số dư', displayAnswer: '82', acceptedAnswers: iqIntAccepted(82) },
    ],
    hints: {
      step1: 'Đặt tính chia 289 654 cho 354.',
      step2: '354 × 818 = 289 572; 289 654 − 289 572 = 82.',
      step3: 'Thương là 818, số dư là 82.',
    },
    rubricGuide: '289 654 : 354 = 818 dư 82.\nĐáp số: Thương 818; số dư 82.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b39',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 39 (tr. 11, 21)',
    difficulty: 'co_ban',
    prompt: 'Bài 39: Tìm số bị chia trong phép chia có thương là 35, số chia là 36 và số dư là số dư lớn nhất có thể.',
    expression: 'Số dư = 35;  Số bị chia = 35 × 36 + 35',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '1295', acceptedAnswers: iqIntAccepted(1295) }],
    hints: {
      step1: 'Số dư lớn nhất là 36 − 1 = 35.',
      step2: 'Tính 35 × 36 + 35 = 35 × 37.',
      step3: 'Đáp số: 1295.',
    },
    rubricGuide: 'Số dư là: 36 − 1 = 35.\nSố bị chia là: 35 × 36 + 35 = 1295.\nĐáp số: 1295.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b40',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 40 (tr. 11, 21)',
    difficulty: 'van_dung',
    prompt: 'Bài 40: Trong phép chia hai số tự nhiên có số bị chia là 2547, thương là 25 và số dư là số dư lớn nhất có thể. Tìm số chia.',
    expression: '(2547 + 1) : (25 + 1)',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '98', acceptedAnswers: iqIntAccepted(98) }],
    hints: {
      step1: 'Thêm 1 vào số bị chia được 2548; thương mới là 26.',
      step2: 'Số chia = 2548 : 26.',
      step3: 'Đáp số: 98.',
    },
    rubricGuide: 'Gọi số chia là p thì số dư là p − 1 ⇒ 25 × p + p − 1 = 2547 ⇒ 26 × p = 2548 ⇒ p = 98.\nĐáp số: 98.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b41',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 41 (tr. 11, 21)',
    difficulty: 'van_dung',
    image: 'cd12_b41_so_do_chia.svg',
    imageCaption: 'Sơ đồ đoạn thẳng minh họa quan hệ tổng Số bị chia + Số chia trong phép chia có dư',
    prompt: 'Bài 41: Trong phép chia hai số tự nhiên có thương là 2, số dư là 9 và tổng của số bị chia với số chia là 384. Tìm số bị chia và số chia.',
    expression: 'Số chia = (384 − 9) : (2 + 1)',
    steps: [
      { label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '259', acceptedAnswers: iqIntAccepted(259) },
      { label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '125', acceptedAnswers: iqIntAccepted(125) },
    ],
    hints: {
      step1: 'Số bị chia trừ đi 9 thì gấp 2 lần số chia ⇒ Tổng số phần bằng nhau: 1 + 2 = 3 (phần).',
      step2: 'Số chia = (384 − 9) : 3 = 125.',
      step3: 'Số bị chia = 125 × 2 + 9 = 259.',
    },
    rubricGuide: 'Số bị chia trừ đi 9 sẽ gấp 2 lần số chia. Tổng số phần bằng nhau: 1 + 2 = 3 (phần).\nSố chia là: (384 − 9) : 3 = 125.\nSố bị chia là: 125 × 2 + 9 = 259.\nĐáp số: 259; 125.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b42',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 42 (tr. 11, 21)',
    difficulty: 'van_dung',
    prompt: 'Bài 42: Số A chia cho 48 dư 32. Hỏi số A chia cho 24 có số dư là bao nhiêu?',
    expression: '48 ⋮ 24 ⇒ số dư mới là dư của 32 : 24',
    steps: [{ label: 'Số dư khi A chia cho 24 là', placeholder: 'Nhập số dư', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8) }],
    hints: {
      step1: 'Vì 48 chia hết cho 24 nên phần chia hết cho 48 cũng chia hết cho 24.',
      step2: 'Lấy số dư 32 chia cho 24: 32 = 24 × 1 + 8.',
      step3: 'Đáp số: 8.',
    },
    rubricGuide: 'Vì 48 chia hết cho 24 nên A chia 24 có số dư bằng số dư của 32 : 24 là: 32 − 24 = 8.\nĐáp số: 8.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b43',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 43 (tr. 11, 22)',
    difficulty: 'van_dung',
    image: 'cd12_b41_so_do_chia.svg',
    imageCaption: 'Sơ đồ đoạn thẳng cho phép chia có thương 3, số dư 7 và tổng SBC + SC = 243',
    prompt: 'Bài 43: Trong phép chia hai số tự nhiên có thương là 3, số dư là 7 và tổng của số bị chia với số chia là 243. Tìm số chia và số bị chia.',
    expression: 'Số chia = (243 − 7) : (3 + 1)',
    steps: [
      { label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '59', acceptedAnswers: iqIntAccepted(59) },
      { label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '184', acceptedAnswers: iqIntAccepted(184) },
    ],
    hints: {
      step1: 'Tổng số phần bằng nhau: 1 + 3 = 4 (phần).',
      step2: 'Số chia = (243 − 7) : 4 = 59.',
      step3: 'Số bị chia = 59 × 3 + 7 = 184.',
    },
    rubricGuide: 'Số bị chia trừ đi 7 gấp 3 lần số chia. Tổng số phần bằng nhau: 1 + 3 = 4 (phần).\nSố chia là: (243 − 7) : 4 = 59.\nSố bị chia là: 59 × 3 + 7 = 184.\nĐáp số: Số chia 59; số bị chia 184.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b44',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 44 (tr. 11, 22)',
    difficulty: 'van_dung',
    prompt: 'Bài 44: Trong phép chia hai số tự nhiên có số bị chia là 1767, thương bằng 25 và số dư là số dư lớn nhất có thể. Tìm số chia.',
    expression: '(1767 + 1) : (25 + 1)',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '68', acceptedAnswers: iqIntAccepted(68) }],
    hints: {
      step1: 'Thêm 1 vào số bị chia được 1768; thương tăng thành 26.',
      step2: 'Số chia = 1768 : 26.',
      step3: 'Đáp số: 68.',
    },
    rubricGuide: 'Gọi số chia là p, số dư là p − 1 ⇒ 25 × p + p − 1 = 1767 ⇒ 26 × p = 1768 ⇒ p = 68.\nĐáp số: 68.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b45',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 45 (tr. 11, 22)',
    difficulty: 'co_ban',
    prompt: 'Bài 45: Mỗi xe tải có sức chở như nhau. Có 625 bao xi măng, 5 xe chở thì còn dư 15 bao. Hỏi nếu có 366 bao xi măng thì cần bao nhiêu xe như thế để chở hết?',
    expression: 'Mỗi xe chở: (625 − 15) : 5;  Số xe cần = 366 : sức chở 1 xe',
    steps: [{ label: 'Số xe cần chở (xe)', placeholder: 'Nhập số', displayAnswer: '3', acceptedAnswers: iqIntAccepted(3, 'xe') }],
    hints: {
      step1: 'Mỗi xe chở được số bao là: (625 − 15) : 5 = 122 (bao).',
      step2: 'Số xe để chở 366 bao là: 366 : 122.',
      step3: 'Đáp số: 3 xe.',
    },
    rubricGuide: 'Mỗi xe chở được: (625 − 15) : 5 = 122 (bao).\n366 bao cần số xe là: 366 : 122 = 3 (xe).\nĐáp số: 3 xe.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b46',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 46 (tr. 11, 22–23)',
    difficulty: 'van_dung',
    prompt: 'Bài 46: Trong phép chia hai số tự nhiên biết số bị chia là 584, thương bằng 12 và số dư là số dư lớn nhất có thể. Tìm số chia.',
    expression: '(584 + 1) : (12 + 1)',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '45', acceptedAnswers: iqIntAccepted(45) }],
    hints: {
      step1: 'Thêm 1 vào số bị chia được 585; thương tăng thành 13.',
      step2: 'Số chia = 585 : 13.',
      step3: 'Đáp số: 45.',
    },
    rubricGuide: 'Gọi số chia là p, số dư là p − 1 ⇒ 13 × p = 584 + 1 = 585 ⇒ p = 45.\nĐáp số: 45.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b47',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 47 (tr. 11, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 47: Tìm một số biết số đó chia cho 35 được thương là 16 và số dư là 32.',
    expression: '16 × 35 + 32',
    steps: [{ label: 'Số cần tìm là', placeholder: 'Nhập số', displayAnswer: '592', acceptedAnswers: iqIntAccepted(592) }],
    hints: {
      step1: 'Số bị chia = Thương × Số chia + Số dư.',
      step2: 'Tính 16 × 35 + 32 = 560 + 32.',
      step3: 'Đáp số: 592.',
    },
    rubricGuide: 'Số đó là: 16 × 35 + 32 = 592.\nĐáp số: 592.',
  }),

  iqMc({
    id: 'toan_iq_cd12_b48',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 48 (tr. 11, 23)',
    difficulty: 'van_dung',
    prompt: 'Bài 48: Tìm số nhỏ nhất có 4 chữ số mà khi đem số đó chia cho 1004 thì được số dư là số dư lớn nhất có thể.',
    options: ['1001', '1003', '1023', '2007'],
    correctIndex: 1,
    explanation: 'Số dư lớn nhất khi chia cho 1004 là 1003. Vì 1003 có 4 chữ số và 1003 : 1004 = 0 dư 1003 nên số nhỏ nhất thỏa mãn là 1003.',
    hints: {
      step1: 'Số dư lớn nhất khi chia cho 1004 là 1004 − 1 = 1003.',
      step2: '1003 đã là số có 4 chữ số (ứng với thương bằng 0).',
      step3: 'Chọn đáp án B (1003).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd12_b49',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 49 (tr. 11, 23)',
    difficulty: 'van_dung',
    prompt: 'Bài 49: Tìm số nhỏ nhất có 4 chữ số mà khi đem số đó chia cho 675 thì được số dư là số dư lớn nhất có thể.',
    options: ['2349', '1349', '1674', '2674'],
    correctIndex: 1,
    explanation: 'Số dư lớn nhất khi chia cho 675 là 674. Để có 4 chữ số và nhỏ nhất, chọn thương bằng 1: 675 × 1 + 674 = 1349.',
    hints: {
      step1: 'Số dư lớn nhất là 675 − 1 = 674 (mới có 3 chữ số).',
      step2: 'Thử thương nhỏ nhất bằng 1: 675 × 1 + 674 = 1349.',
      step3: 'Chọn đáp án B (1349).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd12_b50',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 50 (tr. 12, 23)',
    difficulty: 'van_dung',
    prompt: 'Bài 50: Chọn số chẵn nhỏ nhất có 4 chữ số mà khi đem số đó chia cho 939 thì được số dư là số dư lớn nhất có thể.',
    options: ['1024', '1002', '2816', '2618'],
    correctIndex: 2,
    explanation: 'Số dư lớn nhất khi chia cho 939 là 938. Thử lần lượt thương k = 1 ⇒ 939 × 1 + 938 = 1877 (lẻ); k = 2 ⇒ 939 × 2 + 938 = 2816 (chẵn, có 4 chữ số).',
    hints: {
      step1: 'Số có dạng 939 × k + 938 = 939 × (k + 1) − 1.',
      step2: 'Với k = 1 được 1877 (số lẻ); với k = 2 được 2816 (số chẵn).',
      step3: 'Chọn đáp án C (2816).',
    },
  }),

  iqMc({
    id: 'toan_iq_cd12_b51',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 51 (tr. 12, 23)',
    difficulty: 'van_dung',
    prompt: 'Bài 51: Trong các phương án sau, số lẻ nhỏ nhất có 4 chữ số mà khi chia cho 399 được số dư lớn nhất có thể là số nào?',
    options: ['1001', '1023', '1355', '1595'],
    correctIndex: 3,
    explanation: 'Số dư lớn nhất khi chia cho 399 là 398. Các số có 4 chữ số thỏa mãn có dạng 399 × k + 398: k = 2 → 1196 (chẵn); k = 3 → 1595 (lẻ). Trong 4 phương án chỉ có 1595 chia 399 dư 398.',
    hints: {
      step1: 'Số dư lớn nhất khi chia cho 399 là 398.',
      step2: 'Thử k = 2: 399 × 2 + 398 = 1196 (chẵn); thử k = 3: 399 × 3 + 398 = 1595 (lẻ).',
      step3: 'Chọn đáp án D (1595).',
    },
  }),

  iqFill({
    id: 'toan_iq_cd12_b52',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 52 (tr. 12, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 52: Tìm số bị chia nhỏ nhất có thương là 123 và số chia là 6.',
    expression: '123 × 6',
    steps: [{ label: 'Số bị chia đó là', placeholder: 'Nhập số', displayAnswer: '738', acceptedAnswers: iqIntAccepted(738) }],
    hints: {
      step1: 'Số bị chia nhỏ nhất ứng với số dư bằng 0.',
      step2: 'Tính 123 × 6.',
      step3: 'Đáp số: 738.',
    },
    rubricGuide: 'Số bị chia nhỏ nhất là: 123 × 6 = 738.\nĐáp số: 738.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b53',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 53 (tr. 12, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 53: Tìm số bị chia nhỏ nhất có thương là 123 và số dư là 6.',
    expression: 'Số chia nhỏ nhất = 6 + 1 = 7;  Số bị chia = 123 × 7 + 6',
    steps: [{ label: 'Số bị chia đó là', placeholder: 'Nhập số', displayAnswer: '867', acceptedAnswers: iqIntAccepted(867) }],
    hints: {
      step1: 'Số dư là 6 nên số chia nhỏ nhất là 7.',
      step2: 'Tính 123 × 7 + 6.',
      step3: 'Đáp số: 867.',
    },
    rubricGuide: 'Số chia nhỏ nhất là 7.\nSố bị chia là: 123 × 7 + 6 = 867.\nĐáp số: 867.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b54',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 54 (tr. 12, 23)',
    difficulty: 'van_dung',
    prompt: 'Bài 54: Thương của 2 số gấp 4 lần số chia và bằng 1/7 số bị chia. Tìm thương của 2 số đó.',
    expression: 'Thương = 1/7 số bị chia ⇒ Số chia = 7;  Thương = 7 × 4',
    steps: [{ label: 'Thương của 2 số là', placeholder: 'Nhập số', displayAnswer: '28', acceptedAnswers: iqIntAccepted(28) }],
    hints: {
      step1: 'Thương bằng 1/7 số bị chia nên số chia bằng 7.',
      step2: 'Thương gấp 4 lần số chia nên thương = 7 × 4.',
      step3: 'Đáp số: 28.',
    },
    rubricGuide: 'Thương bằng 1/7 số bị chia nên số chia là 7.\nThương là: 7 × 4 = 28.\nĐáp số: 28.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b55',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 55 (tr. 12, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 55: Một phép chia có số chia bằng 34, thương bằng 235 và số dư là số dư lớn nhất có thể. Tìm số bị chia.',
    expression: '235 × 34 + 33',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '8023', acceptedAnswers: iqIntAccepted(8023) }],
    hints: {
      step1: 'Số dư lớn nhất là 34 − 1 = 33.',
      step2: 'Tính 235 × 34 + 33.',
      step3: 'Đáp số: 8023.',
    },
    rubricGuide: 'Số bị chia là: 235 × 34 + 33 = 8023.\nĐáp số: 8023.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b56',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 56 (tr. 12, 23)',
    difficulty: 'co_ban',
    prompt: 'Bài 56: Tìm số bị chia của phép chia có thương là 1105, số dư là 17 và số dư đó là số dư lớn nhất.',
    expression: 'Số chia = 17 + 1 = 18;  1105 × 18 + 17',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '19907', acceptedAnswers: iqIntAccepted(19907) }],
    hints: {
      step1: 'Số chia là 17 + 1 = 18.',
      step2: 'Tính 1105 × 18 + 17.',
      step3: 'Đáp số: 19 907.',
    },
    rubricGuide: 'Số chia là 18.\nSố bị chia là: 1105 × 18 + 17 = 19 907.\nĐáp số: 19 907.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b57',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 57 (tr. 12, 23–24)',
    difficulty: 'nang_cao',
    image: 'cd12_b57_chia_an.svg',
    imageCaption: 'Phép chia ẩn chữ số **** : ** = 315 có bước trừ cuối là ** − 85 = 06',
    prompt: 'Bài 57: Quan sát phép chia ẩn chữ số trong hình vẽ và tìm số bị chia của phép chia đó.',
    expression: 'Số chia = 85 : 5 = 17;  Số bị chia = 315 × 17 + 6',
    steps: [{ label: 'Số bị chia của phép chia là', placeholder: 'Nhập số có 4 chữ số', displayAnswer: '5361', acceptedAnswers: iqIntAccepted(5361) }],
    hints: {
      step1: 'Tích riêng của chữ số 5 (hàng đơn vị ở thương 315) với số chia bằng 85.',
      step2: 'Suy ra số chia là 85 : 5 = 17; số dư cuối cùng là 6.',
      step3: 'Số bị chia là 315 × 17 + 6 = 5361.',
    },
    rubricGuide: 'Số chia của phép chia là: 85 : 5 = 17.\nSố bị chia của phép chia là: 315 × 17 + 6 = 5361.\nĐáp số: 5361.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b58',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 58 (tr. 12, 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 58: Trong một phép chia hết, 9 chia cho mấy để được:\na) Thương lớn nhất?\nb) Thương bé nhất?',
    expression: '9 : 1 = 9 (lớn nhất)   |   9 : 9 = 1 (bé nhất)',
    steps: [
      { label: 'a) Để thương lớn nhất, 9 chia cho', placeholder: 'Nhập số', displayAnswer: '1', acceptedAnswers: iqIntAccepted(1) },
      { label: 'b) Để thương bé nhất, 9 chia cho', placeholder: 'Nhập số', displayAnswer: '9', acceptedAnswers: iqIntAccepted(9) },
    ],
    hints: {
      step1: 'Số chia càng nhỏ thì thương càng lớn; số chia càng lớn thì thương càng nhỏ.',
      step2: 'Các ước của 9 là 1; 3; 9.',
      step3: 'a) 1 (thương 9); b) 9 (thương 1).',
    },
    rubricGuide: 'a) 9 chia cho 1 được thương lớn nhất là 9.\nb) 9 chia cho 9 được thương bé nhất là 1.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b59',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 59 (tr. 12, 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 59: Tìm một số biết nếu chia số đó cho 48 thì được thương là 274 và số dư là 27.',
    expression: '48 × 274 + 27',
    steps: [{ label: 'Số cần tìm là', placeholder: 'Nhập số', displayAnswer: '13179', acceptedAnswers: iqIntAccepted(13179) }],
    hints: {
      step1: 'Số bị chia = 48 × 274 + 27.',
      step2: '48 × 274 = 13 152; 13 152 + 27 = 13 179.',
      step3: 'Đáp số: 13 179.',
    },
    rubricGuide: 'Số đó là: 48 × 274 + 27 = 13 179.\nĐáp số: 13 179.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b60',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 60 (tr. 12; đáp án in trùng số 59 tr. 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 60: Trong một phép chia có số chia bằng 59, thương bằng 47 và số dư là số dư lớn nhất có thể. Tìm số bị chia.',
    expression: 'Số dư = 58;  47 × 59 + 58',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '2831', acceptedAnswers: iqIntAccepted(2831) }],
    hints: {
      step1: 'Số dư lớn nhất là 59 − 1 = 58.',
      step2: 'Tính 47 × 59 + 58.',
      step3: 'Đáp số: 2831.',
    },
    rubricGuide: 'Số dư là: 59 − 1 = 58.\nSố bị chia là: 47 × 59 + 58 = 2831.\nĐáp số: 2831.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b61',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 61 (tr. 12; đáp án in tại mục 60 tr. 24)',
    difficulty: 'co_ban',
    prompt: 'Bài 61: Tìm một số biết rằng nếu đem số đó chia cho 74 thì được thương là 205 và số dư là số dư lớn nhất.',
    expression: 'Số dư = 73;  74 × 205 + 73',
    steps: [{ label: 'Số cần tìm là', placeholder: 'Nhập số', displayAnswer: '15243', acceptedAnswers: iqIntAccepted(15243) }],
    hints: {
      step1: 'Số dư lớn nhất là 74 − 1 = 73.',
      step2: 'Tính 74 × 205 + 73.',
      step3: 'Đáp số: 15 243.',
    },
    rubricGuide: 'Số dư là: 74 − 1 = 73.\nSố cần tìm là: 74 × 205 + 73 = 15 243.\nĐáp số: 15 243.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b62',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 62 (tr. 12; đáp án in tại mục 61 tr. 24)',
    difficulty: 'van_dung',
    prompt: 'Bài 62: Tìm số bị chia của một phép chia biết thương gấp 24 lần số chia và có số dư lớn nhất là 78.',
    expression: 'Số chia = 78 + 1 = 79;  Thương = 24 × 79;  Số bị chia = Thương × 79 + 78',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '149862', acceptedAnswers: iqIntAccepted(149862) }],
    hints: {
      step1: 'Số dư lớn nhất là 78 ⇒ Số chia là 78 + 1 = 79.',
      step2: 'Thương gấp 24 lần số chia ⇒ Thương là 24 × 79 = 1896.',
      step3: 'Số bị chia là 1896 × 79 + 78 = 149 862.',
    },
    rubricGuide:
      'Số chia là: 78 + 1 = 79.\nThương là: 24 × 79 = 1896.\nSố bị chia là: 1896 × 79 + 78 = 149 862.\n(Lưu ý hiệu đính: tài liệu gốc mục 61 tr. 24 tính nhầm 79 × 24 + 78 = 1974 như thể thương bằng 24; theo đúng đề "thương gấp 24 lần số chia" thì kết quả chính xác là 149 862.)\nĐáp số: 149 862.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b63',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 63 (tr. 12; đáp án in tại mục 62 tr. 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 63: Một phép chia có thương bằng 258 và số dư lớn nhất có thể có là 36. Tìm số bị chia.',
    expression: 'Số chia = 36 + 1 = 37;  258 × 37 + 36',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '9582', acceptedAnswers: iqIntAccepted(9582) }],
    hints: {
      step1: 'Số chia là 36 + 1 = 37.',
      step2: 'Tính 258 × 37 + 36.',
      step3: 'Đáp số: 9582.',
    },
    rubricGuide: 'Số chia là: 36 + 1 = 37.\nSố bị chia là: 258 × 37 + 36 = 9582.\nĐáp số: 9582.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b64',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 64 (tr. 13; đáp án in tại mục 63 tr. 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 64: Tìm một số biết rằng nếu đem số đó chia cho 68 thì được thương bằng số dư và số dư là số dư lớn nhất có thể.',
    expression: 'Thương = Số dư = 67;  68 × 67 + 67',
    steps: [{ label: 'Số cần tìm là', placeholder: 'Nhập số', displayAnswer: '4623', acceptedAnswers: iqIntAccepted(4623) }],
    hints: {
      step1: 'Số dư lớn nhất là 68 − 1 = 67, nên thương cũng bằng 67.',
      step2: 'Tính 68 × 67 + 67 = 69 × 67.',
      step3: 'Đáp số: 4623.',
    },
    rubricGuide: 'Thương và số dư đều bằng: 68 − 1 = 67.\nSố cần tìm là: 68 × 67 + 67 = 4623.\nĐáp số: 4623.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b65',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 65 (tr. 13; đáp án in tại mục 64 tr. 25)',
    difficulty: 'co_ban',
    prompt: 'Bài 65: Tìm số bị chia bé nhất và số chia bé nhất để phép chia có thương bằng 125 và số dư bằng 47.',
    expression: 'Số chia bé nhất = 47 + 1 = 48;  Số bị chia bé nhất = 48 × 125 + 47',
    steps: [
      { label: 'Số bị chia bé nhất là', placeholder: 'Nhập số', displayAnswer: '6047', acceptedAnswers: iqIntAccepted(6047) },
      { label: 'Số chia bé nhất là', placeholder: 'Nhập số', displayAnswer: '48', acceptedAnswers: iqIntAccepted(48) },
    ],
    hints: {
      step1: 'Số dư là 47 nên số chia bé nhất là 48.',
      step2: 'Số bị chia bé nhất là 48 × 125 + 47 = 6000 + 47.',
      step3: 'Số bị chia: 6047; số chia: 48.',
    },
    rubricGuide: 'Số chia bé nhất là: 47 + 1 = 48.\nSố bị chia bé nhất là: 48 × 125 + 47 = 6047.\nĐáp số: Số bị chia 6047; số chia 48.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b66',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 66 (tr. 13; đáp án in tại mục 65 tr. 25)',
    difficulty: 'van_dung',
    prompt: 'Bài 66: Một số tự nhiên chia cho 45 được thương là 36 và dư 25. Nếu lấy số đó chia cho 27 thì được thương bằng bao nhiêu và số dư bằng bao nhiêu?',
    expression: 'Số đó = 45 × 36 + 25 = 1645;  1645 : 27',
    steps: [
      { label: 'Thương mới là', placeholder: 'Nhập thương', displayAnswer: '60', acceptedAnswers: iqIntAccepted(60) },
      { label: 'Số dư mới là', placeholder: 'Nhập số dư', displayAnswer: '25', acceptedAnswers: iqIntAccepted(25) },
    ],
    hints: {
      step1: 'Tìm số tự nhiên đó: 45 × 36 + 25 = 1645.',
      step2: 'Chia 1645 cho 27: 1645 = 27 × 60 + 25.',
      step3: 'Thương 60, số dư 25.',
    },
    rubricGuide: 'Số tự nhiên đó là: 45 × 36 + 25 = 1645.\n1645 : 27 = 60 dư 25.\nĐáp số: Thương 60; số dư 25.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b67',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 67 (tr. 13; đáp án in tại mục 66 tr. 25)',
    difficulty: 'van_dung',
    prompt: 'Bài 67: Một số tự nhiên chia cho 38 được thương là 75 và số dư là số dư lớn nhất. Nếu lấy số đó chia cho 46 thì được thương bằng bao nhiêu và số dư bằng bao nhiêu?',
    expression: 'Số đó = 38 × 75 + 37 = 2887;  2887 : 46',
    steps: [
      { label: 'Thương mới là', placeholder: 'Nhập thương', displayAnswer: '62', acceptedAnswers: iqIntAccepted(62) },
      { label: 'Số dư mới là', placeholder: 'Nhập số dư', displayAnswer: '35', acceptedAnswers: iqIntAccepted(35) },
    ],
    hints: {
      step1: 'Số dư lớn nhất là 37 ⇒ Số tự nhiên đó là 38 × 75 + 37 = 2887.',
      step2: 'Chia 2887 cho 46: 46 × 62 = 2852; 2887 − 2852 = 35.',
      step3: 'Thương 62, số dư 35.',
    },
    rubricGuide: 'Số dư là 37 ⇒ Số tự nhiên đó là: 38 × 75 + 37 = 2887.\n2887 : 46 = 62 dư 35.\nĐáp số: Thương 62; số dư 35.',
  }),

  iqMc({
    id: 'toan_iq_cd12_b68',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 68 (tr. 13; đáp án in tại mục 67 tr. 25–26)',
    difficulty: 'co_ban',
    prompt: 'Bài 68: Một phép chia có số chia bằng 57, số dư bằng 24. Hỏi phải bớt ở số bị chia ít nhất bao nhiêu đơn vị để được phép chia hết, và khi đó thương thay đổi thế nào?',
    options: [
      'Bớt ít nhất 24 đơn vị, thương không thay đổi',
      'Bớt ít nhất 24 đơn vị, thương giảm 1 đơn vị',
      'Bớt ít nhất 33 đơn vị, thương không thay đổi',
      'Bớt ít nhất 33 đơn vị, thương tăng 1 đơn vị',
    ],
    correctIndex: 0,
    explanation: 'Bớt ở số bị chia ít nhất đúng bằng số dư (24 đơn vị) thì phép chia trở thành phép chia hết và thương giữ nguyên.',
    hints: {
      step1: 'Để chia hết bằng cách bớt đi ít nhất, ta bớt đúng phần dư.',
      step2: 'Phần thương nguyên không đổi.',
      step3: 'Bớt ít nhất 24 đơn vị, thương không thay đổi.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd12_b69',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 69 (tr. 13; đáp án in tại mục 68 tr. 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 69: Một phép chia có số chia bằng 48, số dư bằng 23. Hỏi phải thêm vào số bị chia ít nhất bao nhiêu đơn vị để được phép chia hết, và khi đó thương thay đổi thế nào?',
    options: [
      'Thêm ít nhất 25 đơn vị, thương tăng 1 đơn vị',
      'Thêm ít nhất 25 đơn vị, thương không thay đổi',
      'Thêm ít nhất 23 đơn vị, thương tăng 1 đơn vị',
      'Thêm ít nhất 48 đơn vị, thương tăng 1 đơn vị',
    ],
    correctIndex: 0,
    explanation: 'Phải thêm vào số bị chia ít nhất: 48 − 23 = 25 (đơn vị). Khi đó số dư cộng thêm đúng bằng số chia nên thương tăng thêm 1 đơn vị.',
    hints: {
      step1: 'Số đơn vị cần thêm ít nhất = Số chia − Số dư = 48 − 23 = 25.',
      step2: 'Phần dư đủ thêm một lần số chia nữa nên thương tăng 1 đơn vị.',
      step3: 'Thêm ít nhất 25 đơn vị, thương tăng 1 đơn vị.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd12_b70',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 70 (tr. 13; đáp án in tại mục 69 tr. 26)',
    difficulty: 'van_dung',
    prompt: 'Bài 70: Một phép chia có số chia bằng 7, số dư bằng 4. Hỏi phải thêm vào số bị chia ít nhất bao nhiêu đơn vị để được phép chia hết và thương tăng thêm 3 đơn vị?',
    expression: '7 × 3 − 4',
    steps: [{ label: 'Số đơn vị cần thêm ít nhất', placeholder: 'Nhập số', displayAnswer: '17', acceptedAnswers: iqIntAccepted(17, 'đơn vị') }],
    hints: {
      step1: 'Thêm 7 − 4 = 3 đơn vị để chia hết và thương tăng 1; thêm tiếp 7 × 2 = 14 để thương tăng thêm 2 nữa.',
      step2: 'Hoặc tính nhanh: 7 × 3 − 4.',
      step3: 'Đáp số: 17 đơn vị.',
    },
    rubricGuide: 'Phải thêm vào số bị chia ít nhất: 7 × 3 − 4 = 17 (đơn vị).\nĐáp số: 17 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b71',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 71 (tr. 13; đáp án in tại mục 70 tr. 26)',
    difficulty: 'van_dung',
    prompt: 'Bài 71: Một phép chia có số chia bằng 8, số dư bằng 5. Hỏi phải bớt ở số bị chia ít nhất bao nhiêu đơn vị để được phép chia hết và thương giảm đi 2 đơn vị?',
    expression: '8 × 2 + 5',
    steps: [{ label: 'Số đơn vị cần bớt ít nhất', placeholder: 'Nhập số', displayAnswer: '21', acceptedAnswers: iqIntAccepted(21, 'đơn vị') }],
    hints: {
      step1: 'Bớt 5 đơn vị để chia hết, rồi bớt thêm 8 × 2 = 16 đơn vị để thương giảm 2.',
      step2: 'Tính 8 × 2 + 5.',
      step3: 'Đáp số: 21 đơn vị.',
    },
    rubricGuide: 'Phải bớt ở số bị chia ít nhất: 8 × 2 + 5 = 21 (đơn vị).\nĐáp số: 21 đơn vị.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b72',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 72 (tr. 13; đáp án in tại mục 71 tr. 26)',
    difficulty: 'co_ban',
    prompt: 'Bài 72: Tìm một số biết rằng lấy 16 452 chia cho số đó được thương 45 và dư 27.',
    expression: '(16 452 − 27) : 45',
    steps: [{ label: 'Số cần tìm là', placeholder: 'Nhập số', displayAnswer: '365', acceptedAnswers: iqIntAccepted(365) }],
    hints: {
      step1: 'Số chia = (Số bị chia − Số dư) : Thương.',
      step2: 'Tính (16 452 − 27) : 45 = 16 425 : 45.',
      step3: 'Đáp số: 365.',
    },
    rubricGuide: 'Số đó là: (16 452 − 27) : 45 = 16 425 : 45 = 365.\nĐáp số: 365.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b73',
    lessonId: L2,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 73 (tr. 13; đáp án in tại mục 72 tr. 26)',
    difficulty: 'van_dung',
    prompt: 'Bài 73: Một phép chia có số bị chia bằng 44, thương bằng 8 và số dư là số dư lớn nhất có thể. Tìm số chia.',
    expression: '(44 + 1) : (8 + 1)',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5) }],
    hints: {
      step1: 'Thêm 1 vào số bị chia được 45; thương tăng thành 9.',
      step2: 'Số chia = 45 : 9.',
      step3: 'Đáp số: 5 (thử lại: 44 : 5 = 8 dư 4).',
    },
    rubricGuide: 'Gọi số chia là p thì số dư là p − 1 ⇒ 8 × p + p − 1 = 44 ⇒ 9 × p = 45 ⇒ p = 5.\nĐáp số: 5.',
  }),
];
