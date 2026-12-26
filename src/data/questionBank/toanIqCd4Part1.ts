import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted, iqMc } from './toanIqHelpers';

const L1_2 = 'toan_iq_cd4_l1_2';

export const TOAN_IQ_CD4_PART1_QUESTIONS: Question[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 1: VIẾT SỐ TỰ NHIÊN TỪ NHỮNG CHỮ SỐ CHO TRƯỚC
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l1_vd',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 1 – Ví dụ mẫu (trang 1–2)',
    difficulty: 'co_ban',
    prompt: 'Loại 1 – Ví dụ mẫu: Cho bốn chữ số: 0; 4; 6; 7. Hãy thực hiện các yêu cầu sau:',
    expression: 'Bốn chữ số: 0; 4; 6; 7 (chữ số hàng trăm khác 0)',
    steps: [
      {
        label: 'a) Viết được tất cả bao nhiêu số có 3 chữ số?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '48',
        acceptedAnswers: iqIntAccepted(48, 'số'),
      },
      {
        label: 'b) Viết được tất cả bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '18',
        acceptedAnswers: iqIntAccepted(18, 'số'),
      },
      {
        label: 'c1) Số lớn nhất có 3 chữ số khác nhau từ bốn chữ số đã cho là:',
        placeholder: 'Nhập số',
        displayAnswer: '764',
        acceptedAnswers: iqIntAccepted(764),
      },
      {
        label: 'c2) Số nhỏ nhất có 3 chữ số khác nhau từ bốn chữ số đã cho là:',
        placeholder: 'Nhập số',
        displayAnswer: '406',
        acceptedAnswers: iqIntAccepted(406),
      },
      {
        label: 'd1) Số chẵn lớn nhất có 3 chữ số khác nhau từ bốn chữ số đã cho là:',
        placeholder: 'Nhập số',
        displayAnswer: '764',
        acceptedAnswers: iqIntAccepted(764),
      },
      {
        label: 'd2) Số lẻ lớn nhất có 3 chữ số khác nhau từ bốn chữ số đã cho là:',
        placeholder: 'Nhập số',
        displayAnswer: '647',
        acceptedAnswers: iqIntAccepted(647),
      },
    ],
    hints: {
      step1: 'Hàng trăm phải khác 0 nên có 3 cách chọn từ {4; 6; 7}.',
      step2: 'Câu a cho phép lặp chữ số (3 × 4 × 4); câu b không lặp (3 × 3 × 2). Số lẻ lớn nhất phải có chữ số 7 ở hàng đơn vị.',
      step3: 'a) 48 số; b) 18 số; c) lớn nhất 764, nhỏ nhất 406; d) chẵn lớn nhất 764, lẻ lớn nhất 647.',
    },
    rubricGuide:
      'a) Hàng trăm có 3 cách chọn, hàng chục 4 cách, hàng đơn vị 4 cách ⇒ 3 × 4 × 4 = 48 (số).\nb) Không lặp chữ số ⇒ 3 × 3 × 2 = 18 (số).\nc) Số lớn nhất: 764; số nhỏ nhất: 406.\nd) Số chẵn lớn nhất: 764; số lẻ lớn nhất (tận cùng là 7): 647.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l1_b1_2',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 1 – Bài tập tự luyện 1 và 2 (trang 2, 22)',
    difficulty: 'co_ban',
    prompt: 'Loại 1 – Bài 1 và Bài 2: Đếm và lập số có 3 chữ số từ các chữ số cho trước.',
    expression: 'Bài 1: {3; 5; 7}  |  Bài 2: {0; 8; 7}',
    steps: [
      {
        label: 'Bài 1: Từ 3 chữ số 3; 5; 7 lập được tất cả bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'số'),
      },
      {
        label: 'Bài 2a: Từ 3 chữ số 0; 8; 7 viết được tất cả bao nhiêu số có 3 chữ số?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '18',
        acceptedAnswers: iqIntAccepted(18, 'số'),
      },
      {
        label: 'Bài 2b: Từ 3 chữ số 0; 8; 7 viết được tất cả bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4, 'số'),
      },
      {
        label: 'Bài 2c: Số lớn nhất và số nhỏ nhất có 3 chữ số khác nhau từ {0; 8; 7} (viết: lớn nhất; nhỏ nhất):',
        placeholder: 'VD: 870; 708',
        displayAnswer: '870; 708',
        acceptedAnswers: ['870; 708', '870 và 708', '870, 708', '870;708'],
      },
      {
        label: 'Bài 2d: Số lẻ lớn nhất và số chẵn lớn nhất có 3 chữ số khác nhau từ {0; 8; 7} (viết: lẻ; chẵn):',
        placeholder: 'VD: 807; 870',
        displayAnswer: '807; 870',
        acceptedAnswers: ['807; 870', '807 và 870', '807, 870', '807;870'],
      },
    ],
    hints: {
      step1: 'Bài 1 không có chữ số 0: 3 × 2 × 1. Bài 2 có chữ số 0 nên hàng trăm chỉ có 2 cách chọn (8 hoặc 7).',
      step2: 'Các số có 3 chữ số khác nhau từ {0; 8; 7} là: 870; 780; 807; 708.',
      step3: 'Bài 1: 6 số. Bài 2: a) 18; b) 4; c) 870; 708; d) 807; 870.',
    },
    rubricGuide:
      'Bài 1: 3 × 2 × 1 = 6 (số).\nBài 2: a) 2 × 3 × 3 = 18 (số); b) 2 × 2 × 1 = 4 (số) gồm 870; 780; 807; 708; c) Lớn nhất: 870, nhỏ nhất: 708; d) Lẻ lớn nhất: 807, chẵn lớn nhất: 870.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l1_b3_8',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 1 – Bài tập tự luyện 3 → 8 (trang 2–3, 22–24)',
    difficulty: 'van_dung',
    prompt: 'Loại 1 – Bài 3 đến Bài 8: Lập và đếm số tự nhiên theo điều kiện cho trước.',
    expression: 'Xét chặt điều kiện hàng cao nhất khác 0 và điều kiện chia hết / có chứa chữ số 0',
    steps: [
      {
        label: 'Bài 3: Từ các số 0; 5; 6; 8 viết được bao nhiêu số có 3 chữ số khác nhau và lớn hơn 800?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'số'),
      },
      {
        label: 'Bài 4: Cho 6 chữ số 8; 9; 0; 4; 5; 2. Viết số bé nhất có 6 chữ số khác nhau:',
        placeholder: 'Nhập số',
        displayAnswer: '204 589',
        acceptedAnswers: iqIntAccepted(204589),
      },
      {
        label: 'Bài 5: Từ 3 chữ số 5; 7; 3 lập được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'số'),
      },
      {
        label: 'Bài 6: Với 4 chữ số 0; 4; 5; 9 lập được bao nhiêu số có 3 chữ số khác nhau chia hết cho 2?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '10',
        acceptedAnswers: iqIntAccepted(10, 'số'),
      },
      {
        label: 'Bài 7: Cho các chữ số 0; 2; 4; 6; 8. Lập được bao nhiêu số có 3 chữ số mà trong mỗi số đều có chữ số 0?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '36',
        acceptedAnswers: iqIntAccepted(36, 'số'),
      },
      {
        label: 'Bài 8: Viết số tự nhiên bé nhất có 6 chữ số gồm hai chữ số 0, hai chữ số 2 và hai chữ số 4:',
        placeholder: 'Nhập số',
        displayAnswer: '200 244',
        acceptedAnswers: iqIntAccepted(200244),
      },
    ],
    hints: {
      step1: 'Bài 3: Lớn hơn 800 nên hàng trăm bắt buộc là 8. Bài 6: Chia hết cho 2 nên chia 2 trường hợp chữ số tận cùng là 0 hoặc 4.',
      step2: 'Bài 7: Xét 3 dạng ab0 (4 × 4 = 16), a0b (4 × 4 = 16) với a, b khác 0 và a00 (4 số) ⇒ 16 + 16 + 4 = 36 số.',
      step3: 'Bài 3: 6; Bài 4: 204 589; Bài 5: 6; Bài 6: 10; Bài 7: 36; Bài 8: 200 244.',
    },
    rubricGuide:
      '• Bài 3: Hàng trăm là 8 (1 cách), hàng chục 3 cách, hàng đơn vị 2 cách ⇒ 1 × 3 × 2 = 6 (số).\n• Bài 4: Hàng trăm nghìn là 2, các hàng tiếp theo tăng dần 0, 4, 5, 8, 9 ⇒ 204 589.\n• Bài 5: 3 × 2 × 1 = 6 (số).\n• Bài 6: Tận cùng 0 có 3 × 2 = 6 số; tận cùng 4 có 2 × 2 = 4 số ⇒ 6 + 4 = 10 (số).\n• Bài 7: Dạng ab0 (a, b khác 0): 4 × 4 = 16; dạng a0b (a, b khác 0): 4 × 4 = 16; dạng a00: 4 ⇒ 16 + 16 + 4 = 36 (số).\n• Bài 8: Sắp nhỏ nhất với chữ số đầu là 2 ⇒ 200 244.',
  }),

  iqMc({
    id: 'toan_iq_cd4_l1_b9',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 1 – Bài tập tự luyện 9 (trang 3, 24)',
    difficulty: 'co_ban',
    prompt:
      'Loại 1 – Bài 9: Với 3 chữ số 0; 5; 6 có thể lập được các số có ba chữ số khác nhau và viết theo thứ tự từ bé đến lớn là:',
    options: [
      '506; 560; 650; 605; 056; 065',
      '556; 505; 650; 605; 506; 560',
      '506; 560; 650; 605',
      '506; 560; 605; 650',
    ],
    correctIndex: 3,
    explanation:
      'Chữ số hàng trăm phải khác 0 nên từ 0; 5; 6 lập được 2 × 2 × 1 = 4 số có ba chữ số khác nhau. Xếp theo thứ tự từ bé đến lớn là: 506; 560; 605; 650. Chọn D.',
    hints: {
      step1: 'Số có ba chữ số không thể bắt đầu bằng chữ số 0 và 3 chữ số phải khác nhau.',
      step2: 'Với hàng trăm là 5 ta có 506 < 560; với hàng trăm là 6 ta có 605 < 650.',
      step3: 'Thứ tự tăng dần đúng là: 506; 560; 605; 650 (đáp án D).',
    },
  }),

  iqFill({
    id: 'toan_iq_cd4_l1_b10_15',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 1 – Bài tập tự luyện 10 → 15 (trang 3, 24–26)',
    difficulty: 'van_dung',
    prompt: 'Loại 1 – Bài 10 đến Bài 15: Đếm số tự nhiên lập được từ các chữ số cho trước.',
    expression: 'Chú ý phân biệt số có chữ số khác nhau với số cho phép lặp chữ số',
    steps: [
      {
        label: 'Bài 10: Cho 4 chữ số 1; 2; 3; 6. Viết được bao nhiêu số có 3 chữ số khác nhau chia hết cho 3?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '12',
        acceptedAnswers: iqIntAccepted(12, 'số'),
      },
      {
        label: 'Bài 11: Cho 5 chữ số 0; 1; 4; 5; 6. Viết được bao nhiêu số có 2 chữ số?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '20',
        acceptedAnswers: iqIntAccepted(20, 'số'),
      },
      {
        label: 'Bài 12: Cho các chữ số 0; 2; 4; 5. Viết được bao nhiêu số có 2 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '9',
        acceptedAnswers: iqIntAccepted(9, 'số'),
      },
      {
        label: 'Bài 13: Cho các chữ số 1; 2; 4; 5. Viết được bao nhiêu số có 4 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '24',
        acceptedAnswers: iqIntAccepted(24, 'số'),
      },
      {
        label: 'Bài 14: Với 3 chữ số 0; 8; 5. Viết được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4, 'số'),
      },
      {
        label: 'Bài 15: Với 3 chữ số 5; 6; 8. Viết được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'số'),
      },
    ],
    hints: {
      step1: 'Bài 10: Chọn bộ 3 chữ số có tổng chia hết cho 3 là {1; 2; 3} và {1; 2; 6}.',
      step2: 'Bài 13: Hàng nghìn có 4 cách, hàng trăm 3 cách, hàng chục 2 cách, hàng đơn vị 1 cách ⇒ 4 × 3 × 2 × 1 = 24.',
      step3: 'Bài 10: 12; Bài 11: 20; Bài 12: 9; Bài 13: 24; Bài 14: 4; Bài 15: 6.',
    },
    rubricGuide:
      '• Bài 10: Hai bộ tổng chia hết cho 3 là {1; 2; 3} (6 số) và {1; 2; 6} (6 số) ⇒ 6 + 6 = 12 (số).\n• Bài 11: Hàng chục 4 cách, hàng đơn vị 5 cách ⇒ 4 × 5 = 20 (số).\n• Bài 12: 3 × 3 = 9 (số).\n• Bài 13: 4 × 3 × 2 × 1 = 24 (số). (Lưu ý: bản in PDF trang 25 tính nhầm 4 × 3 × 2 × 1 = 12; kết quả toán học đúng là 24).\n• Bài 14: 2 × 2 × 1 = 4 (số).\n• Bài 15: 3 × 2 × 1 = 6 (số).',
  }),

  iqFill({
    id: 'toan_iq_cd4_l1_b16_21',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 1 – Bài tập tự luyện 16 → 21 (trang 3, 26–27)',
    difficulty: 'co_ban',
    prompt: 'Loại 1 – Bài 16 đến Bài 21: Áp dụng quy tắc nhân đếm số có các chữ số khác nhau.',
    expression: 'Xác định số cách chọn từ hàng cao nhất đến hàng đơn vị',
    steps: [
      {
        label: 'Bài 16: Cho 5 chữ số khác nhau và khác 0. Viết được bao nhiêu số có 2 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '20',
        acceptedAnswers: iqIntAccepted(20, 'số'),
      },
      {
        label: 'Bài 17: Cho 6 chữ số khác nhau trong đó có 1 chữ số 0. Viết được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '100',
        acceptedAnswers: iqIntAccepted(100, 'số'),
      },
      {
        label: 'Bài 18: Từ các số 6; 7; 8 lập được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'số'),
      },
      {
        label: 'Bài 19: Cho 3 chữ số 3; 5; 7. Lập được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '6',
        acceptedAnswers: iqIntAccepted(6, 'số'),
      },
      {
        label: 'Bài 20: Từ các chữ số 5; 9; 1; 0 lập được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '18',
        acceptedAnswers: iqIntAccepted(18, 'số'),
      },
      {
        label: 'Bài 21: Từ các chữ số 6; 0; 8 lập được bao nhiêu số có 3 chữ số khác nhau?',
        placeholder: 'Nhập số lượng',
        displayAnswer: '4',
        acceptedAnswers: iqIntAccepted(4, 'số'),
      },
    ],
    hints: {
      step1: 'Nếu có 1 chữ số 0 trong n chữ số thì hàng cao nhất có (n − 1) cách chọn, hàng tiếp theo cũng có (n − 1) cách chọn.',
      step2: 'Bài 17: 5 × 5 × 4 = 100; Bài 20: 3 × 3 × 2 = 18.',
      step3: 'Bài 16: 20; Bài 17: 100; Bài 18: 6; Bài 19: 6; Bài 20: 18; Bài 21: 4.',
    },
    rubricGuide:
      '• Bài 16: 5 × 4 = 20 (số).\n• Bài 17: 5 × 5 × 4 = 100 (số).\n• Bài 18: 3 × 2 × 1 = 6 (số).\n• Bài 19: 3 × 2 × 1 = 6 (số).\n• Bài 20: 3 × 3 × 2 = 18 (số).\n• Bài 21: 2 × 2 × 1 = 4 (số).',
  }),

  // ══════════════════════════════════════════════════════════════════════════
  // LOẠI 2: TÌM SỐ LỚN NHẤT (HOẶC BÉ NHẤT) KHI BIẾT TỔNG HOẶC TÍCH CHỮ SỐ
  // ══════════════════════════════════════════════════════════════════════════
  iqFill({
    id: 'toan_iq_cd4_l2_vd',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 2 – Các Ví dụ mẫu (trang 4–6)',
    difficulty: 'van_dung',
    prompt: 'Loại 2 – Các Ví dụ mẫu: Tìm số lớn nhất hoặc bé nhất khi biết tổng hoặc tích các chữ số.',
    expression: 'Số lớn nhất: ưu tiên nhiều chữ số và chữ số lớn ở hàng cao nhất; số bé nhất: ngược lại',
    steps: [
      {
        label: 'Dạng 1 – VD1: Số lớn nhất có 4 chữ số khác nhau mà tổng các chữ số bằng 29:',
        placeholder: 'Nhập số',
        displayAnswer: '9875',
        acceptedAnswers: iqIntAccepted(9875),
      },
      {
        label: 'Dạng 1 – VD2: Số lớn nhất có 4 chữ số khác nhau mà tổng các chữ số bằng 24:',
        placeholder: 'Nhập số',
        displayAnswer: '9870',
        acceptedAnswers: iqIntAccepted(9870),
      },
      {
        label: 'Dạng 1 – VD3a: Số lớn nhất có 5 chữ số mà tổng các chữ số bằng 8:',
        placeholder: 'Nhập số',
        displayAnswer: '80 000',
        acceptedAnswers: iqIntAccepted(80000),
      },
      {
        label: 'Dạng 1 – VD3b: Số lớn nhất có 4 chữ số khác nhau mà tổng các chữ số bằng 8:',
        placeholder: 'Nhập số',
        displayAnswer: '5210',
        acceptedAnswers: iqIntAccepted(5210),
      },
      {
        label: 'Dạng 2 – VD: Số bé nhất có 4 chữ số mà tổng các chữ số bằng 9:',
        placeholder: 'Nhập số',
        displayAnswer: '1008',
        acceptedAnswers: iqIntAccepted(1008),
      },
      {
        label: 'Dạng 3 – VD (khác nhau, tích = 30): Số lớn nhất có các chữ số khác nhau mà tích bằng 30:',
        placeholder: 'Nhập số',
        displayAnswer: '5321',
        acceptedAnswers: iqIntAccepted(5321),
      },
      {
        label: 'Dạng 3 – VD (bé nhất, tích = 80): Số bé nhất có tích các chữ số bằng 80:',
        placeholder: 'Nhập số',
        displayAnswer: '258',
        acceptedAnswers: iqIntAccepted(258),
      },
    ],
    hints: {
      step1: 'Biết tổng: tìm số lớn nhất thì chọn chữ số hàng cao nhất lớn nhất có thể; tìm số bé nhất thì chọn hàng cao nhất nhỏ nhất (bằng 1).',
      step2: 'Biết tích: phân tích thành tích các chữ số (tối đa nhiều thừa số cho số lớn nhất, ít thừa số nhất cho số bé nhất). 30 = 1 × 2 × 3 × 5; 80 = 2 × 5 × 8.',
      step3: 'Các đáp án lần lượt: 9875; 9870; 80 000; 5210; 1008; 5321; 258.',
    },
    rubricGuide:
      '• VD1: 9 + 8 + 7 = 24, đơn vị = 29 − 24 = 5 ⇒ 9875.\n• VD2: 9 + 8 + 7 + 0 = 24 ⇒ 9870.\n• VD3a: 8 + 0 + 0 + 0 + 0 = 8 ⇒ 80 000.\n• VD3b: Chọn hàng đơn vị 0, chục 1, trăm 2, nghìn 8 − (0 + 1 + 2) = 5 ⇒ 5210.\n• Dạng 2: 1 + 0 + 0 + 8 = 9 ⇒ 1008.\n• Dạng 3: 30 = 1 × 2 × 3 × 5 ⇒ lớn nhất 5321; 80 = 2 × 5 × 8 ⇒ bé nhất 258 (với tích 30 số bé nhất là 56).',
  }),

  iqFill({
    id: 'toan_iq_cd4_l2_b1_6',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 2 – Bài tập tự luyện 1 → 6 (trang 6, 27–28)',
    difficulty: 'van_dung',
    prompt: 'Loại 2 – Bài 1 đến Bài 6: Tìm số thỏa mãn điều kiện về tổng hoặc tích các chữ số.',
    expression: 'Phân tích cấu tạo chữ số và ưu tiên số lượng chữ số phù hợp',
    steps: [
      {
        label: 'Bài 1: Số có 3 chữ số, tổng các chữ số bằng 26, đổi chỗ hàng trăm và hàng đơn vị thì không đổi:',
        placeholder: 'Nhập số',
        displayAnswer: '989',
        acceptedAnswers: iqIntAccepted(989),
      },
      {
        label: 'Bài 2: Số có hai chữ số mà hàng chục gấp 6 lần hàng đơn vị:',
        placeholder: 'Nhập số',
        displayAnswer: '61',
        acceptedAnswers: iqIntAccepted(61),
      },
      {
        label: 'Bài 3: Số tự nhiên bé nhất có tích các chữ số bằng 30:',
        placeholder: 'Nhập số',
        displayAnswer: '56',
        acceptedAnswers: iqIntAccepted(56),
      },
      {
        label: 'Bài 4: Số nhỏ nhất có các chữ số khác nhau mà tích các chữ số bằng 90:',
        placeholder: 'Nhập số',
        displayAnswer: '259',
        acceptedAnswers: iqIntAccepted(259),
      },
      {
        label: 'Bài 5: Số tự nhiên lớn nhất có các chữ số khác nhau mà tổng các chữ số bằng 20:',
        placeholder: 'Nhập số',
        displayAnswer: '953 210',
        acceptedAnswers: iqIntAccepted(953210),
      },
      {
        label: 'Bài 6: Số bé nhất có 4 chữ số khác nhau mà tổng các chữ số bằng 15:',
        placeholder: 'Nhập số',
        displayAnswer: '1059',
        acceptedAnswers: iqIntAccepted(1059),
      },
    ],
    hints: {
      step1: 'Bài 1: Số có dạng aba với 2 × a + b = 26 ⇒ a = 9, b = 8. Bài 2: a = 6 × b với b ≥ 1 ⇒ b = 1, a = 6.',
      step2: 'Bài 5: 0 + 1 + 2 + 3 + 4 + 5 + 6 = 21 > 20 nên tối đa 6 chữ số khác nhau. Chọn bộ 6 chữ số có chữ số lớn nhất ở đầu: 9 + 5 + 3 + 2 + 1 + 0 = 20 ⇒ 953 210.',
      step3: 'Bài 1: 989; Bài 2: 61; Bài 3: 56; Bài 4: 259; Bài 5: 953 210; Bài 6: 1059.',
    },
    rubricGuide:
      '• Bài 1: Số có dạng aba, 2 × a + b = 26 ⇒ a = 9, b = 8 ⇒ 989.\n• Bài 2: a = 6 × b (0 < a, b ≤ 9) ⇒ b = 1, a = 6 ⇒ 61.\n• Bài 3: 30 = 5 × 6 ⇒ số bé nhất là 56.\n• Bài 4: 90 = 2 × 5 × 9 ⇒ số bé nhất là 259.\n• Bài 5: Tối đa 6 chữ số khác nhau, tổng 0 + 1 + 2 + 3 + 5 + 9 = 20 ⇒ 953 210.\n• Bài 6: Hàng nghìn 1, trăm 0, đơn vị 9, chục 15 − 1 − 0 − 9 = 5 ⇒ 1059.',
  }),

  iqFill({
    id: 'toan_iq_cd4_l2_b7_11',
    lessonId: L1_2,
    sourceRef: 'Chuyên đề 4: Cấu tạo số – Loại 2 – Bài tập tự luyện 7 → 11 (trang 6, 28–29)',
    difficulty: 'nang_cao',
    prompt: 'Loại 2 – Bài 7 đến Bài 11: Tìm số tự nhiên lớn nhất, bé nhất có các chữ số khác nhau.',
    expression: 'Xác định số chữ số tối ưu (nhiều nhất cho số lớn nhất, ít nhất cho số bé nhất)',
    steps: [
      {
        label: 'Bài 7: Số lớn nhất có 4 chữ số khác nhau mà tổng các chữ số bằng 10:',
        placeholder: 'Nhập số',
        displayAnswer: '7210',
        acceptedAnswers: iqIntAccepted(7210),
      },
      {
        label: 'Bài 8: Số tự nhiên bé nhất có các chữ số khác nhau mà tổng các chữ số bằng 31:',
        placeholder: 'Nhập số',
        displayAnswer: '16 789',
        acceptedAnswers: iqIntAccepted(16789),
      },
      {
        label: 'Bài 9: Số tự nhiên lớn nhất có các chữ số khác nhau mà tổng các chữ số bằng 21:',
        placeholder: 'Nhập số',
        displayAnswer: '6 543 210',
        acceptedAnswers: iqIntAccepted(6543210),
      },
      {
        label: 'Bài 10: Số tự nhiên bé nhất có các chữ số khác nhau mà tích các chữ số bằng 120:',
        placeholder: 'Nhập số',
        displayAnswer: '358',
        acceptedAnswers: iqIntAccepted(358),
      },
      {
        label: 'Bài 11: Số lớn nhất có các chữ số khác nhau mà tích các chữ số bằng 120:',
        placeholder: 'Nhập số',
        displayAnswer: '54 321',
        acceptedAnswers: iqIntAccepted(54321),
      },
    ],
    hints: {
      step1: 'Bài 8: 4 chữ số lớn nhất chỉ có tổng 9 + 8 + 7 + 6 = 30 < 31 nên cần ít nhất 5 chữ số khác nhau: 1 + 6 + 7 + 8 + 9 = 31.',
      step2: 'Bài 9: 0 + 1 + 2 + 3 + 4 + 5 + 6 = 21 (7 chữ số khác nhau), xếp giảm dần được 6 543 210. Bài 10–11: 120 = 3 × 5 × 8 = 1 × 2 × 3 × 4 × 5.',
      step3: 'Bài 7: 7210; Bài 8: 16 789; Bài 9: 6 543 210; Bài 10: 358; Bài 11: 54 321.',
    },
    rubricGuide:
      '• Bài 7: Chọn hàng đơn vị 0, chục 1, trăm 2 ⇒ hàng nghìn = 10 − 0 − 1 − 2 = 7 ⇒ 7210.\n• Bài 8: Cần ít nhất 5 chữ số; 1 + 6 + 7 + 8 + 9 = 31 ⇒ 16 789.\n• Bài 9: 0 + 1 + 2 + 3 + 4 + 5 + 6 = 21 ⇒ xếp giảm dần được 6 543 210. (Lưu ý: bản in PDF trang 29 gõ đảo hai chữ số thành 6534210; số lớn nhất đúng là 6 543 210).\n• Bài 10: 120 = 3 × 5 × 8 ⇒ số bé nhất là 358.\n• Bài 11: 120 = 5 × 4 × 3 × 2 × 1 ⇒ số lớn nhất là 54 321.',
  }),
];
