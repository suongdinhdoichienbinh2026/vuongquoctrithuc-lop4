import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc, iqTf } from './toanIqHelpers';

const L = 'toan_iq_cd9_d1_5';

export const TOAN_IQ_CD9_PART1_QUESTIONS: Question[] = [
  // ── Dạng 1: 5 Bài minh họa + 3 BTTL (8 câu) ──────────────────────────────
  iqFill({
    id: 'toan_iq_cd9_d1_mh1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài minh họa 1 (tr. 2)',
    difficulty: 'co_ban',
    prompt: 'Dạng 1 – Bài minh họa 1: Điền thêm 3 số hạng tiếp theo vào dãy số: 1, 3, 4, 7, 11, 18, 29, 47, ...',
    expression: '1, 3, 4, 7, 11, 18, 29, 47, ..., ..., ...',
    steps: [
      { label: 'Số hạng tiếp theo thứ 1', placeholder: 'Nhập số', displayAnswer: '76', acceptedAnswers: iqIntAccepted(76) },
      { label: 'Số hạng tiếp theo thứ 2', placeholder: 'Nhập số', displayAnswer: '123', acceptedAnswers: iqIntAccepted(123) },
      { label: 'Số hạng tiếp theo thứ 3', placeholder: 'Nhập số', displayAnswer: '199', acceptedAnswers: iqIntAccepted(199) },
    ],
    hints: {
      step1: 'Kiểm tra tổng hai số liền trước: 1 + 3 = 4; 3 + 4 = 7; 4 + 7 = 11.',
      step2: 'Mỗi số hạng từ thứ 3 trở đi bằng tổng hai số đứng liền trước nó.',
      step3: 'Ba số tiếp theo là 29 + 47 = 76; 47 + 76 = 123; 76 + 123 = 199.',
    },
    rubricGuide:
      'Quy luật: Kể từ số hạng thứ 3, mỗi số hạng bằng tổng hai số hạng liền trước.\nBa số tiếp theo: 29 + 47 = 76; 47 + 76 = 123; 76 + 123 = 199.\nĐáp số: 76; 123; 199.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_mh2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài minh họa 2 (tr. 2–3)',
    difficulty: 'co_ban',
    prompt: 'Dạng 1 – Bài minh họa 2: Viết tiếp 3 số hạng vào dãy số: 1, 2, 3, 6, 11, 20, ...',
    expression: '1, 2, 3, 6, 11, 20, ..., ..., ...',
    steps: [
      { label: 'Số hạng tiếp theo thứ 1', placeholder: 'Nhập số', displayAnswer: '37', acceptedAnswers: iqIntAccepted(37) },
      { label: 'Số hạng tiếp theo thứ 2', placeholder: 'Nhập số', displayAnswer: '68', acceptedAnswers: iqIntAccepted(68) },
      { label: 'Số hạng tiếp theo thứ 3', placeholder: 'Nhập số', displayAnswer: '125', acceptedAnswers: iqIntAccepted(125) },
    ],
    hints: {
      step1: 'Nhận xét: 6 = 1 + 2 + 3; 11 = 2 + 3 + 6; 20 = 3 + 6 + 11.',
      step2: 'Mỗi số hạng kể từ thứ 4 bằng tổng ba số hạng liền trước nó.',
      step3: 'Ba số tiếp theo là 6 + 11 + 20 = 37; 11 + 20 + 37 = 68; 20 + 37 + 68 = 125.',
    },
    rubricGuide:
      'Quy luật: Từ số hạng thứ 4, mỗi số hạng bằng tổng ba số liền trước.\nBa số tiếp theo: 37; 68; 125.\nĐáp số: 37; 68; 125.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_mh3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài minh họa 3 (tr. 3)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 1 – Bài minh họa 3: Tìm số hạng đầu tiên của mỗi dãy số sau, biết rằng mỗi dãy có 10 số hạng:\na) ..., ..., 32, 64, 128, 256, 512, 1024\nb) ..., ..., 40, 50, 60, 70, 80, 90, 100',
    expression: 'Mỗi dãy gồm đúng 10 số hạng',
    steps: [
      { label: 'Câu a: Số hạng đầu tiên', placeholder: 'Nhập số', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2) },
      { label: 'Câu b: Số hạng đầu tiên', placeholder: 'Nhập số', displayAnswer: '10', acceptedAnswers: iqIntAccepted(10) },
    ],
    hints: {
      step1: 'Câu a: mỗi số sau gấp đôi số trước; đếm ngược từ số thứ 10 (1024) về số thứ 1.',
      step2: 'Câu b: mỗi số bằng 10 nhân với số thứ tự của nó.',
      step3: 'Câu a: số đầu tiên là 2. Câu b: số đầu tiên là 10.',
    },
    rubricGuide:
      'a) Quy luật nhân 2: số thứ 5 là 32 ⇒ thứ 4 là 16, thứ 3 là 8, thứ 2 là 4, thứ 1 là 2.\nb) Quy luật: số thứ n bằng 10 × n ⇒ số đầu tiên là 10 × 1 = 10.\nĐáp số: a) 2; b) 10.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_mh4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài minh họa 4 (tr. 3–4)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 1 – Bài minh họa 4: Tìm các số còn thiếu trong hai dãy số sau:\na) 3, 6, 12, ..., ..., 96\nb) 3, 5, 9, ..., ..., 65',
    expression: 'a) 3, 6, 12, ?, ?, 96  |  b) 3, 5, 9, ?, ?, 65',
    steps: [
      { label: 'Câu a – Số còn thiếu thứ nhất', placeholder: 'Nhập số', displayAnswer: '24', acceptedAnswers: iqIntAccepted(24) },
      { label: 'Câu a – Số còn thiếu thứ hai', placeholder: 'Nhập số', displayAnswer: '48', acceptedAnswers: iqIntAccepted(48) },
      { label: 'Câu b – Số còn thiếu thứ nhất', placeholder: 'Nhập số', displayAnswer: '17', acceptedAnswers: iqIntAccepted(17) },
      { label: 'Câu b – Số còn thiếu thứ hai', placeholder: 'Nhập số', displayAnswer: '33', acceptedAnswers: iqIntAccepted(33) },
    ],
    hints: {
      step1: 'Câu a: mỗi số sau bằng số liền trước nhân 2 (12 × 2 = 24; 24 × 2 = 48; 48 × 2 = 96).',
      step2: 'Câu b: mỗi số sau bằng 2 lần số liền trước trừ đi 1 (3 × 2 − 1 = 5; 5 × 2 − 1 = 9).',
      step3: 'Câu a: 24 và 48. Câu b: 9 × 2 − 1 = 17 và 17 × 2 − 1 = 33.',
    },
    rubricGuide:
      'a) Nhân đôi liên tiếp: 12 × 2 = 24; 24 × 2 = 48 (48 × 2 = 96 đúng).\nb) Nhân 2 rồi trừ 1: 9 × 2 − 1 = 17; 17 × 2 − 1 = 33 (33 × 2 − 1 = 65 đúng).\nĐáp số: a) 24; 48 — b) 17; 33.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_mh5',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài minh họa 5 (tr. 4)',
    difficulty: 'nang_cao',
    prompt:
      'Dạng 1 – Bài minh họa 5: Lúc 6 giờ sáng, một người đi từ A đến C và một người đi từ C đến A; cả hai cùng đến đích lúc 3 giờ chiều. Người đi từ A giờ đầu đi được 20 km, cứ mỗi giờ sau giảm đi 2 km. Người đi từ C giờ cuối cùng đi được 20 km, cứ mỗi giờ trước đó giảm 2 km. Tính quãng đường AC.',
    expression: 'Từ 6 giờ đến 15 giờ = 9 giờ; quãng đường mỗi giờ: 20, 18, 16, ..., 4',
    steps: [
      { label: 'Quãng đường AC (km)', placeholder: 'Nhập số km', displayAnswer: '108', acceptedAnswers: iqIntAccepted(108, 'km') },
    ],
    hints: {
      step1: '3 giờ chiều là 15 giờ ⇒ thời gian mỗi người đi hết quãng đường AC là 15 − 6 = 9 giờ.',
      step2: 'Quãng đường người đi từ A đi trong 9 giờ là: 20 + 18 + 16 + 14 + 12 + 10 + 8 + 6 + 4.',
      step3: 'Tổng quãng đường AC = (20 + 4) × 9 : 2 = 108 km.',
    },
    rubricGuide:
      'Đổi 3 giờ chiều = 15 giờ. Thời gian đi hết AC là: 15 − 6 = 9 (giờ).\nQuãng đường mỗi giờ tạo thành dãy 9 số: 20, 18, 16, 14, 12, 10, 8, 6, 4.\nQuãng đường AC là: 20 + 18 + 16 + 14 + 12 + 10 + 8 + 6 + 4 = 108 (km).\nĐáp số: 108 km.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài tập tự luyện Bài 1 (tr. 4, 17)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 1 – Bài 1: Cho dãy số: 13, 19, 25, 31, ...\n"Dãy số vừa được viết ra / Ba số viết tiếp là ba số nào?" Hãy viết 3 số tiếp theo.',
    expression: '13, 19, 25, 31, ..., ..., ...',
    steps: [
      { label: 'Số tiếp theo thứ 1', placeholder: 'Nhập số', displayAnswer: '37', acceptedAnswers: iqIntAccepted(37) },
      { label: 'Số tiếp theo thứ 2', placeholder: 'Nhập số', displayAnswer: '43', acceptedAnswers: iqIntAccepted(43) },
      { label: 'Số tiếp theo thứ 3', placeholder: 'Nhập số', displayAnswer: '49', acceptedAnswers: iqIntAccepted(49) },
    ],
    hints: {
      step1: 'Tìm hiệu giữa hai số liên tiếp: 19 − 13 = 6; 25 − 19 = 6.',
      step2: 'Mỗi số đứng sau bằng số liền trước cộng 6.',
      step3: 'Ba số viết tiếp là 37; 43; 49.',
    },
    rubricGuide:
      'Quy luật: cộng thêm 6 liên tiếp.\nBa số tiếp theo: 31 + 6 = 37; 37 + 6 = 43; 43 + 6 = 49.\nĐáp số: 37; 43; 49.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài tập tự luyện Bài 2 (tr. 4, 17)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 1 – Bài 2: Tìm và viết ra các số hạng còn thiếu trong các dãy số sau:\na) 7, 11, 15, ..., ..., 27, 31\nb) 103, 99, 95, ..., ..., ..., 79, 75',
    expression: 'a) tăng dần (+4)  |  b) giảm dần (−4)',
    steps: [
      { label: 'Câu a – Số thiếu 1', placeholder: 'Nhập số', displayAnswer: '19', acceptedAnswers: iqIntAccepted(19) },
      { label: 'Câu a – Số thiếu 2', placeholder: 'Nhập số', displayAnswer: '23', acceptedAnswers: iqIntAccepted(23) },
      { label: 'Câu b – Số thiếu 1', placeholder: 'Nhập số', displayAnswer: '91', acceptedAnswers: iqIntAccepted(91) },
      { label: 'Câu b – Số thiếu 2', placeholder: 'Nhập số', displayAnswer: '87', acceptedAnswers: iqIntAccepted(87) },
      { label: 'Câu b – Số thiếu 3', placeholder: 'Nhập số', displayAnswer: '83', acceptedAnswers: iqIntAccepted(83) },
    ],
    hints: {
      step1: 'Câu a tăng đều 4 đơn vị; câu b giảm đều 4 đơn vị.',
      step2: 'a) 15 + 4 = 19; 19 + 4 = 23. b) 95 − 4 = 91; 91 − 4 = 87; 87 − 4 = 83.',
      step3: 'Đáp số: a) 19; 23 — b) 91; 87; 83.',
    },
    rubricGuide:
      'a) Cộng 4 liên tiếp: 15 + 4 = 19; 19 + 4 = 23 (23 + 4 = 27 đúng).\nb) Trừ 4 liên tiếp: 95 − 4 = 91; 91 − 4 = 87; 87 − 4 = 83 (83 − 4 = 79 đúng).\nĐáp số: a) 19; 23 — b) 91; 87; 83.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d1_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 1, Bài tập tự luyện Bài 3 (tr. 4, 17–18)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 1 – Bài 3: Viết tiếp 3 số hạng vào mỗi dãy số sau (nhập 3 số cách nhau bởi dấu chấm phẩy `;`):\na) 1; 3; 4; 7; 11; 18; ...\nb) 0; 2; 4; 6; 12; 22; ...\nc) 0; 3; 7; 12; ...\nd) 1; 2; 6; 24; ...',
    expression: 'Viết tiếp 3 số hạng cho từng dãy a, b, c, d',
    steps: [
      {
        label: 'Dãy a (3 số tiếp theo)',
        placeholder: 'VD: 29; 47; 76',
        displayAnswer: '29; 47; 76',
        acceptedAnswers: ['29; 47; 76', '29, 47, 76', '29;47;76', '29 47 76'],
      },
      {
        label: 'Dãy b (3 số tiếp theo)',
        placeholder: 'VD: 40; 74; 136',
        displayAnswer: '40; 74; 136',
        acceptedAnswers: ['40; 74; 136', '40, 74, 136', '40;74;136', '40 74 136'],
      },
      {
        label: 'Dãy c (3 số tiếp theo)',
        placeholder: 'VD: 18; 25; 33',
        displayAnswer: '18; 25; 33',
        acceptedAnswers: ['18; 25; 33', '18, 25, 33', '18;25;33', '18 25 33'],
      },
      {
        label: 'Dãy d (3 số tiếp theo)',
        placeholder: 'VD: 120; 720; 5040',
        displayAnswer: '120; 720; 5040',
        acceptedAnswers: ['120; 720; 5040', '120, 720, 5040', '120;720;5040', '120; 720; 5 040'],
      },
    ],
    hints: {
      step1: 'a) Tổng 2 số trước; b) Tổng 3 số trước; c) Cộng lần lượt +3, +4, +5, +6, +7, +8; d) Nhân lần lượt ×2, ×3, ×4, ×5, ×6, ×7.',
      step2: 'd) 24 × 5 = 120; 120 × 6 = 720; 720 × 7 = 5 040.',
      step3: 'a) 29; 47; 76 — b) 40; 74; 136 — c) 18; 25; 33 — d) 120; 720; 5040.',
    },
    rubricGuide:
      'a) Tổng 2 số liền trước: 29; 47; 76.\nb) Tổng 3 số liền trước: 40; 74; 136.\nc) Khoảng cách tăng dần (+3, +4, +5, +6, +7, +8): 18; 25; 33.\nd) Nhân thứ tự: 24 × 5 = 120; 120 × 6 = 720; 720 × 7 = 5 040.\n(Lưu ý: Tài liệu nguồn tr. 18 tính đúng 720 × 7 = 5040 nhưng dòng đáp số gõ nhầm "5240"; kết quả chính xác là 120; 720; 5040.)',
  }),

  // ── Dạng 2: 5 Bài minh họa + 5 BTTL (10 câu) ─────────────────────────────
  iqMc({
    id: 'toan_iq_cd9_d2_mh1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài minh họa 1 (tr. 5)',
    difficulty: 'co_ban',
    prompt: 'Dạng 2 – Bài minh họa 1: Cho dãy số: 3, 6, 9, 12, ... Hỏi số 2015 có phải là số hạng của dãy không? Vì sao?',
    options: [
      'Không, vì mọi số hạng của dãy đều chia hết cho 3, còn 2015 không chia hết cho 3',
      'Có, vì 2015 là số lẻ lớn hơn 12',
      'Có, vì tổng các chữ số của 2015 chia hết cho 3',
      'Không, vì dãy chỉ gồm các số có tối đa 3 chữ số',
    ],
    correctIndex: 0,
    explanation:
      'Các số hạng của dãy đều chia hết cho 3 (3 × n). Số 2015 có tổng chữ số 2 + 0 + 1 + 5 = 8 không chia hết cho 3 nên 2015 không thuộc dãy.',
    hints: {
      step1: 'Xét quy luật dãy: 3 = 3 × 1; 6 = 3 × 2; 9 = 3 × 3; ... (các số chia hết cho 3).',
      step2: 'Kiểm tra tính chia hết cho 3 của 2015: 2 + 0 + 1 + 5 = 8.',
      step3: '8 không chia hết cho 3 nên 2015 không phải là số hạng của dãy.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd9_d2_mh2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài minh họa 2 (tr. 5)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 2 – Bài minh họa 2: Cho dãy số: 2, 6, 10, 14, 18, 22, ...\nViết tiếp 3 số hạng tiếp theo và cho biết số 2015 có thuộc dãy trên không (điền "Có" hoặc "Không").',
    expression: '2, 6, 10, 14, 18, 22, ... (khoảng cách d = 4)',
    steps: [
      {
        label: '3 số hạng tiếp theo',
        placeholder: 'VD: 26; 30; 34',
        displayAnswer: '26; 30; 34',
        acceptedAnswers: ['26; 30; 34', '26, 30, 34', '26;30;34'],
      },
      {
        label: 'Số 2015 có thuộc dãy không?',
        placeholder: 'Có hoặc Không',
        displayAnswer: 'Không',
        acceptedAnswers: ['Không', 'không', 'Khong', 'khong'],
      },
    ],
    hints: {
      step1: 'Mỗi số đứng sau hơn số liền trước 4 đơn vị và mọi số trong dãy đều là số chẵn (chia 4 dư 2).',
      step2: '22 + 4 = 26; 26 + 4 = 30; 30 + 4 = 34. Còn 2015 : 4 = 503 dư 3 (hoặc 2015 là số lẻ).',
      step3: '3 số tiếp theo: 26; 30; 34. Số 2015 không thuộc dãy.',
    },
    rubricGuide:
      'Ba số tiếp theo: 22 + 4 = 26; 26 + 4 = 30; 30 + 4 = 34.\nMọi số hạng trong dãy chia 4 đều dư 2; mà 2015 : 4 = 503 dư 3 nên 2015 không thuộc dãy.',
  }),

  iqTf({
    id: 'toan_iq_cd9_d2_mh3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài minh họa 3 (tr. 6)',
    difficulty: 'van_dung',
    prompt: 'Dạng 2 – Bài minh họa 3: Xác định tính Đúng / Sai của các nhận định sau về các dãy số cho trước:',
    statements: [
      {
        label: 'a1',
        text: 'Số 90 thuộc dãy 70, 75, 80, ...',
        isTrue: true,
        explanation: '90 > 70 và 90 chia hết cho 5 nên 90 thuộc dãy.',
      },
      {
        label: 'a2',
        text: 'Số 586 thuộc dãy 70, 75, 80, ...',
        isTrue: false,
        explanation: '586 không chia hết cho 5 nên không thuộc dãy.',
      },
      {
        label: 'b',
        text: 'Số 2015 thuộc dãy 2, 5, 8, 11, ...',
        isTrue: true,
        explanation: 'Mọi số hạng của dãy chia 3 dư 2; mà 2015 chia 3 cũng dư 2 nên 2015 thuộc dãy.',
      },
      {
        label: 'c',
        text: 'Ít nhất một trong ba số 898, 1000, 2015 thuộc dãy 3, 9, 27, 81, ...',
        isTrue: false,
        explanation: 'Dãy chỉ gồm các số lẻ chia hết cho 3; 898 và 1000 chẵn, còn 2015 không chia hết cho 3 nên cả 3 số đều không thuộc dãy.',
      },
    ],
    hints: {
      step1: 'Tìm đặc điểm chia hết/số dư của từng dãy: dãy a chia hết cho 5; dãy b chia 3 dư 2; dãy c lẻ và chia hết cho 3.',
      step2: 'Kiểm tra từng số 90, 586, 2015, 898, 1000 với đặc điểm tương ứng.',
      step3: 'Đáp án lần lượt là: Đúng, Sai, Đúng, Sai.',
    },
    rubricGuide:
      'a) 90 thuộc dãy (Đúng), 586 không thuộc dãy (Sai).\nb) 2015 chia 3 dư 2 nên thuộc dãy 2, 5, 8, 11, ... (Đúng).\nc) Cả 3 số 898, 1000, 2015 đều không thuộc dãy 3, 9, 27, 81, ... (Sai).',
  }),

  iqMc({
    id: 'toan_iq_cd9_d2_mh4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài minh họa 4 (tr. 6)',
    difficulty: 'van_dung',
    prompt: 'Dạng 2 – Bài minh họa 4: Cho dãy số: 1; 2,6; 4,2; ...; 10,6; 12,2. Nếu viết tiếp thì số 35,8 có thuộc dãy số trên không?',
    options: [
      'Không, vì (35,8 − 1) : 1,6 = 21,75 không phải là số tự nhiên',
      'Có, vì 35,8 lớn hơn 12,2 và có một chữ số ở phần thập phân',
      'Có, vì (35,8 − 1) : 1,6 = 22',
      'Không, vì dãy dừng lại ở 12,2 và không có quy luật cách đều',
    ],
    correctIndex: 0,
    explanation:
      'Khoảng cách của dãy là 1,6. Mọi số hạng trừ đi 1 đều phải chia hết cho 1,6. Ta có (35,8 − 1) : 1,6 = 34,8 : 1,6 = 21,75 nên 35,8 không thuộc dãy.',
    hints: {
      step1: 'Tìm khoảng cách hai số liên tiếp: 2,6 − 1 = 1,6; 4,2 − 2,6 = 1,6.',
      step2: 'Kiểm tra (35,8 − 1) có chia hết cho 1,6 không: 34,8 : 1,6 = 21,75.',
      step3: 'Vì 21,75 không phải số tự nhiên nên 35,8 không thuộc dãy.',
    },
  }),

  iqFill({
    id: 'toan_iq_cd9_d2_mh5',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài minh họa 5 (tr. 6–7)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 2 – Bài minh họa 5: Cho dãy số: 1996, 1993, 1990, 1987, ..., 55, 52, 49.\nTrong các số 100, 123, 456, 789, 1900, 1436, 2015, những số nào thuộc dãy số đã cho?',
    expression: '49 ≤ số hạng ≤ 1996 và số hạng chia 3 dư 1',
    steps: [
      {
        label: 'Các số thuộc dãy (từ bé đến lớn)',
        placeholder: 'VD: 100; 1900',
        displayAnswer: '100; 1900',
        acceptedAnswers: ['100; 1900', '100, 1900', '100 và 1900', '100;1900'],
      },
    ],
    hints: {
      step1: 'Dãy giảm đều 3 đơn vị từ 1996 đến 49; mọi số hạng đều nằm trong [49; 1996] và chia 3 dư 1.',
      step2: '2015 > 1996 (loại); 123, 456, 789 chia hết cho 3 (loại); 1436 chia 3 dư 2 (loại).',
      step3: 'Chỉ có 100 và 1900 chia 3 dư 1 và nằm giữa 49 và 1996.',
    },
    rubricGuide:
      'Dãy gồm các số từ 49 đến 1996 chia cho 3 dư 1.\nKiểm tra: 100 và 1900 chia 3 dư 1 nên thuộc dãy; 2015 > 1996; 123, 456, 789 chia hết cho 3; 1436 chia 3 dư 2 nên đều không thuộc.\nĐáp số: 100 và 1900.',
  }),

  iqTf({
    id: 'toan_iq_cd9_d2_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài tập tự luyện Bài 1 (tr. 7, 19)',
    difficulty: 'co_ban',
    prompt: 'Dạng 2 – Bài 1: Cho dãy số: 1, 6, 11, 16, ... Chọn Đúng / Sai cho các khẳng định sau:',
    statements: [
      {
        label: 'a',
        text: 'Quy luật: kể từ số hạng thứ hai, mỗi số bằng số liền trước cộng thêm 5 (chia 5 dư 1).',
        isTrue: true,
        explanation: '1 + 5 = 6; 6 + 5 = 11; 11 + 5 = 16; mọi số hạng chia 5 đều dư 1.',
      },
      {
        label: 'b',
        text: 'Số 31 là một số hạng của dãy số trên.',
        isTrue: true,
        explanation: '31 : 5 = 6 dư 1 nên 31 thuộc dãy.',
      },
      {
        label: 'c',
        text: 'Số 2015 là một số hạng của dãy số trên.',
        isTrue: false,
        explanation: '2015 chia hết cho 5 (dư 0 ≠ 1) nên 2015 không thuộc dãy.',
      },
    ],
    hints: {
      step1: 'Các số trong dãy là 1, 6, 11, 16, ... đều có chữ số tận cùng là 1 hoặc 6 (chia 5 dư 1).',
      step2: '31 chia 5 dư 1 (thuộc); 2015 chia hết cho 5 (không thuộc).',
      step3: 'Đáp án: a) Đúng, b) Đúng, c) Sai.',
    },
    rubricGuide:
      'a) Đúng (cộng 5 liên tiếp, mỗi số chia 5 dư 1).\nb) Đúng (31 chia 5 dư 1).\nc) Sai (2015 chia hết cho 5 nên không thuộc dãy).',
  }),

  iqTf({
    id: 'toan_iq_cd9_d2_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài tập tự luyện Bài 2 (tr. 7, 19)',
    difficulty: 'co_ban',
    prompt: 'Dạng 2 – Bài 2: Cho dãy số: 1004, 1012, 1020, ..., 2020. Xác định Đúng / Sai:',
    statements: [
      {
        label: 'a',
        text: 'Số 1008 thuộc dãy số trên.',
        isTrue: false,
        explanation: 'Dãy tăng dần 8 đơn vị từ 1004 (1004, 1012, ...), mọi số chia 8 dư 4; 1008 chia hết cho 8 nên không thuộc dãy.',
      },
      {
        label: 'b',
        text: 'Số 2015 thuộc dãy số trên.',
        isTrue: false,
        explanation: 'Mọi số hạng trong dãy đều là số chẵn, còn 2015 là số lẻ nên không thuộc dãy.',
      },
    ],
    hints: {
      step1: 'Dãy có khoảng cách 8 bắt đầu từ 1004 (1004 → 1012 → 1020...).',
      step2: '1008 nằm giữa 1004 và 1012 (bị nhảy qua); 2015 là số lẻ.',
      step3: 'Cả 1008 và 2015 đều không thuộc dãy (Sai, Sai).',
    },
    rubricGuide:
      '1004 + 8 = 1012 nên 1008 không thuộc dãy (1008 chia hết cho 8 còn các số của dãy chia 8 dư 4).\nCác số trong dãy đều là số chẵn nên số lẻ 2015 không thuộc dãy.\n(Lưu ý: Trang 19 phần hướng dẫn gõ nhầm dòng đề thành 2017 nhưng lập luận phía dưới vẫn giải đúng cho 2015.)',
  }),

  iqFill({
    id: 'toan_iq_cd9_d2_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài tập tự luyện Bài 3 (tr. 7, 19)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 2 – Bài 3: Cho dãy số: 1, 9, 17, 25, ...\na) Viết tiếp 3 số hạng tiếp theo của dãy.\nb) Trong hai số 1999 và 2017, số nào thuộc dãy số trên?',
    expression: '1, 9, 17, 25, ... (khoảng cách d = 8, mỗi số chia 8 dư 1)',
    steps: [
      {
        label: 'a) 3 số hạng tiếp theo',
        placeholder: 'VD: 33; 41; 49',
        displayAnswer: '33; 41; 49',
        acceptedAnswers: ['33; 41; 49', '33, 41, 49', '33;41;49'],
      },
      {
        label: 'b) Số thuộc dãy là',
        placeholder: '1999 hoặc 2017',
        displayAnswer: '2017',
        acceptedAnswers: iqIntAccepted(2017),
      },
    ],
    hints: {
      step1: 'Khoảng cách là 8: 25 + 8 = 33; 33 + 8 = 41; 41 + 8 = 49.',
      step2: 'Kiểm tra số dư khi chia cho 8: 1999 : 8 = 249 dư 7; 2017 : 8 = 252 dư 1.',
      step3: 'a) 33; 41; 49. b) Số 2017 thuộc dãy.',
    },
    rubricGuide:
      'a) Cộng 8 liên tiếp: 33; 41; 49.\nb) Mọi số hạng của dãy chia 8 dư 1. Ta có 1999 chia 8 dư 7 (không thuộc); 2017 chia 8 dư 1 nên 2017 thuộc dãy.\nĐáp số: a) 33; 41; 49 — b) 2017.',
  }),

  iqMc({
    id: 'toan_iq_cd9_d2_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài tập tự luyện Bài 4 (tr. 7, 19–20)',
    difficulty: 'co_ban',
    prompt: 'Dạng 2 – Bài 4: Cho dãy số: 3, 8, 13, 18, ... Hỏi có số tự nhiên nào có chữ số tận cùng là 9 mà thuộc dãy số trên không?',
    options: [
      'Không, vì mọi số hạng của dãy chia 5 đều dư 3 (tận cùng 3 hoặc 8), còn số tận cùng là 9 chia 5 dư 4',
      'Có, số 19 và số 29 thuộc dãy số trên',
      'Có, chỉ có duy nhất số 99 thuộc dãy số trên',
      'Không, vì dãy số chỉ gồm các số chẵn',
    ],
    correctIndex: 0,
    explanation:
      'Các số hạng 3, 8, 13, 18, ... cách đều 5 đơn vị nên chia 5 đều dư 3 (tận cùng bằng 3 hoặc 8). Số có tận cùng là 9 chia 5 dư 4 nên không thuộc dãy.',
    hints: {
      step1: 'Viết thêm vài số hạng: 3, 8, 13, 18, 23, 28, ...',
      step2: 'Chữ số tận cùng chỉ lặp lại 3 và 8 (chia 5 dư 3).',
      step3: 'Không có số nào tận cùng là 9 thuộc dãy.',
    },
  }),

  iqTf({
    id: 'toan_iq_cd9_d2_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 2, Bài tập tự luyện Bài 5 (tr. 7, 20)',
    difficulty: 'nang_cao',
    prompt: 'Dạng 2 – Bài 5: Cho dãy số tam giác: 1, 3, 6, 10, 15, ..., 45, 55, ... Xác định Đúng / Sai:',
    statements: [
      {
        label: 'a',
        text: 'Số 1997 là một số hạng của dãy số này.',
        isTrue: false,
        explanation: 'Số thứ n là n × (n + 1) : 2. Nếu bằng 1997 thì n × (n + 1) = 3994, nhưng tích hai số tự nhiên liên tiếp chỉ tận cùng là 0, 2 hoặc 6 (không thể tận cùng là 4) ⇒ 1997 không thuộc dãy.',
      },
      {
        label: 'b',
        text: 'Số 561 là một số hạng của dãy số này.',
        isTrue: true,
        explanation: '561 × 2 = 1122 = 33 × 34 ⇒ n = 33, vậy 561 là số hạng thứ 33 của dãy.',
      },
    ],
    hints: {
      step1: 'Quy luật: số thứ n bằng 1 + 2 + ... + n = n × (n + 1) : 2.',
      step2: 'Nhân đôi số cần kiểm tra và xem có bằng tích hai số tự nhiên liên tiếp không: 1997 × 2 = 3994 (tận cùng 4 → loại); 561 × 2 = 1122 = 33 × 34.',
      step3: 'Đáp án: a) Sai (1997 không thuộc), b) Đúng (561 là số hạng thứ 33).',
    },
    rubricGuide:
      'Số hạng thứ n là n × (n + 1) : 2. Tích hai số tự nhiên liên tiếp luôn tận cùng là 0, 2 hoặc 6.\na) 1997 × 2 = 3994 (tận cùng 4) ⇒ 1997 không thuộc dãy (Sai).\nb) 561 × 2 = 1122 = 33 × 34 ⇒ 561 là số hạng thứ 33 của dãy (Đúng).',
  }),

  // ── Dạng 3: 6 Bài minh họa + 5 BTTL (11 câu) ─────────────────────────────
  iqFill({
    id: 'toan_iq_cd9_d3_mh1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài minh họa 1 (tr. 7–8)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài minh họa 1: Cho dãy số: 2; 4; 6; 8; 10; 12; ... Tìm số hạng thứ 2016 của dãy số trên.',
    expression: 'Số hạng thứ n = (n − 1) × d + Số đầu',
    steps: [
      { label: 'Số hạng thứ 2016 là', placeholder: 'Nhập số', displayAnswer: '4032', acceptedAnswers: iqIntAccepted(4032) },
    ],
    hints: {
      step1: 'Dãy số chẵn bắt đầu từ 2, khoảng cách d = 2.',
      step2: 'Số hạng thứ 2016 = (2016 − 1) × 2 + 2 = 2016 × 2.',
      step3: 'Số hạng thứ 2016 là 4 032.',
    },
    rubricGuide: 'Số hạng thứ 2016 của dãy là: (2016 − 1) × 2 + 2 = 4 032.\nĐáp số: 4 032.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_mh2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài minh họa 2 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài minh họa 2: Cho dãy số: 11; 14; 17; ...; 65; 68. Hãy xác định dãy trên có bao nhiêu số hạng?',
    expression: '(68 − 11) : 3 + 1 = ?',
    steps: [
      { label: 'Số số hạng của dãy', placeholder: 'Nhập số', displayAnswer: '20', acceptedAnswers: iqIntAccepted(20, 'số hạng') },
    ],
    hints: {
      step1: 'Khoảng cách d = 14 − 11 = 3.',
      step2: 'Áp dụng công thức: (Số cuối − Số đầu) : d + 1.',
      step3: '(68 − 11) : 3 + 1 = 20 số hạng.',
    },
    rubricGuide: 'Số các số hạng của dãy là: (68 − 11) : 3 + 1 = 20 (số hạng).\nĐáp số: 20 số hạng.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_mh3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài minh họa 3 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài minh họa 3: Cho dãy số: 2, 4, 6, 8, 10, ..., 1992. Hãy xác định dãy trên có bao nhiêu số hạng?',
    expression: '(1992 − 2) : 2 + 1 = ?',
    steps: [
      { label: 'Số số hạng của dãy', placeholder: 'Nhập số', displayAnswer: '996', acceptedAnswers: iqIntAccepted(996, 'số hạng') },
    ],
    hints: {
      step1: 'Đây là dãy số chẵn cách đều 2 đơn vị.',
      step2: '(1992 − 2) : 2 + 1 = 1990 : 2 + 1.',
      step3: 'Dãy có 996 số hạng.',
    },
    rubricGuide: 'Số các số hạng của dãy là: (1992 − 2) : 2 + 1 = 996 (số hạng).\nĐáp số: 996 số hạng.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_mh4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài minh họa 4 (tr. 8)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài minh họa 4: Cho 1, 3, 5, 7, ... là dãy số lẻ liên tiếp đầu tiên. Hỏi số 1981 là số hạng thứ bao nhiêu trong dãy số này?',
    expression: '(1981 − 1) : 2 + 1 = ?',
    steps: [
      { label: 'Số 1981 là số hạng thứ', placeholder: 'Nhập thứ tự', displayAnswer: '991', acceptedAnswers: iqIntAccepted(991) },
    ],
    hints: {
      step1: 'Dãy số lẻ bắt đầu từ 1, khoảng cách d = 2.',
      step2: 'Số thứ tự = (1981 − 1) : 2 + 1 = 990 + 1.',
      step3: 'Số 1981 là số hạng thứ 991.',
    },
    rubricGuide: 'Ta có 1981 = 1 + 2 × 990, nên số 1981 là số hạng thứ: 990 + 1 = 991.\nĐáp số: thứ 991.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_mh5',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài minh họa 5 (tr. 9)',
    difficulty: 'nang_cao',
    prompt: 'Dạng 3 – Bài minh họa 5: Cho dãy số: 3, 18, 48, 93, 153, ...\na) Tìm số hạng thứ 100 của dãy.\nb) Số 11 703 là số hạng thứ bao nhiêu của dãy?',
    expression: 'Số hạng thứ n = 3 + 15 × (1 + 2 + ... + (n − 1))',
    steps: [
      { label: 'a) Số hạng thứ 100', placeholder: 'Nhập số', displayAnswer: '74253', acceptedAnswers: iqIntAccepted(74253) },
      { label: 'b) Số 11 703 là số hạng thứ', placeholder: 'Nhập thứ tự', displayAnswer: '40', acceptedAnswers: iqIntAccepted(40) },
    ],
    hints: {
      step1: 'Hiệu liên tiếp là 15 × 1, 15 × 2, 15 × 3, 15 × 4, ... ⇒ số thứ n = 3 + 15 × (n − 1) × n : 2.',
      step2: 'a) 3 + 15 × 99 × 100 : 2 = 74 253. b) (11 703 − 3) × 2 : 15 = 1560 = 39 × 40.',
      step3: 'a) 74 253. b) Số hạng thứ 40.',
    },
    rubricGuide:
      'a) Số hạng thứ 100 là: 3 + 15 × (1 + 2 + ... + 99) = 3 + 15 × (1 + 99) × 99 : 2 = 74 253.\nb) 3 + 15 × n × (n − 1) : 2 = 11 703 ⇒ n × (n − 1) = (11 703 − 3) × 2 : 15 = 1 560 = 40 × 39 ⇒ n = 40.\nĐáp số: a) 74 253; b) thứ 40.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_mh6',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài minh họa 6 (tr. 9)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài minh họa 6: Trong các số có ba chữ số, có bao nhiêu số chia hết cho 4?',
    expression: '100, 104, 108, ..., 996',
    steps: [
      { label: 'Số lượng số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '225', acceptedAnswers: iqIntAccepted(225, 'số') },
    ],
    hints: {
      step1: 'Số có 3 chữ số bé nhất chia hết cho 4 là 100; lớn nhất là 996.',
      step2: 'Áp dụng công thức: (996 − 100) : 4 + 1 = 896 : 4 + 1 = 224 + 1.',
      step3: 'Có 225 số có 3 chữ số chia hết cho 4.',
    },
    rubricGuide:
      'Các số có 3 chữ số chia hết cho 4 lập thành dãy: 100; 104; ...; 996.\nSố các số là: (996 − 100) : 4 + 1 = 225 (số).\n(Lưu ý: Tài liệu nguồn tr. 9 ghi thiếu "+ 1" ở dòng biểu thức nhưng đáp số 225 là chính xác.)\nĐáp số: 225 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài tập tự luyện Bài 1 (tr. 10, 21)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài 1: Cho dãy số: 3, 8, 13, 18, 23, ..., 2018. Tìm xem dãy số có bao nhiêu số hạng?',
    expression: '(2018 − 3) : 5 + 1 = ?',
    steps: [
      { label: 'Số số hạng của dãy', placeholder: 'Nhập số', displayAnswer: '404', acceptedAnswers: iqIntAccepted(404, 'số hạng') },
    ],
    hints: {
      step1: 'Khoảng cách d = 8 − 3 = 5.',
      step2: '(2018 − 3) : 5 + 1 = 2015 : 5 + 1 = 403 + 1.',
      step3: 'Dãy số có 404 số hạng.',
    },
    rubricGuide: 'Số các số hạng của dãy là: (2018 − 3) : 5 + 1 = 404 (số hạng).\nĐáp số: 404 số hạng.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài tập tự luyện Bài 2 (tr. 10, 21)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài 2: Tìm số số hạng của dãy số sau: 1, 4, 7, 10, ..., 2017.',
    expression: '(2017 − 1) : 3 + 1 = ?',
    steps: [
      { label: 'Số số hạng của dãy', placeholder: 'Nhập số', displayAnswer: '673', acceptedAnswers: iqIntAccepted(673, 'số hạng') },
    ],
    hints: {
      step1: 'Khoảng cách d = 4 − 1 = 3.',
      step2: '(2017 − 1) : 3 + 1 = 2016 : 3 + 1 = 672 + 1.',
      step3: 'Dãy có 673 số hạng.',
    },
    rubricGuide: 'Số các số hạng của dãy là: (2017 − 1) : 3 + 1 = 673 (số hạng).\nĐáp số: 673 số hạng.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài tập tự luyện Bài 3 (tr. 10, 21)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài 3: Xét dãy số: 100, 101, ..., 789. Dãy này có bao nhiêu số hạng?',
    expression: '(789 − 100) : 1 + 1 = ?',
    steps: [
      { label: 'Số số hạng của dãy', placeholder: 'Nhập số', displayAnswer: '690', acceptedAnswers: iqIntAccepted(690, 'số') },
    ],
    hints: {
      step1: 'Dãy số tự nhiên liên tiếp (khoảng cách d = 1).',
      step2: '(789 − 100) + 1.',
      step3: 'Dãy có 690 số hạng.',
    },
    rubricGuide: 'Số số hạng của dãy là: (789 − 100) : 1 + 1 = 690 (số).\nĐáp số: 690 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài tập tự luyện Bài 4 (tr. 10, 21)',
    difficulty: 'co_ban',
    prompt: 'Dạng 3 – Bài 4: Có bao nhiêu số tự nhiên chia cho 4 dư 1 mà nhỏ hơn 2017?',
    expression: '1; 5; 9; ...; 2013',
    steps: [
      { label: 'Số lượng số thỏa mãn', placeholder: 'Nhập số', displayAnswer: '504', acceptedAnswers: iqIntAccepted(504, 'số') },
    ],
    hints: {
      step1: 'Số bé nhất chia 4 dư 1 là 1; số lớn nhất nhỏ hơn 2017 chia 4 dư 1 là 2013.',
      step2: '(2013 − 1) : 4 + 1 = 2012 : 4 + 1.',
      step3: 'Có 504 số.',
    },
    rubricGuide:
      'Các số chia 4 dư 1 nhỏ hơn 2017 là: 1; 5; 9; ...; 2013.\nSố các số đó là: (2013 − 1) : 4 + 1 = 504 (số).\nĐáp số: 504 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d3_b5',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 3, Bài tập tự luyện Bài 5 (tr. 10, 21)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 3 – Bài 5: Người ta trồng cây hai bên đường của một đoạn đường quốc lộ dài 21 km. Hỏi phải dùng bao nhiêu cây để đủ trồng trên đoạn đường đó? Biết rằng cây nọ cách cây kia 5 m và hai đầu đường đều có cây.',
    expression: 'Đổi 21 km = 21 000 m; trồng cả 2 bên đường',
    steps: [
      { label: 'Tổng số cây phải trồng', placeholder: 'Nhập số cây', displayAnswer: '8402', acceptedAnswers: iqIntAccepted(8402, 'cây') },
    ],
    hints: {
      step1: 'Đổi 21 km = 21 000 m. Một bên đường trồng: 21 000 : 5 + 1 = 4 201 cây.',
      step2: 'Trồng cả hai bên đường nên nhân 2.',
      step3: '4 201 × 2 = 8 402 cây.',
    },
    rubricGuide:
      'Đổi: 21 km = 21 000 m.\nMột bên đường trồng số cây là: 21 000 : 5 + 1 = 4 201 (cây).\nHai bên đường trồng số cây là: 4 201 × 2 = 8 402 (cây).\nĐáp số: 8 402 cây.',
  }),

  // ── Dạng 4: 3 Bài minh họa (3 câu) ───────────────────────────────────────
  iqFill({
    id: 'toan_iq_cd9_d4_mh1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 4, Bài minh họa 1 (tr. 10)',
    difficulty: 'co_ban',
    prompt: 'Dạng 4 – Bài minh họa 1: Tính giá trị của A biết: A = 1 + 2 + 3 + 4 + ... + 2016.',
    expression: 'A = (2016 + 1) × 2016 : 2',
    steps: [
      { label: 'Giá trị của A', placeholder: 'Nhập số', displayAnswer: '2033136', acceptedAnswers: iqIntAccepted(2033136) },
    ],
    hints: {
      step1: 'Dãy có (2016 − 1) : 1 + 1 = 2016 số hạng.',
      step2: 'Tổng A = (2016 + 1) × 2016 : 2 = 2017 × 1008.',
      step3: 'A = 2 033 136.',
    },
    rubricGuide:
      'Số số hạng của dãy là: (2016 − 1) : 1 + 1 = 2 016 (số hạng).\nGiá trị của A là: (2016 + 1) × 2016 : 2 = 2 033 136.\nĐáp số: 2 033 136.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d4_mh2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 4, Bài minh họa 2 (tr. 10–11)',
    difficulty: 'van_dung',
    prompt: 'Dạng 4 – Bài minh họa 2: Tính tổng 50 số lẻ liên tiếp biết số lẻ lớn nhất trong dãy đó là 2015.',
    expression: 'Số bé nhất = 2015 − (50 − 1) × 2',
    steps: [
      { label: 'Tổng 50 số lẻ đó là', placeholder: 'Nhập tổng', displayAnswer: '98300', acceptedAnswers: iqIntAccepted(98300) },
    ],
    hints: {
      step1: 'Số lẻ bé nhất trong dãy là: 2015 − (50 − 1) × 2 = 2015 − 98 = 1917.',
      step2: 'Tổng 50 số lẻ = (2015 + 1917) × 50 : 2 = 3932 × 25.',
      step3: 'Tổng bằng 98 300.',
    },
    rubricGuide:
      'Số hạng bé nhất là: 2015 − (50 − 1) × 2 = 1 917.\nTổng 50 số lẻ là: (2015 + 1917) × 50 : 2 = 98 300.\nĐáp số: 98 300.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d4_mh3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 4, Bài minh họa 3 (tr. 11)',
    difficulty: 'nang_cao',
    prompt:
      'Dạng 4 – Bài minh họa 3: Một dãy phố có 15 nhà. Số nhà của 15 nhà đó được đánh là các số lẻ liên tiếp, biết tổng của 15 số nhà bằng 915. Hãy cho biết số nhà đầu tiên của dãy phố đó là số nào?',
    expression: 'Tổng = 915; 15 số lẻ liên tiếp (d = 2)',
    steps: [
      { label: 'Số nhà đầu tiên là', placeholder: 'Nhập số nhà', displayAnswer: '47', acceptedAnswers: iqIntAccepted(47) },
    ],
    hints: {
      step1: 'Hiệu giữa số nhà cuối và số nhà đầu là (15 − 1) × 2 = 28.',
      step2: 'Tổng của số nhà đầu và số nhà cuối là 915 × 2 : 15 = 122.',
      step3: 'Số nhà đầu tiên là (122 − 28) : 2 = 47.',
    },
    rubricGuide:
      'Hiệu giữa số nhà cuối và số nhà đầu là: (15 − 1) × 2 = 28.\nTổng của số nhà cuối và số nhà đầu là: 915 × 2 : 15 = 122.\nSố nhà đầu tiên là: (122 − 28) : 2 = 47.\nĐáp số: 47.',
  }),

  // ── Dạng 5: 3 Bài minh họa + 4 BTTL (7 câu) ──────────────────────────────
  iqFill({
    id: 'toan_iq_cd9_d5_mh1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài minh họa 1 (tr. 11)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 5 – Bài minh họa 1: Người ta viết liên tiếp nhóm chữ HOCSINHGIOITINH thành một dãy chữ liên tiếp: HOCSINHGIOITINHHOCSINHGIOI... Hỏi chữ cái thứ 2015 của dãy là chữ cái nào?',
    expression: 'HOCSINHGIOITINH gồm 15 chữ cái; 2015 : 15 = 134 (dư 5)',
    steps: [
      { label: 'Chữ cái thứ 2015 là chữ', placeholder: 'Nhập 1 chữ cái', displayAnswer: 'I', acceptedAnswers: ['I', 'i'] },
    ],
    hints: {
      step1: 'Đếm số chữ cái trong mỗi nhóm HOCSINHGIOITINH: 15 chữ cái.',
      step2: '2015 : 15 = 134 (dư 5) ⇒ chữ cái thứ 2015 là chữ cái thứ 5 trong nhóm.',
      step3: 'H(1) O(2) C(3) S(4) I(5) ⇒ chữ I.',
    },
    rubricGuide:
      'Mỗi nhóm HOCSINHGIOITINH gồm 15 chữ cái.\nTa có: 2015 : 15 = 134 (nhóm) dư 5 chữ cái.\nChữ cái thứ 5 trong nhóm là chữ I (của tiếng SINH).\nĐáp số: Chữ I.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d5_mh2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài minh họa 2 (tr. 12)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 5 – Bài minh họa 2: Một người viết liên tiếp nhóm chữ THIXAHAIDUONG thành dãy THIXAHAIDUONGTHIXAHAIDUONG...\na) Chữ cái thứ 2015 trong dãy là chữ gì?\nb) Nếu đếm được 50 chữ H thì có bao nhiêu chữ A và bao nhiêu chữ N?\nc) Bạn Hải đếm được 2015 chữ A. Bạn ấy đếm Đúng hay Sai?\nd) Tô màu các chữ cái theo thứ tự Xanh, Đỏ, Tím, Vàng lặp lại. Chữ cái thứ 2015 được tô màu gì?',
    expression: 'THIXAHAIDUONG (13 chữ: 2H, 2A, 1N)',
    steps: [
      { label: 'a) Chữ cái thứ 2015', placeholder: 'Nhập chữ cái', displayAnswer: 'G', acceptedAnswers: ['G', 'g'] },
      { label: 'b1) Số chữ A', placeholder: 'Nhập số', displayAnswer: '50', acceptedAnswers: iqIntAccepted(50) },
      { label: 'b2) Số chữ N', placeholder: 'Nhập số', displayAnswer: '25', acceptedAnswers: iqIntAccepted(25) },
      { label: 'c) Bạn Hải đếm Đúng hay Sai?', placeholder: 'Đúng hoặc Sai', displayAnswer: 'Sai', acceptedAnswers: ['Sai', 'sai'] },
      { label: 'd) Màu chữ thứ 2015', placeholder: 'Xanh/Đỏ/Tím/Vàng', displayAnswer: 'Tím', acceptedAnswers: ['Tím', 'tím', 'TÍM', 'Tim', 'tim'] },
    ],
    hints: {
      step1: 'Nhóm gồm 13 chữ cái; 2015 : 13 = 155 (chia hết) ⇒ chữ cuối cùng là G.',
      step2: 'Mỗi nhóm có 2 chữ H, 2 chữ A, 1 chữ N ⇒ 50 chữ H ứng với 25 nhóm ⇒ 50 chữ A, 25 chữ N; số chữ A luôn chẵn nên 2015 là sai.',
      step3: '2015 : 4 = 503 (dư 3) ⇒ màu thứ 3 là Tím.',
    },
    rubricGuide:
      'a) 2015 : 13 = 155 (dư 0) ⇒ chữ G.\nb) 50 chữ H ứng với 25 nhóm ⇒ 50 chữ A và 25 chữ N.\nc) Số chữ A luôn chẵn (2 × số nhóm) mà 2015 lẻ ⇒ bạn Hải đếm Sai.\nd) 2015 : 4 = 503 (dư 3) ⇒ màu Tím.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d5_mh3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài minh họa 3 (tr. 12–13)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 5 – Bài minh họa 3: Bạn Hải Anh cho các viên bi vào hộp lần lượt theo thứ tự: bi xanh, bi đỏ, bi vàng rồi lại xanh, đỏ, vàng... cứ như vậy.\na) Viên bi thứ 2015 có màu gì?\nb) Muốn có 100 viên bi đỏ thì phải bỏ vào hộp ít nhất bao nhiêu viên bi?',
    expression: 'Chu kỳ 3 màu: Xanh (1) – Đỏ (2) – Vàng (3)',
    steps: [
      { label: 'a) Màu viên bi thứ 2015', placeholder: 'Xanh/Đỏ/Vàng', displayAnswer: 'Đỏ', acceptedAnswers: ['Đỏ', 'đỏ', 'ĐỎ', 'Do', 'do', 'bi đỏ'] },
      { label: 'b) Ít nhất số viên bi cần bỏ vào', placeholder: 'Nhập số viên', displayAnswer: '299', acceptedAnswers: iqIntAccepted(299, 'viên') },
    ],
    hints: {
      step1: 'a) 2015 : 3 = 671 (dư 2) ⇒ viên thứ 2 trong nhóm là bi Đỏ.',
      step2: 'b) 99 nhóm đủ có 99 × 3 = 297 viên (99 viên đỏ); thêm 1 xanh + 1 đỏ nữa là đủ 100 viên đỏ.',
      step3: 'a) Đỏ. b) 297 + 2 = 299 viên bi (hoặc 100 × 3 − 1 = 299).',
    },
    rubricGuide:
      'a) 2015 : 3 = 671 (nhóm) dư 2 ⇒ viên bi thứ 2015 có màu Đỏ.\nb) Để có 100 viên đỏ cần 99 nhóm đủ và 2 viên đầu của nhóm thứ 100: 3 × 100 − 1 = 299 (viên bi).\nĐáp số: a) Đỏ; b) 299 viên bi.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d5_b1',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài tập tự luyện Bài 1 (tr. 13, 22)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 5 – Bài 1: Một người viết liên tiếp nhóm chữ TOANNAM thành dãy: TOANNAMTOANNAMTOAN...\na) Chữ cái thứ 2017 trong dãy là chữ gì?\nb) Nếu đếm được 50 chữ N thì dãy có bao nhiêu chữ A và bao nhiêu chữ O?\nc) Một người đếm được 2017 chữ A. Người đó đếm Đúng hay Sai?\nd) Tô màu các chữ cái theo thứ tự Xanh, Đỏ, Tím, Vàng lặp lại. Chữ cái thứ 2017 được tô màu gì?',
    expression: 'TOANNAM gồm 7 chữ cái (2N, 2A, 1O)',
    steps: [
      { label: 'a) Chữ cái thứ 2017', placeholder: 'Nhập chữ cái', displayAnswer: 'T', acceptedAnswers: ['T', 't'] },
      { label: 'b1) Số chữ A', placeholder: 'Nhập số', displayAnswer: '50', acceptedAnswers: iqIntAccepted(50) },
      { label: 'b2) Số chữ O', placeholder: 'Nhập số', displayAnswer: '25', acceptedAnswers: iqIntAccepted(25) },
      { label: 'c) Người đó đếm Đúng hay Sai?', placeholder: 'Đúng hoặc Sai', displayAnswer: 'Sai', acceptedAnswers: ['Sai', 'sai'] },
      { label: 'd) Màu chữ thứ 2017', placeholder: 'Xanh/Đỏ/Tím/Vàng', displayAnswer: 'Xanh', acceptedAnswers: ['Xanh', 'xanh', 'XANH'] },
    ],
    hints: {
      step1: 'a) 2017 : 7 = 288 (dư 1) ⇒ chữ T.',
      step2: 'b) Mỗi nhóm có 2N, 2A, 1O ⇒ 50 chữ N ứng với 25 nhóm ⇒ 50 chữ A và 25 chữ O. c) Số chữ A chẵn nên 2017 là Sai.',
      step3: 'd) 2017 : 4 = 504 (dư 1) ⇒ màu Xanh.',
    },
    rubricGuide:
      'a) 2017 : 7 = 288 (dư 1) ⇒ chữ T.\nb) Mỗi nhóm có 2 chữ N, 2 chữ A, 1 chữ O ⇒ 50 chữ N tương ứng 25 nhóm nên có 50 chữ A và 25 chữ O. (Lưu ý: tr. 22 tài liệu gốc gõ nhầm "50 chữ N" thay cho "50 chữ A".)\nc) Số chữ A luôn chẵn mà 2017 lẻ ⇒ đếm Sai.\nd) 2017 : 4 = 504 (dư 1) ⇒ màu Xanh.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d5_b2',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài tập tự luyện Bài 2 (tr. 13, 22)',
    difficulty: 'nang_cao',
    prompt:
      'Dạng 5 – Bài 2: Người ta viết các chữ cái D, A, Y, T, O, T, H, O, C, T, O, T, ... thành dãy DAYTOTHOCTOTDAYTOT... bằng 3 màu Xanh, Đỏ, Tím, mỗi tiếng một màu (DAY xanh, TOT đỏ, HOC tím, TOT xanh, ...). Hỏi chữ cái thứ 2017 là chữ cái gì và có màu gì?',
    expression: 'Mỗi nhóm DAYTOTHOCTOT gồm 12 chữ cái (4 tiếng)',
    steps: [
      { label: 'Chữ cái thứ 2017 là chữ', placeholder: 'Nhập chữ cái', displayAnswer: 'D', acceptedAnswers: ['D', 'd'] },
      { label: 'Màu của chữ cái thứ 2017', placeholder: 'Xanh/Đỏ/Tím', displayAnswer: 'Xanh', acceptedAnswers: ['Xanh', 'xanh', 'XANH'] },
    ],
    hints: {
      step1: '2017 : 12 = 168 (nhóm) dư 1 ⇒ chữ cái thứ 2017 là chữ D đứng đầu tiếng thứ nhất của nhóm 169.',
      step2: '168 nhóm đầu gồm 168 × 4 = 672 tiếng ⇒ tiếng chứa chữ thứ 2017 là tiếng thứ 673.',
      step3: '673 : 3 = 224 (dư 1) ⇒ tiếng thứ 673 tô màu Xanh.',
    },
    rubricGuide:
      'Mỗi nhóm DAYTOTHOCTOT gồm 12 chữ cái (4 tiếng).\nTa có: 2017 : 12 = 168 (nhóm) dư 1 ⇒ chữ cái thứ 2017 là chữ D của tiếng DAY thứ 169.\nTrước tiếng đó có 168 × 4 = 672 tiếng, nên đó là tiếng thứ 673.\nVì 673 : 3 = 224 (dư 1) nên tiếng thứ 673 được tô màu Xanh.\nĐáp số: Chữ D, màu Xanh.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d5_b3',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài tập tự luyện Bài 3 (tr. 13, 22–23)',
    difficulty: 'co_ban',
    prompt:
      'Dạng 5 – Bài 3: Bạn Dương viết liên tiếp nhóm chữ DIENBIENPHU thành dãy: DIENBIENPHUDIENBIENPHU...\na) Chữ cái thứ 1954 là chữ gì?\nb) Nếu trong dãy đã viết có 2016 chữ E thì có bao nhiêu chữ H?',
    expression: 'DIENBIENPHU gồm 11 chữ cái (2E, 1H)',
    steps: [
      { label: 'a) Chữ cái thứ 1954', placeholder: 'Nhập chữ cái', displayAnswer: 'E', acceptedAnswers: ['E', 'e'] },
      { label: 'b) Số chữ H trong dãy', placeholder: 'Nhập số', displayAnswer: '1008', acceptedAnswers: iqIntAccepted(1008) },
    ],
    hints: {
      step1: 'a) 1954 : 11 = 177 (dư 7) ⇒ chữ thứ 7 trong DIENBIENPHU là chữ E (của BIEN).',
      step2: 'b) Mỗi nhóm có 2 chữ E và 1 chữ H ⇒ 2016 chữ E ứng với 2016 : 2 = 1008 nhóm.',
      step3: 'a) Chữ E. b) 1 008 chữ H.',
    },
    rubricGuide:
      'a) Mỗi nhóm có 11 chữ cái; 1954 : 11 = 177 (dư 7) ⇒ chữ thứ 7 là chữ E.\nb) Mỗi nhóm có 2 chữ E và 1 chữ H ⇒ số chữ H là 2016 : 2 = 1 008.\nĐáp số: a) E; b) 1 008 chữ H.',
  }),

  iqFill({
    id: 'toan_iq_cd9_d5_b4',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – Dạng 5, Bài tập tự luyện Bài 4 (tr. 13, 23)',
    difficulty: 'van_dung',
    prompt:
      'Dạng 5 – Bài 4: Một người viết liên tiếp nhóm chữ TOQUOCVIETNAM thành dãy TOQUOCVIETNAMTOQUOCVIETNAM...\na) Chữ cái thứ 2017 trong dãy là chữ gì?\nb) Nếu đếm được 550 chữ T thì dãy có bao nhiêu chữ O và bao nhiêu chữ I?\nc) Bạn An đếm được 2017 chữ O. Bạn ấy đếm Đúng hay Sai?\nd) Tô màu các chữ cái theo thứ tự Xanh, Đỏ, Tím, Vàng lặp lại. Chữ cái thứ 2017 được tô màu gì?',
    expression: 'TOQUOCVIETNAM gồm 13 chữ cái (2T, 2O, 1I)',
    steps: [
      { label: 'a) Chữ cái thứ 2017', placeholder: 'Nhập chữ cái', displayAnswer: 'O', acceptedAnswers: ['O', 'o'] },
      { label: 'b1) Số chữ O', placeholder: 'Nhập số', displayAnswer: '550', acceptedAnswers: iqIntAccepted(550) },
      { label: 'b2) Số chữ I', placeholder: 'Nhập số', displayAnswer: '275', acceptedAnswers: iqIntAccepted(275) },
      { label: 'c) Bạn An đếm Đúng hay Sai?', placeholder: 'Đúng hoặc Sai', displayAnswer: 'Sai', acceptedAnswers: ['Sai', 'sai'] },
      { label: 'd) Màu chữ thứ 2017', placeholder: 'Xanh/Đỏ/Tím/Vàng', displayAnswer: 'Xanh', acceptedAnswers: ['Xanh', 'xanh', 'XANH'] },
    ],
    hints: {
      step1: 'a) 2017 : 13 = 155 (dư 2) ⇒ chữ thứ 2 là chữ O.',
      step2: 'b) Mỗi nhóm có 2T, 2O, 1I ⇒ 550 chữ T ứng 275 nhóm ⇒ 550 chữ O, 275 chữ I. c) Số chữ O chẵn nên 2017 là Sai.',
      step3: 'd) 2017 : 4 = 504 (dư 1) ⇒ màu Xanh.',
    },
    rubricGuide:
      'a) 2017 : 13 = 155 (dư 2) ⇒ chữ O.\nb) 550 chữ T ứng với 275 nhóm ⇒ 550 chữ O và 275 chữ I.\nc) Số chữ O luôn là số chẵn mà 2017 lẻ ⇒ đếm Sai.\nd) 2017 : 4 = 504 (dư 1) ⇒ màu Xanh.',
  }),
];
