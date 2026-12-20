import {
  ConvenientCalcQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
} from '../../../types/curriculum';

const TOPIC_ID = 'ta_cd9_luyen_nghe_thi_thu_hk2';
const LESSON_LISTENING = 'ta_b28_luyen_nghe_hk2';
const LESSON_MOCK_MIX = 'ta_b29_tong_hop_thi_thu_hk2';

interface MockListeningMcSpec {
  examId: string;
  qNum: number;
  audioCaption: string;
  audioScript: string;
  prompt: string;
  options: Array<{ id: string; text: string }>;
  correctOptionId: string;
  explanation: string;
  step1: string;
  step2: string;
}

function makeListeningMc(spec: MockListeningMcSpec): MultipleChoiceQuestion {
  const correctOpt = spec.options.find((o) => o.id === spec.correctOptionId);
  return {
    id: `${spec.examId}_q${String(spec.qNum).padStart(2, '0')}`,
    subjectId: 'tieng_anh',
    topicId: TOPIC_ID,
    lessonId: LESSON_LISTENING,
    examIds: [spec.examId],
    type: 'multiple_choice',
    difficulty: 'co_ban',
    prompt: `Part A – Listening (Task 1, Q${spec.qNum}): ${spec.prompt}`,
    audioLang: 'en-US',
    audioTranscriptCaption: spec.audioCaption,
    audioScript: spec.audioScript,
    points: 0.4,
    options: spec.options,
    correctOptionId: spec.correctOptionId,
    explanation: spec.explanation,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Đáp án đúng là "${correctOpt?.text ?? ''}". ${spec.explanation}`,
    },
    rubricGuide: `Chọn đúng đáp án "${correctOpt?.text ?? ''}" đạt 0.4 điểm.`,
  };
}

interface MockListeningFillSpec {
  examId: string;
  qNum: number;
  audioCaption: string;
  audioScript: string;
  sentenceWithBlank: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
  step1: string;
  step2: string;
}

function makeListeningFill(spec: MockListeningFillSpec): ConvenientCalcQuestion {
  const qId = `${spec.examId}_q${String(spec.qNum).padStart(2, '0')}`;
  return {
    id: qId,
    subjectId: 'tieng_anh',
    topicId: TOPIC_ID,
    lessonId: LESSON_LISTENING,
    examIds: [spec.examId],
    type: 'convenient_calc',
    difficulty: 'van_dung',
    prompt: `Part A – Listening (Task 2, Q${spec.qNum}): Listen and write ONE word in the blank.`,
    audioLang: 'en-US',
    audioTranscriptCaption: spec.audioCaption,
    audioScript: spec.audioScript,
    expression: spec.sentenceWithBlank,
    steps: [
      {
        id: `${qId}_blank`,
        label: 'Điền 1 từ tiếng Anh nghe được vào chỗ trống:',
        placeholder: 'Nhập 1 từ tiếng Anh...',
        acceptedAnswers: spec.acceptedAnswers,
        displayAnswer: spec.displayAnswer,
        points: 0.4,
      },
    ],
    points: 0.4,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Từ cần điền là "${spec.displayAnswer}". ${spec.explanation}`,
    },
    rubricGuide: `Viết đúng từ "${spec.displayAnswer}" đạt 0.4 điểm.`,
  };
}

interface MockMcSpec {
  examId: string;
  qNum: number;
  sectionLabel: string;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  options: Array<{ id: string; text: string }>;
  correctOptionId: string;
  explanation: string;
  step1: string;
  step2: string;
}

function makeMockMc(spec: MockMcSpec): MultipleChoiceQuestion {
  const correctOpt = spec.options.find((o) => o.id === spec.correctOptionId);
  return {
    id: `${spec.examId}_q${String(spec.qNum).padStart(2, '0')}`,
    subjectId: 'tieng_anh',
    topicId: TOPIC_ID,
    lessonId: LESSON_MOCK_MIX,
    examIds: [spec.examId],
    type: 'multiple_choice',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: `${spec.sectionLabel} (Q${spec.qNum}): ${spec.prompt}`,
    points: 0.4,
    options: spec.options,
    correctOptionId: spec.correctOptionId,
    explanation: spec.explanation,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Đáp án đúng là "${correctOpt?.text ?? ''}". ${spec.explanation}`,
    },
    rubricGuide: `Chọn đúng phương án "${correctOpt?.text ?? ''}" đạt 0.4 điểm.`,
  };
}

interface MockReadingTfSpec {
  examId: string;
  passage: string;
  statements: Array<{
    qNum: number;
    text: string;
    isTrue: boolean;
    explanation: string;
  }>;
  step1: string;
  step2: string;
}

function makeReadingTf(spec: MockReadingTfSpec): MultiPartChoiceQuestion {
  const summaryLines = spec.statements
    .map((s) => `Q${s.qNum}: ${s.isTrue ? 'True' : 'False'} (${s.explanation})`)
    .join(' | ');
  return {
    id: `${spec.examId}_q16_20`,
    subjectId: 'tieng_anh',
    topicId: TOPIC_ID,
    lessonId: LESSON_MOCK_MIX,
    examIds: [spec.examId],
    type: 'multi_part_choice',
    difficulty: 'van_dung',
    prompt:
      'Part B – Reading (Task 3, Q16–20): Read the passage and choose True or False.',
    contextPassage: spec.passage,
    trueLabel: 'True',
    falseLabel: 'False',
    statements: spec.statements.map((s) => ({
      id: `${spec.examId}_q${s.qNum}`,
      label: `Q${s.qNum}`,
      text: s.text,
      isTrue: s.isTrue,
      points: 0.4,
      explanation: s.explanation,
    })),
    points: 2.0,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Đáp án chuẩn 5 ý: ${summaryLines}`,
    },
    rubricGuide: 'Mỗi ý xác định đúng True/False đạt 0.4 điểm (5 ý = 2.0 điểm).',
  };
}

interface MockOrderSpec {
  examId: string;
  qNum: number;
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
  translationHint: string;
  step1: string;
  step2: string;
}

function makeMockOrder(spec: MockOrderSpec): SentenceOrderQuestion {
  return {
    id: `${spec.examId}_q${String(spec.qNum).padStart(2, '0')}`,
    subjectId: 'tieng_anh',
    topicId: TOPIC_ID,
    lessonId: LESSON_MOCK_MIX,
    examIds: [spec.examId],
    type: 'sentence_order',
    difficulty: 'van_dung',
    prompt: `Part C – Writing (Q${spec.qNum}): Reorder the words to make a correct sentence.`,
    instruction: 'Bấm lần lượt vào từng thẻ từ bên dưới để xếp thành câu tiếng Anh hoàn chỉnh.',
    words: spec.words,
    correctSentence: spec.correctSentence,
    acceptedSentences: spec.acceptedSentences,
    translationHint: spec.translationHint,
    points: 0.4,
    hints: {
      step1: spec.step1,
      step2: spec.step2,
      step3: `Câu hoàn chỉnh: "${spec.correctSentence}" (${spec.translationHint}).`,
    },
    rubricGuide: `Sắp xếp đúng câu "${spec.correctSentence}" đạt 0.4 điểm.`,
  };
}

// ============================================================================
// ĐỀ THI THỬ HK2 SỐ 01 (MÃ 201) — Trọng tâm Units 11–20 (Cơ bản)
// ============================================================================
const EXAM_201_ID = 'ta_thi_thu_hk2_201';
const CAPTION_201 = 'Bài nghe Đề thi thử HK2 số 01 (Part A · Câu 1–5)';

const EXAM_201_QUESTIONS: Question[] = [
  makeListeningMc({
    examId: EXAM_201_ID,
    qNum: 1,
    audioCaption: CAPTION_201,
    audioScript:
      'Question 1. Boy: Where do you live, Mai? Girl: I live at 45 Quang Trung Street. It is a busy street.',
    prompt: 'Where does Mai live?',
    options: [
      { id: 'a', text: 'At 45 Quang Trung Street' },
      { id: 'b', text: 'At 54 Quang Trung Street' },
      { id: 'c', text: 'In a quiet village' },
    ],
    correctOptionId: 'a',
    explanation: 'Trong bài nghe, Mai nói: "I live at 45 Quang Trung Street."',
    step1: 'Nghe kỹ số nhà và tên đường bạn Mai nhắc tới.',
    step2: 'Chú ý con số "forty-five" (45) và "Quang Trung Street".',
  }),
  makeListeningMc({
    examId: EXAM_201_ID,
    qNum: 2,
    audioCaption: CAPTION_201,
    audioScript:
      'Question 2. Girl: What does your father do, Nam? Boy: He is a farmer. He works on a big farm.',
    prompt: 'What does Nam’s father do?',
    options: [
      { id: 'a', text: 'A doctor' },
      { id: 'b', text: 'A farmer' },
      { id: 'c', text: 'A driver' },
    ],
    correctOptionId: 'b',
    explanation: 'Nam trả lời: "He is a farmer. He works on a big farm."',
    step1: 'Nghe câu hỏi về nghề nghiệp của bố bạn Nam.',
    step2: 'Chú ý cụm "a farmer" (nông dân) và nơi làm việc "on a big farm".',
  }),
  makeListeningMc({
    examId: EXAM_201_ID,
    qNum: 3,
    audioCaption: CAPTION_201,
    audioScript:
      'Question 3. Boy: What is the weather like today, Linh? Girl: It is sunny and windy. Let us go to the park!',
    prompt: 'What is the weather like today?',
    options: [
      { id: 'a', text: 'Rainy and cold' },
      { id: 'b', text: 'Cloudy and cool' },
      { id: 'c', text: 'Sunny and windy' },
    ],
    correctOptionId: 'c',
    explanation: 'Linh nói: "It is sunny and windy." (Trời có nắng và có gió).',
    step1: 'Nghe hai tính từ miêu tả thời tiết hôm nay.',
    step2: 'Cụm từ nghe được là "sunny and windy".',
  }),
  makeListeningFill({
    examId: EXAM_201_ID,
    qNum: 4,
    audioCaption: CAPTION_201,
    audioScript:
      'Question 4. My sister is tall and slim. She has long black hair and a round face.',
    sentenceWithBlank: 'My sister has a ______ face.',
    acceptedAnswers: ['round'],
    displayAnswer: 'round',
    explanation: 'Câu nghe được là: "She has long black hair and a round face."',
    step1: 'Nghe tính từ đứng ngay trước danh từ "face".',
    step2: 'Tính từ miêu tả khuôn mặt tròn là "round".',
  }),
  makeListeningFill({
    examId: EXAM_201_ID,
    qNum: 5,
    audioCaption: CAPTION_201,
    audioScript:
      'Question 5. On Sundays, my family goes to the cinema. We watch funny cartoons together.',
    sentenceWithBlank: 'On Sundays, my family goes to the ______.',
    acceptedAnswers: ['cinema'],
    displayAnswer: 'cinema',
    explanation: 'Câu nghe được là: "On Sundays, my family goes to the cinema."',
    step1: 'Nghe địa điểm gia đình đi vào ngày Chủ nhật.',
    step2: 'Địa điểm xem phim hoạt hình là "cinema" (rạp chiếu phim).',
  }),
  // PART B — ODD ONE OUT (Q6–Q9)
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 6,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'nurse' },
      { id: 'b', text: 'teacher' },
      { id: 'c', text: 'hospital' },
      { id: 'd', text: 'policeman' },
    ],
    correctOptionId: 'c',
    explanation: 'hospital (bệnh viện) là nơi làm việc; ba từ còn lại là nghề nghiệp.',
    step1: 'Xác định nghĩa của từng từ để tìm nhóm chủ đề chung.',
    step2: 'nurse, teacher, policeman đều chỉ nghề nghiệp; hospital là địa điểm.',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 7,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'sunny' },
      { id: 'b', text: 'rainy' },
      { id: 'c', text: 'windy' },
      { id: 'd', text: 'bakery' },
    ],
    correctOptionId: 'd',
    explanation: 'bakery (tiệm bánh) là cửa hàng; ba từ còn lại là tính từ chỉ thời tiết.',
    step1: 'Nhóm từ có chung chủ đề thời tiết gồm những từ nào?',
    step2: 'sunny, rainy, windy chỉ thời tiết; bakery là nơi bán bánh.',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 8,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'lion' },
      { id: 'b', text: 'giraffe' },
      { id: 'c', text: 'skirt' },
      { id: 'd', text: 'peacock' },
    ],
    correctOptionId: 'c',
    explanation: 'skirt (chân váy) là trang phục; lion, giraffe, peacock là động vật.',
    step1: 'So sánh nghĩa của 4 danh từ.',
    step2: 'Ba từ chỉ động vật hoang dã, chỉ có "skirt" là quần áo.',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 9,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'near' },
      { id: 'b', text: 'opposite' },
      { id: 'c', text: 'behind' },
      { id: 'd', text: 'loudly' },
    ],
    correctOptionId: 'd',
    explanation: 'loudly (to tiếng) là trạng từ chỉ cách thức; ba từ còn lại là giới từ chỉ vị trí.',
    step1: 'Phân loại giới từ chỉ vị trí và trạng từ.',
    step2: 'near, opposite, behind chỉ vị trí; loudly chỉ cách thức.',
  }),
  // PART B — LANGUAGE FOCUS (Q10–Q15)
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 10,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'Where ______ your mother work? – She works at a nursing home.',
    options: [
      { id: 'a', text: 'do' },
      { id: 'b', text: 'does' },
      { id: 'c', text: 'is' },
      { id: 'd', text: 'are' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "your mother" là ngôi thứ 3 số ít và có động từ thường "work" → dùng "does".',
    step1: 'Xác định chủ ngữ "your mother" là số ít hay số nhiều.',
    step2: 'Với động từ thường "work" và chủ ngữ số ít, câu hỏi dùng trợ động từ "does".',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 11,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'What does your brother ______ like? – He is tall and strong.',
    options: [
      { id: 'a', text: 'look' },
      { id: 'b', text: 'looks' },
      { id: 'c', text: 'looking' },
      { id: 'd', text: 'looked' },
    ],
    correctOptionId: 'a',
    explanation: 'Sau trợ động từ "does", động từ giữ nguyên mẫu: "What does ... look like?".',
    step1: 'Nhớ mẫu câu hỏi ngoại hình ở Unit 13.',
    step2: 'Có trợ động từ "does" nên dùng động từ nguyên mẫu "look".',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 12,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'I wash the dishes ______ the evening.',
    options: [
      { id: 'a', text: 'at' },
      { id: 'b', text: 'on' },
      { id: 'c', text: 'in' },
      { id: 'd', text: 'to' },
    ],
    correctOptionId: 'c',
    explanation: 'Dùng giới từ "in" với các buổi: in the morning, in the afternoon, in the evening.',
    step1: 'Xem danh từ chỉ buổi trong ngày là "the evening".',
    step2: 'Cụm cố định là "in the evening" (chỉ "noon" và "night" mới dùng "at").',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 13,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'How can I ______ to the bookshop? – Go straight and turn left.',
    options: [
      { id: 'a', text: 'gets' },
      { id: 'b', text: 'getting' },
      { id: 'c', text: 'get' },
      { id: 'd', text: 'got' },
    ],
    correctOptionId: 'c',
    explanation: 'Mẫu câu hỏi đường ở Unit 17: "How can I get to the ...?". Sau "can" dùng động từ nguyên mẫu.',
    step1: 'Xác định động từ khuyết thiếu "can" trong câu hỏi.',
    step2: 'Sau "can" luôn là động từ nguyên mẫu "get".',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 14,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'How ______ is this T-shirt? – It’s 50,000 dong.',
    options: [
      { id: 'a', text: 'many' },
      { id: 'b', text: 'much' },
      { id: 'c', text: 'old' },
      { id: 'd', text: 'tall' },
    ],
    correctOptionId: 'b',
    explanation: 'Hỏi giá tiền dùng mẫu câu "How much is/are ...?".',
    step1: 'Câu trả lời có giá tiền "50,000 dong".',
    step2: 'Cấu trúc hỏi giá tiền là "How much is ...?".',
  }),
  makeMockMc({
    examId: EXAM_201_ID,
    qNum: 15,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'Look! Minh and Ben ______ a tent at the campsite.',
    options: [
      { id: 'a', text: 'put up' },
      { id: 'b', text: 'is putting up' },
      { id: 'c', text: 'are putting up' },
      { id: 'd', text: 'puts up' },
    ],
    correctOptionId: 'c',
    explanation: 'Có "Look!" (thì Hiện tại tiếp diễn) và chủ ngữ số nhiều "Minh and Ben" → "are putting up".',
    step1: 'Nhận diện dấu hiệu "Look!" của thì Hiện tại tiếp diễn (Unit 20).',
    step2: 'Chủ ngữ gồm 2 người ("Minh and Ben") nên dùng "are + V-ing".',
  }),
  // PART B — READING TRUE/FALSE (Q16–Q20)
  makeReadingTf({
    examId: EXAM_201_ID,
    passage:
      'Hello, I am Minh. I live in a small house on Hoa Binh Street. My street is quiet and clean. There are four people in my family. My father is a factory worker. He works in a big factory. My mother is a nurse at a hospital. On Sundays, my family often goes to the zoo. I like giraffes because they run quickly, and my sister likes peacocks because they dance beautifully.',
    statements: [
      {
        qNum: 16,
        text: 'Minh lives on a noisy street.',
        isTrue: false,
        explanation: 'Bài đọc ghi: "My street is quiet and clean" (yên tĩnh và sạch sẽ, không ồn ào).',
      },
      {
        qNum: 17,
        text: 'Minh’s father works in a factory.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "My father is a factory worker. He works in a big factory."',
      },
      {
        qNum: 18,
        text: 'Minh’s mother is a teacher.',
        isTrue: false,
        explanation: 'Bài đọc ghi mẹ Minh là y tá: "My mother is a nurse at a hospital."',
      },
      {
        qNum: 19,
        text: 'Minh’s family often goes to the zoo on Sundays.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "On Sundays, my family often goes to the zoo."',
      },
      {
        qNum: 20,
        text: 'Minh’s sister likes peacocks because they dance beautifully.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "my sister likes peacocks because they dance beautifully."',
      },
    ],
    step1: 'Đọc lướt đoạn văn giới thiệu về nhà, nghề nghiệp bố mẹ và sở thích đi sở thú của gia đình Minh.',
    step2: 'Đối chiếu từng câu hỏi với câu chứa thông tin tương ứng trong bài đọc.',
  }),
  // PART C — WRITING SENTENCE ORDER (Q21–Q25)
  makeMockOrder({
    examId: EXAM_201_ID,
    qNum: 21,
    words: ['street', 'What’s', 'like?', 'the'],
    correctSentence: 'What’s the street like?',
    translationHint: 'Con phố như thế nào?',
    step1: 'Bắt đầu câu hỏi bằng từ viết hoa "What’s".',
    step2: 'Mẫu câu Unit 11: "What’s + địa điểm + like?".',
  }),
  makeMockOrder({
    examId: EXAM_201_ID,
    qNum: 22,
    words: ['the', 'I', 'morning.', 'floor', 'clean', 'in', 'the'],
    correctSentence: 'I clean the floor in the morning.',
    translationHint: 'Mình lau sàn nhà vào buổi sáng.',
    step1: 'Bắt đầu với chủ ngữ "I" + động từ "clean".',
    step2: 'Cụm từ "clean the floor" đứng trước cụm thời gian "in the morning.".',
  }),
  makeMockOrder({
    examId: EXAM_201_ID,
    qNum: 23,
    words: ['is', 'The', 'bakery', 'opposite', 'the', 'bookshop.'],
    correctSentence: 'The bakery is opposite the bookshop.',
    acceptedSentences: ['The bookshop is opposite the bakery.'],
    translationHint: 'Tiệm bánh ở đối diện hiệu sách.',
    step1: 'Bắt đầu bằng chủ ngữ viết hoa "The bakery" + động từ "is".',
    step2: 'Giới từ vị trí "opposite" đứng trước "the bookshop.".',
  }),
  makeMockOrder({
    examId: EXAM_201_ID,
    qNum: 24,
    words: ['like', 'Why', 'you', 'do', 'lions?'],
    correctSentence: 'Why do you like lions?',
    translationHint: 'Tại sao bạn thích sư tử?',
    step1: 'Bắt đầu câu hỏi lý do bằng "Why".',
    step2: 'Cấu trúc Unit 19: "Why do you like + tên loài vật?".',
  }),
  makeMockOrder({
    examId: EXAM_201_ID,
    qNum: 25,
    words: ['a', 'They', 'are', 'campfire.', 'building'],
    correctSentence: 'They are building a campfire.',
    translationHint: 'Họ đang đốt lửa trại.',
    step1: 'Chủ ngữ "They" đi với "are".',
    step2: 'Thì Hiện tại tiếp diễn Unit 20: "They are building a campfire.".',
  }),
];

// ============================================================================
// ĐỀ THI THỬ HK2 SỐ 02 (MÃ 202) — Trọng tâm Units 11–20 (Cơ bản)
// ============================================================================
const EXAM_202_ID = 'ta_thi_thu_hk2_202';
const CAPTION_202 = 'Bài nghe Đề thi thử HK2 số 02 (Part A · Câu 1–5)';

const EXAM_202_QUESTIONS: Question[] = [
  makeListeningMc({
    examId: EXAM_202_ID,
    qNum: 1,
    audioCaption: CAPTION_202,
    audioScript:
      'Question 1. Girl: What does your brother look like, Bill? Boy: He is short and he has big eyes.',
    prompt: 'What does Bill’s brother look like?',
    options: [
      { id: 'a', text: 'He is tall with short hair.' },
      { id: 'b', text: 'He is short with big eyes.' },
      { id: 'c', text: 'He is slim with a round face.' },
    ],
    correctOptionId: 'b',
    explanation: 'Bill miêu tả: "He is short and he has big eyes."',
    step1: 'Nghe kỹ chiều cao và đặc điểm đôi mắt của em trai Bill.',
    step2: 'Từ khóa nghe được: "short" và "big eyes".',
  }),
  makeListeningMc({
    examId: EXAM_202_ID,
    qNum: 2,
    audioCaption: CAPTION_202,
    audioScript:
      'Question 2. Boy: Excuse me, how can I get to the food stall? Girl: Go straight, then turn right. It is near the gift shop.',
    prompt: 'How can the boy get to the food stall?',
    options: [
      { id: 'a', text: 'Turn left and go straight' },
      { id: 'b', text: 'Turn round' },
      { id: 'c', text: 'Go straight, then turn right' },
    ],
    correctOptionId: 'c',
    explanation: 'Bạn nữ chỉ đường: "Go straight, then turn right."',
    step1: 'Nghe thứ tự hai chỉ dẫn giao thông.',
    step2: 'Đi thẳng ("Go straight") rồi rẽ phải ("turn right").',
  }),
  makeListeningMc({
    examId: EXAM_202_ID,
    qNum: 3,
    audioCaption: CAPTION_202,
    audioScript:
      'Question 3. Girl: What are Lucy and Mary doing at the summer camp? Boy: They are taking a photo near the lake.',
    prompt: 'What are Lucy and Mary doing?',
    options: [
      { id: 'a', text: 'Taking a photo' },
      { id: 'b', text: 'Dancing around the campfire' },
      { id: 'c', text: 'Playing tug of war' },
    ],
    correctOptionId: 'a',
    explanation: 'Bạn nam nói: "They are taking a photo near the lake."',
    step1: 'Nghe hoạt động hiện tại tiếp diễn của Lucy và Mary.',
    step2: 'Cụm từ nghe được: "taking a photo" (chụp ảnh).',
  }),
  makeListeningFill({
    examId: EXAM_202_ID,
    qNum: 4,
    audioCaption: CAPTION_202,
    audioScript:
      'Question 4. Excuse me, how much is this green T-shirt? It is sixty thousand dong.',
    sentenceWithBlank: 'The green T-shirt is ______ thousand dong.',
    acceptedAnswers: ['sixty', '60'],
    displayAnswer: 'sixty',
    explanation: 'Bài nghe nói: "It is sixty thousand dong." (60.000 đồng).',
    step1: 'Nghe con số chỉ giá tiền chiếc áo phông màu xanh.',
    step2: 'Số 60 trong tiếng Anh viết là "sixty".',
  }),
  makeListeningFill({
    examId: EXAM_202_ID,
    qNum: 5,
    audioCaption: CAPTION_202,
    audioScript:
      'Question 5. I like crocodiles and lions, but my favourite animals are birds because they sing merrily.',
    sentenceWithBlank: 'Birds sing ______.',
    acceptedAnswers: ['merrily'],
    displayAnswer: 'merrily',
    explanation: 'Bài nghe nói: "birds because they sing merrily" (hót líu lo vui vẻ).',
    step1: 'Nghe trạng từ đứng ngay sau động từ "sing".',
    step2: 'Trạng từ chỉ cách thức ở Unit 19 là "merrily".',
  }),
  // PART B — ODD ONE OUT (Q6–Q9)
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 6,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'village' },
      { id: 'b', text: 'city' },
      { id: 'c', text: 'street' },
      { id: 'd', text: 'actor' },
    ],
    correctOptionId: 'd',
    explanation: 'actor (diễn viên) là nghề nghiệp; village, city, street chỉ nơi ở / địa điểm.',
    step1: 'Tìm từ không thuộc nhóm địa điểm sinh sống.',
    step2: 'actor chỉ người làm nghề diễn viên.',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 7,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'slim' },
      { id: 'b', text: 'tall' },
      { id: 'c', text: 'bakery' },
      { id: 'd', text: 'short' },
    ],
    correctOptionId: 'c',
    explanation: 'bakery là danh từ chỉ cửa hàng bánh; slim, tall, short là tính từ tả ngoại hình.',
    step1: 'Nhóm 3 tính từ tả vóc dáng là những từ nào?',
    step2: 'slim, tall, short đều miêu tả ngoại hình; bakery khác loại.',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 8,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'cinema' },
      { id: 'b', text: 'water park' },
      { id: 'c', text: 'shopping centre' },
      { id: 'd', text: 'cloudy' },
    ],
    correctOptionId: 'd',
    explanation: 'cloudy (có mây) chỉ thời tiết; ba từ còn lại là địa điểm vui chơi – mua sắm.',
    step1: 'Phân biệt địa điểm với tính từ thời tiết.',
    step2: 'cloudy không phải là địa điểm.',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 9,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'roar' },
      { id: 'b', text: 'run' },
      { id: 'c', text: 'dance' },
      { id: 'd', text: 'hippo' },
    ],
    correctOptionId: 'd',
    explanation: 'hippo (hà mã) là danh từ chỉ loài vật; roar, run, dance là động từ.',
    step1: 'Xác định từ loại của 4 phương án.',
    step2: 'roar, run, dance là động từ hành động; hippo là danh từ.',
  }),
  // PART B — LANGUAGE FOCUS (Q10–Q15)
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 10,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'Where do you live? – I live ______ 18 Tran Hung Dao Street.',
    options: [
      { id: 'a', text: 'in' },
      { id: 'b', text: 'at' },
      { id: 'c', text: 'on' },
      { id: 'd', text: 'of' },
    ],
    correctOptionId: 'b',
    explanation: 'Khi có số nhà cụ thể (18 Tran Hung Dao Street), ta dùng giới từ "at".',
    step1: 'Kiểm tra xem địa chỉ có số nhà phía trước tên đường không.',
    step2: 'Có số nhà 18 → dùng "at" (chỉ có tên đường mới dùng "in/on").',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 11,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'When do you help with the cooking? – I help with the cooking ______ noon.',
    options: [
      { id: 'a', text: 'in' },
      { id: 'b', text: 'on' },
      { id: 'c', text: 'at' },
      { id: 'd', text: 'under' },
    ],
    correctOptionId: 'c',
    explanation: 'Với "noon" (buổi trưa), luôn dùng giới từ "at noon".',
    step1: 'Xem danh từ chỉ thời điểm phía sau chỗ trống là "noon".',
    step2: 'Cụm từ chuẩn Unit 14: "at noon".',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 12,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'Where ______ your sister go on Saturdays? – She goes to the sports centre.',
    options: [
      { id: 'a', text: 'do' },
      { id: 'b', text: 'does' },
      { id: 'c', text: 'is' },
      { id: 'd', text: 'are' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "your sister" là số ít đi với động từ "go" → dùng trợ động từ "does".',
    step1: 'Nhìn vào câu trả lời "She goes..." để xác định ngôi thứ 3 số ít.',
    step2: 'Câu hỏi hiện tại đơn cho "she/your sister" dùng "does".',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 13,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'Do you want to go to the supermarket with me? – ______, let’s go!',
    options: [
      { id: 'a', text: 'Sorry, I can’t' },
      { id: 'b', text: 'No, thanks' },
      { id: 'c', text: 'Great' },
      { id: 'd', text: 'Goodbye' },
    ],
    correctOptionId: 'c',
    explanation: 'Vế sau là "let’s go!" (đi thôi nào!) nên chọn lời đồng ý "Great!".',
    step1: 'Đọc vế sau "let’s go!" để biết người trả lời đồng ý hay từ chối.',
    step2: 'Đồng ý lời rủ dùng "Great! Let’s go!".',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 14,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'The gift shop is ______ the bakery and the bookshop.',
    options: [
      { id: 'a', text: 'between' },
      { id: 'b', text: 'near' },
      { id: 'c', text: 'behind' },
      { id: 'd', text: 'opposite' },
    ],
    correctOptionId: 'a',
    explanation: 'Có hai địa điểm nối với nhau bằng "and" → dùng giới từ "between ... and ...".',
    step1: 'Chú ý cụm "the bakery and the bookshop" ở phía sau.',
    step2: 'Cấu trúc ở giữa hai vật là "between A and B".',
  }),
  makeMockMc({
    examId: EXAM_202_ID,
    qNum: 15,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'What ______ he doing? – He is telling a story.',
    options: [
      { id: 'a', text: 'am' },
      { id: 'b', text: 'are' },
      { id: 'c', text: 'is' },
      { id: 'd', text: 'do' },
    ],
    correctOptionId: 'c',
    explanation: 'Thì Hiện tại tiếp diễn với chủ ngữ "he" dùng động từ to be "is".',
    step1: 'Xem chủ ngữ "he" và động từ đuôi -ing "doing".',
    step2: 'Đi với "he" là "is": "What is he doing?".',
  }),
  // PART B — READING TRUE/FALSE (Q16–Q20)
  makeReadingTf({
    examId: EXAM_202_ID,
    passage:
      'Today is Saturday. The weather is sunny and warm. Anna and her family are at a big shopping centre. The shopping centre is near their house. Anna wants to buy a pink skirt. It is 80,000 dong. Her brother Tom wants to buy a blue school bag. The gift shop is opposite the bakery. After shopping, they eat ice cream at the food stall.',
    statements: [
      {
        qNum: 16,
        text: 'It is rainy and cold on Saturday.',
        isTrue: false,
        explanation: 'Bài đọc nói: "The weather is sunny and warm" (nắng và ấm áp).',
      },
      {
        qNum: 17,
        text: 'The shopping centre is near Anna’s house.',
        isTrue: true,
        explanation: 'Bài đọc ghi rõ: "The shopping centre is near their house."',
      },
      {
        qNum: 18,
        text: 'Anna wants to buy a pink skirt.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "Anna wants to buy a pink skirt."',
      },
      {
        qNum: 19,
        text: 'The pink skirt is 50,000 dong.',
        isTrue: false,
        explanation: 'Giá chiếc chân váy màu hồng là 80,000 dong ("It is 80,000 dong").',
      },
      {
        qNum: 20,
        text: 'They eat ice cream at the food stall after shopping.',
        isTrue: true,
        explanation: 'Câu cuối ghi: "After shopping, they eat ice cream at the food stall."',
      },
    ],
    step1: 'Đọc đoạn văn về chuyến đi trung tâm mua sắm của gia đình Anna.',
    step2: 'Kiểm tra kỹ thời tiết, vị trí, món đồ, giá tiền và hoạt động sau khi mua sắm.',
  }),
  // PART C — WRITING SENTENCE ORDER (Q21–Q25)
  makeMockOrder({
    examId: EXAM_202_ID,
    qNum: 21,
    words: ['works', 'She', 'a', 'in', 'school.'],
    correctSentence: 'She works in a school.',
    translationHint: 'Cô ấy làm việc ở một trường học.',
    step1: 'Bắt đầu với chủ ngữ "She" + động từ "works".',
    step2: 'Nối địa điểm: "in a school.".',
  }),
  makeMockOrder({
    examId: EXAM_202_ID,
    qNum: 22,
    words: ['has', 'My', 'short', 'hair.', 'brother'],
    correctSentence: 'My brother has short hair.',
    translationHint: 'Anh/em trai mình có mái tóc ngắn.',
    step1: 'Chủ ngữ là "My brother" + động từ "has".',
    step2: 'Tính từ "short" đứng trước danh từ "hair.".',
  }),
  makeMockOrder({
    examId: EXAM_202_ID,
    qNum: 23,
    words: ['weather', 'What', 'was', 'yesterday?', 'the', 'like'],
    correctSentence: 'What was the weather like yesterday?',
    translationHint: 'Thời tiết hôm qua như thế nào?',
    step1: 'Bắt đầu câu hỏi quá khứ về thời tiết với "What was".',
    step2: 'Cụm hoàn chỉnh Unit 16: "What was the weather like yesterday?".',
  }),
  makeMockOrder({
    examId: EXAM_202_ID,
    qNum: 24,
    words: ['does', 'What', 'say?', 'it'],
    correctSentence: 'What does it say?',
    translationHint: 'Biển báo đó ghi gì vậy?',
    step1: 'Mẫu câu hỏi biển báo ở Unit 17 bắt đầu bằng "What does".',
    step2: 'Ghép tiếp "it say?" để hoàn thành câu hỏi.',
  }),
  makeMockOrder({
    examId: EXAM_202_ID,
    qNum: 25,
    words: ['are', 'The', 'giraffes', 'quickly.', 'running'],
    correctSentence: 'The giraffes are running quickly.',
    translationHint: 'Những chú hươu cao cổ đang chạy rất nhanh.',
    step1: 'Chủ ngữ "The giraffes" đi với "are running".',
    step2: 'Trạng từ "quickly." đặt ở cuối câu.',
  }),
];

// ============================================================================
// ĐỀ THI THỬ HK2 SỐ 03 (MÃ 203) — Trọng tâm Units 11–20 (Cơ bản – Vận dụng)
// ============================================================================
const EXAM_203_ID = 'ta_thi_thu_hk2_203';
const CAPTION_203 = 'Bài nghe Đề thi thử HK2 số 03 (Part A · Câu 1–5)';

const EXAM_203_QUESTIONS: Question[] = [
  makeListeningMc({
    examId: EXAM_203_ID,
    qNum: 1,
    audioCaption: CAPTION_203,
    audioScript:
      'Question 1. Boy: What is your village like, Hoa? Girl: It is a quiet village with green trees and a small river.',
    prompt: 'What is Hoa’s village like?',
    options: [
      { id: 'a', text: 'It is a busy city.' },
      { id: 'b', text: 'It is a noisy town.' },
      { id: 'c', text: 'It is a quiet village.' },
    ],
    correctOptionId: 'c',
    explanation: 'Hoa nói: "It is a quiet village with green trees and a small river."',
    step1: 'Nghe tính từ miêu tả ngôi làng của Hoa.',
    step2: 'Từ khóa nghe được là "quiet village" (ngôi làng yên tĩnh).',
  }),
  makeListeningMc({
    examId: EXAM_203_ID,
    qNum: 2,
    audioCaption: CAPTION_203,
    audioScript:
      'Question 2. Girl: When do you wash the clothes, Ben? Boy: I wash the clothes in the afternoon after school.',
    prompt: 'When does Ben wash the clothes?',
    options: [
      { id: 'a', text: 'In the morning' },
      { id: 'b', text: 'At noon' },
      { id: 'c', text: 'In the afternoon' },
    ],
    correctOptionId: 'c',
    explanation: 'Ben trả lời: "I wash the clothes in the afternoon after school."',
    step1: 'Nghe buổi trong ngày mà bạn Ben giặt quần áo.',
    step2: 'Cụm thời gian nghe được là "in the afternoon".',
  }),
  makeListeningMc({
    examId: EXAM_203_ID,
    qNum: 3,
    audioCaption: CAPTION_203,
    audioScript:
      'Question 3. Boy: Why do you like lions, Minh? Girl: I like lions because they roar loudly!',
    prompt: 'Why does Minh like lions?',
    options: [
      { id: 'a', text: 'Because they roar loudly' },
      { id: 'b', text: 'Because they dance beautifully' },
      { id: 'c', text: 'Because they sing merrily' },
    ],
    correctOptionId: 'a',
    explanation: 'Trong bài nghe: "I like lions because they roar loudly!"',
    step1: 'Nghe lý do sau từ "because".',
    step2: 'Sư tử gầm to: "roar loudly".',
  }),
  makeListeningFill({
    examId: EXAM_203_ID,
    qNum: 4,
    audioCaption: CAPTION_203,
    audioScript:
      'Question 4. Look at that sign! It says turn left. We should turn left here.',
    sentenceWithBlank: 'The sign says turn ______.',
    acceptedAnswers: ['left'],
    displayAnswer: 'left',
    explanation: 'Bài nghe nói: "It says turn left." (rẽ trái).',
    step1: 'Nghe hướng rẽ ngay sau động từ "turn".',
    step2: 'Hướng rẽ trái là "left".',
  }),
  makeListeningFill({
    examId: EXAM_203_ID,
    qNum: 5,
    audioCaption: CAPTION_203,
    audioScript:
      'Question 5. At the summer camp, Phong is playing card games with his best friends.',
    sentenceWithBlank: 'Phong is playing ______ games with his friends.',
    acceptedAnswers: ['card'],
    displayAnswer: 'card',
    explanation: 'Bài nghe nói: "Phong is playing card games with his best friends."',
    step1: 'Nghe từ đứng trước "games".',
    step2: 'Trò chơi đánh bài / thẻ bài ở Unit 20 là "card games".',
  }),
  // PART B — ODD ONE OUT (Q6–Q9)
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 6,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'office worker' },
      { id: 'b', text: 'factory worker' },
      { id: 'c', text: 'farmer' },
      { id: 'd', text: 'farm' },
    ],
    correctOptionId: 'd',
    explanation: 'farm (nông trại) là nơi làm việc; ba từ còn lại chỉ nghề nghiệp.',
    step1: 'Tìm từ chỉ địa điểm trong 4 lựa chọn.',
    step2: 'farm là nông trại (nơi làm việc), không phải nghề nghiệp.',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 7,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'morning' },
      { id: 'b', text: 'noon' },
      { id: 'c', text: 'evening' },
      { id: 'd', text: 'tent' },
    ],
    correctOptionId: 'd',
    explanation: 'tent (lều trại) là đồ vật; morning, noon, evening là các buổi trong ngày.',
    step1: 'Nhóm 3 từ chỉ các buổi trong ngày.',
    step2: 'tent khác loại.',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 8,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'stop' },
      { id: 'b', text: 'turn right' },
      { id: 'c', text: 'go straight' },
      { id: 'd', text: 'pen' },
    ],
    correctOptionId: 'd',
    explanation: 'pen (cây bút) là đồ dùng học tập; ba cụm còn lại là biển báo / chỉ dẫn đường.',
    step1: 'Phân biệt chỉ dẫn đường đi với đồ vật.',
    step2: 'pen không thuộc nhóm chỉ dẫn giao thông.',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 9,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'beautifully' },
      { id: 'b', text: 'quickly' },
      { id: 'c', text: 'merrily' },
      { id: 'd', text: 'crocodile' },
    ],
    correctOptionId: 'd',
    explanation: 'crocodile (cá sấu) là danh từ chỉ con vật; ba từ còn lại là trạng từ chỉ cách thức.',
    step1: 'Chú ý hậu tố "-ly" của các trạng từ.',
    step2: 'crocodile là danh từ, không phải trạng từ.',
  }),
  // PART B — LANGUAGE FOCUS (Q10–Q15)
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 10,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'What ______ your uncle do? – He is a policeman.',
    options: [
      { id: 'a', text: 'do' },
      { id: 'b', text: 'does' },
      { id: 'c', text: 'is' },
      { id: 'd', text: 'are' },
    ],
    correctOptionId: 'b',
    explanation: 'Hỏi nghề nghiệp của ngôi thứ 3 số ít ("your uncle"): "What does your uncle do?".',
    step1: 'Chủ ngữ "your uncle" là số ít (he).',
    step2: 'Mẫu câu Unit 12: "What does he/she do?".',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 11,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'My mother ______ long black hair and a small nose.',
    options: [
      { id: 'a', text: 'have' },
      { id: 'b', text: 'is' },
      { id: 'c', text: 'has' },
      { id: 'd', text: 'are' },
    ],
    correctOptionId: 'c',
    explanation: 'Chủ ngữ số ít "My mother" đi với động từ "has" (có mái tóc đen dài).',
    step1: 'Phân biệt "is" (đi với tính từ cao/thấp) và "has" (đi với danh từ tóc/mắt/mũi).',
    step2: '"long black hair" là cụm danh từ → dùng "has".',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 12,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'What does your father do on Sundays? – He ______ tennis at the sports centre.',
    options: [
      { id: 'a', text: 'play' },
      { id: 'b', text: 'plays' },
      { id: 'c', text: 'playing' },
      { id: 'd', text: 'to play' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "He" ở thì Hiện tại đơn cần thêm -s vào động từ → "plays".',
    step1: 'Kiểm tra chủ ngữ "He" trong câu trả lời.',
    step2: 'Với He/She/It ở hiện tại đơn, động từ "play" thành "plays".',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 13,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'How much ______ these shoes? – They’re 120,000 dong.',
    options: [
      { id: 'a', text: 'is' },
      { id: 'b', text: 'am' },
      { id: 'c', text: 'are' },
      { id: 'd', text: 'do' },
    ],
    correctOptionId: 'c',
    explanation: '"these shoes" (đôi giày này) là danh từ số nhiều → dùng "How much are ...?".',
    step1: 'Chú ý từ "these" và danh từ số nhiều "shoes".',
    step2: 'Hỏi giá nhiều món / đôi giày dùng "How much are".',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 14,
    sectionLabel: 'Part B – Language Focus',
    prompt: 'What are these animals? – ______ are hippos.',
    options: [
      { id: 'a', text: 'It' },
      { id: 'b', text: 'They' },
      { id: 'c', text: 'He' },
      { id: 'd', text: 'She' },
    ],
    correctOptionId: 'b',
    explanation: 'Câu hỏi dùng số nhiều "these animals" và phía sau có "are hippos" → chủ ngữ là "They".',
    step1: 'Nhìn động từ "are" và danh từ số nhiều "hippos".',
    step2: 'Đại từ nhân xưng số nhiều là "They".',
  }),
  makeMockMc({
    examId: EXAM_203_ID,
    qNum: 15,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'Are they playing tug of war? – No, they ______. They are singing songs.',
    options: [
      { id: 'a', text: 'are' },
      { id: 'b', text: 'isn’t' },
      { id: 'c', text: 'aren’t' },
      { id: 'd', text: 'don’t' },
    ],
    correctOptionId: 'c',
    explanation: 'Câu hỏi "Are they ...?" trả lời phủ định là "No, they aren’t.".',
    step1: 'Đọc từ "No" và chủ ngữ "they".',
    step2: 'Phủ định của "are" là "aren’t".',
  }),
  // PART B — READING TRUE/FALSE (Q16–Q20)
  makeReadingTf({
    examId: EXAM_203_ID,
    passage:
      'Dear Mai, I am at a summer camp in the mountains with my classmates. The weather is cool and sunny today. Look! Nam and Phong are putting up a big tent. Linh is taking photos of the flowers. Bill and Lucy are dancing around the campfire, and our teacher is telling a funny story. We are having a wonderful time here! Best, Nga.',
    statements: [
      {
        qNum: 16,
        text: 'Nga is at a summer camp in the mountains.',
        isTrue: true,
        explanation: 'Thư viết: "I am at a summer camp in the mountains with my classmates."',
      },
      {
        qNum: 17,
        text: 'It is rainy at the summer camp today.',
        isTrue: false,
        explanation: 'Thời tiết mát và có nắng: "The weather is cool and sunny today."',
      },
      {
        qNum: 18,
        text: 'Nam and Phong are putting up a tent.',
        isTrue: true,
        explanation: 'Thư viết: "Nam and Phong are putting up a big tent."',
      },
      {
        qNum: 19,
        text: 'Linh is singing songs around the campfire.',
        isTrue: false,
        explanation: 'Linh đang chụp ảnh hoa ("Linh is taking photos of the flowers").',
      },
      {
        qNum: 20,
        text: 'The teacher is telling a funny story.',
        isTrue: true,
        explanation: 'Thư viết: "our teacher is telling a funny story."',
      },
    ],
    step1: 'Đọc bức thư bạn Nga gửi Mai kể về chuyến cắm trại mùa hè.',
    step2: 'Gạch chân tên từng bạn (Nam & Phong, Linh, Bill & Lucy, teacher) và hoạt động tương ứng.',
  }),
  // PART C — WRITING SENTENCE ORDER (Q21–Q25)
  makeMockOrder({
    examId: EXAM_203_ID,
    qNum: 21,
    words: ['live', 'I', 'in', 'a', 'village.', 'quiet'],
    correctSentence: 'I live in a quiet village.',
    translationHint: 'Mình sống ở một ngôi làng yên tĩnh.',
    step1: 'Chủ ngữ "I" + động từ "live in".',
    step2: 'Tính từ "quiet" đứng trước danh từ "village.".',
  }),
  makeMockOrder({
    examId: EXAM_203_ID,
    qNum: 22,
    words: ['does', 'Where', 'your', 'go', 'on', 'mother', 'Sundays?'],
    correctSentence: 'Where does your mother go on Sundays?',
    translationHint: 'Mẹ bạn đi đâu vào các ngày Chủ nhật?',
    step1: 'Bắt đầu câu hỏi nơi chốn bằng "Where does".',
    step2: 'Ghép chủ ngữ "your mother" + "go" + thời gian "on Sundays?".',
  }),
  makeMockOrder({
    examId: EXAM_203_ID,
    qNum: 23,
    words: ['to', 'Do', 'go', 'you', 'want', 'to', 'the', 'zoo?'],
    correctSentence: 'Do you want to go to the zoo?',
    translationHint: 'Bạn có muốn đi sở thú không?',
    step1: 'Bắt đầu lời rủ Unit 16 bằng "Do you want".',
    step2: 'Cấu trúc "want to go to the zoo?".',
  }),
  makeMockOrder({
    examId: EXAM_203_ID,
    qNum: 24,
    words: ['much', 'How', 'are', 'these', 'pens?'],
    correctSentence: 'How much are these pens?',
    translationHint: 'Những cây bút này giá bao nhiêu?',
    step1: 'Cụm từ hỏi giá bắt đầu bằng "How much".',
    step2: 'Số nhiều đi với "are these pens?".',
  }),
  makeMockOrder({
    examId: EXAM_203_ID,
    qNum: 25,
    words: ['tug', 'They', 'of', 'are', 'war.', 'playing'],
    correctSentence: 'They are playing tug of war.',
    translationHint: 'Họ đang chơi kéo co.',
    step1: 'Chủ ngữ "They" + "are playing".',
    step2: 'Tên trò chơi kéo co là "tug of war.".',
  }),
];

// ============================================================================
// ĐỀ THI THỬ HK2 SỐ 04 (MÃ 204) — Trọng tâm Units 11–20 (Nâng cao)
// ============================================================================
const EXAM_204_ID = 'ta_thi_thu_hk2_204';
const CAPTION_204 = 'Bài nghe Đề thi thử HK2 số 04 (Part A · Câu 1–5)';

const EXAM_204_QUESTIONS: Question[] = [
  makeListeningMc({
    examId: EXAM_204_ID,
    qNum: 1,
    audioCaption: CAPTION_204,
    audioScript:
      'Question 1. Girl: Where does your uncle work, Nam? Boy: He is an office worker. He works in a tall building in the city.',
    prompt: 'Where does Nam’s uncle work?',
    options: [
      { id: 'a', text: 'On a farm' },
      { id: 'b', text: 'In a tall building in the city' },
      { id: 'c', text: 'At a hospital' },
    ],
    correctOptionId: 'b',
    explanation: 'Nam nói: "He works in a tall building in the city."',
    step1: 'Nghe nơi làm việc của chú bạn Nam.',
    step2: 'Cụm từ nghe được là "in a tall building in the city".',
  }),
  makeListeningMc({
    examId: EXAM_204_ID,
    qNum: 2,
    audioCaption: CAPTION_204,
    audioScript:
      'Question 2. Boy: What was the weather like in Da Lat last weekend? Girl: It was cool and cloudy, not rainy.',
    prompt: 'What was the weather like in Da Lat last weekend?',
    options: [
      { id: 'a', text: 'Hot and sunny' },
      { id: 'b', text: 'Windy and rainy' },
      { id: 'c', text: 'Cool and cloudy' },
    ],
    correctOptionId: 'c',
    explanation: 'Bạn nữ nói: "It was cool and cloudy, not rainy."',
    step1: 'Chú ý hai tính từ khẳng định trước "not rainy".',
    step2: 'Thời tiết Đà Lạt cuối tuần trước: "cool and cloudy".',
  }),
  makeListeningMc({
    examId: EXAM_204_ID,
    qNum: 3,
    audioCaption: CAPTION_204,
    audioScript:
      'Question 3. Girl: Where is the bookshop? Boy: It is behind the bakery and near the cinema.',
    prompt: 'Where is the bookshop?',
    options: [
      { id: 'a', text: 'Behind the bakery' },
      { id: 'b', text: 'Opposite the bakery' },
      { id: 'c', text: 'Between the bakery and the zoo' },
    ],
    correctOptionId: 'a',
    explanation: 'Bạn nam trả lời: "It is behind the bakery and near the cinema."',
    step1: 'Nghe giới từ chỉ vị trí ngay sau "It is".',
    step2: 'Giới từ nghe được là "behind" (phía sau).',
  }),
  makeListeningFill({
    examId: EXAM_204_ID,
    qNum: 4,
    audioCaption: CAPTION_204,
    audioScript:
      'Question 4. On Saturdays, my sister does yoga at the sports centre in the morning.',
    sentenceWithBlank: 'My sister does ______ at the sports centre.',
    acceptedAnswers: ['yoga'],
    displayAnswer: 'yoga',
    explanation: 'Bài nghe nói: "my sister does yoga at the sports centre".',
    step1: 'Nghe môn tập đi sau động từ "does".',
    step2: 'Cụm từ Unit 15 là "does yoga".',
  }),
  makeListeningFill({
    examId: EXAM_204_ID,
    qNum: 5,
    audioCaption: CAPTION_204,
    audioScript:
      'Question 5. We love watching peacocks at the zoo because they dance very beautifully.',
    sentenceWithBlank: 'Peacocks dance very ______.',
    acceptedAnswers: ['beautifully'],
    displayAnswer: 'beautifully',
    explanation: 'Bài nghe nói: "because they dance very beautifully".',
    step1: 'Nghe trạng từ miêu tả cách chim công múa.',
    step2: 'Trạng từ của "beautiful" là "beautifully".',
  }),
  // PART B — ODD ONE OUT (Q6–Q9)
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 6,
    sectionLabel: 'Part B – Odd one out',
    difficulty: 'van_dung',
    prompt: 'Choose the word that has a different stress pattern.',
    options: [
      { id: 'a', text: 'bakery' },
      { id: 'b', text: 'bookshop' },
      { id: 'c', text: 'cinema' },
      { id: 'd', text: 'behind' },
    ],
    correctOptionId: 'd',
    explanation: 'be-HIND nhấn trọng âm thứ 2; BA-ke-ry, BOOK-shop, CI-ne-ma nhấn âm 1.',
    step1: 'Đọc thầm từng từ và xác định âm tiết được nhấn mạnh.',
    step2: '"behind" nhấn âm 2, ba từ còn lại nhấn âm 1.',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 7,
    sectionLabel: 'Part B – Odd one out',
    difficulty: 'van_dung',
    prompt: 'Choose the word whose underlined part is pronounced differently.',
    options: [
      { id: 'a', text: '<u>sh</u>op' },
      { id: 'b', text: 'wa<u>sh</u>' },
      { id: 'c', text: '<u>sh</u>irt' },
      { id: 'd', text: 'wat<u>ch</u>' },
    ],
    correctOptionId: 'd',
    explanation: 'watch có âm cuối /tʃ/; shop, wash, shirt có âm /ʃ/ (Unit 14).',
    step1: 'So sánh cách phát âm giữa "sh" (/ʃ/) và "ch" (/tʃ/).',
    step2: '"watch" phát âm /tʃ/, khác với 3 từ còn lại phát âm /ʃ/.',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 8,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'wash the dishes' },
      { id: 'b', text: 'clean the floor' },
      { id: 'c', text: 'watch TV' },
      { id: 'd', text: 'nursing home' },
    ],
    correctOptionId: 'd',
    explanation: 'nursing home (viện dưỡng lão) là địa điểm; ba cụm còn lại là hoạt động hằng ngày.',
    step1: 'Tìm cụm từ không chỉ hoạt động thường ngày.',
    step2: '"nursing home" là nơi làm việc ở Unit 12.',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 9,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'T-shirt' },
      { id: 'b', text: 'skirt' },
      { id: 'c', text: 'school bag' },
      { id: 'd', text: 'windy' },
    ],
    correctOptionId: 'd',
    explanation: 'windy là tính từ thời tiết; T-shirt, skirt, school bag là đồ dùng / quần áo mua sắm.',
    step1: 'Nhóm đồ vật ở trung tâm mua sắm (Unit 18).',
    step2: 'windy chỉ thời tiết, khác loại.',
  }),
  // PART B — LANGUAGE FOCUS (Q10–Q15)
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 10,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'What ______ the weather like yesterday? – It was rainy.',
    options: [
      { id: 'a', text: 'is' },
      { id: 'b', text: 'was' },
      { id: 'c', text: 'were' },
      { id: 'd', text: 'are' },
    ],
    correctOptionId: 'b',
    explanation: 'Có "yesterday" (quá khứ) và danh từ không đếm được "the weather" → dùng "was".',
    step1: 'Xác định thời gian "yesterday" ở thì Quá khứ đơn.',
    step2: '"the weather" là số ít nên dùng "was".',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 11,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'My father ______ a doctor. He ______ at a big hospital.',
    options: [
      { id: 'a', text: 'is / work' },
      { id: 'b', text: 'are / works' },
      { id: 'c', text: 'is / works' },
      { id: 'd', text: 'has / works' },
    ],
    correctOptionId: 'c',
    explanation: 'Chủ ngữ số ít "My father" dùng "is"; động từ thường theo sau "He" thêm -s thành "works".',
    step1: 'Kiểm tra cả hai vế đều có chủ ngữ ngôi thứ 3 số ít.',
    step2: 'Vế 1 dùng "is", vế 2 dùng "works".',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 12,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'Where does your brother go on Sundays? – He goes to the ______ to swim.',
    options: [
      { id: 'a', text: 'bakery' },
      { id: 'b', text: 'swimming pool' },
      { id: 'c', text: 'bookshop' },
      { id: 'd', text: 'cinema' },
    ],
    correctOptionId: 'b',
    explanation: 'Hoạt động bơi lội ("to swim") diễn ra ở "swimming pool" (bể bơi).',
    step1: 'Đọc từ khóa mục đích ở cuối câu: "to swim".',
    step2: 'Nơi để bơi là "swimming pool".',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 13,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'Turn right at the bookshop. The food stall is ______ your left.',
    options: [
      { id: 'a', text: 'on' },
      { id: 'b', text: 'in' },
      { id: 'c', text: 'at' },
      { id: 'd', text: 'under' },
    ],
    correctOptionId: 'a',
    explanation: 'Cụm chỉ phía bên trái / phải cố định dùng giới từ "on": "on your left / on your right".',
    step1: 'Nhớ cụm giới từ đi với "your left".',
    step2: 'Ta luôn nói "on your left" (ở bên trái của bạn).',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 14,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'Why do you like giraffes? – Because they run ______.',
    options: [
      { id: 'a', text: 'quick' },
      { id: 'b', text: 'quickly' },
      { id: 'c', text: 'loudly' },
      { id: 'd', text: 'merrily' },
    ],
    correctOptionId: 'b',
    explanation: 'Sau động từ thường "run" cần trạng từ chỉ cách thức hợp nghĩa → "quickly" (nhanh).',
    step1: 'Động từ "run" (chạy) đi với trạng từ nào cho đúng nghĩa?',
    step2: 'Chạy nhanh là "run quickly".',
  }),
  makeMockMc({
    examId: EXAM_204_ID,
    qNum: 15,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'nang_cao',
    prompt: 'Listen! The birds ______ merrily in the garden.',
    options: [
      { id: 'a', text: 'sing' },
      { id: 'b', text: 'is singing' },
      { id: 'c', text: 'are singing' },
      { id: 'd', text: 'sings' },
    ],
    correctOptionId: 'c',
    explanation: '"Listen!" là dấu hiệu thì Hiện tại tiếp diễn; "The birds" là số nhiều → "are singing".',
    step1: 'Xác định thì Hiện tại tiếp diễn qua từ "Listen!".',
    step2: 'Chủ ngữ số nhiều "The birds" đi với "are singing".',
  }),
  // PART B — READING TRUE/FALSE (Q16–Q20)
  makeReadingTf({
    examId: EXAM_204_ID,
    passage:
      'My name is Tuan. Every day, I help my parents with the housework. In the morning, I make my bed and sweep the floor. At noon, I help my mother with the cooking. In the afternoon, I wash the dishes and do my homework. On Sundays, I don’t stay at home. My family goes to the water park when it is sunny, or to the cinema when it is rainy.',
    statements: [
      {
        qNum: 16,
        text: 'Tuan helps his parents with the housework every day.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "Every day, I help my parents with the housework."',
      },
      {
        qNum: 17,
        text: 'Tuan washes the dishes in the morning.',
        isTrue: false,
        explanation: 'Tuấn rửa bát vào buổi chiều ("In the afternoon, I wash the dishes").',
      },
      {
        qNum: 18,
        text: 'At noon, Tuan helps his mother with the cooking.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "At noon, I help my mother with the cooking."',
      },
      {
        qNum: 19,
        text: 'Tuan always stays at home on Sundays.',
        isTrue: false,
        explanation: 'Bài đọc ghi: "On Sundays, I don’t stay at home."',
      },
      {
        qNum: 20,
        text: 'When it is rainy on Sundays, Tuan’s family goes to the cinema.',
        isTrue: true,
        explanation: 'Câu cuối ghi: "or to the cinema when it is rainy."',
      },
    ],
    step1: 'Đọc lịch làm việc nhà theo từng buổi và kế hoạch ngày Chủ nhật của bạn Tuấn.',
    step2: 'Chú ý phân biệt đúng buổi (morning / noon / afternoon) cho từng việc nhà.',
  }),
  // PART C — WRITING SENTENCE ORDER (Q21–Q25)
  makeMockOrder({
    examId: EXAM_204_ID,
    qNum: 21,
    words: ['a', 'My', 'at', 'works', 'nursing', 'aunt', 'home.'],
    correctSentence: 'My aunt works at a nursing home.',
    translationHint: 'Cô/dì của mình làm việc tại một viện dưỡng lão.',
    step1: 'Chủ ngữ "My aunt" + động từ "works".',
    step2: 'Địa điểm: "at a nursing home.".',
  }),
  makeMockOrder({
    examId: EXAM_204_ID,
    qNum: 22,
    words: ['does', 'What', 'look', 'your', 'sister', 'like?'],
    correctSentence: 'What does your sister look like?',
    translationHint: 'Chị/em gái bạn trông như thế nào?',
    step1: 'Mẫu câu hỏi ngoại hình Unit 13 bắt đầu bằng "What does".',
    step2: 'Ghép "your sister look like?".',
  }),
  makeMockOrder({
    examId: EXAM_204_ID,
    qNum: 23,
    words: ['can', 'How', 'to', 'I', 'get', 'the', 'supermarket?'],
    correctSentence: 'How can I get to the supermarket?',
    translationHint: 'Tôi có thể đi đến siêu thị bằng cách nào?',
    step1: 'Bắt đầu câu hỏi đường bằng "How can I".',
    step2: 'Ghép tiếp "get to the supermarket?".',
  }),
  makeMockOrder({
    examId: EXAM_204_ID,
    qNum: 24,
    words: ['the', 'is', 'gift', 'Where', 'shop?'],
    correctSentence: 'Where is the gift shop?',
    translationHint: 'Cửa hàng quà tặng ở đâu?',
    step1: 'Bắt đầu câu hỏi vị trí bằng "Where is".',
    step2: 'Cụm danh từ cửa hàng quà tặng là "the gift shop?".',
  }),
  makeMockOrder({
    examId: EXAM_204_ID,
    qNum: 25,
    words: ['around', 'We', 'campfire.', 'are', 'dancing', 'the'],
    correctSentence: 'We are dancing around the campfire.',
    translationHint: 'Chúng mình đang nhảy múa quanh đống lửa trại.',
    step1: 'Chủ ngữ "We" + "are dancing".',
    step2: 'Nối cụm vị trí "around the campfire.".',
  }),
];

// ============================================================================
// ĐỀ THI THỬ HK2 SỐ 05 (MÃ 205) — Trọng tâm Units 11–20 (Nâng cao – Tổng hợp)
// ============================================================================
const EXAM_205_ID = 'ta_thi_thu_hk2_205';
const CAPTION_205 = 'Bài nghe Đề thi thử HK2 số 05 (Part A · Câu 1–5)';

const EXAM_205_QUESTIONS: Question[] = [
  makeListeningMc({
    examId: EXAM_205_ID,
    qNum: 1,
    audioCaption: CAPTION_205,
    audioScript:
      'Question 1. Boy: Where does your mother go on Sundays, Lan? Girl: She goes to the shopping centre to buy food and clothes.',
    prompt: 'Where does Lan’s mother go on Sundays?',
    options: [
      { id: 'a', text: 'To the shopping centre' },
      { id: 'b', text: 'To the swimming pool' },
      { id: 'c', text: 'To the cinema' },
    ],
    correctOptionId: 'a',
    explanation: 'Lan nói: "She goes to the shopping centre to buy food and clothes."',
    step1: 'Nghe nơi mẹ bạn Lan đi vào Chủ nhật.',
    step2: 'Từ khóa nghe được: "shopping centre".',
  }),
  makeListeningMc({
    examId: EXAM_205_ID,
    qNum: 2,
    audioCaption: CAPTION_205,
    audioScript:
      'Question 2. Girl: How much is that school bag? Boy: It is ninety thousand dong. It is very nice.',
    prompt: 'How much is the school bag?',
    options: [
      { id: 'a', text: '19,000 dong' },
      { id: 'b', text: '90,000 dong' },
      { id: 'c', text: '80,000 dong' },
    ],
    correctOptionId: 'b',
    explanation: 'Bạn nam nói: "It is ninety thousand dong." (90.000 đồng).',
    step1: 'Phân biệt kỹ "nineteen" (19) và "ninety" (90).',
    step2: 'Đáp án nghe được là "ninety thousand dong" = 90,000 dong.',
  }),
  makeListeningMc({
    examId: EXAM_205_ID,
    qNum: 3,
    audioCaption: CAPTION_205,
    audioScript:
      'Question 3. Boy: Look at the monkeys! What are they doing? Girl: They are swinging from tree to tree very quickly.',
    prompt: 'What are the monkeys doing?',
    options: [
      { id: 'a', text: 'Eating bananas' },
      { id: 'b', text: 'Sleeping under a tree' },
      { id: 'c', text: 'Swinging from tree to tree' },
    ],
    correctOptionId: 'c',
    explanation: 'Bạn nữ trả lời: "They are swinging from tree to tree very quickly."',
    step1: 'Nghe hành động của những chú khỉ.',
    step2: 'Từ khóa là "swinging from tree to tree".',
  }),
  makeListeningFill({
    examId: EXAM_205_ID,
    qNum: 4,
    audioCaption: CAPTION_205,
    audioScript:
      'Question 4. My grandfather is sixty-five years old. He has short white hair and a kind smile.',
    sentenceWithBlank: 'My grandfather has short ______ hair.',
    acceptedAnswers: ['white'],
    displayAnswer: 'white',
    explanation: 'Bài nghe nói: "He has short white hair and a kind smile."',
    step1: 'Nghe màu tóc đứng giữa "short" và "hair".',
    step2: 'Màu trắng trong tiếng Anh viết là "white".',
  }),
  makeListeningFill({
    examId: EXAM_205_ID,
    qNum: 5,
    audioCaption: CAPTION_205,
    audioScript:
      'Question 5. Do you want to go to the bakery with me? Great! Let us buy some bread.',
    sentenceWithBlank: 'Let us go to the ______ to buy some bread.',
    acceptedAnswers: ['bakery'],
    displayAnswer: 'bakery',
    explanation: 'Bài nghe nói: "Do you want to go to the bakery with me?"',
    step1: 'Nghe tên cửa hàng bán bánh mì.',
    step2: 'Tiệm bánh trong tiếng Anh viết là "bakery".',
  }),
  // PART B — ODD ONE OUT (Q6–Q9)
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 6,
    sectionLabel: 'Part B – Odd one out',
    difficulty: 'van_dung',
    prompt: 'Choose the word that has a different stress pattern.',
    options: [
      { id: 'a', text: 'noisy' },
      { id: 'b', text: 'quiet' },
      { id: 'c', text: 'giraffe' },
      { id: 'd', text: 'sunny' },
    ],
    correctOptionId: 'c',
    explanation: 'gi-RAFFE nhấn trọng âm thứ 2; NOI-sy, QUI-et, SUN-ny nhấn âm 1.',
    step1: 'Đọc từng từ có 2 âm tiết để kiểm tra vị trí trọng âm.',
    step2: '"giraffe" nhấn âm 2, khác với 3 từ còn lại nhấn âm 1.',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 7,
    sectionLabel: 'Part B – Odd one out',
    difficulty: 'van_dung',
    prompt: 'Choose the word whose underlined part is pronounced differently.',
    options: [
      { id: 'a', text: 'f<u>ar</u>mer' },
      { id: 'b', text: 'p<u>ar</u>k' },
      { id: 'c', text: 'c<u>ar</u>d' },
      { id: 'd', text: 'n<u>ur</u>se' },
    ],
    correctOptionId: 'd',
    explanation: 'nurse phát âm /ɜː/; farmer, park, card phát âm /ɑː/ (Unit 12).',
    step1: 'So sánh cặp âm /ɑː/ và /ɜː/ đã học ở Unit 12.',
    step2: '"nurse" phát âm /ɜː/, khác với 3 từ còn lại.',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 8,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'put up a tent' },
      { id: 'b', text: 'build a campfire' },
      { id: 'c', text: 'tell a story' },
      { id: 'd', text: 'peacock' },
    ],
    correctOptionId: 'd',
    explanation: 'peacock là loài vật; ba cụm còn lại là hoạt động ở trại hè (Unit 20).',
    step1: 'Nhận diện các cụm hoạt động cắm trại mùa hè.',
    step2: '"peacock" là con công, khác loại.',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 9,
    sectionLabel: 'Part B – Odd one out',
    prompt: 'Choose the odd one out.',
    options: [
      { id: 'a', text: 'round' },
      { id: 'b', text: 'big' },
      { id: 'c', text: 'long' },
      { id: 'd', text: 'street' },
    ],
    correctOptionId: 'd',
    explanation: 'street là danh từ; round, big, long là tính từ tả ngoại hình (Unit 13).',
    step1: 'Phân biệt tính từ miêu tả và danh từ.',
    step2: '"street" là danh từ chỉ con phố.',
  }),
  // PART B — LANGUAGE FOCUS (Q10–Q15)
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 10,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'What does your brother do in the evening? – He ______ TV and reads books.',
    options: [
      { id: 'a', text: 'watch' },
      { id: 'b', text: 'watches' },
      { id: 'c', text: 'watching' },
      { id: 'd', text: 'watched' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ "He" ở thì Hiện tại đơn, động từ tận cùng bằng "-ch" thêm "-es" → "watches".',
    step1: 'Xem chủ ngữ "He" và đuôi "-ch" của động từ "watch".',
    step2: 'Động từ tận cùng là ch, sh, o, s, x chia với he/she thêm "-es" → "watches".',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 11,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'It was sunny yesterday, ______ today it is rainy.',
    options: [
      { id: 'a', text: 'and' },
      { id: 'b', text: 'but' },
      { id: 'c', text: 'because' },
      { id: 'd', text: 'or' },
    ],
    correctOptionId: 'b',
    explanation: 'Hai vế trái nghĩa (hôm qua nắng – hôm nay mưa) nối bằng liên từ "but" (nhưng).',
    step1: 'So sánh thời tiết hôm qua (sunny) và hôm nay (rainy).',
    step2: 'Hai ý tương phản nhau → dùng "but".',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 12,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: '______ is the bakery? – It’s opposite the food stall.',
    options: [
      { id: 'a', text: 'What' },
      { id: 'b', text: 'When' },
      { id: 'c', text: 'Where' },
      { id: 'd', text: 'Why' },
    ],
    correctOptionId: 'c',
    explanation: 'Câu trả lời nêu vị trí ("opposite the food stall") → dùng từ để hỏi "Where".',
    step1: 'Đọc câu trả lời để xác định thông tin đang được hỏi.',
    step2: 'Hỏi vị trí địa điểm dùng "Where".',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 13,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'van_dung',
    prompt: 'I like birds ______ they sing merrily.',
    options: [
      { id: 'a', text: 'but' },
      { id: 'b', text: 'because' },
      { id: 'c', text: 'or' },
      { id: 'd', text: 'what' },
    ],
    correctOptionId: 'b',
    explanation: 'Vế sau nêu lý do yêu thích loài chim → dùng liên từ "because" (bởi vì).',
    step1: 'Xác định mối quan hệ nguyên nhân – kết quả giữa hai vế.',
    step2: 'Mẫu câu Unit 19: "I like ... because ...".',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 14,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'nang_cao',
    prompt: 'What ______ your classmates doing now? – They are playing card games.',
    options: [
      { id: 'a', text: 'is' },
      { id: 'b', text: 'am' },
      { id: 'c', text: 'are' },
      { id: 'd', text: 'do' },
    ],
    correctOptionId: 'c',
    explanation: '"your classmates" là danh từ số nhiều, có "doing now" (hiện tại tiếp diễn) → dùng "are".',
    step1: 'Chú ý đuôi "-s" ở danh từ "classmates" và từ "now".',
    step2: 'Số nhiều đi với động từ to be "are".',
  }),
  makeMockMc({
    examId: EXAM_205_ID,
    qNum: 15,
    sectionLabel: 'Part B – Language Focus',
    difficulty: 'nang_cao',
    prompt: 'How much ______ a pair of shoes and a skirt? – 150,000 dong.',
    options: [
      { id: 'a', text: 'is' },
      { id: 'b', text: 'are' },
      { id: 'c', text: 'does' },
      { id: 'd', text: 'am' },
    ],
    correctOptionId: 'b',
    explanation: 'Chủ ngữ gồm hai món nối bằng "and" (số nhiều) → dùng "How much are".',
    step1: 'Đếm số món đồ trong cụm "a pair of shoes and a skirt".',
    step2: 'Từ 2 món trở lên là số nhiều → dùng "are".',
  }),
  // PART B — READING TRUE/FALSE (Q16–Q20)
  makeReadingTf({
    examId: EXAM_205_ID,
    passage:
      'Last Sunday, my class visited the city zoo. The weather was sunny and breezy. First, we saw the lions. They were big and roared loudly. Next, we walked past the gift shop to see the giraffes. The giraffes were very tall and ran quickly. At noon, we had lunch at a food stall opposite the bakery. In the afternoon, we bought some small animal keychains at the gift shop. Everyone was very happy!',
    statements: [
      {
        qNum: 16,
        text: 'The class visited the city zoo last Sunday.',
        isTrue: true,
        explanation: 'Câu đầu ghi: "Last Sunday, my class visited the city zoo."',
      },
      {
        qNum: 17,
        text: 'The lions were small and quiet.',
        isTrue: false,
        explanation: 'Bài đọc ghi: "They were big and roared loudly."',
      },
      {
        qNum: 18,
        text: 'The giraffes were very tall and ran quickly.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "The giraffes were very tall and ran quickly."',
      },
      {
        qNum: 19,
        text: 'They had lunch at a food stall behind the bakery.',
        isTrue: false,
        explanation: 'Quầy đồ ăn nằm đối diện tiệm bánh ("opposite the bakery", không phải "behind").',
      },
      {
        qNum: 20,
        text: 'They bought small animal keychains at the gift shop in the afternoon.',
        isTrue: true,
        explanation: 'Bài đọc ghi: "In the afternoon, we bought some small animal keychains at the gift shop."',
      },
    ],
    step1: 'Đọc câu chuyện đi tham quan sở thú vào Chủ nhật tuần trước.',
    step2: 'Kiểm tra kỹ tính từ miêu tả sư tử, hươu cao cổ và giới từ vị trí quầy đồ ăn.',
  }),
  // PART C — WRITING SENTENCE ORDER (Q21–Q25)
  makeMockOrder({
    examId: EXAM_205_ID,
    qNum: 21,
    words: ['is', 'What', 'like', 'weather', 'the', 'today?'],
    correctSentence: 'What is the weather like today?',
    translationHint: 'Thời tiết hôm nay như thế nào?',
    step1: 'Bắt đầu câu hỏi thời tiết hiện tại bằng "What is".',
    step2: 'Ghép tiếp "the weather like today?".',
  }),
  makeMockOrder({
    examId: EXAM_205_ID,
    qNum: 22,
    words: ['straight', 'Go', 'and', 'left.', 'turn'],
    correctSentence: 'Go straight and turn left.',
    translationHint: 'Đi thẳng và rẽ trái.',
    step1: 'Bắt đầu câu mệnh lệnh chỉ đường bằng "Go straight".',
    step2: 'Nối tiếp "and turn left.".',
  }),
  makeMockOrder({
    examId: EXAM_205_ID,
    qNum: 23,
    words: ['near', 'The', 'is', 'cinema', 'the', 'park.'],
    correctSentence: 'The cinema is near the park.',
    acceptedSentences: ['The park is near the cinema.'],
    translationHint: 'Rạp chiếu phim ở gần công viên.',
    step1: 'Chủ ngữ "The cinema" + "is near".',
    step2: 'Kết thúc bằng "the park.".',
  }),
  makeMockOrder({
    examId: EXAM_205_ID,
    qNum: 24,
    words: ['dance', 'Peacocks', 'very', 'beautifully.'],
    correctSentence: 'Peacocks dance very beautifully.',
    translationHint: 'Những chú chim công múa rất đẹp.',
    step1: 'Chủ ngữ "Peacocks" + động từ "dance".',
    step2: 'Cụm trạng từ "very beautifully." đặt ở cuối câu.',
  }),
  makeMockOrder({
    examId: EXAM_205_ID,
    qNum: 25,
    words: ['is', 'She', 'a', 'taking', 'photo.'],
    correctSentence: 'She is taking a photo.',
    translationHint: 'Cô ấy đang chụp một bức ảnh.',
    step1: 'Chủ ngữ "She" đi với "is taking".',
    step2: 'Tân ngữ "a photo." đặt ở cuối câu.',
  }),
];

export const TIENG_ANH_HK2_MOCK_EXAM_QUESTIONS: Question[] = [
  ...EXAM_201_QUESTIONS,
  ...EXAM_202_QUESTIONS,
  ...EXAM_203_QUESTIONS,
  ...EXAM_204_QUESTIONS,
  ...EXAM_205_QUESTIONS,
];
