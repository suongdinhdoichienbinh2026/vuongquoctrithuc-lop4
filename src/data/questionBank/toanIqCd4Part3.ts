import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqWordProblem } from './toanIqHelpers';

const L7 = 'toan_iq_cd4_l7';
const L8_11 = 'toan_iq_cd4_l8_11';

export const TOAN_IQ_CD4_PART3_QUESTIONS: Question[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 7: XÓA ĐI MỘT SỐ CHỮ SỐ CỦA MỘT SỐ TỰ NHIÊN
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l7_m1_7',
    lessonId: L7,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 7 – Bài mẫu 1 → Bài mẫu 7 (trang 12–15)',
    difficulty: 'nang_cao',
    prompt: 'Loại 7 – Bài mẫu 1 đến Bài mẫu 7: Xóa đi một số chữ số của số tự nhiên (ở hàng trăm, hàng đơn vị hoặc hai chữ số cuối).',
    expression: 'Phân tích cấu tạo số để đưa về quan hệ chia hết hoặc phép chia có dư',
    steps: [
      {
        label: 'Bài 1: Số có 3 chữ số, khi xóa đi chữ số hàng trăm thì số đó giảm đi 17 lần (viết các số tìm được):',
        placeholder: 'VD: 425; 850',
        displayAnswer: '425; 850',
        acceptedAnswers: ['425; 850', '425 và 850', '425, 850', '850; 425'],
      },
      {
        label: 'Bài 2: Số có 3 chữ số, khi xóa đi chữ số hàng trăm thì số đó giảm đi 5 lần (viết các số tìm được):',
        placeholder: 'VD: 125; 250; 375',
        displayAnswer: '125; 250; 375',
        acceptedAnswers: ['125; 250; 375', '125, 250, 375', '125; 250 và 375'],
      },
      {
        label: 'Bài 3: Số có 3 chữ số, khi xóa đi chữ số hàng trăm thì số đó giảm đi 7 lần:',
        placeholder: 'Nhập số',
        displayAnswer: '350',
        acceptedAnswers: iqIntAccepted(350),
      },
      {
        label: 'Bài 4: Số có 3 chữ số, khi xóa đi chữ số 5 ở hàng đơn vị thì số đó giảm đi 779 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '865',
        acceptedAnswers: iqIntAccepted(865),
      },
      {
        label: 'Bài 5: Số có 4 chữ số, khi xóa đi chữ số hàng chục và hàng đơn vị thì số đó giảm đi 4455 đơn vị (viết các số tìm được):',
        placeholder: 'VD: 4499; 4500',
        displayAnswer: '4500; 4499',
        acceptedAnswers: ['4500; 4499', '4499; 4500', '4500 và 4499', '4499 và 4500', '4500, 4499'],
      },
      {
        label: 'Bài 6: Số có 3 chữ số, khi xóa đi chữ số 3 ở hàng đơn vị thì số đó giảm đi 705 đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '783',
        acceptedAnswers: iqIntAccepted(783),
      },
      {
        label: 'Bài 7: Số có 4 chữ số, khi xóa đi chữ số 5 ở tận cùng bên trái ta được số mới bằng 1/41 số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '5125',
        acceptedAnswers: iqIntAccepted(5125),
      },
    ],
    hints: {
      step1: 'Bài 1: 25 × a = 4 × bc ⇒ a ∈ {4; 8}. Bài 2: 25 × a = bc ⇒ a ∈ {1; 2; 3}. Bài 3: 100 × a = 6 × bc ⇒ c = 0, 5 × a = 3 × b ⇒ a = 3, b = 5.',
      step2: 'Bài 4: (779 − 5) : 9 = 86 ⇒ 865. Bài 5: 99 × ab + cd = 4455 = 99 × 45 + 0 = 99 × 44 + 99. Bài 6: (705 − 3) : 9 = 78 ⇒ 783. Bài 7: 5000 : 40 = 125 ⇒ 5125.',
      step3: 'Bài 1: 425; 850. Bài 2: 125; 250; 375. Bài 3: 350. Bài 4: 865. Bài 5: 4500; 4499. Bài 6: 783. Bài 7: 5125.',
    },
    rubricGuide:
      '• Bài 1: 100 × a = 16 × bc ⇒ 25 × a = 4 × bc ⇒ (a = 4, bc = 25) hoặc (a = 8, bc = 50) ⇒ 425; 850.\n• Bài 2: 100 × a = 4 × bc ⇒ 25 × a = bc ⇒ 125; 250; 375.\n• Bài 3: 100 × a = 6 × bc ⇒ c = 0 ⇒ 5 × a = 3 × b ⇒ a = 3, b = 5 ⇒ 350.\n• Bài 4: 9 × ab = 779 − 5 = 774 ⇒ ab = 86 ⇒ 865.\n• Bài 5: 99 × ab + cd = 4455 ⇒ 4455 = 99 × 45 + 0 = 99 × 44 + 99 ⇒ 4500; 4499.\n• Bài 6: 9 × ab = 705 − 3 = 702 ⇒ ab = 78 ⇒ 783.\n• Bài 7: 5abc = 41 × abc ⇒ 40 × abc = 5000 ⇒ abc = 125 ⇒ 5125.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l7_b1_5',
    lessonId: L7,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 7 – Bài tập tự luyện 1 → 5 (trang 15, 43–45)',
    difficulty: 'van_dung',
    prompt: 'Loại 7 – Bài 1 đến Bài 5: Tìm hai số khi biết tổng, hiệu hoặc trung bình cộng và điều kiện xóa chữ số.',
    expression: 'Xóa chữ số ở hàng cao nhất làm giảm đi đúng giá trị của hàng đó',
    steps: [
      {
        label: 'Bài 1: Trung bình cộng 2 số bằng 86; xóa chữ số 1 bên trái số thứ nhất được số thứ hai (viết: số thứ nhất; số thứ hai):',
        placeholder: 'VD: 136; 36',
        displayAnswer: '136; 36',
        acceptedAnswers: ['136; 36', '36; 136', '136 và 36', '136, 36'],
      },
      {
        label: 'Bài 2: Hiệu hai số bằng 81; xóa chữ số 9 ở hàng đơn vị của số lớn được số bé. Tổng của hai số đó là:',
        placeholder: 'Nhập tổng',
        displayAnswer: '97',
        acceptedAnswers: iqIntAccepted(97),
      },
      {
        label: 'Bài 3: Trung bình cộng 2 số là 304; xóa chữ số 5 bên trái số thứ nhất được số thứ hai (viết: số thứ nhất; số thứ hai):',
        placeholder: 'VD: 554; 54',
        displayAnswer: '554; 54',
        acceptedAnswers: ['554; 54', '54; 554', '554 và 54', '554, 54'],
      },
      {
        label: 'Bài 4: Xóa chữ số 8 ở hàng trăm của số lớn được số bé; tổng hai số là 928. Tìm hai số (số bé; số lớn):',
        placeholder: 'VD: 64; 864',
        displayAnswer: '64; 864',
        acceptedAnswers: ['64; 864', '864; 64', '64 và 864', '864 và 64', '64, 864'],
      },
      {
        label: 'Bài 5: Tổng hai số bằng 6788; xóa chữ số 6 ở hàng cao nhất của số lớn được số bé. Tìm hai số (số bé; số lớn):',
        placeholder: 'VD: 394; 6394',
        displayAnswer: '394; 6394',
        acceptedAnswers: ['394; 6394', '6394; 394', '394 và 6394', '6394 và 394', '394, 6394'],
      },
    ],
    hints: {
      step1: 'Bài 1: Tổng = 86 × 2 = 172; hiệu = 100. Bài 2: 9 × a = 81 − 9 = 72 ⇒ a = 8, số lớn 89 ⇒ tổng 8 + 89 = 97.',
      step2: 'Bài 3: Tổng = 304 × 2 = 608; hiệu = 500. Bài 4: (928 − 800) : 2 = 64. Bài 5: (6788 − 6000) : 2 = 394.',
      step3: 'Bài 1: 136; 36. Bài 2: 97. Bài 3: 554; 54. Bài 4: 64; 864. Bài 5: 394; 6394.',
    },
    rubricGuide:
      '• Bài 1: Tổng = 172; số thứ hai = (172 − 100) : 2 = 36; số thứ nhất = 136.\n• Bài 2: a9 − a = 81 ⇒ 9 × a = 72 ⇒ a = 8 ⇒ hai số là 8 và 89; tổng = 97.\n• Bài 3: Tổng = 608; số thứ hai = (608 − 500) : 2 = 54; số thứ nhất = 554.\n• Bài 4: Số bé = (928 − 800) : 2 = 64; số lớn = 864.\n• Bài 5: Số bé = (6788 − 6000) : 2 = 394; số lớn = 6394.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l7_b6_10',
    lessonId: L7,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 7 – Bài tập tự luyện 6 → 10 (trang 15, 45–48)',
    difficulty: 'van_dung',
    prompt: 'Loại 7 – Bài 6 đến Bài 10: Tìm số lớn và số bé biết tổng và chữ số bị xóa ở hàng cao nhất.',
    expression: 'Xóa chữ số hàng nghìn k thì số lớn hơn số bé k × 1000 đơn vị',
    steps: [
      {
        label: 'Bài 6: Tổng 2 số bằng 2420; xóa chữ số 1 ở hàng cao nhất của số lớn được số bé (viết: số lớn; số bé):',
        placeholder: 'VD: 1710; 710',
        displayAnswer: '1710; 710',
        acceptedAnswers: ['1710; 710', '710; 1710', '1710 và 710', '1710, 710'],
      },
      {
        label: 'Bài 7: Tổng 2 số là 1468; xóa chữ số 1 ở hàng cao nhất của số lớn được số bé (viết: số lớn; số bé):',
        placeholder: 'VD: 1234; 234',
        displayAnswer: '1234; 234',
        acceptedAnswers: ['1234; 234', '234; 1234', '1234 và 234', '1234, 234'],
      },
      {
        label: 'Bài 8: Tổng 2 số là 5132; xóa chữ số 5 ở hàng cao nhất của số lớn được số bé (viết: số lớn; số bé):',
        placeholder: 'VD: 5066; 66',
        displayAnswer: '5066; 66',
        acceptedAnswers: ['5066; 66', '66; 5066', '5066 và 66', '5066, 66'],
      },
      {
        label: 'Bài 9: Tổng 2 số là 2460; xóa chữ số 1 ở hàng cao nhất của số lớn được số bé (viết: số lớn; số bé):',
        placeholder: 'VD: 1730; 730',
        displayAnswer: '1730; 730',
        acceptedAnswers: ['1730; 730', '730; 1730', '1730 và 730', '1730, 730'],
      },
      {
        label: 'Bài 10: Tổng 2 số bằng 1846; xóa chữ số 1 ở hàng cao nhất của số lớn được số bé (viết: số lớn; số bé):',
        placeholder: 'VD: 1423; 423',
        displayAnswer: '1423; 423',
        acceptedAnswers: ['1423; 423', '423; 1423', '1423 và 423', '1423, 423'],
      },
    ],
    hints: {
      step1: 'Bài 6, 7, 9, 10: Số lớn hơn số bé 1000 đơn vị; Bài 8: Số lớn hơn số bé 5000 đơn vị.',
      step2: 'Số bé = (Tổng − Hiệu) : 2; Số lớn = Số bé + Hiệu.',
      step3: 'Bài 6: 1710; 710. Bài 7: 1234; 234. Bài 8: 5066; 66. Bài 9: 1730; 730. Bài 10: 1423; 423.',
    },
    rubricGuide:
      '• Bài 6: Số bé = (2420 − 1000) : 2 = 710; số lớn = 1710.\n• Bài 7: Số bé = (1468 − 1000) : 2 = 234; số lớn = 1234.\n• Bài 8: Số bé = (5132 − 5000) : 2 = 66; số lớn = 5066.\n• Bài 9: Số bé = (2460 − 1000) : 2 = 730; số lớn = 1730.\n• Bài 10: Số bé = (1846 − 1000) : 2 = 423; số lớn = 1423.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l7_b11_15',
    lessonId: L7,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 7 – Bài tập tự luyện 11 → 15 (trang 15–16, 48–50)',
    difficulty: 'van_dung',
    prompt: 'Loại 7 – Bài 11 đến Bài 15: Tìm số lớn hoặc số bé khi xóa chữ số hàng trăm của số lớn.',
    expression: 'Xóa chữ số hàng trăm k làm số lớn giảm k × 100 đơn vị',
    steps: [
      {
        label: 'Bài 11: Tổng hai số là 788; xóa chữ số 7 ở hàng trăm của số lớn được số bé. Tìm số lớn:',
        placeholder: 'Nhập số lớn',
        displayAnswer: '744',
        acceptedAnswers: iqIntAccepted(744),
      },
      {
        label: 'Bài 12: Tổng hai số là 456; xóa chữ số 3 ở hàng trăm của số lớn được số bé. Tìm số lớn:',
        placeholder: 'Nhập số lớn',
        displayAnswer: '378',
        acceptedAnswers: iqIntAccepted(378),
      },
      {
        label: 'Bài 13: Tổng 2 số là 678; xóa chữ số 5 ở hàng trăm của số lớn được số bé. Tìm số bé:',
        placeholder: 'Nhập số bé',
        displayAnswer: '89',
        acceptedAnswers: iqIntAccepted(89),
      },
      {
        label: 'Bài 14: Tổng hai số là 568; xóa chữ số 5 ở hàng trăm của số lớn được số bé. Tìm số lớn:',
        placeholder: 'Nhập số lớn',
        displayAnswer: '534',
        acceptedAnswers: iqIntAccepted(534),
      },
      {
        label: 'Bài 15: Tổng hai số là 568; xóa chữ số 4 ở hàng trăm của số lớn được số bé. Tìm số lớn:',
        placeholder: 'Nhập số lớn',
        displayAnswer: '484',
        acceptedAnswers: iqIntAccepted(484),
      },
    ],
    hints: {
      step1: 'Bài 11–15 đều có hiệu là giá trị chữ số hàng trăm bị xóa (700; 300; 500; 500; 400).',
      step2: 'Chú ý yêu cầu mỗi câu: Bài 13 hỏi số bé; các bài 11, 12, 14, 15 hỏi số lớn.',
      step3: 'Bài 11: 744; Bài 12: 378; Bài 13: 89; Bài 14: 534; Bài 15: 484.',
    },
    rubricGuide:
      '• Bài 11: Số bé = (788 − 700) : 2 = 44 ⇒ số lớn = 744.\n• Bài 12: Số bé = (456 − 300) : 2 = 78 ⇒ số lớn = 378.\n• Bài 13: Số bé = (678 − 500) : 2 = 89 (số lớn là 589). (Lưu ý: bản in PDF trang 48–49 dán nhầm lời giải của Bài 5 với tổng 6788; đáp án đúng theo đề bài là 89).\n• Bài 14: Số bé = (568 − 500) : 2 = 34 ⇒ số lớn = 534.\n• Bài 15: Số bé = (568 − 400) : 2 = 84 ⇒ số lớn = 484.',
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 8: CÁC BÀI TOÁN VỀ SỐ TỰ NHIÊN VÀ TỔNG CÁC CHỮ SỐ CỦA NÓ
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l8_b1_6',
    lessonId: L8_11,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 8 – Bài 1 → Bài 6 (trang 16–18, 51)',
    difficulty: 'nang_cao',
    prompt: 'Loại 8 – Bài 1 đến Bài 6: Quan hệ giữa số tự nhiên và tổng (hoặc tích) các chữ số của nó.',
    expression: 'Phân tích ab = 10 × a + b; abc = 100 × a + 10 × b + c rồi rút gọn và chặn giá trị chữ số',
    steps: [
      {
        label: 'Bài 1 (mẫu): Tìm số tự nhiên có 2 chữ số gấp 5 lần tổng các chữ số của nó:',
        placeholder: 'Nhập số',
        displayAnswer: '45',
        acceptedAnswers: iqIntAccepted(45),
      },
      {
        label: 'Bài 2 (mẫu): Tìm các số tự nhiên có 2 chữ số gấp 7 lần tổng các chữ số của nó (cách nhau dấu chấm phẩy):',
        placeholder: 'VD: 21; 42; 63; 84',
        displayAnswer: '21; 42; 63; 84',
        acceptedAnswers: ['21; 42; 63; 84', '21, 42, 63, 84', '21;42;63;84'],
      },
      {
        label: 'Bài 3: Tìm số tự nhiên có 2 chữ số gấp 3 lần tổng các chữ số của nó:',
        placeholder: 'Nhập số',
        displayAnswer: '27',
        acceptedAnswers: iqIntAccepted(27),
      },
      {
        label: 'Bài 4 (mẫu): Tìm số tự nhiên có 3 chữ số gấp 11 lần tổng các chữ số của nó:',
        placeholder: 'Nhập số',
        displayAnswer: '198',
        acceptedAnswers: iqIntAccepted(198),
      },
      {
        label: 'Bài 5 (mẫu): Tìm số có 2 chữ số, biết tổng của số đó và các chữ số của nó bằng 80:',
        placeholder: 'Nhập số',
        displayAnswer: '67',
        acceptedAnswers: iqIntAccepted(67),
      },
      {
        label: 'Bài 6 (mẫu): Tìm số tự nhiên có 3 chữ số, biết tổng của số đó và 5 lần tích chữ số hàng chục với hàng đơn vị là 175:',
        placeholder: 'Nhập số',
        displayAnswer: '125',
        acceptedAnswers: iqIntAccepted(125),
      },
    ],
    hints: {
      step1: 'Bài 1: 5 × a = 4 × b ⇒ 45. Bài 2: a = 2 × b ⇒ 21; 42; 63; 84. Bài 3: 7 × a = 2 × b ⇒ 27.',
      step2: 'Bài 4: 89 × a = cb ⇒ a = 1, c = 8, b = 9 ⇒ 198. Bài 5: 11 × a + 2 × b = 80 ⇒ a = 6, b = 7. Bài 6: c = 5 ⇒ ab5 + 25 × b = 175 ⇒ b = 2, a = 1.',
      step3: 'Bài 1: 45; Bài 2: 21; 42; 63; 84; Bài 3: 27; Bài 4: 198; Bài 5: 67; Bài 6: 125.',
    },
    rubricGuide:
      '• Bài 1: 10a + b = 5a + 5b ⇒ 5a = 4b ⇒ a = 4, b = 5 ⇒ 45.\n• Bài 2: 10a + b = 7a + 7b ⇒ a = 2b ⇒ 21; 42; 63; 84.\n• Bài 3: 10a + b = 3a + 3b ⇒ 7a = 2b ⇒ a = 2, b = 7 ⇒ 27.\n• Bài 4: 100a + 10b + c = 11a + 11b + 11c ⇒ 89a = 10c + b = cb ⇒ a = 1, cb = 89 ⇒ b = 9, c = 8 ⇒ 198.\n• Bài 5: 11a + 2b = 80 ⇒ a = 6, b = 7 ⇒ 67.\n• Bài 6: abc + 5bc = 175 chia hết cho 5 ⇒ c = 5; ab5 + 25b = 175 chia hết cho 25 ⇒ b = 2 ⇒ a25 = 125 ⇒ 125.',
  }),

  iqWordProblem({
    id: 'toan_iq_cd4_l8_b7',
    lessonId: L8_11,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 8 – Bài 7 (trang 18, 51–52)',
    difficulty: 'nang_cao',
    prompt: 'Loại 8 – Bài 7: Giải bài toán về năm sinh và tổng các chữ số của năm sinh.',
    problemText:
      'Năm 1990 tuổi của một cầu thủ bóng đá bằng tổng các chữ số của năm sinh cầu thủ đó. Hỏi năm 1991, cầu thủ đó bao nhiêu tuổi?',
    steps: [
      {
        stepTitle: 'Bước 1: Lập phương trình và tìm năm sinh của cầu thủ',
        statementOptions: [
          'Gọi năm sinh là 19ab, ta có 1990 − 19ab = 1 + 9 + a + b ⇒ 11 × a + 2 × b = 80 nên năm sinh cầu thủ là:',
          'Gọi năm sinh là 19ab, ta có 1990 − 19ab = a + b nên năm sinh cầu thủ là:',
          'Năm sinh cầu thủ bằng 1990 trừ đi 19 nên năm sinh là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '1900 + 67',
        acceptedExpressions: ['1900 + 67', '1967'],
        displayResult: '1967',
        acceptedResults: iqIntAccepted(1967),
        unit: '',
      },
      {
        stepTitle: 'Bước 2: Tính tuổi cầu thủ đó vào năm 1991',
        statementOptions: [
          'Năm 1991, tuổi của cầu thủ đó là:',
          'Năm 1990, tuổi của cầu thủ đó là:',
          'Tổng năm sinh và năm 1991 là:',
        ],
        correctStatementIndex: 0,
        displayExpression: '1991 − 1967',
        acceptedExpressions: ['1991 − 1967', '1991 - 1967'],
        displayResult: '24',
        acceptedResults: iqIntAccepted(24, 'tuổi'),
        unit: 'tuổi',
      },
    ],
    displayFinalAnswer: '24',
    acceptedFinalAnswers: iqIntAccepted(24, 'tuổi'),
    finalAnswerUnit: 'tuổi',
    hints: {
      step1: 'Gọi năm sinh ở thế kỉ XX là 19ab (0 < a ≤ 9; 0 ≤ b ≤ 9).',
      step2: '1990 − 19ab = 1 + 9 + a + b ⇒ 90 − ab = 10 + a + b ⇒ 11 × a + 2 × b = 80 ⇒ a = 6, b = 7 ⇒ sinh năm 1967.',
      step3: 'Năm 1991 cầu thủ có số tuổi là: 1991 − 1967 = 24 (tuổi).',
    },
    rubricGuide:
      'Gọi năm sinh là 19ab. Ta có 1990 − 19ab = 1 + 9 + a + b ⇒ 90 − (10a + b) = 10 + a + b ⇒ 11a + 2b = 80 ⇒ a = 6, b = 7.\nCầu thủ sinh năm 1967. Năm 1991 tuổi của cầu thủ là: 1991 − 1967 = 24 (tuổi).',
  }),

  iqFill({
    id: 'toan_iq_cd4_l8_b8_11',
    lessonId: L8_11,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 8 – Bài 8 → Bài 11 (trang 18, 52–53)',
    difficulty: 'nang_cao',
    prompt: 'Loại 8 – Bài 8 đến Bài 11: Tìm số tự nhiên từ tổng các chữ số và phép chia có dư.',
    expression: 'Kết hợp điều kiện chặn chữ số và điều kiện số chia lớn hơn số dư',
    steps: [
      {
        label: 'Bài 8: Tìm số có 2 chữ số, biết tổng của số đó và các chữ số của nó bằng 102:',
        placeholder: 'Nhập số',
        displayAnswer: '87',
        acceptedAnswers: iqIntAccepted(87),
      },
      {
        label: 'Bài 9: Tìm số có 3 chữ số, biết tổng của số đó và các chữ số của nó bằng 190:',
        placeholder: 'Nhập số',
        displayAnswer: '176',
        acceptedAnswers: iqIntAccepted(176),
      },
      {
        label: 'Bài 10: Tìm số có 2 chữ số gấp 6 lần tổng các chữ số của nó:',
        placeholder: 'Nhập số',
        displayAnswer: '54',
        acceptedAnswers: iqIntAccepted(54),
      },
      {
        label: 'Bài 11: Tìm số tự nhiên có 2 chữ số, biết số đó chia cho tổng các chữ số của nó được 7 dư 9:',
        placeholder: 'Nhập số',
        displayAnswer: '93',
        acceptedAnswers: iqIntAccepted(93),
      },
    ],
    hints: {
      step1: 'Bài 8: 11 × a + 2 × b = 102 ⇒ a chẵn và 11 × a ≥ 84 ⇒ a = 8, b = 7. Bài 9: 101 × a + 11 × b + 2 × c = 190 ⇒ a = 1.',
      step2: 'Bài 10: 4 × a = 5 × b ⇒ a = 5, b = 4. Bài 11: ab = 7 × (a + b) + 9 với a + b > 9 ⇒ a = 2 × b + 3 và 2 < b ≤ 3 ⇒ b = 3, a = 9.',
      step3: 'Bài 8: 87; Bài 9: 176; Bài 10: 54; Bài 11: 93.',
    },
    rubricGuide:
      '• Bài 8: 11a + 2b = 102 ⇒ a chẵn và a ≥ 8 ⇒ a = 8, b = 7 ⇒ 87.\n• Bài 9: 101a + 11b + 2c = 190 ⇒ a = 1; 11b + 2c = 89 ⇒ b = 7, c = 6 ⇒ 176.\n• Bài 10: 10a + b = 6a + 6b ⇒ 4a = 5b ⇒ a = 5, b = 4 ⇒ 54.\n• Bài 11: ab = 7(a + b) + 9 (a + b > 9) ⇒ 3a = 6b + 9 ⇒ a = 2b + 3. Vì 2b + 3 ≤ 9 và 3b + 3 > 9 ⇒ b = 3, a = 9 ⇒ 93.',
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 9 & LOẠI 10: HIỆU CÁC CHỮ SỐ VÀ TÍCH CÁC CHỮ SỐ
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l9_10',
    lessonId: L8_11,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 9 (Bài 1 → 3) và Loại 10 (trang 18–19, 54)',
    difficulty: 'nang_cao',
    prompt: 'Loại 9 và Loại 10: Các bài toán về số tự nhiên với hiệu và tích các chữ số của nó.',
    expression: 'Phân tích cấu tạo số, sử dụng tính chẵn lẻ và dấu hiệu chia hết cho 5, 25',
    steps: [
      {
        label: 'Loại 9 – Bài 1 (mẫu): Số có 2 chữ số, viết thêm chữ số 1 vào bên phải và bên trái được số mới gấp 87 lần số cần tìm:',
        placeholder: 'Nhập số',
        displayAnswer: '13',
        acceptedAnswers: iqIntAccepted(13),
      },
      {
        label: 'Loại 9 – Bài 2: Số có 2 chữ số, lấy số đó chia cho hiệu chữ số hàng chục và hàng đơn vị được thương 26 dư 1:',
        placeholder: 'Nhập số',
        displayAnswer: '53',
        acceptedAnswers: iqIntAccepted(53),
      },
      {
        label: 'Loại 9 – Bài 3: Các số tự nhiên có 2 chữ số gấp 21 lần hiệu chữ số hàng chục và hàng đơn vị (cách nhau dấu chấm phẩy):',
        placeholder: 'VD: 21; 42; 63; 84',
        displayAnswer: '21; 42; 63; 84',
        acceptedAnswers: ['21; 42; 63; 84', '21, 42, 63, 84', '21;42;63;84'],
      },
      {
        label: 'Loại 10 – Bài mẫu: Tìm số có 3 chữ số, biết số đó gấp 5 lần tích các chữ số của nó:',
        placeholder: 'Nhập số',
        displayAnswer: '175',
        acceptedAnswers: iqIntAccepted(175),
      },
    ],
    hints: {
      step1: 'Loại 9 – Bài 2: 10 × a + b = 26 × (a − b) + 1 ⇒ 27 × b = 16 × a + 1 (a − b > 1) ⇒ thử b lẻ: b = 3 ⇒ 16 × a = 80 ⇒ a = 5 ⇒ 53.',
      step2: 'Loại 9 – Bài 3: 11 × a = 22 × b ⇒ a = 2 × b. Loại 10: abc = 5 × a × b × c ⇒ c = 5 ⇒ ab5 = 25 × a × b ⇒ b = 7 ⇒ a75 = 175 × a ⇒ a = 1.',
      step3: 'Loại 9: Bài 1 là 13; Bài 2 là 53; Bài 3 là 21; 42; 63; 84. Loại 10: 175.',
    },
    rubricGuide:
      '• Loại 9 – Bài 1: 1001 + 10 × ab = 87 × ab ⇒ ab = 1001 : 77 = 13.\n• Loại 9 – Bài 2: 10a + b = 26(a − b) + 1 (a − b > 1) ⇒ 27b = 16a + 1. Thử b lẻ ∈ {1; 3; 5; 7; 9}: chỉ có b = 3 ⇒ 16a + 1 = 81 ⇒ a = 5 ⇒ số cần tìm là 53 (kiểm tra: 53 : (5 − 3) = 53 : 2 = 26 dư 1). (Lưu ý: bản in PDF trang 54 trừ nhầm 26a − 10a thành 10a nên ra 83, không thỏa mãn vì 83 : (8 − 3) = 16 dư 3).\n• Loại 9 – Bài 3: 10a + b = 21(a − b) ⇒ 11a = 22b ⇒ a = 2b ⇒ 21; 42; 63; 84.\n• Loại 10: abc = 5 × a × b × c ⇒ c = 5 ⇒ ab5 = 25 × a × b chia hết cho 25 ⇒ b = 7 (b = 2 loại vì 50 × a chẵn còn a25 lẻ) ⇒ 100a + 75 = 175a ⇒ a = 1 ⇒ 175.',
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 11: TÍNH TỔNG CÁC SỐ LẬP ĐƯỢC TỪ ĐIỀU KIỆN CHO TRƯỚC
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l11_mau',
    lessonId: L8_11,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 11 – Bài mẫu 1, Bài mẫu 2 và Bài toán 3 (trang 20–21)',
    difficulty: 'nang_cao',
    prompt:
      'Loại 11 – Các bài mẫu 1, 2, 3: Quan sát bảng phân tích số lần xuất hiện ở từng hàng và tính tổng các số lập được.',
    expression: 'Tổng = (Tổng chữ số hàng trăm) × 100 + (Tổng chữ số hàng chục) × 10 + (Tổng chữ số hàng đơn vị)',
    image: 'cd4_l11_bang_0456.svg',
    imageCaption: 'Bảng phân tích số lần xuất hiện ở từng hàng cho Bài 1 (Loại 11): 0; 4; 5; 6',
    steps: [
      {
        label: 'Bài 1: Tính tổng các số có 3 chữ số khác nhau được lập từ 4 chữ số 0; 4; 5; 6:',
        placeholder: 'Nhập tổng',
        displayAnswer: '9660',
        acceptedAnswers: iqIntAccepted(9660),
      },
      {
        label: 'Bài 2: Tính tổng các số có 3 chữ số khác nhau được lập từ 4 chữ số 2; 3; 5; 6:',
        placeholder: 'Nhập tổng',
        displayAnswer: '10 656',
        acceptedAnswers: iqIntAccepted(10656),
      },
      {
        label: 'Bài toán 3: Tính tổng các số có 3 chữ số (có thể lặp chữ số) được lập từ 3 chữ số 2; 3; 5:',
        placeholder: 'Nhập tổng',
        displayAnswer: '9990',
        acceptedAnswers: iqIntAccepted(9990),
      },
    ],
    hints: {
      step1: 'Bài 1 (có chữ số 0): mỗi chữ số 4, 5, 6 xuất hiện 6 lần ở hàng trăm và 4 lần ở mỗi hàng chục, đơn vị.',
      step2: 'Bài 2 (không có 0): có 24 số, mỗi chữ số 2, 3, 5, 6 xuất hiện 6 lần ở mỗi hàng. Bài 3: có 27 số, mỗi chữ số 2, 3, 5 xuất hiện 9 lần ở mỗi hàng.',
      step3: 'Bài 1: 9660; Bài 2: 10 656; Bài toán 3: 9990.',
    },
    rubricGuide:
      '• Bài 1: Tổng hàng trăm = (4 + 5 + 6) × 6 = 90; hàng chục = (4 + 5 + 6) × 4 = 60; hàng đơn vị = 60 ⇒ 90 × 100 + 60 × 10 + 60 = 9660.\n• Bài 2: Mỗi chữ số xuất hiện 24 : 4 = 6 lần ở mỗi hàng ⇒ (2 + 3 + 5 + 6) × 6 = 96 ⇒ 96 × 111 = 10 656.\n• Bài toán 3: Có 3 × 3 × 3 = 27 số, mỗi chữ số xuất hiện 27 : 3 = 9 lần ở mỗi hàng ⇒ (2 + 3 + 5) × 9 × 111 = 90 × 111 = 9990.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l11_bttl',
    lessonId: L8_11,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 11 – Bài tập tự luyện 1, 2, 3 (trang 21, 55)',
    difficulty: 'nang_cao',
    prompt:
      'Loại 11 – Bài tập tự luyện 1, 2, 3: Quan sát sơ đồ cây minh họa và tính tổng các số lập được.',
    expression: 'Xác định chính xác số lần xuất hiện của mỗi chữ số khác 0 ở từng hàng',
    image: 'cd4_l11_so_do_0235.svg',
    imageCaption: 'Sơ đồ cây 18 số có 3 chữ số khác nhau lập từ 0; 2; 3; 5 (Loại 11 – Bài tập tự luyện 1)',
    steps: [
      {
        label: 'Bài 1: Tính tổng của tất cả các số có 3 chữ số khác nhau lập bởi các chữ số 0; 2; 3; 5:',
        placeholder: 'Nhập tổng',
        displayAnswer: '6440',
        acceptedAnswers: iqIntAccepted(6440),
      },
      {
        label: 'Bài 2: Tính tổng các số có 4 chữ số khác nhau viết được từ các chữ số 0; 1; 4; 5:',
        placeholder: 'Nhập tổng',
        displayAnswer: '64 440',
        acceptedAnswers: iqIntAccepted(64440),
      },
      {
        label: 'Bài 3: Tính tổng của các số có ba chữ số khác nhau mà các chữ số đều lẻ:',
        placeholder: 'Nhập tổng',
        displayAnswer: '33 300',
        acceptedAnswers: iqIntAccepted(33300),
      },
    ],
    hints: {
      step1: 'Bài 1: Tổng chữ số = 2 + 3 + 5 = 10; hàng trăm 6 lần, hàng chục và đơn vị 4 lần. Bài 2: Tổng chữ số = 1 + 4 + 5 = 10; hàng nghìn 6 lần, các hàng trăm, chục, đơn vị 4 lần.',
      step2: 'Bài 3: Có 5 chữ số lẻ {1; 3; 5; 7; 9} lập được 5 × 4 × 3 = 60 số; mỗi chữ số xuất hiện 60 : 5 = 12 lần ở mỗi hàng.',
      step3: 'Bài 1: 6440; Bài 2: 64 440; Bài 3: 25 × 12 × 111 = 33 300.',
    },
    rubricGuide:
      '• Bài 1: 6 × 10 × 100 + 4 × 10 × 10 + 4 × 10 × 1 = 6000 + 400 + 40 = 6440.\n• Bài 2: Có 3 × 3 × 2 × 1 = 18 số; mỗi chữ số 1, 4, 5 xuất hiện 6 lần ở hàng nghìn và 4 lần ở mỗi hàng trăm, chục, đơn vị ⇒ 6 × 10 × 1000 + 4 × 10 × 100 + 4 × 10 × 10 + 4 × 10 = 64 440.\n• Bài 3: 5 chữ số lẻ {1; 3; 5; 7; 9} có tổng 25, lập được 60 số có 3 chữ số khác nhau; mỗi chữ số xuất hiện 12 lần ở mỗi hàng ⇒ 25 × 12 × (100 + 10 + 1) = 300 × 111 = 33 300.',
  }),
];
