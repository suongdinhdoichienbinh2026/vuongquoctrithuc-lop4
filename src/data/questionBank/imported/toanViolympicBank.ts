import {
  ConvenientCalcQuestion,
  MultipleChoiceOption,
  MultipleChoiceQuestion,
  Question,
} from '../../../types/curriculum';

interface ViolympicMcInput {
  id: string;
  examId: string;
  topicId: string;
  lessonId: string;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  imageUrl?: string;
  imageCaption?: string;
  options: [string, string, string] | [string, string, string, string];
  correctLetter: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  step1: string;
  step2: string;
}

interface ViolympicFillInput {
  id: string;
  examId: string;
  topicId: string;
  lessonId: string;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  expression?: string;
  inputLabel: string;
  placeholder?: string;
  imageUrl?: string;
  imageCaption?: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
  step1: string;
  step2: string;
}

function makeMc(input: ViolympicMcInput): MultipleChoiceQuestion {
  const letters: Array<'a' | 'b' | 'c' | 'd'> = ['a', 'b', 'c', 'd'];
  const options: MultipleChoiceOption[] = input.options.map((text, idx) => ({
    id: letters[idx],
    text,
  }));
  const correctOpt = options.find((o) => o.id === input.correctLetter);
  const answerText = correctOpt ? correctOpt.text : '';

  return {
    id: input.id,
    subjectId: 'toan_violympic',
    topicId: input.topicId,
    lessonId: input.lessonId,
    examIds: [input.examId],
    type: 'multiple_choice',
    difficulty: input.difficulty,
    prompt: input.prompt,
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    options,
    correctOptionId: input.correctLetter,
    explanation: input.explanation,
    hints: {
      step1: input.step1,
      step2: input.step2,
      step3: `Đáp án đúng là "${answerText}". ${input.explanation}`,
    },
    rubricGuide: `Chọn đúng "${answerText}": 10 điểm. ${input.explanation}`,
  };
}

function makeFill(input: ViolympicFillInput): ConvenientCalcQuestion {
  return {
    id: input.id,
    subjectId: 'toan_violympic',
    topicId: input.topicId,
    lessonId: input.lessonId,
    examIds: [input.examId],
    type: 'convenient_calc',
    difficulty: input.difficulty,
    prompt: input.prompt,
    ...(input.imageUrl ? { imageUrl: input.imageUrl } : {}),
    ...(input.imageCaption ? { imageCaption: input.imageCaption } : {}),
    points: 10,
    expression: input.expression ?? '',
    steps: [
      {
        id: `${input.id}_ans`,
        label: input.inputLabel,
        placeholder: input.placeholder ?? 'Nhập kết quả số...',
        acceptedAnswers: input.acceptedAnswers,
        displayAnswer: input.displayAnswer,
        points: 10,
      },
    ],
    hints: {
      step1: input.step1,
      step2: input.step2,
      step3: `Đáp án đúng là ${input.displayAnswer}. ${input.explanation}`,
    },
    rubricGuide: `Điền đúng kết quả ${input.displayAnswer}: 10 điểm. ${input.explanation}`,
  };
}

// ============================================================================
// TOÁN VIOLYMPIC LỚP 4 — VÒNG CẤP TRƯỜNG (MÃ ĐỀ 01: 30 CÂU — 300 ĐIỂM)
// ============================================================================
const VIOLYMPIC_DE01_QUESTIONS: Question[] = [
  makeMc({
    id: 'vio_de01_q1',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt: 'Hình trên có mấy góc tù?',
    imageUrl: '/assets/violympic/violympic_01_goc_tu.png',
    imageCaption: 'Hình chữ nhật GHFJ với điểm E trên cạnh GH và điểm I trên cạnh GJ',
    options: ['2 góc', '3 góc', '4 góc', '5 góc'],
    correctLetter: 'd',
    explanation:
      'Tại đỉnh E có 2 góc tù là góc GEF và góc HEI. Tại đỉnh I có 3 góc tù là góc GIF, góc EIF và góc EIJ. Các đỉnh còn lại không có góc tù. Tổng cộng có 2 + 3 = 5 góc tù.',
    step1: 'Nhớ lại khái niệm góc tù: góc lớn hơn góc vuông (90°) và bé hơn góc bẹt (180°).',
    step2: 'Kiểm tra lần lượt từng đỉnh có tia cắt bên trong hình: đỉnh E và đỉnh I.',
  }),
  makeMc({
    id: 'vio_de01_q2',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Đọc số: 7 054 836',
    options: [
      'Bảy triệu năm tư nghìn tám trăm ba sáu',
      'Bảy triệu năm trăm bốn mươi nghìn tám trăm ba mươi sáu',
      'Bảy triệu không trăm năm mươi tư nghìn tám trăm ba mươi sáu',
      'Bảy nghìn không trăm năm mươi tư tám trăm ba mươi sáu',
    ],
    correctLetter: 'c',
    explanation:
      'Tách số thành các lớp: 7 (lớp triệu), 054 (lớp nghìn), 836 (lớp đơn vị). Đọc đúng là: Bảy triệu không trăm năm mươi tư nghìn tám trăm ba mươi sáu.',
    step1: 'Tách số 7 054 836 thành từng lớp gồm 3 chữ số từ phải sang trái: lớp đơn vị, lớp nghìn, lớp triệu.',
    step2: 'Lớp nghìn là 054 đọc là "không trăm năm mươi tư nghìn", lớp đơn vị 836 đọc là "tám trăm ba mươi sáu".',
  }),
  makeMc({
    id: 'vio_de01_q3',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Số nào dưới đây là số tròn triệu?',
    options: ['2 004 000', '2 040 000', '2 400 000', '24 000 000'],
    correctLetter: 'd',
    explanation:
      'Số tròn triệu có cả 6 chữ số cuối (từ hàng trăm nghìn đến hàng đơn vị) đều bằng 0. Chỉ có 24 000 000 thỏa mãn.',
    step1: 'Số tròn triệu là số có lớp nghìn và lớp đơn vị đều gồm toàn chữ số 0.',
    step2: 'Kiểm tra 6 chữ số tận cùng của từng đáp án để chọn số có 6 chữ số 0 ở cuối.',
  }),
  makeMc({
    id: 'vio_de01_q4',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt: 'Giá trị của biểu thức 2027 + a × 2026 với a = 2 là:',
    options: ['6079', '4055', '6080', '6081'],
    correctLetter: 'a',
    explanation: 'Thay a = 2 vào biểu thức: 2027 + 2 × 2026 = 2027 + 4052 = 6079.',
    step1: 'Thay a = 2 vào vị trí của chữ a trong biểu thức.',
    step2: 'Thực hiện phép nhân trước (2 × 2026 = 4052), sau đó cộng với 2027.',
  }),
  makeMc({
    id: 'vio_de01_q5',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'co_ban',
    prompt: 'Để biết chính xác số đo của một góc thì ta dùng:',
    options: ['Nhiệt kế', 'Thước đo góc', 'Thước kẻ ê ke', 'Cuộn dây điện'],
    correctLetter: 'b',
    explanation:
      'Thước đo góc (thước đo độ) có các vạch chia độ từ 0° đến 180°, dùng để đo chính xác số đo của một góc.',
    step1: 'Phân biệt công dụng của từng dụng cụ đo: nhiệt kế đo nhiệt độ, ê ke kiểm tra góc vuông.',
    step2: 'Để biết chính xác số đo bằng độ của một góc bất kì, ta cần thước đo góc.',
  }),
  makeMc({
    id: 'vio_de01_q6',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt: 'Tổng của 720 000 và 1 234 567 là:',
    options: ['1 945 567', '1 854 567', '1 954 576', '1 954 567'],
    correctLetter: 'd',
    explanation: 'Ta có: 720 000 + 1 234 567 = 1 954 567.',
    step1: 'Đặt tính cộng sao cho các chữ số cùng hàng thẳng cột với nhau.',
    step2: 'Cộng lớp nghìn: 720 + 234 = 954 (nghìn), giữ nguyên 1 triệu và 567 đơn vị được 1 954 567.',
  }),
  makeMc({
    id: 'vio_de01_q7',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'co_ban',
    prompt: 'Chọn phép đổi đúng:',
    options: [
      '37 kg = 3 yến 70 kg',
      '37 kg = 7 yến 30 kg',
      '37 kg = 3 yến 7 kg',
      '37 kg = 7 yến 3 kg',
    ],
    correctLetter: 'c',
    explanation: 'Vì 1 yến = 10 kg nên 37 kg = 30 kg + 7 kg = 3 yến 7 kg.',
    step1: 'Nhớ mối quan hệ giữa yến và ki-lô-gam: 1 yến = 10 kg.',
    step2: 'Tách 37 kg = 30 kg + 7 kg rồi đổi 30 kg thành 3 yến.',
  }),
  makeMc({
    id: 'vio_de01_q8',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Chọn số lớn nhất:',
    options: ['1 487 063', '2 487 603', '2 847 063', '2 478 630'],
    correctLetter: 'c',
    explanation:
      'Ba số bắt đầu bằng 2 triệu lớn hơn số bắt đầu bằng 1 triệu. So sánh hàng trăm nghìn của ba số đó: 8 > 4 nên 2 847 063 lớn nhất.',
    step1: 'Cả 4 số đều có 7 chữ số, ta so sánh từ hàng lớn nhất (hàng triệu) sang phải.',
    step2: 'Loại số 1 487 063, tiếp tục so sánh hàng trăm nghìn của 3 số còn lại: 8 > 4.',
  }),
  makeFill({
    id: 'vio_de01_q9',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b4',
    difficulty: 'van_dung',
    prompt: 'Tìm số thích hợp điền vào ô trống trong phép chia có dư sau:',
    expression: '901 : □ = 7 (dư 5)',
    inputLabel: 'Số thích hợp điền vào ô trống:',
    acceptedAnswers: ['128'],
    displayAnswer: '128',
    explanation:
      'Trong phép chia có dư, số chia bằng (số bị chia − số dư) : thương = (901 − 5) : 7 = 896 : 7 = 128. Kiểm tra lại: 128 × 7 + 5 = 901 và 5 < 128.',
    step1: 'Xác định các thành phần: số bị chia là 901, thương là 7, số dư là 5, cần tìm số chia.',
    step2: 'Lấy số bị chia trừ đi số dư rồi chia cho thương: (901 − 5) : 7.',
  }),
  makeFill({
    id: 'vio_de01_q10',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'co_ban',
    prompt: 'Năm cuối cùng của thế kỉ thứ XIX là năm nào?',
    inputLabel: 'Đáp án (năm):',
    acceptedAnswers: ['1900', 'năm1900'],
    displayAnswer: '1900',
    explanation:
      'Thế kỉ thứ XIX (thế kỉ 19) bắt đầu từ năm 1801 và kết thúc vào năm 1900.',
    step1: 'Đổi số La Mã XIX sang số tự nhiên: XIX = 19.',
    step2: 'Mỗi thế kỉ gồm 100 năm: thế kỉ thứ n kết thúc vào năm n × 100, nên thế kỉ XIX kết thúc năm 1900.',
  }),
  makeMc({
    id: 'vio_de01_q11',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'co_ban',
    prompt: 'Số nào dưới đây là số chẵn?',
    options: ['2025', '1003', '2026', '1019'],
    correctLetter: 'c',
    explanation:
      'Số chẵn có chữ số tận cùng là 0, 2, 4, 6 hoặc 8. Số 2026 có chữ số tận cùng là 6 nên là số chẵn.',
    step1: 'Nhớ dấu hiệu nhận biết số chẵn: chữ số hàng đơn vị là 0, 2, 4, 6 hoặc 8.',
    step2: 'Kiểm tra chữ số tận cùng của các số: 5, 3, 6, 9 → chỉ có 2026 tận cùng là 6.',
  }),
  makeMc({
    id: 'vio_de01_q12',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'co_ban',
    prompt:
      'Một xe tải đang chở 8 tạ 6 yến hàng. Hỏi xe cần chở thêm bao nhiêu yến hàng nữa để tổng khối lượng hàng trên xe là 1 tấn?',
    options: ['24 yến', '8 yến', '4 yến', '14 yến'],
    correctLetter: 'd',
    explanation:
      'Đổi: 1 tấn = 100 yến; 8 tạ 6 yến = 86 yến. Xe cần chở thêm: 100 − 86 = 14 (yến).',
    step1: 'Đổi tất cả các số đo khối lượng về cùng đơn vị là yến (1 tấn = 100 yến; 1 tạ = 10 yến).',
    step2: 'Lấy 100 yến trừ đi 86 yến để tìm số yến hàng cần chở thêm.',
  }),
  makeMc({
    id: 'vio_de01_q13',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt:
      'Một khu vườn của bác Nam có dạng hình chữ nhật, diện tích bằng 48 m². Nếu mở rộng theo chiều rộng để khu vườn trở thành hình vuông thì chu vi khu vườn mới là 32 m. Tính chu vi khu vườn ban đầu.',
    options: ['14 m', '36 m', '32 m', '28 m'],
    correctLetter: 'd',
    explanation:
      'Cạnh hình vuông mới cũng chính là chiều dài khu vườn ban đầu: 32 : 4 = 8 (m). Chiều rộng ban đầu là: 48 : 8 = 6 (m). Chu vi khu vườn ban đầu là: (8 + 6) × 2 = 28 (m).',
    step1: 'Khi mở rộng theo chiều rộng để thành hình vuông thì cạnh hình vuông bằng chiều dài ban đầu.',
    step2: 'Tìm cạnh hình vuông = 32 : 4 = 8 (m), suy ra chiều rộng = 48 : 8 = 6 (m) rồi tính chu vi.',
  }),
  makeFill({
    id: 'vio_de01_q14',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Số nhỏ nhất có 6 chữ số là số nào?',
    inputLabel: 'Số nhỏ nhất có 6 chữ số:',
    acceptedAnswers: ['100000', '100 000'],
    displayAnswer: '100 000',
    explanation:
      'Chữ số hàng trăm nghìn nhỏ nhất khác 0 là 1; năm chữ số còn lại đều bằng 0. Số cần tìm là 100 000.',
    step1: 'Số có 6 chữ số gồm các hàng từ hàng trăm nghìn đến hàng đơn vị.',
    step2: 'Để số nhỏ nhất, chọn hàng trăm nghìn là 1 và các hàng còn lại đều là 0.',
  }),
  makeMc({
    id: 'vio_de01_q15',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt: 'Tính: 85 724 − 47 561 + 13 829',
    options: ['61 992', '51 992', '61 929', '51 929'],
    correctLetter: 'b',
    explanation:
      'Thực hiện lần lượt từ trái sang phải: 85 724 − 47 561 = 38 163; sau đó 38 163 + 13 829 = 51 992.',
    step1: 'Biểu thức chỉ có phép cộng và phép trừ nên ta tính theo thứ tự từ trái sang phải.',
    step2: 'Tính 85 724 − 47 561 = 38 163 rồi cộng tiếp với 13 829.',
  }),
  makeFill({
    id: 'vio_de01_q16',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt:
      'Một tờ giấy được cắt thành mảnh hình vuông và mảnh hình chữ nhật có diện tích như hình trên. Tính chu vi của tờ giấy ban đầu (đơn vị: cm).',
    imageUrl: '/assets/violympic/violympic_02_to_giay_144_64.jpg',
    imageCaption: 'Mảnh hình chữ nhật diện tích 144 cm² ghép liền cạnh với mảnh hình vuông diện tích 64 cm²',
    inputLabel: 'Chu vi tờ giấy ban đầu (cm):',
    acceptedAnswers: ['68', '68cm'],
    displayAnswer: '68 cm',
    explanation:
      'Cạnh hình vuông là 8 cm vì 8 × 8 = 64 (cm²). Chiều dài mảnh hình chữ nhật là 144 : 8 = 18 (cm). Chiều dài tờ giấy ban đầu là 18 + 8 = 26 (cm), chiều rộng là 8 cm. Chu vi tờ giấy là: (26 + 8) × 2 = 68 (cm).',
    step1: 'Tìm cạnh mảnh hình vuông từ diện tích 64 cm² (vì 8 × 8 = 64 nên cạnh là 8 cm).',
    step2: 'Chiều rộng tờ giấy là 8 cm; tính chiều dài mảnh chữ nhật 144 : 8 = 18 cm rồi cộng thêm 8 cm và tính chu vi.',
  }),
  makeFill({
    id: 'vio_de01_q17',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b4',
    difficulty: 'van_dung',
    prompt: 'Tìm số tự nhiên lớn nhất có thể điền vào dấu hỏi chấm:',
    expression: '62 845 + ? < 91 270',
    inputLabel: 'Số lớn nhất điền vào dấu ? :',
    acceptedAnswers: ['28424', '28 424'],
    displayAnswer: '28 424',
    explanation:
      'Ta có 91 270 − 62 845 = 28 425. Do tổng phải bé hơn 91 270 nên số cần điền phải bé hơn 28 425. Số tự nhiên lớn nhất thỏa mãn là 28 424.',
    step1: 'Tìm số hạng còn lại khi tổng bằng đúng 91 270 bằng cách tính 91 270 − 62 845.',
    step2: 'Vì dấu là "<" (nhỏ hơn), lấy kết quả vừa tìm được trừ đi 1 đơn vị.',
  }),
  makeMc({
    id: 'vio_de01_q18',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd4',
    lessonId: 'vio_b7',
    difficulty: 'van_dung',
    prompt:
      'Cho bài toán sau:\n“Buổi sáng, một hiệu sách bán được 6 180 quyển vở. Chủ cửa hàng nhận thấy nếu buổi sáng bán thêm 180 quyển nữa thì sẽ gấp 3 lần số quyển vở bán được trong buổi chiều. Hỏi cả ngày hiệu sách bán được bao nhiêu quyển vở?”\nHãy xếp các bước giải sau theo đúng thứ tự để giải được bài toán:\n(a) – Tìm số vở bán được cả ngày.\n(b) – Tìm số vở bán được buổi chiều.\n(c) – Tìm số vở bán được buổi sáng nếu bán thêm 180 quyển.',
    options: [
      '(a) – (b) – (c)',
      '(c) – (a) – (b)',
      '(a) – (c) – (b)',
      '(c) – (b) – (a)',
    ],
    correctLetter: 'd',
    explanation:
      'Bước (c): 6 180 + 180 = 6 360 (quyển). Bước (b): 6 360 : 3 = 2 120 (quyển). Bước (a): 6 180 + 2 120 = 8 300 (quyển). Thứ tự đúng là (c) – (b) – (a).',
    step1: 'Muốn tìm cả ngày phải biết buổi sáng và buổi chiều; muốn biết buổi chiều phải biết 3 lần số vở buổi chiều.',
    step2: 'Suy ra thứ tự hợp lí: tìm số vở buổi sáng nếu bán thêm 180 quyển (c) → tìm buổi chiều (b) → tìm cả ngày (a).',
  }),
  makeFill({
    id: 'vio_de01_q19',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'van_dung',
    prompt:
      'Số 18 705 681 làm tròn đến hàng chục nghìn, rồi làm tròn tiếp đến hàng trăm nghìn được kết quả là bao nhiêu?',
    inputLabel: 'Kết quả sau hai lần làm tròn:',
    acceptedAnswers: ['18700000', '18 700 000'],
    displayAnswer: '18 700 000',
    explanation:
      'Làm tròn 18 705 681 đến hàng chục nghìn: chữ số hàng nghìn là 5 nên làm tròn lên thành 18 710 000. Làm tròn tiếp 18 710 000 đến hàng trăm nghìn: chữ số hàng chục nghìn là 1 (< 5) nên làm tròn xuống thành 18 700 000.',
    step1: 'Bước 1: làm tròn 18 705 681 đến hàng chục nghìn bằng cách xét chữ số hàng nghìn (là 5).',
    step2: 'Bước 2: lấy kết quả 18 710 000 làm tròn đến hàng trăm nghìn bằng cách xét chữ số hàng chục nghìn (là 1).',
  }),
  makeMc({
    id: 'vio_de01_q20',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'co_ban',
    prompt: 'Tổng hai số lẻ là:',
    options: ['Một số lẻ', 'Một số có thể chẵn hoặc lẻ', 'Một số chẵn'],
    correctLetter: 'c',
    explanation:
      'Mỗi số lẻ nhiều hơn một số chẵn đúng 1 đơn vị. Cộng hai số lẻ được tổng của hai số chẵn cộng thêm 2, nên tổng luôn là một số chẵn.',
    step1: 'Thử cộng một vài cặp số lẻ bất kì như 1 + 3 = 4, 5 + 7 = 12, 9 + 11 = 20.',
    step2: 'Nhận xét quy luật: chữ số tận cùng của tổng hai số lẻ luôn chẵn.',
  }),
  makeFill({
    id: 'vio_de01_q21',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt:
      'Dùng tất cả 12 hình vuông có cạnh 2 cm để ghép thành một hình chữ nhật sao cho các hình vuông không chồng lên nhau và không để lại khoảng trống. Chiều dài nhỏ nhất có thể của hình chữ nhật là bao nhiêu cm?',
    inputLabel: 'Chiều dài nhỏ nhất (cm):',
    acceptedAnswers: ['8', '8cm'],
    displayAnswer: '8 cm',
    explanation:
      'Các cách xếp 12 ô vuông thành hình chữ nhật là: 1 × 12, 2 × 6 và 3 × 4. Chiều dài ứng với số ô nhỏ nhất là 4 ô: 4 × 2 = 8 (cm).',
    step1: 'Phân tích 12 thành tích của hai số tự nhiên (số hàng × số cột): 1 × 12, 2 × 6, 3 × 4.',
    step2: 'Trong mỗi cách ghép, chiều dài là số lớn hơn trong hai kích thước; chọn cách có chiều dài nhỏ nhất (4 ô) rồi nhân với 2 cm.',
  }),
  makeMc({
    id: 'vio_de01_q22',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'co_ban',
    prompt: 'Ong chọn con đường chứa toàn số chẵn. Ong sẽ tới chỗ bông hoa nào?',
    imageUrl: '/assets/violympic/violympic_03_ong_tim_hoa.jpg',
    imageCaption: 'Sơ đồ đường đi của chú ong qua các số tới 4 bông hoa màu vàng, cam, xanh, tím',
    options: ['Hoa màu cam', 'Hoa màu xanh', 'Hoa màu tím', 'Hoa màu vàng'],
    correctLetter: 'd',
    explanation:
      'Nhánh đầu tiên: 13 407 552 là số chẵn (tận cùng bằng 2), còn 8 182 707 là số lẻ. Đi tiếp nhánh trên có 2 408 160 là số chẵn (tận cùng bằng 0) dẫn tới bông hoa màu vàng.',
    step1: 'Xét hai nhánh đầu tiên xuất phát từ chú ong: chọn nhánh có chữ số tận cùng chẵn (13 407 552).',
    step2: 'Từ nhánh trên, tiếp tục chọn số chẵn giữa 2 408 160 và 10 987 453 để biết bông hoa đích.',
  }),
  makeMc({
    id: 'vio_de01_q23',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt:
      'Một sân chơi hình chữ nhật có chiều rộng 2 m, chiều dài gấp 2 lần chiều rộng. Người ta lát sân bằng các viên gạch hình vuông cạnh 2 dm. Hỏi cần bao nhiêu viên gạch để lát kín sân chơi?',
    options: ['200 viên', '100 viên', '10 viên', '20 viên'],
    correctLetter: 'a',
    explanation:
      'Chiều dài sân chơi: 2 × 2 = 4 (m). Đổi 2 m = 20 dm, 4 m = 40 dm. Số viên gạch cần dùng là: (20 : 2) × (40 : 2) = 10 × 20 = 200 (viên).',
    step1: 'Tính chiều dài sân chơi (4 m) rồi đổi cả chiều rộng và chiều dài từ mét sang đề-xi-mét.',
    step2: 'Tính diện tích sân (20 × 40 = 800 dm²) rồi chia cho diện tích một viên gạch (2 × 2 = 4 dm²).',
  }),
  makeFill({
    id: 'vio_de01_q24',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt:
      'Trong một phép trừ có số bị trừ bằng 456 789. Nếu giảm số bị trừ đi 50 678 đơn vị thì hiệu giảm đi bao nhiêu đơn vị?',
    inputLabel: 'Hiệu giảm đi (đơn vị):',
    acceptedAnswers: ['50678', '50 678'],
    displayAnswer: '50 678',
    explanation:
      'Khi số trừ giữ nguyên, nếu giảm số bị trừ đi bao nhiêu đơn vị thì hiệu cũng giảm đi bấy nhiêu đơn vị. Vậy hiệu giảm 50 678 đơn vị.',
    step1: 'Nhớ tính chất của phép trừ: Số bị trừ − Số trừ = Hiệu.',
    step2: 'Khi số trừ không đổi, hiệu thay đổi cùng chiều và đúng bằng lượng thay đổi của số bị trừ.',
  }),
  makeMc({
    id: 'vio_de01_q25',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'nang_cao',
    prompt:
      'Bạn Hà xếp các khối lập phương y hệt chồng lên nhau như hình trên. Hỏi Hà có thể nhìn thấy tất cả bao nhiêu hình vuông từ phía bên phải?',
    imageUrl: '/assets/violympic/violympic_04_khoi_lap_phuong.jpg',
    imageCaption: 'Các khối lập phương xếp chồng lên nhau và mũi tên hướng nhìn từ phía bên phải',
    options: ['8 hình', '6 hình', '7 hình', '9 hình'],
    correctLetter: 'c',
    explanation:
      'Nhìn từ bên phải theo chiều mũi tên, các khối cùng hàng ngang sẽ che nhau nên mỗi hàng chỉ thấy số hình vuông bằng chiều cao lớn nhất của hàng đó. Bốn hàng từ trước ra sau có chiều cao lần lượt là 1, 2, 1, 3 ô. Tổng số hình vuông nhìn thấy là: 1 + 2 + 1 + 3 = 7 (hình).',
    step1: 'Chia hình xếp thành 4 hàng ngang tính từ phía trước (gần nhất) ra phía sau.',
    step2: 'Đếm chiều cao lớn nhất của từng hàng khi nhìn từ bên phải (1, 2, 1, 3) rồi cộng lại.',
  }),
  makeFill({
    id: 'vio_de01_q26',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'nang_cao',
    prompt:
      'Có 8 hình vuông nhỏ y hệt nhau. Lan và Vân xếp theo hai cách khác nhau (như hình trên). Chu vi hình Vân xếp nhỏ hơn chu vi hình Lan xếp là 30 cm.\nVậy chu vi của một hình vuông nhỏ là bao nhiêu cm?',
    imageUrl: '/assets/violympic/violympic_05_lan_van_8_vuong.jpg',
    imageCaption: 'Cách xếp của Lan (1 hàng × 8 ô) và cách xếp của Vân (2 hàng × 4 ô)',
    inputLabel: 'Chu vi một hình vuông nhỏ (cm):',
    acceptedAnswers: ['20', '20cm'],
    displayAnswer: '20 cm',
    explanation:
      'Chu vi hình Lan bằng 2 × (8 + 1) = 18 cạnh hình vuông nhỏ. Chu vi hình Vân bằng 2 × (4 + 2) = 12 cạnh hình vuông nhỏ. Hiệu số cạnh là 18 − 12 = 6 (cạnh) ứng với 30 cm, nên độ dài 1 cạnh ô vuông là 30 : 6 = 5 (cm). Chu vi một hình vuông nhỏ là 5 × 4 = 20 (cm).',
    step1: 'Đếm xem chu vi hình Lan (1×8) và hình Vân (2×4) mỗi hình gồm bao nhiêu cạnh của ô vuông nhỏ.',
    step2: 'Tìm hiệu số cạnh (18 − 12 = 6 cạnh), lấy 30 : 6 ra độ dài 1 cạnh ô vuông, rồi nhân 4 ra chu vi.',
  }),
  makeFill({
    id: 'vio_de01_q27',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'van_dung',
    prompt:
      'Cho hai số chẵn liên tiếp có tổng bằng 194. Số chẵn lớn hơn trong hai số đó là bao nhiêu?',
    inputLabel: 'Số chẵn lớn hơn:',
    acceptedAnswers: ['98'],
    displayAnswer: '98',
    explanation:
      'Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị. Số lớn là: (194 + 2) : 2 = 98 (số bé là 96, kiểm tra: 96 + 98 = 194).',
    step1: 'Xác định hiệu của hai số chẵn liên tiếp luôn bằng 2.',
    step2: 'Áp dụng bài toán tìm hai số khi biết tổng và hiệu: Số lớn = (Tổng + Hiệu) : 2.',
  }),
  makeMc({
    id: 'vio_de01_q28',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'van_dung',
    prompt:
      'Từ lúc thức dậy, Lan cần chuẩn bị đi học trong 35 phút và đạp xe đến trường trong 20 phút. Nếu tiết học bắt đầu lúc 7:30 và Lan muốn đến sớm 15 phút thì bạn ấy nên thức dậy lúc mấy giờ?',
    options: ['6:25', '6:30', '6:35', '6:20'],
    correctLetter: 'd',
    explanation:
      'Lan cần đến trường lúc: 7 giờ 30 phút − 15 phút = 7 giờ 15 phút. Tổng thời gian chuẩn bị và đạp xe: 35 + 20 = 55 (phút). Lùi 55 phút từ 7 giờ 15 phút được 6 giờ 20 phút (6:20).',
    step1: 'Tính giờ Lan muốn có mặt ở trường: 7 giờ 30 phút lùi đi 15 phút là 7 giờ 15 phút.',
    step2: 'Cộng thời gian chuẩn bị và đi học (35 + 20 = 55 phút) rồi tính lùi từ 7 giờ 15 phút.',
  }),
  makeFill({
    id: 'vio_de01_q29',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd2',
    lessonId: 'vio_b4',
    difficulty: 'nang_cao',
    prompt: 'Quan sát hai phép tính hình học trên và tìm số cần điền vào dấu hỏi chấm:',
    imageUrl: '/assets/violympic/violympic_06_hinh_vuong_thoi.jpg',
    imageCaption: '2 hình vuông + 1 hình thoi = 20; 3 hình vuông + 2 hình thoi = 34; tìm giá trị hình thoi',
    inputLabel: 'Giá trị của hình thoi xanh:',
    acceptedAnswers: ['8'],
    displayAnswer: '8',
    explanation:
      'Lấy hàng thứ hai trừ hàng thứ nhất ta được: 1 hình vuông + 1 hình thoi = 34 − 20 = 14. Lấy hàng thứ nhất trừ 14 ta được: 1 hình vuông = 20 − 14 = 6. Vậy 1 hình thoi = 14 − 6 = 8.',
    step1: 'So sánh hàng thứ hai (3 vuông + 2 thoi = 34) với hàng thứ nhất (2 vuông + 1 thoi = 20).',
    step2: 'Lấy hiệu hai hàng được (1 vuông + 1 thoi = 14), từ đó suy ra 1 vuông = 20 − 14 = 6 và tìm hình thoi.',
  }),
  makeFill({
    id: 'vio_de01_q30',
    examId: 'vio_vtruong_de01',
    topicId: 'vio_cd4',
    lessonId: 'vio_b7',
    difficulty: 'nang_cao',
    prompt:
      'Nếu Hà mua 5 hộp bánh thì còn thừa 35 000 đồng. Nếu mua 8 hộp bánh thì còn thiếu 25 000 đồng. Giá mỗi hộp bánh như nhau.\nHỏi nếu Hà mua 6 hộp bánh thì còn thừa bao nhiêu tiền (đơn vị: đồng)?',
    inputLabel: 'Số tiền còn thừa (đồng):',
    acceptedAnswers: ['15000', '15 000', '15000đồng', '15000đ'],
    displayAnswer: '15 000 đồng',
    explanation:
      'Số hộp bánh mua thêm từ 5 hộp lên 8 hộp là: 8 − 5 = 3 (hộp). Giá tiền 3 hộp bánh là: 35 000 + 25 000 = 60 000 (đồng). Giá một hộp bánh là: 60 000 : 3 = 20 000 (đồng). Mua 6 hộp (nhiều hơn 5 hộp đúng 1 hộp) thì còn thừa: 35 000 − 20 000 = 15 000 (đồng).',
    step1: 'So sánh hai cách mua: mua 8 hộp nhiều hơn mua 5 hộp là 3 hộp, và số tiền chênh lệch là 35 000 + 25 000 = 60 000 đồng.',
    step2: 'Tìm giá 1 hộp bánh (60 000 : 3 = 20 000 đồng), sau đó lấy 35 000 − 20 000 để ra tiền thừa khi mua 6 hộp.',
  }),
];

// ============================================================================
// TOÁN VIOLYMPIC LỚP 4 — VÒNG CẤP TRƯỜNG (MÃ ĐỀ 02: 30 CÂU — 300 ĐIỂM)
// ============================================================================
const VIOLYMPIC_DE02_QUESTIONS: Question[] = [
  makeFill({
    id: 'vio_de02_q1',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b4',
    difficulty: 'van_dung',
    prompt: 'Tìm số thích hợp điền vào ô trống trong phép chia có dư sau:',
    expression: '901 : □ = 7 (dư 5)',
    inputLabel: 'Số thích hợp điền vào ô trống:',
    acceptedAnswers: ['128'],
    displayAnswer: '128',
    explanation:
      'Số chia là (901 − 5) : 7 = 896 : 7 = 128. Kiểm tra: 128 × 7 + 5 = 901 và 5 < 128.',
    step1: 'Trong phép chia có dư: Số bị chia = Số chia × Thương + Số dư.',
    step2: 'Lấy (901 − 5) : 7 để tìm số chia.',
  }),
  makeMc({
    id: 'vio_de02_q2',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'co_ban',
    prompt: 'Số nào dưới đây là số chẵn?',
    options: ['2025', '2026', '1003', '1019'],
    correctLetter: 'b',
    explanation:
      'Số chẵn có chữ số tận cùng là 0, 2, 4, 6 hoặc 8. Số 2026 tận cùng bằng 6 nên là số chẵn.',
    step1: 'Quan sát chữ số hàng đơn vị của 4 số đã cho.',
    step2: 'Chọn số có chữ số tận cùng là 0, 2, 4, 6 hoặc 8.',
  }),
  makeMc({
    id: 'vio_de02_q3',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'co_ban',
    prompt: 'Một lần rửa tay đúng cách thường kéo dài khoảng:',
    options: ['20 phút', '20 giây', '2 giây', '20 giờ'],
    correctLetter: 'b',
    explanation:
      'Trong các phương án, 20 giây là thời lượng phù hợp nhất cho việc chà rửa tay bằng xà phòng; 2 giây quá ngắn, còn 20 phút và 20 giờ quá dài.',
    step1: 'Ước lượng khoảng thời gian thực tế của hoạt động rửa tay hằng ngày.',
    step2: 'Loại trừ các khoảng thời gian quá ngắn (2 giây) hoặc quá dài (20 phút, 20 giờ).',
  }),
  makeMc({
    id: 'vio_de02_q4',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd4',
    lessonId: 'vio_b8',
    difficulty: 'co_ban',
    prompt: 'Nhắm mắt và chọn một quả trong giỏ, khả năng chọn được quả xoài là:',
    imageUrl: '/assets/violympic/violympic_07_gio_xoai.jpg',
    imageCaption: 'Chiếc giỏ đựng các quả xoài vàng',
    options: ['Không thể', 'Chắc chắn', 'Có thể'],
    correctLetter: 'b',
    explanation:
      'Trong hình, giỏ chỉ chứa toàn quả xoài. Vì vậy chọn bất kì quả nào trong giỏ cũng luôn được quả xoài: sự kiện chắc chắn xảy ra.',
    step1: 'Quan sát kĩ các loại quả có ở trong giỏ.',
    step2: 'Vì tất cả các quả trong giỏ đều là quả xoài nên khả năng chọn được quả xoài là "Chắc chắn".',
  }),
  makeMc({
    id: 'vio_de02_q5',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Số nào dưới đây là số tròn triệu?',
    options: ['2 040 000', '24 000 000', '2 400 000', '2 004 000'],
    correctLetter: 'b',
    explanation:
      'Số tròn triệu có sáu chữ số cuối cùng đều bằng 0. Chỉ có 24 000 000 thỏa mãn.',
    step1: 'Kiểm tra 6 chữ số cuối cùng của mỗi số.',
    step2: 'Chỉ số có lớp nghìn và lớp đơn vị đều bằng 000 mới là số tròn triệu.',
  }),
  makeMc({
    id: 'vio_de02_q6',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt: 'Tổng của 720 000 và 1 234 567 là:',
    options: ['1 954 567', '1 954 576', '1 945 567', '1 854 567'],
    correctLetter: 'a',
    explanation: 'Ta có: 720 000 + 1 234 567 = 1 954 567.',
    step1: 'Cộng từng hàng tương ứng giữa 720 000 và 1 234 567.',
    step2: '720 nghìn + 234 nghìn = 954 nghìn, giữ nguyên 1 triệu và 567 đơn vị được 1 954 567.',
  }),
  makeMc({
    id: 'vio_de02_q7',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'co_ban',
    prompt:
      'Một xe tải đang chở 8 tạ 6 yến hàng. Hỏi xe cần chở thêm bao nhiêu yến hàng nữa để tổng khối lượng hàng trên xe là 1 tấn?',
    options: ['14 yến', '8 yến', '4 yến', '24 yến'],
    correctLetter: 'a',
    explanation:
      '1 tấn = 100 yến; 8 tạ 6 yến = 86 yến. Xe cần chở thêm: 100 − 86 = 14 (yến).',
    step1: 'Đổi 1 tấn = 100 yến và 8 tạ 6 yến = 86 yến.',
    step2: 'Lấy 100 − 86 để tìm khối lượng hàng cần chở thêm.',
  }),
  makeMc({
    id: 'vio_de02_q8',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'co_ban',
    prompt: 'Để biết chính xác số đo của một góc thì ta dùng:',
    options: ['Thước đo góc', 'Cuộn dây điện', 'Thước kẻ ê ke', 'Nhiệt kế'],
    correctLetter: 'a',
    explanation: 'Thước đo góc có các vạch chia độ, dùng để đo chính xác số đo của góc.',
    step1: 'Nhớ tên dụng cụ đo góc có hình nửa vòng tròn chia 180 độ.',
    step2: 'Chọn "Thước đo góc".',
  }),
  makeMc({
    id: 'vio_de02_q9',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Chọn số lớn nhất:',
    options: ['2 487 603', '2 847 063', '1 487 063', '2 478 630'],
    correctLetter: 'b',
    explanation:
      'Ba số bắt đầu bằng 2 triệu lớn hơn số bắt đầu bằng 1 triệu. So sánh hàng trăm nghìn: 8 > 4, nên 2 847 063 lớn nhất.',
    step1: 'So sánh hàng triệu trước để loại số bắt đầu bằng 1 triệu.',
    step2: 'So sánh hàng trăm nghìn của các số bắt đầu bằng 2 triệu: 8 > 4.',
  }),
  makeFill({
    id: 'vio_de02_q10',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'co_ban',
    prompt: 'Năm cuối cùng của thế kỉ thứ XIX là năm nào?',
    inputLabel: 'Đáp án (năm):',
    acceptedAnswers: ['1900', 'năm1900'],
    displayAnswer: '1900',
    explanation: 'Thế kỉ XIX bắt đầu năm 1801 và kết thúc năm 1900.',
    step1: 'Thế kỉ XIX là thế kỉ thứ 19.',
    step2: 'Năm cuối cùng của thế kỉ thứ 19 là 19 × 100 = 1900.',
  }),
  makeMc({
    id: 'vio_de02_q11',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'co_ban',
    prompt: 'Góc có số đo 85° là góc gì?',
    options: ['Góc bẹt', 'Góc tù', 'Góc nhọn', 'Góc vuông'],
    correctLetter: 'c',
    explanation:
      'Góc nhọn có số đo lớn hơn 0° và nhỏ hơn 90°. Vì 85° < 90° nên đây là góc nhọn.',
    step1: 'So sánh 85° với góc vuông (90°).',
    step2: 'Góc bé hơn góc vuông là góc nhọn.',
  }),
  makeMc({
    id: 'vio_de02_q12',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'co_ban',
    prompt: 'Giá trị của chữ số 1 trong số 89 142 367 là:',
    options: ['10 000 000', '1 000 000', '10 000', '100 000'],
    correctLetter: 'd',
    explanation: 'Trong số 89 142 367, chữ số 1 thuộc hàng trăm nghìn nên có giá trị là 100 000.',
    step1: 'Tách số 89 142 367 thành 3 lớp: 89 (triệu), 142 (nghìn), 367 (đơn vị).',
    step2: 'Chữ số 1 đứng đầu lớp nghìn, tức là hàng trăm nghìn → giá trị là 100 000.',
  }),
  makeFill({
    id: 'vio_de02_q13',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'nang_cao',
    prompt:
      'Một mảnh giấy hình vuông có diện tích bằng 64 cm². Người ta cắt đi ở mỗi góc một hình chữ nhật (như hình vẽ).\nChu vi của mảnh giấy sau khi cắt là bao nhiêu cm?',
    imageUrl: '/assets/violympic/violympic_08_cat_4_goc.jpg',
    imageCaption: 'Mảnh giấy hình vuông ban đầu được cắt bỏ 4 góc hình chữ nhật bằng nét đứt',
    inputLabel: 'Chu vi mảnh giấy sau khi cắt (cm):',
    acceptedAnswers: ['32', '32cm'],
    displayAnswer: '32 cm',
    explanation:
      'Cạnh hình vuông ban đầu là 8 cm vì 8 × 8 = 64. Khi cắt ở mỗi góc một hình chữ nhật, hai đoạn biên bị mất đi được thay thế bởi hai đoạn biên mới có tổng độ dài đúng bằng nhau. Do đó chu vi không đổi: 8 × 4 = 32 (cm).',
    step1: 'Tìm độ dài cạnh mảnh giấy hình vuông ban đầu từ diện tích 64 cm² (8 × 8 = 64 nên cạnh là 8 cm).',
    step2: 'Dịch chuyển các đoạn lõm ở 4 góc ra ngoài theo nét đứt: chu vi sau khi cắt bằng đúng chu vi hình vuông ban đầu.',
  }),
  makeFill({
    id: 'vio_de02_q14',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b4',
    difficulty: 'van_dung',
    prompt: 'Tìm số tự nhiên lớn nhất có thể điền vào dấu hỏi chấm:',
    expression: '62 845 + ? < 91 270',
    inputLabel: 'Số lớn nhất điền vào dấu ? :',
    acceptedAnswers: ['28424', '28 424'],
    displayAnswer: '28 424',
    explanation:
      '91 270 − 62 845 = 28 425. Số cần điền phải nhỏ hơn 28 425. Số tự nhiên lớn nhất thỏa mãn là 28 424.',
    step1: 'Tính hiệu 91 270 − 62 845 = 28 425.',
    step2: 'Vì tổng nhỏ hơn 91 270 nên chọn số tự nhiên lớn nhất bé hơn 28 425.',
  }),
  makeMc({
    id: 'vio_de02_q15',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt: 'Tính: 85 724 − 47 561 + 13 829',
    options: ['51 992', '51 929', '61 992', '61 929'],
    correctLetter: 'a',
    explanation:
      'Thực hiện từ trái sang phải: 85 724 − 47 561 = 38 163; 38 163 + 13 829 = 51 992.',
    step1: 'Tính phép trừ trước: 85 724 − 47 561 = 38 163.',
    step2: 'Cộng tiếp 38 163 + 13 829 để được kết quả cuối cùng.',
  }),
  makeFill({
    id: 'vio_de02_q16',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'co_ban',
    prompt:
      'Trong một phép trừ có số bị trừ bằng 456 789. Nếu giảm số bị trừ đi 50 678 đơn vị thì hiệu giảm đi bao nhiêu đơn vị?',
    inputLabel: 'Hiệu giảm đi (đơn vị):',
    acceptedAnswers: ['50678', '50 678'],
    displayAnswer: '50 678',
    explanation:
      'Khi số trừ giữ nguyên, số bị trừ giảm bao nhiêu đơn vị thì hiệu giảm bấy nhiêu đơn vị. Vậy hiệu giảm 50 678 đơn vị.',
    step1: 'Ghi nhớ quy luật biến thiên của hiệu khi giữ nguyên số trừ.',
    step2: 'Số bị trừ giảm 50 678 đơn vị thì hiệu cũng giảm đúng 50 678 đơn vị.',
  }),
  makeMc({
    id: 'vio_de02_q17',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b5',
    difficulty: 'van_dung',
    prompt:
      'Ngày cuối cùng của tháng 10 là chủ nhật. Hỏi ngày đầu tiên của tháng 10 đó là thứ mấy?',
    options: ['Thứ sáu', 'Thứ hai', 'Thứ bảy', 'Thứ ba'],
    correctLetter: 'a',
    explanation:
      'Tháng 10 có 31 ngày. Ngày 1 cách ngày 31 là 30 ngày. Vì 30 = 4 × 7 + 2, nên ngày 1 lùi 2 ngày so với chủ nhật, tức là thứ sáu.',
    step1: 'Xác định tháng 10 có 31 ngày; từ ngày 1 đến ngày 31 cách nhau 31 − 1 = 30 ngày.',
    step2: 'Chia 30 cho 7 được 4 tuần dư 2 ngày; từ Chủ nhật lùi lại 2 ngày là Thứ sáu.',
  }),
  makeMc({
    id: 'vio_de02_q18',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'co_ban',
    prompt: 'Ong chọn con đường chứa toàn số chẵn. Ong sẽ tới chỗ bông hoa nào?',
    imageUrl: '/assets/violympic/violympic_03_ong_tim_hoa.jpg',
    imageCaption: 'Sơ đồ đường đi của chú ong qua các số tới 4 bông hoa màu vàng, cam, xanh, tím',
    options: ['Hoa màu xanh', 'Hoa màu vàng', 'Hoa màu cam', 'Hoa màu tím'],
    correctLetter: 'b',
    explanation:
      'Nhánh đầu có số chẵn 13 407 552; đi tiếp theo số chẵn 2 408 160. Đường này dẫn tới hoa màu vàng.',
    step1: 'Chọn nhánh đầu là số chẵn 13 407 552 (tận cùng là 2).',
    step2: 'Tiếp tục chọn nhánh có số chẵn 2 408 160 (tận cùng là 0) dẫn tới hoa màu vàng.',
  }),
  makeMc({
    id: 'vio_de02_q19',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'van_dung',
    prompt:
      'Cho các điều kiện sau:\n• Gồm các chữ số khác nhau\n• Không chứa chữ số 8\n• Chữ số 6 ở hàng chục nghìn\nSố nào dưới đây thỏa mãn các điều kiện trên?',
    options: ['24 167 925', '5 284 709', '61 327 590', '4 263 905'],
    correctLetter: 'd',
    explanation:
      '24 167 925 lặp chữ số 2. 5 284 709 chứa chữ số 8. 61 327 590 có chữ số 6 ở hàng chục triệu. Chỉ 4 263 905 thỏa mãn cả ba điều kiện.',
    step1: 'Loại phương án chứa chữ số 8 (5 284 709) và phương án có chữ số lặp lại (24 167 925 lặp số 2).',
    step2: 'Kiểm tra vị trí hàng chục nghìn trong hai số còn lại để chọn số có chữ số 6 ở hàng chục nghìn.',
  }),
  makeMc({
    id: 'vio_de02_q20',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'van_dung',
    prompt:
      'Cho dãy số sau:\n3; 5; 13; 15; 23; 25; ...; ...; 43; 45; 53\nCác số còn thiếu trong dãy số trên lần lượt là:',
    options: ['35; 43', '33; 35', '33; 53', '32; 35'],
    correctLetter: 'b',
    explanation:
      'Dãy số tăng xen kẽ cộng 2 rồi cộng 8 (hoặc mỗi cặp số tận cùng là 3 và 5 tăng dần 10 đơn vị). Sau 25 là 25 + 8 = 33, tiếp theo 33 + 2 = 35; kiểm tra tiếp 35 + 8 = 43.',
    step1: 'Tìm hiệu giữa các số liên tiếp: 5 − 3 = 2; 13 − 5 = 8; 15 − 13 = 2; 23 − 15 = 8; 25 − 23 = 2.',
    step2: 'Quy luật cộng xen kẽ (+2, +8): lấy 25 + 8 = 33, rồi 33 + 2 = 35.',
  }),
  makeMc({
    id: 'vio_de02_q21',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd4',
    lessonId: 'vio_b7',
    difficulty: 'co_ban',
    prompt:
      'Minh đến cửa hàng đồ chơi mua 4 quả bóng, mỗi quả giá 18 000 đồng và mua 6 chiếc ô tô đồ chơi, mỗi chiếc giá 25 000 đồng. Minh phải trả bao nhiêu tiền cho cô bán hàng?',
    imageUrl: '/assets/violympic/violympic_09_bong_oto.jpg',
    imageCaption: 'Quả bóng giá 18 000 đồng và ô tô đồ chơi giá 25 000 đồng',
    options: ['198 000 đồng', '258 000 đồng', '222 000 đồng', '168 000 đồng'],
    correctLetter: 'c',
    explanation:
      'Tiền mua bóng: 18 000 × 4 = 72 000 (đồng). Tiền mua ô tô: 25 000 × 6 = 150 000 (đồng). Tổng số tiền phải trả: 72 000 + 150 000 = 222 000 (đồng).',
    step1: 'Tính riêng số tiền mua 4 quả bóng (18 000 × 4) và số tiền mua 6 chiếc ô tô (25 000 × 6).',
    step2: 'Cộng hai khoản tiền vừa tính: 72 000 + 150 000.',
  }),
  makeFill({
    id: 'vio_de02_q22',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt:
      'Một tờ giấy được cắt thành mảnh hình vuông và mảnh hình chữ nhật có diện tích như hình trên. Tính chu vi của tờ giấy ban đầu (đơn vị: cm).',
    imageUrl: '/assets/violympic/violympic_02_to_giay_144_64.jpg',
    imageCaption: 'Mảnh hình chữ nhật diện tích 144 cm² và mảnh hình vuông diện tích 64 cm²',
    inputLabel: 'Chu vi tờ giấy ban đầu (cm):',
    acceptedAnswers: ['68', '68cm'],
    displayAnswer: '68 cm',
    explanation:
      'Cạnh hình vuông là 8 cm vì 8 × 8 = 64. Chiều dài mảnh hình chữ nhật: 144 : 8 = 18 (cm). Chiều dài tờ giấy: 18 + 8 = 26 (cm). Chu vi: (26 + 8) × 2 = 68 (cm).',
    step1: 'Từ diện tích hình vuông 64 cm², tìm được cạnh hình vuông là 8 cm.',
    step2: 'Tính chiều dài mảnh hình chữ nhật 144 : 8 = 18 cm, tổng chiều dài 26 cm rồi tính chu vi (26 + 8) × 2.',
  }),
  makeFill({
    id: 'vio_de02_q23',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'van_dung',
    prompt:
      'Dùng tất cả 12 hình vuông có cạnh 2 cm để ghép thành một hình chữ nhật sao cho các hình vuông không chồng lên nhau và không để lại khoảng trống. Chiều dài nhỏ nhất có thể của hình chữ nhật là bao nhiêu cm?',
    inputLabel: 'Chiều dài nhỏ nhất (cm):',
    acceptedAnswers: ['8', '8cm'],
    displayAnswer: '8 cm',
    explanation:
      'Các cách xếp theo số ô: 1 × 12, 2 × 6, 3 × 4. Chiều dài nhỏ nhất ứng với 4 ô: 4 × 2 = 8 (cm).',
    step1: 'Liệt kê các cách ghép 12 ô thành hình chữ nhật: 1 × 12, 2 × 6, 3 × 4.',
    step2: 'Cách ghép 3 × 4 cho chiều dài nhỏ nhất là 4 ô → 4 × 2 = 8 cm.',
  }),
  makeMc({
    id: 'vio_de02_q24',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b3',
    difficulty: 'van_dung',
    prompt:
      'Với giá trị nào dưới đây của m thì biểu thức 2027 − 111 × m có giá trị nhỏ nhất?',
    options: ['m = 1', 'm = 2', 'm = 0', 'm = 3'],
    correctLetter: 'd',
    explanation:
      'Trong hiệu 2027 − 111 × m, số bị trừ không đổi nên hiệu nhỏ nhất khi số trừ (111 × m) lớn nhất, tức m lớn nhất. Thử các giá trị m = 0, 1, 2, 3 được 2027, 1916, 1805, 1694 → nhỏ nhất tại m = 3.',
    step1: 'Nhận xét: số bị trừ 2027 không đổi, muốn hiệu nhỏ nhất thì số trừ 111 × m phải lớn nhất.',
    step2: 'Chọn giá trị lớn nhất của m trong 4 phương án là m = 3.',
  }),
  makeFill({
    id: 'vio_de02_q25',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd2',
    lessonId: 'vio_b4',
    difficulty: 'nang_cao',
    prompt: 'Quan sát hai phép tính hình học trên và tìm số cần điền vào dấu hỏi chấm:',
    imageUrl: '/assets/violympic/violympic_06_hinh_vuong_thoi.jpg',
    imageCaption: '2 hình vuông + 1 hình thoi = 20; 3 hình vuông + 2 hình thoi = 34; tìm giá trị hình thoi',
    inputLabel: 'Giá trị của hình thoi xanh:',
    acceptedAnswers: ['8'],
    displayAnswer: '8',
    explanation:
      'Lấy hàng thứ hai trừ hàng thứ nhất: một hình vuông + một hình thoi = 34 − 20 = 14. Lấy hàng thứ nhất trừ tổng 14 được một hình vuông = 20 − 14 = 6. Suy ra hình thoi = 14 − 6 = 8.',
    step1: 'Lấy hiệu hàng thứ hai và hàng thứ nhất: 1 hình vuông + 1 hình thoi = 34 − 20 = 14.',
    step2: 'Thay vào hàng thứ nhất: 1 hình vuông = 20 − 14 = 6, suy ra 1 hình thoi = 14 − 6 = 8.',
  }),
  makeFill({
    id: 'vio_de02_q26',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd3',
    lessonId: 'vio_b6',
    difficulty: 'nang_cao',
    prompt:
      'Có 8 hình vuông nhỏ y hệt nhau. Lan và Vân xếp theo hai cách khác nhau (như hình trên). Chu vi hình Vân xếp nhỏ hơn chu vi hình Lan xếp là 30 cm.\nVậy chu vi của một hình vuông nhỏ là bao nhiêu cm?',
    imageUrl: '/assets/violympic/violympic_05_lan_van_8_vuong.jpg',
    imageCaption: 'Cách xếp của Lan (1 hàng × 8 ô) và cách xếp của Vân (2 hàng × 4 ô)',
    inputLabel: 'Chu vi một hình vuông nhỏ (cm):',
    acceptedAnswers: ['20', '20cm'],
    displayAnswer: '20 cm',
    explanation:
      'Hình Lan có chu vi bằng 2 × (8 + 1) = 18 cạnh ô vuông. Hình Vân có chu vi bằng 2 × (4 + 2) = 12 cạnh ô vuông. Hiệu 6 cạnh dài 30 cm nên cạnh một ô vuông là 30 : 6 = 5 (cm). Chu vi một ô vuông là 5 × 4 = 20 (cm).',
    step1: 'Tính chu vi hai hình theo đơn vị là cạnh ô vuông nhỏ: Lan = 18 cạnh, Vân = 12 cạnh.',
    step2: 'Hiệu 6 cạnh bằng 30 cm → 1 cạnh = 5 cm → chu vi 1 hình vuông nhỏ = 5 × 4 = 20 cm.',
  }),
  makeFill({
    id: 'vio_de02_q27',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b1',
    difficulty: 'nang_cao',
    prompt:
      'Mật khẩu máy tính là một số tự nhiên có 7 chữ số, trong đó:\n• Ba chữ số ở lớp đơn vị theo đúng thứ tự là số chẵn nhỏ nhất có ba chữ số khác nhau\n• Ba chữ số ở lớp nghìn theo đúng thứ tự là số gấp 8 lần số ở lớp đơn vị\n• Chữ số ở lớp triệu là số lẻ bé nhất có một chữ số.\nHãy tìm mật khẩu máy tính đó.',
    inputLabel: 'Mật khẩu máy tính (số có 7 chữ số):',
    acceptedAnswers: ['1816102', '1 816 102'],
    displayAnswer: '1 816 102',
    explanation:
      'Số chẵn nhỏ nhất có ba chữ số khác nhau là 102 (lớp đơn vị). Lớp nghìn: 102 × 8 = 816. Chữ số lẻ bé nhất có một chữ số là 1 (hàng triệu). Ghép ba lớp lại được mật khẩu là 1 816 102.',
    step1: 'Tìm từng lớp: lớp đơn vị là số chẵn nhỏ nhất có 3 chữ số khác nhau (102); lớp triệu là số lẻ bé nhất có 1 chữ số (1).',
    step2: 'Tính lớp nghìn bằng 102 × 8 = 816 rồi ghép theo thứ tự lớp triệu – lớp nghìn – lớp đơn vị.',
  }),
  makeMc({
    id: 'vio_de02_q28',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd4',
    lessonId: 'vio_b8',
    difficulty: 'nang_cao',
    prompt:
      'Trong một hộp có một số loại bút. Tổng số bút trong hộp không ít hơn 7. Khi lấy ra 4 chiếc bút bất kỳ thì trong đó có ít nhất một chiếc bút đỏ. Khi lấy ra 5 chiếc bút bất kỳ thì trong đó có ít nhất một chiếc bút xanh. Hỏi trong hộp có bao nhiêu bút đỏ, bao nhiêu bút xanh?',
    options: [
      '5 bút đỏ, 4 bút xanh',
      '3 bút đỏ, 4 bút xanh',
      '4 bút đỏ, 5 bút xanh',
      '4 bút đỏ, 3 bút xanh',
    ],
    correctLetter: 'd',
    explanation:
      'Vì lấy 4 bút bất kì đều có ít nhất 1 bút đỏ nên số bút không phải màu đỏ không quá 3 chiếc. Vì lấy 5 bút bất kì đều có ít nhất 1 bút xanh nên số bút không phải màu xanh không quá 4 chiếc. Tổng số bút không vượt quá 3 + 4 = 7, mà đề cho không ít hơn 7, nên có đúng 7 bút gồm 4 bút đỏ và 3 bút xanh.',
    step1: 'Từ điều kiện "lấy 4 bút bất kì luôn có bút đỏ" suy ra số bút không đỏ nhiều nhất là 3 chiếc.',
    step2: 'Tương tự, số bút không xanh nhiều nhất là 4 chiếc; kết hợp tổng ≥ 7 suy ra có đúng 4 bút đỏ và 3 bút xanh.',
  }),
  makeFill({
    id: 'vio_de02_q29',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'van_dung',
    prompt: 'Có bao nhiêu số lẻ có sáu chữ số?',
    inputLabel: 'Số lượng số lẻ có 6 chữ số:',
    acceptedAnswers: ['450000', '450 000', '450000số'],
    displayAnswer: '450 000',
    explanation:
      'Các số lẻ có 6 chữ số chạy từ 100 001 đến 999 999, hai số lẻ liên tiếp cách nhau 2 đơn vị. Số lượng là: (999 999 − 100 001) : 2 + 1 = 450 000 (số).',
    step1: 'Xác định số lẻ nhỏ nhất có 6 chữ số (100 001) và số lẻ lớn nhất có 6 chữ số (999 999).',
    step2: 'Áp dụng công thức đếm số hạng dãy cách đều 2 đơn vị: (Số cuối − Số đầu) : 2 + 1.',
  }),
  makeFill({
    id: 'vio_de02_q30',
    examId: 'vio_vtruong_de02',
    topicId: 'vio_cd1',
    lessonId: 'vio_b2',
    difficulty: 'van_dung',
    prompt:
      'Cho hai số chẵn liên tiếp có tổng bằng 194. Số chẵn lớn hơn trong hai số đó là bao nhiêu?',
    inputLabel: 'Số chẵn lớn hơn:',
    acceptedAnswers: ['98'],
    displayAnswer: '98',
    explanation:
      'Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị. Số lớn là: (194 + 2) : 2 = 98 (số bé là 96, tổng đúng bằng 194).',
    step1: 'Hiệu của hai số chẵn liên tiếp luôn bằng 2.',
    step2: 'Số lớn = (Tổng + Hiệu) : 2 = (194 + 2) : 2.',
  }),
];

export const TOAN_VIOLYMPIC_QUESTIONS: Question[] = [
  ...VIOLYMPIC_DE01_QUESTIONS,
  ...VIOLYMPIC_DE02_QUESTIONS,
];
