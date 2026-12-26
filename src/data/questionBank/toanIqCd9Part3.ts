import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L = 'toan_iq_cd9_th2';

export const TOAN_IQ_CD9_PART3_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd9_b35',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 35 (tr. 15, 29)',
    difficulty: 'van_dung',
    prompt: 'Bài 35: Cho dãy số: 2; 4; 6; 8; ...; 118; 120. Hỏi dãy đó có tất cả bao nhiêu chữ số?',
    expression: '2..8 (1 chữ số) ; 10..98 (2 chữ số) ; 100..120 (3 chữ số)',
    steps: [{ label: 'Tổng số chữ số của dãy', placeholder: 'Nhập số', displayAnswer: '127', acceptedAnswers: iqIntAccepted(127, 'chữ số') }],
    hints: {
      step1: 'Đếm số lượng số chẵn trong từng nhóm: 2..8 có 4 số (4 chữ số); 10..98 có 45 số (90 chữ số).',
      step2: '100..120 có (120 − 100) : 2 + 1 = 11 số có 3 chữ số (11 × 3 = 33 chữ số).',
      step3: 'Tổng số chữ số: 4 + 90 + 33 = 127 chữ số.',
    },
    rubricGuide:
      'Từ 2 đến 8 có: 4 × 1 = 4 (chữ số).\nTừ 10 đến 98 có: [(98 − 10) : 2 + 1] × 2 = 45 × 2 = 90 (chữ số).\nTừ 100 đến 120 có: [(120 − 100) : 2 + 1] × 3 = 11 × 3 = 33 (chữ số).\nTổng số chữ số của dãy là: 4 + 90 + 33 = 127 (chữ số).\n(Lưu ý: Tài liệu nguồn tr. 29 chỉ mới tính số lượng số hạng là 60 số mà chưa quy đổi ra số chữ số; đáp án chính xác là 127 chữ số.)',
  }),

  iqFill({
    id: 'toan_iq_cd9_b36',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 36 (tr. 15, 30)',
    difficulty: 'co_ban',
    prompt: 'Bài 36: Cho dãy số: 53; 56; 59; 62; 65; ... Tìm số hạng thứ 1010 của dãy số.',
    expression: '53 + (1010 − 1) × 3 = ?',
    steps: [{ label: 'Số hạng thứ 1010 là', placeholder: 'Nhập số', displayAnswer: '3080', acceptedAnswers: iqIntAccepted(3080) }],
    hints: {
      step1: 'Khoảng cách d = 56 − 53 = 3.',
      step2: '53 + 1009 × 3 = 53 + 3027.',
      step3: 'Số hạng thứ 1010 là 3 080.',
    },
    rubricGuide: 'Số hạng thứ 1010 là: 53 + (1010 − 1) × 3 = 53 + 3 027 = 3 080.\nĐáp số: 3 080.',
  }),

  iqMc({
    id: 'toan_iq_cd9_b37',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 37 (tr. 15, 30)',
    difficulty: 'co_ban',
    prompt: 'Bài 37: Cho S = (1 + 2 + 3 + 4 + 5 + ... + 97 + 98 + 99) : 5. Giá trị của biểu thức S là:',
    options: ['9 900', '4 950', '990', '495'],
    correctIndex: 2,
    explanation:
      'Tổng 1 + 2 + ... + 99 = (99 + 1) × 99 : 2 = 4 950. Suy ra S = 4 950 : 5 = 990. (Lưu ý: Tài liệu nguồn tr. 30 gõ nhầm "4590" thay cho "4950", nhưng kết quả S = 990 là đúng.)',
    hints: {
      step1: 'Tính tổng trong ngoặc: (1 + 99) × 99 : 2 = 4 950.',
      step2: 'Chia tổng cho 5: 4 950 : 5.',
      step3: 'S = 990 (chọn đáp án C).',
    },
  }),

  iqFill({
    id: 'toan_iq_cd9_b38',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 38 (tr. 15, 30)',
    difficulty: 'nang_cao',
    prompt: 'Bài 38: Cho dãy số: 1; 2; 3; 4; 5; 6; ...; 2012; 2013. Hỏi trong dãy số đó có tất cả bao nhiêu chữ số 2?',
    expression: 'Đếm chữ số 2 ở hàng đơn vị, chục, trăm, nghìn',
    steps: [{ label: 'Tổng số chữ số 2', placeholder: 'Nhập số', displayAnswer: '616', acceptedAnswers: iqIntAccepted(616, 'chữ số') }],
    hints: {
      step1: 'Hàng đơn vị: (2012 − 2) : 10 + 1 = 202. Hàng chục: 20 × 10 = 200.',
      step2: 'Hàng trăm: 2 × 100 = 200. Hàng nghìn (2000..2013): 14.',
      step3: 'Tổng: 202 + 200 + 200 + 14 = 616 chữ số 2.',
    },
    rubricGuide:
      'Hàng đơn vị: 202 chữ số 2.\nHàng chục: 200 chữ số 2.\nHàng trăm: 200 chữ số 2.\nHàng nghìn (2000 → 2013): 14 chữ số 2.\nTổng cộng: 202 + 200 + 200 + 14 = 616 (chữ số 2).\nĐáp số: 616 chữ số 2.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b39',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 39 (tr. 15, 30)',
    difficulty: 'van_dung',
    prompt: 'Bài 39: Tính tổng tất cả các số có 4 chữ số chia hết cho cả 2 và 5, nhỏ hơn 2013.',
    expression: '1000 + 1010 + 1020 + ... + 2010',
    steps: [{ label: 'Tổng các số đó là', placeholder: 'Nhập tổng', displayAnswer: '153510', acceptedAnswers: iqIntAccepted(153510) }],
    hints: {
      step1: 'Các số có 4 chữ số chia hết cho cả 2 và 5 (tức chia hết cho 10) nhỏ hơn 2013 là 1000; 1010; ...; 2010.',
      step2: 'Số số hạng: (2010 − 1000) : 10 + 1 = 102 số.',
      step3: 'Tổng: (2010 + 1000) × 102 : 2 = 3010 × 51 = 153 510.',
    },
    rubricGuide:
      'Dãy số là 1000; 1010; ...; 2010 gồm (2010 − 1000) : 10 + 1 = 102 (số).\nTổng các số là: (2010 + 1000) × 102 : 2 = 153 510.\nĐáp số: 153 510.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b40',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 40 (tr. 15, 30–31)',
    difficulty: 'van_dung',
    prompt: 'Bài 40: Tính tổng của 20 số chẵn liên tiếp mà số lớn nhất là 246.',
    expression: 'Số đầu = 246 − (20 − 1) × 2 = 208',
    steps: [{ label: 'Tổng 20 số chẵn là', placeholder: 'Nhập tổng', displayAnswer: '4540', acceptedAnswers: iqIntAccepted(4540) }],
    hints: {
      step1: 'Số đầu tiên là 246 − 19 × 2 = 208.',
      step2: 'Tổng = (246 + 208) × 20 : 2 = 454 × 10.',
      step3: 'Tổng bằng 4 540.',
    },
    rubricGuide: 'Số chẵn bé nhất là: 246 − (20 − 1) × 2 = 208.\nTổng 20 số là: (246 + 208) × 20 : 2 = 4 540.\nĐáp số: 4 540.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b41',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 41 (tr. 15, 31)',
    difficulty: 'nang_cao',
    prompt: 'Bài 41: Cho dãy số: 1; 2; 3; 4; 5; 6; ...; 2012; 2013. Hỏi trong dãy số trên có tất cả bao nhiêu chữ số 1?',
    expression: 'Đếm chữ số 1 ở hàng đơn vị, chục, trăm, nghìn',
    steps: [{ label: 'Tổng số chữ số 1', placeholder: 'Nhập số', displayAnswer: '1606', acceptedAnswers: iqIntAccepted(1606, 'chữ số') }],
    hints: {
      step1: 'Hàng đơn vị: (2011 − 1) : 10 + 1 = 202. Hàng chục: 200 + 4 (2010..2013) = 204.',
      step2: 'Hàng trăm: 200. Hàng nghìn (1000..1999): 1 000.',
      step3: 'Tổng: 202 + 204 + 200 + 1 000 = 1 606 chữ số 1.',
    },
    rubricGuide:
      'Hàng đơn vị: 202; hàng chục: 204; hàng trăm: 200; hàng nghìn: 1 000.\nTổng: 202 + 204 + 200 + 1 000 = 1 606 (chữ số 1).\nĐáp số: 1 606 chữ số 1.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b42',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 42 (tr. 15, 31)',
    difficulty: 'co_ban',
    prompt: 'Bài 42: Tổng của 100 số tự nhiên liên tiếp từ 1 đến 100 là bao nhiêu?',
    expression: '1 + 2 + 3 + ... + 100',
    steps: [{ label: 'Tổng là', placeholder: 'Nhập tổng', displayAnswer: '5050', acceptedAnswers: iqIntAccepted(5050) }],
    hints: {
      step1: 'Dãy có 100 số hạng.',
      step2: '(100 + 1) × 100 : 2.',
      step3: 'Tổng bằng 5 050.',
    },
    rubricGuide: 'Tổng là: (100 + 1) × 100 : 2 = 5 050.\nĐáp số: 5 050.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b43',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 43 (tr. 15, 31)',
    difficulty: 'co_ban',
    prompt: 'Bài 43: Có bao nhiêu số lẻ có 2 chữ số?',
    expression: '11; 13; ...; 99',
    steps: [{ label: 'Số lượng số lẻ có 2 chữ số', placeholder: 'Nhập số', displayAnswer: '45', acceptedAnswers: iqIntAccepted(45, 'số') }],
    hints: {
      step1: '(99 − 11) : 2 + 1.',
      step2: '88 : 2 + 1 = 44 + 1.',
      step3: 'Có 45 số lẻ có 2 chữ số.',
    },
    rubricGuide: 'Có (99 − 11) : 2 + 1 = 45 số lẻ có 2 chữ số.\nĐáp số: 45 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b44',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 44 (tr. 15, 31)',
    difficulty: 'co_ban',
    prompt: 'Bài 44: Tính tổng của 10 số chẵn liên tiếp bắt đầu từ số 6.',
    expression: '6 + 8 + ... + 24',
    steps: [{ label: 'Tổng bằng', placeholder: 'Nhập tổng', displayAnswer: '150', acceptedAnswers: iqIntAccepted(150) }],
    hints: {
      step1: 'Số thứ 10 là 6 + (10 − 1) × 2 = 24.',
      step2: '(24 + 6) × 10 : 2.',
      step3: 'Tổng bằng 150.',
    },
    rubricGuide: 'Số cuối là: 6 + 9 × 2 = 24.\nTổng là: (24 + 6) × 10 : 2 = 150.\nĐáp số: 150.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b45',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 45 (tr. 15, 32)',
    difficulty: 'co_ban',
    prompt: 'Bài 45: Tính tổng của 10 số lẻ liên tiếp đầu tiên.',
    expression: '1 + 3 + 5 + ... + 19',
    steps: [{ label: 'Tổng bằng', placeholder: 'Nhập tổng', displayAnswer: '100', acceptedAnswers: iqIntAccepted(100) }],
    hints: {
      step1: '10 số lẻ đầu tiên là 1; 3; 5; ...; 19.',
      step2: '(19 + 1) × 10 : 2.',
      step3: 'Tổng bằng 100.',
    },
    rubricGuide: 'Tổng 10 số lẻ đầu tiên là: (19 + 1) × 10 : 2 = 100.\nĐáp số: 100.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b46',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 46 (tr. 15, 32)',
    difficulty: 'co_ban',
    prompt: 'Bài 46: Tính kết quả của dãy tính: 1 + 3 + 5 + 7 + 9 + ... + 99.',
    expression: '1 + 3 + 5 + ... + 99',
    steps: [{ label: 'Kết quả là', placeholder: 'Nhập tổng', displayAnswer: '2500', acceptedAnswers: iqIntAccepted(2500) }],
    hints: {
      step1: 'Số số hạng: (99 − 1) : 2 + 1 = 50 số.',
      step2: 'Tổng: (99 + 1) × 50 : 2.',
      step3: 'Kết quả là 2 500.',
    },
    rubricGuide: 'Số số hạng: (99 − 1) : 2 + 1 = 50.\nTổng: (99 + 1) × 50 : 2 = 2 500.\nĐáp số: 2 500.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b47',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 47 (tr. 15, 32)',
    difficulty: 'van_dung',
    prompt: 'Bài 47: Để đánh số trang một cuốn sách (từ trang 1) người ta dùng tất cả 95 chữ số. Hỏi cuốn sách đó dày bao nhiêu trang?',
    expression: '9 + (số trang 2 chữ số) × 2 = 95',
    steps: [{ label: 'Số trang của cuốn sách', placeholder: 'Nhập số trang', displayAnswer: '52', acceptedAnswers: iqIntAccepted(52, 'trang') }],
    hints: {
      step1: 'Còn lại 95 − 9 = 86 chữ số cho các trang có 2 chữ số.',
      step2: 'Số trang 2 chữ số: 86 : 2 = 43 trang.',
      step3: 'Cuốn sách dày 9 + 43 = 52 trang.',
    },
    rubricGuide: 'Trang 1..9 dùng 9 chữ số. Số trang 2 chữ số: (95 − 9) : 2 = 43 (trang).\nTổng số trang: 9 + 43 = 52 (trang).\nĐáp số: 52 trang.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b48',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 48 (tr. 15, 32)',
    difficulty: 'van_dung',
    prompt: 'Bài 48: Để đánh số trang một cuốn sách (từ trang 1) người ta dùng tất cả 288 chữ số. Hỏi cuốn sách đó dày bao nhiêu trang?',
    expression: '9 + 180 + (số trang 3 chữ số) × 3 = 288',
    steps: [{ label: 'Số trang của cuốn sách', placeholder: 'Nhập số trang', displayAnswer: '132', acceptedAnswers: iqIntAccepted(132, 'trang') }],
    hints: {
      step1: 'Trang 1..99 dùng 9 + 180 = 189 chữ số; còn lại 288 − 189 = 99 chữ số.',
      step2: 'Số trang có 3 chữ số: 99 : 3 = 33 trang.',
      step3: 'Cuốn sách dày 99 + 33 = 132 trang.',
    },
    rubricGuide: 'Trang 1..9: 9 chữ số; trang 10..99: 180 chữ số.\nTrang 3 chữ số: (288 − 9 − 180) : 3 = 33 (trang).\nCuốn sách dày: 9 + 90 + 33 = 132 (trang).\nĐáp số: 132 trang.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b49',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 49 (tr. 15, 32)',
    difficulty: 'co_ban',
    prompt: 'Bài 49: Dãy số 1; 2; 3; 4; ...; 101 có bao nhiêu số lẻ?',
    expression: '1; 3; ...; 101',
    steps: [{ label: 'Số các số lẻ', placeholder: 'Nhập số', displayAnswer: '51', acceptedAnswers: iqIntAccepted(51, 'số') }],
    hints: {
      step1: 'Các số lẻ là 1; 3; ...; 101.',
      step2: '(101 − 1) : 2 + 1.',
      step3: 'Có 51 số lẻ.',
    },
    rubricGuide: 'Số các số lẻ là: (101 − 1) : 2 + 1 = 51 (số).\nĐáp số: 51 số lẻ.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b50',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 50 (tr. 15, 32)',
    difficulty: 'co_ban',
    prompt: 'Bài 50: Dãy số 1; 2; 3; 4; ...; 101 có bao nhiêu số chẵn?',
    expression: '2; 4; ...; 100',
    steps: [{ label: 'Số các số chẵn', placeholder: 'Nhập số', displayAnswer: '50', acceptedAnswers: iqIntAccepted(50, 'số') }],
    hints: {
      step1: 'Các số chẵn là 2; 4; ...; 100.',
      step2: '(100 − 2) : 2 + 1.',
      step3: 'Có 50 số chẵn.',
    },
    rubricGuide: 'Số các số chẵn là: (100 − 2) : 2 + 1 = 50 (số).\nĐáp số: 50 số chẵn.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b51',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 51 (tr. 15, 32)',
    difficulty: 'co_ban',
    prompt: 'Bài 51: Có bao nhiêu số chẵn có hai chữ số?',
    expression: '10; 12; ...; 98',
    steps: [{ label: 'Số các số chẵn có 2 chữ số', placeholder: 'Nhập số', displayAnswer: '45', acceptedAnswers: iqIntAccepted(45, 'số') }],
    hints: {
      step1: 'Từ 10 đến 98, khoảng cách d = 2.',
      step2: '(98 − 10) : 2 + 1.',
      step3: 'Có 45 số.',
    },
    rubricGuide: 'Số các số chẵn có hai chữ số là: (98 − 10) : 2 + 1 = 45 (số).\nĐáp số: 45 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b52',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 52 (tr. 15, 33)',
    difficulty: 'van_dung',
    prompt:
      'Bài 52: Cho dãy số: 14; 16; 18; ...; 94; 96; 98.\na) Tính tổng giá trị của dãy số trên.\nb) Tìm số có giá trị lớn hơn trung bình cộng của dãy là 8, và cho biết số đó là số hạng thứ bao nhiêu của dãy.',
    expression: '14; 16; 18; ...; 98',
    steps: [
      { label: 'a) Tổng giá trị của dãy', placeholder: 'Nhập tổng', displayAnswer: '2408', acceptedAnswers: iqIntAccepted(2408) },
      { label: 'b1) Số lớn hơn TBC 8 đơn vị là', placeholder: 'Nhập số', displayAnswer: '64', acceptedAnswers: iqIntAccepted(64) },
      { label: 'b2) Số đó là số hạng thứ', placeholder: 'Nhập thứ tự', displayAnswer: '26', acceptedAnswers: iqIntAccepted(26) },
    ],
    hints: {
      step1: 'a) Số số hạng: (98 − 14) : 2 + 1 = 43 ⇒ Tổng = (98 + 14) × 43 : 2 = 2 408.',
      step2: 'b) TBC = 2 408 : 43 = 56 ⇒ số cần tìm là 56 + 8 = 64.',
      step3: 'Số 64 là số hạng thứ (64 − 14) : 2 + 1 = 26.',
    },
    rubricGuide:
      'a) Số số hạng: (98 − 14) : 2 + 1 = 43. Tổng: (98 + 14) × 43 : 2 = 2 408.\nb) TBC của dãy là: 2 408 : 43 = 56 (hoặc (14 + 98) : 2 = 56). Số lớn hơn TBC 8 đơn vị là: 56 + 8 = 64.\nThứ tự của số 64 là: (64 − 14) : 2 + 1 = 26.\nĐáp số: a) 2 408; b) số 64 (số thứ 26).',
  }),

  iqFill({
    id: 'toan_iq_cd9_b53',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 53 (tr. 15, 33)',
    difficulty: 'van_dung',
    prompt:
      'Bài 53: Viết tiếp hai số hạng của mỗi dãy số sau (cách nhau bằng dấu `;`):\na) 100; 93; 85; 76; ...\nb) 0; 1; 4; 9; 18; ...',
    expression: 'a) hiệu giảm dần −7, −8, −9, ...  |  b) tổng 2 số trước + thứ tự',
    steps: [
      { label: 'a) Hai số tiếp theo', placeholder: 'VD: 66; 55', displayAnswer: '66; 55', acceptedAnswers: ['66; 55', '66, 55', '66;55'] },
      { label: 'b) Hai số tiếp theo', placeholder: 'VD: 33; 58', displayAnswer: '33; 58', acceptedAnswers: ['33; 58', '33, 58', '33;58'] },
    ],
    hints: {
      step1: 'a) 100 − 7 = 93; 93 − 8 = 85; 85 − 9 = 76 ⇒ tiếp theo trừ 10 rồi trừ 11.',
      step2: 'b) Số thứ 3: 0 + 1 + 3 = 4; thứ 4: 1 + 4 + 4 = 9; thứ 5: 4 + 9 + 5 = 18 ⇒ thứ 6: 9 + 18 + 6 = 33.',
      step3: 'a) 66; 55. b) 33; 58 (18 + 33 + 7 = 58).',
    },
    rubricGuide:
      'a) Hiệu tăng dần: 76 − 10 = 66; 66 − 11 = 55.\nb) Từ số hạng thứ 3, mỗi số bằng tổng hai số liền trước cộng với số thứ tự của nó: thứ 6 là 9 + 18 + 6 = 33; thứ 7 là 18 + 33 + 7 = 58.\nĐáp số: a) 66; 55 — b) 33; 58.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b54',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 54 (tr. 16, 34)',
    difficulty: 'van_dung',
    prompt:
      'Bài 54: Tìm hai số hạng đầu tiên của mỗi dãy số sau, biết rằng mỗi dãy đều có 15 số hạng:\na) ..., 39, 42, 45\nb) ..., 4, 2, 0\nc) ..., 23, 25, 27, 29',
    expression: 'Mỗi dãy cách đều gồm 15 số hạng',
    steps: [
      { label: 'a) Hai số đầu tiên', placeholder: 'VD: 3; 6', displayAnswer: '3; 6', acceptedAnswers: ['3; 6', '3, 6', '3;6'] },
      { label: 'b) Hai số đầu tiên', placeholder: 'VD: 28; 26', displayAnswer: '28; 26', acceptedAnswers: ['28; 26', '28, 26', '28;26'] },
      { label: 'c) Hai số đầu tiên', placeholder: 'VD: 1; 3', displayAnswer: '1; 3', acceptedAnswers: ['1; 3', '1, 3', '1;3'] },
    ],
    hints: {
      step1: 'a) Tăng 3: số đầu = 45 − 14 × 3 = 3 ⇒ hai số đầu là 3; 6.',
      step2: 'b) Giảm 2: số đầu = 0 + 14 × 2 = 28 ⇒ hai số đầu là 28; 26.',
      step3: 'c) Tăng 2: số đầu = 29 − 14 × 2 = 1 ⇒ hai số đầu là 1; 3.',
    },
    rubricGuide:
      'a) Số đầu: 45 − (15 − 1) × 3 = 3 ⇒ hai số đầu: 3; 6.\nb) Số đầu: 0 + (15 − 1) × 2 = 28 ⇒ hai số đầu: 28; 26.\nc) Số đầu: 29 − (15 − 1) × 2 = 1 ⇒ hai số đầu: 1; 3.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b55',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 55 (tr. 16, 34–35)',
    difficulty: 'van_dung',
    prompt:
      'Bài 55: Tính tổng của 3 dãy số sau:\na) 6 + 8 + 10 + ... + 1998\nb) 11 + 13 + 15 + ... + 147 + 149\nc) 3 + 6 + 9 + ... + 147 + 150',
    expression: 'Tổng = (Số cuối + Số đầu) × Số số hạng : 2',
    steps: [
      { label: 'a) Tổng dãy a', placeholder: 'Nhập tổng', displayAnswer: '998994', acceptedAnswers: iqIntAccepted(998994) },
      { label: 'b) Tổng dãy b', placeholder: 'Nhập tổng', displayAnswer: '5600', acceptedAnswers: iqIntAccepted(5600) },
      { label: 'c) Tổng dãy c', placeholder: 'Nhập tổng', displayAnswer: '3825', acceptedAnswers: iqIntAccepted(3825) },
    ],
    hints: {
      step1: 'a) (1998 − 6) : 2 + 1 = 997 số ⇒ (1998 + 6) × 997 : 2 = 1002 × 997 = 998 994.',
      step2: 'b) (149 − 11) : 2 + 1 = 70 số ⇒ (149 + 11) × 70 : 2 = 5 600.',
      step3: 'c) (150 − 3) : 3 + 1 = 50 số ⇒ (150 + 3) × 50 : 2 = 3 825.',
    },
    rubricGuide:
      'a) 997 số hạng ⇒ (1998 + 6) × 997 : 2 = 998 994.\nb) 70 số hạng ⇒ (149 + 11) × 70 : 2 = 5 600.\nc) 50 số hạng ⇒ (150 + 3) × 50 : 2 = 3 825.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b56',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 56 (tr. 16, 35)',
    difficulty: 'co_ban',
    prompt: 'Bài 56: Viết 80 số chẵn liên tiếp bắt đầu từ 72. Hỏi số cuối cùng là số nào?',
    expression: '72 + (80 − 1) × 2 = ?',
    steps: [{ label: 'Số cuối cùng là', placeholder: 'Nhập số', displayAnswer: '230', acceptedAnswers: iqIntAccepted(230) }],
    hints: {
      step1: 'Số cuối = 72 + (80 − 1) × 2.',
      step2: '72 + 158.',
      step3: 'Số cuối cùng là 230.',
    },
    rubricGuide: 'Số cuối cùng của dãy là: 72 + (80 − 1) × 2 = 230.\nĐáp số: 230.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b57',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 57 (tr. 16, 35)',
    difficulty: 'nang_cao',
    prompt:
      'Bài 57: Cho dãy số chẵn liên tiếp: 2, 4, 6, 8, 10, ..., 2468.\na) Hỏi dãy có bao nhiêu chữ số?\nb) Tìm chữ số thứ 2000 của dãy đó.',
    expression: '2..8 ; 10..98 ; 100..998 ; 1000..2468',
    steps: [
      { label: 'a) Tổng số chữ số của dãy', placeholder: 'Nhập số', displayAnswer: '4384', acceptedAnswers: iqIntAccepted(4384, 'chữ số') },
      { label: 'b) Chữ số thứ 2000 là chữ số', placeholder: 'Nhập 1 chữ số', displayAnswer: '6', acceptedAnswers: iqIntAccepted(6) },
    ],
    hints: {
      step1: 'a) 2..8: 4; 10..98: 45 × 2 = 90; 100..998: 450 × 3 = 1 350; 1000..2468: 735 × 4 = 2 940 ⇒ tổng 4 384.',
      step2: 'b) Từ 2 đến 998 có 1 444 chữ số; còn 2000 − 1444 = 556 chữ số ⇒ 556 : 4 = 139 số chẵn 4 chữ số.',
      step3: 'Số chẵn 4 chữ số thứ 139 là 1000 + 138 × 2 = 1276 ⇒ chữ số thứ 2000 là chữ số 6.',
    },
    rubricGuide:
      'a) Tổng số chữ số: 4 + 90 + 1 350 + 2 940 = 4 384 (chữ số).\nb) Từ 2 đến 998 có 1 444 chữ số; còn 2000 − 1 444 = 556 chữ số = 139 số chẵn có 4 chữ số.\nSố thứ 139 là: 1000 + (139 − 1) × 2 = 1 276 ⇒ chữ số thứ 2000 là chữ số 6.\nĐáp số: a) 4 384 chữ số; b) chữ số 6.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b58',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 58 (tr. 16, 35–36)',
    difficulty: 'van_dung',
    prompt:
      'Bài 58: Tìm tổng của:\na) Các số có hai chữ số chia hết cho 3;\nb) Các số có hai chữ số chia cho 4 dư 1;\nc) 100 số chẵn đầu tiên (kể từ 0);\nd) 10 số lẻ khác nhau lớn hơn 20 và nhỏ hơn 40.',
    expression: 'Áp dụng công thức tính tổng dãy số cách đều',
    steps: [
      { label: 'a) Tổng các số 2 chữ số chia hết cho 3', placeholder: 'Nhập tổng', displayAnswer: '1665', acceptedAnswers: iqIntAccepted(1665) },
      { label: 'b) Tổng các số 2 chữ số chia 4 dư 1', placeholder: 'Nhập tổng', displayAnswer: '1210', acceptedAnswers: iqIntAccepted(1210) },
      { label: 'c) Tổng 100 số chẵn đầu tiên', placeholder: 'Nhập tổng', displayAnswer: '9900', acceptedAnswers: iqIntAccepted(9900) },
      { label: 'd) Tổng 10 số lẻ giữa 20 và 40', placeholder: 'Nhập tổng', displayAnswer: '300', acceptedAnswers: iqIntAccepted(300) },
    ],
    hints: {
      step1: 'a) 12..99 có 30 số ⇒ (99 + 12) × 30 : 2 = 1 665. b) 13..97 có 22 số ⇒ (97 + 13) × 22 : 2 = 1 210.',
      step2: 'c) 0; 2; ...; 198 (100 số) ⇒ (198 + 0) × 100 : 2 = 9 900.',
      step3: 'd) 21; 23; ...; 39 (10 số) ⇒ (39 + 21) × 10 : 2 = 300.',
    },
    rubricGuide:
      'a) 12; 15; ...; 99 (30 số): (99 + 12) × 30 : 2 = 1 665.\nb) 13; 17; ...; 97 (22 số): (97 + 13) × 22 : 2 = 1 210.\nc) 0; 2; ...; 198 (100 số): (198 + 0) × 100 : 2 = 9 900.\nd) 21; 23; ...; 39 (10 số): (39 + 21) × 10 : 2 = 300.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b59',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 59 (tr. 16, 36)',
    difficulty: 'co_ban',
    prompt: 'Bài 59: Viết các số chẵn liên tiếp: 2, 4, 6, 8, ..., 2000. Tính tổng của dãy số trên.',
    expression: '2 + 4 + 6 + ... + 2000',
    steps: [{ label: 'Tổng của dãy là', placeholder: 'Nhập tổng', displayAnswer: '1001000', acceptedAnswers: iqIntAccepted(1001000) }],
    hints: {
      step1: 'Số số hạng: (2000 − 2) : 2 + 1 = 1 000 số.',
      step2: 'Tổng: (2000 + 2) × 1 000 : 2 = 2002 × 500.',
      step3: 'Tổng bằng 1 001 000.',
    },
    rubricGuide: 'Số số hạng: 1 000 số.\nTổng: (2000 + 2) × 1 000 : 2 = 1 001 000.\nĐáp số: 1 001 000.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b60',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 60 (tr. 16, 36)',
    difficulty: 'co_ban',
    prompt: 'Bài 60: Viết các số chẵn bắt đầu từ 2, số cuối cùng là 938. Hỏi dãy số có bao nhiêu số?',
    expression: '(938 − 2) : 2 + 1 = ?',
    steps: [{ label: 'Số lượng số của dãy', placeholder: 'Nhập số', displayAnswer: '469', acceptedAnswers: iqIntAccepted(469, 'số') }],
    hints: {
      step1: '(938 − 2) : 2 + 1 = 936 : 2 + 1.',
      step2: '468 + 1 = 469.',
      step3: 'Dãy có 469 số.',
    },
    rubricGuide: 'Số số hạng của dãy là: (938 − 2) : 2 + 1 = 469 (số).\nĐáp số: 469 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b61',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 61 (tr. 16, 36)',
    difficulty: 'co_ban',
    prompt: 'Bài 61: Cho dãy số: 4, 8, 12, ... Tìm số hạng thứ 50 của dãy số.',
    expression: 'Khoảng cách d = 8 − 4 = 4 ⇒ Số hạng thứ 50 = 4 + (50 − 1) × 4',
    steps: [{ label: 'Số hạng thứ 50 là', placeholder: 'Nhập số', displayAnswer: '200', acceptedAnswers: iqIntAccepted(200) }],
    hints: {
      step1: 'Khoảng cách giữa hai số liên tiếp là 8 − 4 = 4 (mỗi số hạng bằng 4 × thứ tự).',
      step2: 'Số hạng thứ 50 = 4 + (50 − 1) × 4 = 4 × 50.',
      step3: 'Số hạng thứ 50 là 200.',
    },
    rubricGuide:
      'Khoảng cách của dãy là: 8 − 4 = 4.\nSố hạng thứ 50 là: 4 + (50 − 1) × 4 = 200 (hay 4 × 50 = 200).\nĐáp số: 200.\n(Lưu ý: Tài liệu nguồn tr. 36 giải nhầm khoảng cách d = 2 nên ra 102; khoảng cách đúng của dãy 4, 8, 12, ... là d = 4 nên kết quả chính xác là 200.)',
  }),

  iqFill({
    id: 'toan_iq_cd9_b62',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 62 (tr. 16, 36–37)',
    difficulty: 'co_ban',
    prompt: 'Bài 62: Viết 25 số lẻ liên tiếp, số cuối cùng là 2001. Hỏi số đầu tiên là số nào?',
    expression: '2001 − (25 − 1) × 2 = ?',
    steps: [{ label: 'Số đầu tiên là', placeholder: 'Nhập số', displayAnswer: '1953', acceptedAnswers: iqIntAccepted(1953) }],
    hints: {
      step1: '25 số lẻ liên tiếp có 24 khoảng cách bằng 2.',
      step2: '2001 − 24 × 2 = 2001 − 48.',
      step3: 'Số đầu tiên là 1 953.',
    },
    rubricGuide: 'Số lẻ đầu tiên là: 2001 − (25 − 1) × 2 = 1 953.\nĐáp số: 1 953.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b63',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 63 (tr. 16, 37)',
    difficulty: 'van_dung',
    prompt: 'Bài 63: Cho dãy số cách đều gồm 25 số hạng: ..., 146, 150, 154. Hỏi số đầu tiên là số nào?',
    expression: 'Khoảng cách d = 154 − 150 = 4 ⇒ Số đầu = 154 − (25 − 1) × 4',
    steps: [{ label: 'Số đầu tiên là', placeholder: 'Nhập số', displayAnswer: '58', acceptedAnswers: iqIntAccepted(58) }],
    hints: {
      step1: 'Xác định khoảng cách của dãy: 150 − 146 = 4; 154 − 150 = 4.',
      step2: 'Số đầu tiên = 154 − (25 − 1) × 4 = 154 − 96.',
      step3: 'Số đầu tiên là 58.',
    },
    rubricGuide:
      'Khoảng cách giữa hai số liên tiếp là: 154 − 150 = 4.\nSố đầu tiên của dãy là: 154 − (25 − 1) × 4 = 154 − 96 = 58.\nĐáp số: 58.\n(Lưu ý: Tài liệu nguồn tr. 37 nhầm khoảng cách d = 2 nên tính ra 106; khoảng cách đúng của dãy ..., 146, 150, 154 là d = 4 nên đáp án chính xác là 58.)',
  }),

  iqFill({
    id: 'toan_iq_cd9_b64',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 64 (tr. 16, 37)',
    difficulty: 'co_ban',
    prompt: 'Bài 64: Dãy số lẻ từ 9 đến 1999 có bao nhiêu số?',
    expression: '(1999 − 9) : 2 + 1 = ?',
    steps: [{ label: 'Số lượng số của dãy', placeholder: 'Nhập số', displayAnswer: '996', acceptedAnswers: iqIntAccepted(996, 'số') }],
    hints: {
      step1: '(1999 − 9) : 2 + 1 = 1990 : 2 + 1.',
      step2: '995 + 1 = 996.',
      step3: 'Có 996 số.',
    },
    rubricGuide: 'Dãy có số số là: (1999 − 9) : 2 + 1 = 996 (số).\nĐáp số: 996 số.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b65',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 65 (tr. 16, 37–38)',
    difficulty: 'nang_cao',
    prompt: 'Bài 65: Viết các số chẵn liên tiếp bắt đầu từ 60. Hỏi nếu viết tất cả 2 590 chữ số thì viết đến số nào?',
    expression: '60..98 (40 chữ số) ; 100..998 (1350 chữ số) ; còn lại số 4 chữ số',
    steps: [{ label: 'Số cuối cùng viết đến là', placeholder: 'Nhập số', displayAnswer: '1598', acceptedAnswers: iqIntAccepted(1598) }],
    hints: {
      step1: '60..98 có 20 × 2 = 40 chữ số; 100..998 có 450 × 3 = 1 350 chữ số.',
      step2: 'Còn lại 2 590 − 40 − 1 350 = 1 200 chữ số ⇒ 1 200 : 4 = 300 số chẵn có 4 chữ số.',
      step3: 'Số thứ 300 bắt đầu từ 1000 là 1000 + (300 − 1) × 2 = 1 598.',
    },
    rubricGuide:
      'Số chẵn có 2 chữ số (60..98): 20 × 2 = 40 (chữ số).\nSố chẵn có 3 chữ số (100..998): 450 × 3 = 1 350 (chữ số).\nCòn lại: 2 590 − 40 − 1 350 = 1 200 (chữ số) tương ứng 1 200 : 4 = 300 số chẵn có 4 chữ số.\nSố cuối cùng là: 1000 + (300 − 1) × 2 = 1 598.\nĐáp số: 1 598.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b66',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 66 (tr. 16, 38)',
    difficulty: 'van_dung',
    image: 'cd9_bang_toan_tuoi_tho.svg',
    imageCaption: 'Bảng chu kỳ 11 chữ cái "TOÁN TUỔI THƠ" và 3 màu Xanh – Đỏ – Vàng.',
    prompt:
      'Bài 66: Người ta viết liên tiếp cụm chữ TOÁN TUỔI THƠ thành dãy, mỗi chữ cái viết 1 màu theo thứ tự Xanh, Đỏ, Vàng lặp lại. Hỏi chữ cái thứ 2000 là chữ gì và màu gì?',
    expression: '11 chữ cái/nhóm; 3 màu/nhóm',
    steps: [
      { label: 'Chữ cái thứ 2000 là chữ', placeholder: 'Nhập chữ cái', displayAnswer: 'T', acceptedAnswers: ['T', 't'] },
      { label: 'Màu của chữ thứ 2000', placeholder: 'Xanh/Đỏ/Vàng', displayAnswer: 'Đỏ', acceptedAnswers: ['Đỏ', 'đỏ', 'ĐỎ', 'Do', 'do'] },
    ],
    hints: {
      step1: 'TOÁN TUỔI THƠ có 11 chữ cái. 2000 : 11 = 181 (dư 9) ⇒ chữ cái thứ 9 là chữ T.',
      step2: '2000 : 3 = 666 (dư 2) ⇒ màu thứ 2 trong chu kỳ Xanh – Đỏ – Vàng là màu Đỏ.',
      step3: 'Chữ T, màu Đỏ.',
    },
    rubricGuide:
      'Mỗi nhóm TOÁN TUỔI THƠ có 11 chữ cái.\n2000 : 11 = 181 (dư 9) ⇒ chữ cái thứ 2000 là chữ T.\n2000 : 3 = 666 (dư 2) ⇒ màu thứ 2 là màu Đỏ.\nĐáp số: Chữ T, màu Đỏ.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b67',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 67 (tr. 16, 38)',
    difficulty: 'van_dung',
    image: 'cd9_bang_cham_hoc.svg',
    imageCaption: 'Bảng chu kỳ 14 chữ cái "CHĂM HỌC CHĂM LÀM".',
    prompt:
      'Bài 67: Một người viết liên tiếp nhóm chữ CHĂM HỌC CHĂM LÀM thành dãy CHĂM HỌC CHĂM LÀM CHĂM HỌC CHĂM LÀM...\na) Chữ cái thứ 1000 trong dãy là chữ gì?\nb) Nếu người ta đếm được trong dãy có 1 200 chữ H thì đếm được bao nhiêu chữ A (À)?\nc) Một người đếm được trong dãy có 1 996 chữ C. Hỏi người đó đếm Đúng hay Sai?',
    expression: 'CHĂM HỌC CHĂM LÀM gồm 14 chữ cái (3H, 1A, 3C)',
    steps: [
      { label: 'a) Chữ cái thứ 1000', placeholder: 'Nhập chữ cái', displayAnswer: 'O', acceptedAnswers: ['O', 'o', 'Ọ', 'ọ'] },
      { label: 'b) Số chữ A (À) đếm được', placeholder: 'Nhập số', displayAnswer: '400', acceptedAnswers: iqIntAccepted(400) },
      { label: 'c) Người đó đếm Đúng hay Sai?', placeholder: 'Đúng hoặc Sai', displayAnswer: 'Sai', acceptedAnswers: ['Sai', 'sai'] },
    ],
    hints: {
      step1: 'a) 1000 : 14 = 71 (dư 6) ⇒ chữ thứ 6 trong nhóm là chữ O (Ọ).',
      step2: 'b) Cứ 3 chữ H thì có 1 chữ A (À) ⇒ 1 200 : 3 = 400 chữ A.',
      step3: 'c) Mỗi nhóm có 3 chữ C nên số chữ C chia hết cho 3; 1 996 không chia hết cho 3 ⇒ Sai.',
    },
    rubricGuide:
      'a) Nhóm gồm 14 chữ cái; 1000 : 14 = 71 (dư 6) ⇒ chữ cái thứ 6 là chữ O (Ọ).\nb) Mỗi nhóm có 3 chữ H và 1 chữ A (À) ⇒ có 1 200 : 3 = 400 chữ A.\nc) Số chữ C phải chia hết cho 3 mà 1 996 không chia hết cho 3 nên người đó đếm Sai.\nĐáp số: a) O (Ọ); b) 400; c) Sai.',
  }),

  iqFill({
    id: 'toan_iq_cd9_b68',
    lessonId: L,
    sourceRef: 'Chuyên đề 9 – B. Bài tập tổng hợp, Bài 68 (tr. 16, 38)',
    difficulty: 'co_ban',
    prompt: 'Bài 68: Có bao nhiêu số chẵn có 4 chữ số?',
    expression: '1000; 1002; ...; 9998',
    steps: [{ label: 'Số các số chẵn có 4 chữ số', placeholder: 'Nhập số', displayAnswer: '4500', acceptedAnswers: iqIntAccepted(4500, 'số') }],
    hints: {
      step1: 'Các số chẵn có 4 chữ số từ 1000 đến 9998.',
      step2: '(9998 − 1000) : 2 + 1 = 8998 : 2 + 1.',
      step3: 'Có 4 500 số.',
    },
    rubricGuide: 'Các số chẵn có 4 chữ số là: 1000; 1002; ...; 9998.\nSố lượng: (9998 − 1000) : 2 + 1 = 4 500 (số).\nĐáp số: 4 500 số.',
  }),
];
