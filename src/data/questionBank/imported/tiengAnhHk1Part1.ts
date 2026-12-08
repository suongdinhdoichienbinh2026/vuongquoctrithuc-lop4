import {
  ConvenientCalcQuestion,
  EssayQuestion,
  MatchingPairsQuestion,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
} from '../../../types/curriculum';

const EXAM_ID = 'ta_dc_hk1_full';

interface McSpec {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  imageUrl?: string;
  imageCaption?: string;
  options: Array<{ id: string; text: string; imageUrl?: string }>;
  correctOptionId: string;
  explanation: string;
  step1: string;
  step2: string;
  points?: number;
}

function makeMc(spec: McSpec): MultipleChoiceQuestion {
  const correctOpt = spec.options.find((o) => o.id === spec.correctOptionId);
  return {
    id: spec.id,
    subjectId: 'tieng_anh',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [EXAM_ID],
    type: 'multiple_choice',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    contextPassage: spec.contextPassage,
    imageUrl: spec.imageUrl,
    imageCaption: spec.imageCaption,
    points: spec.points ?? 1,
    options: spec.options,
    correctOptionId: spec.correctOptionId,
    explanation: spec.explanation,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Đáp án đúng là "${correctOpt?.text ?? ''}". ${spec.explanation}`,
    },
    rubricGuide: `Chọn đúng phương án "${correctOpt?.text ?? ''}" đạt tối đa ${spec.points ?? 1} điểm.`,
  };
}

interface FillSpec {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  expression: string;
  inlineLetterBlanks?: boolean;
  contextPassage?: string;
  imageUrl?: string;
  imageCaption?: string;
  steps: Array<{
    id: string;
    label: string;
    placeholder: string;
    acceptedAnswers: string[];
    displayAnswer: string;
    points: number;
  }>;
  explanation: string;
  step1: string;
  step2: string;
}

function makeFill(spec: FillSpec): ConvenientCalcQuestion {
  const totalPoints =
    Math.round(spec.steps.reduce((sum, s) => sum + s.points, 0) * 100) / 100;
  const answerSummary = spec.steps.map((s) => s.displayAnswer).join(' / ');
  const isInlineMissingLetters =
    spec.inlineLetterBlanks ??
    (spec.lessonId === 'ta_b3_dien_chu_con_thieu_1' ||
      spec.lessonId === 'ta_b4_dien_chu_con_thieu_2');
  return {
    id: spec.id,
    subjectId: 'tieng_anh',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [EXAM_ID],
    type: 'convenient_calc',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    contextPassage: spec.contextPassage,
    imageUrl: spec.imageUrl,
    imageCaption: spec.imageCaption,
    expression: spec.expression,
    ...(isInlineMissingLetters ? { inlineLetterBlanks: true } : {}),
    steps: spec.steps,
    points: totalPoints,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Đáp án chuẩn: "${answerSummary}". ${spec.explanation}`,
    },
    rubricGuide: `Điền đúng "${answerSummary}" đạt tối đa ${totalPoints} điểm.`,
  };
}

interface OrderSpec {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
  translationHint: string;
  step1: string;
  step2: string;
}

function makeOrder(spec: OrderSpec): SentenceOrderQuestion {
  return {
    id: spec.id,
    subjectId: 'tieng_anh',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [EXAM_ID],
    type: 'sentence_order',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    instruction:
      'Bấm lần lượt vào từng thẻ từ bên dưới để sắp xếp thành câu tiếng Anh hoàn chỉnh. Bấm vào từ đã chọn nếu muốn bỏ ra.',
    words: spec.words,
    correctSentence: spec.correctSentence,
    acceptedSentences: spec.acceptedSentences,
    translationHint: spec.translationHint,
    points: 1,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Câu hoàn chỉnh: "${spec.correctSentence}" (${spec.translationHint}).`,
    },
    rubricGuide: `Sắp xếp đúng thứ tự từ thành câu "${spec.correctSentence}" đạt 1 điểm.`,
  };
}

const NHI_PASSAGE =
  "Hello. I am Nhi. I go to school every morning from Monday to Friday. I also go to school on Monday, Tuesday and Thursday afternoons because I have English class. After school, I usually play badminton with my older brother. I don't go to school on Saturday and Sunday. On Saturdays, I help my mom to clean the house. On Sundays, I get up at 8 o'clock. After breakfast, I visit my grandparents with my parents.";

export const TIENG_ANH_HK1_PART1_QUESTIONS: Question[] = [
  // =========================================================================
  // PART 1: Reorder the letters (8 items — chữ cái đã đảo hoàn toàn tránh lộ đáp án) -> Chuyên đề 1 / Bài 1
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p01_q01',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 1: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\nn / l / d / E / g / a / n',
    options: [
      { id: 'a', text: 'England' },
      { id: 'b', text: 'Enlgand' },
      { id: 'c', text: 'Engladn' },
      { id: 'd', text: 'Engand' },
    ],
    correctOptionId: 'a',
    explanation: 'Các chữ cái n, l, d, E, g, a, n sắp xếp thành England (nước Anh).',
    step1: 'Tìm chữ cái viết hoa đứng đầu tên quốc gia (chữ E) và đếm đủ 7 chữ cái.',
    step2: 'Tên nước Anh trong tiếng Anh bắt đầu bằng "Eng-" và kết thúc bằng "-land".',
  }),
  makeMc({
    id: 'ta_hk1_p01_q02',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 2: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\nt / i / B / n / a / r / i',
    options: [
      { id: 'a', text: 'Britian' },
      { id: 'b', text: 'Britain' },
      { id: 'c', text: 'Birtain' },
      { id: 'd', text: 'Britani' },
    ],
    correctOptionId: 'b',
    explanation: 'Các chữ cái t, i, B, n, a, r, i sắp xếp thành Britain (nước Anh).',
    step1: 'Chữ cái viết hoa đứng đầu là B; từ có 7 chữ cái với hai chữ i.',
    step2: 'Nhớ cách viết chuẩn của từ chỉ nước Anh trong Unit 1: Bri-tain.',
  }),
  makeMc({
    id: 'ta_hk1_p01_q03',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 3: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\np / a / J / n / a',
    options: [
      { id: 'a', text: 'Japen' },
      { id: 'b', text: 'Janpa' },
      { id: 'c', text: 'Japan' },
      { id: 'd', text: 'Japna' },
    ],
    correctOptionId: 'c',
    explanation: 'Các chữ cái p, a, J, n, a sắp xếp thành Japan (Nhật Bản).',
    step1: 'Chữ cái viết hoa đứng đầu là J; từ gồm 5 chữ cái có 2 chữ a.',
    step2: 'Ghép hai âm tiết quen thuộc: Ja-pan.',
  }),
  makeMc({
    id: 'ta_hk1_p01_q04',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 4: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\ns / l / i / A / a / r / u / t / a',
    options: [
      { id: 'a', text: 'Austraila' },
      { id: 'b', text: 'Autralia' },
      { id: 'c', text: 'Austrlia' },
      { id: 'd', text: 'Australia' },
    ],
    correctOptionId: 'd',
    explanation: 'Các chữ cái s, l, i, A, a, r, u, t, a sắp xếp thành Australia (nước Úc).',
    step1: 'Chữ cái viết hoa đứng đầu là A; từ có 9 chữ cái.',
    step2: 'Chia theo âm đọc: Aus-tra-li-a.',
  }),
  makeMc({
    id: 'ta_hk1_p01_q05',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 5: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\nt / m / V / a / n / i / e',
    options: [
      { id: 'a', text: 'Vietnam' },
      { id: 'b', text: 'Veitnam' },
      { id: 'c', text: 'Vietman' },
      { id: 'd', text: 'Vietanm' },
    ],
    correctOptionId: 'a',
    explanation: 'Các chữ cái t, m, V, a, n, i, e sắp xếp thành Vietnam (hoặc Viet Nam — Việt Nam).',
    step1: 'Chữ cái viết hoa đứng đầu là V.',
    step2: 'Ghép hai tiếng quen thuộc: Viet-nam.',
  }),
  makeMc({
    id: 'ta_hk1_p01_q06',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 6: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\ny / a / M / s / i / l / a / a',
    options: [
      { id: 'a', text: 'Malayisa' },
      { id: 'b', text: 'Malaysia' },
      { id: 'c', text: 'Malasyia' },
      { id: 'd', text: 'Malaysai' },
    ],
    correctOptionId: 'b',
    explanation: 'Các chữ cái y, a, M, s, i, l, a, a sắp xếp thành Malaysia (Ma-lai-xi-a).',
    step1: 'Chữ cái viết hoa đứng đầu là M; từ có 8 chữ cái.',
    step2: 'Đọc theo từng phần: Ma-lay-sia.',
  }),
  makeMc({
    id: 'ta_hk1_p01_q07',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 7: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\nl / a / T / d / n / h / i / a',
    options: [
      { id: 'a', text: 'Thialand' },
      { id: 'b', text: 'Thailnad' },
      { id: 'c', text: 'Thailand' },
      { id: 'd', text: 'Tailand' },
    ],
    correctOptionId: 'c',
    explanation: 'Các chữ cái l, a, T, d, n, h, i, a sắp xếp thành Thailand (Thái Lan).',
    step1: 'Bắt đầu bằng tổ hợp "Th-" viết hoa chữ T.',
    step2: 'Ghép hai phần: Thai + land.',
  }),
  makeMc({
    id: 'ta_hk1_p01_q08',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b1_xep_chu_quoc_gia',
    prompt: 'Part 1 – Câu 8: Sắp xếp các chữ cái bị xáo trộn sau thành tên quốc gia đúng:\nc / n / F / e / r / a',
    options: [
      { id: 'a', text: 'Frnace' },
      { id: 'b', text: 'Franec' },
      { id: 'c', text: 'Farce' },
      { id: 'd', text: 'France' },
    ],
    correctOptionId: 'd',
    explanation: 'Các chữ cái c, n, F, e, r, a sắp xếp thành France (nước Pháp).',
    step1: 'Chữ cái viết hoa đứng đầu là F; từ gồm 6 chữ cái.',
    step2: 'Nhớ âm đầu "Fr-" và vần "-ance" → France.',
  }),

  // =========================================================================
  // PART 2: Reorder the words to make the correct sentences (5 items) -> Chuyên đề 4 / Bài 10
  // =========================================================================
  makeOrder({
    id: 'ta_hk1_p02_q01',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b10_xep_cau_co_ban',
    prompt: 'Part 2 – Câu 1: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['from', 'are', 'Where', 'you', '?'],
    correctSentence: 'Where are you from?',
    translationHint: 'Bạn đến từ đâu?',
    step1: 'Đây là câu hỏi có dấu hỏi chấm (?) và từ để hỏi "Where" viết hoa.',
    step2: 'Áp dụng mẫu câu hỏi quê quán Unit 1: Where + are + you + from?',
  }),
  makeOrder({
    id: 'ta_hk1_p02_q02',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b10_xep_cau_co_ban',
    prompt: 'Part 2 – Câu 2: Sắp xếp các từ sau thành câu khẳng định đúng:',
    words: ['Mondays', 'have', 'on', 'I', 'English', '.'],
    correctSentence: 'I have English on Mondays.',
    translationHint: 'Mình có môn Tiếng Anh vào các ngày thứ Hai.',
    step1: 'Chủ ngữ là "I", động từ là "have", môn học là "English".',
    step2: 'Áp dụng cấu trúc: I + have + môn học + on + thứ (số nhiều).',
  }),
  makeOrder({
    id: 'ta_hk1_p02_q03',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b10_xep_cau_co_ban',
    prompt: 'Part 2 – Câu 3: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['he', 'from', 'Where', 'is', '?'],
    correctSentence: 'Where is he from?',
    translationHint: 'Anh ấy đến từ đâu?',
    step1: 'Từ để hỏi "Where" đứng đầu câu, đi với động từ to be "is" cho chủ ngữ "he".',
    step2: 'Áp dụng cấu trúc: Where + is + he + from?',
  }),
  makeOrder({
    id: 'ta_hk1_p02_q04',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b10_xep_cau_co_ban',
    difficulty: 'van_dung',
    prompt: 'Part 2 – Câu 4: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['do', 'want', 'What', 'you', 'eat', 'to', '?'],
    correctSentence: 'What do you want to eat?',
    translationHint: 'Bạn muốn ăn gì?',
    step1: 'Từ để hỏi "What" đứng đầu, tiếp theo là trợ động từ "do" và chủ ngữ "you".',
    step2: 'Áp dụng mẫu câu Unit 4: What do you want to + động từ nguyên mẫu (eat)?',
  }),
  makeOrder({
    id: 'ta_hk1_p02_q05',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b10_xep_cau_co_ban',
    prompt: 'Part 2 – Câu 5: Sắp xếp các từ sau thành câu khẳng định đúng:',
    words: ['Lucy', 'Japan', 'from', 'is', '.'],
    correctSentence: 'Lucy is from Japan.',
    translationHint: 'Lucy đến từ Nhật Bản.',
    step1: 'Tìm chủ ngữ chỉ người là "Lucy" và động từ to be "is".',
    step2: 'Áp dụng mẫu câu giới thiệu quê quán: Tên riêng + is + from + tên quốc gia.',
  }),

  // =========================================================================
  // PART 3: Translate into English (5 items — TỰ LUẬN ĐIỀN VÀO CHỖ TRỐNG) -> Chuyên đề 7 / Bài 22
  // =========================================================================
  makeFill({
    id: 'ta_hk1_p03_q01',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b22_dich_cau_tieng_anh',
    prompt: 'Part 3 – Câu 1: Dịch câu tiếng Việt sau sang tiếng Anh (Translate into English):',
    expression: 'Rất vui được gặp lại bạn.',
    steps: [
      {
        id: 'p03_1',
        label: 'Viết câu tiếng Anh vào chỗ trống:',
        placeholder: 'Ví dụ: Nice to ...',
        acceptedAnswers: ['Nice to see you again.', 'Nice to meet you again.'],
        displayAnswer: 'Nice to see you again.',
        points: 1,
      },
    ],
    explanation: '"Nice to see you again." nghĩa là "Rất vui được gặp lại bạn."',
    step1: 'Chú ý cụm từ "gặp lại" trong tiếng Anh có từ "again".',
    step2: 'Mẫu câu chào khi gặp lại ai đó trong Unit 1: Nice to see you again.',
  }),
  makeFill({
    id: 'ta_hk1_p03_q02',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b22_dich_cau_tieng_anh',
    prompt: 'Part 3 – Câu 2: Dịch đoạn hội thoại sau sang tiếng Anh (Translate into English):',
    expression: 'Bạn đến từ đâu? – Mình đến từ Nhật Bản.',
    steps: [
      {
        id: 'p03_2_q',
        label: 'Câu hỏi (Bạn đến từ đâu?):',
        placeholder: 'Nhập câu hỏi tiếng Anh...',
        acceptedAnswers: ['Where are you from?'],
        displayAnswer: 'Where are you from?',
        points: 0.5,
      },
      {
        id: 'p03_2_a',
        label: 'Câu trả lời (Mình đến từ Nhật Bản.):',
        placeholder: 'Nhập câu trả lời tiếng Anh...',
        acceptedAnswers: ["I'm from Japan.", 'I am from Japan.'],
        displayAnswer: "I'm from Japan.",
        points: 0.5,
      },
    ],
    explanation: 'Hỏi quê quán của "bạn": Where are you from? Trả lời: I\'m from Japan (Nhật Bản).',
    step1: 'Từ để hỏi quê quán là "Where", chủ ngữ "you" đi với "are".',
    step2: 'Nhật Bản là "Japan", ghép thành: Where are you from? – I\'m from Japan.',
  }),
  makeFill({
    id: 'ta_hk1_p03_q03',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b22_dich_cau_tieng_anh',
    prompt: 'Part 3 – Câu 3: Dịch đoạn hội thoại sau sang tiếng Anh (Translate into English):',
    expression: 'Anh ấy đến từ đâu? – Anh ấy đến từ nước Úc.',
    steps: [
      {
        id: 'p03_3_q',
        label: 'Câu hỏi (Anh ấy đến từ đâu?):',
        placeholder: 'Nhập câu hỏi tiếng Anh...',
        acceptedAnswers: ['Where is he from?', "Where's he from?"],
        displayAnswer: 'Where is he from?',
        points: 0.5,
      },
      {
        id: 'p03_3_a',
        label: 'Câu trả lời (Anh ấy đến từ nước Úc.):',
        placeholder: 'Nhập câu trả lời tiếng Anh...',
        acceptedAnswers: ["He's from Australia.", 'He is from Australia.'],
        displayAnswer: "He's from Australia.",
        points: 0.5,
      },
    ],
    explanation: 'Anh ấy là "he" (đi với "is"), nước Úc là "Australia".',
    step1: 'Xác định đại từ "anh ấy" là "he", đi với động từ to be "is".',
    step2: 'Nước Úc trong tiếng Anh là "Australia" → Where is he from? – He\'s from Australia.',
  }),
  makeFill({
    id: 'ta_hk1_p03_q04',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b22_dich_cau_tieng_anh',
    prompt: 'Part 3 – Câu 4: Dịch đoạn hội thoại sau sang tiếng Anh (Translate into English):',
    expression: 'Cô ấy đến từ đâu? – Cô ấy đến từ Mỹ.',
    steps: [
      {
        id: 'p03_4_q',
        label: 'Câu hỏi (Cô ấy đến từ đâu?):',
        placeholder: 'Nhập câu hỏi tiếng Anh...',
        acceptedAnswers: ['Where is she from?', "Where's she from?"],
        displayAnswer: 'Where is she from?',
        points: 0.5,
      },
      {
        id: 'p03_4_a',
        label: 'Câu trả lời (Cô ấy đến từ Mỹ.):',
        placeholder: 'Nhập câu trả lời tiếng Anh...',
        acceptedAnswers: ["She's from America.", 'She is from America.', "She's from the USA.", 'She is from the USA.'],
        displayAnswer: "She's from America.",
        points: 0.5,
      },
    ],
    explanation: 'Cô ấy là "she" (đi với "is"), nước Mỹ là "America".',
    step1: 'Đại từ "cô ấy" là "she", dùng với "is".',
    step2: 'Nước Mỹ là "America" → Where is she from? – She\'s from America.',
  }),
  makeFill({
    id: 'ta_hk1_p03_q05',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b22_dich_cau_tieng_anh',
    prompt: 'Part 3 – Câu 5: Dịch đoạn hội thoại sau sang tiếng Anh (Translate into English):',
    expression: 'Anh ấy đến từ đâu? – Anh ấy đến từ Sing-ga-po.',
    steps: [
      {
        id: 'p03_5_q',
        label: 'Câu hỏi (Anh ấy đến từ đâu?):',
        placeholder: 'Nhập câu hỏi tiếng Anh...',
        acceptedAnswers: ['Where is he from?', "Where's he from?"],
        displayAnswer: 'Where is he from?',
        points: 0.5,
      },
      {
        id: 'p03_5_a',
        label: 'Câu trả lời (Anh ấy đến từ Sing-ga-po.):',
        placeholder: 'Nhập câu trả lời tiếng Anh...',
        acceptedAnswers: ["He's from Singapore.", 'He is from Singapore.'],
        displayAnswer: "He's from Singapore.",
        points: 0.5,
      },
    ],
    explanation: 'Anh ấy là "he", Sing-ga-po là "Singapore" → Where is he from? – He\'s from Singapore.',
    step1: 'Chủ ngữ "anh ấy" là "he" nên câu hỏi là "Where is he from?".',
    step2: 'Tên nước Sing-ga-po viết là "Singapore".',
  }),

  // =========================================================================
  // PART 4: Write the time (6 analog SVG clocks) -> Chuyên đề 2 / Bài 5
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p04_q01',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b5_xem_dong_ho_viet_gio',
    prompt: 'Part 4 – Câu 1: Quan sát đồng hồ và chọn cách viết giờ tiếng Anh đúng:',
    imageUrl: '/assets/english_hk1/clocks/clock_08_00.svg',
    imageCaption: 'Đồng hồ câu 1 (Part 4)',
    options: [
      { id: 'a', text: "eight o'clock" },
      { id: 'b', text: 'eight thirty' },
      { id: 'c', text: "twelve o'clock" },
      { id: 'd', text: "nine o'clock" },
    ],
    correctOptionId: 'a',
    explanation: 'Kim ngắn chỉ số 8, kim dài chỉ số 12 → 8:00 đọc là "eight o\'clock".',
    step1: 'Quan sát kim ngắn (kim giờ) chỉ số 8 và kim dài (kim phút) chỉ số 12.',
    step2: 'Giờ đúng (phút = 00) dùng cấu trúc: số giờ + o\'clock.',
  }),
  makeMc({
    id: 'ta_hk1_p04_q02',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b5_xem_dong_ho_viet_gio',
    prompt: 'Part 4 – Câu 2: Quan sát đồng hồ và chọn cách viết giờ tiếng Anh đúng:',
    imageUrl: '/assets/english_hk1/clocks/clock_02_30.svg',
    imageCaption: 'Đồng hồ câu 2 (Part 4)',
    options: [
      { id: 'a', text: "two o'clock" },
      { id: 'b', text: 'two thirty' },
      { id: 'c', text: 'six ten' },
      { id: 'd', text: 'three thirty' },
    ],
    correctOptionId: 'b',
    explanation: 'Kim ngắn nằm giữa 2 và 3, kim dài chỉ số 6 (30 phút) → 2:30 đọc là "two thirty".',
    step1: 'Kim phút chỉ số 6 tương ứng 30 phút (thirty).',
    step2: 'Kim giờ đã qua số 2 nhưng chưa tới số 3 → 2 giờ 30 phút = two thirty.',
  }),
  makeMc({
    id: 'ta_hk1_p04_q03',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b5_xem_dong_ho_viet_gio',
    prompt: 'Part 4 – Câu 3: Quan sát đồng hồ và chọn cách viết giờ tiếng Anh đúng:',
    imageUrl: '/assets/english_hk1/clocks/clock_07_00.svg',
    imageCaption: 'Đồng hồ câu 3 (Part 4)',
    options: [
      { id: 'a', text: 'seven fifteen' },
      { id: 'b', text: "six o'clock" },
      { id: 'c', text: "seven o'clock" },
      { id: 'd', text: 'seven thirty' },
    ],
    correctOptionId: 'c',
    explanation: 'Kim ngắn chỉ số 7, kim dài chỉ số 12 → 7:00 đọc là "seven o\'clock".',
    step1: 'Kim giờ chỉ đúng số 7, kim phút chỉ số 12.',
    step2: 'Giờ đúng 7:00 viết là "seven o\'clock".',
  }),
  makeMc({
    id: 'ta_hk1_p04_q04',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b5_xem_dong_ho_viet_gio',
    prompt: 'Part 4 – Câu 4: Quan sát đồng hồ và chọn cách viết giờ tiếng Anh đúng:',
    imageUrl: '/assets/english_hk1/clocks/clock_05_00.svg',
    imageCaption: 'Đồng hồ câu 4 (Part 4)',
    options: [
      { id: 'a', text: "four o'clock" },
      { id: 'b', text: 'five thirty' },
      { id: 'c', text: 'five fifteen' },
      { id: 'd', text: "five o'clock" },
    ],
    correctOptionId: 'd',
    explanation: 'Kim ngắn chỉ số 5, kim dài chỉ số 12 → 5:00 đọc là "five o\'clock".',
    step1: 'Kim giờ chỉ đúng số 5, kim phút chỉ số 12.',
    step2: 'Giờ đúng 5:00 viết là "five o\'clock".',
  }),
  makeMc({
    id: 'ta_hk1_p04_q05',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b5_xem_dong_ho_viet_gio',
    difficulty: 'van_dung',
    prompt: 'Part 4 – Câu 5: Quan sát đồng hồ và chọn cách viết giờ tiếng Anh đúng:',
    imageUrl: '/assets/english_hk1/clocks/clock_07_45.svg',
    imageCaption: 'Đồng hồ câu 5 (Part 4)',
    options: [
      { id: 'a', text: 'seven forty-five' },
      { id: 'b', text: 'eight forty-five' },
      { id: 'c', text: 'seven fifteen' },
      { id: 'd', text: 'nine thirty-five' },
    ],
    correctOptionId: 'a',
    explanation: 'Kim dài chỉ số 9 (45 phút), kim ngắn gần tới số 8 (tức là qua số 7) → 7:45 đọc là "seven forty-five".',
    step1: 'Kim phút chỉ số 9 là 45 phút (forty-five).',
    step2: 'Kim giờ nằm giữa 7 và 8 (chưa đến 8 giờ) → 7:45 = seven forty-five.',
  }),
  makeMc({
    id: 'ta_hk1_p04_q06',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b5_xem_dong_ho_viet_gio',
    prompt: 'Part 4 – Câu 6: Quan sát đồng hồ và chọn cách viết giờ tiếng Anh đúng:',
    imageUrl: '/assets/english_hk1/clocks/clock_10_00.svg',
    imageCaption: 'Đồng hồ câu 6 (Part 4)',
    options: [
      { id: 'a', text: "two o'clock" },
      { id: 'b', text: "ten o'clock" },
      { id: 'c', text: 'ten thirty' },
      { id: 'd', text: "eleven o'clock" },
    ],
    correctOptionId: 'b',
    explanation: 'Kim ngắn chỉ số 10, kim dài chỉ số 12 → 10:00 đọc là "ten o\'clock".',
    step1: 'Kim giờ chỉ số 10, kim phút chỉ số 12.',
    step2: 'Giờ đúng 10:00 đọc là "ten o\'clock".',
  }),

  // =========================================================================
  // PART 5: Read and choose the matching clock (6 items with 4 SVG clock choices each) -> Chuyên đề 2 / Bài 6
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p05_q01',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b6_doc_gio_chon_dong_ho',
    prompt: 'Part 5 – Câu 1: Đọc giờ tiếng Anh và chọn mặt đồng hồ hiển thị đúng: "six thirty"',
    options: [
      { id: 'a', text: 'Đồng hồ 1', imageUrl: '/assets/english_hk1/clocks/clock_06_30.svg' },
      { id: 'b', text: 'Đồng hồ 2', imageUrl: '/assets/english_hk1/clocks/clock_06_00.svg' },
      { id: 'c', text: 'Đồng hồ 3', imageUrl: '/assets/english_hk1/clocks/clock_03_30.svg' },
      { id: 'd', text: 'Đồng hồ 4', imageUrl: '/assets/english_hk1/clocks/clock_07_30.svg' },
    ],
    correctOptionId: 'a',
    explanation: 'Six thirty là 6:30 — kim phút chỉ số 6; kim giờ nằm giữa số 6 và số 7.',
    step1: 'Đổi "six thirty" sang số: 6 giờ 30 phút (6:30).',
    step2: 'Tìm đồng hồ có kim dài chỉ số 6 và kim ngắn ở giữa số 6 và số 7.',
  }),
  makeMc({
    id: 'ta_hk1_p05_q02',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b6_doc_gio_chon_dong_ho',
    prompt: 'Part 5 – Câu 2: Đọc giờ tiếng Anh và chọn mặt đồng hồ hiển thị đúng: "ten o\'clock"',
    options: [
      { id: 'a', text: 'Đồng hồ 1', imageUrl: '/assets/english_hk1/clocks/clock_10_30.svg' },
      { id: 'b', text: 'Đồng hồ 2', imageUrl: '/assets/english_hk1/clocks/clock_10_00.svg' },
      { id: 'c', text: 'Đồng hồ 3', imageUrl: '/assets/english_hk1/clocks/clock_02_00.svg' },
      { id: 'd', text: 'Đồng hồ 4', imageUrl: '/assets/english_hk1/clocks/clock_12_10.svg' },
    ],
    correctOptionId: 'b',
    explanation: "Ten o'clock là 10:00 — kim phút chỉ số 12; kim giờ chỉ đúng số 10.",
    step1: 'Đổi "ten o\'clock" sang số: 10 giờ đúng (10:00).',
    step2: 'Tìm đồng hồ có kim dài chỉ số 12 và kim ngắn chỉ số 10.',
  }),
  makeMc({
    id: 'ta_hk1_p05_q03',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b6_doc_gio_chon_dong_ho',
    difficulty: 'van_dung',
    prompt: 'Part 5 – Câu 3: Đọc giờ tiếng Anh và chọn mặt đồng hồ hiển thị đúng: "seven fifteen"',
    options: [
      { id: 'a', text: 'Đồng hồ 1', imageUrl: '/assets/english_hk1/clocks/clock_07_45.svg' },
      { id: 'b', text: 'Đồng hồ 2', imageUrl: '/assets/english_hk1/clocks/clock_03_35.svg' },
      { id: 'c', text: 'Đồng hồ 3', imageUrl: '/assets/english_hk1/clocks/clock_07_15.svg' },
      { id: 'd', text: 'Đồng hồ 4', imageUrl: '/assets/english_hk1/clocks/clock_07_30.svg' },
    ],
    correctOptionId: 'c',
    explanation: 'Seven fifteen là 7:15 — kim phút chỉ số 3; kim giờ nằm nhích qua số 7 một chút.',
    step1: 'Đổi "seven fifteen" sang số: 7 giờ 15 phút (7:15).',
    step2: '15 phút tương ứng kim dài chỉ số 3; kim ngắn ngay sau số 7.',
  }),
  makeMc({
    id: 'ta_hk1_p05_q04',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b6_doc_gio_chon_dong_ho',
    difficulty: 'van_dung',
    prompt: 'Part 5 – Câu 4: Đọc giờ tiếng Anh và chọn mặt đồng hồ hiển thị đúng: "four forty-five"',
    options: [
      { id: 'a', text: 'Đồng hồ 1', imageUrl: '/assets/english_hk1/clocks/clock_04_15.svg' },
      { id: 'b', text: 'Đồng hồ 2', imageUrl: '/assets/english_hk1/clocks/clock_09_20.svg' },
      { id: 'c', text: 'Đồng hồ 3', imageUrl: '/assets/english_hk1/clocks/clock_05_45.svg' },
      { id: 'd', text: 'Đồng hồ 4', imageUrl: '/assets/english_hk1/clocks/clock_04_45.svg' },
    ],
    correctOptionId: 'd',
    explanation: 'Four forty-five là 4:45 — kim phút chỉ số 9; kim giờ nằm giữa số 4 và số 5 (gần số 5).',
    step1: 'Đổi "four forty-five" sang số: 4 giờ 45 phút (4:45).',
    step2: '45 phút tương ứng kim dài chỉ số 9; kim ngắn nằm giữa số 4 và số 5.',
  }),
  makeMc({
    id: 'ta_hk1_p05_q05',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b6_doc_gio_chon_dong_ho',
    prompt: 'Part 5 – Câu 5: Đọc giờ tiếng Anh và chọn mặt đồng hồ hiển thị đúng: "eleven o\'clock"',
    options: [
      { id: 'a', text: 'Đồng hồ 1', imageUrl: '/assets/english_hk1/clocks/clock_11_00.svg' },
      { id: 'b', text: 'Đồng hồ 2', imageUrl: '/assets/english_hk1/clocks/clock_11_30.svg' },
      { id: 'c', text: 'Đồng hồ 3', imageUrl: '/assets/english_hk1/clocks/clock_01_00.svg' },
      { id: 'd', text: 'Đồng hồ 4', imageUrl: '/assets/english_hk1/clocks/clock_10_00.svg' },
    ],
    correctOptionId: 'a',
    explanation: "Eleven o'clock là 11:00 — kim phút chỉ số 12; kim giờ chỉ đúng số 11.",
    step1: 'Đổi "eleven o\'clock" sang số: 11 giờ đúng (11:00).',
    step2: 'Tìm đồng hồ có kim dài chỉ số 12 và kim ngắn chỉ số 11.',
  }),
  makeMc({
    id: 'ta_hk1_p05_q06',
    topicId: 'ta_cd2_dong_ho_thoi_gian',
    lessonId: 'ta_b6_doc_gio_chon_dong_ho',
    difficulty: 'van_dung',
    prompt: 'Part 5 – Câu 6: Đọc giờ tiếng Anh và chọn mặt đồng hồ hiển thị đúng: "nine fifteen"',
    options: [
      { id: 'a', text: 'Đồng hồ 1', imageUrl: '/assets/english_hk1/clocks/clock_09_45.svg' },
      { id: 'b', text: 'Đồng hồ 2', imageUrl: '/assets/english_hk1/clocks/clock_09_15.svg' },
      { id: 'c', text: 'Đồng hồ 3', imageUrl: '/assets/english_hk1/clocks/clock_03_45.svg' },
      { id: 'd', text: 'Đồng hồ 4', imageUrl: '/assets/english_hk1/clocks/clock_09_30.svg' },
    ],
    correctOptionId: 'b',
    explanation: 'Nine fifteen là 9:15 — kim phút chỉ số 3; kim giờ nằm ngay sau số 9.',
    step1: 'Đổi "nine fifteen" sang số: 9 giờ 15 phút (9:15).',
    step2: '15 phút là kim dài chỉ số 3, kim ngắn ở khoảng giữa 9 và 10 (gần số 9).',
  }),

  // =========================================================================
  // PART 6: Fill in the missing letters (16 items — TỰ LUẬN ĐIỀN VÀO CHỖ TRỐNG ĐÚNG ĐỊNH DẠNG ĐỀ) -> Chuyên đề 1 / Bài 3
  // =========================================================================
  makeFill({
    id: 'ta_hk1_p06_q01',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 1: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__et  __p',
    steps: [
      {
        id: 'p06_1',
        label: 'Viết từ/cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['get up', 'g, u', 'g u', 'gu'],
        displayAnswer: 'get up',
        points: 1,
      },
    ],
    explanation: 'Điền g và u được "get up" (thức dậy).',
    step1: 'Đây là hoạt động đầu tiên mỗi buổi sáng trong Unit 2.',
    step2: 'Cụm từ "thức dậy" viết là get up.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q02',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 2: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'h__v__  brea__f__st',
    steps: [
      {
        id: 'p06_2',
        label: 'Viết từ/cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['have breakfast', 'a, e, k, a', 'a e k a', 'aeka'],
        displayAnswer: 'have breakfast',
        points: 1,
      },
    ],
    explanation: 'Điền a, e, k, a được "have breakfast" (ăn sáng).',
    step1: 'Đây là cụm từ chỉ bữa ăn buổi sáng.',
    step2: 'Chú ý viết đúng chính tả: have + break-fast.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q03',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 3: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__ri__ain',
    steps: [
      {
        id: 'p06_3',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['Britain', 'b, t', 'b t', 'bt'],
        displayAnswer: 'Britain',
        points: 1,
      },
    ],
    explanation: 'Điền B và t được "Britain" (nước Anh).',
    step1: 'Đây là tên quốc gia đã học ở Unit 1.',
    step2: 'Nước Anh viết là B-r-i-t-a-i-n.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q04',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 4: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'V__et__am',
    steps: [
      {
        id: 'p06_4',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['Vietnam', 'Viet Nam', 'i, n', 'i n', 'in'],
        displayAnswer: 'Vietnam',
        points: 1,
      },
    ],
    explanation: 'Điền i và n được "Vietnam" (hoặc Viet Nam — Việt Nam).',
    step1: 'Tên đất nước Việt Nam bắt đầu bằng chữ V.',
    step2: 'Ghép đầy đủ: V-i-e-t-n-a-m.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q05',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 5: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__o  to  s__ho__l',
    steps: [
      {
        id: 'p06_5',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['go to school', 'g, c, o', 'g c o', 'gco'],
        displayAnswer: 'go to school',
        points: 1,
      },
    ],
    explanation: 'Điền g, c, o được "go to school" (đi học).',
    step1: 'Cụm từ chỉ hoạt động đến trường hằng ngày.',
    step2: 'Chú ý "school" có 2 chữ o (s-c-h-o-o-l).',
  }),
  makeFill({
    id: 'ta_hk1_p06_q06',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 6: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__m__ric__',
    steps: [
      {
        id: 'p06_6',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['America', 'a, e, a', 'a e a', 'aea'],
        displayAnswer: 'America',
        points: 1,
      },
    ],
    explanation: 'Điền A, e, a được "America" (nước Mỹ).',
    step1: 'Đây là tên nước Mỹ trong Unit 1.',
    step2: 'Đánh vần từng chữ: A-m-e-r-i-c-a.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q07',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 7: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__o  __o  sch____l',
    steps: [
      {
        id: 'p06_7',
        label: 'Điền trực tiếp các chữ cái còn thiếu:',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['go to school', 'g, t, o, o', 'g, t, oo', 'g t oo', 'gtoo'],
        displayAnswer: 'go to school',
        points: 1,
      },
    ],
    explanation: 'Điền g, t, o, o được "go to school" (đi học).',
    step1: 'Cụm từ chỉ hoạt động đến trường gồm 3 tiếng: go + to + school.',
    step2: 'Ở giữa "sch____l" thiếu hai chữ o ("o" và "o") → go to school.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q08',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 8: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__ha__l__nd',
    steps: [
      {
        id: 'p06_8',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['Thailand', 't, i, a', 't i a', 'tia'],
        displayAnswer: 'Thailand',
        points: 1,
      },
    ],
    explanation: 'Điền T, i, a được "Thailand" (Thái Lan).',
    step1: 'Đây là tên một quốc gia Đông Nam Á kết thúc bằng "-land".',
    step2: 'Đánh vần: T-h-a-i-l-a-n-d.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q09',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 9: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'c__ic__en',
    steps: [
      {
        id: 'p06_9',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['chicken', 'h, k', 'h k', 'hk'],
        displayAnswer: 'chicken',
        points: 1,
      },
    ],
    explanation: 'Điền h và k được "chicken" (thịt gà / con gà).',
    step1: 'Đây là từ chỉ món ăn rất quen thuộc trong Unit 4.',
    step2: 'Chú ý cụm "ck" ở giữa: c-h-i-c-k-e-n.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q10',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 10: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'g__  t__  b__d',
    steps: [
      {
        id: 'p06_10',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['go to bed', 'o, o, e', 'o o e', 'ooe'],
        displayAnswer: 'go to bed',
        points: 1,
      },
    ],
    explanation: 'Điền o, o, e được "go to bed" (đi ngủ).',
    step1: 'Đây là hoạt động cuối cùng vào buổi tối trong Unit 2.',
    step2: 'Cái giường là "bed" (chữ e), ghép thành "go to bed".',
  }),
  makeFill({
    id: 'ta_hk1_p06_q11',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 11: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__av__  l__nc__',
    steps: [
      {
        id: 'p06_11',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['have lunch', 'h, e, u, h', 'h e u h', 'heuh'],
        displayAnswer: 'have lunch',
        points: 1,
      },
    ],
    explanation: 'Điền h, e, u, h được "have lunch" (ăn trưa).',
    step1: 'Đây là cụm từ chỉ bữa ăn buổi trưa trong Unit 2.',
    step2: 'Bữa trưa là "lunch" (l-u-n-c-h) → have lunch.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q12',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 12: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'ha__e  di__ne__',
    steps: [
      {
        id: 'p06_12',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['have dinner', 'v, n, r', 'v n r', 'vnr'],
        displayAnswer: 'have dinner',
        points: 1,
      },
    ],
    explanation: 'Điền v, n, r được "have dinner" (ăn tối).',
    step1: 'Cụm từ chỉ bữa ăn buổi tối trong Unit 2.',
    step2: 'Chú ý "dinner" có hai chữ n: d-i-n-n-e-r.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q13',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 13: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__o  h__me__or__',
    steps: [
      {
        id: 'p06_13',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['do homework', 'd, o, w, k', 'd o w k', 'dowk'],
        displayAnswer: 'do homework',
        points: 1,
      },
    ],
    explanation: 'Điền d, o, w, k được "do homework" (làm bài tập về nhà).',
    step1: 'Làm bài tập về nhà dùng động từ "do".',
    step2: 'Ghép home + work → do homework.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q14',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 14: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__ick__ng',
    steps: [
      {
        id: 'p06_14',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['kicking', 'k, i', 'k i', 'ki'],
        displayAnswer: 'kicking',
        points: 1,
      },
    ],
    explanation: 'Điền k và i được "kicking" (đang đá bóng / đá).',
    step1: 'Động từ "đá" trong môn bóng đá là "kick".',
    step2: 'Thêm đuôi "-ing" vào sau "kick" → kicking.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q15',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 15: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'j__mp__ng',
    steps: [
      {
        id: 'p06_15',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['jumping', 'u, i', 'u i', 'ui'],
        displayAnswer: 'jumping',
        points: 1,
      },
    ],
    explanation: 'Điền u và i được "jumping" (đang nhảy).',
    step1: 'Động từ "nhảy" là "jump".',
    step2: 'Thêm đuôi "-ing" vào sau "jump" → jumping.',
  }),
  makeFill({
    id: 'ta_hk1_p06_q16',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b3_dien_chu_con_thieu_1',
    prompt: 'Part 6 – Câu 16: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__lay__ng  fo__tba__l',
    steps: [
      {
        id: 'p06_16',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['playing football', 'p, i, o, l', 'p i o l', 'piol'],
        displayAnswer: 'playing football',
        points: 1,
      },
    ],
    explanation: 'Điền p, i, o, l được "playing football" (đang chơi bóng đá).',
    step1: 'Cụm từ chỉ hành động đang chơi bóng đá.',
    step2: 'Kiểm tra hai chữ o trong "foot" và hai chữ l trong "ball" → playing football.',
  }),

  // =========================================================================
  // PART 7: Circle the correct answer (10 items) -> Chuyên đề 3 / Bài 7
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p07_q01',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: 'Part 7 – Câu 1: What time is it?',
    options: [
      { id: 'a', text: "It's five o'clock." },
      { id: 'b', text: 'five time' },
      { id: 'c', text: 'It ten' },
      { id: 'd', text: "It's fiveteen." },
    ],
    correctOptionId: 'a',
    explanation: "Mẫu câu trả lời giờ đúng: It's + số giờ + o'clock → It's five o'clock.",
    step1: 'Đây là câu hỏi giờ: "What time is it?" (Mấy giờ rồi?).',
    step2: 'Câu trả lời chuẩn bắt đầu bằng "It\'s ..." và có từ "o\'clock" cho giờ chẵn.',
  }),
  makeMc({
    id: 'ta_hk1_p07_q02',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: 'Part 7 – Câu 2: What time ______ it?',
    options: [
      { id: 'a', text: 'are' },
      { id: 'b', text: 'is' },
      { id: 'c', text: 'on' },
      { id: 'd', text: 'at' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "it" đi với động từ to be "is" → What time is it?',
    step1: 'Nhìn vào chủ ngữ "it" phía sau chỗ trống.',
    step2: 'Mẫu câu hỏi giờ quen thuộc: What time is it?',
  }),
  makeMc({
    id: 'ta_hk1_p07_q03',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: "Part 7 – Câu 3: What time is it? – It ______ 9 o'clock.",
    options: [
      { id: 'a', text: 'are' },
      { id: 'b', text: 'under' },
      { id: 'c', text: 'is' },
      { id: 'd', text: 'behind' },
    ],
    correctOptionId: 'c',
    explanation: 'Chủ ngữ "It" đi với động từ to be "is" → It is 9 o\'clock.',
    step1: 'Câu trả lời đang thiếu động từ to be ngay sau chủ ngữ "It".',
    step2: 'It luôn đi với "is".',
  }),
  makeMc({
    id: 'ta_hk1_p07_q04',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: 'Part 7 – Câu 4: What ______ do you get up?',
    options: [
      { id: 'a', text: 'have' },
      { id: 'b', text: 'look' },
      { id: 'c', text: 'time' },
      { id: 'd', text: 'do' },
    ],
    correctOptionId: 'c',
    explanation: 'Cụm từ hỏi mấy giờ là "What time": What time do you get up? (Bạn thức dậy lúc mấy giờ?).',
    step1: 'Câu hỏi muốn biết thời điểm bạn thức dậy.',
    step2: 'Mẫu câu Unit 2: What time do you + hoạt động?',
  }),
  makeMc({
    id: 'ta_hk1_p07_q05',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: 'Part 7 – Câu 5: What time ______ you have lunch?',
    options: [
      { id: 'a', text: 'do' },
      { id: 'b', text: 'does' },
      { id: 'c', text: 'he' },
      { id: 'd', text: 'she' },
    ],
    correctOptionId: 'a',
    explanation: 'Với chủ ngữ "you" và động từ thường "have", ta dùng trợ động từ "do".',
    step1: 'Xác định chủ ngữ của câu là "you".',
    step2: 'Chủ ngữ you/I/we/they dùng trợ động từ "do"; he/she/it dùng "does".',
  }),
  makeMc({
    id: 'ta_hk1_p07_q06',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: 'Part 7 – Câu 6: I have dinner ______ 6.30.',
    options: [
      { id: 'a', text: 'on' },
      { id: 'b', text: 'at' },
      { id: 'c', text: 'under' },
      { id: 'd', text: 'in' },
    ],
    correctOptionId: 'b',
    explanation: 'Trước giờ cụ thể (6.30), ta luôn dùng giới từ "at": I have dinner at 6.30.',
    step1: 'Phía sau chỗ trống là giờ cụ thể "6.30".',
    step2: 'Ghi nhớ: at + giờ, on + thứ/ngày, in + tháng/buổi.',
  }),
  makeMc({
    id: 'ta_hk1_p07_q07',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    difficulty: 'van_dung',
    prompt: 'Part 7 – Câu 7: What time ______ she go to bed?',
    options: [
      { id: 'a', text: 'do' },
      { id: 'b', text: 'on' },
      { id: 'c', text: 'in' },
      { id: 'd', text: 'does' },
    ],
    correctOptionId: 'd',
    explanation: 'Chủ ngữ ngôi thứ ba số ít "she" đi với trợ động từ "does".',
    step1: 'Quan sát chủ ngữ đứng ngay sau chỗ trống là "she".',
    step2: 'Với "he / she / it" trong câu hỏi hiện tại đơn, ta dùng trợ động từ "does".',
  }),
  makeMc({
    id: 'ta_hk1_p07_q08',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: 'Part 7 – Câu 8: ______ time do you have lunch?',
    options: [
      { id: 'a', text: 'When' },
      { id: 'b', text: 'How' },
      { id: 'c', text: 'Who' },
      { id: 'd', text: 'What' },
    ],
    correctOptionId: 'd',
    explanation: 'Cụm từ hỏi giờ luôn là "What time" (không dùng When time).',
    step1: 'Ngay sau chỗ trống có danh từ "time".',
    step2: 'Cụm từ hỏi giờ chuẩn là "What time".',
  }),
  makeMc({
    id: 'ta_hk1_p07_q09',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: "Part 7 – Câu 9: I have ______ at 11 o'clock.",
    options: [
      { id: 'a', text: 'dinner' },
      { id: 'b', text: 'meals' },
      { id: 'c', text: 'lunch' },
      { id: 'd', text: 'go to bed' },
    ],
    correctOptionId: 'c',
    explanation: '11 giờ là giờ ăn trưa, đi với động từ "have" thành "have lunch".',
    step1: '11 giờ là thời điểm buổi trưa.',
    step2: 'Trong tiếng Anh: breakfast (sáng), lunch (trưa), dinner (tối).',
  }),
  makeMc({
    id: 'ta_hk1_p07_q10',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b7_trac_nghiem_gio_sinh_hoat',
    prompt: "Part 7 – Câu 10: She always gets ______ at 6 o'clock.",
    options: [
      { id: 'a', text: 'gets' },
      { id: 'b', text: 'up' },
      { id: 'c', text: 'ups' },
      { id: 'd', text: 'have' },
    ],
    correctOptionId: 'b',
    explanation: 'Cụm động từ "get up" nghĩa là thức dậy (chia với she thành "gets up", không thêm s vào up).',
    step1: 'Trước chỗ trống đã có động từ "gets".',
    step2: 'Ghép thành cụm từ thức dậy: get up → gets up.',
  }),

  // =========================================================================
  // PART 8: Fill in the missing letters (8 items — TỰ LUẬN ĐIỀN VÀO CHỖ TRỐNG ĐÚNG ĐỊNH DẠNG ĐỀ) -> Chuyên đề 1 / Bài 4
  // =========================================================================
  makeFill({
    id: 'ta_hk1_p08_q01',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 1: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'M__NDA__',
    steps: [
      {
        id: 'p08_1',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['MONDAY', 'O, Y', 'O Y', 'OY'],
        displayAnswer: 'MONDAY',
        points: 1,
      },
    ],
    explanation: 'Điền O và Y được "MONDAY" (Thứ Hai).',
    step1: 'Đây là tên một thứ trong tuần (Unit 3).',
    step2: 'Thứ Hai viết là M-O-N-D-A-Y.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q02',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 2: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__UND__Y',
    steps: [
      {
        id: 'p08_2',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['SUNDAY', 'S, A', 'S A', 'SA'],
        displayAnswer: 'SUNDAY',
        points: 1,
      },
    ],
    explanation: 'Điền S và A được "SUNDAY" (Chủ Nhật).',
    step1: 'Tên ngày cuối tuần kết thúc bằng "-DAY".',
    step2: 'Chủ Nhật viết là S-U-N-D-A-Y.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q03',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 3: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'PLA__  FOO__BAL__',
    steps: [
      {
        id: 'p08_3',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['PLAY FOOTBALL', 'Y, T, L', 'Y T L', 'YTL'],
        displayAnswer: 'PLAY FOOTBALL',
        points: 1,
      },
    ],
    explanation: 'Điền Y, T, L được "PLAY FOOTBALL" (chơi bóng đá).',
    step1: 'Cụm từ chỉ môn thể thao bóng đá.',
    step2: 'PLAY + FOOT + BALL → PLAY FOOTBALL.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q04',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 4: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'G__  SW__MM__NG',
    steps: [
      {
        id: 'p08_4',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['GO SWIMMING', 'O, I, I', 'O I I', 'OII'],
        displayAnswer: 'GO SWIMMING',
        points: 1,
      },
    ],
    explanation: 'Điền O, I, I được "GO SWIMMING" (đi bơi).',
    step1: 'Cụm từ chỉ hoạt động đi bơi.',
    step2: 'Chú ý hai chữ M và hai chữ I trong SWIMMING → GO SWIMMING.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q05',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 5: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'D__  HOM__WOR__',
    steps: [
      {
        id: 'p08_5',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['DO HOMEWORK', 'O, E, K', 'O E K', 'OEK'],
        displayAnswer: 'DO HOMEWORK',
        points: 1,
      },
    ],
    explanation: 'Điền O, E, K được "DO HOMEWORK" (làm bài tập về nhà).',
    step1: 'Đây là hoạt động làm bài tập ở nhà.',
    step2: 'DO + HOME + WORK → DO HOMEWORK.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q06',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    difficulty: 'van_dung',
    prompt: 'Part 8 – Câu 6: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__EDNESD__Y',
    steps: [
      {
        id: 'p08_6',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['WEDNESDAY', 'W, A', 'W A', 'WA'],
        displayAnswer: 'WEDNESDAY',
        points: 1,
      },
    ],
    explanation: 'Điền W và A được "WEDNESDAY" (Thứ Tư).',
    step1: 'Tên thứ Tư trong tuần bắt đầu bằng chữ W.',
    step2: 'Nhớ mẹo chính tả: WED-NES-DAY.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q07',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 7: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: '__NGL__SH',
    steps: [
      {
        id: 'p08_7',
        label: 'Viết từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập từ hoàn chỉnh...',
        acceptedAnswers: ['ENGLISH', 'E, I', 'E I', 'EI'],
        displayAnswer: 'ENGLISH',
        points: 1,
      },
    ],
    explanation: 'Điền E và I được "ENGLISH" (môn Tiếng Anh).',
    step1: 'Đây là tên môn học Tiếng Anh.',
    step2: 'Đánh vần: E-N-G-L-I-S-H.',
  }),
  makeFill({
    id: 'ta_hk1_p08_q08',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b4_dien_chu_con_thieu_2',
    prompt: 'Part 8 – Câu 8: Điền chữ cái còn thiếu (Fill in the missing letters):',
    expression: 'D__  HOU__EW__RK',
    steps: [
      {
        id: 'p08_8',
        label: 'Viết cụm từ hoàn chỉnh (hoặc điền các chữ cái còn thiếu):',
        placeholder: 'Nhập cụm từ hoàn chỉnh...',
        acceptedAnswers: ['DO HOUSEWORK', 'O, S, O', 'O S O', 'OSO'],
        displayAnswer: 'DO HOUSEWORK',
        points: 1,
      },
    ],
    explanation: 'Điền O, S, O được "DO HOUSEWORK" (làm việc nhà).',
    step1: 'Phân biệt "housework" (việc nhà) với "homework" (bài tập về nhà).',
    step2: 'DO + HOUSE + WORK → DO HOUSEWORK.',
  }),

  // =========================================================================
  // PART 9: Choose the odd one out (5 items) -> Chuyên đề 3 / Bài 8
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p09_q01',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b8_chon_tu_khac_loai',
    prompt: 'Part 9 – Câu 1: Chọn từ khác loại (Choose the odd one out):',
    options: [
      { id: 'a', text: 'evening' },
      { id: 'b', text: 'morning' },
      { id: 'c', text: 'afternoon' },
      { id: 'd', text: 'swimming' },
    ],
    correctOptionId: 'd',
    explanation: 'Swimming là hoạt động (bơi lội); 3 từ còn lại (evening, morning, afternoon) đều là các buổi trong ngày.',
    step1: 'Dịch nghĩa cả 4 từ: buổi tối, buổi sáng, buổi chiều, bơi lội.',
    step2: 'Tìm từ không thuộc nhóm "các buổi trong ngày".',
  }),
  makeMc({
    id: 'ta_hk1_p09_q02',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b8_chon_tu_khac_loai',
    prompt: 'Part 9 – Câu 2: Chọn từ khác loại (Choose the odd one out):',
    options: [
      { id: 'a', text: 'Tuesday' },
      { id: 'b', text: 'today' },
      { id: 'c', text: 'Monday' },
      { id: 'd', text: 'Sunday' },
    ],
    correctOptionId: 'b',
    explanation: 'Today nghĩa là "hôm nay", không phải tên thứ; Tuesday, Monday, Sunday đều là các thứ trong tuần.',
    step1: 'Xem 3 từ viết hoa chữ cái đầu: Tuesday, Monday, Sunday.',
    step2: 'Từ còn lại không phải tên một thứ cụ thể trong tuần là "today".',
  }),
  makeMc({
    id: 'ta_hk1_p09_q03',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b8_chon_tu_khac_loai',
    prompt: 'Part 9 – Câu 3: Chọn từ khác loại (Choose the odd one out):',
    options: [
      { id: 'a', text: 'afternoon' },
      { id: 'b', text: 'night' },
      { id: 'c', text: 'morning' },
      { id: 'd', text: 'late' },
    ],
    correctOptionId: 'd',
    explanation: 'Late là tính từ/trạng từ nghĩa là "muộn", không phải buổi trong ngày như afternoon, night, morning.',
    step1: 'Dịch nghĩa 4 từ: buổi chiều, ban đêm, buổi sáng, muộn.',
    step2: 'Từ khác nhóm buổi trong ngày là "late".',
  }),
  makeMc({
    id: 'ta_hk1_p09_q04',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b8_chon_tu_khac_loai',
    difficulty: 'van_dung',
    prompt: 'Part 9 – Câu 4: Chọn từ khác loại (Choose the odd one out):',
    options: [
      { id: 'a', text: 'chicken' },
      { id: 'b', text: 'food' },
      { id: 'c', text: 'bread' },
      { id: 'd', text: 'fish' },
    ],
    correctOptionId: 'b',
    explanation: 'Food là danh từ chung chỉ "đồ ăn"; chicken, bread, fish đều là tên món/thực phẩm cụ thể.',
    step1: 'So sánh nghĩa của 4 từ: thịt gà, đồ ăn, bánh mì, cá.',
    step2: 'Có 3 món ăn cụ thể và 1 từ chỉ nhóm chung là "food".',
  }),
  makeMc({
    id: 'ta_hk1_p09_q05',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b8_chon_tu_khac_loai',
    prompt: 'Part 9 – Câu 5: Chọn từ khác loại (Choose the odd one out):',
    options: [
      { id: 'a', text: 'green' },
      { id: 'b', text: 'orange' },
      { id: 'c', text: 'book' },
      { id: 'd', text: 'yellow' },
    ],
    correctOptionId: 'c',
    explanation: 'Book là đồ dùng học tập (quyển sách); green, orange, yellow đều là màu sắc.',
    step1: 'Nhận ra nhóm màu sắc: green (xanh lá), orange (cam), yellow (vàng).',
    step2: 'Từ không chỉ màu sắc là "book".',
  }),

  // =========================================================================
  // PART 10: Look and complete the sentences (6 cropped picture items) -> Chuyên đề 6 / Bài 18
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p10_q01',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    prompt: 'Part 10 – Câu 1: Quan sát tranh và hoàn thành câu:\nShe is from ______.',
    imageUrl: '/assets/english_hk1/p10_1_japan.png',
    imageCaption: 'Tranh minh họa câu 1 (Part 10)',
    options: [
      { id: 'a', text: 'Japan' },
      { id: 'b', text: 'Australia' },
      { id: 'c', text: 'America' },
      { id: 'd', text: 'Britain' },
    ],
    correctOptionId: 'a',
    explanation: 'Bạn nữ cầm lá cờ có chấm tròn ở giữa — đó là lá cờ Nhật Bản (Japan).',
    step1: 'Quan sát lá cờ trên tay bạn nữ trong tranh.',
    step2: 'Lá cờ nền trắng có hình tròn đỏ ở giữa là quốc kì Nhật Bản → Japan.',
  }),
  makeMc({
    id: 'ta_hk1_p10_q02',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    prompt: 'Part 10 – Câu 2: Quan sát tranh và hoàn thành câu:\nHe is from ______.',
    imageUrl: '/assets/english_hk1/p10_2_australia.png',
    imageCaption: 'Tranh minh họa câu 2 (Part 10)',
    options: [
      { id: 'a', text: 'Vietnam' },
      { id: 'b', text: 'Australia' },
      { id: 'c', text: 'Japan' },
      { id: 'd', text: 'Thailand' },
    ],
    correctOptionId: 'b',
    explanation: 'Bạn nam cầm lá cờ nước Úc (Australia) với góc cờ Liên hiệp Anh và các ngôi sao.',
    step1: 'Quan sát các ngôi sao và góc trên bên trái của lá cờ trong tranh.',
    step2: 'Đó là quốc kì nước Úc → Australia.',
  }),
  makeMc({
    id: 'ta_hk1_p10_q03',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    prompt: 'Part 10 – Câu 3: Quan sát tranh và hoàn thành câu:\nThey ______ on Sunday.',
    imageUrl: '/assets/english_hk1/p10_3_park.png',
    imageCaption: 'Tranh minh họa câu 3 (Part 10)',
    options: [
      { id: 'a', text: 'go to school' },
      { id: 'b', text: 'do housework' },
      { id: 'c', text: 'go to the park' },
      { id: 'd', text: 'listen to music' },
    ],
    correctOptionId: 'c',
    explanation: 'Hình gia đình đi chơi ở công viên / khu vui chơi → go to the park (hoặc go to the playground).',
    step1: 'Quan sát bối cảnh phía sau gia đình: có cầu trượt và khu vui chơi công viên.',
    step2: 'Chọn cụm từ chỉ hoạt động đi công viên: go to the park.',
  }),
  makeMc({
    id: 'ta_hk1_p10_q04',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    prompt: 'Part 10 – Câu 4: Quan sát tranh và hoàn thành câu:\nHe listens ______ on Saturday.',
    imageUrl: '/assets/english_hk1/p10_4_music.png',
    imageCaption: 'Tranh minh họa câu 4 (Part 10)',
    options: [
      { id: 'a', text: 'at music' },
      { id: 'b', text: 'to books' },
      { id: 'c', text: 'on music' },
      { id: 'd', text: 'to music' },
    ],
    correctOptionId: 'd',
    explanation: 'Bạn nam đeo tai nghe nhạc; cụm từ đúng là "listen to music" → He listens to music on Saturday.',
    step1: 'Bạn nam trong tranh đang đeo tai nghe (nghe nhạc).',
    step2: 'Động từ "listen" luôn đi kèm giới từ "to" → listen to music.',
  }),
  makeMc({
    id: 'ta_hk1_p10_q05',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    prompt: 'Part 10 – Câu 5: Quan sát tranh và hoàn thành câu:\nThey ______ on Monday afternoon.',
    imageUrl: '/assets/english_hk1/p10_5_football.png',
    imageCaption: 'Tranh minh họa câu 5 (Part 10)',
    options: [
      { id: 'a', text: 'play football' },
      { id: 'b', text: 'play badminton' },
      { id: 'c', text: 'go swimming' },
      { id: 'd', text: 'watch TV' },
    ],
    correctOptionId: 'a',
    explanation: 'Các bạn nhỏ đang đá bóng cùng nhau → play football.',
    step1: 'Nhìn quả bóng tròn dưới chân các bạn nhỏ trong tranh.',
    step2: 'Chơi bóng đá trong tiếng Anh là "play football".',
  }),
  makeMc({
    id: 'ta_hk1_p10_q06',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b18_nhin_tranh_hoan_thanh_cau',
    prompt: 'Part 10 – Câu 6: Quan sát tranh và hoàn thành câu:\nI ______ on Friday.',
    imageUrl: '/assets/english_hk1/p10_6_housework.png',
    imageCaption: 'Tranh minh họa câu 6 (Part 10)',
    options: [
      { id: 'a', text: 'do homework' },
      { id: 'b', text: 'do housework' },
      { id: 'c', text: 'go swimming' },
      { id: 'd', text: 'play the piano' },
    ],
    correctOptionId: 'b',
    explanation: 'Bạn nữ đang lau nhà làm việc nhà → do housework (mop the floor cũng phù hợp về nghĩa).',
    step1: 'Quan sát bạn nữ cầm cây lau nhà và xô nước.',
    step2: 'Cụm từ chỉ làm việc nhà trong chương trình lớp 4 là "do housework".',
  }),

  // =========================================================================
  // PART 11: Read then answer the questions (3 items — TỰ LUẬN ĐỂ HỌC SINH TỰ ĐIỀN) -> Chuyên đề 7 / Bài 23
  // =========================================================================
  {
    id: 'ta_hk1_p11_q01',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b23_doc_hieu_tra_loi_nhi',
    examIds: [EXAM_ID],
    type: 'essay',
    difficulty: 'van_dung',
    contextPassage: NHI_PASSAGE,
    prompt: 'Part 11 – Câu 1: Đọc đoạn văn trên và tự viết câu trả lời bằng tiếng Anh:\nWhen do you go to school, Nhi?',
    minWords: 6,
    placeholder: 'Viết câu trả lời tiếng Anh của con vào đây...',
    points: 1,
    criteria: [
      {
        id: 'p11_1_morning',
        label: 'Nêu lịch học buổi sáng (every morning from Monday to Friday)',
        keywords: ['morning', 'monday', 'friday'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'every morning from Monday to Friday',
      },
      {
        id: 'p11_1_afternoon',
        label: 'Nêu lịch học buổi chiều (Monday, Tuesday and Thursday afternoons)',
        keywords: ['tuesday', 'thursday', 'afternoon'],
        minMatches: 2,
        points: 0.5,
        sampleDetail: 'on Monday, Tuesday and Thursday afternoons',
      },
    ],
    modelAnswer:
      'I go to school every morning from Monday to Friday and on Monday, Tuesday and Thursday afternoons.',
    hints: {
      step1: 'Tìm từ khóa "go to school" ở hai câu đầu tiên của bài đọc.',
      step2: 'Gộp cả lịch học buổi sáng (from Monday to Friday) và buổi chiều (Monday, Tuesday and Thursday afternoons).',
      step3:
        'Câu trả lời chuẩn: "I go to school every morning from Monday to Friday and on Monday, Tuesday and Thursday afternoons."',
    },
    rubricGuide:
      'Nêu đúng cả lịch học sáng (từ thứ Hai đến thứ Sáu: 0,5 điểm) và lịch học chiều (thứ Hai, thứ Ba, thứ Năm: 0,5 điểm).',
  } as EssayQuestion,

  makeFill({
    id: 'ta_hk1_p11_q02',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b23_doc_hieu_tra_loi_nhi',
    contextPassage: NHI_PASSAGE,
    prompt: 'Part 11 – Câu 2: Đọc đoạn văn trên và tự viết câu trả lời bằng tiếng Anh:',
    expression: 'Do you go to school in the afternoon?',
    steps: [
      {
        id: 'p11_2',
        label: 'Viết câu trả lời tiếng Anh của con:',
        placeholder: 'Ví dụ: Yes, I do. ...',
        acceptedAnswers: [
          'Yes, I do.',
          'Yes, I do. I go to school on Monday, Tuesday and Thursday afternoons.',
          'Yes, I go to school on Monday, Tuesday and Thursday afternoons.',
          'Yes, she does.',
          'Yes',
        ],
        displayAnswer: 'Yes, I do. I go to school on Monday, Tuesday and Thursday afternoons.',
        points: 1,
      },
    ],
    explanation:
      'Nhi có đi học buổi chiều vì bạn có lớp tiếng Anh vào chiều thứ Hai, thứ Ba và thứ Năm → Yes, I do.',
    step1: 'Tìm câu chứa từ "afternoons" trong đoạn văn.',
    step2: 'Câu trả lời cho câu hỏi "Do you...?" khẳng định là "Yes, I do." (có thể nêu thêm 3 buổi chiều).',
  }),

  makeFill({
    id: 'ta_hk1_p11_q03',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b23_doc_hieu_tra_loi_nhi',
    contextPassage: NHI_PASSAGE,
    prompt: 'Part 11 – Câu 3: Đọc đoạn văn trên và tự viết câu trả lời bằng tiếng Anh:',
    expression: 'What sports do you play after school?',
    steps: [
      {
        id: 'p11_3',
        label: 'Viết câu trả lời tiếng Anh của con:',
        placeholder: 'Ví dụ: I play ...',
        acceptedAnswers: [
          'I play badminton after school.',
          'I usually play badminton after school.',
          'I usually play badminton with my older brother.',
          'I play badminton with my older brother.',
          'I play badminton.',
          'She plays badminton after school.',
          'badminton',
        ],
        displayAnswer: 'I play badminton after school.',
        points: 1,
      },
    ],
    explanation:
      'Bài đọc có câu: "After school, I usually play badminton with my older brother." → I play badminton after school.',
    step1: 'Tìm cụm từ "After school" trong đoạn văn.',
    step2: 'Môn thể thao Nhi chơi sau giờ học là "badminton" (cầu lông) → I play badminton after school.',
  }),

  // =========================================================================
  // PART 12: Read and match (1 interactive matching_pairs with 5 pairs) -> Chuyên đề 6 / Bài 19
  // =========================================================================
  {
    id: 'ta_hk1_p12_q01',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b19_noi_hoi_dap',
    examIds: [EXAM_ID],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Part 12: Đọc và nối mỗi câu hỏi ở Cột A với câu trả lời tương ứng ở Cột B (Read and match):',
    instruction:
      'Bấm chọn 1 câu hỏi ở Cột A, sau đó bấm vào câu trả lời phù hợp ở Cột B để ghép thành cặp đúng.',
    leftColumnTitle: 'Cột A (Questions)',
    rightColumnTitle: 'Cột B (Answers)',
    pairs: [
      {
        id: 'p12_1',
        leftText: 'What day is it today?',
        rightText: "It's Monday.",
      },
      {
        id: 'p12_2',
        leftText: 'What do you do on Monday?',
        rightText: 'I study at school.',
      },
      {
        id: 'p12_3',
        leftText: 'What time is it?',
        rightText: "It's six forty-five.",
      },
      {
        id: 'p12_4',
        leftText: "When's your birthday?",
        rightText: "It's in August.",
      },
      {
        id: 'p12_5',
        leftText: 'What is the date today?',
        rightText: "It's the 6th of February.",
      },
    ],
    rightOrder: ['p12_5', 'p12_3', 'p12_4', 'p12_1', 'p12_2'],
    points: 2.5,
    hints: {
      step1: 'Phân biệt nhanh từ khóa trong câu hỏi: day (thứ), do (hoạt động), time (giờ), birthday (sinh nhật), date (ngày tháng).',
      step2: 'Ghép từng câu hỏi với từ khóa tương ứng ở cột B: Monday (thứ), study (hoạt động), six forty-five (giờ), August (tháng), 6th of February (ngày tháng).',
      step3: "Đáp án chuẩn: 1–It's Monday; 2–I study at school; 3–It's six forty-five; 4–It's in August; 5–It's the 6th of February.",
    },
    rubricGuide: 'Mỗi cặp nối đúng đạt 0,5 điểm (tổng 2,5 điểm cho 5 cặp).',
  } as MatchingPairsQuestion,
];
