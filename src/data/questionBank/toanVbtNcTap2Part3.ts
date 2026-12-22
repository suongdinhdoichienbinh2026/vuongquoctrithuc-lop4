import { Question } from '../../types/curriculum';
import { vbtEssay, vbtFill, vbtMc, vbtTf } from './toanVbtNcTap2Helpers';

/**
 * Vở bài tập nâng cao Toán 4 – Tập Hai (KNTT)
 * Phần 3: Chủ đề 11 (Bài 60–62) & Chủ đề 12 (Bài 63–66)
 */
export const TOAN_VBT_NC_TAP2_PART3_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 11: PHÉP CỘNG, PHÉP TRỪ PHÂN SỐ (Bài 60 – 62)
  // =========================================================================

  // --- BÀI 60: PHÉP CỘNG PHÂN SỐ ---
  vbtMc({
    id: 'toan_vbtnc2_b60_01',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'co_ban',
    image: 'b60_t2_b4_tu_giac_abcd.svg',
    imageCaption: 'Hình tứ giác ABCD với độ dài bốn cạnh (Bài 60 · Tiết 2 · Bài 4)',
    prompt:
      'Bài 60 · Tiết 2 · Bài 4: Quan sát hình tứ giác ABCD có độ dài các cạnh lần lượt là AB = 3/5 m, BC = 2/5 m, CD = 4/5 m, DA = 2/5 m. Chu vi của hình tứ giác ABCD là:',
    options: ['A. 9/5 m', 'B. 11/5 m', 'C. 11/20 m', 'D. 2 m'],
    correct: 'b',
    explanation:
      'Chu vi hình tứ giác ABCD là tổng độ dài bốn cạnh: 3/5 + 2/5 + 4/5 + 2/5 = (3 + 2 + 4 + 2)/5 = 11/5 (m).',
    hints: [
      'Chu vi hình tứ giác bằng tổng độ dài 4 cạnh.',
      'Bốn phân số đã có cùng mẫu số là 5.',
      'Cộng các tử số: 3 + 2 + 4 + 2 = 11, giữ nguyên mẫu số 5 → 11/5 m.',
    ],
    rubricGuide: 'Áp dụng phép cộng các phân số cùng mẫu số vào bài toán chu vi hình tứ giác.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b60_02',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'van_dung',
    image: 'b60_t3_b1_o_chu_thac_ban_gioc.svg',
    imageCaption: 'Ô chữ địa danh nổi tiếng ở Cao Bằng gồm 11 chữ cái (Bài 60 · Tiết 3 · Bài 1)',
    prompt:
      'Bài 60 · Tiết 3 · Bài 1: Tính kết quả tối giản của từng phép cộng phân số ứng với mỗi chữ cái rồi điền chữ cái vào ô chữ trên hình để khám phá tên một địa danh nổi tiếng ở tỉnh Cao Bằng:\n- T: 1/2 + 1/3\n- H: 3/8 + 1/2\n- A: 1/4 + 1/2\n- C: 2/5 + 2/5\n- B: 1/6 + 1/2\n- N: 2/9 + 1/3\n- G: 1/4 + 2/3\n- I: 1/5 + 1/2\n- O: 2/5 + 1/2\nTrình bày kết quả các phép tính và viết tên địa danh tìm được.',
    placeholder:
      'Bài làm:\nT = ...\nH = ...\n...\nTên địa danh tìm được là: ...',
    criteria: [
      {
        label: 'Tính đúng các tổng phân số chính (5/6; 7/8; 3/4; 4/5; 2/3; 5/9; 11/12; 7/10; 9/10)',
        keywords: ['5/6', '7/8', '3/4', '4/5', '2/3', '11/12', '7/10', '9/10'],
        minMatches: 5,
      },
      {
        label: 'Giải đúng tên địa danh là THÁC BẢN GIỐC',
        keywords: ['thác bản giốc', 'thac ban gioc'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài làm:\n- T = 1/2 + 1/3 = 3/6 + 2/6 = 5/6\n- H = 3/8 + 1/2 = 3/8 + 4/8 = 7/8\n- A = 1/4 + 1/2 = 1/4 + 2/4 = 3/4\n- C = 2/5 + 2/5 = 4/5\n- B = 1/6 + 1/2 = 1/6 + 3/6 = 4/6 = 2/3\n- N = 2/9 + 1/3 = 2/9 + 3/9 = 5/9\n- G = 1/4 + 2/3 = 3/12 + 8/12 = 11/12\n- I = 1/5 + 1/2 = 2/10 + 5/10 = 7/10\n- O = 2/5 + 1/2 = 4/10 + 5/10 = 9/10\nGhép các chữ cái tương ứng với 11 ô phân số trên hình (5/6; 7/8; 3/4; 4/5; 2/3; 3/4; 5/9; 11/12; 7/10; 9/10; 4/5), ta được địa danh: THÁC BẢN GIỐC.',
    hints: [
      'Quy đồng từng cặp phân số rồi cộng tử số và rút gọn về phân số tối giản.',
      'Bốn ô đầu: 5/6 (T), 7/8 (H), 3/4 (A), 4/5 (C) → THÁC.',
      'Ghép đủ 11 ô ta được tên thác nước nổi tiếng ở Cao Bằng: THÁC BẢN GIỐC.',
    ],
    rubricGuide: 'Rèn kĩ năng cộng phân số khác mẫu số qua trò chơi giải ô chữ địa danh.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b60_03',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'van_dung',
    prompt:
      'Bài 60 · Tiết 3 · Bài 3: Tính bằng cách thuận tiện:\na) 3/7 + 5/9 + 4/7 + 4/9\nb) 5/13 + 7/11 + 8/13 + 4/11',
    placeholder: 'Bài làm:\na) ...\nb) ...',
    criteria: [
      {
        label: 'Nhóm đúng các phân số cùng mẫu ở câu a và tìm ra kết quả 2',
        keywords: ['3/7 + 4/7', '5/9 + 4/9', '1 + 1', '2'],
        minMatches: 2,
      },
      {
        label: 'Nhóm đúng các phân số cùng mẫu ở câu b và tìm ra kết quả 2',
        keywords: ['5/13 + 8/13', '7/11 + 4/11', '2'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài làm:\na) 3/7 + 5/9 + 4/7 + 4/9\n= (3/7 + 4/7) + (5/9 + 4/9)\n= 7/7 + 9/9\n= 1 + 1 = 2.\nb) 5/13 + 7/11 + 8/13 + 4/11\n= (5/13 + 8/13) + (7/11 + 4/11)\n= 13/13 + 11/11\n= 1 + 1 = 2.',
    hints: [
      'Áp dụng tính chất giao hoán và kết hợp của phép cộng phân số.',
      'Nhóm các phân số có cùng mẫu số vào trong ngoặc đơn.',
      'Mỗi ngoặc đều có tổng bằng 1 nên kết quả mỗi câu là 1 + 1 = 2.',
    ],
    rubricGuide: 'Trình bày rõ bước nhóm phân số cùng mẫu bằng ngoặc đơn rồi tính kết quả.',
  }),

  // --- BÀI 61: PHÉP TRỪ PHÂN SỐ ---
  vbtEssay({
    id: 'toan_vbtnc2_b61_01',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'van_dung',
    image: 'b61_t2_b1_o_chu_cau_rong.svg',
    imageCaption: 'Ô chữ cây cầu nổi tiếng ở Đà Nẵng gồm 7 chữ cái (Bài 61 · Tiết 2 · Bài 1)',
    prompt:
      'Bài 61 · Tiết 2 · Bài 1: Tính kết quả tối giản của mỗi phép trừ phân số rồi ghép chữ cái vào ô chữ trên hình để biết tên một cây cầu nổi tiếng ở thành phố Đà Nẵng:\n- C: 5/6 − 1/3\n- A: 11/12 − 1/4\n- U: 9/10 − 3/10\n- R: 3/4 − 1/2\n- O: 7/8 − 1/4\n- N: 5/8 − 1/4\n- G: 2/3 − 1/2\nTrình bày các bước tính và viết tên cây cầu tìm được.',
    placeholder:
      'Bài làm:\nC = ...\nA = ...\n...\nTên cây cầu là: ...',
    criteria: [
      {
        label: 'Tính đúng các hiệu phân số tối giản (1/2; 2/3; 3/5; 1/4; 5/8; 3/8; 1/6)',
        keywords: ['1/2', '2/3', '3/5', '1/4', '5/8', '3/8', '1/6'],
        minMatches: 5,
      },
      {
        label: 'Giải đúng tên cây cầu là CẦU RỒNG',
        keywords: ['cầu rồng', 'cau rong'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài làm:\n- C = 5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2\n- A = 11/12 − 1/4 = 11/12 − 3/12 = 8/12 = 2/3\n- U = 9/10 − 3/10 = 6/10 = 3/5\n- R = 3/4 − 1/2 = 3/4 − 2/4 = 1/4\n- O = 7/8 − 1/4 = 7/8 − 2/8 = 5/8\n- N = 5/8 − 1/4 = 5/8 − 2/8 = 3/8\n- G = 2/3 − 1/2 = 4/6 − 3/6 = 1/6\nGhép các chữ cái theo đúng thứ tự 7 ô phân số trên hình (1/2; 2/3; 3/5; 1/4; 5/8; 3/8; 1/6), ta được tên cây cầu nổi tiếng ở Đà Nẵng là: CẦU RỒNG.',
    hints: [
      'Quy đồng hai phân số rồi trừ tử số và rút gọn tối giản.',
      'Chữ C = 1/2; A = 2/3; U = 3/5 → CẦU.',
      'Bốn ô tiếp theo: R = 1/4; O = 5/8; N = 3/8; G = 1/6 → RỒNG → CẦU RỒNG.',
    ],
    rubricGuide: 'Thành thạo phép trừ phân số khác mẫu và rút gọn về phân số tối giản.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b61_02',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'van_dung',
    prompt:
      'Bài 61 · Tiết 2 · Bài 3: Một cửa hàng có 7/4 tấn gạo. Buổi sáng cửa hàng bán được 1/2 tấn gạo, buổi chiều bán được 3/8 tấn gạo. Hỏi cửa hàng còn lại bao nhiêu tấn gạo?',
    criteria: [
      {
        label: 'Tính đúng tổng số gạo đã bán trong cả ngày là 7/8 tấn',
        keywords: ['7/8'],
      },
      {
        label: 'Tính đúng số gạo còn lại là 7/8 tấn gạo',
        keywords: ['14/8', '7/8'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài giải:\nSố tấn gạo cửa hàng bán được trong cả hai buổi là:\n1/2 + 3/8 = 4/8 + 3/8 = 7/8 (tấn)\nSố tấn gạo cửa hàng còn lại là:\n7/4 − 7/8 = 14/8 − 7/8 = 7/8 (tấn)\nĐáp số: 7/8 tấn gạo.',
    hints: [
      'Tìm tổng số gạo bán được cả hai buổi: 1/2 + 3/8 (MSC = 8).',
      'Lấy số gạo ban đầu (7/4 tấn) trừ đi số gạo đã bán (7/8 tấn).',
      '7/4 − 7/8 = 14/8 − 7/8 = 7/8 (tấn).',
    ],
    rubricGuide: 'Giải bài toán có lời văn 2 bước kết hợp cộng và trừ phân số khác mẫu.',
  }),

  // --- BÀI 62: LUYỆN TẬP CHUNG (CHỦ ĐỀ 11) ---
  vbtFill({
    id: 'toan_vbtnc2_b62_01',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    image: 'b62_t1_b2_chuoi_mui_ten.svg',
    imageCaption: 'Chuỗi phép tính cộng, trừ phân số theo chiều mũi tên (Bài 62 · Tiết 1 · Bài 2)',
    prompt:
      'Bài 62 · Tiết 1 · Bài 2: Tính lần lượt theo chiều mũi tên trong hình vẽ (viết kết quả dưới dạng phân số tối giản):',
    steps: [
      {
        label: 'Ô (1): 11/12 + 3/4 =',
        accepted: ['5/3', '20/12'],
        display: '5/3',
      },
      {
        label: 'Ô (2): kết quả (1) − 4/3 =',
        accepted: ['1/3', '4/12'],
        display: '1/3',
      },
      {
        label: 'Ô (3): kết quả (2) + 13/18 =',
        accepted: ['19/18'],
        display: '19/18',
      },
      {
        label: 'Ô (4): kết quả (3) − 7/18 =',
        accepted: ['2/3', '12/18'],
        display: '2/3',
      },
    ],
    hints: [
      '(1) 11/12 + 3/4 = 11/12 + 9/12 = 20/12 = 5/3.',
      '(2) 5/3 − 4/3 = 1/3; (3) 1/3 + 13/18 = 6/18 + 13/18 = 19/18.',
      '(4) 19/18 − 7/18 = 12/18 = 2/3.',
    ],
    rubricGuide: 'Thực hiện chuỗi phép cộng trừ phân số liên tiếp và rút gọn ở từng bước.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b62_02',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'nang_cao',
    prompt:
      'Bài 62 · Tiết 2 · Bài 4: Một khu vườn trồng hoa và cây ăn quả. Diện tích trồng hoa chiếm 2/5 diện tích khu vườn, diện tích trồng cây ăn quả nhiều hơn diện tích trồng hoa là 1/10 diện tích khu vườn. Phần diện tích còn lại làm lối đi.\na) Diện tích trồng cây ăn quả chiếm bao nhiêu phần diện tích khu vườn?\nb) Phần diện tích làm lối đi chiếm bao nhiêu phần diện tích khu vườn?',
    criteria: [
      {
        label: 'Tính đúng diện tích trồng cây ăn quả chiếm 1/2 (hoặc 5/10) diện tích khu vườn',
        keywords: ['1/2', '5/10'],
        minMatches: 1,
      },
      {
        label: 'Tính đúng diện tích làm lối đi chiếm 1/10 diện tích khu vườn',
        keywords: ['1/10'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Diện tích trồng cây ăn quả chiếm số phần diện tích khu vườn là:\n2/5 + 1/10 = 4/10 + 1/10 = 5/10 = 1/2 (diện tích khu vườn)\nb) Tổng diện tích trồng hoa và trồng cây ăn quả chiếm số phần diện tích khu vườn là:\n2/5 + 1/2 = 4/10 + 5/10 = 9/10 (diện tích khu vườn)\nDiện tích làm lối đi chiếm số phần diện tích khu vườn là:\n1 − 9/10 = 1/10 (diện tích khu vườn)\nĐáp số: a) 1/2 diện tích khu vườn; b) 1/10 diện tích khu vườn.',
    hints: [
      'Coi toàn bộ diện tích khu vườn là 1 đơn vị.',
      'Diện tích trồng cây ăn quả = 2/5 + 1/10 = 5/10 = 1/2 khu vườn.',
      'Lối đi = 1 − (2/5 + 1/2) = 1 − 9/10 = 1/10 khu vườn.',
    ],
    rubricGuide: 'Giải bài toán phân số về phần còn lại của đơn vị (1).',
  }),

  // =========================================================================
  // CHỦ ĐỀ 12: PHÉP NHÂN, PHÉP CHIA PHÂN SỐ (Bài 63 – 66)
  // =========================================================================

  // --- BÀI 63: PHÉP NHÂN PHÂN SỐ ---
  vbtTf({
    id: 'toan_vbtnc2_b63_01',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'van_dung',
    image: 'b63_t2_b2_tam_giac_va_vuong.svg',
    imageCaption: 'Hình tam giác đều cạnh 13/4 dm và hình vuông cạnh 21/8 dm (Bài 63 · Tiết 2 · Bài 2)',
    prompt:
      'Bài 63 · Tiết 2 · Bài 2: Quan sát hình tam giác có ba cạnh bằng nhau (mỗi cạnh 13/4 dm) và hình vuông (cạnh 21/8 dm). Xét các khẳng định sau (ghi Đ nếu đúng, S nếu sai):',
    items: [
      {
        text: 'a) Chu vi hình tam giác lớn hơn chu vi hình vuông.',
        isTrue: false,
        explanation:
          'Sai. Chu vi tam giác = 13/4 × 3 = 39/4 dm = 78/8 dm; chu vi hình vuông = 21/8 × 4 = 84/8 dm = 21/2 dm. Vì 78/8 < 84/8 nên chu vi hình tam giác bé hơn.',
      },
      {
        text: 'b) Chu vi hình vuông bằng 21/4 dm.',
        isTrue: false,
        explanation: 'Sai. Chu vi hình vuông = 21/8 × 4 = 84/8 = 21/2 dm.',
      },
      {
        text: 'c) Chu vi hình vuông lớn hơn chu vi hình tam giác là 3/4 dm.',
        isTrue: true,
        explanation: 'Đúng. Hiệu hai chu vi = 21/2 − 39/4 = 42/4 − 39/4 = 3/4 dm.',
      },
    ],
    hints: [
      'Chu vi hình tam giác đều = 13/4 × 3 = 39/4 dm.',
      'Chu vi hình vuông = 21/8 × 4 = 21/2 dm = 42/4 dm.',
      'So sánh 42/4 dm và 39/4 dm rồi tính hiệu: 42/4 − 39/4 = 3/4 dm.',
    ],
    rubricGuide: 'Áp dụng nhân phân số với số tự nhiên để tính và so sánh chu vi hai hình.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b63_02',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'van_dung',
    image: 'b63_t3_b3_hcn_abcd_bmnc.svg',
    imageCaption: 'Hình chữ nhật ABCD (4/3 m × 5/6 m) và hình vuông BMNC cạnh 5/6 m (Bài 63 · Tiết 3 · Bài 3)',
    prompt:
      'Bài 63 · Tiết 3 · Bài 3: Quan sát hình vẽ gồm hình chữ nhật ABCD có chiều dài 4/3 m, chiều rộng 5/6 m và hình vuông BMNC có cạnh 5/6 m.\na) Diện tích hình chữ nhật ABCD lớn hơn diện tích hình vuông BMNC bao nhiêu mét vuông?\nb) Chu vi hình chữ nhật ABCD lớn hơn chu vi hình vuông BMNC bao nhiêu mét?',
    criteria: [
      {
        label: 'Tính đúng diện tích ABCD = 10/9 m² (40/36) và diện tích BMNC = 25/36 m²',
        keywords: ['10/9', '40/36', '25/36'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng hiệu diện tích là 5/12 m² (15/36 m²)',
        keywords: ['5/12', '15/36'],
        minMatches: 1,
      },
      {
        label: 'Tính đúng chu vi ABCD = 13/3 m, chu vi BMNC = 10/3 m, hiệu chu vi là 1 m',
        keywords: ['13/3', '10/3', '1'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Diện tích hình chữ nhật ABCD là:\n4/3 × 5/6 = 20/18 = 10/9 (m²)\nDiện tích hình vuông BMNC là:\n5/6 × 5/6 = 25/36 (m²)\nDiện tích hình chữ nhật ABCD lớn hơn diện tích hình vuông BMNC là:\n10/9 − 25/36 = 40/36 − 25/36 = 15/36 = 5/12 (m²)\nb) Chu vi hình chữ nhật ABCD là:\n(4/3 + 5/6) × 2 = 13/6 × 2 = 13/3 (m)\nChu vi hình vuông BMNC là:\n5/6 × 4 = 20/6 = 10/3 (m)\nChu vi hình chữ nhật ABCD lớn hơn chu vi hình vuông BMNC là:\n13/3 − 10/3 = 3/3 = 1 (m)\nĐáp số: a) 5/12 m²; b) 1 m.',
    hints: [
      'Diện tích hình chữ nhật = dài × rộng = 4/3 × 5/6 = 10/9 m²; diện tích hình vuông = 5/6 × 5/6 = 25/36 m².',
      'Quy đồng 10/9 = 40/36 rồi trừ 25/36 được 15/36 = 5/12 m².',
      'Chu vi ABCD = (4/3 + 5/6) × 2 = 13/3 m; chu vi BMNC = 5/6 × 4 = 10/3 m → hiệu = 1 m.',
    ],
    rubricGuide: 'Kết hợp công thức chu vi, diện tích với phép nhân và trừ phân số.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b63_03',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'nang_cao',
    image: 'b63_t4_b4_hinh_chu_u.svg',
    imageCaption: 'Hình chữ U với kích thước các cạnh bằng phân số (Bài 63 · Tiết 4 · Bài 4)',
    prompt:
      'Bài 63 · Tiết 4 · Bài 4: Quan sát hình chữ U trong hình vẽ (chiều rộng đáy 2 m, chiều cao hai bên 5/6 m, độ rộng hai chân và phần khuyết ở giữa đều là 2/3 m, chiều sâu phần khuyết 2/3 m).\na) Tính chu vi của hình chữ U.\nb) Tính diện tích của hình chữ U.',
    criteria: [
      {
        label: 'Tính đúng chu vi hình chữ U là 7 m',
        keywords: ['7'],
      },
      {
        label: 'Tính đúng diện tích hình chữ nhật bao ngoài là 5/3 m² và phần khuyết là 4/9 m²',
        keywords: ['5/3', '4/9'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng diện tích hình chữ U là 11/9 m²',
        keywords: ['11/9'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Chu vi của hình chữ U bằng tổng độ dài 8 cạnh bao quanh:\n2 + 5/6 + 2/3 + 2/3 + 2/3 + 2/3 + 2/3 + 5/6\n= 2 + (5/6 + 5/6) + (2/3 × 5)\n= 2 + 5/3 + 10/3 = 2 + 15/3 = 2 + 5 = 7 (m)\nb) Diện tích hình chữ nhật lớn bao ngoài (dài 2 m, rộng 5/6 m) là:\n2 × 5/6 = 10/6 = 5/3 (m²)\nDiện tích phần khuyết hình vuông ở giữa (cạnh 2/3 m) là:\n2/3 × 2/3 = 4/9 (m²)\nDiện tích của hình chữ U là:\n5/3 − 4/9 = 15/9 − 4/9 = 11/9 (m²)\nĐáp số: a) 7 m; b) 11/9 m².',
    hints: [
      'Chu vi gồm 1 cạnh đáy 2 m, 2 cạnh bên 5/6 m và 5 đoạn ngắn mỗi đoạn 2/3 m.',
      'Diện tích hình chữ U = Diện tích hình chữ nhật lớn (2 m × 5/6 m) − Diện tích hình vuông khuyết (2/3 m × 2/3 m).',
      '5/3 − 4/9 = 15/9 − 4/9 = 11/9 (m²).',
    ],
    rubricGuide: 'Dùng phương pháp bù hình chữ nhật để tính diện tích hình phức tạp với số đo phân số.',
  }),

  // --- BÀI 64: PHÉP CHIA PHÂN SỐ ---
  vbtFill({
    id: 'toan_vbtnc2_b64_01',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    image: 'b64_t1_b2_chuoi_nhan_chia.svg',
    imageCaption: 'Chuỗi phép nhân, chia phân số theo chiều mũi tên (Bài 64 · Tiết 1 · Bài 2)',
    prompt:
      'Bài 64 · Tiết 1 · Bài 2: Tính lần lượt theo chiều mũi tên trong hình vẽ (viết kết quả dưới dạng phân số tối giản):',
    steps: [
      {
        label: 'Ô (1): 9/8 : 3/5 =',
        accepted: ['15/8'],
        display: '15/8',
      },
      {
        label: 'Ô (2): kết quả (1) × 5/4 =',
        accepted: ['75/32'],
        display: '75/32',
      },
      {
        label: 'Ô (3): kết quả (2) : 10/3 =',
        accepted: ['45/64'],
        display: '45/64',
      },
      {
        label: 'Ô (4): kết quả (3) × 4 =',
        accepted: ['45/16'],
        display: '45/16',
      },
    ],
    hints: [
      'Muốn chia phân số thứ nhất cho phân số thứ hai, ta lấy phân số thứ nhất nhân với phân số đảo ngược của phân số thứ hai.',
      '(1) 9/8 × 5/3 = 15/8; (2) 15/8 × 5/4 = 75/32.',
      '(3) 75/32 × 3/10 = 45/64; (4) 45/64 × 4 = 45/16.',
    ],
    rubricGuide: 'Thực hiện chính xác chuỗi nhân chia phân số và rút gọn ở từng bước.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b64_02',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    image: 'b64_t2_b1_o_chu_vinh_ha_long.svg',
    imageCaption: 'Ô chữ Di sản thiên nhiên thế giới ở Quảng Ninh gồm 10 chữ cái (Bài 64 · Tiết 2 · Bài 1)',
    prompt:
      'Bài 64 · Tiết 2 · Bài 1: Tính kết quả tối giản của từng phép chia phân số ứng với mỗi chữ cái rồi ghép vào ô chữ trên hình để tìm tên Di sản thiên nhiên thế giới nổi tiếng ở Quảng Ninh:\n- V: 3/4 : 1/2\n- I: 2/3 : 1/2\n- N: 5/8 : 1/2\n- H: 1/5 : 1/2\n- A: 7/12 : 1/2\n- L: 4/5 : 1/2\n- O: 9/8 : 1/2\n- G: 7/6 : 1/2\nTrình bày các phép tính và viết tên di sản tìm được.',
    placeholder:
      'Bài làm:\nV = ...\nI = ...\n...\nTên Di sản thiên nhiên thế giới là: ...',
    criteria: [
      {
        label: 'Tính đúng các thương phân số tối giản (3/2; 4/3; 5/4; 2/5; 7/6; 8/5; 9/4; 7/3)',
        keywords: ['3/2', '4/3', '5/4', '2/5', '7/6', '8/5', '9/4', '7/3'],
        minMatches: 5,
      },
      {
        label: 'Giải đúng ô chữ là VỊNH HẠ LONG',
        keywords: ['vịnh hạ long', 'vinh ha long'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài làm:\n- V = 3/4 : 1/2 = 3/4 × 2 = 6/4 = 3/2\n- I = 2/3 : 1/2 = 2/3 × 2 = 4/3\n- N = 5/8 : 1/2 = 5/8 × 2 = 10/8 = 5/4\n- H = 1/5 : 1/2 = 1/5 × 2 = 2/5\n- A = 7/12 : 1/2 = 7/12 × 2 = 14/12 = 7/6\n- L = 4/5 : 1/2 = 4/5 × 2 = 8/5\n- O = 9/8 : 1/2 = 9/8 × 2 = 18/8 = 9/4\n- G = 7/6 : 1/2 = 7/6 × 2 = 14/6 = 7/3\nGhép các chữ cái vào 10 ô trên hình (3/2; 4/3; 5/4; 2/5; 2/5; 7/6; 8/5; 9/4; 5/4; 7/3), ta được tên Di sản thiên nhiên thế giới ở Quảng Ninh là: VỊNH HẠ LONG.',
    hints: [
      'Chia cho 1/2 chính là nhân phân số đó với 2 rồi rút gọn tối giản.',
      '4 ô đầu: 3/2 (V), 4/3 (I), 5/4 (N), 2/5 (H) → VỊNH.',
      '6 ô tiếp theo: 2/5 (H), 7/6 (A), 8/5 (L), 9/4 (O), 5/4 (N), 7/3 (G) → HẠ LONG → VỊNH HẠ LONG.',
    ],
    rubricGuide: 'Luyện tập phép chia phân số kết hợp mở khóa ô chữ di sản Việt Nam.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b64_03',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    prompt:
      'Bài 64 · Tiết 2 · Bài 4: Một mảnh vườn hình chữ nhật có diện tích là 15/2 m² và chiều rộng là 5/2 m. Tính chiều dài và chu vi của mảnh vườn hình chữ nhật đó.',
    criteria: [
      {
        label: 'Tính đúng chiều dài mảnh vườn là 3 m (15/2 : 5/2 = 3)',
        keywords: ['3'],
      },
      {
        label: 'Tính đúng chu vi mảnh vườn là 11 m',
        keywords: ['11'],
      },
    ],
    modelAnswer:
      'Bài giải:\nChiều dài của mảnh vườn hình chữ nhật là:\n15/2 : 5/2 = 15/2 × 2/5 = 3 (m)\nChu vi của mảnh vườn hình chữ nhật là:\n(3 + 5/2) × 2 = 11/2 × 2 = 11 (m)\nĐáp số: Chiều dài: 3 m; Chu vi: 11 m.',
    hints: [
      'Chiều dài hình chữ nhật = Diện tích : Chiều rộng.',
      '15/2 : 5/2 = 15/2 × 2/5 = 3 (m).',
      'Chu vi = (3 + 5/2) × 2 = 11/2 × 2 = 11 (m).',
    ],
    rubricGuide: 'Vận dụng phép chia phân số tìm kích thước hình chữ nhật rồi tính chu vi.',
  }),

  // --- BÀI 65: TÌM PHÂN SỐ CỦA MỘT SỐ ---
  vbtMc({
    id: 'toan_vbtnc2_b65_01',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b65',
    difficulty: 'co_ban',
    image: 'b65_t2_b4_hcn_28m.svg',
    imageCaption: 'Mảnh đất hình chữ nhật dài 28 m, rộng bằng 5/7 chiều dài (Bài 65 · Tiết 2 · Bài 4)',
    prompt:
      'Bài 65 · Tiết 2 · Bài 4: Một mảnh đất hình chữ nhật có chiều dài 28 m, chiều rộng bằng 5/7 chiều dài. Chu vi của mảnh đất đó là:',
    options: ['A. 48 m', 'B. 88 m', 'C. 96 m', 'D. 560 m'],
    correct: 'c',
    explanation:
      'Chiều rộng mảnh đất là: 28 × 5/7 = 20 (m). Chu vi mảnh đất là: (28 + 20) × 2 = 96 (m).',
    hints: [
      'Tìm chiều rộng bằng cách tính 5/7 của 28 m: 28 × 5/7.',
      '28 : 7 × 5 = 4 × 5 = 20 (m).',
      'Chu vi hình chữ nhật = (28 + 20) × 2 = 96 (m).',
    ],
    rubricGuide: 'Vận dụng quy tắc tìm phân số của một số vào bài toán hình học.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b65_02',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b65',
    difficulty: 'van_dung',
    prompt:
      'Bài 65 · Tiết 2 · Bài 5: Một cửa hàng nhập về 120 kg cam. Ngày thứ nhất cửa hàng bán được 2/5 số cam đó. Ngày thứ hai cửa hàng bán được 3/4 số cam còn lại sau ngày thứ nhất. Hỏi sau hai ngày bán, cửa hàng còn lại bao nhiêu ki-lô-gam cam?',
    criteria: [
      {
        label: 'Tính đúng ngày thứ nhất bán 48 kg và còn lại 72 kg',
        keywords: ['48', '72'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng ngày thứ hai bán 54 kg',
        keywords: ['54'],
      },
      {
        label: 'Tính đúng số cam còn lại sau hai ngày là 18 kg',
        keywords: ['18'],
      },
    ],
    modelAnswer:
      'Bài giải:\nSố ki-lô-gam cam cửa hàng bán được trong ngày thứ nhất là:\n120 × 2/5 = 48 (kg)\nSố ki-lô-gam cam còn lại sau ngày thứ nhất là:\n120 − 48 = 72 (kg)\nSố ki-lô-gam cam cửa hàng bán được trong ngày thứ hai là:\n72 × 3/4 = 54 (kg)\nSau hai ngày bán, cửa hàng còn lại số ki-lô-gam cam là:\n72 − 54 = 18 (kg)\nĐáp số: 18 kg cam.',
    hints: [
      'Bước 1: Tìm 2/5 của 120 kg là 48 kg.',
      'Bước 2: Tìm số cam còn lại sau ngày thứ nhất: 120 − 48 = 72 kg.',
      'Bước 3: Tìm 3/4 của 72 kg là 54 kg, rồi lấy 72 − 54 = 18 kg.',
    ],
    rubricGuide: 'Phân biệt rõ "phân số của số ban đầu" và "phân số của số còn lại".',
  }),

  // --- BÀI 66: LUYỆN TẬP CHUNG (CHỦ ĐỀ 12) ---
  vbtEssay({
    id: 'toan_vbtnc2_b66_01',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'nang_cao',
    image: 'b66_t3_b4_hinh_vuong_1_4.svg',
    imageCaption: 'Hình vuông có diện tích 1/4 m² và hình vuông mới khi gấp đôi cạnh (Bài 66 · Tiết 3 · Bài 4)',
    prompt:
      'Bài 66 · Tiết 3 · Bài 4: Một hình vuông có diện tích là 1/4 m².\na) Tìm độ dài cạnh và chu vi của hình vuông đó.\nb) Nếu gấp độ dài cạnh của hình vuông đó lên 2 lần thì diện tích hình vuông mới là bao nhiêu mét vuông? Diện tích mới gấp mấy lần diện tích ban đầu?',
    criteria: [
      {
        label: 'Tìm đúng cạnh hình vuông là 1/2 m và chu vi là 2 m',
        keywords: ['1/2', '2'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng cạnh mới là 1 m, diện tích mới là 1 m² và gấp 4 lần',
        keywords: ['1', '4 lần'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Vì 1/2 × 1/2 = 1/4 nên độ dài cạnh của hình vuông ban đầu là 1/2 m.\nChu vi của hình vuông ban đầu là:\n1/2 × 4 = 2 (m)\nb) Khi gấp đôi độ dài cạnh, cạnh hình vuông mới là:\n1/2 × 2 = 1 (m)\nDiện tích của hình vuông mới là:\n1 × 1 = 1 (m²)\nDiện tích hình vuông mới gấp diện tích ban đầu số lần là:\n1 : 1/4 = 4 (lần)\nĐáp số: a) Cạnh: 1/2 m, Chu vi: 2 m; b) 1 m², gấp 4 lần.',
    hints: [
      'Tìm phân số nhân với chính nó bằng 1/4: đó là 1/2 (vì 1/2 × 1/2 = 1/4).',
      'Chu vi hình vuông cạnh 1/2 m là 1/2 × 4 = 2 m.',
      'Gấp đôi cạnh 1/2 m được 1 m → diện tích mới = 1 × 1 = 1 m², gấp 4 lần 1/4 m².',
    ],
    rubricGuide: 'Khám phá quy luật: khi cạnh hình vuông gấp đôi thì diện tích tăng gấp 4 lần.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b66_02',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'nang_cao',
    prompt:
      'Bài 66 · Tiết 2 · Bài 3: Tính giá trị của các biểu thức sau bằng cách thuận tiện nhất:\na) 5/7 × 3/8 + 5/7 × 5/8\nb) 4/9 × 11/5 − 4/9 × 6/5',
    placeholder: 'Bài làm:\na) ...\nb) ...',
    criteria: [
      {
        label: 'Áp dụng đúng tính chất phân phối ở câu a và tìm ra kết quả 5/7',
        keywords: ['3/8 + 5/8', '5/7'],
        minMatches: 2,
      },
      {
        label: 'Áp dụng đúng tính chất phân phối ở câu b và tìm ra kết quả 4/9',
        keywords: ['11/5', '6/5', '4/9'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài làm:\na) 5/7 × 3/8 + 5/7 × 5/8\n= 5/7 × (3/8 + 5/8)\n= 5/7 × 8/8\n= 5/7 × 1 = 5/7.\nb) 4/9 × 11/5 − 4/9 × 6/5\n= 4/9 × (11/5 − 6/5)\n= 4/9 × 5/5\n= 4/9 × 1 = 4/9.',
    hints: [
      'Đặt thừa số chung ra ngoài dấu ngoặc theo tính chất phân phối của phép nhân.',
      'Câu a đặt 5/7 ra ngoài: 3/8 + 5/8 = 1.',
      'Câu b đặt 4/9 ra ngoài: 11/5 − 6/5 = 5/5 = 1.',
    ],
    rubricGuide: 'Vận dụng tính chất phân phối của phép nhân phân số để tính nhanh.',
  }),
];
