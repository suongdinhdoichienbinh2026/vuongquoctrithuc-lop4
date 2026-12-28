import {
  ConvenientCalcQuestion,
  ConvenientCalcStep,
  DragDropQuestion,
  EssayCriterion,
  EssayQuestion,
  MatchingPairItem,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
} from '../../../types/curriculum';
import { expandEnglishVariants, gsImg } from '../imported/tiengAnhGlobalSuccess/helpers';

export { expandEnglishVariants, gsImg };

export interface Cs2Scope {
  topicId: string;
  lessonId: string;
  examIds: string[];
}

export const CS2_SOURCE_LABEL =
  'Luyện chuyên sâu Ngữ pháp & Từ vựng Tiếng Anh 4 — Tập 2 (Global Success)';

export function cs2Img(slug: string): string {
  return `/assets/english-cs2/${slug}.svg?v=1`;
}

/**
 * Interactive per-letter blank question (with colorful picture!)
 */
export function cs2LetterBlank(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  pattern: string,
  answer: string,
  opts: {
    imageUrl: string;
    imageCaption?: string;
    contextPassage?: string;
    extraAccepted?: string[];
    hint1?: string;
    hint2?: string;
    hint3?: string;
    points?: number;
  },
): ConvenientCalcQuestion {
  const accepted = expandEnglishVariants([answer, ...(opts.extraAccepted ?? [])]);
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'convenient_calc',
    difficulty: 'co_ban',
    prompt,
    contextPassage: opts.contextPassage,
    imageUrl: opts.imageUrl,
    imageCaption: opts.imageCaption,
    expression: pattern,
    inlineLetterBlanks: true,
    steps: [
      {
        id: 'word',
        label: 'Điền các chữ cái còn thiếu:',
        placeholder: 'Gõ chữ cái vào từng ô...',
        acceptedAnswers: accepted,
        displayAnswer: answer,
        points: opts.points ?? 1,
      },
    ],
    points: opts.points ?? 1,
    hints: {
      step1: opts.hint1 ?? 'Quan sát kỹ tranh minh họa và các chữ cái gợi ý.',
      step2: opts.hint2 ?? `Từ/cụm từ cần điền gồm ${answer.replace(/\s+/g, '').length} chữ cái.`,
      step3: opts.hint3 ?? `Đáp án đúng là: ${answer}.`,
    },
    rubricGuide: `Điền đúng các chữ cái tạo thành "${answer}".`,
  };
}

/**
 * Multiple-choice question (supports 2–4 options, <u>...</u> underlines, passage, image)
 */
export function cs2Mc(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  options: [string, string][],
  correctId: string,
  explanation: string,
  opts?: {
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
    contextPassage?: string;
    imageUrl?: string;
    imageCaption?: string;
    hint1?: string;
    hint2?: string;
    points?: number;
  },
): MultipleChoiceQuestion {
  const correctOpt = options.find(([oid]) => oid === correctId);
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'multiple_choice',
    difficulty: opts?.difficulty ?? 'co_ban',
    prompt,
    contextPassage: opts?.contextPassage,
    imageUrl: opts?.imageUrl,
    imageCaption: opts?.imageCaption,
    options: options.map(([oid, text]) => ({ id: oid, text })),
    correctOptionId: correctId,
    explanation,
    points: opts?.points ?? 1,
    hints: {
      step1: opts?.hint1 ?? 'Đọc kỹ câu hỏi và ngữ cảnh để xác định từ hoặc mẫu câu phù hợp.',
      step2: opts?.hint2 ?? 'Loại trừ các phương án sai về ngữ pháp, nghĩa hoặc phát âm/trọng âm.',
      step3: `Đáp án đúng là ${correctId.toUpperCase()}: ${correctOpt ? correctOpt[1].replace(/<\/?u>/g, '') : ''}. ${explanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${correctId.toUpperCase()}.`,
  };
}

/**
 * Drag-and-drop classification question
 */
export function cs2DragSort(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  instruction: string,
  zones: Array<{
    id: string;
    label: string;
    description?: string;
    words: string[];
  }>,
  opts?: {
    contextPassage?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
    hint1?: string;
    hint2?: string;
  },
): DragDropQuestion {
  const items: Array<{ id: string; label: string }> = [];
  const builtZones = zones.map((z) => {
    const acceptedItemIds: string[] = [];
    for (const w of z.words) {
      const itemId = `item_${items.length + 1}`;
      items.push({ id: itemId, label: w });
      acceptedItemIds.push(itemId);
    }
    return {
      id: z.id,
      label: z.label,
      description: z.description,
      acceptedItemIds,
      pointsPerItem: 0.5,
    };
  });
  const shuffledItems = [...items].sort((a, b) => a.label.localeCompare(b.label));
  const totalPoints = Math.round(items.length * 0.5 * 100) / 100;
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'drag_drop',
    difficulty: opts?.difficulty ?? 'co_ban',
    prompt,
    contextPassage: opts?.contextPassage,
    instruction,
    items: shuffledItems,
    zones: builtZones,
    points: totalPoints,
    hints: {
      step1: opts?.hint1 ?? 'Đọc kỹ từng từ vựng và xác định nghĩa của từ đó.',
      step2: opts?.hint2 ?? 'Xếp lần lượt từng từ vào đúng nhóm tương ứng.',
      step3: zones.map((z) => `${z.label}: ${z.words.join(', ')}`).join(' | '),
    },
    rubricGuide: 'Xếp đúng toàn bộ các từ vào đúng nhóm yêu cầu.',
  };
}

/**
 * Matching pairs question (supports picture matching via leftImageUrl or text-to-text)
 */
export function cs2Match(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  pairs: Array<{
    leftText: string;
    leftImageUrl?: string;
    rightText: string;
    rightImageUrl?: string;
  }>,
  opts?: {
    instruction?: string;
    leftColumnTitle?: string;
    rightColumnTitle?: string;
    contextPassage?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
    hint1?: string;
  },
): MatchingPairsQuestion {
  const builtPairs: MatchingPairItem[] = pairs.map((p, idx) => ({
    id: `p${idx + 1}`,
    leftText: p.leftText,
    leftImageUrl: p.leftImageUrl,
    rightText: p.rightText,
    rightImageUrl: p.rightImageUrl,
  }));
  const rightOrder = builtPairs.map((p) => p.id);
  if (rightOrder.length >= 2) {
    const half = Math.ceil(rightOrder.length / 2);
    const reordered: string[] = [];
    for (let i = 0; i < half; i++) {
      if (rightOrder[i + half]) reordered.push(rightOrder[i + half]);
      reordered.push(rightOrder[i]);
    }
    rightOrder.splice(0, rightOrder.length, ...reordered);
  }
  const totalPoints = Math.round(builtPairs.length * 0.5 * 100) / 100;
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'matching_pairs',
    difficulty: opts?.difficulty ?? 'co_ban',
    prompt,
    contextPassage: opts?.contextPassage,
    instruction:
      opts?.instruction ??
      'Bấm chọn một mục ở Cột A rồi bấm vào mục tương ứng ở Cột B để nối cặp.',
    leftColumnTitle: opts?.leftColumnTitle ?? 'Cột A',
    rightColumnTitle: opts?.rightColumnTitle ?? 'Cột B',
    pairs: builtPairs,
    rightOrder,
    points: totalPoints,
    hints: {
      step1: opts?.hint1 ?? 'Quan sát kỹ từng mục ở Cột A và tìm ý tương ứng ở Cột B.',
      step2: 'Ghép các cặp chắc chắn trước, sau đó loại trừ các cặp còn lại.',
      step3: builtPairs.map((p) => `${p.leftText} → ${p.rightText}`).join(' ; '),
    },
    rubricGuide: 'Ghép chính xác tất cả các cặp tương ứng.',
  };
}

/**
 * Multi-part True / False (or Tick ✓ / Cross ✗) question
 */
export function cs2TrueFalse(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  contextPassage: string,
  statements: Array<[string, boolean, string]>,
  opts?: {
    imageUrl?: string;
    imageCaption?: string;
    trueLabel?: string;
    falseLabel?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  },
): MultiPartChoiceQuestion {
  const trueLabel = opts?.trueLabel ?? 'True';
  const falseLabel = opts?.falseLabel ?? 'False';
  const built = statements.map(([text, isTrue, explanation], idx) => ({
    id: `s${idx + 1}`,
    label: String(idx + 1),
    text,
    isTrue,
    points: 0.5,
    explanation,
  }));
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'multi_part_choice',
    difficulty: opts?.difficulty ?? 'van_dung',
    prompt,
    contextPassage,
    imageUrl: opts?.imageUrl,
    imageCaption: opts?.imageCaption,
    trueLabel,
    falseLabel,
    statements: built,
    points: Math.round(built.length * 0.5 * 100) / 100,
    hints: {
      step1: 'Đọc kỹ bài đọc và gạch chân các chi tiết về tên, địa điểm, thời gian, hoạt động.',
      step2: `So sánh từng câu với bài đọc để chọn ${trueLabel} hay ${falseLabel}.`,
      step3: built.map((s) => `${s.label}. ${s.isTrue ? trueLabel : falseLabel}`).join(' | '),
    },
    rubricGuide: `Xác định đúng ${trueLabel}/${falseLabel} cho từng câu.`,
  };
}

/**
 * Single-step or multi-step fill-in-the-blank / unscramble / mistake correction / short-answer writing
 */
export function cs2Fill(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  steps: Array<{
    label: string;
    answer: string;
    accepted?: string[];
    placeholder?: string;
    points?: number;
  }>,
  opts?: {
    expression?: string;
    contextPassage?: string;
    underlineSentence?: string;
    imageUrl?: string;
    imageCaption?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
    hint1?: string;
    hint2?: string;
  },
): ConvenientCalcQuestion {
  const builtSteps: ConvenientCalcStep[] = steps.map((s, idx) => ({
    id: `st_${idx + 1}`,
    label: s.label,
    placeholder: s.placeholder ?? 'Nhập đáp án tiếng Anh...',
    acceptedAnswers: expandEnglishVariants([s.answer, ...(s.accepted ?? [])]),
    displayAnswer: s.answer,
    points: s.points ?? (steps.length > 1 ? 0.5 : 1),
  }));
  const totalPoints =
    Math.round(builtSteps.reduce((sum, s) => sum + s.points, 0) * 100) / 100;
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'convenient_calc',
    difficulty: opts?.difficulty ?? 'van_dung',
    prompt,
    contextPassage: opts?.contextPassage,
    imageUrl: opts?.imageUrl,
    imageCaption: opts?.imageCaption,
    expression: opts?.expression ?? '',
    underlineSentence: opts?.underlineSentence,
    steps: builtSteps,
    points: totalPoints,
    hints: {
      step1: opts?.hint1 ?? 'Đọc kỹ yêu cầu đề bài, ngữ cảnh và cấu trúc ngữ pháp của Unit.',
      step2: opts?.hint2 ?? 'Kiểm tra chính tả, chia động từ, giới từ và mạo từ trước khi nộp.',
      step3: builtSteps.map((s, idx) => `${idx + 1}. ${s.displayAnswer}`).join(' | '),
    },
    rubricGuide: 'Điền chính xác từ hoặc viết đúng câu tiếng Anh theo đáp án.',
  };
}

/**
 * Sentence ordering (word chips) OR Dialogue ordering (sentence line chips)
 */
export function cs2Order(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  words: string[],
  correctSentence: string,
  opts?: {
    instruction?: string;
    contextPassage?: string;
    acceptedSentences?: string[];
    translationHint?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
    hint1?: string;
    hint2?: string;
    points?: number;
  },
): SentenceOrderQuestion {
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'sentence_order',
    difficulty: opts?.difficulty ?? 'van_dung',
    prompt,
    contextPassage: opts?.contextPassage,
    instruction:
      opts?.instruction ??
      'Bấm lần lượt vào các thẻ từ/cụm từ bên dưới để ghép thành câu tiếng Anh hoàn chỉnh.',
    words,
    correctSentence,
    acceptedSentences: expandEnglishVariants([
      correctSentence,
      ...(opts?.acceptedSentences ?? []),
    ]),
    translationHint: opts?.translationHint,
    points: opts?.points ?? 1,
    hints: {
      step1:
        opts?.hint1 ??
        'Tìm từ viết hoa đầu câu (hoặc từ để hỏi What/Where/When/Why/How/Do/Does/Is/Are).',
      step2:
        opts?.hint2 ??
        'Sắp xếp đúng trật tự Chủ ngữ + Động từ + Tân ngữ / Nơi chốn / Thời gian và đặt dấu câu ở cuối.',
      step3: `Đáp án hoàn chỉnh: ${correctSentence}`,
    },
    rubricGuide: `Sắp xếp đúng thành: "${correctSentence}".`,
  };
}

/**
 * Guided English writing paragraph (Exercise 15 / Exercise 10)
 */
export function cs2Essay(
  scope: Cs2Scope,
  id: string,
  prompt: string,
  opts: {
    contextPassage: string;
    imageUrl?: string;
    imageCaption?: string;
    minWords?: number;
    placeholder?: string;
    criteria: Array<
      Omit<EssayCriterion, 'minMatches' | 'sampleDetail'> &
        Partial<Pick<EssayCriterion, 'minMatches' | 'sampleDetail'>>
    >;
    modelAnswer: string;
    hint1: string;
    hint2: string;
    points?: number;
  },
): EssayQuestion {
  const normalizedCriteria: EssayCriterion[] = opts.criteria.map((c) => ({
    ...c,
    minMatches: c.minMatches ?? 1,
    sampleDetail: c.sampleDetail ?? c.label,
  }));
  const totalPoints =
    opts.points ??
    Math.round(normalizedCriteria.reduce((sum, c) => sum + c.points, 0) * 100) / 100;
  return {
    id,
    subjectId: 'tieng_anh',
    topicId: scope.topicId,
    lessonId: scope.lessonId,
    examIds: scope.examIds,
    type: 'essay',
    difficulty: 'van_dung',
    prompt,
    contextPassage: opts.contextPassage,
    imageUrl: opts.imageUrl,
    imageCaption: opts.imageCaption,
    minWords: opts.minWords ?? 20,
    placeholder: opts.placeholder ?? 'Write your short paragraph in English here...',
    criteria: normalizedCriteria,
    modelAnswer: opts.modelAnswer,
    points: totalPoints,
    hints: {
      step1: opts.hint1,
      step2: opts.hint2,
      step3: `Đoạn văn mẫu tham khảo:\n${opts.modelAnswer}`,
    },
    rubricGuide:
      'Viết đoạn văn tiếng Anh đầy đủ các ý theo câu hỏi gợi ý, đúng chính tả và cấu trúc ngữ pháp của Unit.',
  };
}

export type Cs2QuestionList = Question[];
