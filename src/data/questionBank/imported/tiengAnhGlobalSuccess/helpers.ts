import {
  ConvenientCalcQuestion,
  ConvenientCalcStep,
  DragDropQuestion,
  MatchingPairItem,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
} from '../../../../types/curriculum';

export interface GsScope {
  topicId: string;
  lessonId: string;
  examIds: string[];
}

export function gsImg(slug: string): string {
  return `/assets/english-gs/${slug}.png?v=9`;
}

/**
 * Generates flexible accepted answers for an English sentence/word so minor
 * punctuation, capitalization, or contraction variations grade accurately.
 */
export function expandEnglishVariants(raw: string | string[]): string[] {
  const list = Array.isArray(raw) ? raw : [raw];
  const out = new Set<string>();
  const add = (s: string) => {
    const t = s.trim();
    if (!t) return;
    out.add(t);
    out.add(t.replace(/[’‘`]/g, "'"));
    out.add(t.replace(/[–—]/g, '-'));
    out.add(t.replace(/\s*-\s*/g, ' - '));
    out.add(t.replace(/[.?!]+$/, '').trim());
  };
  for (const item of list) {
    add(item);
    // Support common British/American spelling & contractions automatically
    if (/\bcenter\b/i.test(item)) add(item.replace(/\bcenter\b/gi, 'centre'));
    if (/\bcentre\b/i.test(item)) add(item.replace(/\bcentre\b/gi, 'center'));
    if (/\bmaths\b/i.test(item)) add(item.replace(/\bmaths\b/gi, 'math'));
    if (/\bmath\b/i.test(item)) add(item.replace(/\bmath\b/gi, 'maths'));
    if (/\bfavourite\b/i.test(item)) add(item.replace(/\bfavourite\b/gi, 'favorite'));
    if (/\bfavorite\b/i.test(item)) add(item.replace(/\bfavorite\b/gi, 'favourite'));
    if (/\bcolor/i.test(item)) add(item.replace(/\bcolor/gi, 'colour'));
    if (/\bcolour/i.test(item)) add(item.replace(/\bcolour/gi, 'color'));
    if (/\bmom\b/i.test(item)) add(item.replace(/\bmom\b/gi, 'mum'));
    if (/\bmum\b/i.test(item)) add(item.replace(/\bmum\b/gi, 'mom'));
    if (/\bviet nam\b/i.test(item)) add(item.replace(/\bviet nam\b/gi, 'Vietnam'));
    if (/\bvietnam\b/i.test(item)) add(item.replace(/\bvietnam\b/gi, 'Viet Nam'));
    if (/\bha noi\b/i.test(item)) add(item.replace(/\bha noi\b/gi, 'Hanoi'));
    if (/\bhanoi\b/i.test(item)) add(item.replace(/\bhanoi\b/gi, 'Ha Noi'));
  }
  return Array.from(out);
}

/**
 * Interactive per-letter blank question (with colorful picture!)
 * e.g. pattern: "M __ __ __ __ __ __", answer: "MORNING"
 */
export function gsLetterBlank(
  scope: GsScope,
  id: string,
  prompt: string,
  pattern: string,
  answer: string,
  opts: {
    imageSlug: string;
    imageCaption?: string;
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
    imageUrl: gsImg(opts.imageSlug),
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
      step1: opts.hint1 ?? 'Quan sát kỹ tranh minh họa màu sắc và các chữ cái gợi ý.',
      step2: opts.hint2 ?? `Từ cần điền gồm ${answer.replace(/\s+/g, '').length} chữ cái.`,
      step3: opts.hint3 ?? `Đáp án đúng là: ${answer}.`,
    },
    rubricGuide: `Điền đúng các chữ cái tạo thành "${answer}".`,
  };
}

/**
 * Multiple-choice question (supports 2–4 options, <u>...</u> underlines, passage, colorful image)
 */
export function gsMc(
  scope: GsScope,
  id: string,
  prompt: string,
  options: [string, string][],
  correctId: string,
  explanation: string,
  opts?: {
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
    contextPassage?: string;
    imageSlug?: string;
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
    imageUrl: opts?.imageSlug ? gsImg(opts.imageSlug) : undefined,
    imageCaption: opts?.imageCaption,
    options: options.map(([oid, text]) => ({ id: oid, text })),
    correctOptionId: correctId,
    explanation,
    points: opts?.points ?? 1,
    hints: {
      step1: opts?.hint1 ?? 'Đọc kỹ câu hỏi và ngữ cảnh để xác định từ hoặc mẫu câu phù hợp.',
      step2: opts?.hint2 ?? 'Loại trừ các phương án sai về ngữ pháp, nghĩa hoặc cách phát âm.',
      step3: `Đáp án đúng là ${correctId.toUpperCase()}: ${correctOpt ? correctOpt[1].replace(/<\/?u>/g, '') : ''}. ${explanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${correctId.toUpperCase()}.`,
  };
}

/**
 * Drag-and-drop sorting question (Phonetics sound classification / syllable counting)
 */
export function gsDragSort(
  scope: GsScope,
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
  // Interleave items deterministically so cards aren't pre-grouped by zone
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
    instruction,
    items: shuffledItems,
    zones: builtZones,
    points: totalPoints,
    hints: {
      step1: opts?.hint1 ?? 'Đọc to từng từ tiếng Anh và lắng nghe âm tiết / âm được nhấn mạnh.',
      step2: opts?.hint2 ?? 'Phân loại lần lượt từng từ vào đúng nhóm âm tương ứng.',
      step3: zones.map((z) => `${z.label}: ${z.words.join(', ')}`).join(' | '),
    },
    rubricGuide: 'Xếp đúng toàn bộ các từ vào đúng nhóm phát âm / âm tiết.',
  };
}

/**
 * Matching pairs question (supports colorful leftImageUrl for picture matching, OR text-to-text!)
 */
export function gsMatch(
  scope: GsScope,
  id: string,
  prompt: string,
  pairs: Array<{
    leftText: string;
    leftImageSlug?: string;
    rightText: string;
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
    leftImageUrl: p.leftImageSlug ? gsImg(p.leftImageSlug) : undefined,
    rightText: p.rightText,
  }));
  // Deterministic non-identity right order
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
      step1: opts?.hint1 ?? 'Quan sát kỹ từng mục ở Cột A và tìm ý tương ứng chính xác ở Cột B.',
      step2: 'Ghép các cặp chắc chắn trước, sau đó loại trừ cho những cặp còn lại.',
      step3: builtPairs.map((p) => `${p.leftText} → ${p.rightText}`).join(' ; '),
    },
    rubricGuide: 'Ghép chính xác tất cả các cặp tương ứng.',
  };
}

/**
 * Multi-part True / False question (for Reading comprehension tables)
 */
export function gsTrueFalse(
  scope: GsScope,
  id: string,
  prompt: string,
  contextPassage: string,
  statements: Array<[string, boolean, string]>,
  opts?: {
    imageSlug?: string;
    imageCaption?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  },
): MultiPartChoiceQuestion {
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
    imageUrl: opts?.imageSlug ? gsImg(opts.imageSlug) : undefined,
    imageCaption: opts?.imageCaption,
    trueLabel: 'True',
    falseLabel: 'False',
    statements: built,
    points: Math.round(built.length * 0.5 * 100) / 100,
    hints: {
      step1: 'Đọc kỹ bài đọc và gạch chân các chi tiết về tên, tuổi, thời gian, địa điểm.',
      step2: 'So sánh từng nhận định với thông tin trong bài để chọn True (Đúng) hay False (Sai).',
      step3: built.map((s) => `${s.label}. ${s.isTrue ? 'True' : 'False'}`).join(' | '),
    },
    rubricGuide: 'Xác định đúng True/False cho từng nhận định theo nội dung bài đọc.',
  };
}

/**
 * Multi-step or single-step fill-in-the-blank / writing / mistake-correction question
 */
export function gsFill(
  scope: GsScope,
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
    imageSlug?: string;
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
    imageUrl: opts?.imageSlug ? gsImg(opts.imageSlug) : undefined,
    imageCaption: opts?.imageCaption,
    expression: opts?.expression ?? '',
    underlineSentence: opts?.underlineSentence,
    steps: builtSteps,
    points: totalPoints,
    hints: {
      step1: opts?.hint1 ?? 'Đọc kỹ yêu cầu, ngữ cảnh và mẫu câu trọng tâm của Unit.',
      step2: opts?.hint2 ?? 'Kiểm tra chính tả, chia động từ, giới từ và dấu câu trước khi nộp.',
      step3: builtSteps.map((s, idx) => `${idx + 1}. ${s.displayAnswer}`).join(' | '),
    },
    rubricGuide: 'Điền chính xác từ hoặc viết đúng cấu trúc câu tiếng Anh theo đáp án.',
  };
}

/**
 * Interactive sentence ordering question (clickable scrambled word/phrase chips!)
 */
export function gsOrder(
  scope: GsScope,
  id: string,
  prompt: string,
  words: string[],
  correctSentence: string,
  opts?: {
    acceptedSentences?: string[];
    translationHint?: string;
    difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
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
    instruction: 'Bấm lần lượt vào các thẻ từ/cụm từ bên dưới để ghép thành câu tiếng Anh hoàn chỉnh.',
    words,
    correctSentence,
    acceptedSentences: expandEnglishVariants([
      correctSentence,
      ...(opts?.acceptedSentences ?? []),
    ]),
    translationHint: opts?.translationHint,
    points: 1,
    hints: {
      step1: 'Tìm từ viết hoa đầu câu (hoặc từ để hỏi What/Where/When/Why/How/Can/Do/Does/Is/Are).',
      step2: 'Sắp xếp theo trật tự Chủ ngữ + Động từ + Tân ngữ / Thời gian và đặt dấu câu ở cuối.',
      step3: `Câu hoàn chỉnh: ${correctSentence}`,
    },
    rubricGuide: `Sắp xếp đúng thành câu: "${correctSentence}".`,
  };
}

export type GsQuestionList = Question[];
