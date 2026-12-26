import { Question } from '../../types/curriculum';
import { iqFill, iqIntAccepted } from './toanIqHelpers';

const L1 = 'toan_iq_cd12_b1_36';

/**
 * Chuyên đề 12: Phép chia – Số dư — Phần B, Tập 1: Bài 1 → Bài 36 (tr. 9–11, 14–20)
 * Nguồn: Tuyển tập 24 chuyên đề bồi dưỡng Toán lớp 4 – Cô Trang (ToánIQ.com).
 */
export const TOAN_IQ_CD12_PART2_QUESTIONS: Question[] = [
  iqFill({
    id: 'toan_iq_cd12_b1',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 1 (tr. 9, 14)',
    difficulty: 'co_ban',
    prompt: 'Bài 1: Có 98 người muốn qua sông, mỗi chuyến đò chỉ chở được 9 người kể cả bác lái đò. Hỏi bác lái đò cần chở ít nhất bao nhiêu chuyến?',
    expression: 'Mỗi chuyến chở: 9 − 1 = 8 (người);  98 : 8 = 12 dư 2',
    steps: [{ label: 'Số chuyến ít nhất (chuyến)', placeholder: 'Nhập số', displayAnswer: '13', acceptedAnswers: iqIntAccepted(13, 'chuyến') }],
    hints: {
      step1: 'Không tính bác lái đò, mỗi chuyến chở 9 − 1 = 8 người.',
      step2: '98 : 8 = 12 (chuyến) dư 2 người; 2 người cũng cần thêm 1 chuyến.',
      step3: 'Số chuyến ít nhất là 12 + 1 = 13 (chuyến).',
    },
    rubricGuide: 'Mỗi chuyến chở số khách là: 9 − 1 = 8 (người).\n98 : 8 = 12 (chuyến) dư 2 người ⇒ cần thêm 1 chuyến.\nSố chuyến ít nhất: 12 + 1 = 13 (chuyến).\nĐáp số: 13 chuyến.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b2',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 2 (tr. 9, 14)',
    difficulty: 'co_ban',
    prompt: 'Bài 2: Một đoàn 45 khách đi tham quan bằng ô tô, mỗi xe chở được 7 người kể cả bác lái xe. Hỏi cần ít nhất bao nhiêu xe để chở hết đoàn?',
    expression: 'Mỗi xe chở: 7 − 1 = 6 (khách);  45 : 6 = 7 dư 3',
    steps: [{ label: 'Số xe ít nhất (xe)', placeholder: 'Nhập số', displayAnswer: '8', acceptedAnswers: iqIntAccepted(8, 'xe') }],
    hints: {
      step1: 'Trừ bác lái xe, mỗi xe chở 7 − 1 = 6 khách.',
      step2: '45 : 6 = 7 (xe) dư 3 khách ⇒ cần thêm 1 xe.',
      step3: 'Số xe ít nhất là 7 + 1 = 8 (xe).',
    },
    rubricGuide: 'Mỗi xe chở số khách là: 7 − 1 = 6 (người).\n45 : 6 = 7 (xe) dư 3 người ⇒ cần thêm 1 xe.\nSố xe ít nhất: 7 + 1 = 8 (xe).\nĐáp số: 8 xe.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b3',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 3 (tr. 9, 14)',
    difficulty: 'co_ban',
    prompt: 'Bài 3: Xếp 307 945 chiếc cốc thủy tinh vào các hộp, mỗi hộp 6 chiếc. Hỏi có thể xếp được vào nhiều nhất bao nhiêu hộp?',
    expression: '307 945 : 6 = 51 324 dư 1',
    steps: [{ label: 'Số hộp xếp được nhiều nhất (hộp)', placeholder: 'Nhập số', displayAnswer: '51324', acceptedAnswers: iqIntAccepted(51324, 'hộp') }],
    hints: {
      step1: 'Chia 307 945 cho 6.',
      step2: '307 945 : 6 = 51 324 dư 1 chiếc cốc.',
      step3: 'Đáp số: 51 324 hộp.',
    },
    rubricGuide: '307 945 : 6 = 51 324 (hộp) dư 1 chiếc cốc.\nVậy xếp được nhiều nhất 51 324 hộp.\nĐáp số: 51 324 hộp.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b4',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 4 (tr. 9, 14)',
    difficulty: 'co_ban',
    prompt: 'Bài 4: Xếp 1700 gói mì vào các thùng, mỗi thùng 30 gói. Hỏi xếp được nhiều nhất bao nhiêu thùng và còn thừa bao nhiêu gói mì?',
    expression: '1700 : 30 = 56 dư 20',
    steps: [
      { label: 'Số thùng xếp được nhiều nhất (thùng)', placeholder: 'Nhập số', displayAnswer: '56', acceptedAnswers: iqIntAccepted(56, 'thùng') },
      { label: 'Số gói mì còn thừa (gói)', placeholder: 'Nhập số', displayAnswer: '20', acceptedAnswers: iqIntAccepted(20, 'gói') },
    ],
    hints: {
      step1: 'Thực hiện phép chia 1700 : 30.',
      step2: '1700 = 30 × 56 + 20.',
      step3: '56 thùng, thừa 20 gói mì.',
    },
    rubricGuide: '1700 : 30 = 56 (thùng) dư 20 gói mì.\nĐáp số: 56 thùng, thừa 20 gói mì.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b5',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 5 (tr. 9, 15)',
    difficulty: 'van_dung',
    prompt: 'Bài 5: Tìm thương của một phép chia, biết thương bằng 1/5 số bị chia và gấp 4 lần số chia.',
    expression: 'Thương = 1/5 số bị chia ⇒ Số chia = 5;  Thương = 4 × Số chia',
    steps: [{ label: 'Thương của phép chia là', placeholder: 'Nhập số', displayAnswer: '20', acceptedAnswers: iqIntAccepted(20) }],
    hints: {
      step1: 'Thương bằng 1/5 số bị chia nên số bị chia gấp 5 lần thương ⇒ số chia bằng 5.',
      step2: 'Thương gấp 4 lần số chia nên thương = 4 × 5.',
      step3: 'Đáp số: 20.',
    },
    rubricGuide: 'Thương bằng 1/5 số bị chia nên số chia là 5.\nThương gấp 4 lần số chia nên thương là: 5 × 4 = 20 (hoặc số bị chia gấp số chia: 4 : 1/5 = 20 lần).\nĐáp số: 20.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b6',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 6 (tr. 9, 15)',
    difficulty: 'co_ban',
    prompt: 'Bài 6: Cần chuyển 34 tấn 6 tạ hàng bằng ô tô, mỗi chuyến chở được 860 kg. Hỏi cần ít nhất bao nhiêu chuyến xe để chở hết số hàng đó?',
    expression: '34 tấn 6 tạ = 34 600 kg;  34 600 : 860 = 40 dư 200',
    steps: [{ label: 'Số chuyến ô tô ít nhất (chuyến)', placeholder: 'Nhập số', displayAnswer: '41', acceptedAnswers: iqIntAccepted(41, 'chuyến') }],
    hints: {
      step1: 'Đổi 34 tấn 6 tạ = 34 600 kg.',
      step2: '34 600 : 860 = 40 (chuyến) dư 200 kg ⇒ cần thêm 1 chuyến nữa.',
      step3: 'Số chuyến ít nhất là 40 + 1 = 41 (chuyến).',
    },
    rubricGuide: 'Đổi: 34 tấn 6 tạ = 34 600 kg.\n34 600 : 860 = 40 (chuyến) dư 200 kg.\nCần thêm 1 chuyến để chở 200 kg nên số chuyến ít nhất là: 40 + 1 = 41 (chuyến).\nĐáp số: 41 chuyến.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b7',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 7 (tr. 9, 15)',
    difficulty: 'van_dung',
    prompt: 'Bài 7: Một phép chia hết có thương bằng 25. Nếu tăng thương lên 6 đơn vị thì số bị chia tăng 966 đơn vị. Tìm số bị chia.',
    expression: 'Số chia = 966 : 6;  Số bị chia = 25 × Số chia',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '4025', acceptedAnswers: iqIntAccepted(4025) }],
    hints: {
      step1: 'Tăng thương 6 đơn vị làm số bị chia tăng 6 lần số chia ⇒ Số chia = 966 : 6 = 161.',
      step2: 'Số bị chia = 25 × 161.',
      step3: 'Đáp số: 4025.',
    },
    rubricGuide: 'Số chia là: 966 : 6 = 161.\nSố bị chia là: 25 × 161 = 4025.\nĐáp số: 4025.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b8',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 8 (tr. 9, 15)',
    difficulty: 'co_ban',
    prompt: 'Bài 8: Một phép chia có số chia là số chẵn lớn nhất có 1 chữ số, thương là số lẻ nhỏ nhất có 3 chữ số khác nhau và số dư là số dư lớn nhất có thể. Tìm số bị chia.',
    expression: 'Số chia = 8;  Thương = 103;  Số dư = 7',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '831', acceptedAnswers: iqIntAccepted(831) }],
    hints: {
      step1: 'Số chia = 8; thương = 103; số dư lớn nhất = 7.',
      step2: 'Tính 103 × 8 + 7.',
      step3: 'Đáp số: 831.',
    },
    rubricGuide: 'Số chia là 8; thương là 103; số dư là 7.\nSố bị chia là: 103 × 8 + 7 = 831.\nĐáp số: 831.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b9',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 9 (tr. 9, 16)',
    difficulty: 'van_dung',
    prompt: 'Bài 9: Phép chia hai số tự nhiên có số bị chia là 194, thương bằng 12 và số dư là số dư lớn nhất có thể. Tìm số dư và số chia.',
    expression: '194 = 12 × p + (p − 1) = 13 × p − 1',
    steps: [
      { label: 'Số dư là', placeholder: 'Nhập số', displayAnswer: '14', acceptedAnswers: iqIntAccepted(14) },
      { label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '15', acceptedAnswers: iqIntAccepted(15) },
    ],
    hints: {
      step1: 'Thêm 1 vào số bị chia để thành phép chia hết: 194 + 1 = 195; thương tăng thành 12 + 1 = 13.',
      step2: 'Số chia = 195 : 13 = 15.',
      step3: 'Số dư = 15 − 1 = 14.',
    },
    rubricGuide: 'Gọi số chia là p thì số dư là p − 1 ⇒ 12 × p + p − 1 = 194 ⇒ 13 × p = 195 ⇒ p = 15.\nSố chia là 15; số dư là 14.\nĐáp số: Số dư 14; số chia 15.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b10',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 10 (tr. 9, 16)',
    difficulty: 'co_ban',
    prompt: 'Bài 10: Tìm số bị chia biết số chia là số chẵn lớn nhất có 1 chữ số, thương là số nhỏ nhất có 3 chữ số khác nhau và số dư là số dư lớn nhất có thể.',
    expression: 'Số chia = 8;  Thương = 102;  Số dư = 7',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '823', acceptedAnswers: iqIntAccepted(823) }],
    hints: {
      step1: 'Số chia = 8; thương = 102; số dư = 7.',
      step2: 'Tính 102 × 8 + 7.',
      step3: 'Đáp số: 823.',
    },
    rubricGuide: 'Số chia là 8; thương là 102; số dư là 7.\nSố bị chia là: 102 × 8 + 7 = 823.\nĐáp số: 823.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b11',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 11 (tr. 9, 16)',
    difficulty: 'co_ban',
    prompt: 'Bài 11: Tìm số bị chia biết số chia là số lớn nhất có 1 chữ số, thương là số lẻ nhỏ nhất có 3 chữ số khác nhau và số dư là số dư lớn nhất có thể.',
    expression: 'Số chia = 9;  Thương = 103;  Số dư = 8',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '935', acceptedAnswers: iqIntAccepted(935) }],
    hints: {
      step1: 'Số chia = 9; thương = 103; số dư = 8.',
      step2: 'Tính 103 × 9 + 8.',
      step3: 'Đáp số: 935.',
    },
    rubricGuide: 'Số chia là 9; thương là 103; số dư là 8.\nSố bị chia là: 103 × 9 + 8 = 935.\nĐáp số: 935.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b12',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 12 (tr. 9, 16–17)',
    difficulty: 'co_ban',
    prompt: 'Bài 12: Bác Loan thu hoạch được 287 kg thóc tẻ và 140 kg thóc nếp, rồi chia đều vào các bao, mỗi bao 7 kg. Hỏi bác Loan đựng được bao nhiêu bao?',
    expression: '(287 + 140) : 7',
    steps: [{ label: 'Số bao bác Loan đã đựng (bao)', placeholder: 'Nhập số', displayAnswer: '61', acceptedAnswers: iqIntAccepted(61, 'bao') }],
    hints: {
      step1: 'Tổng số thóc: 287 + 140 = 427 (kg).',
      step2: 'Số bao: 427 : 7.',
      step3: 'Đáp số: 61 bao.',
    },
    rubricGuide: 'Tổng số thóc: 287 + 140 = 427 (kg).\nSố bao đã đựng: 427 : 7 = 61 (bao).\nĐáp số: 61 bao.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b13',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 13 (tr. 9, 17)',
    difficulty: 'co_ban',
    prompt: 'Bài 13: Chia đều 1288 lít dầu vào 8 thùng. Hỏi mỗi thùng chứa bao nhiêu lít dầu?',
    expression: '1288 : 8',
    steps: [{ label: 'Mỗi thùng chứa (lít)', placeholder: 'Nhập số', displayAnswer: '161', acceptedAnswers: iqIntAccepted(161, 'lít') }],
    hints: {
      step1: 'Lấy tổng số lít dầu chia cho 8 thùng.',
      step2: 'Tính 1288 : 8.',
      step3: 'Đáp số: 161 lít.',
    },
    rubricGuide: 'Mỗi thùng chứa số lít dầu là: 1288 : 8 = 161 (lít).\nĐáp số: 161 lít.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b14',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 14 (tr. 9, 17)',
    difficulty: 'co_ban',
    prompt: 'Bài 14: Tìm số bị chia nhỏ nhất trong phép chia có thương bằng 123 và số chia bằng 6.',
    expression: 'Số bị chia nhỏ nhất khi số dư = 0 ⇒ 123 × 6',
    steps: [{ label: 'Số bị chia nhỏ nhất là', placeholder: 'Nhập số', displayAnswer: '738', acceptedAnswers: iqIntAccepted(738) }],
    hints: {
      step1: 'Số bị chia nhỏ nhất ứng với phép chia hết (số dư bằng 0).',
      step2: 'Tính 123 × 6.',
      step3: 'Đáp số: 738.',
    },
    rubricGuide: 'Số bị chia nhỏ nhất (dư 0) là: 123 × 6 = 738.\nĐáp số: 738.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b15',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 15 (tr. 10, 17)',
    difficulty: 'van_dung',
    prompt: 'Bài 15: Một phép chia hết có thương bằng 8. Nếu giảm thương xuống 4 đơn vị thì số bị chia giảm 600 đơn vị. Tìm số bị chia.',
    expression: 'Số chia = 600 : 4;  Số bị chia = 8 × Số chia',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '1200', acceptedAnswers: iqIntAccepted(1200) }],
    hints: {
      step1: 'Số chia = 600 : 4 = 150.',
      step2: 'Số bị chia = 8 × 150.',
      step3: 'Đáp số: 1200.',
    },
    rubricGuide: 'Số chia là: 600 : 4 = 150.\nSố bị chia là: 8 × 150 = 1200.\nĐáp số: 1200.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b16',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 16 (tr. 10, 17)',
    difficulty: 'co_ban',
    prompt: 'Bài 16: Trong các số 75; 127; 140; 155; 158; 1434; 1965; 3402; 3504; 5645; 8907, hãy liệt kê các số chia hết cho 3 theo thứ tự tăng dần (ngăn cách bởi dấu chấm phẩy).',
    expression: 'Số chia hết cho 3 có tổng các chữ số chia hết cho 3',
    steps: [
      {
        label: 'Các số chia hết cho 3 là',
        placeholder: 'VD: 75; 1434; ...',
        displayAnswer: '75; 1434; 1965; 3402; 3504; 8907',
        acceptedAnswers: [
          '75; 1434; 1965; 3402; 3504; 8907',
          '75, 1434, 1965, 3402, 3504, 8907',
          '75;1434;1965;3402;3504;8907',
        ],
      },
    ],
    hints: {
      step1: 'Tính tổng các chữ số của từng số rồi kiểm tra xem có chia hết cho 3 không.',
      step2: '75 (12), 1434 (12), 1965 (21), 3402 (9), 3504 (12), 8907 (24) đều chia hết cho 3.',
      step3: '75; 1434; 1965; 3402; 3504; 8907.',
    },
    rubricGuide: 'Các số có tổng các chữ số chia hết cho 3 là: 75; 1434; 1965; 3402; 3504; 8907 (gồm 6 số).',
  }),

  iqFill({
    id: 'toan_iq_cd12_b17',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 17 (tr. 10, 17)',
    difficulty: 'co_ban',
    prompt: 'Bài 17: Tìm số bị chia trong phép chia có số chia là 12, thương là 33 và số dư là số dư lớn nhất có thể.',
    expression: 'Số dư = 11;  Số bị chia = 33 × 12 + 11',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '407', acceptedAnswers: iqIntAccepted(407) }],
    hints: {
      step1: 'Số dư lớn nhất là 12 − 1 = 11.',
      step2: 'Tính 33 × 12 + 11.',
      step3: 'Đáp số: 407.',
    },
    rubricGuide: 'Số dư là 11.\nSố bị chia là: 33 × 12 + 11 = 407.\nĐáp số: 407.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b18',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 18 (tr. 10, 17)',
    difficulty: 'van_dung',
    prompt: 'Bài 18: Một phép chia hết có thương bằng 12. Nếu tăng thương lên 5 đơn vị thì số bị chia tăng 665 đơn vị. Tìm số bị chia.',
    expression: 'Số chia = 665 : 5;  Số bị chia = 12 × Số chia',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '1596', acceptedAnswers: iqIntAccepted(1596) }],
    hints: {
      step1: 'Số chia = 665 : 5 = 133.',
      step2: 'Số bị chia = 12 × 133.',
      step3: 'Đáp số: 1596.',
    },
    rubricGuide: 'Số chia là: 665 : 5 = 133.\nSố bị chia là: 12 × 133 = 1596.\nĐáp số: 1596.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b19',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 19 (tr. 10, 17)',
    difficulty: 'co_ban',
    prompt: 'Bài 19: Tìm số dư trong phép chia 5885 : 24.',
    expression: '5885 : 24 = 245 dư ?',
    steps: [{ label: 'Số dư là', placeholder: 'Nhập số dư', displayAnswer: '5', acceptedAnswers: iqIntAccepted(5) }],
    hints: {
      step1: 'Thực hiện phép chia 5885 : 24.',
      step2: '24 × 245 = 5880 ⇒ 5885 − 5880 = 5.',
      step3: 'Đáp số: 5.',
    },
    rubricGuide: '5885 : 24 = 245 dư 5.\nĐáp số: 5.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b20',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 20 (tr. 10, 18)',
    difficulty: 'co_ban',
    prompt: 'Bài 20: Tìm thương của phép chia số tròn trăm lớn nhất có 4 chữ số cho 30.',
    expression: '9900 : 30',
    steps: [{ label: 'Thương là', placeholder: 'Nhập số', displayAnswer: '330', acceptedAnswers: iqIntAccepted(330) }],
    hints: {
      step1: 'Số tròn trăm lớn nhất có 4 chữ số là 9900.',
      step2: 'Tính 9900 : 30.',
      step3: 'Đáp số: 330.',
    },
    rubricGuide: 'Số tròn trăm lớn nhất có 4 chữ số là 9900.\nThương là: 9900 : 30 = 330.\nĐáp số: 330.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b21',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 21 (tr. 10, 18)',
    difficulty: 'co_ban',
    prompt: 'Bài 21: Phép chia số 97 035 cho 25 có số dư là bao nhiêu?',
    expression: '97 035 : 25 = 3881 dư ?',
    steps: [{ label: 'Số dư là', placeholder: 'Nhập số dư', displayAnswer: '10', acceptedAnswers: iqIntAccepted(10) }],
    hints: {
      step1: 'Vì 100 chia hết cho 25 nên chỉ cần tìm số dư của 35 khi chia cho 25.',
      step2: '35 : 25 = 1 dư 10 (hoặc 97 035 : 25 = 3881 dư 10).',
      step3: 'Đáp số: 10.',
    },
    rubricGuide: '97 035 : 25 = 3881 dư 10.\nĐáp số: 10.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b22',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 22 (tr. 10, 18)',
    difficulty: 'co_ban',
    prompt: 'Bài 22: Tìm số bị chia của một phép chia biết số chia là 23, thương là 127 và số dư là số dư lớn nhất có thể.',
    expression: 'Số dư = 22;  Số bị chia = 127 × 23 + 22',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '2943', acceptedAnswers: iqIntAccepted(2943) }],
    hints: {
      step1: 'Số dư lớn nhất là 23 − 1 = 22.',
      step2: 'Tính 127 × 23 + 22.',
      step3: 'Đáp số: 2943.',
    },
    rubricGuide: 'Số dư là 22.\nSố bị chia là: 127 × 23 + 22 = 2943.\nĐáp số: 2943.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b23',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 23 (tr. 10, 18)',
    difficulty: 'co_ban',
    prompt: 'Bài 23: Giá mỗi chiếc áo phông là 375 000 đồng. Với 5 625 000 đồng có thể mua được bao nhiêu chiếc áo phông?',
    expression: '5 625 000 : 375 000',
    steps: [{ label: 'Số áo phông mua được (cái)', placeholder: 'Nhập số', displayAnswer: '15', acceptedAnswers: iqIntAccepted(15, 'cái') }],
    hints: {
      step1: 'Bỏ cùng 3 chữ số 0 ở tận cùng: 5625 : 375.',
      step2: 'Tính 5625 : 375.',
      step3: 'Đáp số: 15 cái.',
    },
    rubricGuide: 'Số áo phông mua được là: 5 625 000 : 375 000 = 15 (cái).\nĐáp số: 15 cái.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b24',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 24 (tr. 10, 18)',
    difficulty: 'co_ban',
    prompt: 'Bài 24: Mỗi sọt cam chứa được 178 quả. Hỏi cần bao nhiêu sọt để chứa hết 2848 quả cam?',
    expression: '2848 : 178',
    steps: [{ label: 'Số sọt cam cần dùng (sọt)', placeholder: 'Nhập số', displayAnswer: '16', acceptedAnswers: iqIntAccepted(16, 'sọt') }],
    hints: {
      step1: 'Lấy tổng số cam chia cho số cam trong mỗi sọt.',
      step2: 'Tính 2848 : 178.',
      step3: 'Đáp số: 16 sọt.',
    },
    rubricGuide: 'Số sọt cần là: 2848 : 178 = 16 (sọt).\nĐáp số: 16 sọt.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b25',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 25 (tr. 10, 18)',
    difficulty: 'co_ban',
    prompt: 'Bài 25: Mỗi thùng có 225 quyển vở. Hỏi 3375 quyển vở đóng được bao nhiêu thùng như vậy?',
    expression: '3375 : 225',
    steps: [{ label: 'Số thùng đóng được (thùng)', placeholder: 'Nhập số', displayAnswer: '15', acceptedAnswers: iqIntAccepted(15, 'thùng') }],
    hints: {
      step1: 'Thực hiện phép chia 3375 : 225.',
      step2: '225 × 10 = 2250; 3375 − 2250 = 1125 = 225 × 5.',
      step3: 'Đáp số: 15 thùng.',
    },
    rubricGuide: 'Số thùng vở đóng được là: 3375 : 225 = 15 (thùng).\nĐáp số: 15 thùng.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b26',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 26 (tr. 10, 18–19)',
    difficulty: 'co_ban',
    prompt: 'Bài 26: Tìm thương của 75 582 và số tự nhiên nhỏ nhất có 3 chữ số khác nhau.',
    expression: '75 582 : 102',
    steps: [{ label: 'Thương là', placeholder: 'Nhập số', displayAnswer: '741', acceptedAnswers: iqIntAccepted(741) }],
    hints: {
      step1: 'Số tự nhiên nhỏ nhất có 3 chữ số khác nhau là 102.',
      step2: 'Tính 75 582 : 102.',
      step3: 'Đáp số: 741.',
    },
    rubricGuide: 'Số tự nhiên nhỏ nhất có 3 chữ số khác nhau là 102.\nThương là: 75 582 : 102 = 741.\nĐáp số: 741.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b27',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 27 (tr. 10, 19)',
    difficulty: 'nang_cao',
    prompt: 'Bài 27: Khi chia số tự nhiên A cho 48 thì dư 29; còn khi chia A cho 24 thì được thương bằng 37 và còn dư. Tìm số A.',
    expression: 'A chia 48 dư 29 ⇒ A chia 24 dư (29 − 24) = 5',
    steps: [{ label: 'Số tự nhiên A là', placeholder: 'Nhập số', displayAnswer: '893', acceptedAnswers: iqIntAccepted(893) }],
    hints: {
      step1: 'Vì 48 chia hết cho 24 nên A chia 48 dư 29 thì A chia 24 dư 29 − 24 = 5.',
      step2: 'A = 37 × 24 + 5.',
      step3: 'Đáp số: 893 (thử lại: 893 = 18 × 48 + 29).',
    },
    rubricGuide: 'Vì 48 = 24 × 2 nên A chia 48 dư 29 thì A chia 24 dư: 29 − 24 = 5.\nVậy A là: 37 × 24 + 5 = 893.\nĐáp số: 893.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b28',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 28 (tr. 10, 19)',
    difficulty: 'co_ban',
    prompt: 'Bài 28: Tìm số bị chia của phép chia có dư biết số chia là số lẻ nhỏ nhất có hai chữ số khác nhau, thương là số chẵn lớn nhất có ba chữ số và số dư là số dư lớn nhất có thể.',
    expression: 'Số chia = 13;  Thương = 998;  Số dư = 12',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '12986', acceptedAnswers: iqIntAccepted(12986) }],
    hints: {
      step1: 'Số chia là 13 (11 có hai chữ số giống nhau); thương là 998; số dư lớn nhất là 12.',
      step2: 'Tính 998 × 13 + 12.',
      step3: 'Đáp số: 12 986.',
    },
    rubricGuide: 'Số chia là 13; thương là 998; số dư là 12.\nSố bị chia là: 998 × 13 + 12 = 12 986.\nĐáp số: 12 986.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b29',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 29 (tr. 10, 19)',
    difficulty: 'van_dung',
    prompt: 'Bài 29: Cho E = 146 × 321 × 17. Tìm số dư của phép chia E cho 5.',
    expression: 'Chữ số tận cùng của E là tận cùng của 6 × 1 × 7',
    steps: [{ label: 'Số dư của E khi chia cho 5 là', placeholder: 'Nhập số dư', displayAnswer: '2', acceptedAnswers: iqIntAccepted(2) }],
    hints: {
      step1: 'Tìm chữ số tận cùng của E: 6 × 1 × 7 = 42, tận cùng là 2.',
      step2: 'Số có tận cùng là 2 khi chia cho 5 dư 2.',
      step3: 'Đáp số: 2.',
    },
    rubricGuide: 'Tích 146 × 321 × 17 có chữ số tận cùng giống 6 × 1 × 7 = 42 là chữ số 2.\nVậy E chia cho 5 dư 2.\nĐáp số: 2.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b30',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 30 (tr. 10, 19)',
    difficulty: 'co_ban',
    prompt: 'Bài 30: Tìm số dư trong phép chia 15 989 cho 5.',
    expression: '15 989 tận cùng là 9 ⇒ 9 : 5 dư ?',
    steps: [{ label: 'Số dư là', placeholder: 'Nhập số dư', displayAnswer: '4', acceptedAnswers: iqIntAccepted(4) }],
    hints: {
      step1: 'Số chia hết cho 5 gần 15 989 nhất (nhỏ hơn nó) là 15 985.',
      step2: '15 989 − 15 985 = 4.',
      step3: 'Đáp số: 4.',
    },
    rubricGuide: '15 989 có chữ số tận cùng là 9 nên chia cho 5 dư: 9 − 5 = 4.\nĐáp số: 4.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b31',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 31 (tr. 10, 19)',
    difficulty: 'co_ban',
    prompt: 'Bài 31: Một phép chia hết có số bị chia bằng 169 456 và thương bằng 238. Tìm số chia.',
    expression: '169 456 : 238',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '712', acceptedAnswers: iqIntAccepted(712) }],
    hints: {
      step1: 'Số chia = Số bị chia : Thương.',
      step2: 'Tính 169 456 : 238.',
      step3: 'Đáp số: 712.',
    },
    rubricGuide: 'Số chia là: 169 456 : 238 = 712.\nĐáp số: 712.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b32',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 32 (tr. 10, 19)',
    difficulty: 'co_ban',
    prompt: 'Bài 32: Một phép chia có số bị chia bằng 74 620 và số chia bằng 205. Tìm thương của phép chia đó.',
    expression: '74 620 : 205',
    steps: [{ label: 'Thương là', placeholder: 'Nhập số', displayAnswer: '364', acceptedAnswers: iqIntAccepted(364) }],
    hints: {
      step1: 'Thực hiện phép chia 74 620 : 205.',
      step2: '205 × 300 = 61 500; 13 120 : 205 = 64.',
      step3: 'Đáp số: 364.',
    },
    rubricGuide: 'Thương của phép chia là: 74 620 : 205 = 364.\nĐáp số: 364.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b33',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 33 (tr. 11, 19–20)',
    difficulty: 'van_dung',
    prompt: 'Bài 33: Có một số lít nước mắm (nhiều hơn 10 lít và ít hơn 30 lít). Nếu rót đầy các can 3 lít thì thừa 1 lít; nếu rót đầy các can 5 lít thì thừa 2 lít. Hỏi có bao nhiêu lít nước mắm?',
    expression: '10 < X < 30;  X chia 3 dư 1;  X chia 5 dư 2',
    steps: [{ label: 'Số lít nước mắm là (lít)', placeholder: 'Nhập số', displayAnswer: '22', acceptedAnswers: iqIntAccepted(22, 'lít') }],
    hints: {
      step1: 'Trong khoảng từ 11 đến 29, các số chia 5 dư 2 là: 12; 17; 22; 27.',
      step2: 'Kiểm tra từng số khi chia cho 3: chỉ có 22 : 3 = 7 dư 1.',
      step3: 'Đáp số: 22 lít.',
    },
    rubricGuide: 'Gọi số lít nước mắm là X (10 < X < 30).\nX chia 5 dư 2 ⇒ X ∈ {12; 17; 22; 27}.\nTrong đó chỉ có 22 chia 3 dư 1.\nĐáp số: 22 lít.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b34',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 34 (tr. 11, 20)',
    difficulty: 'van_dung',
    prompt: 'Bài 34: Cho một phép chia hết có thương bằng 7. Nếu giảm thương xuống 3 đơn vị thì số bị chia giảm 654 đơn vị. Tìm số bị chia.',
    expression: 'Số chia = 654 : 3;  Số bị chia = 7 × Số chia',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '1526', acceptedAnswers: iqIntAccepted(1526) }],
    hints: {
      step1: 'Số chia = 654 : 3 = 218.',
      step2: 'Số bị chia = 7 × 218.',
      step3: 'Đáp số: 1526.',
    },
    rubricGuide: 'Số chia là: 654 : 3 = 218.\nSố bị chia là: 7 × 218 = 1526.\nĐáp số: 1526.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b35',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 35 (tr. 11, 20)',
    difficulty: 'co_ban',
    prompt: 'Bài 35: Tìm số bị chia trong phép chia có thương bằng 23, số dư bằng 8 và số dư đó là số dư lớn nhất có thể.',
    expression: 'Số chia = 8 + 1 = 9;  Số bị chia = 23 × 9 + 8',
    steps: [{ label: 'Số bị chia là', placeholder: 'Nhập số', displayAnswer: '215', acceptedAnswers: iqIntAccepted(215) }],
    hints: {
      step1: 'Số dư lớn nhất bằng 8 nên số chia là 8 + 1 = 9.',
      step2: 'Tính 23 × 9 + 8.',
      step3: 'Đáp số: 215.',
    },
    rubricGuide: 'Số chia là: 8 + 1 = 9.\nSố bị chia là: 23 × 9 + 8 = 215.\nĐáp số: 215.',
  }),

  iqFill({
    id: 'toan_iq_cd12_b36',
    lessonId: L1,
    sourceRef: 'Chuyên đề 12 – B. Bài tập, Bài 36 (tr. 11, 20)',
    difficulty: 'van_dung',
    prompt: 'Bài 36: Trong phép chia hai số tự nhiên có số bị chia là 3124, thương là 24 và số dư là số dư lớn nhất có thể. Tìm số chia.',
    expression: '(3124 + 1) : (24 + 1)',
    steps: [{ label: 'Số chia là', placeholder: 'Nhập số', displayAnswer: '125', acceptedAnswers: iqIntAccepted(125) }],
    hints: {
      step1: 'Thêm 1 vào số bị chia để thành phép chia hết: 3124 + 1 = 3125; thương mới: 24 + 1 = 25.',
      step2: 'Số chia = 3125 : 25.',
      step3: 'Đáp số: 125.',
    },
    rubricGuide: 'Gọi số chia là p thì số dư là p − 1 ⇒ 24 × p + p − 1 = 3124 ⇒ 25 × p = 3125 ⇒ p = 125.\nĐáp số: 125.',
  }),
];
