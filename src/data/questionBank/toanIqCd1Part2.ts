import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

/**
 * Chuyên đề 1: Đọc, viết, so sánh số — Phần 2
 * Gồm 100% Bài 3 (25 câu), Bài 4 (30 câu), Bài 5 (13 câu), Bài 6 (12 câu).
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD1_PART2_QUESTIONS: Question[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 3: ĐIỀN SỐ THÍCH HỢP VÀO CHỖ TRỐNG (25 CÂU: Câu 1 → Câu 25)
  // ═══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd1_b3_01',
    lessonId: 'toan_iq_cd1_b3',
    sourceRef: 'Chuyên đề 1, Bài 3 – Câu 1 → Câu 5',
    difficulty: 'co_ban',
    prompt: '(Bài 3 – Câu 1 đến Câu 5) Điền số thích hợp vào chỗ trống:',
    expression: 'Xác định giá trị theo hàng và chữ số thuộc từng hàng',
    steps: [
      {
        label: 'Câu 1: 58986 = 50000 + … + 900 + 80 + 6',
        placeholder: 'Nhập số',
        displayAnswer: '8000',
        acceptedAnswers: iqIntAccepted(8000),
      },
      {
        label: 'Câu 2: Chữ số thuộc hàng chục nghìn của số 470325 là chữ số …',
        placeholder: 'Nhập chữ số',
        displayAnswer: '7',
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: 'Câu 3: Chữ số thuộc hàng nghìn của số 104237 là chữ số …',
        placeholder: 'Nhập chữ số',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4),
      },
      {
        label: 'Câu 4: Chữ số thuộc hàng chục của số 914635 là chữ số …',
        placeholder: 'Nhập chữ số',
        displayAnswer: '3',
        acceptedAnswers: iqIntAccepted(3),
      },
      {
        label: 'Câu 5: Chữ số thuộc hàng đơn vị của số 305128 là chữ số …',
        placeholder: 'Nhập chữ số',
        displayAnswer: '8',
        acceptedAnswers: iqIntAccepted(8),
      },
    ],
    hints: {
      step1: 'Tách mỗi số thành các lớp từ phải sang trái: lớp đơn vị (hàng trăm, chục, đơn vị) và lớp nghìn (hàng trăm nghìn, chục nghìn, nghìn).',
      step2: 'Xác định đúng vị trí từng hàng để tìm chữ số hoặc giá trị tương ứng.',
      step3:
        '• Câu 1: 58986 = 50000 + 8000 + 900 + 80 + 6 → 8000.\n• Câu 2: Hàng chục nghìn của 470325 là 7.\n• Câu 3: Hàng nghìn của 104237 là 4.\n• Câu 4: Hàng chục của 914635 là 3.\n• Câu 5: Hàng đơn vị của 305128 là 8.',
    },
    rubricGuide:
      '• Câu 1: 8000.\n• Câu 2: 7.\n• Câu 3: 4.\n• Câu 4: 3.\n• Câu 5: 8.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b3_02',
    lessonId: 'toan_iq_cd1_b3',
    sourceRef: 'Chuyên đề 1, Bài 3 – Câu 6 → Câu 10',
    difficulty: 'co_ban',
    prompt: '(Bài 3 – Câu 6 đến Câu 10) Điền số thích hợp vào chỗ trống:',
    expression: 'Phân tích số và tìm giá trị của chữ số trong số tự nhiên',
    steps: [
      {
        label: 'Câu 6: 124509 = 124000 + 500 + …',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9),
      },
      {
        label: 'Câu 7: Giá trị của chữ số 6 trong số 716835 là …',
        placeholder: 'Nhập giá trị',
        displayAnswer: '6000',
        acceptedAnswers: iqIntAccepted(6000),
      },
      {
        label: 'Câu 8: Giá trị của chữ số 5 trong số 78 536 202 là …',
        placeholder: 'Nhập giá trị',
        displayAnswer: '500 000',
        acceptedAnswers: iqIntAccepted(500000),
      },
      {
        label: 'Câu 9: 58 + 34 = 34 + …',
        placeholder: 'Nhập số',
        displayAnswer: '58',
        acceptedAnswers: iqIntAccepted(58),
      },
      {
        label: 'Câu 10: Cho số 456209, giá trị của chữ số 5 trong số trên là …',
        placeholder: 'Nhập giá trị',
        displayAnswer: '50 000',
        acceptedAnswers: iqIntAccepted(50000),
      },
    ],
    hints: {
      step1: 'Giá trị của một chữ số phụ thuộc vào hàng mà nó đứng (hàng nghìn nhân 1000, hàng chục nghìn nhân 10 000, hàng trăm nghìn nhân 100 000).',
      step2: 'Ở Câu 9, áp dụng tính chất giao hoán của phép cộng: a + b = b + a.',
      step3:
        '• Câu 6: 124509 = 124000 + 500 + 9 → 9.\n• Câu 7: Chữ số 6 ở hàng nghìn → 6000.\n• Câu 8: Chữ số 5 ở hàng trăm nghìn → 500 000.\n• Câu 9: 58 + 34 = 34 + 58 → 58.\n• Câu 10: Chữ số 5 ở hàng chục nghìn → 50 000.',
    },
    rubricGuide:
      '• Câu 6: 9.\n• Câu 7: 6000.\n• Câu 8: 500 000.\n• Câu 9: 58.\n• Câu 10: 50 000.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b3_03',
    lessonId: 'toan_iq_cd1_b3',
    sourceRef: 'Chuyên đề 1, Bài 3 – Câu 11 → Câu 15',
    difficulty: 'co_ban',
    prompt: '(Bài 3 – Câu 11 đến Câu 15) Điền số thích hợp vào chỗ trống:',
    expression: 'Tìm giá trị của chữ số thuộc lớp nghìn, lớp triệu và tách tổng',
    steps: [
      {
        label: 'Câu 11: Giá trị của chữ số 8 trong số 456982456 là …',
        placeholder: 'Nhập giá trị',
        displayAnswer: '80 000',
        acceptedAnswers: iqIntAccepted(80000),
      },
      {
        label: 'Câu 12: Giá trị của chữ số 8 trong số 456982317 là …',
        placeholder: 'Nhập giá trị',
        displayAnswer: '80 000',
        acceptedAnswers: iqIntAccepted(80000),
      },
      {
        label: 'Câu 13: Chữ số 8 trong số 281 042 657 có giá trị là bao nhiêu?',
        placeholder: 'Nhập giá trị',
        displayAnswer: '80 000 000',
        acceptedAnswers: iqIntAccepted(80000000),
      },
      {
        label: 'Câu 14: 682103 = 600000 + 80000 + … + 100 + 3',
        placeholder: 'Nhập số',
        displayAnswer: '2000',
        acceptedAnswers: iqIntAccepted(2000),
      },
      {
        label: 'Câu 15: 619207 = 600000 + 10000 + 9000 + … + 7',
        placeholder: 'Nhập số',
        displayAnswer: '200',
        acceptedAnswers: iqIntAccepted(200),
      },
    ],
    hints: {
      step1: 'Tách số 456 982 456 và 281 042 657 thành từng lớp 3 chữ số từ phải sang trái để xác định chính xác hàng của chữ số 8.',
      step2: 'Đếm số chữ số đứng sau chữ số 8: có bao nhiêu chữ số đứng sau thì thêm bấy nhiêu chữ số 0 vào sau chữ số 8.',
      step3:
        '• Câu 11: 456 982 456 có chữ số 8 ở hàng chục nghìn → 80 000.\n• Câu 12: 456 982 317 có chữ số 8 ở hàng chục nghìn → 80 000.\n• Câu 13: 281 042 657 có chữ số 8 ở hàng chục triệu → 80 000 000.\n• Câu 14: 682103 = 600000 + 80000 + 2000 + 100 + 3 → 2000.\n• Câu 15: 619207 = 600000 + 10000 + 9000 + 200 + 7 → 200.',
    },
    rubricGuide:
      '• Câu 11: 80 000.\n• Câu 12: 80 000.\n• Câu 13: 80 000 000.\n• Câu 14: 2000.\n• Câu 15: 200.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b3_04',
    lessonId: 'toan_iq_cd1_b3',
    sourceRef: 'Chuyên đề 1, Bài 3 – Câu 16 → Câu 20',
    difficulty: 'co_ban',
    prompt: '(Bài 3 – Câu 16 đến Câu 20) Điền số thích hợp vào chỗ trống:',
    expression: 'Đếm số chữ số và số chữ số 0 trong các số tròn chục, tròn trăm, tròn triệu',
    steps: [
      {
        label: 'Câu 16: Số ba nghìn một trăm có số chữ số 0 là …',
        placeholder: 'Nhập số',
        displayAnswer: '2',
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: 'Câu 17: Giá trị của chữ số 5 trong số 78 536 202 là …',
        placeholder: 'Nhập giá trị',
        displayAnswer: '500 000',
        acceptedAnswers: iqIntAccepted(500000),
      },
      {
        label: 'Câu 18: Số 3 triệu có số chữ số là …',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: 'Câu 19: Số chín trăm có số chữ số 0 là …',
        placeholder: 'Nhập số',
        displayAnswer: '2',
        acceptedAnswers: iqIntAccepted(2),
      },
      {
        label: 'Câu 20: Số ba trăm chín mươi có số chữ số 0 là …',
        placeholder: 'Nhập số',
        displayAnswer: '1',
        acceptedAnswers: iqIntAccepted(1),
      },
    ],
    hints: {
      step1: 'Viết từng số bằng chữ số trước khi đếm số chữ số hoặc số chữ số 0.',
      step2: 'Ba nghìn một trăm = 3100; 3 triệu = 3 000 000; chín trăm = 900; ba trăm chín mươi = 390.',
      step3:
        '• Câu 16: 3100 có 2 chữ số 0.\n• Câu 17: Chữ số 5 trong 78 536 202 ở hàng trăm nghìn → 500 000.\n• Câu 18: 3 000 000 có 7 chữ số.\n• Câu 19: 900 có 2 chữ số 0.\n• Câu 20: 390 có 1 chữ số 0.',
    },
    rubricGuide:
      '• Câu 16: 2.\n• Câu 17: 500 000.\n• Câu 18: 7.\n• Câu 19: 2.\n• Câu 20: 1.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b3_05',
    lessonId: 'toan_iq_cd1_b3',
    sourceRef: 'Chuyên đề 1, Bài 3 – Câu 21 → Câu 25',
    difficulty: 'van_dung',
    prompt: '(Bài 3 – Câu 21 đến Câu 25) Điền số thích hợp vào chỗ trống:',
    expression: 'Xác định số chữ số của các số thuộc lớp triệu',
    steps: [
      {
        label: 'Câu 21: Số năm trăm ba mươi tám triệu có số chữ số là …',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9),
      },
      {
        label: 'Câu 22: Số hai trăm triệu có số chữ số là …',
        placeholder: 'Nhập số',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9),
      },
      {
        label: 'Câu 23: Số ba mươi tám triệu có số chữ số là …',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: iqIntAccepted(8),
      },
      {
        label: 'Câu 24: Số chín triệu năm trăm bảy mươi nghìn có số chữ số là …',
        placeholder: 'Nhập số',
        displayAnswer: '7',
        acceptedAnswers: iqIntAccepted(7),
      },
      {
        label: 'Câu 25: Số mười hai triệu tám trăm nghìn có số chữ số là …',
        placeholder: 'Nhập số',
        displayAnswer: '8',
        acceptedAnswers: iqIntAccepted(8),
      },
    ],
    hints: {
      step1: 'Viết từng số ra đầy đủ các lớp (lớp triệu, lớp nghìn, lớp đơn vị) rồi đếm tổng số chữ số.',
      step2: 'Số hàng triệu có 7 chữ số, hàng chục triệu có 8 chữ số, hàng trăm triệu có 9 chữ số.',
      step3:
        '• Câu 21: 538 000 000 có 9 chữ số (lưu ý: bản in đáp án trang 19 ghi nhầm là 6 – đó là số chữ số 0, còn tổng số chữ số phải là 9).\n• Câu 22: 200 000 000 có 9 chữ số.\n• Câu 23: 38 000 000 có 8 chữ số.\n• Câu 24: 9 570 000 có 7 chữ số.\n• Câu 25: 12 800 000 có 8 chữ số.',
    },
    rubricGuide:
      '• Câu 21: 9 (538 000 000 có 9 chữ số; đáp án gốc in nhầm 6 là số chữ số 0).\n• Câu 22: 9.\n• Câu 23: 8.\n• Câu 24: 7.\n• Câu 25: 8.',
  }),

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 4: VIẾT SỐ (30 CÂU: Câu 1 → Câu 30)
  // ═══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd1_b4_01',
    lessonId: 'toan_iq_cd1_b4',
    sourceRef: 'Chuyên đề 1, Bài 4 – Câu 1 → Câu 5',
    difficulty: 'co_ban',
    prompt: '(Bài 4 – Câu 1 đến Câu 5) Viết các số sau bằng chữ số:',
    expression: 'Viết số từ lời đọc và cấu tạo các hàng',
    steps: [
      {
        label: 'Câu 1: Viết số gồm tám chục nghìn, sáu đơn vị và 5 chục:',
        placeholder: 'Nhập số',
        displayAnswer: '80 056',
        acceptedAnswers: iqIntAccepted(80056),
      },
      {
        label: 'Câu 2: Số gồm 8 trăm, 8 nghìn và 4 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '8804',
        acceptedAnswers: iqIntAccepted(8804),
      },
      {
        label: 'Câu 3: Số ba trăm linh năm nghìn chín trăm tám mươi sáu được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '305 986',
        acceptedAnswers: iqIntAccepted(305986),
      },
      {
        label: 'Câu 4: Số sáu trăm mười lăm nghìn chín trăm bốn mươi bảy được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '615 947',
        acceptedAnswers: iqIntAccepted(615947),
      },
      {
        label: 'Câu 5: Số bảy trăm sáu mươi lăm nghìn hai trăm ba mươi tư được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '765 234',
        acceptedAnswers: iqIntAccepted(765234),
      },
    ],
    hints: {
      step1: 'Liệt kê các hàng từ lớn đến bé; hàng nào không được nhắc tới thì viết chữ số 0.',
      step2: 'Viết từng lớp gồm 3 chữ số từ trái sang phải (lớp nghìn rồi đến lớp đơn vị).',
      step3:
        '• Câu 1: 80 000 + 50 + 6 = 80 056.\n• Câu 2: 8000 + 800 + 4 = 8804.\n• Câu 3: 305 986.\n• Câu 4: 615 947.\n• Câu 5: 765 234.',
    },
    rubricGuide:
      '• Câu 1: 80 056.\n• Câu 2: 8804.\n• Câu 3: 305 986.\n• Câu 4: 615 947.\n• Câu 5: 765 234.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b4_02',
    lessonId: 'toan_iq_cd1_b4',
    sourceRef: 'Chuyên đề 1, Bài 4 – Câu 6 → Câu 10',
    difficulty: 'co_ban',
    prompt: '(Bài 4 – Câu 6 đến Câu 10) Viết các số sau bằng chữ số:',
    expression: 'Viết số tự nhiên có đến 9 chữ số',
    steps: [
      {
        label: 'Câu 6: Số gồm 4 trăm nghìn, 9 trăm, 2 chục và 8 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '400 928',
        acceptedAnswers: iqIntAccepted(400928),
      },
      {
        label: 'Câu 7: Số một trăm ba mươi lăm nghìn hai trăm bốn mươi tám được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '135 248',
        acceptedAnswers: iqIntAccepted(135248),
      },
      {
        label: 'Câu 8: Số năm trăm tám mươi ba nghìn không trăm hai mươi được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '583 020',
        acceptedAnswers: iqIntAccepted(583020),
      },
      {
        label: 'Câu 9: Số ba trăm hai mươi bảy nghìn bốn trăm năm mươi tám được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '327 458',
        acceptedAnswers: iqIntAccepted(327458),
      },
      {
        label: 'Câu 10: Số ba trăm mười hai triệu không trăm linh bảy nghìn bốn trăm chín mươi lăm được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '312 007 495',
        acceptedAnswers: iqIntAccepted(312007495),
      },
    ],
    hints: {
      step1: 'Xác định tên lớp ("triệu", "nghìn") để tách thành từng nhóm 3 chữ số.',
      step2: 'Ở Câu 6, hàng chục nghìn và hàng nghìn đều bằng 0 nên 4 trăm nghìn + 9 trăm + 2 chục + 8 đơn vị = 400 928.',
      step3:
        '• Câu 6: 400 928 (lưu ý: đáp án gốc trang 20 in nhầm thừa một chữ số 4 thành 4400928).\n• Câu 7: 135 248.\n• Câu 8: 583 020.\n• Câu 9: 327 458.\n• Câu 10: 312 007 495.',
    },
    rubricGuide:
      '• Câu 6: 400 928 (đáp án gốc in nhầm 4400928).\n• Câu 7: 135 248.\n• Câu 8: 583 020.\n• Câu 9: 327 458.\n• Câu 10: 312 007 495.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b4_03',
    lessonId: 'toan_iq_cd1_b4',
    sourceRef: 'Chuyên đề 1, Bài 4 – Câu 11 → Câu 15',
    difficulty: 'van_dung',
    prompt: '(Bài 4 – Câu 11 đến Câu 15) Viết các số sau bằng chữ số:',
    expression: 'Viết số lớp triệu và số có các hàng cho không theo thứ tự (lưu ý 1 vạn = 10 000)',
    steps: [
      {
        label: 'Câu 11: Số sáu mươi tám triệu một trăm hai mươi ba nghìn được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '68 123 000',
        acceptedAnswers: iqIntAccepted(68123000),
      },
      {
        label: 'Câu 12: Số gồm hai chục triệu, bốn triệu, ba trăm nghìn, sáu chục nghìn, 7 nghìn và 2 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '24 367 002',
        acceptedAnswers: iqIntAccepted(24367002),
      },
      {
        label: 'Câu 13: Số gồm không trăm mười hai nghìn, hai trăm triệu, hai trăm được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '200 012 200',
        acceptedAnswers: iqIntAccepted(200012200),
      },
      {
        label: 'Câu 14: Số gồm 8 trăm nghìn, 6 trăm, 7 vạn, 5 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '870 605',
        acceptedAnswers: iqIntAccepted(870605),
      },
      {
        label: 'Câu 15: Số gồm hai mươi triệu, hai mươi nghìn và hai mươi được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '20 020 020',
        acceptedAnswers: iqIntAccepted(20020020),
      },
    ],
    hints: {
      step1: 'Nhớ quy đổi: 1 vạn = 1 chục nghìn = 10 000 (vậy 7 vạn = 70 000).',
      step2: 'Sắp xếp các hàng từ lớn đến bé (trăm triệu → chục triệu → triệu → trăm nghìn → chục nghìn → nghìn → trăm → chục → đơn vị) rồi điền 0 vào hàng khuyết.',
      step3:
        '• Câu 11: 68 123 000.\n• Câu 12: 24 367 002.\n• Câu 13: 200 000 000 + 12 000 + 200 = 200 012 200.\n• Câu 14: 800 000 + 70 000 + 600 + 5 = 870 605.\n• Câu 15: 20 020 020.',
    },
    rubricGuide:
      '• Câu 11: 68 123 000.\n• Câu 12: 24 367 002.\n• Câu 13: 200 012 200.\n• Câu 14: 870 605.\n• Câu 15: 20 020 020.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b4_04',
    lessonId: 'toan_iq_cd1_b4',
    sourceRef: 'Chuyên đề 1, Bài 4 – Câu 16 → Câu 20',
    difficulty: 'van_dung',
    prompt: '(Bài 4 – Câu 16 đến Câu 20) Viết các số sau bằng chữ số:',
    expression: 'Viết số theo lớp triệu, vạn (chục nghìn), trăm, chục, đơn vị',
    steps: [
      {
        label: 'Câu 16: Số mười hai triệu tám trăm sáu mươi lăm nghìn ba trăm hai mươi lăm được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '12 865 325',
        acceptedAnswers: iqIntAccepted(12865325),
      },
      {
        label: 'Câu 17: Số gồm 6 triệu, 5 trăm và 4 chục được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '6 000 540',
        acceptedAnswers: iqIntAccepted(6000540),
      },
      {
        label: 'Câu 18: Số gồm 52 vạn, 6 trăm, 6 chục được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '520 660',
        acceptedAnswers: iqIntAccepted(520660),
      },
      {
        label: 'Câu 19: Số gồm 6 chục nghìn, 3 đơn vị và 5 trăm là:',
        placeholder: 'Nhập số',
        displayAnswer: '60 503',
        acceptedAnswers: iqIntAccepted(60503),
      },
      {
        label: 'Câu 20: Số gồm 5 trăm nghìn, 7 chục, 6 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '500 076',
        acceptedAnswers: iqIntAccepted(500076),
      },
    ],
    hints: {
      step1: '52 vạn = 52 × 10 000 = 520 000.',
      step2: 'Cộng giá trị từng hàng lại hoặc viết theo bảng hàng để tránh thiếu chữ số 0 ở các hàng khuyết.',
      step3:
        '• Câu 16: 12 865 325.\n• Câu 17: 6 000 000 + 500 + 40 = 6 000 540.\n• Câu 18: 520 000 + 600 + 60 = 520 660.\n• Câu 19: 60 000 + 500 + 3 = 60 503.\n• Câu 20: 500 000 + 70 + 6 = 500 076.',
    },
    rubricGuide:
      '• Câu 16: 12 865 325.\n• Câu 17: 6 000 540.\n• Câu 18: 520 660.\n• Câu 19: 60 503.\n• Câu 20: 500 076.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b4_05',
    lessonId: 'toan_iq_cd1_b4',
    sourceRef: 'Chuyên đề 1, Bài 4 – Câu 21 → Câu 25',
    difficulty: 'van_dung',
    prompt: '(Bài 4 – Câu 21 đến Câu 25) Viết các số sau bằng chữ số:',
    expression: 'Viết số khi các hàng cho đảo thứ tự (chú ý hàng vạn = chục nghìn)',
    steps: [
      {
        label: 'Câu 21: Số gồm 6 trăm nghìn, 7 đơn vị, 9 trăm và 4 chục được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '600 947',
        acceptedAnswers: iqIntAccepted(600947),
      },
      {
        label: 'Câu 22: Số tám trăm linh sáu nghìn tám trăm linh sáu được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '806 806',
        acceptedAnswers: iqIntAccepted(806806),
      },
      {
        label: 'Câu 23: Số gồm 6 vạn, 5 trăm, 2 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '60 502',
        acceptedAnswers: iqIntAccepted(60502),
      },
      {
        label: 'Câu 24: Số gồm 6 trăm, 7 vạn và 9 trăm nghìn được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '970 600',
        acceptedAnswers: iqIntAccepted(970600),
      },
      {
        label: 'Câu 25: Số gồm 2 chục, 5 chục nghìn và 8 trăm được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '50 820',
        acceptedAnswers: iqIntAccepted(50820),
      },
    ],
    hints: {
      step1: 'Đổi các hàng có chữ "vạn": 6 vạn = 60 000; 7 vạn = 70 000.',
      step2: 'Cộng từng giá trị theo đúng hàng để không bị nhầm hàng nghìn với hàng trăm.',
      step3:
        '• Câu 21: 600 000 + 900 + 40 + 7 = 600 947.\n• Câu 22: 806 806.\n• Câu 23: 60 000 + 500 + 2 = 60 502.\n• Câu 24: 900 000 + 70 000 + 600 = 970 600 (lưu ý: đáp án gốc trang 20 in nhầm là 976 000).\n• Câu 25: 50 000 + 800 + 20 = 50 820.',
    },
    rubricGuide:
      '• Câu 21: 600 947.\n• Câu 22: 806 806.\n• Câu 23: 60 502.\n• Câu 24: 970 600 (đáp án gốc in nhầm 976 000).\n• Câu 25: 50 820.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b4_06',
    lessonId: 'toan_iq_cd1_b4',
    sourceRef: 'Chuyên đề 1, Bài 4 – Câu 26 → Câu 30',
    difficulty: 'van_dung',
    prompt: '(Bài 4 – Câu 26 đến Câu 30) Viết số và xác định hàng của chữ số:',
    expression: 'Viết số lớp triệu, vạn và xác định hàng của chữ số 8 trong 876940',
    steps: [
      {
        label: 'Câu 26: Số gồm 3 vạn, 7 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '30 007',
        acceptedAnswers: iqIntAccepted(30007),
      },
      {
        label: 'Câu 27: Số gồm 5 triệu, 4 chục nghìn, 3 trăm, 2 chục, 1 đơn vị là:',
        placeholder: 'Nhập số',
        displayAnswer: '5 040 321',
        acceptedAnswers: iqIntAccepted(5040321),
      },
      {
        label: 'Câu 28: Số gồm 5 vạn, 6 trăm, 2 đơn vị và 9 chục triệu được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '90 050 602',
        acceptedAnswers: iqIntAccepted(90050602),
      },
      {
        label: 'Câu 29: Chữ số 8 trong số 876940 thuộc hàng nào?',
        placeholder: 'Ví dụ: Hàng trăm nghìn',
        displayAnswer: 'Hàng trăm nghìn',
        acceptedAnswers: ['Hàng trăm nghìn', 'hàng trăm nghìn', 'trăm nghìn'],
      },
      {
        label: 'Câu 30: Số gồm 5 vạn, 8 nghìn, 2 chục và 6 đơn vị được viết là:',
        placeholder: 'Nhập số',
        displayAnswer: '58 026',
        acceptedAnswers: iqIntAccepted(58026),
      },
    ],
    hints: {
      step1: 'Nhớ: 3 vạn = 30 000; 5 vạn = 50 000; 9 chục triệu = 90 000 000.',
      step2: 'Số 876 940 có 6 chữ số nên chữ số đầu tiên bên trái (chữ số 8) thuộc hàng trăm nghìn.',
      step3:
        '• Câu 26: 30 007.\n• Câu 27: 5 040 321.\n• Câu 28: 90 000 000 + 50 000 + 600 + 2 = 90 050 602.\n• Câu 29: Hàng trăm nghìn.\n• Câu 30: 50 000 + 8000 + 20 + 6 = 58 026.',
    },
    rubricGuide:
      '• Câu 26: 30 007.\n• Câu 27: 5 040 321.\n• Câu 28: 90 050 602.\n• Câu 29: Hàng trăm nghìn.\n• Câu 30: 58 026.',
  }),

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 5: ĐỌC SỐ (13 CÂU: Câu 1 → Câu 13)
  // ═══════════════════════════════════════════════════════════════════════════
  iqMc({
    id: 'toan_iq_cd1_b5_01',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 1',
    difficulty: 'co_ban',
    prompt: '(Bài 5 – Câu 1) Số 103238 được đọc là:',
    options: [
      'Một trăm linh ba nghìn hai trăm ba tám.',
      'Một trăm ba nghìn hai trăm ba mươi tám.',
      'Một trăm ba nghìn hai trăm ba tám.',
      'Một trăm linh ba nghìn hai trăm ba mươi tám.',
    ],
    correctIndex: 3,
    explanation:
      'Tách số 103 238 thành lớp nghìn (103) và lớp đơn vị (238). Chữ số 0 ở hàng chục nghìn đọc là "linh", hàng chục lớp đơn vị là 3 đọc "ba mươi tám" → Một trăm linh ba nghìn hai trăm ba mươi tám.',
    hints: {
      step1: 'Tách số 103 238 thành hai lớp: 103 (nghìn) và 238 (đơn vị).',
      step2: 'Chữ số 0 ở hàng chục đọc là "linh"; số 38 phải đọc đủ "ba mươi tám".',
      step3: 'Đáp án đúng là D: Một trăm linh ba nghìn hai trăm ba mươi tám.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd1_b5_02',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 2',
    difficulty: 'co_ban',
    prompt: '(Bài 5 – Câu 2) Số 236187 được đọc là:',
    options: [
      'Hai trăm ba mươi sáu nghìn một trăm tám mươi bảy.',
      'Hai trăm ba sáu nghìn một trăm tám bảy.',
      'Hai trăm ba sáu nghìn một trăm tám mươi bảy.',
      'Hai trăm ba mươi sáu nghìn một trăm tám bảy.',
    ],
    correctIndex: 0,
    explanation:
      'Tách 236 187 thành 236 (nghìn) và 187 (đơn vị). Cả 36 và 87 đều đọc đủ chữ "mươi" → Hai trăm ba mươi sáu nghìn một trăm tám mươi bảy.',
    hints: {
      step1: 'Tách số 236 187 thành lớp nghìn (236) và lớp đơn vị (187).',
      step2: 'Trong cách đọc chuẩn, hàng chục từ 2 đến 9 luôn có chữ "mươi" (ba mươi sáu, tám mươi bảy).',
      step3: 'Đáp án đúng là A: Hai trăm ba mươi sáu nghìn một trăm tám mươi bảy.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd1_b5_03',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 3',
    difficulty: 'co_ban',
    prompt: '(Bài 5 – Câu 3) Số 714025 được đọc là:',
    options: [
      'Bảy trăm mười bốn nghìn không trăm hai mươi nhăm',
      'Bảy trăm mười bốn nghìn không trăm hai lăm',
      'Bảy trăm mười bốn nghìn không trăm hai mươi lăm',
      'Bảy trăm mười bốn nghìn hai mươi lăm',
    ],
    correctIndex: 2,
    explanation:
      'Tách 714 025 thành 714 (nghìn) và 025 (đơn vị). Chữ số 0 ở hàng trăm đọc là "không trăm"; chữ số 5 đi sau "hai mươi" đọc là "lăm" → Bảy trăm mười bốn nghìn không trăm hai mươi lăm.',
    hints: {
      step1: 'Tách 714 025 thành lớp nghìn (714) và lớp đơn vị (025).',
      step2: 'Số 0 ở hàng trăm đọc là "không trăm"; số 5 sau "hai mươi" đọc là "lăm".',
      step3: 'Đáp án đúng là C: Bảy trăm mười bốn nghìn không trăm hai mươi lăm.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd1_b5_04',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 4',
    difficulty: 'co_ban',
    prompt: '(Bài 5 – Câu 4) Số 315295 được đọc là:',
    options: [
      'Ba trăm mười lăm nghìn hai trăm chín mươi lăm',
      'Ba trăm mười năm nghìn hai trăm chín mươi lăm',
      'Ba trăm mười năm nghìn hai trăm chín mươi năm',
      'Ba trăm mười lăm nghìn hai trăm chín mươi năm',
    ],
    correctIndex: 0,
    explanation:
      'Chữ số 5 khi kết hợp sau "mười" hoặc "mươi" đều đọc là "lăm" → Ba trăm mười lăm nghìn hai trăm chín mươi lăm.',
    hints: {
      step1: 'Nhớ quy tắc đọc chữ số 5: sau "mười" hoặc "mươi" luôn đọc là "lăm".',
      step2: 'Kiểm tra cả hai lớp: 315 (ba trăm mười lăm) và 295 (hai trăm chín mươi lăm).',
      step3: 'Đáp án đúng là A: Ba trăm mười lăm nghìn hai trăm chín mươi lăm.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd1_b5_05',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 5',
    difficulty: 'co_ban',
    prompt: '(Bài 5 – Câu 5) Số 603718 được đọc là:',
    options: [
      'Sáu trăm linh ba nghìn bảy trăm mười tám',
      'Sáu trăm ba nghìn bảy trăm mười tám',
      'Sáu trăm linh ba nghìn bảy trăm mươi tám',
      'Sáu trăm linh ba nghìn bảy mười tám',
    ],
    correctIndex: 0,
    explanation:
      'Tách 603 718 thành 603 (sáu trăm linh ba) nghìn và 718 (bảy trăm mười tám) → Sáu trăm linh ba nghìn bảy trăm mười tám.',
    hints: {
      step1: 'Chữ số 0 ở hàng chục của lớp nghìn (603) đọc là "linh".',
      step2: 'Số 718 đọc đầy đủ là "bảy trăm mười tám".',
      step3: 'Đáp án đúng là A: Sáu trăm linh ba nghìn bảy trăm mười tám.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd1_b5_06',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 6 → Câu 9',
    difficulty: 'van_dung',
    prompt: '(Bài 5 – Câu 6 đến Câu 9) Hoàn thành các câu sau về đọc số và số tròn chục:',
    expression: 'Số tròn chục liền trước, đếm chữ số 0 và đọc số lớp triệu',
    steps: [
      {
        label: 'Câu 6: Số tròn chục liền trước số 400 là …',
        placeholder: 'Nhập số',
        displayAnswer: '390',
        acceptedAnswers: iqIntAccepted(390),
      },
      {
        label: 'Câu 7: Trong số “Tám triệu năm trăm nghìn” có … chữ số 0',
        placeholder: 'Nhập số',
        displayAnswer: '5',
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: 'Câu 8: Cách đọc đúng số 245 000 000 là:',
        placeholder: 'Viết lời đọc',
        displayAnswer: 'Hai trăm bốn mươi lăm triệu',
        acceptedAnswers: [
          'Hai trăm bốn mươi lăm triệu',
          'hai trăm bốn mươi lăm triệu',
          'Hai trăm bốn mươi lăm triệu.',
        ],
      },
      {
        label: 'Câu 9: Cách đọc đúng số 700 007 190 là:',
        placeholder: 'Viết lời đọc',
        displayAnswer: 'Bảy trăm triệu không trăm linh bảy nghìn một trăm chín mươi',
        acceptedAnswers: [
          'Bảy trăm triệu không trăm linh bảy nghìn một trăm chín mươi',
          'bảy trăm triệu không trăm linh bảy nghìn một trăm chín mươi',
          'Bảy trăm triệu không trăm linh bảy nghìn một trăm chín mươi.',
        ],
      },
    ],
    hints: {
      step1: 'Hai số tròn chục liên tiếp hơn kém nhau 10 đơn vị nên số tròn chục liền trước 400 là 400 − 10 = 390.',
      step2: 'Tám triệu năm trăm nghìn viết là 8 500 000 (có 5 chữ số 0). Tách 700 007 190 thành 700 (triệu) – 007 (nghìn) – 190.',
      step3:
        '• Câu 6: 390.\n• Câu 7: 8 500 000 có 5 chữ số 0.\n• Câu 8: Hai trăm bốn mươi lăm triệu.\n• Câu 9: Bảy trăm triệu không trăm linh bảy nghìn một trăm chín mươi.',
    },
    rubricGuide:
      '• Câu 6: 390.\n• Câu 7: 5.\n• Câu 8: Hai trăm bốn mươi lăm triệu.\n• Câu 9: Bảy trăm triệu không trăm linh bảy nghìn một trăm chín mươi.',
  }),

  iqFill({
    id: 'toan_iq_cd1_b5_07',
    lessonId: 'toan_iq_cd1_b5',
    sourceRef: 'Chuyên đề 1, Bài 5 – Câu 10 → Câu 13',
    difficulty: 'van_dung',
    prompt: '(Bài 5 – Câu 10 đến Câu 13) Xác định hàng, lớp và đọc các số sau:',
    expression: 'Xác định hàng, lớp và viết lời đọc đúng chuẩn',
    steps: [
      {
        label: 'Câu 10: Trong số 678387, chữ số 6 ở hàng nào, lớp nào?',
        placeholder: 'Ví dụ: Hàng trăm nghìn, lớp nghìn',
        displayAnswer: 'Hàng trăm nghìn, lớp nghìn',
        acceptedAnswers: [
          'Hàng trăm nghìn, lớp nghìn',
          'hàng trăm nghìn, lớp nghìn',
          'hàng trăm nghìn lớp nghìn',
        ],
      },
      {
        label: 'Câu 11: Chữ số 4 trong số 645782 thuộc hàng nào?',
        placeholder: 'Ví dụ: Hàng chục nghìn',
        displayAnswer: 'Hàng chục nghìn',
        acceptedAnswers: ['Hàng chục nghìn', 'hàng chục nghìn', 'chục nghìn'],
      },
      {
        label: 'Câu 12: Số 200345 được đọc là:',
        placeholder: 'Viết lời đọc',
        displayAnswer: 'Hai trăm nghìn ba trăm bốn mươi lăm',
        acceptedAnswers: [
          'Hai trăm nghìn ba trăm bốn mươi lăm',
          'hai trăm nghìn ba trăm bốn mươi lăm',
          'Hai trăm nghìn ba trăm bốn mươi lăm.',
        ],
      },
      {
        label: 'Câu 13: Số 476 180 230 được đọc là:',
        placeholder: 'Viết lời đọc',
        displayAnswer: 'Bốn trăm bảy mươi sáu triệu một trăm tám mươi nghìn hai trăm ba mươi',
        acceptedAnswers: [
          'Bốn trăm bảy mươi sáu triệu một trăm tám mươi nghìn hai trăm ba mươi',
          'bốn trăm bảy mươi sáu triệu một trăm tám mươi nghìn hai trăm ba mươi',
          'Bốn trăm bảy mươi sáu triệu một trăm tám mươi nghìn hai trăm ba mươi.',
        ],
      },
    ],
    hints: {
      step1: 'Lớp nghìn gồm 3 hàng: hàng trăm nghìn, hàng chục nghìn và hàng nghìn.',
      step2: 'Tách từng số thành các lớp 3 chữ số từ phải sang trái trước khi đọc.',
      step3:
        '• Câu 10: Hàng trăm nghìn, lớp nghìn.\n• Câu 11: Hàng chục nghìn.\n• Câu 12: Hai trăm nghìn ba trăm bốn mươi lăm.\n• Câu 13: Bốn trăm bảy mươi sáu triệu một trăm tám mươi nghìn hai trăm ba mươi.',
    },
    rubricGuide:
      '• Câu 10: Hàng trăm nghìn, lớp nghìn.\n• Câu 11: Hàng chục nghìn.\n• Câu 12: Hai trăm nghìn ba trăm bốn mươi lăm.\n• Câu 13: Bốn trăm bảy mươi sáu triệu một trăm tám mươi nghìn hai trăm ba mươi.',
  }),

  // ═══════════════════════════════════════════════════════════════════════════
  // BÀI 6: SO SÁNH (12 CÂU: Câu 1 → Câu 12)
  // ═══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd1_b6_01',
    lessonId: 'toan_iq_cd1_b6',
    sourceRef: 'Chuyên đề 1, Bài 6 – Câu 1 → Câu 6',
    difficulty: 'van_dung',
    prompt: '(Bài 6 – Câu 1 đến Câu 6) Tìm số lớn nhất và điền dấu >, <, = thích hợp vào chỗ chấm:',
    expression: 'So sánh số và so sánh hai biểu thức bằng tính chất phân phối',
    steps: [
      {
        label: 'Câu 1: Số lớn nhất trong các số 3654; 3546; 3645; 3465 là:',
        placeholder: 'Nhập số',
        displayAnswer: '3654',
        acceptedAnswers: iqIntAccepted(3654),
      },
      {
        label: 'Câu 2: Điền dấu (>, <, =): (277 + 7) × 4 … 277 × 4 + 7 × 4',
        placeholder: 'Nhập >, < hoặc =',
        displayAnswer: '=',
        acceptedAnswers: ['='],
      },
      {
        label: 'Câu 3: Điền dấu (>, <, =): 195 × 3 + 195 × 2 … 195 × 4',
        placeholder: 'Nhập >, < hoặc =',
        displayAnswer: '>',
        acceptedAnswers: ['>'],
      },
      {
        label: 'Câu 4: Điền dấu (>, <, =): 2011 × (9 − 5) … 2011 × 9 − 2011 × 5',
        placeholder: 'Nhập >, < hoặc =',
        displayAnswer: '=',
        acceptedAnswers: ['='],
      },
      {
        label: 'Câu 5: Điền dấu (>, <, =): 1309 × (13 − 9) … 1309 × 13 − 1309 × 8',
        placeholder: 'Nhập >, < hoặc =',
        displayAnswer: '<',
        acceptedAnswers: ['<'],
      },
      {
        label: 'Câu 6: Điền dấu (>, <, =): 7917 : 39 … 6562 : 34',
        placeholder: 'Nhập >, < hoặc =',
        displayAnswer: '>',
        acceptedAnswers: ['>'],
      },
    ],
    hints: {
      step1: 'Áp dụng quy tắc nhân một số với một tổng hoặc một hiệu: a × (b + c) = a × b + a × c và a × (b − c) = a × b − a × c.',
      step2: 'Ở Câu 3: 195 × 3 + 195 × 2 = 195 × 5 > 195 × 4. Ở Câu 5: 1309 × 4 < 1309 × 5. Ở Câu 6: tính 7917 : 39 = 203 và 6562 : 34 = 193.',
      step3:
        '• Câu 1: 3654.\n• Câu 2: = (nhân một tổng với một số).\n• Câu 3: > (195 × 5 > 195 × 4).\n• Câu 4: = (nhân một số với một hiệu).\n• Câu 5: < (1309 × 4 < 1309 × 5).\n• Câu 6: > (203 > 193).',
    },
    rubricGuide:
      '• Câu 1: 3654.\n• Câu 2: =.\n• Câu 3: >.\n• Câu 4: =.\n• Câu 5: <.\n• Câu 6: > (7917 : 39 = 203 > 6562 : 34 = 193).',
  }),

  iqMc({
    id: 'toan_iq_cd1_b6_02',
    lessonId: 'toan_iq_cd1_b6',
    sourceRef: 'Chuyên đề 1, Bài 6 – Câu 7',
    difficulty: 'co_ban',
    prompt: '(Bài 6 – Câu 7) Trong 4 dãy số A, B, C, D dưới đây, dãy nào được xếp theo thứ tự từ lớn đến bé?',
    options: [
      '32 640 507; 8 500 658; 830 402 960; 85 000 120.',
      '8 500 658; 830 402 960; 32 640 507; 85 000 120.',
      '85 000 120; 32 640 507; 8 500 658; 830 402 960.',
      '830 402 960; 85 000 120; 32 640 507; 8 500 658.',
    ],
    correctIndex: 3,
    explanation:
      'So sánh số chữ số trước: 830 402 960 (9 chữ số) > 85 000 120 (8 chữ số, hàng chục triệu là 8) > 32 640 507 (8 chữ số, hàng chục triệu là 3) > 8 500 658 (7 chữ số). Vậy chọn D.',
    hints: {
      step1: 'Đếm số chữ số của 4 số để tìm số lớn nhất (9 chữ số) và số bé nhất (7 chữ số).',
      step2: 'Hai số có 8 chữ số là 85 000 120 và 32 640 507, trong đó 85 000 120 > 32 640 507.',
      step3: 'Đáp án đúng là D: 830 402 960; 85 000 120; 32 640 507; 8 500 658.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd1_b6_03',
    lessonId: 'toan_iq_cd1_b6',
    sourceRef: 'Chuyên đề 1, Bài 6 – Câu 8',
    difficulty: 'co_ban',
    prompt: '(Bài 6 – Câu 8) Trong các biểu thức sau, biểu thức có giá trị lớn nhất là:',
    options: [
      '5000 × 6 + 100 000',
      '7 × 100 000 + 300',
      '8 × 400 + 300 000',
      '4 × 200 000 + 50',
    ],
    correctIndex: 3,
    explanation:
      'Tính giá trị từng biểu thức:\n• A: 5000 × 6 + 100 000 = 30 000 + 100 000 = 130 000.\n• B: 7 × 100 000 + 300 = 700 300.\n• C: 8 × 400 + 300 000 = 303 200.\n• D: 4 × 200 000 + 50 = 800 050 (lớn nhất).',
    hints: {
      step1: 'Thực hiện phép nhân trước, phép cộng sau ở cả 4 biểu thức.',
      step2: 'So sánh 4 kết quả: 130 000; 700 300; 303 200; 800 050.',
      step3: 'Biểu thức lớn nhất là D: 4 × 200 000 + 50 = 800 050.',
    },
  }),

  iqMc({
    id: 'toan_iq_cd1_b6_04',
    lessonId: 'toan_iq_cd1_b6',
    sourceRef: 'Chuyên đề 1, Bài 6 – Câu 10',
    difficulty: 'co_ban',
    prompt: '(Bài 6 – Câu 10) Dãy số được viết theo thứ tự từ bé đến lớn là:',
    options: [
      '89124; 89256; 89194; 98295',
      '89194; 89124; 89295; 89259',
      '89295; 89259; 89124; 89194',
      '89124; 89194; 89259; 89295',
    ],
    correctIndex: 3,
    explanation:
      'Các số ở dãy D đều có 5 chữ số và cùng có 89 ở hai hàng đầu. So sánh 3 chữ số cuối: 124 < 194 < 259 < 295 → 89124 < 89194 < 89259 < 89295. Chọn D.',
    hints: {
      step1: 'So sánh lần lượt từng cặp chữ số từ trái sang phải.',
      step2: 'Kiểm tra dãy D: 89124 < 89194 < 89259 < 89295 tăng dần liên tục.',
      step3: 'Đáp án đúng là D: 89124; 89194; 89259; 89295.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd1_b6_05',
    lessonId: 'toan_iq_cd1_b6',
    sourceRef: 'Chuyên đề 1, Bài 6 – Câu 9, Câu 11, Câu 12',
    difficulty: 'co_ban',
    prompt: '(Bài 6 – Câu 9, Câu 11, Câu 12) So sánh và sắp xếp các số sau:',
    expression: 'Tìm số lớn nhất, số bé nhất và sắp xếp từ bé đến lớn',
    steps: [
      {
        label: 'Câu 9: Số lớn nhất trong các số 54678; 45678; 64578; 56789 là:',
        placeholder: 'Nhập số',
        displayAnswer: '64578',
        acceptedAnswers: iqIntAccepted(64578),
      },
      {
        label: 'Câu 11: Các số 683; 836; 863; 638 được viết theo thứ tự từ bé đến lớn là:',
        placeholder: 'Ví dụ: 638; 683; 836; 863',
        displayAnswer: '638; 683; 836; 863',
        acceptedAnswers: [
          '638; 683; 836; 863',
          '638, 683, 836, 863',
          '638 < 683 < 836 < 863',
          '638;683;836;863',
        ],
      },
      {
        label: 'Câu 12: Số bé nhất trong các số 9281; 2981; 2819; 2891 là:',
        placeholder: 'Nhập số',
        displayAnswer: '2819',
        acceptedAnswers: iqIntAccepted(2819),
      },
    ],
    hints: {
      step1: 'Các số trong mỗi câu đều có cùng số chữ số nên so sánh từng hàng từ trái sang phải.',
      step2: 'Câu 9 có hàng chục nghìn lớn nhất là 6 (64578); Câu 11 có 638 < 683 < 836 < 863; Câu 12 có 2819 < 2891 < 2981 < 9281.',
      step3:
        '• Câu 9: 64578.\n• Câu 11: 638; 683; 836; 863.\n• Câu 12: 2819.',
    },
    rubricGuide:
      '• Câu 9: 64578.\n• Câu 11: 638; 683; 836; 863.\n• Câu 12: 2819.',
  }),
];
