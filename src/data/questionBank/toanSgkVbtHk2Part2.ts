import { Question } from '../../types/curriculum';
import {
  frac,
  fracAccepted,
  gtFracCalcGrid,
  intAccepted,
  sgkFill,
  sgkMatch,
  sgkMc,
  sgkTf,
  sgkWordProblem,
} from './toanSgkVbtHelpers';

/**
 * Ngân hàng câu hỏi Toán 4 — Học kì 2 (Phần 2: Chủ đề 11 → Chủ đề 13)
 * Trích từ SGK Toán 4, Vở Bài Tập Toán 4 (Tập 2) & Giải Bài Tập Toán 4 (Tập 2)
 */
export const TOAN_SGK_VBT_HK2_PART2_QUESTIONS: Question[] = [
  // ==========================================================================
  // CHỦ ĐỀ 11: PHÉP CỘNG, PHÉP TRỪ PHÂN SỐ (b60 → b62) — 9 câu
  // ==========================================================================
  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_37',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'co_ban',
    prompt:
      'Tính các phép cộng hai phân số cùng mẫu số sau (viết kết quả dạng a/b, ví dụ: 3/4) (VBT Bài 113):',
    expressions: [
      { kind: 'bin', a: [4, 11], op: '+', b: [6, 11] },
      { kind: 'bin', a: [3, 7], op: '+', b: [5, 7] },
      { kind: 'bin', a: [15, 37], op: '+', b: [29, 37] },
      { kind: 'bin', a: [13, 41], op: '+', b: [25, 41] },
    ],
    hintStep1:
      'Muốn cộng hai phân số có cùng mẫu số, ta cộng hai tử số với nhau và giữ nguyên mẫu số.',
    hintStep2:
      'Tính lần lượt: (4 + 6)/11; (3 + 5)/7; (15 + 29)/37; (13 + 25)/41.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_38',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'van_dung',
    prompt:
      'Tính các phép cộng hai phân số khác mẫu số sau rồi rút gọn về phân số tối giản (viết dạng a/b, ví dụ: 3/4) (VBT Bài 114):',
    expressions: [
      { kind: 'bin', a: [1, 2], op: '+', b: [1, 4] },
      { kind: 'bin', a: [2, 3], op: '+', b: [1, 6] },
      { kind: 'bin', a: [3, 5], op: '+', b: [7, 10] },
      { kind: 'bin', a: [5, 12], op: '+', b: [1, 4] },
    ],
    hintStep1:
      'Muốn cộng hai phân số khác mẫu số, ta quy đồng mẫu số hai phân số rồi cộng hai phân số đó.',
    hintStep2:
      'Quy đồng: 1/2 = 2/4; 2/3 = 4/6; 3/5 = 6/10; 1/4 = 3/12. Sau khi cộng, nhớ rút gọn 8/12 = 2/3.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_39',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'co_ban',
    prompt: 'Cách tính đúng cho phép cộng 4/5 + 4/5 là: (VBT Bài 175 — Tự kiểm tra)',
    options: ['(4 + 4)/5', '(4 + 4)/(5 + 5)', '(4 × 4)/5', '4/(5 + 5)'],
    correct: 'a',
    explanation:
      'Khi cộng hai phân số cùng mẫu số, ta cộng hai tử số và giữ nguyên mẫu số: 4/5 + 4/5 = (4 + 4)/5 = 8/5.',
    hints: [
      'Nhớ quy tắc cộng hai phân số cùng mẫu số.',
      'Ta cộng hai tử số (4 + 4) và giữ nguyên mẫu số là 5, không cộng hai mẫu số.',
      'Cách viết đúng là (4 + 4)/5 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_40',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b60',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán có lời văn về phép cộng phân số (VBT Bài 113):',
    problemText:
      'Một ô tô giờ thứ nhất đi được 4/13 quãng đường, giờ thứ hai đi được 6/13 quãng đường. Hỏi sau hai giờ ô tô đó đi được bao nhiêu phần quãng đường?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm phần quãng đường ô tô đi được sau hai giờ',
        statementOptions: [
          'Sau hai giờ ô tô đi được số phần quãng đường là:',
          'Giờ thứ hai ô tô đi nhiều hơn giờ thứ nhất số phần quãng đường là:',
          'Quãng đường ô tô còn phải đi là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['4/13 + 6/13', '6/13 + 4/13'],
        displayExpression: '4/13 + 6/13',
        acceptedResults: fracAccepted(frac(10, 13)),
        displayResult: '10/13',
        unit: 'quãng đường',
      },
    ],
    acceptedFinalAnswers: ['10/13', '10/13 quãng đường'],
    displayFinalAnswer: '10/13',
    finalAnswerUnit: 'quãng đường',
    points: 2,
    hints: [
      'Muốn biết sau hai giờ ô tô đi được bao nhiêu phần quãng đường, ta lấy phần đi được giờ thứ nhất cộng với phần đi được giờ thứ hai.',
      'Phép tính: 4/13 + 6/13 = (4 + 6)/13.',
      'Kết quả: 10/13 quãng đường.',
    ],
    rubricGuide: 'Lời giải, phép tính và đáp số 10/13 quãng đường đúng đạt trọn 2 điểm.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_41',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'co_ban',
    prompt:
      'Tính các phép trừ hai phân số cùng mẫu số sau rồi rút gọn kết quả tối giản (viết dạng a/b hoặc số tự nhiên) (VBT Bài 118):',
    expressions: [
      { kind: 'bin', a: [5, 2], op: '-', b: [3, 2] },
      { kind: 'bin', a: [4, 5], op: '-', b: [2, 5] },
      { kind: 'bin', a: [13, 4], op: '-', b: [7, 4] },
      { kind: 'bin', a: [27, 41], op: '-', b: [15, 41] },
    ],
    hintStep1:
      'Muốn trừ hai phân số có cùng mẫu số, ta trừ tử số của phân số thứ nhất cho tử số của phân số thứ hai và giữ nguyên mẫu số.',
    hintStep2:
      'Nhớ rút gọn kết quả nếu có thể: 2/2 = 1; 6/4 = 3/2.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_42',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'van_dung',
    prompt:
      'Rút gọn hoặc quy đồng rồi tính các phép trừ phân số sau (viết kết quả tối giản dạng a/b, ví dụ: 1/3) (VBT Bài 118):',
    expressions: [
      { kind: 'bin', a: [16, 24], op: '-', b: [1, 3] },
      { kind: 'bin', a: [4, 5], op: '-', b: [12, 60] },
      { kind: 'bin', a: [17, 6], op: '-', b: [2, 6] },
      { kind: 'bin', a: [19, 12], op: '-', b: [13, 12] },
    ],
    hintStep1:
      'Có thể rút gọn phân số chưa tối giản trước khi trừ để đưa về cùng mẫu số rất nhanh.',
    hintStep2:
      'Rút gọn: 16/24 = 2/3; 12/60 = 1/5. Sau khi trừ, rút gọn 15/6 = 5/2 và 6/12 = 1/2.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_43',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b61',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán có lời văn về phép trừ phân số (VBT Bài 118):',
    problemText:
      'Tại xã Hoà Bình, tổng số trẻ em được tiêm chủng trong hai đợt bằng 11/23 số trẻ em trong xã. Biết đợt đầu đã tiêm chủng cho 8/23 số trẻ em trong xã. Hỏi đợt sau đã tiêm chủng cho bao nhiêu phần số trẻ em trong xã?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm phần số trẻ em được tiêm chủng ở đợt sau',
        statementOptions: [
          'Số phần trẻ em được tiêm chủng trong đợt sau là:',
          'Tổng số phần trẻ em được tiêm chủng cả hai đợt là:',
          'Số phần trẻ em chưa được tiêm chủng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['11/23 - 8/23', '11/23 − 8/23'],
        displayExpression: '11/23 − 8/23',
        acceptedResults: fracAccepted(frac(3, 23)),
        displayResult: '3/23',
        unit: 'số trẻ em',
      },
    ],
    acceptedFinalAnswers: ['3/23', '3/23 số trẻ em', '3/23 số trẻ em trong xã'],
    displayFinalAnswer: '3/23',
    finalAnswerUnit: 'số trẻ em trong xã',
    points: 2,
    hints: [
      'Lấy tổng phần trẻ em tiêm chủng hai đợt trừ đi phần trẻ em tiêm chủng ở đợt đầu.',
      'Phép tính: 11/23 − 8/23 = (11 − 8)/23.',
      'Kết quả: 3/23 số trẻ em trong xã.',
    ],
    rubricGuide: 'Lời giải, phép tính và đáp số 3/23 số trẻ em trong xã đúng đạt trọn 2 điểm.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_44',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt:
      'Tính giá trị các biểu thức cộng, trừ phân số sau rồi rút gọn kết quả tối giản (viết dạng a/b hoặc số tự nhiên) (SGK & VBT):',
    expressions: [
      { kind: 'tri', a: [2, 3], op1: '+', b: [1, 6], op2: '-', c: [1, 2] },
      { kind: 'tri', a: [5, 4], op1: '-', b: [1, 2], op2: '+', c: [1, 4] },
      { kind: 'tri', a: [7, 8], op1: '-', b: [1, 4], op2: '-', c: [1, 8] },
      { kind: 'tri', a: [1, 3], op1: '+', b: [5, 6], op2: '-', c: [1, 6] },
    ],
    hintStep1:
      'Biểu thức chỉ có phép cộng và phép trừ phân số thì thực hiện lần lượt từ trái sang phải (hoặc quy đồng chung mẫu số).',
    hintStep2:
      'Mẫu số chung lần lượt là 6; 4; 8; 6. Tính tử số rồi rút gọn kết quả tối giản.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_45',
    topicId: 'toan_hk2_cd11',
    lessonId: 'toan_hk2_b62',
    difficulty: 'van_dung',
    prompt: 'Tìm x biết: x + 2/5 = 7/10 (SGK & VBT Luyện tập chung)',
    options: ['x = 3/10', 'x = 1/2', 'x = 9/10', 'x = 5/10'],
    correct: 'a',
    explanation: 'Muốn tìm số hạng chưa biết, ta lấy tổng trừ đi số hạng đã biết: x = 7/10 − 2/5 = 7/10 − 4/10 = 3/10.',
    hints: [
      'Trong phép cộng x + 2/5 = 7/10, x là số hạng chưa biết.',
      'Ta có x = 7/10 − 2/5. Quy đồng 2/5 = 4/10 rồi thực hiện phép trừ.',
      '7/10 − 4/10 = 3/10 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  // ==========================================================================
  // CHỦ ĐỀ 12: PHÉP NHÂN, PHÉP CHIA PHÂN SỐ (b63 → b66) — 12 câu
  // ==========================================================================
  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_46',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'co_ban',
    prompt:
      'Tính các phép nhân phân số sau rồi rút gọn kết quả tối giản (viết dạng a/b, ví dụ: 3/7) (VBT Bài 123 – 124):',
    expressions: [
      { kind: 'bin', a: [5, 11], op: '×', b: [7, 1] },
      { kind: 'bin', a: [21, 5], op: '×', b: [1, 1] },
      { kind: 'bin', a: [4, 1], op: '×', b: [5, 11] },
      { kind: 'bin', a: [3, 8], op: '×', b: [8, 7] },
    ],
    hintStep1:
      'Muốn nhân phân số với số tự nhiên, ta nhân tử số với số tự nhiên và giữ nguyên mẫu số. Muốn nhân hai phân số, ta lấy tử nhân tử, mẫu nhân mẫu.',
    hintStep2:
      'Ở phép tính 3/8 × 8/7 có thể rút gọn thừa số chung 8 ở tử và mẫu để được ngay 3/7.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_47',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'van_dung',
    prompt:
      'Tính các phép nhân phân số sau (viết kết quả tối giản dạng a/b hoặc số tự nhiên) (VBT Bài 123 – 124 & 175):',
    expressions: [
      { kind: 'bin', a: [5, 9], op: '×', b: [3, 8] },
      { kind: 'bin', a: [13, 7], op: '×', b: [7, 13] },
      { kind: 'bin', a: [5, 6], op: '×', b: [0, 1] },
      { kind: 'bin', a: [4, 7], op: '×', b: [14, 15] },
    ],
    hintStep1:
      'Lấy tử số nhân với tử số, mẫu số nhân với mẫu số rồi rút gọn. Phân số nào nhân với 0 cũng bằng 0.',
    hintStep2:
      '5/9 × 3/8 = 15/72 = 5/24; 13/7 × 7/13 = 1; 5/6 × 0 = 0; 4/7 × 14/15 = (4 × 2)/15 = 8/15.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_48',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b63',
    difficulty: 'van_dung',
    prompt:
      'Giải hai bài toán hình học ứng dụng phép nhân phân số sau (viết kết quả tối giản dạng a/b, ví dụ: 3/2) (VBT Bài 124):',
    steps: [
      {
        label: 'a) Chu vi hình vuông cạnh 3/8 m (đơn vị m):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(3, 2)),
        display: '3/2',
      },
      {
        label: 'b) Diện tích hình vuông cạnh 3/8 m (đơn vị m²):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(9, 64)),
        display: '9/64',
      },
      {
        label: 'c) Tấm kính HCN rộng 3/5 m, dài gấp đôi rộng → dài (m):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(6, 5)),
        display: '6/5',
      },
      {
        label: 'd) Diện tích tấm kính hình chữ nhật đó (m²):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(18, 25)),
        display: '18/25',
      },
    ],
    hints: [
      'Chu vi hình vuông = cạnh × 4; Diện tích hình vuông = cạnh × cạnh; Diện tích hình chữ nhật = dài × rộng.',
      'Tính: 3/8 × 4 = 12/8 = 3/2 (m); 3/8 × 3/8 = 9/64 (m²); dài tấm kính = 3/5 × 2 = 6/5 (m).',
      'Diện tích tấm kính = 6/5 × 3/5 = 18/25 (m²). Kết quả lần lượt: 3/2; 9/64; 6/5; 18/25.',
    ],
    rubricGuide: 'Mỗi kết quả đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_49',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'co_ban',
    prompt:
      'Tính các phép chia hai phân số sau rồi rút gọn kết quả tối giản (viết dạng a/b hoặc số tự nhiên) (VBT Bài 127):',
    expressions: [
      { kind: 'bin', a: [2, 5], op: ':', b: [2, 3] },
      { kind: 'bin', a: [4, 7], op: ':', b: [4, 5] },
      { kind: 'bin', a: [1, 6], op: ':', b: [1, 3] },
      { kind: 'bin', a: [1, 4], op: ':', b: [1, 8] },
    ],
    hintStep1:
      'Muốn chia một phân số cho một phân số, ta lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược.',
    hintStep2:
      'Tính: 2/5 × 3/2 = 3/5; 4/7 × 5/4 = 5/7; 1/6 × 3/1 = 1/2; 1/4 × 8/1 = 2.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_50',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    prompt:
      'Tính các phép chia phân số cho số tự nhiên sau (viết kết quả tối giản dạng a/b, ví dụ: 1/6) (VBT Bài 129):',
    expressions: [
      { kind: 'bin', a: [7, 8], op: ':', b: [2, 1] },
      { kind: 'bin', a: [1, 2], op: ':', b: [3, 1] },
      { kind: 'bin', a: [4, 3], op: ':', b: [5, 1] },
      { kind: 'bin', a: [1, 3], op: ':', b: [5, 1] },
    ],
    hintStep1:
      'Viết số tự nhiên dưới dạng phân số có mẫu số là 1 (ví dụ 2 = 2/1), rồi nhân với phân số đảo ngược (1/2).',
    hintStep2:
      'Khi chia phân số cho số tự nhiên khác 0, ta giữ nguyên tử số và nhân mẫu số với số tự nhiên đó.',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk2_51',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'co_ban',
    prompt: 'Nối mỗi phân số (hoặc số tự nhiên) ở Cột A với phân số đảo ngược của nó ở Cột B (VBT Bài 127):',
    leftTitle: 'Số đã cho',
    rightTitle: 'Phân số đảo ngược',
    pairs: [
      ['3/5', '5/3'],
      ['7/4', '4/7'],
      ['1/9', '9'],
      ['8', '1/8'],
    ],
    hints: [
      'Phân số đảo ngược của a/b (a, b khác 0) là b/a.',
      'Đảo ngược của 1/9 là 9/1 = 9; viết 8 = 8/1 nên đảo ngược của 8 là 1/8.',
      'Nối đúng: 3/5 với 5/3; 7/4 với 4/7; 1/9 với 9; 8 với 1/8.',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_52',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b64',
    difficulty: 'van_dung',
    prompt:
      'Tìm x và giải các câu hỏi vận dụng phép chia phân số sau (viết kết quả tối giản dạng a/b hoặc số tự nhiên) (VBT Bài 127 – 129):',
    steps: [
      {
        label: 'a) 3/8 × x = 4/7 → x =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(32, 21)),
        display: '32/21',
      },
      {
        label: 'b) 1/7 : x = 1/3 → x =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(3, 7)),
        display: '3/7',
      },
      {
        label: 'c) Hình bình hành S = 1/6 m², h = 1/3 m → đáy (m):',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(1, 2)),
        display: '1/2',
      },
      {
        label: 'd) 1/2 gấp mấy lần 1/18?',
        placeholder: 'Nhập số tự nhiên...',
        accepted: intAccepted(9),
        display: '9',
      },
    ],
    hints: [
      'Câu a: x = 4/7 : 3/8; Câu b: x = 1/7 : 1/3; Câu c: đáy = diện tích : chiều cao; Câu d: lấy 1/2 : 1/18.',
      'Tính: 4/7 × 8/3 = 32/21; 1/7 × 3/1 = 3/7; 1/6 × 3/1 = 1/2; 1/2 × 18/1 = 9.',
      'Kết quả lần lượt là: 32/21; 3/7; 1/2; 9.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_53',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b65',
    difficulty: 'van_dung',
    prompt: 'Giải nhanh 4 bài toán "Tìm phân số của một số" sau (điền số thích hợp) (VBT Bài 125):',
    steps: [
      {
        label: 'a) Lớp 4B có 28 HS, 6/7 là 10 tuổi → số HS 10 tuổi:',
        placeholder: 'Nhập số HS...',
        accepted: intAccepted(24),
        display: '24',
      },
      {
        label: 'b) Lớp 4A có 18 nữ, nam bằng 8/9 nữ → số HS nam:',
        placeholder: 'Nhập số HS...',
        accepted: intAccepted(16),
        display: '16',
      },
      {
        label: 'c) Sân rộng 80 m, dài bằng 3/2 rộng → dài (m):',
        placeholder: 'Nhập số m...',
        accepted: intAccepted(120),
        display: '120',
      },
      {
        label: 'd) Tàu vũ trụ 20 tấn, thiết bị chiếm 3/5 → nặng (tấn):',
        placeholder: 'Nhập số tấn...',
        accepted: intAccepted(12),
        display: '12',
      },
    ],
    hints: [
      'Muốn tìm phân số a/b của số m, ta lấy số m nhân với phân số a/b (tức là m × a : b).',
      'Tính: 28 × 6/7 = 24; 18 × 8/9 = 16; 80 × 3/2 = 120; 20 × 3/5 = 12.',
      'Kết quả lần lượt là: 24; 16; 120; 12.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_54',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b65',
    difficulty: 'nang_cao',
    prompt: 'Giải bài toán có lời văn về tìm phân số của một số (VBT tr. 55):',
    problemText:
      'Một kho chứa gạo, lần đầu người ta lấy ra 25 500 kg gạo, lần sau lấy ra số gạo bằng 2/5 số gạo lấy lần đầu thì trong kho còn lại 14 300 kg gạo. Hỏi lúc đầu trong kho có bao nhiêu ki-lô-gam gạo?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số ki-lô-gam gạo lấy ra lần sau',
        statementOptions: [
          'Số ki-lô-gam gạo lấy ra lần sau là:',
          'Tổng số ki-lô-gam gạo lấy ra trong hai lần là:',
          'Số ki-lô-gam gạo còn lại sau lần đầu là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '25500 × 2/5',
          '25 500 × 2/5',
          '25500 * 2/5',
          '25500 x 2/5',
          '25500 : 5 × 2',
          '25 500 : 5 × 2',
        ],
        displayExpression: '25 500 × 2/5',
        acceptedResults: intAccepted(10200),
        displayResult: '10 200',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 2: Tìm số ki-lô-gam gạo lúc đầu trong kho',
        statementOptions: [
          'Số ki-lô-gam gạo lúc đầu trong kho có là:',
          'Hiệu số ki-lô-gam gạo giữa hai lần lấy là:',
          'Số ki-lô-gam gạo còn lại trong kho là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '25500 + 10200 + 14300',
          '25 500 + 10 200 + 14 300',
          '35700 + 14300',
          '35 700 + 14 300',
        ],
        displayExpression: '25 500 + 10 200 + 14 300',
        acceptedResults: intAccepted(50000),
        displayResult: '50 000',
        unit: 'kg',
      },
    ],
    acceptedFinalAnswers: ['50000', '50 000', '50.000', '50 000 kg', '50000 kg'],
    displayFinalAnswer: '50 000',
    finalAnswerUnit: 'kg gạo',
    points: 2.5,
    hints: [
      'Trước hết tìm số gạo lấy ra lần sau bằng cách lấy 25 500 × 2/5.',
      'Lần sau lấy ra: 25 500 : 5 × 2 = 10 200 (kg). Sau đó cộng số gạo lấy lần đầu, lần sau và số gạo còn lại.',
      'Lúc đầu trong kho có: 25 500 + 10 200 + 14 300 = 50 000 (kg gạo).',
    ],
    rubricGuide: 'Tìm đúng 10 200 kg (1 điểm), 50 000 kg (1 điểm) và đáp số (0,5 điểm).',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_55',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'nang_cao',
    prompt:
      'Tính giá trị các biểu thức phân số sau rồi rút gọn kết quả tối giản (viết dạng a/b hoặc số tự nhiên) (VBT Bài 175):',
    expressions: [
      { kind: 'tri', a: [5, 6], op1: '+', b: [9, 12], op2: ':', c: [18, 5] },
      { kind: 'tri', a: [1, 2], op1: ':', b: [1, 2], op2: ':', c: [1, 2] },
      { kind: 'tri', a: [3, 4], op1: '×', b: [2, 9], op2: '+', c: [5, 6] },
      { kind: 'bin', a: [9, 16], op: '-', b: [3, 8] },
    ],
    hintStep1:
      'Áp dụng đúng thứ tự thực hiện phép tính: nhân, chia trước; cộng, trừ sau; cùng bậc thì tính từ trái sang phải.',
    hintStep2:
      'Tính: 9/12 : 18/5 = 3/4 × 5/18 = 5/24, rồi 5/6 + 5/24 = 25/24; 1/2 : 1/2 = 1, rồi 1 : 1/2 = 2; 3/4 × 2/9 = 1/6, rồi 1/6 + 5/6 = 1.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_56',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'co_ban',
    prompt: 'Phân số 1/3 gấp mấy lần phân số 1/18? (VBT Bài 129)',
    options: ['3 lần', '6 lần', '9 lần', '15 lần'],
    correct: 'b',
    explanation: 'Ta thực hiện phép chia: 1/3 : 1/18 = 1/3 × 18/1 = 18/3 = 6 (lần).',
    hints: [
      'Muốn biết phân số thứ nhất gấp mấy lần phân số thứ hai, ta lấy phân số thứ nhất chia cho phân số thứ hai.',
      'Tính: 1/3 : 1/18 = 1/3 × 18/1.',
      '18 : 3 = 6 (lần) → chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_57',
    topicId: 'toan_hk2_cd12',
    lessonId: 'toan_hk2_b66',
    difficulty: 'van_dung',
    prompt: 'Giá trị của biểu thức 4/5 × 5/6 + 1/3 là: (SGK & VBT Luyện tập chung)',
    options: ['1', '2/3', '5/6', '4/3'],
    correct: 'a',
    explanation: 'Ta tính phép nhân trước: 4/5 × 5/6 = 4/6 = 2/3. Sau đó cộng: 2/3 + 1/3 = 3/3 = 1.',
    hints: [
      'Thực hiện phép nhân 4/5 × 5/6 trước rồi mới cộng với 1/3.',
      '4/5 × 5/6 = 20/30 = 2/3.',
      '2/3 + 1/3 = 1 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  // ==========================================================================
  // CHỦ ĐỀ 13: ÔN TẬP CUỐI NĂM (b67 → b73) — 17 câu (dùng đủ 7 SVG còn lại)
  // ==========================================================================
  sgkTf({
    id: 'toan_sgkvbt_hk2_58',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'co_ban',
    prompt:
      'Ôn tập số tự nhiên và dấu hiệu chia hết: Xác định mỗi khẳng định sau là Đúng (Đ) hay Sai (S) (VBT Bài 86):',
    items: [
      {
        text: 'Số 900 chia hết cho cả 2 và 5.',
        isTrue: true,
        explanation: 'Số 900 có chữ số tận cùng là 0 nên chia hết cho cả 2 và 5.',
      },
      {
        text: 'Số 2 355 chia hết cho 5.',
        isTrue: true,
        explanation: 'Số 2 355 có chữ số tận cùng là 5 nên chia hết cho 5.',
      },
      {
        text: 'Số 5 551 chia hết cho 5.',
        isTrue: false,
        explanation: 'Số 5 551 có chữ số tận cùng là 1 nên không chia hết cho 5.',
      },
      {
        text: 'Số 9 372 là số chẵn nên chia hết cho 2.',
        isTrue: true,
        explanation: 'Số 9 372 có chữ số tận cùng là 2 nên là số chẵn và chia hết cho 2.',
      },
    ],
    hints: [
      'Số có chữ số tận cùng là 0, 2, 4, 6, 8 thì chia hết cho 2; tận cùng là 0 hoặc 5 thì chia hết cho 5.',
      'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0.',
      'Kết quả đúng: a) Đúng, b) Đúng, c) Sai, d) Đúng.',
    ],
    rubricGuide: 'Mỗi khẳng định đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_59',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'van_dung',
    prompt: 'Ôn tập bài toán tìm hai số khi biết tổng và hiệu của hai số đó (VBT Bài 170):',
    steps: [
      {
        label: 'a) Tổng = 83, hiệu = 17 → Số lớn:',
        placeholder: 'Nhập số lớn...',
        accepted: intAccepted(50),
        display: '50',
      },
      {
        label: 'b) Tổng = 83, hiệu = 17 → Số bé:',
        placeholder: 'Nhập số bé...',
        accepted: intAccepted(33),
        display: '33',
      },
      {
        label: 'c) Tổng = 105, hiệu = 49 → Số lớn:',
        placeholder: 'Nhập số lớn...',
        accepted: intAccepted(77),
        display: '77',
      },
      {
        label: 'd) Tổng = 105, hiệu = 49 → Số bé:',
        placeholder: 'Nhập số bé...',
        accepted: intAccepted(28),
        display: '28',
      },
    ],
    hints: [
      'Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng − Hiệu) : 2 (hoặc Tổng − Số lớn).',
      'Cặp 1: (83 + 17) : 2 = 50 và 50 − 17 = 33. Cặp 2: (105 + 49) : 2 = 77 và 77 − 49 = 28.',
      'Kết quả lần lượt là: 50; 33; 77; 28.',
    ],
    rubricGuide: 'Mỗi ô đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_60',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b68',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán có lời văn (Ôn tập tìm hai số khi biết tổng và hiệu) (VBT Bài 170):',
    problemText:
      'Một trường tiểu học có 1 025 học sinh. Biết số học sinh nữ ít hơn số học sinh nam là 147 học sinh. Hỏi trường tiểu học đó có bao nhiêu học sinh nữ?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm số học sinh nam của trường',
        statementOptions: [
          'Số học sinh nam của trường tiểu học đó là:',
          'Tổng số học sinh của hai khối là:',
          'Số học sinh nữ nhiều hơn học sinh nam là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '(1025 + 147) : 2',
          '(1 025 + 147) : 2',
          '(1025 + 147) / 2',
          '(1 025 + 147) / 2',
        ],
        displayExpression: '(1 025 + 147) : 2',
        acceptedResults: intAccepted(586),
        displayResult: '586',
        unit: 'học sinh',
      },
      {
        stepTitle: 'Bước 2: Tìm số học sinh nữ của trường',
        statementOptions: [
          'Số học sinh nữ của trường tiểu học đó là:',
          'Hiệu số học sinh nam và nữ là:',
          'Trung bình số học sinh mỗi lớp là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '586 - 147',
          '586 − 147',
          '1025 - 586',
          '1 025 - 586',
          '1 025 − 586',
          '(1025 - 147) : 2',
          '(1 025 − 147) : 2',
        ],
        displayExpression: '586 − 147',
        acceptedResults: intAccepted(439),
        displayResult: '439',
        unit: 'học sinh',
      },
    ],
    acceptedFinalAnswers: ['439', '439 học sinh', '439 học sinh nữ'],
    displayFinalAnswer: '439',
    finalAnswerUnit: 'học sinh nữ',
    points: 2.5,
    hints: [
      'Tổng số học sinh là 1 025, hiệu giữa số học sinh nam (số lớn) và nữ (số bé) là 147.',
      'Số học sinh nam: (1 025 + 147) : 2 = 586 (học sinh).',
      'Số học sinh nữ: 586 − 147 = 439 (học sinh).',
    ],
    rubricGuide: 'Tìm đúng 586 học sinh nam (1 điểm), 439 học sinh nữ (1 điểm) và đáp số (0,5 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_61',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b69',
    difficulty: 'co_ban',
    prompt: 'Sắp xếp các phân số 3/7; 6/7; 4/7; 1/7 theo thứ tự từ bé đến lớn: (SGK Ôn tập cuối năm)',
    options: [
      '1/7; 3/7; 4/7; 6/7',
      '6/7; 4/7; 3/7; 1/7',
      '1/7; 4/7; 3/7; 6/7',
      '3/7; 1/7; 4/7; 6/7',
    ],
    correct: 'a',
    explanation:
      'Trong các phân số cùng mẫu số 7, phân số nào có tử số bé hơn thì bé hơn. Vì 1 < 3 < 4 < 6 nên thứ tự từ bé đến lớn là 1/7; 3/7; 4/7; 6/7.',
    hints: [
      'Cả bốn phân số đều có chung mẫu số là 7.',
      'So sánh các tử số theo thứ tự tăng dần: 1 < 3 < 4 < 6.',
      'Thứ tự đúng từ bé đến lớn là: 1/7; 3/7; 4/7; 6/7 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  gtFracCalcGrid({
    id: 'toan_sgkvbt_hk2_62',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b70',
    difficulty: 'van_dung',
    prompt:
      'Ôn tập bốn phép tính với phân số (viết kết quả tối giản dạng a/b, ví dụ: 1/2) (SGK Ôn tập cuối năm):',
    expressions: [
      { kind: 'bin', a: [5, 8], op: '+', b: [3, 4] },
      { kind: 'bin', a: [7, 6], op: '-', b: [2, 3] },
      { kind: 'bin', a: [4, 9], op: '×', b: [3, 8] },
      { kind: 'bin', a: [5, 12], op: ':', b: [5, 6] },
    ],
    hintStep1:
      'Cộng, trừ phân số khác mẫu thì quy đồng; nhân phân số lấy tử nhân tử, mẫu nhân mẫu; chia phân số thì nhân với phân số đảo ngược.',
    hintStep2:
      '5/8 + 6/8 = 11/8; 7/6 − 4/6 = 3/6 = 1/2; 4/9 × 3/8 = 12/72 = 1/6; 5/12 × 6/5 = 6/12 = 1/2.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_63',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    prompt:
      'Quan sát ba hình bình hành dưới đây và tính diện tích của từng hình (theo đơn vị cm²) (VBT Bài 94):',
    image: 'vbt_b94_ba_hinh_binh_hanh.svg',
    imageCaption: 'Ba hình bình hành với độ dài đáy và chiều cao tương ứng (VBT Bài 94)',
    steps: [
      {
        label: 'a) Diện tích Hình 1 (đáy 8 cm, cao 3 cm) (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(24),
        display: '24',
      },
      {
        label: 'b) Diện tích Hình 2 (đáy 3 cm, cao 7 cm) (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(21),
        display: '21',
      },
      {
        label: 'c) Diện tích Hình 3 (đáy 4 cm, cao 4 cm) (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(16),
        display: '16',
      },
    ],
    points: 1.5,
    hints: [
      'Muốn tính diện tích hình bình hành, ta lấy độ dài đáy nhân với chiều cao (cùng một đơn vị đo): S = a × h.',
      'Tính lần lượt: 8 × 3; 3 × 7; 4 × 4.',
      'Kết quả lần lượt là: 24 cm²; 21 cm²; 16 cm².',
    ],
    rubricGuide: 'Mỗi hình tính đúng diện tích đạt 0,5 điểm (tổng 1,5 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_64',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    prompt: 'Tính diện tích hình bình hành biết độ dài đáy và chiều cao tương ứng (VBT Bài 94):',
    steps: [
      {
        label: 'a) Đáy 9 cm, chiều cao 12 cm → Diện tích (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(108),
        display: '108',
      },
      {
        label: 'b) Đáy 15 dm, chiều cao 12 dm → Diện tích (dm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(180),
        display: '180',
      },
      {
        label: 'c) Đáy 27 m, chiều cao 14 m → Diện tích (m²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(378),
        display: '378',
      },
    ],
    points: 1.5,
    hints: [
      'Áp dụng công thức diện tích hình bình hành: S = a × h (a là độ dài đáy, h là chiều cao).',
      'Tính: 9 × 12 = 108; 15 × 12 = 180; 27 × 14 = 378.',
      'Kết quả lần lượt là: 108; 180; 378.',
    ],
    rubricGuide: 'Mỗi ô tính đúng đạt 0,5 điểm (tổng 1,5 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_65',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      'Quan sát hình chữ nhật AMND được ghép từ hai hình vuông ABCD và BMNC có cạnh 3 cm. Tính các đại lượng sau (VBT Bài 113):',
    image: 'vbt_b113_hai_hinh_vuong_hbh.svg',
    imageCaption: 'Hình chữ nhật AMND ghép từ hai hình vuông cạnh 3 cm và hình bình hành BMCD',
    steps: [
      {
        label: 'a) Độ dài cạnh AM của hình chữ nhật AMND (cm):',
        placeholder: 'Nhập số cm...',
        accepted: intAccepted(6),
        display: '6',
      },
      {
        label: 'b) Diện tích hình chữ nhật AMND (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(18),
        display: '18',
      },
      {
        label: 'c) Diện tích hình bình hành BMCD (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(9),
        display: '9',
      },
    ],
    points: 1.5,
    hints: [
      'Chiều dài AM = AB + BM = 3 + 3 = 6 (cm); chiều rộng AD = 3 cm.',
      'Diện tích hình chữ nhật AMND = 6 × 3 = 18 (cm²). Hình bình hành BMCD có đáy DC = 3 cm và chiều cao BC = 3 cm.',
      'Diện tích hình bình hành BMCD = 3 × 3 = 9 (cm²). Kết quả lần lượt: 6; 18; 9.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 1,5 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_66',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      'Quan sát hình thoi ABCD và vận dụng công thức tính diện tích hình thoi để điền số thích hợp (VBT Bài 134):',
    image: 'vbt_b134_hinh_thoi_duong_cheo.svg',
    imageCaption: 'Hình thoi ABCD có hai đường chéo AC = m và BD = n vuông góc với nhau',
    steps: [
      {
        label: 'a) Hai đường chéo 10 cm và 24 cm → Diện tích (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(120),
        display: '120',
      },
      {
        label: 'b) Hai đường chéo 14 dm và 7 dm → Diện tích (dm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(49),
        display: '49',
      },
      {
        label: 'c) Hai đường chéo 6 dm và 30 cm → Diện tích (dm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(9),
        display: '9',
      },
      {
        label: 'd) Hình thoi S = 360 cm², d₁ = 24 cm → d₂ (cm):',
        placeholder: 'Nhập độ dài...',
        accepted: intAccepted(30),
        display: '30',
      },
    ],
    hints: [
      'Diện tích hình thoi bằng tích độ dài hai đường chéo chia cho 2 (cùng đơn vị đo): S = (m × n)/2.',
      'Đổi 30 cm = 3 dm → S = (6 × 3) : 2 = 9 (dm²). Ở câu d, d₂ = (S × 2) : d₁ = (360 × 2) : 24.',
      'Kết quả lần lượt là: 120; 49; 9; 30.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_67',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'nang_cao',
    prompt:
      'Quan sát hình thoi nội tiếp trong hình chữ nhật (biết diện tích hình thoi bằng 36 cm² và chiều dài hình chữ nhật là 12 cm). Tính các số đo sau (VBT Bài 135):',
    image: 'vbt_b135_thoi_va_hcn.svg',
    imageCaption: 'Hình thoi có bốn đỉnh nằm tại trung điểm bốn cạnh của hình chữ nhật dài 12 cm',
    steps: [
      {
        label: 'a) Diện tích hình chữ nhật (cm²):',
        placeholder: 'Nhập diện tích...',
        accepted: intAccepted(72),
        display: '72',
      },
      {
        label: 'b) Chiều rộng hình chữ nhật (cm):',
        placeholder: 'Nhập chiều rộng...',
        accepted: intAccepted(6),
        display: '6',
      },
      {
        label: 'c) Chu vi hình chữ nhật (cm):',
        placeholder: 'Nhập chu vi...',
        accepted: intAccepted(36),
        display: '36',
      },
    ],
    points: 1.5,
    hints: [
      'Hai đường chéo hình thoi đúng bằng chiều dài và chiều rộng hình chữ nhật nên diện tích hình chữ nhật gấp đôi diện tích hình thoi.',
      'Diện tích hình chữ nhật = 36 × 2 = 72 (cm²). Chiều rộng = 72 : 12 = 6 (cm).',
      'Chu vi hình chữ nhật = (12 + 6) × 2 = 36 (cm). Kết quả lần lượt: 72; 6; 36.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 1,5 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_68',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'van_dung',
    prompt:
      'Quan sát sơ đồ mảnh đất hình chữ nhật trên bản đồ tỉ lệ 1 : 500 (dài 5 cm, rộng 2 cm) và giải bài toán về tỉ lệ bản đồ sau (VBT Bài 148):',
    image: 'vbt_b148_manh_dat_ban_do.svg',
    imageCaption: 'Mảnh đất hình chữ nhật trên bản đồ tỉ lệ 1 : 500 (VBT Bài 148)',
    steps: [
      {
        label: 'a) Chiều dài thật của mảnh đất (m):',
        placeholder: 'Nhập số m...',
        accepted: intAccepted(25),
        display: '25',
      },
      {
        label: 'b) Chiều rộng thật của mảnh đất (m):',
        placeholder: 'Nhập số m...',
        accepted: intAccepted(10),
        display: '10',
      },
      {
        label: 'c) Diện tích thật của mảnh đất (m²):',
        placeholder: 'Nhập số m²...',
        accepted: intAccepted(250),
        display: '250',
      },
      {
        label: 'd) Bản đồ tỉ lệ 1 : 2 500 000, đoạn dài 27 cm → thật (km):',
        placeholder: 'Nhập số km...',
        accepted: intAccepted(675),
        display: '675',
      },
    ],
    hints: [
      'Độ dài thật = Độ dài trên bản đồ × mẫu số tỉ lệ, sau đó đổi đơn vị từ cm sang m (chia 100) hoặc sang km (chia 100 000).',
      'Chiều dài thật: 5 × 500 = 2 500 cm = 25 m; chiều rộng thật: 2 × 500 = 1 000 cm = 10 m; diện tích: 25 × 10 = 250 m².',
      'Câu d: 27 × 2 500 000 = 67 500 000 cm = 675 km. Kết quả lần lượt: 25; 10; 250; 675.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMatch({
    id: 'toan_sgkvbt_hk2_69',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    prompt: 'Nối tên mỗi hình tứ giác ở Cột A với đặc điểm nhận dạng đúng ở Cột B (VBT Bài 174):',
    leftTitle: 'Hình tứ giác',
    rightTitle: 'Đặc điểm nhận dạng',
    pairs: [
      ['Hình vuông', 'Có 4 góc vuông và 4 cạnh bằng nhau'],
      ['Hình chữ nhật', 'Có 4 góc vuông, 2 cặp cạnh đối song song và bằng nhau'],
      ['Hình bình hành', 'Có 2 cặp cạnh đối diện song song và bằng nhau (không nhất thiết có góc vuông)'],
      ['Hình thoi', 'Có 4 cạnh bằng nhau, 2 đường chéo vuông góc và cắt nhau tại trung điểm mỗi đường'],
    ],
    hints: [
      'Phân biệt theo hai dấu hiệu chính: số góc vuông và độ dài các cạnh (hoặc hai đường chéo).',
      'Hình thoi có 4 cạnh bằng nhau và 2 đường chéo vuông góc; hình vuông có cả 4 góc vuông và 4 cạnh bằng nhau.',
      'Nối đúng 4 cặp theo đặc điểm từng hình.',
    ],
    rubricGuide: 'Nối đúng mỗi cặp đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_70',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b72',
    difficulty: 'co_ban',
    prompt:
      'Kết quả thi chạy 60 m của 4 học sinh lớp 4A lần lượt là: An 10 giây, Bình 12 giây, Chi 11 giây, Dũng 11 giây. Điền số thích hợp vào chỗ chấm (SGK Ôn tập thống kê):',
    steps: [
      {
        label: 'a) Thời gian chạy nhanh nhất (giây):',
        placeholder: 'Nhập số giây...',
        accepted: intAccepted(10),
        display: '10',
      },
      {
        label: 'b) Thời gian chạy chậm nhất (giây):',
        placeholder: 'Nhập số giây...',
        accepted: intAccepted(12),
        display: '12',
      },
      {
        label: 'c) Tổng thời gian chạy của cả 4 bạn (giây):',
        placeholder: 'Nhập tổng...',
        accepted: intAccepted(44),
        display: '44',
      },
      {
        label: 'd) Thời gian chạy trung bình của mỗi bạn (giây):',
        placeholder: 'Nhập trung bình...',
        accepted: intAccepted(11),
        display: '11',
      },
    ],
    hints: [
      'Trong chạy đua, bạn nào chạy hết ít thời gian hơn thì chạy nhanh hơn.',
      'Tổng thời gian: 10 + 12 + 11 + 11 = 44 (giây). Trung bình cộng = Tổng : 4.',
      'Kết quả lần lượt là: 10; 12; 44; 11.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_71',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'van_dung',
    prompt:
      'Quan sát hai sơ đồ đoạn thẳng dưới đây và tìm hai số trong mỗi bài toán "Tổng – Tỉ" (VBT Bài 140):',
    image: 'vbt_b140_so_do_tong_ti.svg',
    imageCaption: 'Sơ đồ đoạn thẳng bài toán tìm hai số khi biết tổng và tỉ số (VBT Bài 140)',
    steps: [
      {
        label: 'a) Sơ đồ a (tổng 12, tỉ 3 : 1) → Số lớn:',
        placeholder: 'Nhập số lớn...',
        accepted: intAccepted(9),
        display: '9',
      },
      {
        label: 'b) Sơ đồ a (tổng 12, tỉ 3 : 1) → Số bé:',
        placeholder: 'Nhập số bé...',
        accepted: intAccepted(3),
        display: '3',
      },
      {
        label: 'c) Sơ đồ b (tổng 21, tỉ 1 : 2) → Số bé:',
        placeholder: 'Nhập số bé...',
        accepted: intAccepted(7),
        display: '7',
      },
      {
        label: 'd) Sơ đồ b (tổng 21, tỉ 1 : 2) → Số lớn:',
        placeholder: 'Nhập số lớn...',
        accepted: intAccepted(14),
        display: '14',
      },
    ],
    hints: [
      'Bước 1: Tìm tổng số phần bằng nhau. Bước 2: Tìm giá trị 1 phần = Tổng : tổng số phần.',
      'Sơ đồ a: 3 + 1 = 4 phần → 1 phần là 12 : 4 = 3 → số lớn 9, số bé 3.',
      'Sơ đồ b: 1 + 2 = 3 phần → 1 phần là 21 : 3 = 7 → số bé 7, số lớn 14.',
    ],
    rubricGuide: 'Mỗi ô đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_72',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'van_dung',
    prompt: 'Quan sát sơ đồ và giải bài toán "Tìm hai số khi biết hiệu và tỉ số" (VBT tr. 76):',
    image: 'vbt_tr76_so_do_hieu_ti.svg',
    imageCaption: 'Sơ đồ tuổi mẹ và tuổi con (mẹ hơn con 25 tuổi, tuổi con bằng 2/7 tuổi mẹ)',
    problemText:
      'Mẹ hơn con 25 tuổi. Tuổi con bằng 2/7 tuổi mẹ. Tính tuổi của mỗi người.',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm hiệu số phần bằng nhau',
        statementOptions: [
          'Theo sơ đồ, hiệu số phần bằng nhau là:',
          'Theo sơ đồ, tổng số phần bằng nhau là:',
          'Tỉ số giữa tuổi mẹ và tuổi con là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['7 - 2', '7 − 2'],
        displayExpression: '7 − 2',
        acceptedResults: intAccepted(5),
        displayResult: '5',
        unit: 'phần',
      },
      {
        stepTitle: 'Bước 2: Tìm tuổi của con',
        statementOptions: [
          'Tuổi của con là:',
          'Tuổi của mẹ là:',
          'Tổng số tuổi hai mẹ con là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['25 : 5 × 2', '25 : 5 * 2', '25 : 5 x 2', '(25 : 5) × 2', '5 × 2'],
        displayExpression: '25 : 5 × 2',
        acceptedResults: intAccepted(10),
        displayResult: '10',
        unit: 'tuổi',
      },
      {
        stepTitle: 'Bước 3: Tìm tuổi của mẹ',
        statementOptions: [
          'Tuổi của mẹ là:',
          'Tuổi của con là:',
          'Hiệu số tuổi hai mẹ con là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['10 + 25', '25 + 10', '25 : 5 × 7', '5 × 7'],
        displayExpression: '10 + 25',
        acceptedResults: intAccepted(35),
        displayResult: '35',
        unit: 'tuổi',
      },
    ],
    acceptedFinalAnswers: [
      'Con 10 tuổi, mẹ 35 tuổi',
      'Con: 10 tuổi; Mẹ: 35 tuổi',
      '10 tuổi và 35 tuổi',
      '10 và 35',
    ],
    displayFinalAnswer: 'Con 10 tuổi, mẹ 35 tuổi',
    finalAnswerUnit: '',
    points: 2.5,
    hints: [
      'Tuổi con chiếm 2 phần, tuổi mẹ chiếm 7 phần nên hiệu số phần bằng nhau là 7 − 2 = 5 (phần).',
      'Giá trị 1 phần là 25 : 5 = 5 (tuổi) → tuổi con là 5 × 2 = 10 (tuổi).',
      'Tuổi mẹ là 10 + 25 = 35 (tuổi). Đáp số: Con 10 tuổi, mẹ 35 tuổi.',
    ],
    rubricGuide: 'Đúng hiệu số phần (5), tuổi con (10), tuổi mẹ (35) và đáp số đạt trọn 2,5 điểm.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_73',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'nang_cao',
    prompt: 'Giải bài toán tổng hợp hình chữ nhật kết hợp "Tổng – Tỉ" (VBT Bài 175 — Tự kiểm tra):',
    problemText:
      'Một mảnh đất hình chữ nhật có nửa chu vi là 64 m, chiều rộng bằng 3/5 chiều dài. Tính diện tích mảnh đất hình chữ nhật đó.',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm chiều rộng mảnh đất (tổng số phần là 3 + 5 = 8 phần)',
        statementOptions: [
          'Chiều rộng mảnh đất hình chữ nhật là:',
          'Chu vi mảnh đất hình chữ nhật là:',
          'Hiệu chiều dài và chiều rộng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '64 : (3 + 5) × 3',
          '64 : 8 × 3',
          '64 : 8 * 3',
          '64 : 8 x 3',
          '8 × 3',
        ],
        displayExpression: '64 : (3 + 5) × 3',
        acceptedResults: intAccepted(24),
        displayResult: '24',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 2: Tìm chiều dài mảnh đất',
        statementOptions: [
          'Chiều dài mảnh đất hình chữ nhật là:',
          'Tổng số phần bằng nhau là:',
          'Nửa chu vi mảnh đất là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: [
          '64 - 24',
          '64 − 24',
          '64 : 8 × 5',
          '64 : (3 + 5) × 5',
          '8 × 5',
        ],
        displayExpression: '64 − 24',
        acceptedResults: intAccepted(40),
        displayResult: '40',
        unit: 'm',
      },
      {
        stepTitle: 'Bước 3: Tính diện tích mảnh đất hình chữ nhật',
        statementOptions: [
          'Diện tích mảnh đất hình chữ nhật đó là:',
          'Chu vi mảnh đất hình chữ nhật đó là:',
          'Chiều dài hơn chiều rộng là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['40 × 24', '24 × 40', '40 * 24', '40 x 24', '24 * 40', '24 x 40'],
        displayExpression: '40 × 24',
        acceptedResults: intAccepted(960),
        displayResult: '960',
        unit: 'm²',
      },
    ],
    acceptedFinalAnswers: ['960', '960 m²', '960 m2'],
    displayFinalAnswer: '960',
    finalAnswerUnit: 'm²',
    points: 2.5,
    hints: [
      'Nửa chu vi chính là tổng của chiều dài và chiều rộng (64 m). Tổng số phần bằng nhau là 3 + 5 = 8 (phần).',
      'Chiều rộng: 64 : 8 × 3 = 24 (m); Chiều dài: 64 − 24 = 40 (m).',
      'Diện tích mảnh đất: 40 × 24 = 960 (m²).',
    ],
    rubricGuide: 'Tìm đúng chiều rộng 24 m, chiều dài 40 m, diện tích 960 m² và đáp số đạt trọn 2,5 điểm.',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_74',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'nang_cao',
    prompt:
      'Một khu đất hình vuông có cạnh dài 3 km dùng để trồng chè và cà phê, biết diện tích trồng cà phê gấp đôi diện tích trồng chè. Diện tích trồng cà phê là: (VBT Bài 175)',
    options: ['3 km²', '6 km²', '9 km²', '4 km²'],
    correct: 'b',
    explanation:
      'Diện tích khu đất hình vuông là: 3 × 3 = 9 (km²). Tổng số phần bằng nhau: 1 + 2 = 3 (phần). Diện tích trồng cà phê là: 9 : 3 × 2 = 6 (km²).',
    hints: [
      'Trước hết tính tổng diện tích khu đất hình vuông cạnh 3 km: S = 3 × 3.',
      'Coi diện tích trồng chè là 1 phần thì diện tích trồng cà phê là 2 phần → tổng 3 phần ứng với 9 km².',
      'Diện tích trồng cà phê là 9 : 3 × 2 = 6 (km²) → chọn đáp án B.',
    ],
    rubricGuide: 'Chọn đúng đáp án B đạt trọn 1 điểm.',
  }),

  // ── BỔ SUNG ĐẦY ĐỦ ÔN TẬP CUỐI NĂM & VBT BÀI 175 TỰ KIỂM TRA (b67, b69–b73) ──
  sgkFill({
    id: 'toan_sgkvbt_hk2_87',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'van_dung',
    prompt:
      'Vận dụng dấu hiệu chia hết cho 2, 3, 5, 9, viết chữ số thích hợp thay cho ô trống □ trong mỗi số sau (SGK tr. 95 – 98 & VBT):',
    steps: [
      {
        label: 'a) 45□ chia hết cho cả 2 và 5 → □ =',
        placeholder: 'Nhập 1 chữ số...',
        accepted: intAccepted(0),
        display: '0',
      },
      {
        label: 'b) 2□4 chia hết cho 9 → □ =',
        placeholder: 'Nhập 1 chữ số...',
        accepted: intAccepted(3),
        display: '3',
      },
      {
        label: 'c) 73□ chia hết cho 5 nhưng không chia hết cho 2 → □ =',
        placeholder: 'Nhập 1 chữ số...',
        accepted: intAccepted(5),
        display: '5',
      },
      {
        label: 'd) 6□0 chia hết cho cả 2, 3, 5 và 9 → □ =',
        placeholder: 'Nhập 1 chữ số...',
        accepted: intAccepted(3),
        display: '3',
      },
    ],
    hints: [
      'Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0; số chia hết cho 5 nhưng không chia hết cho 2 có chữ số tận cùng là 5.',
      'Số chia hết cho 9 có tổng các chữ số chia hết cho 9 (và khi đó cũng chia hết cho 3).',
      '2 + 3 + 4 = 9 chia hết cho 9; 6 + 3 + 0 = 9 chia hết cho 9. Kết quả lần lượt: 0; 3; 5; 3.',
    ],
    rubricGuide: 'Mỗi chữ số đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_88',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b67',
    difficulty: 'co_ban',
    prompt: 'Trong các số 2 340; 1 575; 4 218; 6 025, số nào chia hết cho cả 2, 3, 5 và 9? (SGK tr. 161)',
    options: ['2 340', '1 575', '4 218', '6 025'],
    correct: 'a',
    explanation:
      'Số chia hết cho cả 2 và 5 phải có chữ số tận cùng là 0 → chỉ có 2 340. Kiểm tra tổng các chữ số: 2 + 3 + 4 + 0 = 9 chia hết cho cả 3 và 9.',
    hints: [
      'Số chia hết cho cả 2 và 5 phải tận cùng bằng chữ số 0.',
      'Trong bốn số đã cho, chỉ có 2 340 tận cùng bằng 0.',
      'Tổng chữ số 2 + 3 + 4 + 0 = 9 chia hết cho 9 và 3 → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_89',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b69',
    difficulty: 'co_ban',
    prompt:
      'Quan sát tia số từ 0 đến 2 (mỗi đoạn đơn vị chia thành 5 phần bằng nhau). Viết phân số thích hợp ứng với mỗi điểm A, B, C, D (viết dạng a/b, ví dụ: 1/5) (SGK tr. 166):',
    image: 'sgk_tia_so_on_tap_phan_so.svg',
    imageCaption: 'Tia số từ 0 đến 2 chia mỗi đoạn đơn vị thành 5 phần bằng nhau (SGK Toán 4)',
    steps: [
      {
        label: 'a) Phân số tại điểm A:',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(2, 5)),
        display: '2/5',
      },
      {
        label: 'b) Phân số tại điểm B:',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(4, 5)),
        display: '4/5',
      },
      {
        label: 'c) Phân số tại điểm C:',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(6, 5)),
        display: '6/5',
      },
      {
        label: 'd) Phân số tại điểm D:',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(9, 5)),
        display: '9/5',
      },
    ],
    hints: [
      'Mỗi khoảng chia nhỏ trên tia số ứng với 1/5 đơn vị (vạch 1 ứng với 5/5).',
      'Đếm số khoảng chia từ 0 đến từng điểm: A là 2 khoảng, B là 4 khoảng, C là 6 khoảng, D là 9 khoảng.',
      'Kết quả lần lượt là: 2/5; 4/5; 6/5; 9/5.',
    ],
    rubricGuide: 'Mỗi điểm viết đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkTf({
    id: 'toan_sgkvbt_hk2_90',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b69',
    difficulty: 'van_dung',
    prompt: 'Chọn Đúng (Đ) hoặc Sai (S) cho mỗi khẳng định về phân số sau (SGK tr. 166 – 167):',
    items: [
      {
        text: '5/7 > 5/9',
        isTrue: true,
        explanation: 'Hai phân số có cùng tử số, phân số nào có mẫu số bé hơn thì lớn hơn (7 < 9 nên 5/7 > 5/9).',
      },
      {
        text: '13/12 < 1',
        isTrue: false,
        explanation: 'Phân số 13/12 có tử số lớn hơn mẫu số (13 > 12) nên 13/12 > 1.',
      },
      {
        text: '12/16 = 3/4',
        isTrue: true,
        explanation: 'Chia cả tử số và mẫu số của 12/16 cho 4 ta được phân số tối giản 3/4.',
      },
      {
        text: 'Trong các phân số 4/5; 7/7; 9/8, phân số lớn nhất là 9/8.',
        isTrue: true,
        explanation: '4/5 < 1; 7/7 = 1; 9/8 > 1 nên 9/8 là phân số lớn nhất.',
      },
    ],
    hints: [
      'So sánh với 1: tử < mẫu thì < 1; tử = mẫu thì = 1; tử > mẫu thì > 1.',
      'So sánh hai phân số cùng tử số: mẫu số càng bé thì phân số càng lớn.',
      'Đáp án lần lượt là: a) Đúng, b) Sai, c) Đúng, d) Đúng.',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_91',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b70',
    difficulty: 'van_dung',
    prompt:
      'Tính giá trị các biểu thức phân số sau và viết kết quả tối giản (viết dạng a/b hoặc số tự nhiên) (VBT Bài 175 — Tự kiểm tra):',
    steps: [
      {
        label: 'a) 9/16 − 3/8 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(3, 16)),
        display: '3/16',
      },
      {
        label: 'b) 5/9 × 3/8 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(5, 24)),
        display: '5/24',
      },
      {
        label: 'c) 5/6 + 9/12 : 18/5 =',
        placeholder: 'Nhập phân số...',
        accepted: fracAccepted(frac(25, 24)),
        display: '25/24',
      },
      {
        label: 'd) 1/2 : 1/2 : 1/2 =',
        placeholder: 'Nhập số hoặc phân số...',
        accepted: ['2', '2/1'],
        display: '2',
      },
    ],
    hints: [
      'Thực hiện nhân, chia trước; cộng, trừ sau; với phép chia liên tiếp thì tính từ trái sang phải.',
      'a) 9/16 − 6/16 = 3/16; b) (5 × 3)/(9 × 8) = 15/72 = 5/24.',
      'c) 9/12 : 18/5 = 3/4 × 5/18 = 5/24 → 5/6 + 5/24 = 20/24 + 5/24 = 25/24; d) (1/2 : 1/2) : 1/2 = 1 : 1/2 = 2.',
    ],
    rubricGuide: 'Mỗi phép tính đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_92',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    prompt: 'Viết số thích hợp vào chỗ chấm khi đổi các đơn vị đo diện tích sau (SGK tr. 100 & tr. 172):',
    steps: [
      {
        label: 'a) 3 km² = ... m²',
        placeholder: 'Nhập số...',
        accepted: intAccepted(3000000),
        display: '3 000 000',
      },
      {
        label: 'b) 5 000 000 m² = ... km²',
        placeholder: 'Nhập số...',
        accepted: intAccepted(5),
        display: '5',
      },
      {
        label: 'c) 2 m² 35 dm² = ... dm²',
        placeholder: 'Nhập số...',
        accepted: intAccepted(235),
        display: '235',
      },
      {
        label: 'd) 4 dm² 8 cm² = ... cm²',
        placeholder: 'Nhập số...',
        accepted: intAccepted(408),
        display: '408',
      },
    ],
    hints: [
      'Ghi nhớ: 1 km² = 1 000 000 m²; 1 m² = 100 dm²; 1 dm² = 100 cm².',
      '2 m² 35 dm² = 200 dm² + 35 dm² = 235 dm²; 4 dm² 8 cm² = 400 cm² + 8 cm² = 408 cm².',
      'Kết quả lần lượt là: 3 000 000; 5; 235; 408.',
    ],
    rubricGuide: 'Mỗi ô đổi đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_93',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b71',
    difficulty: 'co_ban',
    prompt: 'Số đo thích hợp chỉ chiều rộng nền một phòng học lớp 4 là: (VBT Bài 175 — Tự kiểm tra)',
    options: ['5 mm', '5 cm', '5 dm', '5 m'],
    correct: 'd',
    explanation:
      'Chiều rộng thực tế của một phòng học tiêu chuẩn vào khoảng 5 m (các số đo 5 mm, 5 cm, 5 dm đều quá nhỏ).',
    hints: [
      'Liên hệ thực tế với độ dài thước kẻ và kích thước lớp học của em.',
      '5 dm chỉ bằng 50 cm (chưa tới một bước chân); chiều rộng phòng học đo bằng mét.',
      'Đáp án đúng là 5 m → chọn đáp án D.',
    ],
    rubricGuide: 'Chọn đúng đáp án D đạt trọn 1 điểm.',
  }),

  sgkFill({
    id: 'toan_sgkvbt_hk2_94',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b72',
    difficulty: 'van_dung',
    prompt:
      'Số cây xanh lớp 4A trồng được trong 3 ngày đầu tuần là: Thứ Hai 28 cây, Thứ Ba 35 cây, Thứ Tư 33 cây. Điền số thích hợp vào chỗ chấm (SGK tr. 164):',
    steps: [
      {
        label: 'a) Tổng số cây lớp 4A trồng trong 3 ngày (cây):',
        placeholder: 'Nhập tổng...',
        accepted: intAccepted(96),
        display: '96',
      },
      {
        label: 'b) Trung bình mỗi ngày trong 3 ngày đó trồng được (cây):',
        placeholder: 'Nhập trung bình...',
        accepted: intAccepted(32),
        display: '32',
      },
      {
        label: 'c) Ngày trồng nhiều nhất hơn ngày trồng ít nhất (cây):',
        placeholder: 'Nhập hiệu...',
        accepted: intAccepted(7),
        display: '7',
      },
      {
        label: 'd) Nếu Thứ Năm trồng thêm 36 cây thì trung bình 4 ngày (cây):',
        placeholder: 'Nhập trung bình...',
        accepted: intAccepted(33),
        display: '33',
      },
    ],
    hints: [
      'Tổng 3 ngày: 28 + 35 + 33 = 96 (cây); Trung bình 3 ngày: 96 : 3 = 32 (cây).',
      'Hiệu ngày nhiều nhất và ít nhất: 35 − 28 = 7 (cây).',
      'Tổng 4 ngày: 96 + 36 = 132 (cây) → Trung bình 4 ngày: 132 : 4 = 33 (cây).',
    ],
    rubricGuide: 'Mỗi ý đúng đạt 0,5 điểm (tổng 2 điểm).',
  }),

  sgkMc({
    id: 'toan_sgkvbt_hk2_95',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b72',
    difficulty: 'co_ban',
    prompt:
      'Một vòng quay may mắn được chia thành 4 phần bằng nhau, trong đó có 2 phần tô màu xanh, 1 phần tô màu vàng và 1 phần tô màu đỏ. Khi quay 1 lần, kim có khả năng dừng lại ở màu nào nhiều nhất? (SGK Toán 4)',
    options: ['Màu xanh', 'Màu vàng', 'Màu đỏ', 'Ba màu có khả năng như nhau'],
    correct: 'a',
    explanation:
      'Màu xanh chiếm 2/4 vòng quay, còn màu vàng và màu đỏ mỗi màu chỉ chiếm 1/4 vòng quay nên kim có khả năng dừng lại ở màu xanh nhiều nhất.',
    hints: [
      'So sánh số phần bằng nhau của từng màu trên vòng quay.',
      'Màu xanh có 2 phần, màu vàng có 1 phần, màu đỏ có 1 phần.',
      'Màu chiếm nhiều phần nhất có khả năng xuất hiện nhiều nhất → chọn đáp án A.',
    ],
    rubricGuide: 'Chọn đúng đáp án A đạt trọn 1 điểm.',
  }),

  sgkWordProblem({
    id: 'toan_sgkvbt_hk2_96',
    topicId: 'toan_hk2_cd13',
    lessonId: 'toan_hk2_b73',
    difficulty: 'van_dung',
    prompt: 'Giải bài toán "Tìm hai số khi biết tổng và tỉ số" (SGK tr. 148 & tr. 176):',
    problemText:
      'Một cửa hàng bán gạo nếp và gạo tẻ được tất cả 120 kg, trong đó số gạo nếp bằng 2/3 số gạo tẻ. Hỏi cửa hàng đã bán được bao nhiêu ki-lô-gam gạo mỗi loại?',
    steps: [
      {
        stepTitle: 'Bước 1: Tìm tổng số phần bằng nhau',
        statementOptions: [
          'Theo sơ đồ, tổng số phần bằng nhau là:',
          'Theo sơ đồ, hiệu số phần bằng nhau là:',
          'Tỉ số giữa gạo nếp và gạo tẻ là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['2 + 3', '3 + 2'],
        displayExpression: '2 + 3',
        acceptedResults: intAccepted(5),
        displayResult: '5',
        unit: 'phần',
      },
      {
        stepTitle: 'Bước 2: Tìm số ki-lô-gam gạo nếp đã bán',
        statementOptions: [
          'Số ki-lô-gam gạo nếp cửa hàng đã bán là:',
          'Số ki-lô-gam gạo tẻ cửa hàng đã bán là:',
          'Hiệu số gạo tẻ và gạo nếp là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['120 : 5 × 2', '120 : 5 * 2', '120 : 5 x 2', '24 × 2', '24 * 2', '24 x 2'],
        displayExpression: '120 : 5 × 2',
        acceptedResults: intAccepted(48),
        displayResult: '48',
        unit: 'kg',
      },
      {
        stepTitle: 'Bước 3: Tìm số ki-lô-gam gạo tẻ đã bán',
        statementOptions: [
          'Số ki-lô-gam gạo tẻ cửa hàng đã bán là:',
          'Số ki-lô-gam gạo nếp cửa hàng đã bán là:',
          'Tổng số gạo cửa hàng đã bán là:',
        ],
        correctStatementIndex: 0,
        acceptedExpressions: ['120 - 48', '120 − 48', '120 : 5 × 3', '24 × 3'],
        displayExpression: '120 − 48',
        acceptedResults: intAccepted(72),
        displayResult: '72',
        unit: 'kg',
      },
    ],
    acceptedFinalAnswers: [
      'Gạo nếp 48 kg, gạo tẻ 72 kg',
      '48 kg gạo nếp, 72 kg gạo tẻ',
      '48 kg và 72 kg',
      '48 và 72',
    ],
    displayFinalAnswer: 'Gạo nếp 48 kg, gạo tẻ 72 kg',
    finalAnswerUnit: '',
    points: 2.5,
    hints: [
      'Coi số gạo nếp là 2 phần thì số gạo tẻ là 3 phần → tổng số phần bằng nhau: 2 + 3 = 5 (phần).',
      'Giá trị 1 phần là 120 : 5 = 24 (kg) → gạo nếp: 24 × 2 = 48 (kg).',
      'Số gạo tẻ: 120 − 48 = 72 (kg). Đáp số: Gạo nếp 48 kg, gạo tẻ 72 kg.',
    ],
    rubricGuide: 'Tìm đúng 5 phần, 48 kg gạo nếp, 72 kg gạo tẻ và đáp số đạt trọn 2,5 điểm.',
  }),
];
