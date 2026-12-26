import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L25 = 'toan_iq_cd6_d2_5';
const L67 = 'toan_iq_cd6_d6_7';

export const TOAN_IQ_CD6_PART3_QUESTIONS: Question[] = [
  // ======================== DẠNG 2 ========================
  iqFill({
    id: 'toan_iq_cd6_d2_b1',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 2 – Bài 1 (tr. 7, 26)',
    difficulty: 'van_dung',
    prompt: 'Trung bình cộng của hai số là số nhỏ nhất có ba chữ số khác nhau. Biết số lớn hơn trung bình cộng của hai số là 24, tìm số bé.',
    expression: 'TBC = 102; Số lớn − TBC = 24 → Số bé = ?',
    steps: [
      {
        label: 'Số bé',
        placeholder: 'Nhập số bé',
        displayAnswer: '78',
        acceptedAnswers: iqIntAccepted(78),
      },
    ],
    hints: {
      step1: 'Số nhỏ nhất có ba chữ số khác nhau là 102.',
      step2: 'Nếu số lớn hơn trung bình cộng 24 đơn vị thì số bé kém trung bình cộng đúng 24 đơn vị.',
      step3: 'Số bé là: 102 − 24 = 78.',
    },
    rubricGuide: 'Trung bình cộng của hai số là 102. Vì số lớn hơn trung bình cộng 24 đơn vị nên số bé kém trung bình cộng 24 đơn vị: 102 − 24 = 78.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d2_b2',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 2 – Bài 2 (tr. 7, 26)',
    difficulty: 'co_ban',
    prompt: 'Tuổi anh hơn tuổi trung bình cộng của hai anh em là 4 tuổi. Hỏi anh hơn em bao nhiêu tuổi?',
    expression: 'Tuổi anh − TBC(anh, em) = 4 → Anh hơn em = ?',
    steps: [
      {
        label: 'Anh hơn em (tuổi)',
        placeholder: 'Nhập số tuổi',
        displayAnswer: '8',
        acceptedAnswers: iqIntAccepted(8, 'tuổi'),
      },
    ],
    hints: {
      step1: 'Nếu một trong hai số lớn hơn trung bình cộng của chúng a đơn vị thì số đó lớn hơn số còn lại a × 2 đơn vị.',
      step2: 'Ở đây a = 4 tuổi.',
      step3: 'Anh hơn em: 4 × 2 = 8 tuổi.',
    },
    rubricGuide: 'Tuổi anh hơn TBC 4 tuổi nên tuổi em kém TBC 4 tuổi. Vậy anh hơn em: 4 × 2 = 8 (tuổi).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d2_b3',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 2 – Bài 3 (tr. 7, 26)',
    difficulty: 'van_dung',
    prompt: 'Cho hai số biết số lớn là 1516 và số này lớn hơn trung bình cộng của hai số là 173. Tìm số bé.',
    expression: 'Số lớn = 1516; Số lớn − TBC = 173 → Số bé = ?',
    steps: [
      {
        label: 'Số bé',
        placeholder: 'Nhập số bé',
        displayAnswer: '1170',
        acceptedAnswers: iqIntAccepted(1170),
      },
    ],
    hints: {
      step1: 'Số lớn hơn số bé gấp 2 lần khoảng cách từ số lớn đến trung bình cộng.',
      step2: 'Hiệu hai số là 173 × 2 = 346.',
      step3: 'Số bé là: 1516 − 346 = 1170.',
    },
    rubricGuide: 'Số lớn hơn TBC 173 nên số lớn hơn số bé 173 × 2 = 346. Số bé là: 1516 − 346 = 1170.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d2_b4',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 2 – Bài 4 (tr. 7, 26)',
    difficulty: 'co_ban',
    prompt: 'Trung bình cộng của hai số lớn hơn số bé 19 đơn vị. Hỏi số lớn hơn số bé bao nhiêu đơn vị?',
    expression: 'TBC − Số bé = 19 → Số lớn − Số bé = ?',
    steps: [
      {
        label: 'Số lớn hơn số bé (đơn vị)',
        placeholder: 'Nhập số đơn vị',
        displayAnswer: '38',
        acceptedAnswers: iqIntAccepted(38, 'đơn vị'),
      },
    ],
    hints: {
      step1: 'Số bé kém trung bình cộng 19 đơn vị thì số lớn cũng hơn trung bình cộng 19 đơn vị.',
      step2: 'Khoảng cách giữa số lớn và số bé là 19 × 2.',
      step3: 'Số lớn hơn số bé 38 đơn vị.',
    },
    rubricGuide: 'Số lớn hơn số bé là: 19 × 2 = 38 (đơn vị).',
  }),

  // ======================== DẠNG 3 ========================
  iqFill({
    id: 'toan_iq_cd6_d3_b1_2',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 3 – Bài 1 và Bài 2 (tr. 7, 26)',
    difficulty: 'co_ban',
    prompt: 'Áp dụng quy tắc trung bình cộng của dãy số cách đều có lẻ số hạng để giải hai bài sau:',
    expression: 'Bài 1: TBC các số tự nhiên từ 1 đến 9 | Bài 2: Ba số tự nhiên liên tiếp có tổng bằng 15, tìm TBC',
    steps: [
      {
        label: 'Bài 1: TBC các số tự nhiên từ 1 đến 9',
        placeholder: 'Nhập kết quả',
        displayAnswer: '5',
        acceptedAnswers: iqIntAccepted(5),
      },
      {
        label: 'Bài 2: TBC của ba số tự nhiên liên tiếp có tổng bằng 15',
        placeholder: 'Nhập kết quả',
        displayAnswer: '5',
        acceptedAnswers: iqIntAccepted(5),
      },
    ],
    hints: {
      step1: 'Với dãy cách đều có lẻ số hạng, trung bình cộng chính là số nằm ở chính giữa dãy.',
      step2: 'Bài 1: dãy 1; 2; 3; 4; 5; 6; 7; 8; 9 có số ở giữa là 5. Bài 2: 15 : 3 = 5.',
      step3: 'Cả hai bài đều có kết quả là 5.',
    },
    rubricGuide: 'Bài 1: Số chính giữa dãy 1 đến 9 là 5. Bài 2: Trung bình cộng ba số là 15 : 3 = 5.',
  }),

  // ======================== DẠNG 4 ========================
  iqFill({
    id: 'toan_iq_cd6_d4_b1',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 1 (tr. 8, 27)',
    difficulty: 'van_dung',
    prompt: 'Tìm trung bình cộng của tất cả các số có hai chữ số lớn hơn 90.',
    expression: '91; 92; 93; …; 99',
    steps: [
      {
        label: 'Trung bình cộng',
        placeholder: 'Nhập kết quả',
        displayAnswer: '95',
        acceptedAnswers: iqIntAccepted(95),
      },
    ],
    hints: {
      step1: 'Liệt kê dãy số cách đều: 91; 92; …; 99.',
      step2: 'Trung bình cộng của dãy số cách đều bằng 1/2 tổng của số đầu và số cuối.',
      step3: '(91 + 99) : 2 = 190 : 2 = 95.',
    },
    rubricGuide: 'Các số có hai chữ số lớn hơn 90 lập thành dãy cách đều 91; 92; …; 99. Trung bình cộng: (91 + 99) : 2 = 95.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d4_b2',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 2 (tr. 8, 27)',
    difficulty: 'van_dung',
    prompt: 'Tìm trung bình cộng của tất cả các số tự nhiên nhỏ hơn 2015.',
    expression: '0; 1; 2; 3; …; 2014',
    steps: [
      {
        label: 'Trung bình cộng',
        placeholder: 'Nhập kết quả',
        displayAnswer: '1007',
        acceptedAnswers: iqIntAccepted(1007),
      },
    ],
    hints: {
      step1: 'Các số tự nhiên nhỏ hơn 2015 bắt đầu từ 0 và kết thúc ở 2014.',
      step2: 'Áp dụng công thức (số đầu + số cuối) : 2.',
      step3: '(0 + 2014) : 2 = 1007.',
    },
    rubricGuide: 'Dãy số tự nhiên nhỏ hơn 2015 là 0; 1; 2; …; 2014 (dãy cách đều). Trung bình cộng: (0 + 2014) : 2 = 1007.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d4_b3',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 3 (tr. 8, 27)',
    difficulty: 'van_dung',
    prompt: 'Tìm trung bình cộng của tất cả các số lẻ có 3 chữ số.',
    expression: '101; 103; 105; …; 999',
    steps: [
      {
        label: 'Trung bình cộng',
        placeholder: 'Nhập kết quả',
        displayAnswer: '550',
        acceptedAnswers: iqIntAccepted(550),
      },
    ],
    hints: {
      step1: 'Số lẻ nhỏ nhất có 3 chữ số là 101; số lẻ lớn nhất có 3 chữ số là 999.',
      step2: 'Đây là dãy số cách đều 2 đơn vị.',
      step3: 'Trung bình cộng: (101 + 999) : 2 = 1100 : 2 = 550.',
    },
    rubricGuide: 'Các số lẻ có 3 chữ số là 101; 103; …; 999. Trung bình cộng: (101 + 999) : 2 = 550.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d4_b4',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 4 (tr. 8, 27)',
    difficulty: 'nang_cao',
    prompt: 'Tính trung bình cộng của tất cả các số tự nhiên chia cho 5 dư 1 và nhỏ hơn 2015.',
    expression: '1; 6; 11; 16; …; 2011',
    steps: [
      {
        label: 'Trung bình cộng',
        placeholder: 'Nhập kết quả',
        displayAnswer: '1006',
        acceptedAnswers: iqIntAccepted(1006),
      },
    ],
    hints: {
      step1: 'Số nhỏ nhất chia cho 5 dư 1 là 1; số lớn nhất nhỏ hơn 2015 chia cho 5 dư 1 là 2011.',
      step2: 'Dãy cách đều 5 đơn vị nên trung bình cộng bằng trung bình cộng số đầu và số cuối.',
      step3: '(1 + 2011) : 2 = 2012 : 2 = 1006.',
    },
    rubricGuide: 'Dãy số là 1; 6; 11; …; 2011. Trung bình cộng: (1 + 2011) : 2 = 1006.',
  }),
  iqMc({
    id: 'toan_iq_cd6_d4_b5',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 5 (tr. 8, 27–28)',
    difficulty: 'van_dung',
    prompt: 'Trung bình cộng của các số trong dãy số 2; 4; 6; 8; …; 2012; 2014 là:',
    options: ['1080', '1008', '1800', '1480'],
    correctIndex: 1,
    explanation: 'Đây là dãy số chẵn cách đều 2 đơn vị nên trung bình cộng bằng (2 + 2014) : 2 = 2016 : 2 = 1008.',
    hints: {
      step1: 'Xác định số đầu (2) và số cuối (2014) của dãy cách đều.',
      step2: 'Lấy tổng số đầu và số cuối chia cho 2.',
      step3: '(2 + 2014) : 2 = 1008 ⇒ chọn đáp án B.',
    },
  }),
  iqFill({
    id: 'toan_iq_cd6_d4_b6_8',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 6, Bài 7 và Bài 8 (tr. 8, 28)',
    difficulty: 'co_ban',
    prompt: 'Áp dụng tính chất dãy số cách đều, tính trung bình cộng của các dãy số sau (Bài 6 – Bài 8):',
    expression: 'Bài 6: 1; 4; 7; 10; …; 43 | Bài 7: 45; 55; 65; 75; 85 | Bài 8: Các số tròn chục bé hơn 100',
    steps: [
      {
        label: 'Bài 6: TBC dãy 1; 4; 7; 10; …; 43',
        placeholder: 'Nhập kết quả',
        displayAnswer: '22',
        acceptedAnswers: iqIntAccepted(22),
      },
      {
        label: 'Bài 7: TBC của 45; 55; 65; 75; 85',
        placeholder: 'Nhập kết quả',
        displayAnswer: '65',
        acceptedAnswers: iqIntAccepted(65),
      },
      {
        label: 'Bài 8: TBC các số tròn chục bé hơn 100',
        placeholder: 'Nhập kết quả',
        displayAnswer: '50',
        acceptedAnswers: iqIntAccepted(50),
      },
    ],
    hints: {
      step1: 'Dùng công thức (số đầu + số cuối) : 2 cho cả ba dãy số cách đều.',
      step2: 'Bài 6: (1 + 43) : 2; Bài 7: (45 + 85) : 2; Bài 8: dãy 10; 20; …; 90 nên (10 + 90) : 2.',
      step3: 'Kết quả lần lượt là: 22; 65; 50.',
    },
    rubricGuide: 'Bài 6: (1 + 43) : 2 = 22. Bài 7: (45 + 85) : 2 = 65. Bài 8: (10 + 90) : 2 = 50.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d4_b9',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 9 (tr. 8, 28)',
    difficulty: 'van_dung',
    prompt: 'Tìm trung bình cộng của tất cả các số lẻ có 3 chữ số và chia hết cho 5.',
    expression: '105; 115; 125; …; 995',
    steps: [
      {
        label: 'Trung bình cộng',
        placeholder: 'Nhập kết quả',
        displayAnswer: '550',
        acceptedAnswers: iqIntAccepted(550),
      },
    ],
    hints: {
      step1: 'Số lẻ chia hết cho 5 có chữ số tận cùng là 5.',
      step2: 'Số nhỏ nhất có 3 chữ số tận cùng 5 là 105; số lớn nhất là 995.',
      step3: 'Trung bình cộng: (105 + 995) : 2 = 1100 : 2 = 550.',
    },
    rubricGuide: 'Dãy số là 105; 115; …; 995 (cách đều 10 đơn vị). Trung bình cộng: (105 + 995) : 2 = 550.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d4_b10',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 4 – Bài 10 (tr. 8, 28)',
    difficulty: 'van_dung',
    prompt: 'Tìm trung bình cộng của tất cả các số lẻ liên tiếp từ 15 đến 2011.',
    expression: '15; 17; 19; …; 2011',
    steps: [
      {
        label: 'Trung bình cộng',
        placeholder: 'Nhập kết quả',
        displayAnswer: '1013',
        acceptedAnswers: iqIntAccepted(1013),
      },
    ],
    hints: {
      step1: 'Các số lẻ liên tiếp lập thành dãy số cách đều 2 đơn vị.',
      step2: 'Tính (15 + 2011) : 2.',
      step3: '2026 : 2 = 1013.',
    },
    rubricGuide: 'Trung bình cộng của dãy số lẻ 15; 17; …; 2011 là: (15 + 2011) : 2 = 1013.',
  }),

  // ======================== DẠNG 5 ========================
  iqFill({
    id: 'toan_iq_cd6_d5_b1',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 5 – Bài 1 (tr. 8, 28)',
    difficulty: 'co_ban',
    prompt: 'Con lợn nặng 164 kg, con bò nặng 248 kg, còn con trâu nặng bằng trung bình cộng của bò và lợn. Hỏi trung bình mỗi con nặng bao nhiêu ki-lô-gam?',
    expression: 'Lợn: 164 kg; Bò: 248 kg; Trâu = TBC(Lợn, Bò)',
    steps: [
      {
        label: 'Cân nặng trung bình mỗi con (kg)',
        placeholder: 'Nhập số kg',
        displayAnswer: '206',
        acceptedAnswers: iqIntAccepted(206, 'kg'),
      },
    ],
    hints: {
      step1: 'Nếu một số bằng trung bình cộng của các số còn lại thì số đó chính bằng trung bình cộng của tất cả các số.',
      step2: 'Cân nặng con trâu bằng (164 + 248) : 2.',
      step3: '412 : 2 = 206 kg, cũng chính là cân nặng trung bình của cả 3 con.',
    },
    rubricGuide: 'Con trâu nặng bằng TBC của bò và lợn nên cũng bằng TBC của cả 3 con: (164 + 248) : 2 = 206 (kg).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d5_b2',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 5 – Bài 2 (tr. 8, 28–29)',
    difficulty: 'van_dung',
    prompt: 'Một phân xưởng sản xuất trong quý I được 1244 đôi giày, quý II nhiều hơn quý I là 64 đôi giày và quý III sản xuất bằng trung bình cộng của hai quý đầu. Tính tổng số giày phân xưởng sản xuất trong cả 3 quý.',
    expression: 'Quý I: 1244; Quý II: +64; Quý III = TBC(I, II)',
    steps: [
      {
        label: 'Tổng số giày trong 3 quý (đôi)',
        placeholder: 'Nhập số đôi giày',
        displayAnswer: '3828',
        acceptedAnswers: [...iqIntAccepted(3828, 'đôi'), ...iqIntAccepted(3828, 'đôi giày')],
      },
    ],
    hints: {
      step1: 'Tìm số giày quý II và quý III.',
      step2: 'Quý II: 1244 + 64 = 1308 đôi; Quý III: (1244 + 1308) : 2 = 1276 đôi.',
      step3: 'Vì quý III bằng TBC của cả 3 quý nên tổng 3 quý là 1276 × 3 = 3828 đôi giày.',
    },
    rubricGuide: 'Quý II: 1244 + 64 = 1308 (đôi). Quý III: (1244 + 1308) : 2 = 1276 (đôi). Tổng 3 quý: 1276 × 3 = 3828 (đôi giày).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d5_b3',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 5 – Bài 3 (tr. 8, 29)',
    difficulty: 'van_dung',
    prompt: 'Trung bình cộng của bốn số là 144. Biết số thứ tư bằng trung bình cộng của 3 số còn lại nhưng chỉ bằng một nửa số thứ nhất. Tìm số thứ nhất.',
    expression: 'TBC(4 số) = 144; Số 4 = TBC(Số 1, 2, 3) = 1/2 × Số 1',
    steps: [
      {
        label: 'Số thứ nhất',
        placeholder: 'Nhập số thứ nhất',
        displayAnswer: '288',
        acceptedAnswers: iqIntAccepted(288),
      },
    ],
    hints: {
      step1: 'Số thứ tư bằng TBC của 3 số còn lại nên cũng chính bằng TBC của cả 4 số.',
      step2: 'Suy ra số thứ tư là 144.',
      step3: 'Số thứ nhất gấp đôi số thứ tư: 144 × 2 = 288.',
    },
    rubricGuide: 'Vì số thứ tư bằng TBC 3 số còn lại nên số thứ tư bằng TBC cả 4 số là 144. Số thứ nhất là: 144 × 2 = 288.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d5_b4',
    lessonId: L25,
    sourceRef: 'Chuyên đề 6 – Dạng 5 – Bài 4 (tr. 8, 29)',
    difficulty: 'van_dung',
    prompt: 'Tổng của ba số là 789. Tìm số thứ nhất biết số thứ nhất bằng trung bình cộng của hai số còn lại.',
    expression: 'Tổng 3 số = 789; Số 1 = TBC(Số 2, Số 3)',
    steps: [
      {
        label: 'Số thứ nhất',
        placeholder: 'Nhập số thứ nhất',
        displayAnswer: '263',
        acceptedAnswers: iqIntAccepted(263),
      },
    ],
    hints: {
      step1: 'Số thứ nhất bằng trung bình cộng của hai số kia nên cũng bằng trung bình cộng của cả 3 số.',
      step2: 'Lấy tổng 3 số chia cho 3.',
      step3: '789 : 3 = 263.',
    },
    rubricGuide: 'Số thứ nhất bằng TBC của hai số kia nên cũng bằng TBC của cả 3 số: 789 : 3 = 263.',
  }),

  // ======================== DẠNG 6 ========================
  iqFill({
    id: 'toan_iq_cd6_d6_vd',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – Ví dụ mẫu (tr. 9)',
    difficulty: 'van_dung',
    prompt: 'Cho ba số 12; 13 và 15. Biết số thứ tư lớn hơn trung bình cộng của cả 4 số là 2 đơn vị. Tìm trung bình cộng của 4 số và tìm số thứ tư.',
    expression: '3 số: 12; 13; 15; Số thứ tư = TBC(4 số) + 2',
    steps: [
      {
        label: 'a) Trung bình cộng của 4 số',
        placeholder: 'Nhập TBC',
        displayAnswer: '14',
        acceptedAnswers: iqIntAccepted(14),
      },
      {
        label: 'b) Số thứ tư',
        placeholder: 'Nhập số thứ tư',
        displayAnswer: '16',
        acceptedAnswers: iqIntAccepted(16),
      },
    ],
    hints: {
      step1: 'Số thứ tư bù thêm 2 đơn vị cho 3 số kia thì tổng mới bằng 3 lần trung bình cộng.',
      step2: 'TBC của 4 số: (12 + 13 + 15 + 2) : 3 = 42 : 3 = 14.',
      step3: 'Số thứ tư: 14 + 2 = 16.',
    },
    rubricGuide: 'TBC của 4 số: (12 + 13 + 15 + 2) : 3 = 14. Số thứ tư: 14 + 2 = 16. Thử lại: (12 + 13 + 15 + 16) : 4 = 14.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_m1_4',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – Bài toán mẫu 1, 2, 3, 4 (tr. 9–11)',
    difficulty: 'nang_cao',
    prompt: 'Quan sát sơ đồ đoạn thẳng minh họa phương pháp giải Dạng 6. Biết lớp 4A trồng được 21 cây, lớp 4B trồng được 22 cây và lớp 4C trồng được 29 cây. Tìm số cây lớp 4D trồng được trong từng trường hợp sau:',
    expression: '4A: 21 cây; 4B: 22 cây; 4C: 29 cây (tổng 72 cây)',
    image: 'cd6_d6_so_do_tbc.svg',
    imageCaption: 'Sơ đồ đoạn thẳng cho 3 trường hợp của lớp 4D so với trung bình cộng cả 4 lớp (Bài toán 2, 3, 4)',
    steps: [
      {
        label: 'Bài toán 1: Lớp 4D bằng TBC của 3 lớp 4A, 4B, 4C',
        placeholder: 'Nhập số cây',
        displayAnswer: '24',
        acceptedAnswers: iqIntAccepted(24, 'cây'),
      },
      {
        label: 'Bài toán 2: Lớp 4D bằng TBC của cả 4 lớp',
        placeholder: 'Nhập số cây',
        displayAnswer: '24',
        acceptedAnswers: iqIntAccepted(24, 'cây'),
      },
      {
        label: 'Bài toán 3: Lớp 4D hơn TBC cả 4 lớp là 3 cây',
        placeholder: 'Nhập số cây',
        displayAnswer: '28',
        acceptedAnswers: iqIntAccepted(28, 'cây'),
      },
      {
        label: 'Bài toán 4: Lớp 4D kém TBC cả 4 lớp là 3 cây',
        placeholder: 'Nhập số cây',
        displayAnswer: '20',
        acceptedAnswers: iqIntAccepted(20, 'cây'),
      },
    ],
    hints: {
      step1: 'Tổng số cây 3 lớp 4A, 4B, 4C là 21 + 22 + 29 = 72 cây.',
      step2: 'BT1 & BT2: TBC = 72 : 3 = 24 cây. BT3: TBC = (72 + 3) : 3 = 25 cây. BT4: TBC = (72 − 3) : 3 = 23 cây.',
      step3: 'Số cây lớp 4D tương ứng là: 24; 24; 25 + 3 = 28; 23 − 3 = 20 cây.',
    },
    rubricGuide: 'Tổng 3 lớp đầu: 21 + 22 + 29 = 72 (cây). Bài toán 1 & 2: 72 : 3 = 24 (cây). Bài toán 3: TBC = (72 + 3) : 3 = 25 → 4D = 25 + 3 = 28 (cây). Bài toán 4: TBC = (72 − 3) : 3 = 23 → 4D = 23 − 3 = 20 (cây).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b1',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 1 (tr. 11, 29)',
    difficulty: 'nang_cao',
    prompt: 'Bốn tổ công nhân chuyển hàng vào kho: tổ một chuyển 18 tấn, tổ hai chuyển 16 tấn, tổ ba chuyển 17 tấn. Tổ bốn chuyển ít hơn mức trung bình của cả 4 tổ là 6 tấn. Hỏi tổ bốn chuyển được bao nhiêu tấn hàng?',
    expression: 'Tổ 1: 18 tấn; Tổ 2: 16 tấn; Tổ 3: 17 tấn; Tổ 4 = TBC − 6',
    steps: [
      {
        label: 'Số hàng tổ bốn chuyển được (tấn)',
        placeholder: 'Nhập số tấn',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9, 'tấn'),
      },
    ],
    hints: {
      step1: 'Tổ 4 kém mức trung bình 6 tấn nên 3 tổ đầu phải bù cho tổ 4 đúng 6 tấn.',
      step2: 'Mức trung bình của cả 4 tổ là: (18 + 16 + 17 − 6) : 3 = 45 : 3 = 15 tấn.',
      step3: 'Tổ bốn chuyển được: 15 − 6 = 9 tấn.',
    },
    rubricGuide: 'Trung bình cộng 4 tổ: (18 + 16 + 17 − 6) : 3 = 15 (tấn). Tổ bốn chuyển được: 15 − 6 = 9 (tấn).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b2',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 2 (tr. 11, 29)',
    difficulty: 'nang_cao',
    prompt: 'Đầu năm học, mẹ mua cho Hà 30 quyển vở và Thu 30 quyển vở. Anh Hải được mua nhiều hơn trung bình cộng số vở của 3 anh em là 8 quyển. Hỏi anh Hải được mẹ mua cho bao nhiêu quyển vở?',
    expression: 'Hà: 30; Thu: 30; Hải = TBC(3 anh em) + 8',
    steps: [
      {
        label: 'Số vở của anh Hải (quyển)',
        placeholder: 'Nhập số quyển vở',
        displayAnswer: '42',
        acceptedAnswers: [...iqIntAccepted(42, 'quyển'), ...iqIntAccepted(42, 'quyển vở')],
      },
    ],
    hints: {
      step1: 'Phần thừa 8 quyển của anh Hải bù vào tổng của Hà và Thu thì được 2 lần trung bình cộng.',
      step2: 'Trung bình cộng của 3 anh em: (30 + 30 + 8) : 2 = 68 : 2 = 34 quyển.',
      step3: 'Anh Hải có: 34 + 8 = 42 quyển vở.',
    },
    rubricGuide: 'TBC của 3 anh em: (30 + 30 + 8) : 2 = 34 (quyển). Số vở của anh Hải: 34 + 8 = 42 (quyển).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b3',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 3 (tr. 11, 29–30)',
    difficulty: 'nang_cao',
    prompt: 'Tùng có 15 viên bi, số bi của Long gấp đôi số bi của Tùng, còn Hải có số bi kém trung bình cộng số bi của cả 3 bạn là 5 viên. Tính số bi của Hải.',
    expression: 'Tùng: 15; Long: ×2; Hải = TBC(3 bạn) − 5',
    steps: [
      {
        label: 'Số bi của Hải (viên)',
        placeholder: 'Nhập số viên bi',
        displayAnswer: '15',
        acceptedAnswers: [...iqIntAccepted(15, 'viên'), ...iqIntAccepted(15, 'viên bi')],
      },
    ],
    hints: {
      step1: 'Long có 15 × 2 = 30 viên bi.',
      step2: 'Tùng và Long phải bù 5 viên cho Hải nên TBC của 3 bạn là (15 + 30 − 5) : 2 = 20 viên.',
      step3: 'Hải có: 20 − 5 = 15 viên bi.',
    },
    rubricGuide: 'Long có: 15 × 2 = 30 (viên). TBC của 3 bạn: (15 + 30 − 5) : 2 = 20 (viên). Số bi của Hải: 20 − 5 = 15 (viên).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b4',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 4 (tr. 11, 30)',
    difficulty: 'nang_cao',
    prompt: 'An có 18 viên bi, Bình có 16 viên bi. Hùng có số bi bằng trung bình cộng số bi của An và Bình cộng thêm 6 viên. Dũng có số bi bằng trung bình cộng số bi của cả 4 bạn. Hỏi Dũng có bao nhiêu viên bi?',
    expression: 'An: 18; Bình: 16; Hùng = TBC(An, Bình) + 6; Dũng = TBC(4 bạn)',
    steps: [
      {
        label: 'Số bi của Dũng (viên)',
        placeholder: 'Nhập số viên bi',
        displayAnswer: '19',
        acceptedAnswers: [...iqIntAccepted(19, 'viên'), ...iqIntAccepted(19, 'viên bi')],
      },
    ],
    hints: {
      step1: 'Tính số bi của Hùng trước: (18 + 16) : 2 + 6.',
      step2: 'Hùng có 17 + 6 = 23 viên bi. Vì Dũng bằng TBC cả 4 bạn nên Dũng cũng bằng TBC của 3 bạn An, Bình, Hùng.',
      step3: 'Dũng có: (18 + 16 + 23) : 3 = 57 : 3 = 19 viên bi.',
    },
    rubricGuide: 'Số bi của Hùng: (18 + 16) : 2 + 6 = 23 (viên). Dũng có số bi bằng TBC cả 4 bạn nên bằng TBC của An, Bình, Hùng: (18 + 16 + 23) : 3 = 19 (viên).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b5',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 5 (tr. 11, 30)',
    difficulty: 'nang_cao',
    prompt: 'Số A ít hơn trung bình cộng của A và 4 số 145; 76; 84; 69 là 6 đơn vị. Tìm số A.',
    expression: '4 số: 145; 76; 84; 69; A = TBC(5 số) − 6',
    steps: [
      {
        label: 'Giá trị của số A',
        placeholder: 'Nhập số A',
        displayAnswer: '86',
        acceptedAnswers: iqIntAccepted(86),
      },
    ],
    hints: {
      step1: 'Bốn số đã cho phải bù cho A đúng 6 đơn vị để đạt mức trung bình của 5 số.',
      step2: 'Trung bình cộng của 5 số: (145 + 76 + 84 + 69 − 6) : 4 = 368 : 4 = 92.',
      step3: 'Số A là: 92 − 6 = 86.',
    },
    rubricGuide: 'TBC của 5 số: (145 + 76 + 84 + 69 − 6) : 4 = 368 : 4 = 92. Vậy A = 92 − 6 = 86.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b6',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 6 (tr. 12, 30)',
    difficulty: 'nang_cao',
    prompt: 'Một cửa hàng tháng thứ nhất bán được 7 tạ hàng, tháng thứ hai bán được 7 tạ, tháng thứ ba bán được 8 tạ, còn tháng thứ tư bán nhiều hơn trung bình cộng của cả 4 tháng là 2 tạ. Hỏi tháng thứ tư bán được bao nhiêu tạ hàng?',
    expression: 'Tháng 1: 7 tạ; Tháng 2: 7 tạ; Tháng 3: 8 tạ; Tháng 4 = TBC + 2',
    steps: [
      {
        label: 'Tháng thứ tư bán được (tạ)',
        placeholder: 'Nhập số tạ',
        displayAnswer: '10',
        acceptedAnswers: iqIntAccepted(10, 'tạ'),
      },
    ],
    hints: {
      step1: 'Tháng thứ tư bù 2 tạ cho 3 tháng đầu thì được 3 lần trung bình cộng.',
      step2: 'Trung bình cộng 4 tháng: (7 + 7 + 8 + 2) : 3 = 24 : 3 = 8 tạ.',
      step3: 'Tháng thứ tư bán: 8 + 2 = 10 tạ.',
    },
    rubricGuide: 'Trung bình cộng cả 4 tháng: (7 + 7 + 8 + 2) : 3 = 8 (tạ). Tháng thứ tư bán được: 8 + 2 = 10 (tạ).',
  }),
  iqFill({
    id: 'toan_iq_cd6_d6_b7',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 6 – BTTL Bài 7 (tr. 12, 30–31)',
    difficulty: 'nang_cao',
    prompt: 'Hồng có 20 nhãn vở, Hoa có số nhãn vở bằng 1/2 số nhãn vở của Hồng. Huệ có số nhãn vở nhiều hơn trung bình cộng của cả 3 bạn là 6 nhãn vở. Hỏi Huệ có bao nhiêu nhãn vở?',
    expression: 'Hồng: 20; Hoa = 1/2 × 20; Huệ = TBC(3 bạn) + 6',
    steps: [
      {
        label: 'Số nhãn vở của Huệ',
        placeholder: 'Nhập số nhãn vở',
        displayAnswer: '24',
        acceptedAnswers: [...iqIntAccepted(24, 'nhãn vở'), ...iqIntAccepted(24, 'cái')],
      },
    ],
    hints: {
      step1: 'Tìm số nhãn vở của Hoa: 20 : 2 = 10 nhãn vở.',
      step2: 'Trung bình cộng 3 bạn: (20 + 10 + 6) : 2 = 36 : 2 = 18 nhãn vở.',
      step3: 'Huệ có: 18 + 6 = 24 nhãn vở.',
    },
    rubricGuide: 'Hoa có: 20 × 1/2 = 10 (nhãn vở). TBC của 3 bạn: (20 + 10 + 6) : 2 = 18 (nhãn vở). Huệ có: 18 + 6 = 24 (nhãn vở).',
  }),

  // ======================== DẠNG 7 ========================
  iqFill({
    id: 'toan_iq_cd6_d7_b1_4',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 7 – Bài 1 đến Bài 4 (tr. 12, 31)',
    difficulty: 'van_dung',
    prompt: 'Áp dụng công thức tìm số lớn nhất khi biết trung bình cộng b của a số cách đều khoảng cách d: Số lớn nhất = b + (a − 1) : 2 × d. Giải các bài 1 – 4:',
    expression: 'B1: 3 số chẵn liên tiếp TBC 12 | B2: 3 số lẻ liên tiếp TBC 95 | B3: 5 số tự nhiên liên tiếp TBC 2012 | B4: Tổng 3 số lẻ liên tiếp bằng 621',
    steps: [
      {
        label: 'Bài 1: Số lớn nhất (3 số chẵn liên tiếp, TBC = 12)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '14',
        acceptedAnswers: iqIntAccepted(14),
      },
      {
        label: 'Bài 2: Số lớn nhất (3 số lẻ liên tiếp, TBC = 95)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '97',
        acceptedAnswers: iqIntAccepted(97),
      },
      {
        label: 'Bài 3: Số lớn nhất (5 số tự nhiên liên tiếp, TBC = 2012)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '2014',
        acceptedAnswers: iqIntAccepted(2014),
      },
      {
        label: 'Bài 4: Số lớn nhất (3 số lẻ liên tiếp, tổng = 621)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '209',
        acceptedAnswers: iqIntAccepted(209),
      },
    ],
    hints: {
      step1: 'Xác định trung bình cộng b, số lượng số a và khoảng cách d (d = 1 với số tự nhiên liên tiếp; d = 2 với số chẵn hoặc lẻ liên tiếp).',
      step2: 'Bài 4 có TBC là 621 : 3 = 207.',
      step3: 'Bài 1: 12 + 2 = 14; Bài 2: 95 + 2 = 97; Bài 3: 2012 + 2 = 2014; Bài 4: 207 + 2 = 209.',
    },
    rubricGuide: 'B1: 12 + (3 − 1) : 2 × 2 = 14. B2: 95 + 2 = 97. B3: 2012 + (5 − 1) : 2 × 1 = 2014. B4: 621 : 3 + 2 = 209.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d7_b5_8',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 7 – Bài 5 đến Bài 8 (tr. 12, 31)',
    difficulty: 'van_dung',
    prompt: 'Tìm số lớn nhất trong mỗi dãy số cách đều sau (Bài 5 – Bài 8):',
    expression: 'B5: 13 số tự nhiên liên tiếp TBC 1945 | B6: 3 số lẻ liên tiếp TBC 199 | B7: 5 số tự nhiên liên tiếp TBC 2013 | B8: 10 số lẻ liên tiếp TBC 260',
    steps: [
      {
        label: 'Bài 5: Số lớn nhất (13 số tự nhiên liên tiếp, TBC = 1945)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '1951',
        acceptedAnswers: iqIntAccepted(1951),
      },
      {
        label: 'Bài 6: Số lớn nhất (3 số lẻ liên tiếp, TBC = 199)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '201',
        acceptedAnswers: iqIntAccepted(201),
      },
      {
        label: 'Bài 7: Số lớn nhất (5 số tự nhiên liên tiếp, TBC = 2013)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '2015',
        acceptedAnswers: iqIntAccepted(2015),
      },
      {
        label: 'Bài 8: Số lớn nhất (10 số lẻ liên tiếp, TBC = 260)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '269',
        acceptedAnswers: iqIntAccepted(269),
      },
    ],
    hints: {
      step1: 'Dùng công thức Số lớn nhất = b + (a − 1) × d : 2.',
      step2: 'Bài 5: 1945 + 12 : 2 = 1951; Bài 6: 199 + 2 = 201; Bài 7: 2013 + 2 = 2015.',
      step3: 'Bài 8: 260 + (10 − 1) × 2 : 2 = 260 + 9 = 269.',
    },
    rubricGuide: 'B5: 1945 + 6 = 1951. B6: 199 + 2 = 201. B7: 2013 + 2 = 2015. B8: 260 + 9 = 269.',
  }),
  iqFill({
    id: 'toan_iq_cd6_d7_b9_13',
    lessonId: L67,
    sourceRef: 'Chuyên đề 6 – Dạng 7 – Bài 9 đến Bài 13 (tr. 12, 31)',
    difficulty: 'nang_cao',
    prompt: 'Tìm số lớn nhất (Bài 9, 10, 11, 13) và số bé nhất (Bài 12) của các dãy số cách đều sau:',
    expression: 'B9: 20 số chẵn liên tiếp TBC 101 | B10: 15 số lẻ liên tiếp TBC 121 | B11: 7 số lẻ liên tiếp TBC 175 | B12: Tổng 4 số chẵn liên tiếp bằng 1196 (tìm số bé nhất) | B13: 3 số chẵn liên tiếp TBC 34',
    steps: [
      {
        label: 'Bài 9: Số lớn nhất (20 số chẵn liên tiếp, TBC = 101)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '120',
        acceptedAnswers: iqIntAccepted(120),
      },
      {
        label: 'Bài 10: Số lớn nhất (15 số lẻ liên tiếp, TBC = 121)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '135',
        acceptedAnswers: iqIntAccepted(135),
      },
      {
        label: 'Bài 11: Số lớn nhất (7 số lẻ liên tiếp, TBC = 175)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '181',
        acceptedAnswers: iqIntAccepted(181),
      },
      {
        label: 'Bài 12: Số bé nhất (4 số chẵn liên tiếp, tổng = 1196)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '296',
        acceptedAnswers: iqIntAccepted(296),
      },
      {
        label: 'Bài 13: Số lớn nhất (3 số chẵn liên tiếp, TBC = 34)',
        placeholder: 'Nhập kết quả',
        displayAnswer: '36',
        acceptedAnswers: iqIntAccepted(36),
      },
    ],
    hints: {
      step1: 'Với d = 2, (a − 1) × 2 : 2 = a − 1. Nên Số lớn nhất = b + (a − 1) và Số bé nhất = b − (a − 1).',
      step2: 'Bài 12: TBC = 1196 : 4 = 299 ⇒ Số bé nhất = 299 − 3 = 296.',
      step3: 'Kết quả lần lượt: 120; 135; 181; 296; 36.',
    },
    rubricGuide: 'B9: 101 + 19 = 120. B10: 121 + 14 = 135. B11: 175 + 6 = 181. B12: TBC = 1196 : 4 = 299 → Số bé nhất = 299 − 3 = 296. B13: 34 + 2 = 36.',
  }),
];
