import { Question } from '../../types/curriculum';
import { vbtEssay, vbtFill, vbtMc, vbtTf } from './toanVbtNcTap2Helpers';

/**
 * Vở bài tập nâng cao Toán 4 – Tập Hai (KNTT)
 * Phần 4: Chủ đề 13 – Ôn tập cuối năm (Bài 67–73)
 */
export const TOAN_VBT_NC_TAP2_PART4_QUESTIONS: Question[] = [
  // =========================================================================
  // CHỦ ĐỀ 13: ÔN TẬP CUỐI NĂM (Bài 67 – 73)
  // =========================================================================

  // --- BÀI 67: ÔN TẬP SỐ TỰ NHIÊN ---
  vbtEssay({
    id: 'toan_vbtnc2_b67_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'nang_cao',
    image: 'b67_t1_b5_que_tinh_64589.svg',
    imageCaption: 'Số 64 589 được xếp từ các que tính (Bài 67 · Tiết 1 · Bài 5)',
    prompt:
      'Bài 67 · Tiết 1 · Bài 5 (Thử thách que tính): Trên hình vẽ là số 64 589 được xếp bằng các que tính. Hãy di chuyển ĐÚNG 2 que tính (không thêm, không bớt que tính và vẫn giữ 5 chữ số) để tạo thành:\na) Số tự nhiên lớn nhất có thể.\nb) Số tự nhiên bé nhất có thể.\nNêu rõ cách di chuyển que tính và viết hai số tìm được.',
    placeholder:
      'Bài làm:\na) Số lớn nhất: ... (cách di chuyển 2 que tính: ...)\nb) Số bé nhất: ... (cách di chuyển 2 que tính: ...)',
    criteria: [
      {
        label: 'Tìm đúng số lớn nhất là 94 999',
        keywords: ['94 999', '94999'],
        minMatches: 1,
      },
      {
        label: 'Tìm đúng số bé nhất là 24 588',
        keywords: ['24 588', '24588'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài làm:\na) Tạo số lớn nhất có 5 chữ số:\n- Di chuyển 1 que ở góc dưới bên trái của chữ số 6 lên góc trên bên phải để biến chữ số 6 thành chữ số 9.\n- Di chuyển 1 que ở góc dưới bên trái của chữ số 8 sang góc trên bên phải của chữ số 5 để biến 5 thành 9 và 8 thành 9.\nTa được số lớn nhất là: 94 999.\nb) Tạo số bé nhất có 5 chữ số:\n- Từ chữ số 6 ở hàng chục nghìn, lấy 1 que góc trên bên trái đặt sang góc trên bên phải, đồng thời lấy 1 que góc dưới bên phải đặt sang góc dưới bên trái của chữ số 9 cuối cùng (biến chữ số 6 thành chữ số 2 và biến chữ số 9 thành chữ số 8).\nTa được số bé nhất là: 24 588.\nĐáp số: a) 94 999; b) 24 588.',
    hints: [
      'Để số lớn nhất, ưu tiên làm chữ số hàng cao nhất (chữ số 6) thành 9 bằng 1 lần di chuyển que.',
      'Lượt di chuyển thứ 2 lấy 1 que từ số 8 (còn 9) ghép vào số 5 (thành 9) → 94 999.',
      'Để số bé nhất, ưu tiên giảm chữ số hàng chục nghìn từ 6 xuống 2 (dùng 2 lượt chuyển que, 1 que dư ghép vào số 9 thành số 8) → 24 588.',
    ],
    rubricGuide: 'Bài toán tư duy logic số học đặc sắc của VBT nâng cao Toán 4.',
  }),
  vbtFill({
    id: 'toan_vbtnc2_b67_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'co_ban',
    prompt:
      'Bài 67 · Tiết 2 · Bài 2: Cho số 408 572 910. Điền đáp án đúng vào chỗ chấm:',
    steps: [
      {
        label: 'a) Chữ số 8 thuộc hàng nào?',
        accepted: ['hàng triệu', 'triệu'],
        display: 'hàng triệu',
      },
      {
        label: 'b) Giá trị của chữ số 5 trong số trên là:',
        accepted: ['500 000', '500000'],
        display: '500 000',
      },
      {
        label: 'c) Làm tròn số trên đến hàng trăm nghìn ta được:',
        accepted: ['408 600 000', '408600000'],
        display: '408 600 000',
      },
    ],
    hints: [
      'Tách lớp từ phải sang trái: lớp đơn vị (910), lớp nghìn (572), lớp triệu (408).',
      'Chữ số 8 đứng ở hàng triệu; chữ số 5 đứng ở hàng trăm nghìn nên có giá trị 500 000.',
      'Chữ số hàng chục nghìn là 7 ≥ 5 nên khi làm tròn đến hàng trăm nghìn ta làm tròn lên: 408 600 000.',
    ],
    rubricGuide: 'Củng cố cấu tạo số có nhiều chữ số, giá trị theo vị trí và quy tắc làm tròn số.',
  }),

  // --- BÀI 68: ÔN TẬP PHÉP TÍNH VỚI SỐ TỰ NHIÊN ---
  vbtEssay({
    id: 'toan_vbtnc2_b68_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'nang_cao',
    image: 'b68_t2_b5_o_trong_chia.svg',
    imageCaption: 'Xếp 5 thẻ chữ số 1, 2, 5, 6, 7 vào phép chia có thương tự nhiên bé nhất (Bài 68 · Tiết 2 · Bài 5)',
    prompt:
      'Bài 68 · Tiết 2 · Bài 5: Chọn đủ 5 thẻ chữ số 1, 2, 5, 6, 7 đặt vào các ô trống của phép chia [ ][ ][ ] : [ ][ ] (số có ba chữ số chia cho số có hai chữ số, chia hết) sao cho được thương là số tự nhiên BÉ NHẤT có thể. Hãy trình bày cách tìm và viết phép chia đó.',
    placeholder:
      'Bài giải:\nPhân tích số bị chia nhỏ nhất, số chia lớn nhất và thử tìm phép chia hết có thương bé nhất...',
    criteria: [
      {
        label: 'Nhận xét đúng thương không thể bằng 1 nên thử từ thương bằng 2',
        keywords: ['thương', '2'],
        minMatches: 2,
      },
      {
        label: 'Tìm đúng duy nhất phép chia 152 : 76 = 2',
        keywords: ['152', '76', '2'],
        minMatches: 3,
      },
    ],
    modelAnswer:
      'Bài giải:\nVì số bị chia có 3 chữ số lớn hơn số chia có 2 chữ số nên thương của phép chia hết phải lớn hơn hoặc bằng 2.\nXét thương bằng 2:\nĐể số bị chia bé nhất và số chia lớn nhất, số bị chia phải bắt đầu bằng chữ số 1 (từ 125 đến 176), suy ra số chia nằm trong khoảng từ 62 đến 88.\nThử các số chia lớn lập từ các chữ số còn lại {2, 5, 6, 7}:\n- Với số chia 76: 76 × 2 = 152 (dùng đủ 5 chữ số 1, 5, 2, 7, 6 — thỏa mãn!).\nVậy phép chia cần tìm là: 152 : 76 = 2 (thương bé nhất là 2).\nĐáp số: 152 : 76 = 2.',
    hints: [
      'Số có 3 chữ số chia hết cho số có 2 chữ số thì thương bé nhất có thể là 2.',
      'Thử chọn số chia lớn nhất có thể từ các thẻ {1, 2, 5, 6, 7}: số 76.',
      'Kiểm tra: 76 × 2 = 152, vừa khớp các thẻ còn lại {1, 2, 5}! Vậy 152 : 76 = 2.',
    ],
    rubricGuide: 'Suy luận chặt chẽ tìm phép chia hết đạt thương cực tiểu.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b68_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'van_dung',
    prompt:
      'Bài 68 · Tiết 1 · Bài 3: Tính bằng cách thuận tiện nhất:\na) 25 × 137 × 4\nb) 428 × 63 + 428 × 37\nc) 36 000 : 25 : 4',
    placeholder: 'Bài làm:\na) ...\nb) ...\nc) ...',
    criteria: [
      {
        label: 'Tính đúng câu a = 13 700',
        keywords: ['100', '13 700', '13700'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng câu b = 42 800',
        keywords: ['100', '42 800', '42800'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng câu c = 360',
        keywords: ['360'],
      },
    ],
    modelAnswer:
      'Bài làm:\na) 25 × 137 × 4 = (25 × 4) × 137 = 100 × 137 = 13 700.\nb) 428 × 63 + 428 × 37 = 428 × (63 + 37) = 428 × 100 = 42 800.\nc) 36 000 : 25 : 4 = 36 000 : (25 × 4) = 36 000 : 100 = 360.',
    hints: [
      'a) Nhóm 25 × 4 = 100 trước rồi nhân với 137.',
      'b) Đặt 428 làm thừa số chung: 63 + 37 = 100.',
      'c) Chia liên tiếp cho 25 và 4 chính là chia cho tích (25 × 4) = 100.',
    ],
    rubricGuide: 'Ôn tập tổng hợp ba quy tắc tính thuận tiện với số tự nhiên.',
  }),

  // --- BÀI 69: ÔN TẬP PHÂN SỐ ---
  vbtMc({
    id: 'toan_vbtnc2_b69_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b69',
    difficulty: 'co_ban',
    image: 'b69_t1_b2_hinh_ghep_phan_so.svg',
    imageCaption: 'Hình vuông lớn ghép từ 16 ô vuông nhỏ bằng nhau (Bài 69 · Tiết 1 · Bài 2)',
    prompt:
      'Bài 69 · Tiết 1 · Bài 2: Quan sát hình vuông lớn được chia thành 16 ô vuông nhỏ bằng nhau. Phân số chỉ phần đã tô màu là:',
    options: ['A. 7/16', 'B. 9/16', 'C. 9/7', 'D. 3/4'],
    correct: 'b',
    explanation:
      'Hình vuông lớn gồm 4 × 4 = 16 ô vuông bằng nhau. Số ô đã tô màu là 3 + 3 + 2 + 1 = 9 ô. Vậy phân số chỉ phần đã tô màu là 9/16.',
    hints: [
      'Đếm tổng số ô vuông nhỏ trong lưới 4 × 4: có 16 ô.',
      'Đếm số ô được tô màu xanh theo từng hàng: 3 + 3 + 2 + 1 = 9 ô.',
      'Phân số chỉ phần đã tô màu là 9/16.',
    ],
    rubricGuide: 'Đọc đúng phân số từ hình ghép lưới ô vuông.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b69_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b69',
    difficulty: 'van_dung',
    image: 'b69_t2_b1_bon_loai_qua.svg',
    imageCaption: 'Cân nặng bốn loại quả: Dưa hấu, Quả mít, Sầu riêng, Bí ngô (Bài 69 · Tiết 2 · Bài 1)',
    prompt:
      'Bài 69 · Tiết 2 · Bài 1: Quan sát cân nặng của bốn loại quả trong hình vẽ: Dưa hấu 13/2 kg; Quả mít 23/3 kg; Sầu riêng 37/12 kg; Bí ngô 25/6 kg.\na) Quy đồng mẫu số các phân số chỉ cân nặng về mẫu số chung là 12.\nb) Sắp xếp tên bốn loại quả theo thứ tự cân nặng từ nặng nhất đến nhẹ nhất.',
    placeholder:
      'Bài giải:\na) Quy đồng về mẫu số chung 12: ...\nb) Sắp xếp từ nặng nhất đến nhẹ nhất: ...',
    criteria: [
      {
        label: 'Quy đồng đúng: Dưa hấu 78/12; Quả mít 92/12; Sầu riêng 37/12; Bí ngô 50/12',
        keywords: ['78/12', '92/12', '37/12', '50/12'],
        minMatches: 3,
      },
      {
        label: 'Sắp xếp đúng từ nặng đến nhẹ: Quả mít, Dưa hấu, Bí ngô, Sầu riêng',
        keywords: ['mít', 'dưa hấu', 'bí ngô', 'sầu riêng'],
        minMatches: 4,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Chọn mẫu số chung là 12, ta quy đồng cân nặng bốn loại quả:\n- Dưa hấu: 13/2 = 78/12 (kg)\n- Quả mít: 23/3 = 92/12 (kg)\n- Sầu riêng: giữ nguyên 37/12 (kg)\n- Bí ngô: 25/6 = 50/12 (kg)\nb) Vì 92/12 > 78/12 > 50/12 > 37/12 nên thứ tự các loại quả từ nặng nhất đến nhẹ nhất là:\nQuả mít, Dưa hấu, Bí ngô, Sầu riêng.\nĐáp số: Quả mít; Dưa hấu; Bí ngô; Sầu riêng.',
    hints: [
      'Quy đồng về MSC = 12: 13/2 = 78/12; 23/3 = 92/12; 37/12 giữ nguyên; 25/6 = 50/12.',
      'So sánh tử số: 92 > 78 > 50 > 37.',
      'Sắp xếp tên quả tương ứng từ nặng nhất đến nhẹ nhất: Quả mít, Dưa hấu, Bí ngô, Sầu riêng.',
    ],
    rubricGuide: 'Ôn tập quy đồng và so sánh phân số qua tình huống thực tế.',
  }),

  // --- BÀI 70: ÔN TẬP PHÉP TÍNH VỚI PHÂN SỐ ---
  vbtEssay({
    id: 'toan_vbtnc2_b70_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b70',
    difficulty: 'van_dung',
    prompt:
      'Bài 70 · Tiết 1 · Bài 2: Tính giá trị của các biểu thức sau (rút gọn kết quả về phân số tối giản):\na) 3/4 + 5/6 × 3/10\nb) (7/8 − 1/4) : 5/4',
    placeholder: 'Bài làm:\na) ...\nb) ...',
    criteria: [
      {
        label: 'Tính đúng câu a: 5/6 × 3/10 = 1/4 rồi 3/4 + 1/4 = 1',
        keywords: ['1/4', '1'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng câu b: 7/8 − 1/4 = 5/8 rồi 5/8 : 5/4 = 1/2',
        keywords: ['5/8', '1/2'],
        minMatches: 2,
      },
    ],
    modelAnswer:
      'Bài làm:\na) 3/4 + 5/6 × 3/10\n= 3/4 + 15/60\n= 3/4 + 1/4 = 4/4 = 1.\nb) (7/8 − 1/4) : 5/4\n= (7/8 − 2/8) : 5/4\n= 5/8 : 5/4\n= 5/8 × 4/5 = 4/8 = 1/2.',
    hints: [
      'Câu a: Thực hiện phép nhân trước, cộng sau: 5/6 × 3/10 = 15/60 = 1/4; sau đó 3/4 + 1/4 = 1.',
      'Câu b: Tính trong ngoặc trước: 7/8 − 1/4 = 7/8 − 2/8 = 5/8.',
      'Lấy 5/8 : 5/4 = 5/8 × 4/5 = 1/2.',
    ],
    rubricGuide: 'Thực hiện đúng thứ tự phép tính trong biểu thức chứa phân số.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b70_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b70',
    difficulty: 'nang_cao',
    prompt:
      'Bài 70 · Tiết 2 · Bài 4: Một bể nước đang chứa đầy nước. Lần thứ nhất người ta lấy ra 1/3 lượng nước trong bể, lần thứ hai lấy ra 2/5 lượng nước trong bể. Hỏi trong bể còn lại bao nhiêu phần lượng nước? Biết lượng nước còn lại đó là 160 lít, hỏi lúc đầu bể chứa bao nhiêu lít nước?',
    criteria: [
      {
        label: 'Tính đúng hai lần lấy ra 11/15 lượng nước và còn lại 4/15 lượng nước',
        keywords: ['11/15', '4/15'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng lúc đầu bể chứa 600 lít nước',
        keywords: ['600'],
      },
    ],
    modelAnswer:
      'Bài giải:\nHai lần người ta đã lấy ra số phần lượng nước trong bể là:\n1/3 + 2/5 = 5/15 + 6/15 = 11/15 (lượng nước)\nTrong bể còn lại số phần lượng nước là:\n1 − 11/15 = 4/15 (lượng nước)\nVì 4/15 lượng nước của bể ứng với 160 lít nên 1/15 lượng nước của bể là:\n160 : 4 = 40 (lít)\nLúc đầu bể chứa số lít nước là:\n40 × 15 = 600 (lít)\nĐáp số: Còn lại 4/15 lượng nước; lúc đầu bể chứa 600 lít nước.',
    hints: [
      'Cộng hai phần đã lấy: 1/3 + 2/5 = 11/15 lượng nước.',
      'Phần nước còn lại = 1 − 11/15 = 4/15 lượng nước.',
      '4 phần bằng 160 lít → 1 phần = 160 : 4 = 40 lít → 15 phần = 40 × 15 = 600 lít.',
    ],
    rubricGuide: 'Giải bài toán phân số tổng hợp tìm phần còn lại và tìm giá trị ban đầu.',
  }),

  // --- BÀI 71: ÔN TẬP HÌNH HỌC VÀ ĐO LƯỜNG ---
  vbtTf({
    id: 'toan_vbtnc2_b71_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    image: 'b71_t1_b1_tam_giac_abc.svg',
    imageCaption: 'Hình tam giác ABC có góc vuông tại A và đường thẳng MN vuông góc AC tại N (Bài 71 · Tiết 1 · Bài 1)',
    prompt:
      'Bài 71 · Tiết 1 · Bài 1: Quan sát hình tam giác ABC có góc vuông tại A, đoạn thẳng MN vuông góc với AC tại N và đoạn thẳng AM. Chọn Đ (đúng) hoặc S (sai) cho mỗi nhận định sau:',
    items: [
      {
        text: 'a) Cạnh AB song song với đoạn thẳng MN.',
        isTrue: true,
        explanation: 'Đúng vì AB và MN cùng vuông góc với cạnh AC nên AB song song với MN.',
      },
      {
        text: 'b) Cạnh AB vuông góc với cạnh AC.',
        isTrue: true,
        explanation: 'Đúng vì trên hình đã kí hiệu góc vuông tại đỉnh A.',
      },
      {
        text: 'c) Góc đỉnh M cạnh MA, MC là góc nhọn.',
        isTrue: false,
        explanation: 'Sai. Góc đỉnh M cạnh MA, MC lớn hơn góc vuông (là góc tù).',
      },
      {
        text: 'd) Hình tứ giác ABMN có đúng 2 góc vuông (tại đỉnh A và đỉnh N).',
        isTrue: true,
        explanation: 'Đúng. Góc tại A và góc tại N là hai góc vuông của hình tứ giác ABMN.',
      },
    ],
    hints: [
      'Hai đường thẳng cùng vuông góc với đường thẳng thứ ba (AC) thì song song với nhau.',
      'Quan sát kí hiệu góc vuông tại A và tại N.',
      'So sánh góc đỉnh M cạnh MA, MC với góc vuông ê-ke: đó là góc tù.',
    ],
    rubricGuide: 'Nhận biết hai đường thẳng vuông góc, song song và phân loại góc vuông, nhọn, tù.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b71_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    image: 'b71_t1_b3_hinh_thoi_abkcd.svg',
    imageCaption: 'Hình ghép từ ba hình tam giác đều bằng nhau (Bài 71 · Tiết 1 · Bài 3)',
    prompt:
      'Bài 71 · Tiết 1 · Bài 3: Hình vẽ bên được ghép từ ba hình tam giác đều bằng nhau (ABD, ABK, BCK) có các đỉnh A, B, C, K, D.\na) Kể tên tất cả các hình thoi có trong hình vẽ.\nb) Biết độ dài mỗi cạnh tam giác đều là 5 cm, tính chu vi hình tứ giác ABCD.',
    placeholder:
      'Bài giải:\na) Các hình thoi trong hình là: ...\nb) Chu vi hình tứ giác ABCD: ...',
    criteria: [
      {
        label: 'Kể đúng 2 hình thoi là ABKD và ABCK',
        keywords: ['abkd', 'abck', '2 hình thoi'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng chu vi hình tứ giác ABCD là 25 cm (5 cạnh × 5 cm)',
        keywords: ['25'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Hình vẽ có 2 hình thoi là: hình thoi ABKD (ghép từ tam giác ABD và tam giác ABK) và hình thoi ABCK (ghép từ tam giác ABK và tam giác BCK).\nb) Hình tứ giác ABCD có các cạnh: AB = 5 cm, BC = 5 cm, CK = 5 cm, KD = 5 cm (nên CD = 10 cm), DA = 5 cm.\nChu vi hình tứ giác ABCD là:\n5 + 5 + 10 + 5 = 25 (cm)\nĐáp số: a) 2 hình thoi (ABKD, ABCK); b) 25 cm.',
    hints: [
      'Hai hình tam giác đều bằng nhau ghép chung một cạnh tạo thành 1 hình thoi có 4 cạnh bằng nhau.',
      'Có 2 cặp tam giác ghép kề nhau: (ABD + ABK) tạo thành hình thoi ABKD và (ABK + BCK) tạo thành hình thoi ABCK.',
      'Đường bao quanh tứ giác ABCD gồm 5 đoạn cạnh tam giác đều (AB, BC, CK, KD, DA) → 5 × 5 = 25 cm.',
    ],
    rubricGuide: 'Nhận biết hình thoi ghép từ tam giác đều và tính đúng chu vi hình bao ngoài.',
  }),
  vbtMc({
    id: 'toan_vbtnc2_b71_03',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    image: 'b71_t1_b5_khoi_lap_phuong.svg',
    imageCaption: 'Khối hộp chữ nhật ghép từ các hình lập phương nhỏ (Bài 71 · Tiết 1 · Bài 5)',
    prompt:
      'Bài 71 · Tiết 1 · Bài 5: Quan sát khối hộp chữ nhật được ghép kín bởi các khối lập phương nhỏ giống nhau (chiều dài 5 khối, chiều rộng 4 khối, chiều cao 2 lớp). Khối hộp đó được ghép từ tất cả bao nhiêu khối lập phương nhỏ?',
    options: ['A. 20 khối', 'B. 32 khối', 'C. 40 khối', 'D. 48 khối'],
    correct: 'c',
    explanation:
      'Mỗi lớp có số khối lập phương nhỏ là: 5 × 4 = 20 (khối). Có 2 lớp như thế nên tổng số khối là: 20 × 2 = 40 (khối).',
    hints: [
      'Tính số khối lập phương nhỏ ở một lớp: dài × rộng = 5 × 4 = 20 khối.',
      'Khối hộp gồm 2 lớp xếp chồng lên nhau.',
      'Tổng số khối = 20 × 2 = 40 khối.',
    ],
    rubricGuide: 'Đếm số khối lập phương trong hình hộp chữ nhật theo lớp.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b71_04',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    image: 'b71_t2_b1_hinh_binh_hanh.svg',
    imageCaption: 'Hình bình hành ABCD chia bởi hai đoạn thẳng MN, PQ song song với AD và BC (Bài 71 · Tiết 2 · Bài 1)',
    prompt:
      'Bài 71 · Tiết 2 · Bài 1: Quan sát hình bình hành ABCD có các đoạn thẳng MN và PQ song song với AD và BC. Hãy đếm và kể tên TẤT CẢ các hình bình hành có trong hình vẽ.',
    placeholder:
      'Bài làm:\n- Hình bình hành đơn: ...\n- Hình bình hành ghép đôi: ...\n- Hình bình hành lớn: ...\nTổng cộng có ... hình bình hành.',
    criteria: [
      {
        label: 'Đếm đúng tổng cộng 6 hình bình hành',
        keywords: ['6'],
      },
      {
        label: 'Kể tên đúng các hình bình hành: AMND, MPQN, PBCQ, APQD, MBCN, ABCD',
        keywords: ['amnd', 'mpqn', 'pbcq', 'apqd', 'mbcn', 'abcd'],
        minMatches: 4,
      },
    ],
    modelAnswer:
      'Bài làm:\nTa đếm các hình bình hành theo kích thước:\n- 3 hình bình hành đơn: AMND, MPQN, PBCQ.\n- 2 hình bình hành ghép từ 2 hình đơn: APQD, MBCN.\n- 1 hình bình hành lớn ghép từ 3 hình đơn: ABCD.\nVậy trong hình vẽ có tất cả: 3 + 2 + 1 = 6 hình bình hành.\nĐáp số: 6 hình bình hành.',
    hints: [
      'Đếm theo thứ tự: hình đơn (1 phần) → hình ghép 2 phần → hình lớn nhất (3 phần).',
      'Có 3 hình đơn: AMND, MPQN, PBCQ.',
      'Có 2 hình ghép đôi: APQD, MBCN và 1 hình lớn: ABCD → tổng 6 hình bình hành.',
    ],
    rubricGuide: 'Đếm hình hệ thống theo từng cấp (đơn, ghép đôi, ghép ba) để không bỏ sót.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b71_05',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    image: 'b71_t2_b5_tam_go_hcn.svg',
    imageCaption: 'Sàn nhà hình chữ nhật 48 dm × 30 dm lát bằng các tấm gỗ 12 dm × 2 dm (Bài 71 · Tiết 2 · Bài 5)',
    prompt:
      'Bài 71 · Tiết 2 · Bài 5: Người ta lát một sàn nhà hình chữ nhật có chiều dài 48 dm, chiều rộng 30 dm bằng các tấm gỗ hình chữ nhật dài 12 dm, rộng 2 dm (coi phần mạch ghép không đáng kể). Hỏi cần tất cả bao nhiêu tấm gỗ để lát kín sàn nhà đó?',
    criteria: [
      {
        label: 'Tính đúng diện tích sàn nhà là 1 440 dm²',
        keywords: ['1440', '1 440'],
        minMatches: 1,
      },
      {
        label: 'Tính đúng diện tích một tấm gỗ là 24 dm²',
        keywords: ['24'],
      },
      {
        label: 'Tính đúng số tấm gỗ cần dùng là 60 tấm',
        keywords: ['60'],
      },
    ],
    modelAnswer:
      'Bài giải:\nDiện tích của sàn nhà hình chữ nhật là:\n48 × 30 = 1 440 (dm²)\nDiện tích của một tấm gỗ hình chữ nhật là:\n12 × 2 = 24 (dm²)\nSố tấm gỗ cần để lát kín sàn nhà đó là:\n1 440 : 24 = 60 (tấm gỗ)\nĐáp số: 60 tấm gỗ.',
    hints: [
      'Tính diện tích sàn nhà hình chữ nhật: 48 × 30 = 1 440 (dm²).',
      'Tính diện tích một tấm gỗ: 12 × 2 = 24 (dm²).',
      'Lấy diện tích sàn nhà chia cho diện tích một tấm gỗ: 1 440 : 24 = 60 (tấm).',
    ],
    rubricGuide: 'Giải bài toán thực tế về diện tích lát sàn nhà (cùng đơn vị dm).',
  }),

  // --- BÀI 72: ÔN TẬP MỘT SỐ YẾU TỐ THỐNG KÊ VÀ XÁC SUẤT ---
  vbtTf({
    id: 'toan_vbtnc2_b72_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b72',
    difficulty: 'van_dung',
    prompt:
      'Bài 72 · Bài 2: Trong một chiếc hộp có 2 quả bóng màu xanh và 3 quả bóng màu đỏ (kích thước giống nhau). Không nhìn vào hộp, lấy ngẫu nhiên cùng lúc 4 quả bóng. Xét từng nhận định sau (ghi Đ nếu đúng, S nếu sai):',
    items: [
      {
        text: 'a) Có thể lấy được 3 quả bóng màu xanh và 1 quả bóng màu đỏ.',
        isTrue: false,
        explanation: 'Sai vì trong hộp chỉ có 2 quả bóng màu xanh, không thể lấy được 3 quả xanh.',
      },
      {
        text: 'b) Không thể lấy được quả bóng màu vàng.',
        isTrue: true,
        explanation: 'Đúng vì trong hộp không có quả bóng nào màu vàng.',
      },
      {
        text: 'c) Có thể lấy được 3 quả bóng màu đỏ và 1 quả bóng màu xanh.',
        isTrue: true,
        explanation: 'Đúng vì hộp có 3 quả đỏ và 2 quả xanh nên hoàn toàn có thể lấy ra 3 đỏ và 1 xanh.',
      },
      {
        text: 'd) Chắc chắn có ít nhất 2 quả bóng màu đỏ được lấy ra.',
        isTrue: true,
        explanation:
          'Đúng vì lấy 4 quả mà tối đa chỉ có 2 quả màu xanh, nên số quả đỏ ít nhất phải là 4 − 2 = 2 quả.',
      },
    ],
    hints: [
      'Tổng số bóng là 5 (2 xanh, 3 đỏ), lấy ra 4 quả tức là chỉ để lại trong hộp đúng 1 quả.',
      'Nếu để lại 1 quả xanh → lấy được 1 xanh, 3 đỏ; nếu để lại 1 quả đỏ → lấy được 2 xanh, 2 đỏ.',
      'Trong cả hai trường hợp đều có ít nhất 2 quả đỏ và không có quả vàng.',
    ],
    rubricGuide: 'Phân tích đủ tất cả các khả năng xảy ra để kết luận Đúng/Sai chuẩn xác.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b72_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b72',
    difficulty: 'van_dung',
    prompt:
      'Bài 72 · Bài 3: Bảng dưới đây thống kê số ki-lô-gam giấy vụn bốn lớp khối 4 thu gom được trong phong trào Kế hoạch nhỏ:\n\n| Lớp | 4A | 4B | 4C | 4D |\n| --- | --- | --- | --- | --- |\n| Số giấy vụn (kg) | 46 | 54 | 48 | 52 |\n\na) Lớp nào thu gom được nhiều giấy vụn nhất? Lớp nào thu gom ít nhất?\nb) Cả bốn lớp thu gom được tất cả bao nhiêu ki-lô-gam giấy vụn? Trung bình mỗi lớp thu gom được bao nhiêu ki-lô-gam?\nc) Biết cứ 1 kg giấy vụn bán được 5 000 đồng. Hỏi tổng số tiền thu được từ giấy vụn của cả bốn lớp là bao nhiêu đồng?',
    criteria: [
      {
        label: 'Nêu đúng 4B nhiều nhất (54 kg) và 4A ít nhất (46 kg)',
        keywords: ['4b', '4a'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng tổng 200 kg và trung bình 50 kg',
        keywords: ['200', '50'],
        minMatches: 2,
      },
      {
        label: 'Tính đúng tổng số tiền thu được là 1 000 000 đồng',
        keywords: ['1 000 000', '1000000', '1 triệu'],
        minMatches: 1,
      },
    ],
    modelAnswer:
      'Bài giải:\na) Lớp 4B thu gom được nhiều giấy vụn nhất (54 kg). Lớp 4A thu gom được ít giấy vụn nhất (46 kg).\nb) Tổng số ki-lô-gam giấy vụn cả bốn lớp thu gom được là:\n46 + 54 + 48 + 52 = 200 (kg)\nTrung bình mỗi lớp thu gom được số ki-lô-gam giấy vụn là:\n200 : 4 = 50 (kg)\nc) Tổng số tiền thu được từ giấy vụn của cả bốn lớp là:\n5 000 × 200 = 1 000 000 (đồng)\nĐáp số: a) 4B nhiều nhất, 4A ít nhất; b) 200 kg và 50 kg; c) 1 000 000 đồng.',
    hints: [
      'Nhóm tròn trăm để tính tổng nhanh: (46 + 54) + (48 + 52) = 100 + 100 = 200 (kg).',
      'Trung bình mỗi lớp = 200 : 4 = 50 (kg).',
      'Tổng số tiền = 5 000 × 200 = 1 000 000 (đồng).',
    ],
    rubricGuide: 'Đọc bảng số liệu thống kê kết hợp tính trung bình cộng và tiền tệ.',
  }),

  // --- BÀI 73: ÔN TẬP CHUNG ---
  vbtEssay({
    id: 'toan_vbtnc2_b73_01',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'nang_cao',
    image: 'b73_t1_b5_phep_nhan_o_trong.svg',
    imageCaption: 'Tìm chữ số thích hợp điền vào ô trống sao cho 30 000 < Tích < 32 000 (Bài 73 · Tiết 1 · Bài 5)',
    prompt:
      'Bài 73 · Tiết 1 · Bài 5: Quan sát phép nhân trong hình vẽ: [ ][ ]2 × 85, biết rằng kết quả tích lớn hơn 30 000 và bé hơn 32 000. Hãy tìm TẤT CẢ các số tự nhiên có ba chữ số tận cùng là 2 thỏa mãn yêu cầu và viết đầy đủ các phép nhân tương ứng.',
    placeholder:
      'Bài giải:\nChia 30 000 và 32 000 cho 85 để ước lượng khoảng giá trị của thừa số thứ nhất, rồi chọn các số tận cùng là 2...',
    criteria: [
      {
        label: 'Ước lượng đúng thừa số thứ nhất lớn hơn 352 và bé hơn 377',
        keywords: ['352', '376', '30 000 : 85', '30000 : 85'],
        minMatches: 1,
      },
      {
        label: 'Tìm đúng cả hai số là 362 và 372 với hai tích 30 770 và 31 620',
        keywords: ['362', '372', '30 770', '31 620'],
        minMatches: 3,
      },
    ],
    modelAnswer:
      'Bài giải:\nGọi thừa số thứ nhất cần tìm là số có ba chữ số tận cùng là 2.\nTa có:\n- 30 000 : 85 = 352 (dư 80), nên thừa số thứ nhất phải lớn hơn 352.\n- 32 000 : 85 = 376 (dư 40), nên thừa số thứ nhất phải nhỏ hơn hoặc bằng 376.\nTrong khoảng từ 353 đến 376, các số tự nhiên có chữ số tận cùng là 2 là: 362 và 372.\nKiểm tra lại:\n- 362 × 85 = 30 770 (thỏa mãn 30 000 < 30 770 < 32 000).\n- 372 × 85 = 31 620 (thỏa mãn 30 000 < 31 620 < 32 000).\nĐáp số: 362 × 85 = 30 770 và 372 × 85 = 31 620.',
    hints: [
      'Lấy 30 000 : 85 = 352 (dư 80) và 32 000 : 85 = 376 (dư 40).',
      'Thừa số thứ nhất nằm từ 353 đến 376 và có chữ số hàng đơn vị là 2.',
      'Có hai số thỏa mãn là 362 (tích 30 770) và 372 (tích 31 620).',
    ],
    rubricGuide: 'Dùng phép chia ước lượng chặn khoảng kết hợp điều kiện chữ số tận cùng.',
  }),
  vbtEssay({
    id: 'toan_vbtnc2_b73_02',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'nang_cao',
    prompt:
      'Bài 73 · Tiết 2 · Bài 4 (Tổng hợp cuối năm): Một mảnh vườn hình chữ nhật có chu vi là 130 m, chiều dài hơn chiều rộng 15 m.\na) Tính diện tích của mảnh vườn hình chữ nhật đó.\nb) Người ta dành 3/5 diện tích mảnh vườn để trồng rau sạch, phần còn lại trồng cây ăn quả. Tính diện tích phần trồng cây ăn quả.',
    criteria: [
      {
        label: 'Tính đúng nửa chu vi 65 m, chiều dài 40 m, chiều rộng 25 m',
        keywords: ['65', '40', '25'],
        minMatches: 3,
      },
      {
        label: 'Tính đúng diện tích mảnh vườn là 1 000 m²',
        keywords: ['1000', '1 000'],
        minMatches: 1,
      },
      {
        label: 'Tính đúng diện tích trồng cây ăn quả là 400 m²',
        keywords: ['400'],
      },
    ],
    modelAnswer:
      'Bài giải:\na) Nửa chu vi của mảnh vườn hình chữ nhật là:\n130 : 2 = 65 (m)\nChiều dài mảnh vườn là:\n(65 + 15) : 2 = 40 (m)\nChiều rộng mảnh vườn là:\n65 − 40 = 25 (m)\nDiện tích mảnh vườn hình chữ nhật là:\n40 × 25 = 1 000 (m²)\nb) Diện tích trồng rau sạch là:\n1 000 × 3/5 = 600 (m²)\nDiện tích phần trồng cây ăn quả là:\n1 000 − 600 = 400 (m²)\nĐáp số: a) 1 000 m²; b) 400 m².',
    hints: [
      'Nửa chu vi = 130 : 2 = 65 m. Đây là bài toán tìm hai số khi biết tổng (65) và hiệu (15).',
      'Chiều dài = (65 + 15) : 2 = 40 m; chiều rộng = 25 m → Diện tích = 40 × 25 = 1 000 m².',
      'Trồng rau = 1 000 × 3/5 = 600 m²; trồng cây ăn quả = 1 000 − 600 = 400 m².',
    ],
    rubricGuide: 'Bài toán tổng hợp kiến thức cả năm lớp 4: tổng–hiệu, diện tích và phân số của một số.',
  }),
];
