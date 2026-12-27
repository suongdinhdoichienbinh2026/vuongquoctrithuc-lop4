import {
  ConvenientCalcQuestion,
  ConvenientCalcStep,
  DragDropItem,
  DragDropQuestion,
  DragDropZone,
  MatchingPairItem,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultiPartStatement,
  MultipleChoiceOption,
  MultipleChoiceQuestion,
  SentenceOrderQuestion,
} from '../../types/curriculum';
import { TV_TNTV_XA_TOPIC_ID } from './tiengVietTntvCurriculum';

export function getTntvQuestionPoints(deNum: number, cauNum: number): number {
  if (deNum === 1) {
    // Đề 1 có 32 câu (c01..c32): 16 × 9.38 + 16 × 9.37 = 300.00 điểm
    return cauNum <= 16 ? 9.38 : 9.37;
  }
  if (deNum === 9) {
    // Đề 9 có 29 câu (c01..c10, c12..c30): 14 × 10.35 + 15 × 10.34 = 300.00 điểm
    return cauNum <= 15 ? 10.35 : 10.34;
  }
  // Đề 2, 3, 4, 5, 6, 7, 8, 10, 11, 12 có đúng 30 câu: 30 × 10 = 300 điểm
  return 10;
}

export function tntvIds(deNum: number, cauNum: number) {
  const dPad = String(deNum).padStart(2, '0');
  const cPad = String(cauNum).padStart(2, '0');
  return {
    id: `tv_tntv_xa_d${dPad}_c${cPad}`,
    lessonId: `tv_tntv_xa_l${dPad}`,
    examId: `tv_tntv_xa_de${dPad}`,
    sourceTag: `(Nguồn: Bộ đề ôn luyện Trạng Nguyên Tiếng Việt lớp 4 cấp Phường/xã — Đề số ${deNum}, Câu ${cauNum})`,
  };
}

export function tntvMc(cfg: {
  de: number;
  cau: number;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  imageUrl?: string;
  imageCaption?: string;
  options: MultipleChoiceOption[];
  correct: string;
  explanation: string;
  hint1?: string;
  hint2?: string;
  points?: number;
}): MultipleChoiceQuestion {
  const { id, lessonId, examId, sourceTag } = tntvIds(cfg.de, cfg.cau);
  const correctOpt = cfg.options.find((o) => o.id === cfg.correct);
  const fullExplanation = `${cfg.explanation} ${sourceTag}`;
  const correctLabel = cfg.correct.toUpperCase();
  const points = cfg.points ?? getTntvQuestionPoints(cfg.de, cfg.cau);
  return {
    id,
    subjectId: 'tieng_viet',
    topicId: TV_TNTV_XA_TOPIC_ID,
    lessonId,
    examIds: [examId],
    type: 'multiple_choice',
    difficulty: cfg.difficulty ?? 'co_ban',
    prompt: cfg.prompt,
    ...(cfg.contextPassage ? { contextPassage: cfg.contextPassage } : {}),
    ...(cfg.imageUrl ? { imageUrl: cfg.imageUrl } : {}),
    ...(cfg.imageCaption ? { imageCaption: cfg.imageCaption } : {}),
    options: cfg.options,
    correctOptionId: cfg.correct,
    explanation: fullExplanation,
    points,
    hints: {
      step1: cfg.hint1 ?? 'Đọc thật kĩ yêu cầu đề bài và đối chiếu từng phương án A, B, C, D.',
      step2: cfg.hint2 ?? 'Loại trừ các phương án chưa chính xác về chính tả, nghĩa từ hoặc nội dung ngữ liệu.',
      step3: `Đáp án đúng là ${correctLabel}${correctOpt?.text ? ` (${correctOpt.text})` : ''}. ${fullExplanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${correctLabel} đạt ${points} điểm.`,
  };
}

export function tntvMultiChoice(cfg: {
  de: number;
  cau: number;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  statements: {
    id: string;
    label: string;
    text: string;
    isTrue: boolean;
    explanation: string;
  }[];
  trueLabel?: string;
  falseLabel?: string;
  hint1?: string;
  hint2?: string;
  points?: number;
}): MultiPartChoiceQuestion {
  const { id, lessonId, examId, sourceTag } = tntvIds(cfg.de, cfg.cau);
  const totalPoints = cfg.points ?? getTntvQuestionPoints(cfg.de, cfg.cau);
  const count = cfg.statements.length;
  const basePts = Math.round((totalPoints / count) * 100) / 100;
  const statements: MultiPartStatement[] = cfg.statements.map((st, idx) => ({
    ...st,
    points:
      idx === count - 1
        ? Math.round((totalPoints - basePts * (count - 1)) * 100) / 100
        : basePts,
  }));
  const trueLabels = statements
    .filter((s) => s.isTrue)
    .map((s) => s.label)
    .join(', ');
  return {
    id,
    subjectId: 'tieng_viet',
    topicId: TV_TNTV_XA_TOPIC_ID,
    lessonId,
    examIds: [examId],
    type: 'multi_part_choice',
    difficulty: cfg.difficulty ?? 'nang_cao',
    prompt: cfg.prompt,
    ...(cfg.contextPassage ? { contextPassage: cfg.contextPassage } : {}),
    statements,
    trueLabel: cfg.trueLabel ?? 'Đúng',
    falseLabel: cfg.falseLabel ?? 'Sai',
    points: totalPoints,
    hints: {
      step1: cfg.hint1 ?? 'Đọc kĩ từng nhận định / phương án và đối chiếu trực tiếp với ngữ liệu.',
      step2: cfg.hint2 ?? 'Xác định rõ từng ý Đúng hay Sai (câu hỏi có thể có nhiều hơn một ý đúng).',
      step3: `Các ý đúng là: ${trueLabels}. ${sourceTag}`,
    },
    rubricGuide: `Xác định đúng tất cả các ý (${trueLabels} là Đúng) đạt ${totalPoints} điểm. ${sourceTag}`,
  };
}

export function tntvFill(cfg: {
  de: number;
  cau: number;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  expression: string;
  imageUrl?: string;
  imageCaption?: string;
  steps: {
    id?: string;
    label: string;
    placeholder?: string;
    accepted: string[];
    display: string;
  }[];
  explanation: string;
  hint1?: string;
  hint2?: string;
  points?: number;
}): ConvenientCalcQuestion {
  const { id, lessonId, examId, sourceTag } = tntvIds(cfg.de, cfg.cau);
  const totalPoints = cfg.points ?? getTntvQuestionPoints(cfg.de, cfg.cau);
  const count = cfg.steps.length;
  const basePts = Math.round((totalPoints / count) * 100) / 100;
  const steps: ConvenientCalcStep[] = cfg.steps.map((st, idx) => ({
    id: st.id ?? `s${idx + 1}`,
    label: st.label,
    placeholder: st.placeholder ?? 'Nhập đáp án...',
    acceptedAnswers: st.accepted,
    displayAnswer: st.display,
    points:
      idx === count - 1
        ? Math.round((totalPoints - basePts * (count - 1)) * 100) / 100
        : basePts,
  }));
  const displayList = steps.map((s) => s.displayAnswer).join(' ; ');
  return {
    id,
    subjectId: 'tieng_viet',
    topicId: TV_TNTV_XA_TOPIC_ID,
    lessonId,
    examIds: [examId],
    type: 'convenient_calc',
    difficulty: cfg.difficulty ?? 'co_ban',
    prompt: cfg.prompt,
    ...(cfg.contextPassage ? { contextPassage: cfg.contextPassage } : {}),
    ...(cfg.imageUrl ? { imageUrl: cfg.imageUrl } : {}),
    ...(cfg.imageCaption ? { imageCaption: cfg.imageCaption } : {}),
    expression: cfg.expression,
    steps,
    points: totalPoints,
    hints: {
      step1: cfg.hint1 ?? 'Đọc kĩ câu văn/đoạn thơ và chú ý từ ngữ đứng liền trước, liền sau chỗ trống.',
      step2: cfg.hint2 ?? 'Thử điền rồi đọc lại toàn câu xem đã chuẩn chính tả, dấu câu và tròn nghĩa chưa.',
      step3: `Đáp án: ${displayList}. ${cfg.explanation} ${sourceTag}`,
    },
    rubricGuide: `Điền đúng các chỗ trống (${displayList}) đạt ${totalPoints} điểm. ${sourceTag}`,
  };
}

export function tntvMatch(cfg: {
  de: number;
  cau: number;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  contextPassage?: string;
  instruction?: string;
  leftColumnTitle?: string;
  rightColumnTitle?: string;
  pairs: { id?: string; left: string; right: string }[];
  rightOrder?: string[];
  explanation: string;
  hint1?: string;
  hint2?: string;
  points?: number;
}): MatchingPairsQuestion {
  const { id, lessonId, examId, sourceTag } = tntvIds(cfg.de, cfg.cau);
  const pairs: MatchingPairItem[] = cfg.pairs.map((p, idx) => ({
    id: p.id ?? `p${idx + 1}`,
    leftText: p.left,
    rightText: p.right,
  }));
  // Deterministic non-trivial rightOrder so right column is scrambled
  const defaultOrder =
    cfg.rightOrder ??
    (pairs.length >= 2
      ? [...pairs.slice(1).map((p) => p.id), pairs[0].id]
      : pairs.map((p) => p.id));
  const points = cfg.points ?? getTntvQuestionPoints(cfg.de, cfg.cau);
  return {
    id,
    subjectId: 'tieng_viet',
    topicId: TV_TNTV_XA_TOPIC_ID,
    lessonId,
    examIds: [examId],
    type: 'matching_pairs',
    difficulty: cfg.difficulty ?? 'van_dung',
    prompt: cfg.prompt,
    ...(cfg.contextPassage ? { contextPassage: cfg.contextPassage } : {}),
    instruction:
      cfg.instruction ?? 'Bấm chọn một mục ở cột trái rồi bấm vào vế tương ứng ở cột phải để nối cặp.',
    leftColumnTitle: cfg.leftColumnTitle ?? 'Vế bên trái',
    rightColumnTitle: cfg.rightColumnTitle ?? 'Vế bên phải',
    pairs,
    rightOrder: defaultOrder,
    points,
    hints: {
      step1: cfg.hint1 ?? 'Đọc kĩ cả hai cột để nắm ý chính của từng vế.',
      step2: cfg.hint2 ?? 'Ghép những cặp chắc chắn trước, sau đó kiểm tra lại các cặp còn lại.',
      step3: `${cfg.explanation} ${sourceTag}`,
    },
    rubricGuide: `Nối đúng toàn bộ ${pairs.length} cặp đạt ${points} điểm. ${sourceTag}`,
  };
}

export function tntvOrder(cfg: {
  de: number;
  cau: number;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  instruction?: string;
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
  explanation: string;
  hint1?: string;
  hint2?: string;
  points?: number;
}): SentenceOrderQuestion {
  const { id, lessonId, examId, sourceTag } = tntvIds(cfg.de, cfg.cau);
  const points = cfg.points ?? getTntvQuestionPoints(cfg.de, cfg.cau);
  return {
    id,
    subjectId: 'tieng_viet',
    topicId: TV_TNTV_XA_TOPIC_ID,
    lessonId,
    examIds: [examId],
    type: 'sentence_order',
    difficulty: cfg.difficulty ?? 'van_dung',
    prompt: cfg.prompt,
    instruction:
      cfg.instruction ??
      'Bấm lần lượt vào từng thẻ theo đúng thứ tự. Bấm vào thẻ đã chọn nếu muốn tháo ra xếp lại.',
    words: cfg.words,
    correctSentence: cfg.correctSentence,
    ...(cfg.acceptedSentences ? { acceptedSentences: cfg.acceptedSentences } : {}),
    translationHint: `${cfg.explanation} ${sourceTag}`,
    points,
    hints: {
      step1: cfg.hint1 ?? 'Tìm tiếng/câu mở đầu trước (thường có chữ viết hoa hoặc giới thiệu chung đối tượng).',
      step2: cfg.hint2 ?? 'Kiểm tra mạch liên kết giữa các tiếng/câu liền kề và câu kết thúc.',
      step3: `Thứ tự đúng: ${cfg.correctSentence} ${sourceTag}`,
    },
    rubricGuide: `Sắp xếp đúng thứ tự hoàn chỉnh đạt ${points} điểm. ${sourceTag}`,
  };
}

export function tntvClassify(cfg: {
  de: number;
  cau: number;
  difficulty?: 'co_ban' | 'van_dung' | 'nang_cao';
  prompt: string;
  instruction?: string;
  items: DragDropItem[];
  zones: { id: string; label: string; description?: string; acceptedItemIds: string[] }[];
  explanation: string;
  hint1?: string;
  hint2?: string;
  points?: number;
}): DragDropQuestion {
  const { id, lessonId, examId, sourceTag } = tntvIds(cfg.de, cfg.cau);
  const totalPoints = cfg.points ?? getTntvQuestionPoints(cfg.de, cfg.cau);
  const totalItems = cfg.zones.reduce((acc, z) => acc + z.acceptedItemIds.length, 0);
  const perItem = totalPoints / Math.max(1, totalItems);
  const zones: DragDropZone[] = cfg.zones.map((z) => ({
    ...z,
    pointsPerItem: perItem,
  }));
  return {
    id,
    subjectId: 'tieng_viet',
    topicId: TV_TNTV_XA_TOPIC_ID,
    lessonId,
    examIds: [examId],
    type: 'drag_drop',
    difficulty: cfg.difficulty ?? 'van_dung',
    prompt: cfg.prompt,
    instruction:
      cfg.instruction ?? 'Kéo thả hoặc chạm vào từng thẻ từ ngữ để xếp vào đúng nhóm thích hợp.',
    items: cfg.items,
    zones,
    points: totalPoints,
    hints: {
      step1: cfg.hint1 ?? 'Xác định rõ tiêu chí của từng nhóm trước khi kéo thả.',
      step2: cfg.hint2 ?? 'Kiểm tra lại từng thẻ sau khi xếp để tránh nhầm từ loại hoặc nghĩa gần/trái ngược.',
      step3: `${cfg.explanation} ${sourceTag}`,
    },
    rubricGuide: `Phân loại đúng tất cả các thẻ đạt ${totalPoints} điểm. ${sourceTag}`,
  };
}
