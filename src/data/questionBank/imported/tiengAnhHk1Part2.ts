import {
  ConvenientCalcQuestion,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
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
  underlineSentence?: string;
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
    underlineSentence: spec.underlineSentence,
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

const LINH_BIRTHDAY_PASSAGE =
  "Today is Linh's birthday. Many of Linh's classmates are coming. On the big table in the living room, there are lots of flowers, food and fruits. There is a very big birthday cake with the words on it: Happy birthday to Linh. There are ten red candles on the cake. There are also drinks such as lemonade, orange juice, milk and water. Everything looks very fresh and beautiful.";

const ALICE_FRIENDS_PASSAGE =
  "My name is Alice. I come from England and I'm studying at Primary School. I'm in class 4A. My school is in the city. I have a lot of friends. Here is a picture of my friends. This is Thu Huyen. She is from Vietnam and she can sing very well. Next to her is Jack. Jack is from England. He can play football and play the guitar. And here is Maria. She is from Australia. She can dance and play badminton very well.";

const PART18_WORD_BANK_OPTIONS = [
  { id: 'has', text: 'has' },
  { id: 'like', text: 'like' },
  { id: 'can', text: 'can' },
  { id: 'subject', text: 'subject' },
  { id: 'subjects', text: 'subjects' },
  { id: 'name', text: 'name' },
];

const PART18_WORD_BANK_BOX =
  'Các từ cho trước (Word Bank):   has   |   like   |   can   |   subject   |   subjects   |   name';

export const TIENG_ANH_HK1_PART2_QUESTIONS: Question[] = [
  // =========================================================================
  // PART 13: Order the words (6 items) -> Chuyên đề 4 / Bài 11
  // =========================================================================
  makeOrder({
    id: 'ta_hk1_p13_q01',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    prompt: 'Part 13 – Câu 1: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['it', 'What', 'is', 'today', '?', 'day'],
    correctSentence: 'What day is it today?',
    translationHint: 'Hôm nay là thứ mấy?',
    step1: 'Cụm từ để hỏi thứ trong tuần là "What day".',
    step2: 'Áp dụng mẫu câu Unit 3: What day + is + it + today?',
  }),
  makeOrder({
    id: 'ta_hk1_p13_q02',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    prompt: 'Part 13 – Câu 2: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['birthday', 'When', 'your', 'is', '?'],
    correctSentence: 'When is your birthday?',
    translationHint: 'Sinh nhật của bạn vào khi nào?',
    step1: 'Từ để hỏi "When" đứng đầu, tiếp theo là "is".',
    step2: 'Cụm danh từ "sinh nhật của bạn" là "your birthday" → When is your birthday?',
  }),
  makeOrder({
    id: 'ta_hk1_p13_q03',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    prompt: 'Part 13 – Câu 3: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['his', 'When', 'is', 'birthday', '?'],
    correctSentence: 'When is his birthday?',
    translationHint: 'Sinh nhật của anh ấy vào khi nào?',
    step1: 'Từ để hỏi "When" đứng đầu, theo sau là động từ "is".',
    step2: 'Ghép "his birthday" ở cuối câu hỏi → When is his birthday?',
  }),
  makeOrder({
    id: 'ta_hk1_p13_q04',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    prompt: 'Part 13 – Câu 4: Sắp xếp các từ sau thành câu khẳng định đúng:',
    words: ['My', 'in', 'birthday', 'is', 'August', '.'],
    correctSentence: 'My birthday is in August.',
    translationHint: 'Sinh nhật của mình vào tháng Tám.',
    step1: 'Chủ ngữ của câu là "My birthday", động từ là "is".',
    step2: 'Trước tên tháng (August) dùng giới từ "in" → My birthday is in August.',
  }),
  makeOrder({
    id: 'ta_hk1_p13_q05',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    difficulty: 'van_dung',
    prompt: 'Part 13 – Câu 5: Sắp xếp các từ sau thành hai câu hoàn chỉnh:',
    words: ['friend.', 'This', 'my', 'is', 'He', 'from', 'Singapore', 'is', '.'],
    correctSentence: 'This is my friend. He is from Singapore.',
    acceptedSentences: ['This is my friend. He is from Singapore'],
    translationHint: 'Đây là bạn của mình. Cậu ấy đến từ Sing-ga-po.',
    step1: 'Chia thành 2 câu: Câu 1 giới thiệu bạn ("This is my friend."), Câu 2 nói quê quán ("He is from Singapore.").',
    step2: 'Ghép lần lượt: This + is + my + friend. + He + is + from + Singapore + .',
  }),
  makeOrder({
    id: 'ta_hk1_p13_q06',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b11_xep_cau_thu_ngay_sinh_nhat',
    difficulty: 'van_dung',
    prompt: 'Part 13 – Câu 6: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['does', 'on', 'he', 'do', 'Sundays', 'What', '?'],
    correctSentence: 'What does he do on Sundays?',
    translationHint: 'Anh ấy làm gì vào các ngày Chủ Nhật?',
    step1: 'Bắt đầu bằng từ để hỏi "What", tiếp theo là trợ động từ "does" và chủ ngữ "he".',
    step2: 'Động từ chính "do" đứng sau chủ ngữ, cuối câu là trạng ngữ thời gian "on Sundays".',
  }),

  // =========================================================================
  // PART 14: Order the words (7 items) -> Chuyên đề 4 / Bài 12
  // =========================================================================
  makeOrder({
    id: 'ta_hk1_p14_q01',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    prompt: 'Part 14 – Câu 1: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['can', 'do,', 'you', 'Minh?', 'What'],
    correctSentence: 'What can you do, Minh?',
    translationHint: 'Bạn có thể làm gì, Minh?',
    step1: 'Từ để hỏi "What" đứng đầu, theo sau là động từ khuyết thiếu "can" và chủ ngữ "you".',
    step2: 'Tên người được gọi "Minh?" đứng cuối câu sau dấu phẩy ở "do,".',
  }),
  makeOrder({
    id: 'ta_hk1_p14_q02',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    prompt: 'Part 14 – Câu 2: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['a', 'ride', 'Can', 'horse', '?', 'you'],
    correctSentence: 'Can you ride a horse?',
    translationHint: 'Bạn có biết cưỡi ngựa không?',
    step1: 'Câu hỏi Yes/No với "Can" đưa "Can" lên đầu câu, tiếp theo là "you".',
    step2: 'Cụm động từ "cưỡi ngựa" là "ride a horse" → Can you ride a horse?',
  }),
  makeOrder({
    id: 'ta_hk1_p14_q03',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    prompt: 'Part 14 – Câu 3: Sắp xếp các từ sau thành câu khẳng định đúng:',
    words: ['cook', 'I', 'can', 'well.', 'very'],
    correctSentence: 'I can cook very well.',
    translationHint: 'Mình có thể nấu ăn rất ngon.',
    step1: 'Chủ ngữ "I" + "can" + động từ "cook".',
    step2: 'Cụm trạng từ "rất giỏi / rất tốt" là "very well." đứng cuối câu.',
  }),
  makeOrder({
    id: 'ta_hk1_p14_q04',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    prompt: 'Part 14 – Câu 4: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['Lan', 'and', 'Can', 'swim?', 'Trang'],
    correctSentence: 'Can Lan and Trang swim?',
    acceptedSentences: ['Can Trang and Lan swim?'],
    translationHint: 'Lan và Trang có biết bơi không?',
    step1: 'Đưa "Can" lên đầu câu hỏi, tiếp theo là hai chủ ngữ "Lan and Trang" (hoặc "Trang and Lan").',
    step2: 'Động từ có dấu hỏi chấm "swim?" đứng cuối câu.',
  }),
  makeOrder({
    id: 'ta_hk1_p14_q05',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    difficulty: 'van_dung',
    prompt: 'Part 14 – Câu 5: Sắp xếp các từ sau thành câu khẳng định đúng:',
    words: ['play', 'I', 'piano', 'the', 'Tuesdays.', 'on'],
    correctSentence: 'I play the piano on Tuesdays.',
    translationHint: 'Mình chơi đàn piano vào các ngày thứ Ba.',
    step1: 'Chủ ngữ "I", cụm động từ chơi nhạc cụ là "play the piano".',
    step2: 'Trạng ngữ chỉ thứ "on Tuesdays." đặt ở cuối câu.',
  }),
  makeOrder({
    id: 'ta_hk1_p14_q06',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    prompt: 'Part 14 – Câu 6: Sắp xếp các từ sau thành câu hỏi đúng:',
    words: ['do', 'What', 'you', 'on', 'Thursdays?', 'do'],
    correctSentence: 'What do you do on Thursdays?',
    translationHint: 'Bạn làm gì vào các ngày thứ Năm?',
    step1: 'Mẫu câu hỏi hoạt động theo thứ trong tuần: What do you do + on + thứ?',
    step2: 'Đặt "on Thursdays?" ở cuối câu hỏi.',
  }),
  makeOrder({
    id: 'ta_hk1_p14_q07',
    topicId: 'ta_cd4_sap_xep_cau',
    lessonId: 'ta_b12_xep_cau_kha_nang_hoat_dong',
    difficulty: 'van_dung',
    prompt: 'Part 14 – Câu 7: Sắp xếp các từ sau thành câu khẳng định đúng:',
    words: ['play', 'football', 'on', 'afternoon.', 'I', 'Sunday'],
    correctSentence: 'I play football on Sunday afternoon.',
    translationHint: 'Mình chơi bóng đá vào chiều Chủ Nhật.',
    step1: 'Chủ ngữ "I" + "play football".',
    step2: 'Cụm thời gian "vào chiều Chủ Nhật" là "on Sunday afternoon.".',
  }),

  // =========================================================================
  // PART 15: Fill in "is / isn't / are / aren't" (6 items) -> Chuyên đề 5 / Bài 13
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p15_q01',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b13_dong_tu_tobe_hien_tai',
    prompt: 'Part 15 – Câu 1: Điền "is / isn\'t / are / aren\'t" thích hợp vào hai chỗ trống:\nSam and Kate ______ students. They ______ teachers.',
    options: [
      { id: 'a', text: "are / aren't" },
      { id: 'b', text: "is / isn't" },
      { id: 'c', text: "aren't / are" },
      { id: 'd', text: "are / isn't" },
    ],
    correctOptionId: 'a',
    explanation: 'Sam and Kate là chủ ngữ số nhiều nên dùng "are / aren\'t" (Sam và Kate là học sinh. Họ không phải là giáo viên).',
    step1: 'Xác định chủ ngữ "Sam and Kate" và "They" là số nhiều (2 người trở lên).',
    step2: 'Chủ ngữ số nhiều dùng "are" (khẳng định) và "aren\'t" (phủ định).',
  }),
  makeMc({
    id: 'ta_hk1_p15_q02',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b13_dong_tu_tobe_hien_tai',
    prompt: 'Part 15 – Câu 2: Điền "is / isn\'t / are / aren\'t" thích hợp vào hai chỗ trống:\nTrang ______ from England. She ______ from Vietnam.',
    options: [
      { id: 'a', text: "is / isn't" },
      { id: 'b', text: "isn't / is" },
      { id: 'c', text: "aren't / are" },
      { id: 'd', text: "is / are" },
    ],
    correctOptionId: 'b',
    explanation: 'Trang là tên Việt Nam (chủ ngữ số ít) → Trang isn\'t from England. She is from Vietnam.',
    step1: 'Chủ ngữ "Trang" và "She" là ngôi thứ ba số ít → dùng "is / isn\'t".',
    step2: 'Trang đến từ Việt Nam (không phải nước Anh) nên chỗ trống 1 là "isn\'t", chỗ trống 2 là "is".',
  }),
  makeMc({
    id: 'ta_hk1_p15_q03',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b13_dong_tu_tobe_hien_tai',
    prompt: 'Part 15 – Câu 3: Điền "is / isn\'t / are / aren\'t" thích hợp vào hai chỗ trống:\nLina ______ nine years old. She ______ twenty-six.',
    options: [
      { id: 'a', text: "are / aren't" },
      { id: 'b', text: "isn't / is" },
      { id: 'c', text: "is / isn't" },
      { id: 'd', text: "is / aren't" },
    ],
    correctOptionId: 'c',
    explanation: 'Lina là học sinh 9 tuổi, không phải 26 tuổi; chủ ngữ số ít → is / isn\'t.',
    step1: 'Chủ ngữ "Lina" và "She" là số ít nên dùng "is" và "isn\'t".',
    step2: 'Lina 9 tuổi (khẳng định: is), không phải 26 tuổi (phủ định: isn\'t).',
  }),
  makeMc({
    id: 'ta_hk1_p15_q04',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b13_dong_tu_tobe_hien_tai',
    prompt: 'Part 15 – Câu 4: Điền "is / isn\'t / are / aren\'t" thích hợp vào hai chỗ trống:\nNick, John, Nam ______ doctors. They ______ students.',
    options: [
      { id: 'a', text: "are / aren't" },
      { id: 'b', text: "isn't / is" },
      { id: 'c', text: "aren't / is" },
      { id: 'd', text: "aren't / are" },
    ],
    correctOptionId: 'd',
    explanation: 'Nick, John, Nam (3 bạn nhỏ) là chủ ngữ số nhiều: không phải bác sĩ (aren\'t), họ là học sinh (are).',
    step1: 'Chủ ngữ gồm 3 bạn (số nhiều) nên dùng "are / aren\'t".',
    step2: 'Ba bạn là học sinh, không phải bác sĩ → aren\'t / are.',
  }),
  makeMc({
    id: 'ta_hk1_p15_q05',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b13_dong_tu_tobe_hien_tai',
    prompt: 'Part 15 – Câu 5: Điền "is / isn\'t / are / aren\'t" thích hợp vào hai chỗ trống:\nIt ______ a book. It ______ a pencil.',
    options: [
      { id: 'a', text: "is / isn't" },
      { id: 'b', text: "are / aren't" },
      { id: 'c', text: "is / aren't" },
      { id: 'd', text: "are / isn't" },
    ],
    correctOptionId: 'a',
    explanation: 'Chủ ngữ "It" số ít đi với "is / isn\'t" (Nó là một quyển sách. Nó không phải là một cây bút chì).',
    step1: 'Chủ ngữ "It" luôn đi với "is" hoặc "isn\'t".',
    step2: 'Một đồ vật đã là sách (is) thì không phải bút chì (isn\'t).',
  }),
  makeMc({
    id: 'ta_hk1_p15_q06',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b13_dong_tu_tobe_hien_tai',
    prompt: 'Part 15 – Câu 6: Điền "is / isn\'t / are / aren\'t" thích hợp vào hai chỗ trống:\nThey ______ ducks. They ______ dogs.',
    options: [
      { id: 'a', text: "is / isn't" },
      { id: 'b', text: "are / aren't" },
      { id: 'c', text: "are / isn't" },
      { id: 'd', text: "isn't / are" },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "They" số nhiều đi với "are / aren\'t" (Chúng là những con vịt. Chúng không phải là những con chó).',
    step1: 'Chủ ngữ "They" là số nhiều nên dùng "are / aren\'t".',
    step2: 'Hai vế khẳng định rồi phủ định đối lập → are / aren\'t.',
  }),

  // =========================================================================
  // PART 16: Read and write (4 items — TỰ LUẬN ĐỂ HỌC SINH TỰ ĐIỀN) -> Chuyên đề 7 / Bài 24
  // =========================================================================
  makeFill({
    id: 'ta_hk1_p16_q01',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b24_doc_hieu_dien_tu_linh',
    contextPassage: LINH_BIRTHDAY_PASSAGE,
    prompt: 'Part 16 – Câu 1: Đọc đoạn văn trên và tự điền từ/cụm từ thích hợp vào chỗ trống (Read and write):',
    expression: 'Today is __________.',
    steps: [
      {
        id: 'p16_1',
        label: 'Điền vào chỗ trống:',
        placeholder: 'Nhập cụm từ còn thiếu...',
        acceptedAnswers: ["Linh's birthday", 'Linh birthday'],
        displayAnswer: "Linh's birthday",
        points: 1,
      },
    ],
    explanation: 'Câu đầu tiên trong đoạn văn ghi rõ: "Today is Linh\'s birthday."',
    step1: 'Đọc ngay câu mở đầu của đoạn văn.',
    step2: 'Cụm từ cần điền ngay sau "Today is" là "Linh\'s birthday".',
  }),
  makeFill({
    id: 'ta_hk1_p16_q02',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b24_doc_hieu_dien_tu_linh',
    contextPassage: LINH_BIRTHDAY_PASSAGE,
    prompt: 'Part 16 – Câu 2: Đọc đoạn văn trên và tự điền từ thích hợp vào chỗ trống (Read and write):',
    expression: "Many of Linh's __________ are coming.",
    steps: [
      {
        id: 'p16_2',
        label: 'Điền vào chỗ trống:',
        placeholder: 'Nhập từ còn thiếu...',
        acceptedAnswers: ['classmates'],
        displayAnswer: 'classmates',
        points: 1,
      },
    ],
    explanation: 'Câu thứ hai trong đoạn văn: "Many of Linh\'s classmates are coming." (Nhiều bạn cùng lớp của Linh đang đến).',
    step1: 'Tìm câu có cụm "Many of Linh\'s..." trong bài đọc.',
    step2: 'Từ đứng trước "are coming" là "classmates".',
  }),
  makeFill({
    id: 'ta_hk1_p16_q03',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b24_doc_hieu_dien_tu_linh',
    difficulty: 'van_dung',
    contextPassage: LINH_BIRTHDAY_PASSAGE,
    prompt: 'Part 16 – Câu 3: Đọc đoạn văn trên và tự điền cụm từ thích hợp vào hai chỗ trống (Read and write):',
    expression: 'The birthday cake is on the __________ in the __________.',
    steps: [
      {
        id: 'p16_3_1',
        label: 'Chỗ trống 1 (on the ______):',
        placeholder: 'Ví dụ: big ...',
        acceptedAnswers: ['big table', 'table'],
        displayAnswer: 'big table',
        points: 0.5,
      },
      {
        id: 'p16_3_2',
        label: 'Chỗ trống 2 (in the ______):',
        placeholder: 'Ví dụ: living ...',
        acceptedAnswers: ['living room'],
        displayAnswer: 'living room',
        points: 0.5,
      },
    ],
    explanation: 'Bài đọc ghi: "On the big table in the living room, there are lots of flowers, food and fruits..."',
    step1: 'Tìm câu mô tả vị trí đặt bánh và hoa quả trong đoạn văn.',
    step2: 'Hai cụm từ chỉ nơi đặt bánh là "big table" và "living room".',
  }),
  makeFill({
    id: 'ta_hk1_p16_q04',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b24_doc_hieu_dien_tu_linh',
    difficulty: 'van_dung',
    contextPassage: LINH_BIRTHDAY_PASSAGE,
    prompt: 'Part 16 – Câu 4: Đọc đoạn văn trên và tự điền từ/cụm từ thích hợp vào hai chỗ trống (Read and write):',
    expression: 'There are __________ candles on the __________.',
    steps: [
      {
        id: 'p16_4_1',
        label: 'Chỗ trống 1 (There are ______ candles):',
        placeholder: 'Nhập số lượng và màu sắc...',
        acceptedAnswers: ['ten red', '10 red'],
        displayAnswer: 'ten red',
        points: 0.5,
      },
      {
        id: 'p16_4_2',
        label: 'Chỗ trống 2 (on the ______):',
        placeholder: 'Nhập danh từ còn thiếu...',
        acceptedAnswers: ['cake', 'birthday cake'],
        displayAnswer: 'cake',
        points: 0.5,
      },
    ],
    explanation: 'Bài đọc ghi rõ: "There are ten red candles on the cake." (Có 10 cây nến đỏ trên chiếc bánh).',
    step1: 'Tìm từ khóa "candles" (những cây nến) trong đoạn văn.',
    step2: 'Trước "candles" là "ten red", sau "on the" là "cake".',
  }),

  // =========================================================================
  // PART 17: Read and do the task below — True / False (ghi True/False thay vì Đúng/Sai) -> Chuyên đề 7 / Bài 25
  // =========================================================================
  {
    id: 'ta_hk1_p17_q01',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd7_doc_hieu_dich_cau',
    lessonId: 'ta_b25_doc_hieu_dung_sai_alice',
    examIds: [EXAM_ID],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    trueLabel: 'True',
    falseLabel: 'False',
    contextPassage: ALICE_FRIENDS_PASSAGE,
    prompt: 'Part 17: Read the passage and choose True or False for each statement below:',
    points: 2.5,
    statements: [
      {
        id: 'p17_s1',
        label: '1',
        text: 'Alice is from England.',
        isTrue: true,
        points: 0.5,
        explanation: 'True — Bài đọc có câu: "I come from England".',
      },
      {
        id: 'p17_s2',
        label: '2',
        text: 'Alice is a pupil at Primary School.',
        isTrue: true,
        points: 0.5,
        explanation: 'True — Bài đọc có câu: "I\'m studying at Primary School".',
      },
      {
        id: 'p17_s3',
        label: '3',
        text: 'Thu Huyen is from Japan.',
        isTrue: false,
        points: 0.5,
        explanation: 'False — Thu Huyền đến từ Việt Nam ("She is from Vietnam"), không phải Nhật Bản.',
      },
      {
        id: 'p17_s4',
        label: '4',
        text: 'Maria can dance and play the guitar.',
        isTrue: false,
        points: 0.5,
        explanation: 'False — Maria biết nhảy và chơi cầu lông ("dance and play badminton"), không phải chơi guitar.',
      },
      {
        id: 'p17_s5',
        label: '5',
        text: "Jack can swim but he can't play the guitar.",
        isTrue: false,
        points: 0.5,
        explanation: 'False — Jack biết chơi bóng đá và chơi đàn guitar ("He can play football and play the guitar").',
      },
    ],
    hints: {
      step1: 'Gạch chân tên từng nhân vật trong đoạn văn: Alice, Thu Huyen, Jack, Maria.',
      step2: 'Đối chiếu quê quán và khả năng (can...) của từng bạn với 5 nhận định để chọn True hay False.',
      step3: 'Đáp án lần lượt là: 1–True, 2–True, 3–False, 4–False, 5–False.',
    },
    rubricGuide: 'Mỗi nhận định chọn đúng True/False đạt 0,5 điểm (tổng 2,5 điểm cho 5 ý).',
  } as MultiPartChoiceQuestion,

  // =========================================================================
  // PART 18: Choose and complete (6 items — ĐÚNG DẠNG ĐỀ: chọn đáp án từ đủ 6 từ cho trước) -> Chuyên đề 5 / Bài 14
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p18_q01',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b14_chon_tu_hoan_thanh_cau',
    contextPassage: PART18_WORD_BANK_BOX,
    prompt: 'Part 18 – Câu 1: Chọn từ thích hợp từ các từ cho trước để hoàn thành câu:\nWhat ______ do you have today?',
    options: PART18_WORD_BANK_OPTIONS,
    correctOptionId: 'subjects',
    explanation: 'Mẫu câu hỏi thời khóa biểu hôm nay (Unit 7): What subjects do you have today? (dùng danh từ số nhiều "subjects").',
    step1: 'Câu hỏi về các môn học có trong ngày hôm nay.',
    step2: 'Sau "What ... do you have today?" thường hỏi nhiều môn → chọn "subjects".',
  }),
  makeMc({
    id: 'ta_hk1_p18_q02',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b14_chon_tu_hoan_thanh_cau',
    contextPassage: PART18_WORD_BANK_BOX,
    prompt: "Part 18 – Câu 2: Chọn từ thích hợp từ các từ cho trước để hoàn thành câu:\nI don't ______ apples.",
    options: PART18_WORD_BANK_OPTIONS,
    correctOptionId: 'like',
    explanation: 'Sau "don\'t" cần động từ nguyên mẫu chỉ sở thích → I don\'t like apples (Mình không thích táo).',
    step1: 'Sau trợ động từ phủ định "don\'t" cần một động từ nguyên mẫu.',
    step2: 'Động từ phù hợp với danh từ "apples" (táo) là "like".',
  }),
  makeMc({
    id: 'ta_hk1_p18_q03',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b14_chon_tu_hoan_thanh_cau',
    contextPassage: PART18_WORD_BANK_BOX,
    prompt: 'Part 18 – Câu 3: Chọn từ thích hợp từ các từ cho trước để hoàn thành câu:\nHe ______ sing well.',
    options: PART18_WORD_BANK_OPTIONS,
    correctOptionId: 'can',
    explanation: 'Trước động từ nguyên mẫu "sing" (hát), ta dùng động từ khuyết thiếu "can" (có thể) → He can sing well.',
    step1: 'Phía sau chỗ trống là động từ nguyên mẫu "sing" (không thêm s).',
    step2: 'Cấu trúc chỉ khả năng: Chủ ngữ + can + động từ nguyên mẫu.',
  }),
  makeMc({
    id: 'ta_hk1_p18_q04',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b14_chon_tu_hoan_thanh_cau',
    contextPassage: PART18_WORD_BANK_BOX,
    prompt: 'Part 18 – Câu 4: Chọn từ thích hợp từ các từ cho trước để hoàn thành câu:\nMy favorite ______ is Math.',
    options: PART18_WORD_BANK_OPTIONS,
    correctOptionId: 'subject',
    explanation: 'Động từ to be là "is" (số ít) và tên 1 môn "Math" → dùng danh từ số ít "subject".',
    step1: 'Quan sát động từ "is" (số ít) phía sau chỗ trống.',
    step2: 'Mẫu câu Unit 8: My favorite subject is + tên môn học.',
  }),
  makeMc({
    id: 'ta_hk1_p18_q05',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b14_chon_tu_hoan_thanh_cau',
    contextPassage: PART18_WORD_BANK_BOX,
    prompt: 'Part 18 – Câu 5: Chọn từ thích hợp từ các từ cho trước để hoàn thành câu:\nJohn ______ a lot of coins.',
    options: PART18_WORD_BANK_OPTIONS,
    correctOptionId: 'has',
    explanation: 'Chủ ngữ số ít "John" dùng động từ "has" (có) → John has a lot of coins (John có rất nhiều đồng xu).',
    step1: 'Chủ ngữ "John" là ngôi thứ ba số ít.',
    step2: 'Động từ diễn tả sự sở hữu đi với "John" là "has".',
  }),
  makeMc({
    id: 'ta_hk1_p18_q06',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b14_chon_tu_hoan_thanh_cau',
    contextPassage: PART18_WORD_BANK_BOX,
    prompt: 'Part 18 – Câu 6: Chọn từ thích hợp từ các từ cho trước để hoàn thành câu:\nWhat is your ______?',
    options: PART18_WORD_BANK_OPTIONS,
    correctOptionId: 'name',
    explanation: 'Câu hỏi tên quen thuộc: What is your name? (Tên của bạn là gì?).',
    step1: 'Sau tính từ sở hữu "your" cần một danh từ số ít.',
    step2: 'Mẫu câu hỏi tên cơ bản: What is your name?',
  }),

  // =========================================================================
  // PART 19: Unscramble (6 items — TỰ LUẬN ĐỂ CHỖ TRỐNG HỌC SINH TỰ ĐIỀN) -> Chuyên đề 1 / Bài 2
  // =========================================================================
  makeFill({
    id: 'ta_hk1_p19_q01',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b2_xep_chu_mon_hoc',
    prompt: 'Part 19 – Câu 1: Sắp xếp lại các chữ cái thành tên môn học đúng (Unscramble):',
    expression: 'M  S  I  C  U',
    steps: [
      {
        id: 'p19_1',
        label: 'Viết tên môn học tiếng Anh vào chỗ trống:',
        placeholder: 'Nhập tên môn học...',
        acceptedAnswers: ['MUSIC'],
        displayAnswer: 'MUSIC',
        points: 1,
      },
    ],
    explanation: 'Các chữ cái M, S, I, C, U sắp xếp thành MUSIC (môn Âm nhạc).',
    step1: 'Đây là tên môn Âm nhạc trong Unit 7.',
    step2: 'Đánh vần: M-U-S-I-C.',
  }),
  makeFill({
    id: 'ta_hk1_p19_q02',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b2_xep_chu_mon_hoc',
    prompt: 'Part 19 – Câu 2: Sắp xếp lại các chữ cái thành tên môn học đúng (Unscramble):',
    expression: 'E  L  S  I  H  N  G',
    steps: [
      {
        id: 'p19_2',
        label: 'Viết tên môn học tiếng Anh vào chỗ trống:',
        placeholder: 'Nhập tên môn học...',
        acceptedAnswers: ['ENGLISH'],
        displayAnswer: 'ENGLISH',
        points: 1,
      },
    ],
    explanation: 'Các chữ cái E, L, S, I, H, N, G sắp xếp thành ENGLISH (môn Tiếng Anh).',
    step1: 'Đây là tên môn Tiếng Anh gồm 7 chữ cái.',
    step2: 'Đánh vần: E-N-G-L-I-S-H.',
  }),
  makeFill({
    id: 'ta_hk1_p19_q03',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b2_xep_chu_mon_hoc',
    difficulty: 'van_dung',
    prompt: 'Part 19 – Câu 3: Sắp xếp lại các chữ cái thành tên môn học đúng (Unscramble):',
    expression: 'E  C  C  E  S  N  I',
    steps: [
      {
        id: 'p19_3',
        label: 'Viết tên môn học tiếng Anh vào chỗ trống:',
        placeholder: 'Nhập tên môn học...',
        acceptedAnswers: ['SCIENCE'],
        displayAnswer: 'SCIENCE',
        points: 1,
      },
    ],
    explanation: 'Các chữ cái E, C, C, E, S, N, I sắp xếp thành SCIENCE (môn Khoa học).',
    step1: 'Môn Khoa học bắt đầu bằng "SC-".',
    step2: 'Đánh vần chuẩn: S-C-I-E-N-C-E.',
  }),
  makeFill({
    id: 'ta_hk1_p19_q04',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b2_xep_chu_mon_hoc',
    prompt: 'Part 19 – Câu 4: Sắp xếp lại các chữ cái thành tên môn học đúng (Unscramble):',
    expression: 'H  A  M  T  S',
    steps: [
      {
        id: 'p19_4',
        label: 'Viết tên môn học tiếng Anh vào chỗ trống:',
        placeholder: 'Nhập tên môn học...',
        acceptedAnswers: ['MATHS'],
        displayAnswer: 'MATHS',
        points: 1,
      },
    ],
    explanation: 'Các chữ cái H, A, M, T, S sắp xếp thành MATHS (môn Toán).',
    step1: 'Môn Toán có chữ M đứng đầu và kết thúc bằng "-THS".',
    step2: 'Đánh vần: M-A-T-H-S.',
  }),
  makeFill({
    id: 'ta_hk1_p19_q05',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b2_xep_chu_mon_hoc',
    prompt: 'Part 19 – Câu 5: Sắp xếp lại các chữ cái thành tên môn học đúng (Unscramble):',
    expression: 'R  T  A',
    steps: [
      {
        id: 'p19_5',
        label: 'Viết tên môn học tiếng Anh vào chỗ trống:',
        placeholder: 'Nhập tên môn học...',
        acceptedAnswers: ['ART'],
        displayAnswer: 'ART',
        points: 1,
      },
    ],
    explanation: 'Các chữ cái R, T, A sắp xếp thành ART (môn Mĩ thuật).',
    step1: 'Môn học về vẽ tranh chỉ gồm 3 chữ cái.',
    step2: 'Đánh vần: A-R-T.',
  }),
  makeFill({
    id: 'ta_hk1_p19_q06',
    topicId: 'ta_cd1_tu_vung_chinh_ta',
    lessonId: 'ta_b2_xep_chu_mon_hoc',
    difficulty: 'van_dung',
    prompt: 'Part 19 – Câu 6: Sắp xếp lại các chữ cái thành tên môn học đúng (Unscramble):',
    expression: 'M  A  N  E  E  S  V  E  I  T',
    steps: [
      {
        id: 'p19_6',
        label: 'Viết tên môn học tiếng Anh vào chỗ trống:',
        placeholder: 'Nhập tên môn học...',
        acceptedAnswers: ['VIETNAMESE'],
        displayAnswer: 'VIETNAMESE',
        points: 1,
      },
    ],
    explanation: 'Các chữ cái M, A, N, E, E, S, V, E, I, T sắp xếp thành VIETNAMESE (môn Tiếng Việt).',
    step1: 'Bắt đầu bằng "VIETNAM-" và thêm đuôi "-ESE".',
    step2: 'Đánh vần: V-I-E-T-N-A-M-E-S-E.',
  }),

  // =========================================================================
  // PART 20: Underline the mistake and correct it (5 items — ĐÚNG ĐỊNH DẠNG ĐỀ: Gạch chân lỗi sai + Viết lại câu đúng) -> Chuyên đề 5 / Bài 15
  // =========================================================================
  makeFill({
    id: 'ta_hk1_p20_q01',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b15_tim_va_sua_loi_sai',
    difficulty: 'van_dung',
    prompt: 'Part 20 – Câu 1: Gạch chân từ bị sai rồi viết lại câu đúng (Underline the mistake and correct it):',
    expression: '',
    underlineSentence: 'What are your favorite subject?',
    steps: [
      {
        id: 'p20_1_mistake',
        label: '1. Từ bị sai đã gạch chân (bấm vào từ ở trên hoặc nhập tay):',
        placeholder: 'Nhập từ sai...',
        acceptedAnswers: ['are'],
        displayAnswer: 'are',
        points: 0.5,
      },
      {
        id: 'p20_1_rewrite',
        label: '2. Viết lại câu đúng hoàn chỉnh:',
        placeholder: 'Viết lại câu đúng...',
        acceptedAnswers: [
          'What is your favorite subject?',
          "What's your favorite subject?",
          'What is your favourite subject?',
          "What's your favourite subject?",
        ],
        displayAnswer: 'What is your favorite subject?',
        points: 0.5,
      },
    ],
    explanation: 'Danh từ "subject" là số ít nên động từ to be phải là "is", không dùng "are" → What is your favorite subject?',
    step1: 'Kiểm tra sự hòa hợp giữa động từ to be ("are") và danh từ số ít ("subject").',
    step2: 'Gạch chân từ "are" rồi sửa thành "is" và viết lại cả câu.',
  }),
  makeFill({
    id: 'ta_hk1_p20_q02',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b15_tim_va_sua_loi_sai',
    difficulty: 'van_dung',
    prompt: 'Part 20 – Câu 2: Gạch chân từ bị sai rồi viết lại câu đúng (Underline the mistake and correct it):',
    expression: '',
    underlineSentence: 'How much buildings are there at your school?',
    steps: [
      {
        id: 'p20_2_mistake',
        label: '1. Từ bị sai đã gạch chân (bấm vào từ ở trên hoặc nhập tay):',
        placeholder: 'Nhập từ sai...',
        acceptedAnswers: ['much'],
        displayAnswer: 'much',
        points: 0.5,
      },
      {
        id: 'p20_2_rewrite',
        label: '2. Viết lại câu đúng hoàn chỉnh:',
        placeholder: 'Viết lại câu đúng...',
        acceptedAnswers: ['How many buildings are there at your school?'],
        displayAnswer: 'How many buildings are there at your school?',
        points: 0.5,
      },
    ],
    explanation: '"buildings" là danh từ đếm được số nhiều nên phải dùng "How many", không dùng "How much".',
    step1: 'Xem danh từ "buildings" (các tòa nhà) là danh từ đếm được số nhiều.',
    step2: 'Gạch chân từ "much", sửa thành "many" và viết lại cả câu.',
  }),
  makeFill({
    id: 'ta_hk1_p20_q03',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b15_tim_va_sua_loi_sai',
    difficulty: 'van_dung',
    prompt: 'Part 20 – Câu 3: Gạch chân từ bị sai rồi viết lại câu đúng (Underline the mistake and correct it):',
    expression: '',
    underlineSentence: 'There is three computer rooms at my school.',
    steps: [
      {
        id: 'p20_3_mistake',
        label: '1. Từ bị sai đã gạch chân (bấm vào từ ở trên hoặc nhập tay):',
        placeholder: 'Nhập từ sai...',
        acceptedAnswers: ['is'],
        displayAnswer: 'is',
        points: 0.5,
      },
      {
        id: 'p20_3_rewrite',
        label: '2. Viết lại câu đúng hoàn chỉnh:',
        placeholder: 'Viết lại câu đúng...',
        acceptedAnswers: ['There are three computer rooms at my school.'],
        displayAnswer: 'There are three computer rooms at my school.',
        points: 0.5,
      },
    ],
    explanation: '"three computer rooms" (3 phòng tin học) là số nhiều nên dùng "There are", không dùng "There is".',
    step1: 'Số lượng phía sau là "three computer rooms" (số nhiều).',
    step2: 'Gạch chân từ "is", sửa thành "are" và viết lại cả câu.',
  }),
  makeFill({
    id: 'ta_hk1_p20_q04',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b15_tim_va_sua_loi_sai',
    difficulty: 'van_dung',
    prompt: 'Part 20 – Câu 4: Gạch chân từ bị sai rồi viết lại câu đúng (Underline the mistake and correct it):',
    expression: '',
    underlineSentence: 'When does you have English?',
    steps: [
      {
        id: 'p20_4_mistake',
        label: '1. Từ bị sai đã gạch chân (bấm vào từ ở trên hoặc nhập tay):',
        placeholder: 'Nhập từ sai...',
        acceptedAnswers: ['does'],
        displayAnswer: 'does',
        points: 0.5,
      },
      {
        id: 'p20_4_rewrite',
        label: '2. Viết lại câu đúng hoàn chỉnh:',
        placeholder: 'Viết lại câu đúng...',
        acceptedAnswers: ['When do you have English?'],
        displayAnswer: 'When do you have English?',
        points: 0.5,
      },
    ],
    explanation: 'Chủ ngữ "you" dùng trợ động từ "do", không dùng "does" → When do you have English?',
    step1: 'Xem chủ ngữ của câu hỏi là "you".',
    step2: 'Gạch chân từ "does", sửa thành "do" và viết lại cả câu.',
  }),
  makeFill({
    id: 'ta_hk1_p20_q05',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b15_tim_va_sua_loi_sai',
    difficulty: 'van_dung',
    prompt: 'Part 20 – Câu 5: Gạch chân từ bị sai rồi viết lại câu đúng (Underline the mistake and correct it):',
    expression: '',
    underlineSentence: "What's is your name?",
    steps: [
      {
        id: 'p20_5_mistake',
        label: '1. Từ bị sai đã gạch chân (bấm vào từ ở trên hoặc nhập tay):',
        placeholder: 'Nhập từ sai...',
        acceptedAnswers: ['is', "what's"],
        displayAnswer: 'is',
        points: 0.5,
      },
      {
        id: 'p20_5_rewrite',
        label: '2. Viết lại câu đúng hoàn chỉnh:',
        placeholder: 'Viết lại câu đúng...',
        acceptedAnswers: ["What's your name?", 'What is your name?'],
        displayAnswer: "What's your name?",
        points: 0.5,
      },
    ],
    explanation: '"What\'s" đã là viết tắt của "What is", nên từ "is" đứng sau bị dư. Sửa thành "What\'s your name?" hoặc "What is your name?".',
    step1: 'Tách dạng viết tắt "What\'s" ra thành "What is".',
    step2: 'Gạch chân từ thừa "is" và viết lại thành "What\'s your name?" (hoặc "What is your name?").',
  }),

  // =========================================================================
  // PART 21: Fill in the correct form of the words (7 items) -> Chuyên đề 5 / Bài 16
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p21_q01',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    prompt: 'Part 21 – Câu 1: Chọn dạng đúng của từ trong ngoặc:\nDo you like ______ (banana)?',
    options: [
      { id: 'a', text: 'bananas' },
      { id: 'b', text: 'banana' },
      { id: 'c', text: 'bananaes' },
      { id: 'd', text: 'bananies' },
    ],
    correctOptionId: 'a',
    explanation: 'Nói chung sở thích với danh từ đếm được (chuối), ta dùng số nhiều: Do you like bananas?',
    step1: 'Khi hỏi thích một loại trái cây đếm được nói chung, dùng danh từ số nhiều.',
    step2: 'Thêm "s" vào cuối "banana" → bananas.',
  }),
  makeMc({
    id: 'ta_hk1_p21_q02',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    prompt: 'Part 21 – Câu 2: Chọn dạng đúng của từ trong ngoặc:\nHow many ______ (pen) do you have?',
    options: [
      { id: 'a', text: 'pen' },
      { id: 'b', text: 'pens' },
      { id: 'c', text: 'penes' },
      { id: 'd', text: 'penning' },
    ],
    correctOptionId: 'b',
    explanation: 'Sau "How many" luôn là danh từ đếm được số nhiều → pens.',
    step1: 'Ghi nhớ cấu trúc: How many + danh từ số nhiều.',
    step2: 'Số nhiều của "pen" là "pens".',
  }),
  makeMc({
    id: 'ta_hk1_p21_q03',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    prompt: 'Part 21 – Câu 3: Chọn dạng đúng của từ trong ngoặc:\nThose are your ______ (key).',
    options: [
      { id: 'a', text: 'key' },
      { id: 'b', text: 'keies' },
      { id: 'c', text: 'keys' },
      { id: 'd', text: 'keyes' },
    ],
    correctOptionId: 'c',
    explanation: '"Those are" chỉ số nhiều; trước "y" là nguyên âm "e" nên chỉ thêm "s" → keys.',
    step1: 'Nhìn vào "Those are" — đây là cấu trúc số nhiều.',
    step2: 'Từ "key" tận cùng bằng nguyên âm + y nên thêm "s" thành "keys".',
  }),
  makeMc({
    id: 'ta_hk1_p21_q04',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    prompt: 'Part 21 – Câu 4: Chọn dạng đúng của từ trong ngoặc:\nWhose ______ (book) are these?',
    options: [
      { id: 'a', text: 'book' },
      { id: 'b', text: 'bookes' },
      { id: 'c', text: 'booking' },
      { id: 'd', text: 'books' },
    ],
    correctOptionId: 'd',
    explanation: '"are these" là số nhiều nên danh từ phải ở dạng số nhiều → books.',
    step1: 'Chú ý động từ "are" và đại từ "these" (những cái này — số nhiều).',
    step2: 'Số nhiều của "book" là "books".',
  }),
  makeMc({
    id: 'ta_hk1_p21_q05',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    difficulty: 'van_dung',
    prompt: 'Part 21 – Câu 5: Chọn dạng đúng của từ trong ngoặc:\nWhen does your ______ (bus) arrive?',
    options: [
      { id: 'a', text: 'bus' },
      { id: 'b', text: 'buses' },
      { id: 'c', text: 'buss' },
      { id: 'd', text: 'busses' },
    ],
    correctOptionId: 'a',
    explanation: 'Câu dùng trợ động từ "does" (số ít) nên danh từ giữ nguyên số ít là "bus".',
    step1: 'Quan sát trợ động từ "does" đứng trước "your ...".',
    step2: '"does" chỉ đi với chủ ngữ số ít → giữ nguyên "bus".',
  }),
  makeMc({
    id: 'ta_hk1_p21_q06',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    prompt: 'Part 21 – Câu 6: Chọn dạng đúng của từ trong ngoặc:\nHow many ______ (star) can you see?',
    options: [
      { id: 'a', text: 'star' },
      { id: 'b', text: 'stars' },
      { id: 'c', text: 'stares' },
      { id: 'd', text: 'starry' },
    ],
    correctOptionId: 'b',
    explanation: 'Sau "How many" luôn là danh từ số nhiều → stars.',
    step1: 'Nhận diện cụm "How many" (có bao nhiêu).',
    step2: 'Thêm "s" vào "star" → stars.',
  }),
  makeMc({
    id: 'ta_hk1_p21_q07',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b16_chia_danh_tu_so_nhieu',
    prompt: 'Part 21 – Câu 7: Chọn dạng đúng của từ trong ngoặc:\nCan you see two ______ (bear) there?',
    options: [
      { id: 'a', text: 'bear' },
      { id: 'b', text: 'beares' },
      { id: 'c', text: 'bears' },
      { id: 'd', text: 'bearing' },
    ],
    correctOptionId: 'c',
    explanation: 'Sau số đếm "two" (2 — từ 2 trở lên) danh từ phải ở dạng số nhiều → bears.',
    step1: 'Có số đếm "two" đứng ngay trước chỗ trống.',
    step2: 'Số nhiều của "bear" là "bears".',
  }),

  // =========================================================================
  // PART 22: Match the 16 pictures (4 clean 4-pair matching_pairs boards — hình lớn + zoom) -> Chuyên đề 6 / Bài 20
  // =========================================================================
  {
    id: 'ta_hk1_p22_q01',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b20_noi_tranh_tu_vung',
    examIds: [EXAM_ID],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Part 22 – Bảng 1 (Hàng 1): Quan sát 4 bức tranh và nối với từ tiếng Anh tương ứng (bấm "Phóng to" trên ảnh để xem rõ hơn):',
    instruction:
      'Bấm chọn từng bức tranh ở Cột A, sau đó bấm vào từ tiếng Anh tương ứng ở Cột B để ghép cặp đúng.',
    leftColumnTitle: 'Cột A (Hình minh họa)',
    rightColumnTitle: 'Cột B (Từ tiếng Anh)',
    pairs: [
      {
        id: 'p22_1_maths',
        leftText: 'Hình 1',
        leftImageUrl: '/assets/english_hk1/p22_maths.png',
        rightText: 'Maths',
      },
      {
        id: 'p22_1_basketball',
        leftText: 'Hình 2',
        leftImageUrl: '/assets/english_hk1/p22_basketball.png',
        rightText: 'Basketball',
      },
      {
        id: 'p22_1_english',
        leftText: 'Hình 3',
        leftImageUrl: '/assets/english_hk1/p22_english.png',
        rightText: 'English',
      },
      {
        id: 'p22_1_badminton',
        leftText: 'Hình 4',
        leftImageUrl: '/assets/english_hk1/p22_badminton.png',
        rightText: 'Badminton',
      },
    ],
    rightOrder: ['p22_1_badminton', 'p22_1_maths', 'p22_1_english', 'p22_1_basketball'],
    points: 2,
    hints: {
      step1: 'Quan sát bìa sách Toán 4, Tiếng Anh và hai môn thể thao bóng rổ, cầu lông.',
      step2: 'Toán = Maths, Bóng rổ = Basketball, Tiếng Anh = English, Cầu lông = Badminton.',
      step3: 'Đáp án: Hình 1–Maths; Hình 2–Basketball; Hình 3–English; Hình 4–Badminton.',
    },
    rubricGuide: 'Mỗi cặp tranh – từ nối đúng đạt 0,5 điểm (tổng 2 điểm).',
  } as MatchingPairsQuestion,

  {
    id: 'ta_hk1_p22_q02',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b20_noi_tranh_tu_vung',
    examIds: [EXAM_ID],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Part 22 – Bảng 2 (Hàng 2): Quan sát 4 bức tranh và nối với từ tiếng Anh tương ứng (bấm "Phóng to" trên ảnh để xem rõ hơn):',
    instruction:
      'Bấm chọn từng bức tranh ở Cột A, sau đó bấm vào từ tiếng Anh tương ứng ở Cột B để ghép cặp đúng.',
    leftColumnTitle: 'Cột A (Hình minh họa)',
    rightColumnTitle: 'Cột B (Từ tiếng Anh)',
    pairs: [
      {
        id: 'p22_2_music',
        leftText: 'Hình 1',
        leftImageUrl: '/assets/english_hk1/p22_music.png',
        rightText: 'Music',
      },
      {
        id: 'p22_2_football',
        leftText: 'Hình 2',
        leftImageUrl: '/assets/english_hk1/p22_football.png',
        rightText: 'Football',
      },
      {
        id: 'p22_2_september',
        leftText: 'Hình 3',
        leftImageUrl: '/assets/english_hk1/p22_september.png',
        rightText: 'September',
      },
      {
        id: 'p22_2_history',
        leftText: 'Hình 4',
        leftImageUrl: '/assets/english_hk1/p22_history.png',
        rightText: 'History',
      },
    ],
    rightOrder: ['p22_2_history', 'p22_2_september', 'p22_2_music', 'p22_2_football'],
    points: 2,
    hints: {
      step1: 'Quan sát sách Âm nhạc 4, các bạn chơi bóng đá, tờ lịch tháng 9 và sách Lịch sử 4.',
      step2: 'Âm nhạc = Music, Bóng đá = Football, Tháng 9 = September, Lịch sử = History.',
      step3: 'Đáp án: Hình 1–Music; Hình 2–Football; Hình 3–September; Hình 4–History.',
    },
    rubricGuide: 'Mỗi cặp tranh – từ nối đúng đạt 0,5 điểm (tổng 2 điểm).',
  } as MatchingPairsQuestion,

  {
    id: 'ta_hk1_p22_q03',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b20_noi_tranh_tu_vung',
    examIds: [EXAM_ID],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Part 22 – Bảng 3 (Hàng 3): Quan sát 4 bức tranh và nối với từ tiếng Anh tương ứng (bấm "Phóng to" trên ảnh để xem rõ hơn):',
    instruction:
      'Bấm chọn từng bức tranh ở Cột A, sau đó bấm vào từ tiếng Anh tương ứng ở Cột B để ghép cặp đúng.',
    leftColumnTitle: 'Cột A (Hình minh họa)',
    rightColumnTitle: 'Cột B (Từ tiếng Anh)',
    pairs: [
      {
        id: 'p22_3_august',
        leftText: 'Hình 1',
        leftImageUrl: '/assets/english_hk1/p22_august.png',
        rightText: 'August',
      },
      {
        id: 'p22_3_science',
        leftText: 'Hình 2',
        leftImageUrl: '/assets/english_hk1/p22_science.png',
        rightText: 'Science',
      },
      {
        id: 'p22_3_listen',
        leftText: 'Hình 3',
        leftImageUrl: '/assets/english_hk1/p22_listen_music.png',
        rightText: 'Listen to music',
      },
      {
        id: 'p22_3_volleyball',
        leftText: 'Hình 4',
        leftImageUrl: '/assets/english_hk1/p22_volleyball.png',
        rightText: 'Volleyball',
      },
    ],
    rightOrder: ['p22_3_listen', 'p22_3_volleyball', 'p22_3_august', 'p22_3_science'],
    points: 2,
    hints: {
      step1: 'Quan sát tờ lịch tháng 8, sách Khoa học 4, bạn nhỏ đeo tai nghe và bạn nữ đánh bóng chuyền.',
      step2: 'Tháng 8 = August, Khoa học = Science, Nghe nhạc = Listen to music, Bóng chuyền = Volleyball (lưu ý đề gốc in nhầm số 15 là Basketball, đã chuẩn hóa thành Volleyball đúng với tranh).',
      step3: 'Đáp án: Hình 1–August; Hình 2–Science; Hình 3–Listen to music; Hình 4–Volleyball.',
    },
    rubricGuide: 'Mỗi cặp tranh – từ nối đúng đạt 0,5 điểm (tổng 2 điểm).',
  } as MatchingPairsQuestion,

  {
    id: 'ta_hk1_p22_q04',
    subjectId: 'tieng_anh',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b20_noi_tranh_tu_vung',
    examIds: [EXAM_ID],
    type: 'matching_pairs',
    difficulty: 'co_ban',
    prompt: 'Part 22 – Bảng 4 (Hàng 4): Quan sát 4 bức tranh và nối với từ tiếng Anh tương ứng (bấm "Phóng to" trên ảnh để xem rõ hơn):',
    instruction:
      'Bấm chọn từng bức tranh ở Cột A, sau đó bấm vào từ tiếng Anh tương ứng ở Cột B để ghép cặp đúng.',
    leftColumnTitle: 'Cột A (Hình minh họa)',
    rightColumnTitle: 'Cột B (Từ tiếng Anh)',
    pairs: [
      {
        id: 'p22_4_art',
        leftText: 'Hình 1',
        leftImageUrl: '/assets/english_hk1/p22_art.png',
        rightText: 'Art',
      },
      {
        id: 'p22_4_housework',
        leftText: 'Hình 2',
        leftImageUrl: '/assets/english_hk1/p22_housework.png',
        rightText: 'Do housework',
      },
      {
        id: 'p22_4_vietnamese',
        leftText: 'Hình 3',
        leftImageUrl: '/assets/english_hk1/p22_vietnamese.png',
        rightText: 'Vietnamese',
      },
      {
        id: 'p22_4_swimming',
        leftText: 'Hình 4',
        leftImageUrl: '/assets/english_hk1/p22_swimming.png',
        rightText: 'Swimming',
      },
    ],
    rightOrder: ['p22_4_swimming', 'p22_4_vietnamese', 'p22_4_art', 'p22_4_housework'],
    points: 2,
    hints: {
      step1: 'Quan sát sách Mĩ thuật 4, bạn nhỏ lau nhà, sách Tiếng Việt 4 và bạn nhỏ đang bơi.',
      step2: 'Mĩ thuật = Art, Làm việc nhà = Do housework, Tiếng Việt = Vietnamese, Bơi lội = Swimming.',
      step3: 'Đáp án: Hình 1–Art; Hình 2–Do housework; Hình 3–Vietnamese; Hình 4–Swimming.',
    },
    rubricGuide: 'Mỗi cặp tranh – từ nối đúng đạt 0,5 điểm (tổng 2 điểm).',
  } as MatchingPairsQuestion,

  // =========================================================================
  // PART 23: Read and complete with "was" or "were" (4 cropped scene items — hình lớn + zoom) -> Chuyên đề 5 / Bài 17
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p23_q01',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b17_dong_tu_was_were',
    prompt: 'Part 23 – Câu 1: Quan sát tranh (bấm vào hình để phóng to) và điền "was" hoặc "were":\nWe ______ at the zoo yesterday.',
    imageUrl: '/assets/english_hk1/p23_1_zoo.png',
    imageCaption: 'Tranh câu 1 (Part 23): at the zoo — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'were' },
      { id: 'b', text: 'was' },
    ],
    correctOptionId: 'a',
    explanation: 'Chủ ngữ số nhiều "We" (chúng tôi) ở thì quá khứ dùng "were" → We were at the zoo yesterday.',
    step1: 'Xác định chủ ngữ đứng đầu câu là "We" (số nhiều).',
    step2: 'Trong thì quá khứ đơn (Unit 10): I/He/She/It + was; We/You/They + were.',
  }),
  makeMc({
    id: 'ta_hk1_p23_q02',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b17_dong_tu_was_were',
    prompt: 'Part 23 – Câu 2: Quan sát tranh (bấm vào hình để phóng to) và điền "was" hoặc "were":\nI ______ in the countryside last weekend.',
    imageUrl: '/assets/english_hk1/p23_2_countryside.png',
    imageCaption: 'Tranh câu 2 (Part 23): in the countryside — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'were' },
      { id: 'b', text: 'was' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "I" ở thì quá khứ đi với "was" → I was in the countryside last weekend.',
    step1: 'Chủ ngữ của câu là "I" (số ít).',
    step2: 'Ghi nhớ: I + was.',
  }),
  makeMc({
    id: 'ta_hk1_p23_q03',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b17_dong_tu_was_were',
    prompt: 'Part 23 – Câu 3: Quan sát tranh (bấm vào hình để phóng to) và điền "was" hoặc "were":\nShe ______ at the beach yesterday afternoon.',
    imageUrl: '/assets/english_hk1/p23_3_beach.png',
    imageCaption: 'Tranh câu 3 (Part 23): at the beach — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'was' },
      { id: 'b', text: 'were' },
    ],
    correctOptionId: 'a',
    explanation: 'Chủ ngữ "She" (số ít) ở thì quá khứ đi với "was" → She was at the beach yesterday afternoon.',
    step1: 'Xác định chủ ngữ là "She".',
    step2: 'He / She / It đi với "was".',
  }),
  makeMc({
    id: 'ta_hk1_p23_q04',
    topicId: 'ta_cd5_dien_tu_chia_tu_sua_loi',
    lessonId: 'ta_b17_dong_tu_was_were',
    prompt: 'Part 23 – Câu 4: Quan sát tranh (bấm vào hình để phóng to) và điền "was" hoặc "were":\nShe ______ at the campsite last weekend.',
    imageUrl: '/assets/english_hk1/p23_4_campsite.png',
    imageCaption: 'Tranh câu 4 (Part 23): at the campsite — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'were' },
      { id: 'b', text: 'was' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "She" đi với "was" → She was at the campsite last weekend.',
    step1: 'Chủ ngữ "She" là ngôi thứ ba số ít.',
    step2: 'Dùng "was" cho chủ ngữ "She".',
  }),

  // =========================================================================
  // PART 24: Read and put a tick (✓) or a cross (×) (4 cropped scene items) -> Chuyên đề 6 / Bài 21
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p24_q01',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b21_nhin_tranh_tick_cross',
    prompt: 'Part 24 – Câu 1: Quan sát tranh và đánh dấu Đúng (✓) hoặc Sai (×) cho câu sau:\n"They were at the zoo yesterday."',
    imageUrl: '/assets/english_hk1/p24_1_zoo.png',
    imageCaption: 'Tranh câu 1 (Part 24) — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'Đúng (✓ – Tick)' },
      { id: 'b', text: 'Sai (× – Cross)' },
    ],
    correctOptionId: 'a',
    explanation: 'Đúng (tick ✓) — Tranh vẽ sở thú (có chữ ZOO và các loài thú), khớp với "at the zoo".',
    step1: 'Quan sát địa điểm trong tranh: có cổng ZOO và nhiều loài động vật.',
    step2: 'Câu nói "at the zoo" (ở sở thú) khớp với hình vẽ → chọn Đúng (✓).',
  }),
  makeMc({
    id: 'ta_hk1_p24_q02',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b21_nhin_tranh_tick_cross',
    prompt: 'Part 24 – Câu 2: Quan sát tranh và đánh dấu Đúng (✓) hoặc Sai (×) cho câu sau:\n"I was in the garden yesterday."',
    imageUrl: '/assets/english_hk1/p24_2_beach.png',
    imageCaption: 'Tranh câu 2 (Part 24) — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'Đúng (✓ – Tick)' },
      { id: 'b', text: 'Sai (× – Cross)' },
    ],
    correctOptionId: 'b',
    explanation: 'Sai (cross ×) — Tranh vẽ bãi biển (beach) với mặt trời, sóng biển và ghế dù, không phải khu vườn (garden).',
    step1: 'Quan sát tranh: có biển, mặt trời và dù che nắng trên bãi cát.',
    step2: 'Tranh là "beach" (bãi biển), còn câu ghi "garden" (vườn) → Sai (×).',
  }),
  makeMc({
    id: 'ta_hk1_p24_q03',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b21_nhin_tranh_tick_cross',
    prompt: 'Part 24 – Câu 3: Quan sát tranh và đánh dấu Đúng (✓) hoặc Sai (×) cho câu sau:\n"They were at the zoo yesterday."',
    imageUrl: '/assets/english_hk1/p24_3_countryside.png',
    imageCaption: 'Tranh câu 3 (Part 24) — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'Đúng (✓ – Tick)' },
      { id: 'b', text: 'Sai (× – Cross)' },
    ],
    correctOptionId: 'b',
    explanation: 'Sai (cross ×) — Tranh vẽ vùng nông thôn yên bình (countryside) có nhà nhỏ, cây cối và hàng rào, không phải sở thú.',
    step1: 'Quan sát tranh: ngôi nhà vùng quê, hàng rào gỗ và cánh đồng.',
    step2: 'Tranh là "countryside" (nông thôn), không phải "zoo" (sở thú) → Sai (×).',
  }),
  makeMc({
    id: 'ta_hk1_p24_q04',
    topicId: 'ta_cd6_nhin_tranh_noi_cap',
    lessonId: 'ta_b21_nhin_tranh_tick_cross',
    prompt: 'Part 24 – Câu 4: Quan sát tranh và đánh dấu Đúng (✓) hoặc Sai (×) cho câu sau:\n"They were at the campsite yesterday."',
    imageUrl: '/assets/english_hk1/p24_4_campsite.png',
    imageCaption: 'Tranh câu 4 (Part 24) — Bấm vào hình để phóng to',
    options: [
      { id: 'a', text: 'Đúng (✓ – Tick)' },
      { id: 'b', text: 'Sai (× – Cross)' },
    ],
    correctOptionId: 'a',
    explanation: 'Đúng (tick ✓) — Tranh vẽ khu cắm trại (campsite) có lều trại giữa rừng cây, hoàn toàn khớp với câu.',
    step1: 'Quan sát tranh: có lều cắm trại và hàng cây xung quanh.',
    step2: 'Khu cắm trại là "campsite", khớp với câu → chọn Đúng (✓).',
  }),

  // =========================================================================
  // PART 25: Circle the correct answer (10 items) -> Chuyên đề 3 / Bài 9
  // =========================================================================
  makeMc({
    id: 'ta_hk1_p25_q01',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: "Part 25 – Câu 1: Chọn từ đúng để hoàn thành câu:\nWhat (am / is / are) you doing? – I'm playing badminton.",
    options: [
      { id: 'a', text: 'am' },
      { id: 'b', text: 'is' },
      { id: 'c', text: 'are' },
    ],
    correctOptionId: 'c',
    explanation: 'Chủ ngữ "you" luôn đi với động từ to be "are" → What are you doing?',
    step1: 'Xác định chủ ngữ của câu hỏi là "you".',
    step2: 'I + am; He/She/It + is; You/We/They + are.',
  }),
  makeMc({
    id: 'ta_hk1_p25_q02',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: "Part 25 – Câu 2: Chọn từ đúng để hoàn thành câu:\nHow (old / age / year) is she? – She's 16 years old.",
    options: [
      { id: 'a', text: 'old' },
      { id: 'b', text: 'age' },
      { id: 'c', text: 'year' },
    ],
    correctOptionId: 'a',
    explanation: 'Cụm từ hỏi tuổi luôn là "How old" → How old is she?',
    step1: 'Câu trả lời nói về tuổi ("16 years old").',
    step2: 'Mẫu câu hỏi tuổi chuẩn: How old + is/are + chủ ngữ?',
  }),
  makeMc({
    id: 'ta_hk1_p25_q03',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 3: Chọn từ đúng để hoàn thành câu:\nThey are 20 years (old / young / age).',
    options: [
      { id: 'a', text: 'young' },
      { id: 'b', text: 'old' },
      { id: 'c', text: 'age' },
    ],
    correctOptionId: 'b',
    explanation: 'Cấu trúc nói tuổi: số tuổi + years old → They are 20 years old.',
    step1: 'Nhìn cụm "20 years ...".',
    step2: 'Cụm cố định diễn tả số tuổi là "years old".',
  }),
  makeMc({
    id: 'ta_hk1_p25_q04',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: "Part 25 – Câu 4: Chọn từ đúng để hoàn thành câu:\nHow old (am / is / are) they? – They're 35.",
    options: [
      { id: 'a', text: 'am' },
      { id: 'b', text: 'is' },
      { id: 'c', text: 'are' },
    ],
    correctOptionId: 'c',
    explanation: 'Chủ ngữ "they" (số nhiều) đi với "are" → How old are they?',
    step1: 'Chủ ngữ của câu là "they".',
    step2: 'They luôn đi với "are".',
  }),
  makeMc({
    id: 'ta_hk1_p25_q05',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 5: Chọn từ đúng để hoàn thành câu:\nHow (much / many) buildings are there at your school?',
    options: [
      { id: 'a', text: 'many' },
      { id: 'b', text: 'much' },
    ],
    correctOptionId: 'a',
    explanation: '"buildings" là danh từ đếm được số nhiều nên phải dùng "How many".',
    step1: 'Quan sát danh từ "buildings" (các tòa nhà — đếm được, số nhiều).',
    step2: 'How many + danh từ đếm được số nhiều.',
  }),
  makeMc({
    id: 'ta_hk1_p25_q06',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 6: Chọn từ đúng để hoàn thành câu:\nHow many (dog / dogs) can you see? – Three dogs.',
    options: [
      { id: 'a', text: 'dog' },
      { id: 'b', text: 'dogs' },
    ],
    correctOptionId: 'b',
    explanation: 'Sau "How many" luôn là danh từ số nhiều → dogs.',
    step1: 'Nhìn cụm từ đứng trước là "How many".',
    step2: 'Sau "How many" dùng danh từ số nhiều "dogs".',
  }),
  makeMc({
    id: 'ta_hk1_p25_q07',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 7: Chọn từ đúng để hoàn thành câu:\nShe (can / cans) play the guitar well.',
    options: [
      { id: 'a', text: 'can' },
      { id: 'b', text: 'cans' },
    ],
    correctOptionId: 'a',
    explanation: '"can" là động từ khuyết thiếu nên không bao giờ thêm "s" dù chủ ngữ là "She".',
    step1: 'Ghi nhớ đặc điểm của động từ khuyết thiếu "can".',
    step2: 'Mọi chủ ngữ (I, you, he, she, it, we, they) đều dùng "can" nguyên dạng.',
  }),
  makeMc({
    id: 'ta_hk1_p25_q08',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 8: Chọn từ đúng để hoàn thành câu:\n(Would / Will) you like some chocolate? – Yes, please!',
    options: [
      { id: 'a', text: 'Will' },
      { id: 'b', text: 'Would' },
    ],
    correctOptionId: 'b',
    explanation: '"Would you like...?" là mẫu câu mời đồ ăn/đồ uống lịch sự (Unit 4).',
    step1: 'Câu hỏi là lời mời ăn sô-cô-la với câu đáp "Yes, please!".',
    step2: 'Mẫu lời mời chuẩn trong tiếng Anh: Would you like some...?',
  }),
  makeMc({
    id: 'ta_hk1_p25_q09',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 9: Chọn từ đúng để hoàn thành câu:\nWhat is (your / my / her) favorite subject? – I like P.E.',
    options: [
      { id: 'a', text: 'your' },
      { id: 'b', text: 'my' },
      { id: 'c', text: 'her' },
    ],
    correctOptionId: 'a',
    explanation: 'Câu trả lời bắt đầu bằng "I like..." (Mình thích...) nên câu hỏi phải hỏi người đối thoại bằng "your" (của bạn).',
    step1: 'Đọc câu trả lời: "I like P.E." (Mình thích môn Thể dục).',
    step2: 'Hỏi "bạn" (your) để người nghe trả lời "mình" (I).',
  }),
  makeMc({
    id: 'ta_hk1_p25_q10',
    topicId: 'ta_cd3_trac_nghiem_ngu_phap',
    lessonId: 'ta_b9_trac_nghiem_tong_hop',
    prompt: 'Part 25 – Câu 10: Chọn từ đúng để hoàn thành câu:\n(Where / When / What) do you have Math? – I have Math on Tuesdays.',
    options: [
      { id: 'a', text: 'Where' },
      { id: 'b', text: 'What' },
      { id: 'c', text: 'When' },
    ],
    correctOptionId: 'c',
    explanation: 'Câu trả lời chỉ thời gian "on Tuesdays" (vào các ngày thứ Ba) → từ để hỏi thời gian là "When".',
    step1: 'Chú ý thông tin trong câu trả lời: "on Tuesdays" (thời gian/thứ trong tuần).',
    step2: 'Where (ở đâu), What (cái gì), When (khi nào) → chọn "When".',
  }),
];
