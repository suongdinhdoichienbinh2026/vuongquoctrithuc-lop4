import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

export type ExtractedQuestionType =
  | 'multiple_choice'
  | 'multi_part_choice'
  | 'convenient_calc'
  | 'matching_pairs'
  | 'sentence_order'
  | 'essay';

export interface CurriculumCatalogLesson {
  id: string;
  title: string;
}

export interface CurriculumCatalogTopic {
  id: string;
  title: string;
  lessons: CurriculumCatalogLesson[];
}

export interface CurriculumCatalogSubject {
  id: string;
  name: string;
  topics: CurriculumCatalogTopic[];
}

export interface ExtractedImageBox {
  imageIndex: number;
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
}

export interface ExtractedQuestionDraft {
  type: ExtractedQuestionType;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  points: number;
  prompt: string;
  contextPassage?: string;
  detectedSubjectId?: string;
  detectedTopicId?: string;
  detectedLessonId?: string;
  imageBox?: ExtractedImageBox;
  imageCaption?: string;
  imageRefId?: string;
  options?: Array<{
    id: string;
    text: string;
    imageBox?: ExtractedImageBox;
    imageRefId?: string;
  }>;
  correctOptionId?: string;
  explanation?: string;
  statements?: Array<{
    label: string;
    text: string;
    isTrue: boolean;
    explanation: string;
  }>;
  expression?: string;
  acceptedAnswers?: string[];
  displayAnswer?: string;
  pairs?: Array<{ leftText: string; rightText: string }>;
  words?: string[];
  correctSentence?: string;
  translationHint?: string;
  modelAnswer?: string;
  keywords?: string[];
  hintStep1: string;
  hintStep2: string;
  hintStep3: string;
}

export interface ExtractedQuestionsBatchResult {
  detectedSubjectId?: string;
  detectedExamTitle?: string;
  detectedTopicTitle?: string;
  detectedLessonTitle?: string;
  questions: ExtractedQuestionDraft[];
  warnings: string[];
}

const SUBJECT_NAMES: Record<string, string> = {
  toan: 'Toán học lớp 4',
  tieng_viet: 'Tiếng Việt lớp 4',
  tieng_anh: 'Tiếng Anh lớp 4',
  khoa_hoc: 'Khoa học lớp 4',
  lich_su_dia_li: 'Lịch sử và Địa lí lớp 4',
  cong_nghe: 'Công nghệ lớp 4',
  toan_violympic: 'Toán Violympic lớp 4',
};

const VALID_TYPES = new Set<ExtractedQuestionType>([
  'multiple_choice',
  'multi_part_choice',
  'convenient_calc',
  'matching_pairs',
  'sentence_order',
  'essay',
]);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isQuotaExceededError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /429|RESOURCE_EXHAUSTED|quota/i.test(msg);
}

function isRetryableGeminiError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /503|502|504|429|UNAVAILABLE|RESOURCE_EXHAUSTED|DEADLINE_EXCEEDED|overloaded|high demand|AI_CALL_TIMEOUT|fetch failed|ECONNRESET|ETIMEDOUT|socket hang up/i.test(
    msg,
  );
}

const modelCooldownUntil = new Map<string, number>();

const QUESTIONS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedSubjectId: {
      type: Type.STRING,
      description:
        'Mã môn học (subjectId) chính của tài liệu khớp với danh mục môn học (ví dụ: toan, tieng_viet, tieng_anh, khoa_hoc, lich_su_dia_li, cong_nghe, toan_violympic...).',
    },
    detectedExamTitle: {
      type: Type.STRING,
      description: 'Tên đề kiểm tra / phiếu bài tập nếu xuất hiện trong tiêu đề (để trống nếu không có).',
    },
    detectedTopicTitle: {
      type: Type.STRING,
      description: 'Tên chuyên đề / chương nếu thấy rõ (để trống nếu không có).',
    },
    detectedLessonTitle: {
      type: Type.STRING,
      description: 'Tên bài học nếu thấy rõ (để trống nếu không có).',
    },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description:
              'Loại câu hỏi: multiple_choice | multi_part_choice | convenient_calc | matching_pairs | sentence_order | essay',
          },
          difficulty: {
            type: Type.STRING,
            description: 'co_ban | van_dung | nang_cao',
          },
          points: {
            type: Type.NUMBER,
            description: 'Điểm số của câu hỏi (mặc định 1 hoặc 0.5 hoặc 2 theo đề).',
          },
          detectedSubjectId: {
            type: Type.STRING,
            description:
              'Mã môn học (subjectId) chính xác của riêng câu hỏi này từ danh mục môn học.',
          },
          detectedTopicId: {
            type: Type.STRING,
            description:
              'Mã chuyên đề (topicId) có sẵn trong danh mục nếu nội dung câu hỏi khớp rõ ràng; ĐỂ TRỐNG "" nếu không chắc chắn hoặc không có chuyên đề phù hợp.',
          },
          detectedLessonId: {
            type: Type.STRING,
            description:
              'Mã bài học (lessonId) có sẵn trong danh mục nếu nội dung câu hỏi khớp rõ ràng; ĐỂ TRỐNG "" nếu không chắc chắn hoặc không có bài học phù hợp.',
          },
          prompt: {
            type: Type.STRING,
            description: 'Nội dung câu hỏi rõ ràng, đầy đủ (không cần giữ số thứ tự "Câu 1:" nếu đã tách sạch).',
          },
          contextPassage: {
            type: Type.STRING,
            description: 'Đoạn văn đọc hiểu hoặc ngữ cảnh đi kèm (nếu câu hỏi dựa trên đoạn văn).',
          },
          imageBox: {
            type: Type.OBJECT,
            description:
              'CHỈ điền khi câu hỏi có hình ảnh/hình vẽ/biểu đồ/sơ đồ/bản đồ/hình minh họa kèm theo. Tọa độ khung hình chuẩn hóa 0..1000 bao trọn hình minh họa (không cắt lan sang văn bản câu hỏi khác).',
            properties: {
              imageIndex: {
                type: Type.INTEGER,
                description: 'Chỉ số ảnh nguồn (0 là ảnh đầu tiên, 1 là ảnh thứ hai nếu có 2 ảnh).',
              },
              ymin: { type: Type.INTEGER, description: 'Mép trên (0..1000)' },
              xmin: { type: Type.INTEGER, description: 'Mép trái (0..1000)' },
              ymax: { type: Type.INTEGER, description: 'Mép dưới (0..1000)' },
              xmax: { type: Type.INTEGER, description: 'Mép phải (0..1000)' },
            },
            required: ['ymin', 'xmin', 'ymax', 'xmax'],
          },
          imageCaption: {
            type: Type.STRING,
            description: 'Mô tả ngắn gọn cho hình ảnh minh họa của câu hỏi (nếu có hình).',
          },
          imageRefId: {
            type: Type.STRING,
            description:
              'Chỉ dùng cho file Word: mã thẻ hình ảnh (ví dụ "DOCX_IMG_1") nếu câu hỏi đi kèm thẻ [HÌNH_ẢNH: DOCX_IMG_1].',
          },
          options: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: 'A, B, C, hoặc D' },
                text: { type: Type.STRING },
                imageBox: {
                  type: Type.OBJECT,
                  description:
                    'Chỉ điền khi riêng phương án A/B/C/D này là một hình vẽ/ảnh minh họa riêng biệt (tọa độ 0..1000).',
                  properties: {
                    imageIndex: { type: Type.INTEGER },
                    ymin: { type: Type.INTEGER },
                    xmin: { type: Type.INTEGER },
                    ymax: { type: Type.INTEGER },
                    xmax: { type: Type.INTEGER },
                  },
                  required: ['ymin', 'xmin', 'ymax', 'xmax'],
                },
                imageRefId: {
                  type: Type.STRING,
                  description: 'Chỉ dùng cho Word khi đáp án có thẻ [HÌNH_ẢNH: DOCX_IMG_k].',
                },
              },
              required: ['id', 'text'],
            },
          },
          correctOptionId: {
            type: Type.STRING,
            description: 'Chỉ dùng cho multiple_choice: A, B, C, hoặc D.',
          },
          explanation: {
            type: Type.STRING,
            description: 'Giải thích ngắn gọn vì sao đáp án đó đúng.',
          },
          statements: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                text: { type: Type.STRING },
                isTrue: { type: Type.BOOLEAN },
                explanation: { type: Type.STRING },
              },
              required: ['label', 'text', 'isTrue'],
            },
          },
          expression: {
            type: Type.STRING,
            description: 'Chỉ dùng cho convenient_calc: phép tính hoặc câu có chỗ trống cần điền.',
          },
          displayAnswer: {
            type: Type.STRING,
            description: 'Chỉ dùng cho convenient_calc: đáp án ngắn gọn chính xác.',
          },
          acceptedAnswers: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Chỉ dùng cho convenient_calc: các cách viết đáp án được chấp nhận.',
          },
          pairs: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                leftText: { type: Type.STRING },
                rightText: { type: Type.STRING },
              },
              required: ['leftText', 'rightText'],
            },
          },
          words: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Chỉ dùng cho sentence_order: các từ/cụm từ bị xáo trộn.',
          },
          correctSentence: {
            type: Type.STRING,
            description: 'Chỉ dùng cho sentence_order: câu hoàn chỉnh đúng thứ tự.',
          },
          translationHint: {
            type: Type.STRING,
            description: 'Nghĩa tiếng Việt (nếu là câu Tiếng Anh).',
          },
          modelAnswer: {
            type: Type.STRING,
            description: 'Chỉ dùng cho essay: lời giải / đáp án mẫu đầy đủ.',
          },
          keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Chỉ dùng cho essay: 3–5 từ khóa trọng tâm để chấm tự động gợi ý.',
          },
          hintStep1: {
            type: Type.STRING,
            description: 'Gợi ý bước 1 (Đọc hiểu & nhận diện dữ kiện).',
          },
          hintStep2: {
            type: Type.STRING,
            description: 'Gợi ý bước 2 (Phương pháp / công thức giải).',
          },
          hintStep3: {
            type: Type.STRING,
            description: 'Gợi ý bước 3 (Lời giải chi tiết & kết quả).',
          },
        },
        required: ['type', 'prompt', 'hintStep1', 'hintStep2', 'hintStep3'],
      },
    },
    warnings: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Cảnh báo ngắn nếu ảnh bị mờ, cắt chữ hoặc thiếu dữ kiện.',
    },
  },
  required: ['questions', 'warnings'],
};

async function callGenerateContentWithTimeout(
  ai: GoogleGenAI,
  params: {
    model: string;
    thinkingLevel: ThinkingLevel;
    contents: unknown;
    timeoutMs: number;
  },
): Promise<string> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  try {
    const response = await Promise.race([
      ai.models.generateContent({
        model: params.model,
        contents: params.contents as never,
        config: {
          thinkingConfig: {
            thinkingLevel: params.thinkingLevel,
          },
          responseMimeType: 'application/json',
          responseSchema: QUESTIONS_RESPONSE_SCHEMA as never,
        },
      }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error('AI_CALL_TIMEOUT'));
        }, params.timeoutMs);
      }),
    ]);
    return (response.text ?? '').trim();
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function generateQuestionsJsonWithRetry(
  ai: GoogleGenAI,
  contents: unknown,
): Promise<string> {
  const SERVER_BUDGET_MS = 75_000;
  const startedAt = Date.now();
  const now = Date.now();

  const primaryModels: Array<{
    model: string;
    thinkingLevel: ThinkingLevel;
    maxTimeoutMs: number;
  }> = [
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, maxTimeoutMs: 48_000 },
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, maxTimeoutMs: 26_000 },
  ];

  const readyModels = primaryModels.filter((m) => (modelCooldownUntil.get(m.model) ?? 0) <= now);
  const orderedCandidates =
    readyModels.length > 0
      ? readyModels
      : primaryModels
          .slice()
          .sort((a, b) => (modelCooldownUntil.get(a.model) ?? 0) - (modelCooldownUntil.get(b.model) ?? 0));

  let lastError: unknown = null;
  for (let i = 0; i < orderedCandidates.length; i += 1) {
    const candidate = orderedCandidates[i];
    const remaining = SERVER_BUDGET_MS - (Date.now() - startedAt);
    if (i > 0 && remaining < 8_000) break;

    try {
      const text = await callGenerateContentWithTimeout(ai, {
        model: candidate.model,
        thinkingLevel: candidate.thinkingLevel,
        contents,
        timeoutMs: Math.max(8_000, Math.min(candidate.maxTimeoutMs, remaining)),
      });
      modelCooldownUntil.delete(candidate.model);
      return text;
    } catch (err) {
      lastError = err;
      if (isQuotaExceededError(err)) {
        modelCooldownUntil.set(candidate.model, Date.now() + 10 * 60_000);
        continue;
      }
      if (isRetryableGeminiError(err)) {
        modelCooldownUntil.set(candidate.model, Date.now() + 30_000);
        continue;
      }
      throw err;
    }
  }

  throw lastError ?? new Error('Máy chủ AI tạm thời quá tải. Vui lòng thử lại sau vài giây.');
}

function buildCatalogSection(params: {
  subjectId?: string;
  catalog?: CurriculumCatalogSubject[];
  autoClassifyStructure?: boolean;
}): string {
  const subjectsList =
    params.catalog && params.catalog.length > 0
      ? params.catalog
      : Object.entries(SUBJECT_NAMES).map(([id, name]) => ({ id, name, topics: [] }));

  const targetSubjects = params.subjectId
    ? subjectsList.filter((s) => s.id === params.subjectId)
    : subjectsList;
  const effectiveSubjects = targetSubjects.length > 0 ? targetSubjects : subjectsList;

  const lines: string[] = [];
  if (!params.subjectId) {
    lines.push('DANH MỤC TẤT CẢ CÁC MÔN HỌC (BẮT BUỘC CHỌN ĐÚNG MÃ subjectId CHO TÀI LIỆU & TỪNG CÂU HỎI):');
  } else {
    lines.push('THÔNG TIN MÔN HỌC ĐÃ CHỌN & DANH MỤC CHUYÊN ĐỀ / BÀI HỌC:');
  }

  for (const subj of effectiveSubjects) {
    lines.push(`- Môn [${subj.id}]: ${subj.name}`);
    if (params.autoClassifyStructure !== false && subj.topics.length > 0) {
      const maxTopics = params.subjectId ? 20 : 10;
      const maxLessons = params.subjectId ? 10 : 5;
      for (const topic of subj.topics.slice(0, maxTopics)) {
        const lessonSummary = topic.lessons
          .slice(0, maxLessons)
          .map((l) => `${l.id}:${l.title}`)
          .join('; ');
        lines.push(
          `  * ${topic.id} (${topic.title})${lessonSummary ? ` -> ${lessonSummary}` : ''}`,
        );
      }
    }
  }

  return lines.join('\n');
}

function buildInstructionPrompt(params: {
  subjectId?: string;
  catalog?: CurriculumCatalogSubject[];
  autoClassifyStructure?: boolean;
  fileName: string;
  sourceLabel?: string;
  sourceMode: 'images' | 'text';
}): string {
  const isAutoSubject = !params.subjectId;
  const subjectLabel =
    (params.subjectId &&
      (params.catalog?.find((s) => s.id === params.subjectId)?.name ||
        SUBJECT_NAMES[params.subjectId])) ||
    'Tất cả các môn học lớp 4 (Tự động nhận diện)';

  const catalogBlock = buildCatalogSection({
    subjectId: params.subjectId,
    catalog: params.catalog,
    autoClassifyStructure: params.autoClassifyStructure,
  });

  const subjectGuidance = isAutoSubject
    ? `QUY TẮC TỰ ĐỘNG NHẬN DIỆN MÔN HỌC (TẤT CẢ CÁC MÔN):
- Tự động đọc nội dung câu hỏi, từ khóa, ngôn ngữ và tiêu đề để xác định CHÍNH XÁC mã môn học "detectedSubjectId" cho cả tài liệu và cho TỪNG câu hỏi riêng lẻ (kể cả khi ảnh/tệp chứa nhiều môn khác nhau).
- Phân biệt rõ:
  * "toan": Toán học phổ thông (phép tính, phân số, đổi đơn vị, hình học, giải toán lời văn).
  * "toan_violympic": Toán Violympic / Toán nâng cao thi đấu trường / bài toán quy luật, mẹo tư duy nâng cao (nếu đề ghi rõ Violympic hoặc dạng đấu trường toán).
  * "tieng_viet": Đọc hiểu văn bản tiếng Việt, luyện từ và câu, chính tả, tập làm văn.
  * "tieng_anh": Từ vựng, ngữ pháp, sắp xếp câu, đọc hiểu bằng tiếng Anh (English).
  * "khoa_hoc": Tự nhiên, nước, không khí, ánh sáng, âm thanh, nhiệt độ, thực vật, động vật, dinh dưỡng, sức khỏe.
  * "lich_su_dia_li": Bản đồ, vùng miền Việt Nam, địa lí, nhân vật/sự kiện/di tích lịch sử, văn hóa.
  * "cong_nghe": Trồng/chăm sóc hoa cây cảnh, vật liệu dụng cụ, lắp ghép mô hình kỹ thuật, thủ công.
  * Hoặc mã môn học tùy chỉnh khác có trong danh mục bên dưới nếu nội dung thuộc môn đó.`
    : `MÔN HỌC ĐÍCH: ${subjectLabel} (mã: "${params.subjectId}"). Điền "${params.subjectId}" vào detectedSubjectId.`;

  const structureGuidance =
    params.autoClassifyStructure === false
      ? `QUY TẮC CHUYÊN ĐỀ & BÀI HỌC:
- Admin chọn tự phân loại sau, vì vậy HÃY ĐỂ TRỐNG "" cho "detectedTopicId" và "detectedLessonId".`
      : `QUY TẮC TỰ ĐỘNG GẮN CHUYÊN ĐỀ & BÀI HỌC (KHÔNG BẮT BUỘC):
- Nếu câu hỏi khớp RÕ RÀNG với một chuyên đề ("detectedTopicId") và/hoặc bài học ("detectedLessonId") có sẵn trong danh mục của môn đó, hãy điền ĐÚNG mã ID có trong danh mục.
- KHÔNG ĐƯỢC tự bịa mã ID ngoài danh mục. Nếu nội dung là đề tổng hợp hoặc không chắc chắn khớp bài nào, HÃY ĐỂ TRỐNG "" (Admin có thể cập nhật sau).`;

  const imageGuidance =
    params.sourceMode === 'images'
      ? `QUY TẮC BẮT BUỘC TRÍCH XUẤT HÌNH ẢNH ĐI KÈM CÂU HỎI:
- Bất cứ câu hỏi nào có đi kèm HÌNH ẢNH / HÌNH VẼ / HÌNH HỌC / ĐỒNG HỒ / BIỂU ĐỒ / SƠ ĐỒ / BẢN ĐỒ / TRANH MINH HỌA (ví dụ: "Look at the picture", "Quan sát hình bên", hình tam giác/hình chữ nhật/hình vuông, tranh vật dụng, con vật, cây cối...): BẮT BUỘC điền tọa độ khung hình "imageBox": { "imageIndex": 0, "ymin": ..., "xmin": ..., "ymax": ..., "xmax": ... } trên thang tọa độ chuẩn hóa 0..1000 bao trọn toàn bộ hình minh họa (và nhãn đỉnh/số đo trên hình), KHÔNG cắt lan sang chữ của câu hỏi khác. Đồng thời điền "imageCaption" mô tả ngắn hình ảnh đó.
- Nếu câu trắc nghiệm có hình ảnh riêng cho từng đáp án A, B, C, D: điền "imageBox" vào từng phần tử tương ứng trong mảng "options".
- Nếu câu hỏi thuần chữ không có hình ảnh minh họa, KHÔNG điền "imageBox".`
      : `QUY TẮC TRÍCH XUẤT HÌNH ẢNH TRONG FILE WORD:
- Nếu trong văn bản có thẻ [HÌNH_ẢNH: DOCX_IMG_k] gắn với câu hỏi (hoặc đáp án A/B/C/D), hãy điền đúng mã "DOCX_IMG_k" vào trường "imageRefId" tương ứng và bỏ thẻ [HÌNH_ẢNH: ...] khỏi nội dung câu hỏi.`;

  return `Bạn là chuyên gia số hóa đề thi và phiếu bài tập tiểu học (${subjectLabel}).
Nguồn tài liệu: "${params.fileName}"${params.sourceLabel ? ` (${params.sourceLabel})` : ''}.

${catalogBlock}

NHIỆM VỤ:
Trích xuất TOÀN BỘ các câu hỏi bài tập / kiểm tra có trong tài liệu theo đúng thứ tự xuất hiện thành danh sách câu hỏi chuẩn JSON.

${subjectGuidance}

${structureGuidance}

${imageGuidance}

QUY TẮC PHÂN LOẠI DẠNG CÂU HỎI:
1. "multiple_choice": Câu hỏi trắc nghiệm chọn 1 đáp án đúng (A, B, C, D). Bắt buộc giải đúng để điền "correctOptionId" (A/B/C/D) và "explanation" ngắn gọn (1 câu), kể cả khi phiếu gốc chưa khoanh đáp án.
2. "multi_part_choice": Câu hỏi Đúng / Sai (Đ/S, True/False) gồm nhiều ý nhỏ (a, b, c, d...).
3. "convenient_calc": Câu hỏi điền kết quả ngắn / tính giá trị biểu thức / tìm x / đổi đơn vị / điền từ còn thiếu có đáp án ngắn gọn cụ thể (điền "expression", "displayAnswer", "acceptedAnswers").
4. "matching_pairs": Câu hỏi nối cột A với cột B (điền mảng "pairs" gồm leftText và rightText đã ghép đúng).
5. "sentence_order": Câu hỏi sắp xếp từ/cụm từ bị xáo trộn thành câu đúng (điền "words" và "correctSentence").
6. "essay": Câu hỏi tự luận, trả lời câu hỏi đọc hiểu mở, viết đoạn văn, hoặc bài toán có lời văn nhiều bước (điền "modelAnswer" ngắn gọn đầy đủ và 3-5 "keywords").

QUY TẮC CHẤT LƯỢNG & TỐC ĐỘ:
- Giữ nguyên chính xác dấu tiếng Việt, chính tả tiếng Anh, phép toán (×, :, =, phân số như 3/4, đơn vị cm², kg...).
- Nếu có đoạn văn đọc hiểu dùng chung cho nhiều câu, gắn đoạn văn đó vào trường "contextPassage" của các câu hỏi liên quan.
- Tạo đủ 3 gợi ý ngắn gọn súc tích (mỗi gợi ý 1 câu ngắn rõ ý): "hintStep1" (dữ kiện), "hintStep2" (cách làm), "hintStep3" (đáp án).
- Nếu trang chỉ là trang bìa, mục lục, hoặc không chứa câu hỏi nào thì trả về "questions": [] (tuyệt đối không tự bịa câu hỏi).
- Nếu tiêu đề đề thi / bài học / chuyên đề hiện rõ, điền vào detectedExamTitle / detectedTopicTitle / detectedLessonTitle.`;
}

interface CatalogLookup {
  validSubjectIds: Set<string>;
  topicsBySubject: Map<string, Set<string>>;
  lessonsBySubject: Map<string, Map<string, string>>; // subjectId -> Map<lessonId, parentTopicId>
  hintSubjectId?: string;
  autoClassifyStructure: boolean;
}

function buildCatalogLookup(params: {
  catalog?: CurriculumCatalogSubject[];
  hintSubjectId?: string;
  autoClassifyStructure?: boolean;
}): CatalogLookup {
  const validSubjectIds = new Set<string>(Object.keys(SUBJECT_NAMES));
  const topicsBySubject = new Map<string, Set<string>>();
  const lessonsBySubject = new Map<string, Map<string, string>>();

  for (const subj of params.catalog ?? []) {
    validSubjectIds.add(subj.id);
    const tSet = topicsBySubject.get(subj.id) ?? new Set<string>();
    const lMap = lessonsBySubject.get(subj.id) ?? new Map<string, string>();
    for (const topic of subj.topics) {
      tSet.add(topic.id);
      for (const lesson of topic.lessons) {
        lMap.set(lesson.id, topic.id);
      }
    }
    topicsBySubject.set(subj.id, tSet);
    lessonsBySubject.set(subj.id, lMap);
  }

  return {
    validSubjectIds,
    topicsBySubject,
    lessonsBySubject,
    hintSubjectId: params.hintSubjectId,
    autoClassifyStructure: params.autoClassifyStructure !== false,
  };
}

function sanitizeDetectedClassification(
  rawSubject: unknown,
  rawTopic: unknown,
  rawLesson: unknown,
  batchFallbackSubjectId: string | undefined,
  lookup: CatalogLookup,
): {
  detectedSubjectId?: string;
  detectedTopicId?: string;
  detectedLessonId?: string;
} {
  const rawSubjStr = typeof rawSubject === 'string' ? rawSubject.trim() : '';
  const resolvedSubj =
    lookup.hintSubjectId ||
    (rawSubjStr && lookup.validSubjectIds.has(rawSubjStr) ? rawSubjStr : undefined) ||
    batchFallbackSubjectId;

  if (!lookup.autoClassifyStructure || !resolvedSubj) {
    return { detectedSubjectId: resolvedSubj };
  }

  const rawTopicStr = typeof rawTopic === 'string' ? rawTopic.trim() : '';
  const rawLessonStr = typeof rawLesson === 'string' ? rawLesson.trim() : '';

  const validTopics = lookup.topicsBySubject.get(resolvedSubj);
  const validLessons = lookup.lessonsBySubject.get(resolvedSubj);

  let detectedTopicId =
    rawTopicStr && validTopics?.has(rawTopicStr) ? rawTopicStr : undefined;
  let detectedLessonId: string | undefined;

  if (rawLessonStr && validLessons?.has(rawLessonStr)) {
    const parentTopicId = validLessons.get(rawLessonStr);
    if (!detectedTopicId && parentTopicId) {
      detectedTopicId = parentTopicId;
      detectedLessonId = rawLessonStr;
    } else if (!parentTopicId || parentTopicId === detectedTopicId) {
      detectedLessonId = rawLessonStr;
    }
  }

  return {
    detectedSubjectId: resolvedSubj,
    detectedTopicId,
    detectedLessonId,
  };
}

function sanitizeImageBox(
  raw: unknown,
  maxImageIndex: number,
): ExtractedImageBox | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const b = raw as Record<string, unknown>;
  const rawYmin = Number(b.ymin);
  const rawXmin = Number(b.xmin);
  const rawYmax = Number(b.ymax);
  const rawXmax = Number(b.xmax);
  if (
    !Number.isFinite(rawYmin) ||
    !Number.isFinite(rawXmin) ||
    !Number.isFinite(rawYmax) ||
    !Number.isFinite(rawXmax)
  ) {
    return undefined;
  }
  const ymin = Math.max(0, Math.min(1000, Math.round(rawYmin)));
  const xmin = Math.max(0, Math.min(1000, Math.round(rawXmin)));
  const ymax = Math.max(0, Math.min(1000, Math.round(rawYmax)));
  const xmax = Math.max(0, Math.min(1000, Math.round(rawXmax)));
  const w = xmax - xmin;
  const h = ymax - ymin;
  // Reject degenerate/microscopic boxes or full-page accidental boxes
  if (w < 25 || h < 25) return undefined;
  if (w >= 980 && h >= 950) return undefined;

  const rawIdx = Number(b.imageIndex);
  const imageIndex =
    Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx <= maxImageIndex ? rawIdx : 0;

  return { imageIndex, ymin, xmin, ymax, xmax };
}

function sanitizeImageRefId(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  return /^DOCX_IMG_\d+$/i.test(trimmed) ? trimmed.toUpperCase() : undefined;
}

function normalizeQuestionDraft(
  raw: unknown,
  batchFallbackSubjectId: string | undefined,
  lookup: CatalogLookup,
  maxImageIndex: number,
): ExtractedQuestionDraft | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const prompt =
    typeof r.prompt === 'string'
      ? r.prompt.replace(/\[HÌNH_ẢNH:\s*DOCX_IMG_\d+\]/gi, '').trim()
      : '';
  if (prompt.length < 3) return null;

  let type: ExtractedQuestionType = VALID_TYPES.has(r.type as ExtractedQuestionType)
    ? (r.type as ExtractedQuestionType)
    : 'essay';

  const difficulty: 'co_ban' | 'van_dung' | 'nang_cao' =
    r.difficulty === 'van_dung' || r.difficulty === 'nang_cao' ? r.difficulty : 'co_ban';
  const rawPts = Number(r.points);
  const points =
    Number.isFinite(rawPts) && rawPts >= 0.25 && rawPts <= 20
      ? Math.round(rawPts * 4) / 4
      : 1;

  const contextPassage =
    typeof r.contextPassage === 'string' && r.contextPassage.trim().length > 0
      ? r.contextPassage.trim().slice(0, 3000)
      : undefined;

  const imageBox = maxImageIndex >= 0 ? sanitizeImageBox(r.imageBox, maxImageIndex) : undefined;
  const imageRefId = sanitizeImageRefId(r.imageRefId);
  const imageCaption =
    typeof r.imageCaption === 'string' && r.imageCaption.trim().length > 0
      ? r.imageCaption.trim().slice(0, 240)
      : undefined;

  const classification = sanitizeDetectedClassification(
    r.detectedSubjectId,
    r.detectedTopicId,
    r.detectedLessonId,
    batchFallbackSubjectId,
    lookup,
  );

  const hintStep1 =
    typeof r.hintStep1 === 'string' && r.hintStep1.trim()
      ? r.hintStep1.trim().slice(0, 500)
      : 'Đọc kỹ yêu cầu câu hỏi và xác định các dữ kiện quan trọng.';
  const hintStep2 =
    typeof r.hintStep2 === 'string' && r.hintStep2.trim()
      ? r.hintStep2.trim().slice(0, 500)
      : 'Áp dụng kiến thức đã học để tìm ra đáp án phù hợp.';
  const hintStep3 =
    typeof r.hintStep3 === 'string' && r.hintStep3.trim()
      ? r.hintStep3.trim().slice(0, 800)
      : 'Đối chiếu lại kết quả với yêu cầu của đề bài.';

  const base: ExtractedQuestionDraft = {
    type,
    difficulty,
    points,
    prompt: prompt.slice(0, 2000),
    contextPassage,
    ...(imageBox ? { imageBox } : {}),
    ...(imageRefId ? { imageRefId } : {}),
    ...(imageCaption && (imageBox || imageRefId) ? { imageCaption } : {}),
    ...classification,
    hintStep1,
    hintStep2,
    hintStep3,
  };

  if (type === 'multiple_choice') {
    const rawOpts = Array.isArray(r.options) ? r.options : [];
    const options = rawOpts
      .map((item, idx) => {
        if (!item || typeof item !== 'object') return null;
        const o = item as Record<string, unknown>;
        const text =
          typeof o.text === 'string'
            ? o.text.replace(/\[HÌNH_ẢNH:\s*DOCX_IMG_\d+\]/gi, '').trim()
            : '';
        const optImageBox =
          maxImageIndex >= 0 ? sanitizeImageBox(o.imageBox, maxImageIndex) : undefined;
        const optImageRefId = sanitizeImageRefId(o.imageRefId);
        if (!text && !optImageBox && !optImageRefId) return null;
        const fallbackId = String.fromCharCode(65 + idx);
        const rawId = typeof o.id === 'string' ? o.id.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
        return {
          id: rawId.slice(0, 4) || fallbackId,
          text: (text || `Hình ${rawId.slice(0, 4) || fallbackId}`).slice(0, 500),
          ...(optImageBox ? { imageBox: optImageBox } : {}),
          ...(optImageRefId ? { imageRefId: optImageRefId } : {}),
        };
      })
      .filter(
        (
          o,
        ): o is {
          id: string;
          text: string;
          imageBox?: ExtractedImageBox;
          imageRefId?: string;
        } => o !== null,
      )
      .slice(0, 6);

    if (options.length >= 2) {
      const rawCorrect =
        typeof r.correctOptionId === 'string'
          ? r.correctOptionId.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
          : '';
      const matched = options.find((o) => o.id === rawCorrect) ?? options[0];
      return {
        ...base,
        type: 'multiple_choice',
        options,
        correctOptionId: matched.id,
        explanation:
          typeof r.explanation === 'string' && r.explanation.trim()
            ? r.explanation.trim().slice(0, 800)
            : hintStep3,
      };
    }
    type = 'essay';
  }

  if (type === 'multi_part_choice') {
    const rawStmts = Array.isArray(r.statements) ? r.statements : [];
    const statements = rawStmts
      .map((item, idx) => {
        if (!item || typeof item !== 'object') return null;
        const s = item as Record<string, unknown>;
        const text = typeof s.text === 'string' ? s.text.trim() : '';
        if (!text) return null;
        return {
          label:
            typeof s.label === 'string' && s.label.trim()
              ? s.label.trim().slice(0, 12)
              : `${String.fromCharCode(97 + idx)})`,
          text: text.slice(0, 500),
          isTrue: Boolean(s.isTrue),
          explanation:
            typeof s.explanation === 'string' && s.explanation.trim()
              ? s.explanation.trim().slice(0, 400)
              : '',
        };
      })
      .filter(
        (s): s is { label: string; text: string; isTrue: boolean; explanation: string } =>
          s !== null,
      )
      .slice(0, 8);

    if (statements.length >= 1) {
      return {
        ...base,
        type: 'multi_part_choice',
        statements,
      };
    }
    type = 'essay';
  }

  if (type === 'convenient_calc') {
    const displayAnswer =
      typeof r.displayAnswer === 'string' ? r.displayAnswer.trim().slice(0, 200) : '';
    const acceptedRaw = Array.isArray(r.acceptedAnswers)
      ? r.acceptedAnswers
          .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
          .map((x) => x.trim().slice(0, 200))
      : [];
    const acceptedAnswers = Array.from(
      new Set([displayAnswer, ...acceptedRaw].filter((x) => x.length > 0)),
    ).slice(0, 8);

    if (acceptedAnswers.length > 0) {
      return {
        ...base,
        type: 'convenient_calc',
        expression:
          typeof r.expression === 'string' && r.expression.trim()
            ? r.expression.trim().slice(0, 400)
            : prompt.slice(0, 200),
        displayAnswer: displayAnswer || acceptedAnswers[0],
        acceptedAnswers,
      };
    }
    type = 'essay';
  }

  if (type === 'matching_pairs') {
    const rawPairs = Array.isArray(r.pairs) ? r.pairs : [];
    const pairs = rawPairs
      .map((item) => {
        if (!item || typeof item !== 'object') return null;
        const p = item as Record<string, unknown>;
        const leftText = typeof p.leftText === 'string' ? p.leftText.trim() : '';
        const rightText = typeof p.rightText === 'string' ? p.rightText.trim() : '';
        if (!leftText || !rightText) return null;
        return {
          leftText: leftText.slice(0, 300),
          rightText: rightText.slice(0, 300),
        };
      })
      .filter((p): p is { leftText: string; rightText: string } => p !== null)
      .slice(0, 8);

    if (pairs.length >= 2) {
      return {
        ...base,
        type: 'matching_pairs',
        pairs,
      };
    }
    type = 'essay';
  }

  if (type === 'sentence_order') {
    const correctSentence =
      typeof r.correctSentence === 'string' ? r.correctSentence.trim().slice(0, 400) : '';
    const words = Array.isArray(r.words)
      ? r.words
          .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
          .map((w) => w.trim().slice(0, 80))
          .slice(0, 24)
      : [];

    if (correctSentence && words.length >= 2) {
      return {
        ...base,
        type: 'sentence_order',
        words,
        correctSentence,
        translationHint:
          typeof r.translationHint === 'string' && r.translationHint.trim()
            ? r.translationHint.trim().slice(0, 300)
            : undefined,
      };
    }
    type = 'essay';
  }

  // Default / fallback: essay
  const modelAnswer =
    typeof r.modelAnswer === 'string' && r.modelAnswer.trim()
      ? r.modelAnswer.trim().slice(0, 2000)
      : hintStep3;
  const keywords = Array.isArray(r.keywords)
    ? r.keywords
        .filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
        .map((k) => k.trim().slice(0, 80))
        .slice(0, 8)
    : [];

  return {
    ...base,
    type: 'essay',
    modelAnswer,
    keywords,
  };
}

function parseModelResponse(
  rawText: string,
  lookup: CatalogLookup,
  maxImageIndex: number,
): ExtractedQuestionsBatchResult {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    throw new Error('AI trả về định dạng JSON chưa hợp lệ. Vui lòng thử lại.');
  }

  const rawBatchSubject =
    typeof parsed.detectedSubjectId === 'string' ? parsed.detectedSubjectId.trim() : '';
  const detectedSubjectId =
    lookup.hintSubjectId ||
    (rawBatchSubject && lookup.validSubjectIds.has(rawBatchSubject)
      ? rawBatchSubject
      : undefined);

  const rawQuestions = Array.isArray(parsed.questions) ? parsed.questions : [];
  const questions = rawQuestions
    .map((q) => normalizeQuestionDraft(q, detectedSubjectId, lookup, maxImageIndex))
    .filter((q): q is ExtractedQuestionDraft => q !== null);

  const warnings = Array.isArray(parsed.warnings)
    ? parsed.warnings
        .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
        .map((w) => w.trim().slice(0, 240))
        .slice(0, 6)
    : [];

  return {
    detectedSubjectId: detectedSubjectId ?? questions[0]?.detectedSubjectId,
    detectedExamTitle:
      typeof parsed.detectedExamTitle === 'string' && parsed.detectedExamTitle.trim()
        ? parsed.detectedExamTitle.trim().slice(0, 140)
        : undefined,
    detectedTopicTitle:
      typeof parsed.detectedTopicTitle === 'string' && parsed.detectedTopicTitle.trim()
        ? parsed.detectedTopicTitle.trim().slice(0, 140)
        : undefined,
    detectedLessonTitle:
      typeof parsed.detectedLessonTitle === 'string' && parsed.detectedLessonTitle.trim()
        ? parsed.detectedLessonTitle.trim().slice(0, 140)
        : undefined,
    questions,
    warnings,
  };
}

export async function extractQuestionsFromPageImages(params: {
  images: Array<{ fileBase64: string; mimeType: string }>;
  fileName: string;
  hintSubjectId?: string;
  catalog?: CurriculumCatalogSubject[];
  autoClassifyStructure?: boolean;
  pageLabel?: string;
}): Promise<ExtractedQuestionsBatchResult> {
  const ai = getGeminiClient();
  const lookup = buildCatalogLookup({
    catalog: params.catalog,
    hintSubjectId: params.hintSubjectId,
    autoClassifyStructure: params.autoClassifyStructure,
  });
  const promptText = buildInstructionPrompt({
    subjectId: params.hintSubjectId,
    catalog: params.catalog,
    autoClassifyStructure: params.autoClassifyStructure,
    fileName: params.fileName,
    sourceLabel: params.pageLabel,
    sourceMode: 'images',
  });

  const parts = [
    ...params.images.map((img) => ({
      inlineData: {
        mimeType: img.mimeType,
        data: img.fileBase64,
      },
    })),
    { text: promptText },
  ];

  const text = await generateQuestionsJsonWithRetry(ai, { parts });
  return parseModelResponse(text, lookup, params.images.length - 1);
}

export async function extractQuestionsFromDocumentText(params: {
  documentText: string;
  fileName: string;
  hintSubjectId?: string;
  catalog?: CurriculumCatalogSubject[];
  autoClassifyStructure?: boolean;
  chunkLabel?: string;
}): Promise<ExtractedQuestionsBatchResult> {
  const ai = getGeminiClient();
  const lookup = buildCatalogLookup({
    catalog: params.catalog,
    hintSubjectId: params.hintSubjectId,
    autoClassifyStructure: params.autoClassifyStructure,
  });
  const promptText = `${buildInstructionPrompt({
    subjectId: params.hintSubjectId,
    catalog: params.catalog,
    autoClassifyStructure: params.autoClassifyStructure,
    fileName: params.fileName,
    sourceLabel: params.chunkLabel,
    sourceMode: 'text',
  })}

--- NỘI DUNG TÀI LIỆU ---
${params.documentText.slice(0, 18000)}
--- HẾT NỘI DUNG ---`;

  const text = await generateQuestionsJsonWithRetry(ai, promptText);
  return parseModelResponse(text, lookup, -1);
}
