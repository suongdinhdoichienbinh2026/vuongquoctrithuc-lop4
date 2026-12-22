import { Question } from '../../types/curriculum';
import { vbtEssay, vbtFill, vbtMatch, vbtMc, vbtTf } from './toanVbtNcTap2Helpers';

/**
 * Ngân hàng câu hỏi Toán 4 nâng cao — "Vở bài tập nâng cao Toán 4 – Tập Hai" (KNTT)
 * Phần 1: Chủ đề 8 — PHÉP NHÂN VÀ PHÉP CHIA (Bài 38 → Bài 48)
 */
export const TOAN_VBT_NC_TAP2_PART1_QUESTIONS: Question[] = [
  // =========================================================================
  // BÀI 38: NHÂN VỚI SỐ CÓ MỘT CHỮ SỐ
  // =========================================================================
  vbtMatch({
    id: 'toan_vbtnc2_b38_t1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi chú chim bồ câu (ghi phép tính) với hòm thư ghi kết quả đúng:',
    leftTitle: 'Phép tính',
    rightTitle: 'Kết quả',
    pairs: [
      ['20 805 × 6', '124 830'],
      ['37 008 × 5', '185 040'],
      ['41 427 × 3', '124 281'],
    ],
    hints: [
      'Đặt tính rồi tính từng phép nhân với số có một chữ số từ phải sang trái.',
      '20 805 × 6 = 124 830; 37 008 × 5 = 185 040.',
      '41 427 × 3 = 124 281.',
    ],
    rubricGuide: 'Nối đúng cả 3 cặp phép tính với kết quả đạt điểm tối đa.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b38_t1_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'van_dung',
    prompt:
      'Tính giá trị của các biểu thức sau:\na) 6 700 + 3 300 × 6\nb) 178 000 − 20 500 × 8 − 8\nc) 809 × 9 − 809\nd) 6 400 × 5 + 95',
    placeholder: 'Trình bày từng bước tính giá trị cho các biểu thức a, b, c, d...',
    criteria: [
      { label: 'a) 6 700 + 19 800 = 26 500', keywords: ['26 500', '26500'] },
      { label: 'b) 178 000 − 164 000 − 8 = 13 992', keywords: ['13 992', '13992'] },
      { label: 'c) 7 281 − 809 = 6 472', keywords: ['6 472', '6472'] },
      { label: 'd) 32 000 + 95 = 32 095', keywords: ['32 095', '32095'] },
    ],
    modelAnswer:
      'a) 6 700 + 3 300 × 6 = 6 700 + 19 800 = 26 500\nb) 178 000 − 20 500 × 8 − 8 = 178 000 − 164 000 − 8 = 14 000 − 8 = 13 992\nc) 809 × 9 − 809 = 7 281 − 809 = 6 472\nd) 6 400 × 5 + 95 = 32 000 + 95 = 32 095',
    hints: [
      'Thực hiện phép nhân trước, phép cộng và phép trừ sau.',
      'a) 3 300 × 6 = 19 800; b) 20 500 × 8 = 164 000.',
      'c) 809 × 9 − 809 = 809 × 8 = 6 472; d) 6 400 × 5 = 32 000.',
    ],
    rubricGuide: 'Mỗi biểu thức trình bày và tính đúng đạt 0,5 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b38_t1_b3',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'co_ban',
    prompt:
      'Một con cá voi xanh cân nặng gấp 3 lần một con cá nhà táng. Biết con cá nhà táng cân nặng 39 000 kg. Hỏi con cá voi xanh đó cân nặng bao nhiêu ki-lô-gam?',
    options: ['117 700 kg', '114 000 kg', '107 000 kg', '117 000 kg'],
    correct: 'd',
    explanation: 'Cân nặng con cá voi xanh là: 39 000 × 3 = 117 000 (kg).',
    hints: [
      'Gấp 3 lần nghĩa là nhân cân nặng con cá nhà táng với 3.',
      'Tính 39 000 × 3.',
      '39 × 3 = 117 nên 39 000 × 3 = 117 000 kg → Chọn D.',
    ],
    rubricGuide: 'Chọn đúng đáp án D đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b38_t1_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'van_dung',
    prompt:
      'Chú Hai mua 2 ổ cắm điện, mỗi ổ cắm có giá 37 500 đồng. Chú Hai đưa cho cô bán hàng 80 000 đồng. Hỏi cô bán hàng phải trả lại chú Hai bao nhiêu tiền?',
    criteria: [
      { label: 'Tính số tiền mua 2 ổ cắm: 37 500 × 2 = 75 000 (đồng)', keywords: ['75 000', '75000'], points: 1 },
      { label: 'Tính tiền trả lại: 80 000 − 75 000 = 5 000 (đồng)', keywords: ['5 000', '5000'], points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nSố tiền mua 2 ổ cắm điện là:\n37 500 × 2 = 75 000 (đồng)\nSố tiền cô bán hàng phải trả lại chú Hai là:\n80 000 − 75 000 = 5 000 (đồng)\nĐáp số: 5 000 đồng.',
    hints: [
      'Bước 1: Tìm tổng tiền mua 2 ổ cắm điện.',
      'Bước 2: Lấy 80 000 đồng trừ đi tổng tiền mua hàng.',
      '37 500 × 2 = 75 000; 80 000 − 75 000 = 5 000 (đồng).',
    ],
    rubricGuide: 'Mỗi bước giải đúng phép tính và đáp số đạt 1 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b38_t1_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'nang_cao',
    prompt:
      'Giá một hộp sữa tươi là 7 000 đồng, một hộp bánh là 23 000 đồng, một chai nước suối là 4 500 đồng.\nVới 100 000 đồng, em KHÔNG THỂ mua được nhóm hàng nào sau đây?',
    options: [
      '3 hộp sữa tươi, 3 hộp bánh và 2 chai nước suối',
      '5 hộp sữa tươi, 2 hộp bánh và 4 chai nước suối',
      '1 hộp sữa tươi, 4 hộp bánh và 1 chai nước suối',
      '2 hộp sữa tươi, 3 hộp bánh và 3 chai nước suối',
    ],
    correct: 'c',
    explanation:
      'A = 21 000 + 69 000 + 9 000 = 99 000đ; B = 35 000 + 46 000 + 18 000 = 99 000đ; C = 7 000 + 92 000 + 4 500 = 103 500đ > 100 000đ; D = 14 000 + 69 000 + 13 500 = 96 500đ.',
    hints: [
      'Tính tổng số tiền của từng phương án rồi so sánh với 100 000 đồng.',
      'Phương án C có 4 hộp bánh: 4 × 23 000 = 92 000 đồng.',
      '92 000 + 7 000 + 4 500 = 103 500 đồng > 100 000 đồng → Chọn C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt 1 điểm.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b38_t2_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'co_ban',
    prompt: 'Đặt tính rồi tính các phép nhân sau:',
    steps: [
      { label: '128 013 × 4 =', accepted: ['512052', '512 052'], display: '512 052' },
      { label: '225 120 × 3 =', accepted: ['675360', '675 360'], display: '675 360' },
      { label: '405 118 × 5 =', accepted: ['2025590', '2 025 590'], display: '2 025 590' },
    ],
    hints: [
      'Đặt tính theo cột dọc, nhân lần lượt từ hàng đơn vị sang trái và nhớ sang hàng kế tiếp.',
      '128 013 × 4 = 512 052; 225 120 × 3 = 675 360.',
      '405 118 × 5 = 2 025 590.',
    ],
    rubricGuide: 'Mỗi phép nhân đúng đạt 0,5 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b38_t2_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'van_dung',
    prompt:
      'Một cảng biển có 3 tàu chở hàng. Tàu A chở được 143 025 kg hàng hóa. Tàu B chở được gấp 2 lần tàu A, tàu C chở được gấp 3 lần tàu B. Hỏi tàu C chở được bao nhiêu ki-lô-gam hàng hóa?',
    criteria: [
      { label: 'Tính khối lượng tàu B chở: 143 025 × 2 = 286 050 (kg)', keywords: ['286 050', '286050'], points: 1 },
      { label: 'Tính khối lượng tàu C chở: 286 050 × 3 = 858 150 (kg)', keywords: ['858 150', '858150'], points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nSố ki-lô-gam hàng hóa tàu B chở được là:\n143 025 × 2 = 286 050 (kg)\nSố ki-lô-gam hàng hóa tàu C chở được là:\n286 050 × 3 = 858 150 (kg)\nĐáp số: 858 150 kg.',
    hints: [
      'Bước 1: Tìm khối lượng hàng tàu B chở bằng cách lấy tàu A nhân 2.',
      'Bước 2: Lấy kết quả tàu B nhân tiếp với 3 để tìm tàu C.',
      '143 025 × 2 = 286 050 (kg); 286 050 × 3 = 858 150 (kg).',
    ],
    rubricGuide: 'Trình bày đủ hai bước và đáp số đúng đạt 2 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b38_t2_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b38',
    difficulty: 'nang_cao',
    prompt:
      'Rô-bốt nghĩ ra một số có ba chữ số mà tổng các chữ số bằng 10. Khi nhân số đó với 9 thì được kết quả vẫn là số có ba chữ số. Tìm số mà Rô-bốt đã nghĩ và giải thích cách làm.',
    placeholder: 'Trình bày lập luận tìm số có ba chữ số đó...',
    criteria: [
      { label: 'Lập luận số cần tìm không vượt quá 111 (vì 112 × 9 = 1 008)', keywords: ['111', '112', '1 008', '1008'], points: 1 },
      { label: 'Tìm đúng số 109 (1 + 0 + 9 = 10 và 109 × 9 = 981)', keywords: ['109'], points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nVì khi nhân số có ba chữ số đó với 9 vẫn được số có ba chữ số (nhỏ hơn 1 000) nên số cần tìm nhỏ hơn hoặc bằng 111 (vì 112 × 9 = 1 008 có 4 chữ số).\nTrong các số có ba chữ số từ 100 đến 111, chỉ có số 109 có tổng các chữ số bằng 10 (1 + 0 + 9 = 10).\nThử lại: 109 × 9 = 981 (là số có ba chữ số, thỏa mãn).\nĐáp số: 109.',
    hints: [
      'Số có ba chữ số lớn nhất là 999. Thử 999 : 9 = 111.',
      'Vậy số Rô-bốt nghĩ phải nằm trong khoảng từ 100 đến 111.',
      'Trong các số từ 100 đến 111, chỉ có 109 có tổng chữ số bằng 10 (1 + 0 + 9 = 10).',
    ],
    rubricGuide: 'Nêu được giới hạn ≤ 111 (1đ) và tìm đúng số 109 (1đ).',
  }),

  // =========================================================================
  // BÀI 39: CHIA CHO SỐ CÓ MỘT CHỮ SỐ
  // =========================================================================
  vbtFill({
    id: 'toan_vbtnc2_b39_t1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'co_ban',
    prompt: 'Đặt tính rồi tính (nếu có dư, ghi theo mẫu: thương dư số dư):',
    steps: [
      { label: '275 450 : 3 =', accepted: ['91816 dư 2', '91 816 dư 2'], display: '91 816 dư 2' },
      { label: '356 212 : 4 =', accepted: ['89053', '89 053'], display: '89 053' },
      { label: '251 376 : 5 =', accepted: ['50275 dư 1', '50 275 dư 1'], display: '50 275 dư 1' },
    ],
    hints: [
      'Chia lần lượt từ trái sang phải; chú ý chữ số 0 ở thương khi lượt chia bé hơn số chia.',
      '275 450 : 3 = 91 816 dư 2; 356 212 : 4 = 89 053.',
      '251 376 : 5 = 50 275 dư 1.',
    ],
    rubricGuide: 'Mỗi phép chia đúng đạt 0,5 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b39_t1_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'van_dung',
    prompt:
      'Tính giá trị của các biểu thức sau:\na) 125 850 : 2 × 3\nb) 125 850 : (2 × 3)',
    placeholder: 'Trình bày từng bước tính cho câu a và câu b...',
    criteria: [
      { label: 'a) 62 925 × 3 = 188 775', keywords: ['188 775', '188775'], points: 1 },
      { label: 'b) 125 850 : 6 = 20 975', keywords: ['20 975', '20975'], points: 1 },
    ],
    modelAnswer:
      'a) 125 850 : 2 × 3 = 62 925 × 3 = 188 775\nb) 125 850 : (2 × 3) = 125 850 : 6 = 20 975',
    hints: [
      'Câu a chỉ có nhân và chia nên tính từ trái sang phải.',
      'Câu b có dấu ngoặc đơn nên tính trong ngoặc (2 × 3 = 6) trước.',
      'a) 188 775; b) 20 975.',
    ],
    rubricGuide: 'Mỗi câu trình bày đúng thứ tự và kết quả đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b39_t1_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'van_dung',
    prompt:
      'Trong hai năm 2022 và 2023, một nhà máy sản xuất được tất cả 167 200 tấn xi măng. Biết năm 2023 nhà máy sản xuất được nhiều hơn năm 2022 là 14 000 tấn. Hỏi mỗi năm nhà máy đó sản xuất được bao nhiêu tấn xi măng?',
    criteria: [
      { label: 'Tính sản lượng năm 2022: (167 200 − 14 000) : 2 = 76 600 (tấn)', keywords: ['76 600', '76600'], points: 1 },
      { label: 'Tính sản lượng năm 2023: 76 600 + 14 000 = 90 600 (tấn)', keywords: ['90 600', '90600'], points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nSố tấn xi măng nhà máy sản xuất được trong năm 2022 là:\n(167 200 − 14 000) : 2 = 76 600 (tấn)\nSố tấn xi măng nhà máy sản xuất được trong năm 2023 là:\n76 600 + 14 000 = 90 600 (tấn)\nĐáp số: Năm 2022: 76 600 tấn; Năm 2023: 90 600 tấn.',
    hints: [
      'Đây là bài toán tìm hai số khi biết tổng (167 200) và hiệu (14 000).',
      'Số bé = (Tổng − Hiệu) : 2 = (167 200 − 14 000) : 2 = 76 600.',
      'Số lớn = 76 600 + 14 000 = 90 600 (tấn).',
    ],
    rubricGuide: 'Tìm đúng sản lượng mỗi năm đạt 1 điểm.',
  }),
  vbtMatch({
    id: 'toan_vbtnc2_b39_t2_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi phép chia với số dư đúng của phép chia đó:',
    leftTitle: 'Phép chia',
    rightTitle: 'Số dư',
    pairs: [
      ['214 054 : 2', 'Dư 0 (chia hết)'],
      ['412 384 : 3', 'Dư 1'],
      ['267 154 : 4', 'Dư 2'],
    ],
    hints: [
      '214 054 là số chẵn nên chia hết cho 2 (dư 0).',
      '412 384 : 3 = 137 461 dư 1.',
      '267 154 : 4 = 66 788 dư 2.',
    ],
    rubricGuide: 'Nối đúng cả 3 cặp đạt điểm tối đa.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b39_t2_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'van_dung',
    prompt:
      'Một cửa hàng thể thao bán 8 quả bóng đá với giá đã giảm là 432 000 đồng. Biết mỗi quả bóng đã được giảm 6 000 đồng so với giá ban đầu. Hỏi giá ban đầu của mỗi quả bóng đá là bao nhiêu tiền?',
    criteria: [
      { label: 'Tính giá mỗi quả sau khi giảm: 432 000 : 8 = 54 000 (đồng)', keywords: ['54 000', '54000'], points: 1 },
      { label: 'Tính giá ban đầu mỗi quả: 54 000 + 6 000 = 60 000 (đồng)', keywords: ['60 000', '60000'], points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nGiá của mỗi quả bóng đá sau khi giảm là:\n432 000 : 8 = 54 000 (đồng)\nGiá ban đầu của mỗi quả bóng đá là:\n54 000 + 6 000 = 60 000 (đồng)\nĐáp số: 60 000 đồng.',
    hints: [
      'Bước 1: Tìm giá 1 quả bóng sau khi giảm bằng phép chia 432 000 : 8.',
      'Bước 2: Cộng thêm 6 000 đồng đã giảm để tìm giá ban đầu.',
      '54 000 + 6 000 = 60 000 (đồng).',
    ],
    rubricGuide: 'Đúng hai bước giải và đáp số đạt 2 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b39_t2_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b39',
    difficulty: 'nang_cao',
    prompt:
      'Hai ngọn núi lửa hình thành ở hai năm liên tiếp có tổng số tuổi là 300 501 tuổi. Tính số tuổi của mỗi ngọn núi lửa đó.',
    criteria: [
      { label: 'Xác định hiệu số tuổi hai ngọn núi là 1 tuổi', keywords: ['hiệu', '1'], points: 0.5 },
      { label: 'Tính đúng tuổi ngọn núi ít tuổi hơn: 150 250 tuổi', keywords: ['150 250', '150250'], points: 0.75 },
      { label: 'Tính đúng tuổi ngọn núi nhiều tuổi hơn: 150 251 tuổi', keywords: ['150 251', '150251'], points: 0.75 },
    ],
    modelAnswer:
      'Bài giải:\nVì hai ngọn núi lửa hình thành ở hai năm liên tiếp nên hiệu số tuổi của hai ngọn núi là 1 tuổi.\nSố tuổi của ngọn núi ít tuổi hơn là:\n(300 501 − 1) : 2 = 150 250 (tuổi)\nSố tuổi của ngọn núi nhiều tuổi hơn là:\n150 250 + 1 = 150 251 (tuổi)\nĐáp số: 150 250 tuổi và 150 251 tuổi.',
    hints: [
      'Hai năm liên tiếp thì tuổi của hai ngọn núi hơn kém nhau 1 tuổi.',
      'Áp dụng công thức Tổng − Hiệu với tổng = 300 501 và hiệu = 1.',
      'Tuổi hai ngọn núi là 150 250 tuổi và 150 251 tuổi.',
    ],
    rubricGuide: 'Nêu được hiệu là 1 (0,5đ) và tính đúng tuổi mỗi ngọn núi (1,5đ).',
  }),

  // =========================================================================
  // BÀI 40: TÍNH CHẤT GIAO HOÁN VÀ KẾT HỢP CỦA PHÉP NHÂN
  // =========================================================================
  vbtFill({
    id: 'toan_vbtnc2_b40_t1_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'co_ban',
    prompt: 'Áp dụng tính chất giao hoán của phép nhân, điền số thích hợp vào chỗ chấm:',
    steps: [
      { label: '7 × 12 405 = 12 405 × ...', accepted: ['7'], display: '7' },
      { label: '31 405 × 4 = 4 × ...', accepted: ['31405', '31 405'], display: '31 405' },
      { label: '247 × 9 = 9 × ...', accepted: ['247'], display: '247' },
      { label: '18 650 × 3 = ... × 18 650', accepted: ['3'], display: '3' },
    ],
    hints: [
      'Khi đổi chỗ các thừa số trong một tích thì tích không thay đổi: a × b = b × a.',
      'Quan sát hai vế và điền thừa số còn thiếu.',
      'Lần lượt là: 7; 31 405; 247; 3.',
    ],
    rubricGuide: 'Mỗi ô điền đúng đạt 0,5 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b40_t2_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt:
      'Một tòa nhà trường học có 7 tầng. Từ tầng 2 đến tầng 7 đều là các phòng học, mỗi tầng có 2 dãy phòng và mỗi dãy có 15 phòng học. Hỏi tòa nhà đó có tất cả bao nhiêu phòng học?',
    criteria: [
      { label: 'Tính số tầng có phòng học: 7 − 1 = 6 (tầng)', keywords: ['6'], points: 0.5 },
      { label: 'Tính tổng số phòng học: 6 × 2 × 15 = 180 (phòng học)', keywords: ['180'], points: 1.5 },
    ],
    modelAnswer:
      'Bài giải:\nSố tầng có phòng học (từ tầng 2 đến tầng 7) là:\n7 − 1 = 6 (tầng)\nMỗi tầng có số phòng học là:\n15 × 2 = 30 (phòng học)\nTòa nhà đó có tất cả số phòng học là:\n30 × 6 = 180 (phòng học)\nĐáp số: 180 phòng học.',
    hints: [
      'Chú ý: tầng 1 không phải phòng học, từ tầng 2 đến tầng 7 có 6 tầng.',
      'Mỗi tầng có 2 × 15 = 30 phòng học.',
      '6 tầng có: 30 × 6 = 180 phòng học.',
    ],
    rubricGuide: 'Tìm đúng 6 tầng (0,5đ) và tổng 180 phòng học (1,5đ).',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b40_t2_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt: 'Trong các biểu thức sau, biểu thức nào có giá trị BÉ NHẤT?',
    options: [
      '(10 − 2) × 3 × 4',
      '4 × 3 × 9',
      '5 × 5 × 4',
      '2 × 9 × 5',
    ],
    correct: 'd',
    explanation:
      'A = 8 × 3 × 4 = 96; B = 4 × 3 × 9 = 108; C = 5 × 5 × 4 = 100; D = 2 × 5 × 9 = 90. Giá trị bé nhất là 90 (D).',
    hints: [
      'Áp dụng tính chất kết hợp để nhẩm nhanh từng tích.',
      'A = 96; B = 108; C = 100.',
      'D = (2 × 5) × 9 = 90 là bé nhất → Chọn D.',
    ],
    rubricGuide: 'Chọn đúng đáp án D đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b40_t3_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b40',
    difficulty: 'van_dung',
    prompt:
      'Tính bằng cách thuận tiện nhất:\na) 9 × 2 × 5\nb) 4 × 7 × 5\nc) 25 × 8 × 4',
    placeholder: 'Nhóm các thừa số có tích tròn chục, tròn trăm rồi tính...',
    criteria: [
      { label: 'a) 9 × (2 × 5) = 9 × 10 = 90', keywords: ['90'], points: 0.6 },
      { label: 'b) (4 × 5) × 7 = 20 × 7 = 140', keywords: ['140'], points: 0.7 },
      { label: 'c) (25 × 4) × 8 = 100 × 8 = 800', keywords: ['800'], points: 0.7 },
    ],
    modelAnswer:
      'a) 9 × 2 × 5 = 9 × (2 × 5) = 9 × 10 = 90\nb) 4 × 7 × 5 = (4 × 5) × 7 = 20 × 7 = 140\nc) 25 × 8 × 4 = (25 × 4) × 8 = 100 × 8 = 800',
    hints: [
      'Gặp cặp số đẹp (2 × 5 = 10, 4 × 5 = 20, 25 × 4 = 100) hãy nhóm lại với nhau.',
      'a) 9 × 10 = 90; b) 20 × 7 = 140.',
      'c) 100 × 8 = 800.',
    ],
    rubricGuide: 'Mỗi ý nhóm thuận tiện và ra đúng kết quả đạt đủ điểm thành phần.',
  }),

  // =========================================================================
  // BÀI 41: NHÂN, CHIA VỚI 10, 100, 1 000,...
  // =========================================================================
  vbtFill({
    id: 'toan_vbtnc2_b41_t1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b41',
    difficulty: 'co_ban',
    prompt: 'Tính nhẩm nhanh các phép tính nhân, chia với 10, 100, 1 000:',
    steps: [
      { label: '62 × 10 =', accepted: ['620'], display: '620' },
      { label: '150 × 100 =', accepted: ['15000', '15 000'], display: '15 000' },
      { label: '1 250 × 1 000 =', accepted: ['1250000', '1 250 000'], display: '1 250 000' },
      { label: '410 : 10 =', accepted: ['41'], display: '41' },
      { label: '2 000 : 100 =', accepted: ['20'], display: '20' },
      { label: '851 000 : 1 000 =', accepted: ['851'], display: '851' },
    ],
    hints: [
      'Nhân với 10, 100, 1 000 thì viết thêm 1, 2, 3 chữ số 0 vào bên phải.',
      'Chia cho 10, 100, 1 000 thì bỏ bớt 1, 2, 3 chữ số 0 ở tận cùng bên phải.',
      'Kết quả lần lượt: 620; 15 000; 1 250 000; 41; 20; 851.',
    ],
    rubricGuide: 'Mỗi phép tính nhẩm đúng đạt 0,25 điểm.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b41_t2_b3',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b41',
    difficulty: 'co_ban',
    prompt: 'Viết số thích hợp vào chỗ chấm (đổi đơn vị đo khối lượng):',
    steps: [
      { label: '800 tấn = ... tạ', accepted: ['8000', '8 000'], display: '8 000' },
      { label: '23 tấn = ... kg', accepted: ['23000', '23 000'], display: '23 000' },
      { label: '3 200 kg = ... tạ', accepted: ['32'], display: '32' },
      { label: '15 800 kg = ... tạ', accepted: ['158'], display: '158' },
      { label: '60 tạ = ... yến', accepted: ['600'], display: '600' },
      { label: '50 000 kg = ... tấn', accepted: ['50'], display: '50' },
    ],
    hints: [
      '1 tấn = 10 tạ = 1 000 kg; 1 tạ = 10 yến = 100 kg.',
      'Đổi sang đơn vị bé hơn thì nhân với 10, 100, 1 000; đổi sang đơn vị lớn hơn thì chia.',
      'Kết quả: 8 000; 23 000; 32; 158; 600; 50.',
    ],
    rubricGuide: 'Mỗi câu đổi đơn vị đúng đạt 0,25 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b41_t2_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b41',
    difficulty: 'van_dung',
    prompt:
      'Mua 10 chiếc bánh mì hết 45 000 đồng, mua 10 chai nước suối hết 50 000 đồng. Hỏi mua 1 chiếc bánh mì và 1 chai nước suối hết bao nhiêu tiền?',
    options: ['9 000 đồng', '9 500 đồng', '10 500 đồng', '8 500 đồng'],
    correct: 'b',
    explanation: '1 bánh mì: 45 000 : 10 = 4 500đ; 1 chai nước: 50 000 : 10 = 5 000đ. Tổng: 4 500 + 5 000 = 9 500 đồng.',
    hints: [
      'Tìm giá 1 chiếc bánh mì và 1 chai nước bằng cách chia cho 10.',
      '4 500 + 5 000 = 9 500 đồng.',
      'Chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b41_t2_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b41',
    difficulty: 'van_dung',
    prompt:
      'Một đoàn tham quan bảo tàng gồm 10 người lớn và 16 trẻ em. Giá vé người lớn là 25 000 đồng một vé, giá vé trẻ em là 10 000 đồng một vé. Hỏi cả đoàn phải trả tất cả bao nhiêu tiền mua vé?',
    criteria: [
      { label: 'Tiền vé người lớn: 25 000 × 10 = 250 000 (đồng)', keywords: ['250 000', '250000'], points: 0.7 },
      { label: 'Tiền vé trẻ em: 10 000 × 16 = 160 000 (đồng)', keywords: ['160 000', '160000'], points: 0.7 },
      { label: 'Tổng số tiền vé: 250 000 + 160 000 = 410 000 (đồng)', keywords: ['410 000', '410000'], points: 0.6 },
    ],
    modelAnswer:
      'Bài giải:\nSố tiền mua vé cho 10 người lớn là:\n25 000 × 10 = 250 000 (đồng)\nSố tiền mua vé cho 16 trẻ em là:\n10 000 × 16 = 160 000 (đồng)\nTổng số tiền cả đoàn phải trả là:\n250 000 + 160 000 = 410 000 (đồng)\nĐáp số: 410 000 đồng.',
    hints: [
      'Tính riêng tiền vé 10 người lớn và tiền vé 16 trẻ em.',
      '25 000 × 10 = 250 000 đồng; 10 000 × 16 = 160 000 đồng.',
      'Cộng hai khoản lại được 410 000 đồng.',
    ],
    rubricGuide: 'Đúng đủ 3 bước và đáp số đạt 2 điểm.',
  }),

  // =========================================================================
  // BÀI 42: TÍNH CHẤT PHÂN PHỐI CỦA PHÉP NHÂN ĐỐI VỚI PHÉP CỘNG
  // =========================================================================
  vbtEssay({
    id: 'toan_vbtnc2_b42_t1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'co_ban',
    prompt:
      'Tính giá trị của mỗi biểu thức sau bằng 2 cách:\na) (12 + 8) × 10\nb) 100 × (24 + 16)',
    placeholder: 'Trình bày Cách 1 (tính trong ngoặc trước) và Cách 2 (áp dụng tính chất phân phối)...',
    criteria: [
      { label: 'a) Tính đúng bằng 200', keywords: ['200'], points: 1 },
      { label: 'b) Tính đúng bằng 4 000', keywords: ['4 000', '4000'], points: 1 },
    ],
    modelAnswer:
      'a) Cách 1: (12 + 8) × 10 = 20 × 10 = 200\nCách 2: (12 + 8) × 10 = 12 × 10 + 8 × 10 = 120 + 80 = 200\n\nb) Cách 1: 100 × (24 + 16) = 100 × 40 = 4 000\nCách 2: 100 × (24 + 16) = 100 × 24 + 100 × 16 = 2 400 + 1 600 = 4 000',
    hints: [
      'Cách 1: Tính tổng trong ngoặc trước rồi nhân.',
      'Cách 2: Nhân từng số hạng trong ngoặc với thừa số bên ngoài rồi cộng lại.',
      'Kết quả: a) 200; b) 4 000.',
    ],
    rubricGuide: 'Mỗi ý trình bày đủ 2 cách và ra đúng kết quả đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b42_t2_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'nang_cao',
    prompt:
      'Áp dụng tính chất phân phối của phép nhân đối với phép cộng để tính nhẩm nhanh (theo mẫu: 78 × 11 = 78 × (10 + 1) = 780 + 78 = 858):\na) 128 × 11\nb) 101 × 36\nc) 1 001 × 54',
    placeholder: 'Tách 11 = 10 + 1, 101 = 100 + 1, 1 001 = 1 000 + 1 rồi trình bày...',
    criteria: [
      { label: 'a) 128 × 11 = 1 408', keywords: ['1 408', '1408'], points: 0.6 },
      { label: 'b) 101 × 36 = 3 636', keywords: ['3 636', '3636'], points: 0.7 },
      { label: 'c) 1 001 × 54 = 54 054', keywords: ['54 054', '54054'], points: 0.7 },
    ],
    modelAnswer:
      'a) 128 × 11 = 128 × (10 + 1) = 1 280 + 128 = 1 408\nb) 101 × 36 = (100 + 1) × 36 = 3 600 + 36 = 3 636\nc) 1 001 × 54 = (1 000 + 1) × 54 = 54 000 + 54 = 54 054',
    hints: [
      'Tách 11 = 10 + 1; 101 = 100 + 1; 1 001 = 1 000 + 1.',
      'Nhân phân phối với số tròn chục, tròn trăm, tròn nghìn rồi cộng.',
      'Kết quả: a) 1 408; b) 3 636; c) 54 054.',
    ],
    rubricGuide: 'Mỗi câu tách đúng và tính đúng đạt điểm thành phần.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b42_t3_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'nang_cao',
    prompt:
      'Tính bằng cách thuận tiện (theo mẫu: 46 × 9 = 46 × (10 − 1) = 460 − 46 = 414):\na) 105 × 9\nb) 25 × 99\nc) 999 × 31',
    placeholder: 'Tách 9 = 10 − 1, 99 = 100 − 1, 999 = 1 000 − 1 rồi tính...',
    criteria: [
      { label: 'a) 105 × 9 = 945', keywords: ['945'], points: 0.6 },
      { label: 'b) 25 × 99 = 2 475', keywords: ['2 475', '2475'], points: 0.7 },
      { label: 'c) 999 × 31 = 30 969', keywords: ['30 969', '30969'], points: 0.7 },
    ],
    modelAnswer:
      'a) 105 × 9 = 105 × (10 − 1) = 1 050 − 105 = 945\nb) 25 × 99 = 25 × (100 − 1) = 2 500 − 25 = 2 475\nc) 999 × 31 = (1 000 − 1) × 31 = 31 000 − 31 = 30 969',
    hints: [
      'Đưa các số 9, 99, 999 về dạng hiệu với 10, 100, 1 000.',
      'a) 1 050 − 105 = 945; b) 2 500 − 25 = 2 475.',
      'c) 31 000 − 31 = 30 969.',
    ],
    rubricGuide: 'Trình bày đúng phương pháp phân phối phép trừ và đúng kết quả.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b42_t3_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b42',
    difficulty: 'van_dung',
    prompt:
      'Mỗi quyển vở có giá 8 000 đồng. Lan mua 6 quyển vở, Mai mua 4 quyển vở. Hỏi Lan phải trả nhiều hơn Mai bao nhiêu tiền? (Giải bằng cách thuận tiện)',
    criteria: [
      { label: 'Tìm số quyển vở Lan mua nhiều hơn Mai: 6 − 4 = 2 (quyển)', keywords: ['2'], points: 0.8 },
      { label: 'Tính số tiền chênh lệch: 8 000 × 2 = 16 000 (đồng)', keywords: ['16 000', '16000'], points: 1.2 },
    ],
    modelAnswer:
      'Bài giải:\nLan mua nhiều hơn Mai số quyển vở là:\n6 − 4 = 2 (quyển)\nLan phải trả nhiều hơn Mai số tiền là:\n8 000 × 2 = 16 000 (đồng)\nĐáp số: 16 000 đồng.',
    hints: [
      'Có thể tìm hiệu số quyển vở của hai bạn trước rồi nhân với giá 1 quyển.',
      '6 − 4 = 2 (quyển vở).',
      '8 000 × 2 = 16 000 (đồng).',
    ],
    rubricGuide: 'Giải đúng theo cách thuận tiện hoặc 2 bước đều đạt đủ 2 điểm.',
  }),

  // =========================================================================
  // BÀI 43: NHÂN VỚI SỐ CÓ HAI CHỮ SỐ
  // =========================================================================
  vbtMatch({
    id: 'toan_vbtnc2_b43_t1_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi phép nhân với kết quả đúng tương ứng:',
    pairs: [
      ['436 × 20', '8 720'],
      ['418 × 25', '10 450'],
      ['405 × 27', '10 935'],
    ],
    hints: [
      '436 × 20 = 436 × 2 × 10 = 8 720.',
      '418 × 25 = 10 450.',
      '405 × 27 = 10 935.',
    ],
    rubricGuide: 'Nối đúng cả 3 cặp đạt điểm tối đa.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b43_t2_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'co_ban',
    prompt: 'Đặt tính rồi tính các phép nhân với số có hai chữ số:',
    steps: [
      { label: '2 516 × 13 =', accepted: ['32708', '32 708'], display: '32 708' },
      { label: '3 128 × 32 =', accepted: ['100096', '100 096'], display: '100 096' },
      { label: '2 042 × 45 =', accepted: ['91890', '91 890'], display: '91 890' },
    ],
    hints: [
      'Nhớ viết tích riêng thứ hai lùi sang trái một cột so với tích riêng thứ nhất.',
      '2 516 × 13 = 32 708; 3 128 × 32 = 100 096.',
      '2 042 × 45 = 91 890.',
    ],
    rubricGuide: 'Mỗi phép nhân đúng đạt 0,5 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b43_t1_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt:
      'Một cửa hàng lương thực bán được 8 bao gạo tẻ (mỗi bao 20 kg) và 12 bao gạo nếp (mỗi bao 25 kg). Hỏi cửa hàng đã bán được tất cả bao nhiêu ki-lô-gam gạo?',
    options: ['440 kg', '460 kg', '480 kg', '500 kg'],
    correct: 'b',
    explanation: 'Gạo tẻ: 8 × 20 = 160 kg; Gạo nếp: 12 × 25 = 300 kg. Tổng: 160 + 300 = 460 kg.',
    hints: [
      'Tính khối lượng gạo tẻ và khối lượng gạo nếp rồi cộng lại.',
      '8 × 20 = 160 (kg); 12 × 25 = 300 (kg).',
      '160 + 300 = 460 (kg) → Chọn B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b43_t3_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'van_dung',
    prompt:
      'Một rạp chiếu phim có 4 hàng ghế VIP, mỗi hàng có 14 chiếc ghế và 20 hàng ghế thường, mỗi hàng có 18 chiếc ghế. Hỏi rạp chiếu phim đó có tất cả bao nhiêu chiếc ghế?',
    criteria: [
      { label: 'Số ghế VIP: 14 × 4 = 56 (chiếc ghế)', keywords: ['56'], points: 0.6 },
      { label: 'Số ghế thường: 18 × 20 = 360 (chiếc ghế)', keywords: ['360'], points: 0.7 },
      { label: 'Tổng số ghế: 56 + 360 = 416 (chiếc ghế)', keywords: ['416'], points: 0.7 },
    ],
    modelAnswer:
      'Bài giải:\nSố chiếc ghế ở 4 hàng ghế VIP là:\n14 × 4 = 56 (chiếc ghế)\nSố chiếc ghế ở 20 hàng ghế thường là:\n18 × 20 = 360 (chiếc ghế)\nRạp chiếu phim có tất cả số chiếc ghế là:\n56 + 360 = 416 (chiếc ghế)\nĐáp số: 416 chiếc ghế.',
    hints: [
      'Tính số ghế VIP (14 × 4) và số ghế thường (18 × 20).',
      '56 + 360 = 416.',
      'Đáp số: 416 chiếc ghế.',
    ],
    rubricGuide: 'Đúng đủ 3 bước và đáp số đạt 2 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b43_t3_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b43',
    difficulty: 'nang_cao',
    prompt:
      'Để xây một đập chắn nước, chú hải li cần thu thập 500 cành cây. Từ ngày 2 tháng 5 đến hết ngày 14 tháng 5, mỗi ngày chú thu thập được 34 cành cây. Hỏi ngày 15 tháng 5 chú hải li cần thu thập thêm bao nhiêu cành cây nữa để đủ số lượng cần thiết?',
    criteria: [
      { label: 'Tính số ngày từ 2/5 đến 14/5: 14 − 2 + 1 = 13 (ngày)', keywords: ['13'], points: 0.6 },
      { label: 'Tính số cành cây đã thu thập: 34 × 13 = 442 (cành cây)', keywords: ['442'], points: 0.7 },
      { label: 'Tính số cành cây cần thêm ngày 15/5: 500 − 442 = 58 (cành cây)', keywords: ['58'], points: 0.7 },
    ],
    modelAnswer:
      'Bài giải:\nSố ngày từ ngày 2 tháng 5 đến hết ngày 14 tháng 5 là:\n14 − 2 + 1 = 13 (ngày)\nSố cành cây chú hải li đã thu thập được trong 13 ngày là:\n34 × 13 = 442 (cành cây)\nNgày 15 tháng 5 chú hải li cần thu thập thêm số cành cây là:\n500 − 442 = 58 (cành cây)\nĐáp số: 58 cành cây.',
    hints: [
      'Cẩn thận đếm số ngày từ ngày 2 đến hết ngày 14: 14 − 2 + 1 = 13 ngày.',
      '13 ngày thu thập được: 34 × 13 = 442 cành cây.',
      'Còn thiếu: 500 − 442 = 58 cành cây.',
    ],
    rubricGuide: 'Tính đúng 13 ngày, 442 cành và đáp số 58 cành đạt 2 điểm.',
  }),

  // =========================================================================
  // BÀI 44: CHIA CHO SỐ CÓ HAI CHỮ SỐ
  // =========================================================================
  vbtFill({
    id: 'toan_vbtnc2_b44_t1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'co_ban',
    prompt: 'Đặt tính rồi tính các phép chia có dư sau (ghi theo mẫu: thương dư số dư):',
    steps: [
      { label: '3 718 : 12 =', accepted: ['309 dư 10', '309 du 10'], display: '309 dư 10' },
      { label: '56 042 : 28 =', accepted: ['2001 dư 14', '2 001 dư 14'], display: '2 001 dư 14' },
      { label: '40 216 : 15 =', accepted: ['2681 dư 1', '2 681 dư 1'], display: '2 681 dư 1' },
    ],
    hints: [
      'Thực hiện chia lần lượt từ trái sang phải; luôn kiểm tra số dư phải bé hơn số chia.',
      '3 718 : 12 = 309 dư 10; 56 042 : 28 = 2 001 dư 14.',
      '40 216 : 15 = 2 681 dư 1.',
    ],
    rubricGuide: 'Mỗi phép chia đúng thương và số dư đạt 0,5 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b44_t1_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt:
      'Người ta cần vận chuyển 3 650 tấn hàng bằng các toa tàu, mỗi toa chở được nhiều nhất 30 tấn hàng. Hỏi cần ít nhất bao nhiêu toa tàu để chở hết số hàng đó?',
    options: ['121 toa', '122 toa', '120 toa', '123 toa'],
    correct: 'b',
    explanation: 'Ta có 3 650 : 30 = 121 (dư 20 tấn). Còn thừa 20 tấn nên cần thêm 1 toa nữa: 121 + 1 = 122 toa.',
    hints: [
      'Thực hiện phép chia 3 650 : 30.',
      '3 650 : 30 = 121 dư 20.',
      'Còn dư 20 tấn hàng nên phải thêm 1 toa nữa → 122 toa (Chọn B).',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b44_t2_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'nang_cao',
    image: 'b44_t2_b5_dat_tinh_chia.svg',
    imageCaption: 'So sánh bài đặt tính chia 12 345 : 67 của Nam và Rô-bốt',
    prompt:
      'Quan sát bài đặt tính chia 12 345 : 67 của Nam và Rô-bốt ở hình trên.\nHãy cho biết bạn nào làm đúng, bạn nào làm sai và chỉ rõ chỗ sai của bạn đó.',
    placeholder: 'Nêu rõ ai làm đúng, ai làm sai và giải thích lỗi sai ở lượt chia nào...',
    criteria: [
      { label: 'Khẳng định Nam làm đúng (184 dư 17) và Rô-bốt làm sai', keywords: ['nam đúng', 'nam làm đúng', 'rô-bốt sai', 'ro-bot sai'], points: 1 },
      { label: 'Chỉ ra lỗi sai của Rô-bốt: lượt chia thứ hai 564 : 67 phải được 8 (không phải 7 vì dư 95 > 67)', keywords: ['95', '564', '8'], points: 1 },
    ],
    modelAnswer:
      'Bài làm:\n- Bạn Nam làm đúng (12 345 : 67 = 184 dư 17).\n- Bạn Rô-bốt làm sai ở lượt chia thứ hai: 564 chia 67 ước lượng thương là 7 nên số dư là 95 lớn hơn số chia 67. Đúng ra 564 : 67 được 8 (8 × 67 = 536; 564 − 536 = 28).',
    hints: [
      'Kiểm tra quy tắc quan trọng của phép chia: số dư ở mỗi lượt chia luôn phải bé hơn số chia.',
      'Ở bài làm của Rô-bốt, lượt chia 564 : 67 được 7 dư 95 > 67 là sai.',
      'Nam làm đúng (thương 184, dư 17).',
    ],
    rubricGuide: 'Nêu đúng ai đúng/sai (1đ) và chỉ rõ lỗi số dư 95 > 67 (1đ).',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b44_t3_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'van_dung',
    prompt:
      'Một mảnh vườn hình chữ nhật có diện tích 770 m² và chiều dài 55 m. Người ta làm hàng rào xung quanh mảnh vườn, chừa lại một lối ra vào rộng 3 m. Tính độ dài hàng rào cần làm.',
    criteria: [
      { label: 'Chiều rộng mảnh vườn: 770 : 55 = 14 (m)', keywords: ['14'], points: 0.7 },
      { label: 'Chu vi mảnh vườn: (55 + 14) × 2 = 138 (m)', keywords: ['138'], points: 0.7 },
      { label: 'Độ dài hàng rào: 138 − 3 = 135 (m)', keywords: ['135'], points: 0.6 },
    ],
    modelAnswer:
      'Bài giải:\nChiều rộng mảnh vườn hình chữ nhật là:\n770 : 55 = 14 (m)\nChu vi mảnh vườn hình chữ nhật là:\n(55 + 14) × 2 = 138 (m)\nĐộ dài hàng rào cần làm là:\n138 − 3 = 135 (m)\nĐáp số: 135 m.',
    hints: [
      'Bước 1: Chiều rộng = Diện tích : Chiều dài = 770 : 55.',
      'Bước 2: Tính chu vi mảnh vườn = (dài + rộng) × 2.',
      'Bước 3: Trừ đi 3 m lối ra vào → 138 − 3 = 135 (m).',
    ],
    rubricGuide: 'Đúng 3 bước giải và đáp số đạt 2 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b44_t3_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b44',
    difficulty: 'nang_cao',
    prompt:
      'Dọc theo một bên đoạn đường dài 12 765 m, người ta trồng 16 cột đèn chiếu sáng cách đều nhau, biết hai đầu đoạn đường đều có cột đèn. Hỏi hai cột đèn liên tiếp cách nhau bao nhiêu mét?',
    criteria: [
      { label: 'Số khoảng cách giữa 16 cột đèn là: 16 − 1 = 15 (khoảng)', keywords: ['15'], points: 0.8 },
      { label: 'Khoảng cách giữa hai cột đèn liên tiếp: 12 765 : 15 = 851 (m)', keywords: ['851'], points: 1.2 },
    ],
    modelAnswer:
      'Bài giải:\nVì hai đầu đoạn đường đều có cột đèn nên số khoảng cách giữa 16 cột đèn là:\n16 − 1 = 15 (khoảng)\nKhoảng cách giữa hai cột đèn liên tiếp là:\n12 765 : 15 = 851 (m)\nĐáp số: 851 m.',
    hints: [
      'Trồng cây/cột đèn cả hai đầu đường: số khoảng = số cột − 1.',
      '16 cột đèn tạo thành 15 khoảng bằng nhau.',
      '12 765 : 15 = 851 (m).',
    ],
    rubricGuide: 'Xác định đúng 15 khoảng (0,8đ) và tính đúng 851 m (1,2đ).',
  }),

  // =========================================================================
  // BÀI 45: THỰC HÀNH VÀ TRẢI NGHIỆM ƯỚC LƯỢNG TRONG TÍNH TOÁN
  // =========================================================================
  vbtTf({
    id: 'toan_vbtnc2_b45_b3',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'van_dung',
    prompt: 'Ước lượng kết quả phép tính rồi chọn Đ (Đúng) hoặc S (Sai) cho mỗi nhận định sau:',
    items: [
      {
        text: 'Tổng 28 720 + 32 450 bé hơn 60 000.',
        isTrue: false,
        explanation: 'Sai. Làm tròn hàng nghìn: 29 000 + 32 000 = 61 000 > 60 000 (chính xác là 61 170).',
      },
      {
        text: 'Tích 912 × 31 lớn hơn 25 000.',
        isTrue: true,
        explanation: 'Đúng. 900 × 30 = 27 000 > 25 000 nên 912 × 31 > 27 000 > 25 000.',
      },
      {
        text: 'Tích 49 × 45 bé hơn 2 500.',
        isTrue: true,
        explanation: 'Đúng. Cả hai thừa số đều bé hơn 50 nên tích bé hơn 50 × 50 = 2 500.',
      },
      {
        text: 'Thương 2 100 : 21 lớn hơn 100.',
        isTrue: false,
        explanation: 'Sai. 2 100 : 21 = 100 (bằng 100, không lớn hơn 100).',
      },
    ],
    hints: [
      'Làm tròn các số đến hàng chục, hàng trăm hoặc hàng nghìn để ước lượng nhanh.',
      'a) 28 720 + 32 450 > 28 000 + 32 000 = 60 000 → S; b) 912 × 31 > 900 × 30 = 27 000 → Đ.',
      'c) 49 × 45 < 50 × 50 = 2 500 → Đ; d) 2 100 : 21 = 100 → S.',
    ],
    rubricGuide: 'Mỗi ý chọn đúng Đ/S đạt 0,5 điểm.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b45_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b45',
    difficulty: 'co_ban',
    prompt:
      'Ba con vật có cân nặng lần lượt là: voi 4 120 kg, hà mã 1 890 kg, tê giác 1 150 kg.\nLàm tròn cân nặng mỗi con vật đến hàng nghìn (tức đến đơn vị tấn) rồi ước lượng:',
    steps: [
      { label: 'Tổng cân nặng voi và hà mã khoảng (... tấn)', accepted: ['6', '6 tấn'], display: '6 tấn' },
      { label: 'Voi nặng hơn tê giác khoảng (... tấn)', accepted: ['3', '3 tấn'], display: '3 tấn' },
      { label: 'Tổng cân nặng cả ba con vật khoảng (... tấn)', accepted: ['7', '7 tấn'], display: '7 tấn' },
    ],
    hints: [
      'Làm tròn: voi 4 120 kg ≈ 4 tấn; hà mã 1 890 kg ≈ 2 tấn; tê giác 1 150 kg ≈ 1 tấn.',
      'Voi + hà mã ≈ 4 + 2 = 6 tấn; Voi − tê giác ≈ 4 − 1 = 3 tấn.',
      'Tổng cả ba con ≈ 4 + 2 + 1 = 7 tấn.',
    ],
    rubricGuide: 'Mỗi ý ước lượng đúng đạt 0,5 điểm.',
  }),

  // =========================================================================
  // BÀI 46: TÌM SỐ TRUNG BÌNH CỘNG
  // =========================================================================
  vbtMc({
    id: 'toan_vbtnc2_b46_t1_b3',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt:
      'Trong một tuần, từ thứ Hai đến thứ Sáu mỗi ngày cô Hà làm việc 8 giờ; thứ Bảy và Chủ nhật mỗi ngày cô làm việc 1 giờ. Trung bình mỗi ngày trong tuần cô Hà làm việc bao nhiêu giờ?',
    options: ['5 giờ', '6 giờ', '7 giờ', '4 giờ'],
    correct: 'b',
    explanation: 'Tổng số giờ làm việc trong 7 ngày là: 8 × 5 + 1 × 2 = 42 (giờ). Trung bình mỗi ngày: 42 : 7 = 6 (giờ).',
    hints: [
      'Một tuần có 7 ngày gồm 5 ngày làm 8 giờ và 2 ngày làm 1 giờ.',
      'Tổng số giờ: 5 × 8 + 2 × 1 = 42 giờ.',
      '42 : 7 = 6 giờ → Chọn B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b46_t1_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'nang_cao',
    prompt:
      'Tìm ba số chẵn liên tiếp biết tổng của ba số đó bằng 258.',
    criteria: [
      { label: 'Tìm số ở giữa (trung bình cộng): 258 : 3 = 86', keywords: ['86'], points: 1 },
      { label: 'Tìm đủ ba số chẵn liên tiếp: 84, 86, 88', keywords: ['84', '88'], minMatches: 2, points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nTrung bình cộng của ba số chẵn liên tiếp chính là số ở giữa:\n258 : 3 = 86\nSố chẵn liền trước 86 là: 86 − 2 = 84\nSố chẵn liền sau 86 là: 86 + 2 = 88\nĐáp số: 84; 86; 88.',
    hints: [
      'Với ba số chẵn liên tiếp, số đứng giữa chính là trung bình cộng của cả ba số.',
      'Số ở giữa là 258 : 3 = 86.',
      'Hai số chẵn kề bên là 86 − 2 = 84 và 86 + 2 = 88.',
    ],
    rubricGuide: 'Tìm đúng số giữa 86 (1đ) và kết luận đủ 84, 86, 88 (1đ).',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b46_t2_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'van_dung',
    prompt:
      'Mai tham gia 5 vòng thi giải đố. Trung bình cộng số điểm của Mai sau 4 vòng thi đầu là 5 điểm. Sau cả 5 vòng thi, trung bình cộng số điểm của Mai tăng lên thành 6 điểm. Hỏi ở vòng thi thứ năm Mai đạt được bao nhiêu điểm?',
    criteria: [
      { label: 'Tổng điểm 4 vòng đầu: 5 × 4 = 20 (điểm)', keywords: ['20'], points: 0.7 },
      { label: 'Tổng điểm 5 vòng: 6 × 5 = 30 (điểm)', keywords: ['30'], points: 0.7 },
      { label: 'Điểm vòng thứ năm: 30 − 20 = 10 (điểm)', keywords: ['10'], points: 0.6 },
    ],
    modelAnswer:
      'Bài giải:\nTổng số điểm của Mai sau 4 vòng thi đầu là:\n5 × 4 = 20 (điểm)\nTổng số điểm của Mai sau cả 5 vòng thi là:\n6 × 5 = 30 (điểm)\nSố điểm Mai đạt được ở vòng thi thứ năm là:\n30 − 20 = 10 (điểm)\nĐáp số: 10 điểm.',
    hints: [
      'Tính tổng điểm của 4 vòng đầu và tổng điểm của cả 5 vòng.',
      'Tổng 4 vòng = 5 × 4 = 20; Tổng 5 vòng = 6 × 5 = 30.',
      'Vòng thứ năm = 30 − 20 = 10 điểm.',
    ],
    rubricGuide: 'Đúng đủ 3 bước và đáp số đạt 2 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b46_t2_b5',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b46',
    difficulty: 'nang_cao',
    prompt:
      'Trong trò chơi ném bóng vào rổ, Rô-bốt ghi được 8 điểm, Việt ghi được 14 điểm, còn Nam ghi được số điểm nhiều hơn mức trung bình cộng của cả ba bạn là 2 điểm. Hỏi Nam ghi được bao nhiêu điểm?',
    options: ['12 điểm', '14 điểm', '13 điểm', '15 điểm'],
    correct: 'b',
    explanation:
      'Trung bình cộng của 3 bạn là (8 + 14 + 2) : 2 = 12 (điểm). Vậy Nam ghi được: 12 + 2 = 14 (điểm). Thử lại: (8 + 14 + 14) : 3 = 12.',
    hints: [
      'Nam bù phần thừa 2 điểm cho hai bạn Rô-bốt và Việt thì tổng của Rô-bốt, Việt và 2 điểm bù chính bằng 2 lần trung bình cộng.',
      'Trung bình cộng = (8 + 14 + 2) : 2 = 12 (điểm).',
      'Điểm của Nam = 12 + 2 = 14 điểm → Chọn B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt 1 điểm.',
  }),

  // =========================================================================
  // BÀI 47: BÀI TOÁN LIÊN QUAN ĐẾN RÚT VỀ ĐƠN VỊ
  // =========================================================================
  vbtEssay({
    id: 'toan_vbtnc2_b47_t1_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'co_ban',
    prompt:
      'Người ta đóng đều 120 kg gạo vào 12 bao. Hỏi 5 bao gạo như thế cân nặng bao nhiêu ki-lô-gam?',
    criteria: [
      { label: 'Khối lượng 1 bao gạo: 120 : 12 = 10 (kg)', keywords: ['10'], points: 1 },
      { label: 'Khối lượng 5 bao gạo: 10 × 5 = 50 (kg)', keywords: ['50'], points: 1 },
    ],
    modelAnswer:
      'Bài giải:\nMỗi bao gạo cân nặng số ki-lô-gam là:\n120 : 12 = 10 (kg)\n5 bao gạo như thế cân nặng số ki-lô-gam là:\n10 × 5 = 50 (kg)\nĐáp số: 50 kg.',
    hints: [
      'Bước rút về đơn vị: tính cân nặng của 1 bao gạo (120 : 12).',
      'Lấy cân nặng 1 bao nhân với 5.',
      '10 × 5 = 50 kg.',
    ],
    rubricGuide: 'Đúng hai bước giải và đáp số đạt 2 điểm.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b47_t2_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'co_ban',
    prompt:
      'Mua 10 quyển vở hết 150 000 đồng. Hỏi với 120 000 đồng thì mua được bao nhiêu quyển vở loại đó?',
    options: ['6 quyển', '7 quyển', '8 quyển', '9 quyển'],
    correct: 'c',
    explanation: 'Giá 1 quyển vở là: 150 000 : 10 = 15 000 (đồng). Số quyển vở mua được: 120 000 : 15 000 = 8 (quyển).',
    hints: [
      'Bước 1: Tính giá tiền 1 quyển vở (150 000 : 10 = 15 000 đồng).',
      'Bước 2: Lấy 120 000 : 15 000.',
      '120 000 : 15 000 = 8 quyển → Chọn C.',
    ],
    rubricGuide: 'Chọn đúng đáp án C đạt 1 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b47_t2_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b47',
    difficulty: 'van_dung',
    prompt:
      'Một căn phòng hình chữ nhật có chiều dài 7 m, chiều rộng 5 m. Người ta dùng các viên đá hoa hình vuông giống nhau để lát kín nền căn phòng đó. Biết để lát kín 12 m² nền nhà cần 48 viên đá hoa. Hỏi để lát kín nền căn phòng đó cần bao nhiêu viên đá hoa?',
    criteria: [
      { label: 'Diện tích nền căn phòng: 7 × 5 = 35 (m²)', keywords: ['35'], points: 0.6 },
      { label: 'Số viên đá hoa lát 1 m²: 48 : 12 = 4 (viên)', keywords: ['4'], points: 0.7 },
      { label: 'Tổng số viên đá hoa cần dùng: 35 × 4 = 140 (viên)', keywords: ['140'], points: 0.7 },
    ],
    modelAnswer:
      'Bài giải:\nDiện tích nền căn phòng hình chữ nhật là:\n7 × 5 = 35 (m²)\nSố viên đá hoa dùng để lát 1 m² nền nhà là:\n48 : 12 = 4 (viên)\nSố viên đá hoa cần để lát kín nền căn phòng là:\n35 × 4 = 140 (viên)\nĐáp số: 140 viên đá hoa.',
    hints: [
      'Tính diện tích căn phòng: 7 × 5 = 35 m².',
      'Rút về đơn vị: 1 m² cần 48 : 12 = 4 viên đá hoa.',
      '35 m² cần: 35 × 4 = 140 viên.',
    ],
    rubricGuide: 'Đúng đủ 3 bước và đáp số đạt 2 điểm.',
  }),

  // =========================================================================
  // BÀI 48: LUYỆN TẬP CHUNG (CHỦ ĐỀ 8)
  // =========================================================================
  vbtTf({
    id: 'toan_vbtnc2_b48_t1_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    image: 'b48_t1_b2_dat_tinh_ds.svg',
    imageCaption: 'Kiểm tra ba phép đặt tính nhân a, b, c (Đúng hay Sai?)',
    prompt: 'Quan sát 3 phép đặt tính nhân ở hình trên rồi chọn Đ (Đúng) hoặc S (Sai):',
    items: [
      {
        text: 'a) 8 151 × 13 = 105 973',
        isTrue: false,
        explanation: 'Sai. Tích riêng thứ hai viết nhầm thành 8 152 (đúng là 8 151); kết quả đúng là 105 963.',
      },
      {
        text: 'b) 1 623 × 24 = 71 412',
        isTrue: false,
        explanation: 'Sai. Tích riêng thứ hai phải là 1 623 × 2 = 3 246 (không phải 6 492); kết quả đúng là 38 952.',
      },
      {
        text: 'c) 5 009 × 51 = 255 459',
        isTrue: true,
        explanation: 'Đúng. 5 009 × 1 = 5 009; 5 009 × 50 = 250 450; cộng lại bằng 255 459.',
      },
    ],
    hints: [
      'Kiểm tra từng tích riêng và vị trí đặt cột của tích riêng thứ hai.',
      'a) 8 151 × 1 = 8 151 (hình ghi 8 152 → S); b) 1 623 × 2 = 3 246 (hình ghi 6 492 → S).',
      'c) 5 009 × 51 = 255 459 → Đ.',
    ],
    rubricGuide: 'Mỗi phép tính xác định đúng Đ/S đạt 0,5 điểm.',
  }),
  vbtTf({
    id: 'toan_vbtnc2_b48_t3_b1',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    image: 'b48_t3_b1_dat_tinh_ds.svg',
    imageCaption: 'Kiểm tra ba phép đặt tính nhân và chia a, b, c',
    prompt: 'Quan sát 3 phép đặt tính ở hình trên rồi chọn Đ (Đúng) hoặc S (Sai):',
    items: [
      {
        text: 'a) 200 131 × 35 = 1 601 048',
        isTrue: false,
        explanation: 'Sai. Tích riêng thứ hai (600 393) chưa lùi sang trái một cột so với tích riêng thứ nhất. Đúng là 7 004 585.',
      },
      {
        text: 'b) 120 507 × 3 = 361 521',
        isTrue: true,
        explanation: 'Đúng. 120 507 × 3 = 361 521.',
      },
      {
        text: 'c) 7 865 : 25 = 314 (dư 15)',
        isTrue: true,
        explanation: 'Đúng. 314 × 25 + 15 = 7 850 + 15 = 7 865.',
      },
    ],
    hints: [
      'Câu a xem kỹ hai tích riêng có thẳng cột với nhau không.',
      'Câu b kiểm tra nhân 120 507 × 3; Câu c thử lại 314 × 25 + 15.',
      'Đáp án: a) S; b) Đ; c) Đ.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b48_t2_b2',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'van_dung',
    prompt:
      'Tính bằng cách thuận tiện:\na) 50 × 75 × 20\nb) 125 × 76 × 8\nc) 85 × 64 + 85 × 36',
    placeholder: 'Nhóm các số tròn trăm, tròn nghìn rồi tính...',
    criteria: [
      { label: 'a) (50 × 20) × 75 = 1 000 × 75 = 75 000', keywords: ['75 000', '75000'], points: 0.6 },
      { label: 'b) (125 × 8) × 76 = 1 000 × 76 = 76 000', keywords: ['76 000', '76000'], points: 0.7 },
      { label: 'c) 85 × (64 + 36) = 85 × 100 = 8 500', keywords: ['8 500', '8500'], points: 0.7 },
    ],
    modelAnswer:
      'a) 50 × 75 × 20 = (50 × 20) × 75 = 1 000 × 75 = 75 000\nb) 125 × 76 × 8 = (125 × 8) × 76 = 1 000 × 76 = 76 000\nc) 85 × 64 + 85 × 36 = 85 × (64 + 36) = 85 × 100 = 8 500',
    hints: [
      'Nhớ các cặp tích bằng 1 000: 50 × 20 = 1 000 và 125 × 8 = 1 000.',
      'Câu c đặt thừa số chung 85 ra ngoài: 85 × (64 + 36).',
      'Kết quả: a) 75 000; b) 76 000; c) 8 500.',
    ],
    rubricGuide: 'Mỗi câu nhóm thuận tiện và ra đúng kết quả đạt điểm thành phần.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b48_t3_b4',
    topicId: 'toan_hk2_cd8',
    lessonId: 'toan_hk2_b48',
    difficulty: 'nang_cao',
    prompt:
      'Người ta xếp đều 240 cái bánh vào 16 túi. Hỏi nếu có 545 cái bánh cùng loại thì xếp được nhiều nhất bao nhiêu túi như thế và còn thừa mấy cái bánh?',
    criteria: [
      { label: 'Số cái bánh trong 1 túi: 240 : 16 = 15 (cái bánh)', keywords: ['15'], points: 0.8 },
      { label: 'Chia 545 : 15 = 36 (dư 5) → nhiều nhất 36 túi, thừa 5 cái bánh', keywords: ['36', '5'], minMatches: 2, points: 1.2 },
    ],
    modelAnswer:
      'Bài giải:\nSố cái bánh xếp trong mỗi túi là:\n240 : 16 = 15 (cái bánh)\nTa có: 545 : 15 = 36 (dư 5)\nVậy 545 cái bánh xếp được nhiều nhất 36 túi và còn thừa 5 cái bánh.\nĐáp số: 36 túi, thừa 5 cái bánh.',
    hints: [
      'Bước 1 (rút về đơn vị): tìm số bánh trong 1 túi = 240 : 16.',
      'Bước 2: lấy 545 chia cho số bánh của 1 túi.',
      '545 : 15 = 36 (dư 5) → 36 túi và thừa 5 cái bánh.',
    ],
    rubricGuide: 'Tìm đúng 15 cái/túi (0,8đ) và kết luận 36 túi dư 5 (1,2đ).',
  }),
];
