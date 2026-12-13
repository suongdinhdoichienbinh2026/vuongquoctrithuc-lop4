import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

export type SupportedCrosswordSubjectId =
  | 'toan'
  | 'tieng_viet'
  | 'tieng_anh'
  | 'khoa_hoc'
  | 'lich_su_dia_li'
  | 'cong_nghe';

export interface ExtractedCrosswordRow {
  id: string;
  clue: string;
  answer: string;
  keywordIndex: number;
  expectedCellCount?: number;
}

export interface ExtractedCrosswordResult {
  title: string;
  subjectId: SupportedCrosswordSubjectId;
  lessonNumber: number;
  topicTitle: string;
  description: string;
  hasVerticalKeyword: boolean;
  verticalKeyword: string;
  keywordHint: string;
  strictAccents: boolean;
  rows: ExtractedCrosswordRow[];
  warnings: string[];
}

const VALID_SUBJECT_IDS = new Set<string>([
  'toan',
  'tieng_viet',
  'tieng_anh',
  'khoa_hoc',
  'lich_su_dia_li',
  'cong_nghe',
]);

const SUBJECT_NAMES: Record<SupportedCrosswordSubjectId, string> = {
  toan: 'Toán học lớp 4',
  tieng_viet: 'Tiếng Việt lớp 4',
  tieng_anh: 'Tiếng Anh lớp 4',
  khoa_hoc: 'Khoa học lớp 4',
  lich_su_dia_li: 'Lịch sử và Địa lí lớp 4',
  cong_nghe: 'Công nghệ lớp 4',
};

function extractLetters(text: string): string[] {
  return Array.from(text.normalize('NFC').toUpperCase()).filter((ch) =>
    /[\p{L}\p{N}]/u.test(ch),
  );
}

function stripDiacritics(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toUpperCase();
}

function cleanExtractedTitle(rawTitle: string): string {
  const trimmed = rawTitle.trim();
  if (!trimmed) return '';
  const cleaned = trimmed
    .replace(
      /^(?:(?:game|trò\s+chơi)\s+)?(?:ô\s*chữ|english\s+crossword|crossword)(?:\s+(?:môn\s+)?(?:công\s*nghệ|khoa\s*học|toán\s*học|toán|tiếng\s*việt|tiếng\s*anh|lịch\s*sử\s*(?:&|và)\s*địa\s*l[íý]|lịch\s*sử|địa\s*l[íý]|tự\s*nhiên))?(?:\s*(?:lớp\s*)?\d+)?\s*[:\-–—]\s*/iu,
      '',
    )
    .trim();
  return cleaned || trimmed;
}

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

function delayMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Per-model cooldown prevents repeatedly hitting a quota-exhausted (429) or overloaded (503) model
const modelCooldownUntil = new Map<string, number>();

async function callGenerateContentWithTimeout(
  ai: GoogleGenAI,
  params: {
    model: string;
    contents: unknown;
    responseSchema: unknown;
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
            thinkingLevel: ThinkingLevel.LOW,
          },
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema as never,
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

/**
 * Resilient Gemini call tailored for Netlify & Cloud Run timeouts:
 * - Automatically fails over between gemini-4-hydrogen and gemini-3.5-flash-lite without redundant retries on a 429 quota-exhausted model.
 * - Remembers quota cooldowns briefly in memory so batch uploads switch immediately to the healthy model pool.
 * - Caps overall server work under 22s so streaming endpoints always emit valid JSON cleanly.
 */
async function generateCrosswordJsonWithRetry(
  ai: GoogleGenAI,
  contents: unknown,
  responseSchema: unknown,
): Promise<string> {
  const SERVER_BUDGET_MS = 22_000;
  const startedAt = Date.now();
  const now = Date.now();

  const primaryModels: Array<{ model: string; maxTimeoutMs: number }> = [
    { model: 'gemini-4-hydrogen', maxTimeoutMs: 15_000 },
    { model: 'gemini-3.5-flash-lite', maxTimeoutMs: 14_000 },
  ];

  // Prioritize models that are not currently in cooldown; keep cooled-down models as last resort if all are cooled down
  const readyModels = primaryModels.filter((m) => (modelCooldownUntil.get(m.model) ?? 0) <= now);
  const orderedCandidates =
    readyModels.length > 0
      ? readyModels
      : primaryModels.slice().sort((a, b) => (modelCooldownUntil.get(a.model) ?? 0) - (modelCooldownUntil.get(b.model) ?? 0));

  let lastError: unknown = null;
  const nonQuotaTransientModels: string[] = [];

  for (let i = 0; i < orderedCandidates.length; i++) {
    const candidate = orderedCandidates[i];
    const remaining = SERVER_BUDGET_MS - (Date.now() - startedAt);
    if (i > 0 && remaining < 5_000) {
      break;
    }

    try {
      const text = await callGenerateContentWithTimeout(ai, {
        model: candidate.model,
        contents,
        responseSchema,
        timeoutMs: Math.max(5_000, Math.min(candidate.maxTimeoutMs, remaining)),
      });
      modelCooldownUntil.delete(candidate.model);
      return text;
    } catch (err) {
      lastError = err;
      if (isQuotaExceededError(err)) {
        // Cool down quota-exhausted model for 10 minutes and immediately fail over to the alternate model pool
        modelCooldownUntil.set(candidate.model, Date.now() + 10 * 60_000);
        continue;
      }
      if (isRetryableGeminiError(err)) {
        // Short 30s cooldown on temporary 503/high-demand spikes
        modelCooldownUntil.set(candidate.model, Date.now() + 30_000);
        nonQuotaTransientModels.push(candidate.model);
        continue;
      }
      throw err;
    }
  }

  // If a model failed with a transient 503/timeout (not 429 quota) and we still have time, do one brief retry
  if (nonQuotaTransientModels.length > 0) {
    const remainingBeforeRetry = SERVER_BUDGET_MS - (Date.now() - startedAt);
    if (remainingBeforeRetry >= 7_000) {
      await delayMs(900);
      const retryModel = nonQuotaTransientModels[nonQuotaTransientModels.length - 1];
      const remainingForRetry = SERVER_BUDGET_MS - (Date.now() - startedAt);
      try {
        const text = await callGenerateContentWithTimeout(ai, {
          model: retryModel,
          contents,
          responseSchema,
          timeoutMs: Math.max(5_000, Math.min(12_000, remainingForRetry)),
        });
        modelCooldownUntil.delete(retryModel);
        return text;
      } catch (err) {
        lastError = err;
      }
    }
  }

  throw lastError ?? new Error('AI_CALL_TIMEOUT');
}

function sanitizeSubjectId(
  raw: unknown,
  fallback: SupportedCrosswordSubjectId,
): SupportedCrosswordSubjectId {
  if (typeof raw === 'string' && VALID_SUBJECT_IDS.has(raw)) {
    return raw as SupportedCrosswordSubjectId;
  }
  return fallback;
}

function normalizeParsedCrossword(
  parsed: Record<string, unknown>,
  fallbackSubject: SupportedCrosswordSubjectId,
  fallbackTitle: string,
): ExtractedCrosswordResult | null {
  const rawRows = Array.isArray(parsed.rows) ? parsed.rows : [];
  if (rawRows.length < 2) {
    return null;
  }

  const warnings: string[] = [];
  const hasVerticalKeyword = Boolean(parsed.hasVerticalKeyword);
  const verticalKeyword =
    typeof parsed.verticalKeyword === 'string'
      ? stripDiacritics(parsed.verticalKeyword.trim()).slice(0, 40)
      : '';
  const kwLetters = extractLetters(verticalKeyword);

  const rows: ExtractedCrosswordRow[] = rawRows
    .slice(0, 15)
    .map((item, idx) => {
      const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const clue =
        typeof obj.clue === 'string' ? obj.clue.trim().slice(0, 260) : `Câu hỏi hàng ngang ${idx + 1}`;
      const answer =
        typeof obj.answer === 'string' ? stripDiacritics(obj.answer.trim()).slice(0, 40) : '';
      const expectedCellCount =
        typeof obj.cellCount === 'number' && Number.isFinite(obj.cellCount)
          ? Math.max(0, Math.round(obj.cellCount))
          : 0;
      const letters = extractLetters(answer);
      const rawKwIdx =
        typeof obj.keywordIndex === 'number' && Number.isFinite(obj.keywordIndex)
          ? Math.round(obj.keywordIndex)
          : 0;
      let keywordIndex =
        letters.length > 0 ? Math.max(0, Math.min(letters.length - 1, rawKwIdx)) : 0;

      if (expectedCellCount > 0 && letters.length > 0 && letters.length !== expectedCellCount) {
        warnings.push(
          `Hàng ${idx + 1}: phiếu có ${expectedCellCount} ô nhưng đáp án gợi ý "${answer}" có ${letters.length} chữ cái — bạn kiểm tra chỉnh lại nếu cần.`,
        );
      }

      if (hasVerticalKeyword && kwLetters.length === rawRows.slice(0, 15).length && letters.length > 0) {
        const expectedKwChar = stripDiacritics(kwLetters[idx] ?? '');
        const actualKwChar = stripDiacritics(letters[keywordIndex] ?? '');
        if (expectedKwChar && actualKwChar !== expectedKwChar) {
          const matchingIdx = letters.findIndex(
            (ch) => stripDiacritics(ch) === expectedKwChar,
          );
          if (matchingIdx >= 0 && expectedCellCount === letters.length) {
            keywordIndex = matchingIdx;
          } else {
            warnings.push(
              `Hàng ${idx + 1}: ô từ khóa đang là chữ "${letters[keywordIndex] ?? ''}" (khác chữ "${kwLetters[idx]}" của từ khóa "${verticalKeyword}") — bạn kiểm tra lại hàng này nhé.`,
            );
          }
        }
      }

      return {
        id: `row_${idx + 1}`,
        clue,
        answer,
        keywordIndex: hasVerticalKeyword ? keywordIndex : 0,
        expectedCellCount: expectedCellCount || undefined,
      };
    })
    .filter((r) => r.clue.length > 0);

  if (rows.length < 2) {
    return null;
  }

  const subjectId = sanitizeSubjectId(parsed.subjectId, fallbackSubject);
  const lessonNumber =
    typeof parsed.lessonNumber === 'number' && Number.isFinite(parsed.lessonNumber)
      ? Math.max(0, Math.min(500, Math.round(parsed.lessonNumber)))
      : 0;

  const title =
    typeof parsed.title === 'string' && parsed.title.trim()
      ? cleanExtractedTitle(parsed.title).slice(0, 200)
      : fallbackTitle;
  const topicTitle =
    typeof parsed.topicTitle === 'string' && parsed.topicTitle.trim()
      ? parsed.topicTitle.trim().slice(0, 160)
      : 'Ôn tập kiến thức';
  const description =
    typeof parsed.description === 'string' && parsed.description.trim()
      ? parsed.description.trim().slice(0, 400)
      : `Giải ${rows.length} hàng ngang để mở ra từ khóa bí mật của bài học.`;
  const keywordHint =
    typeof parsed.keywordHint === 'string' ? parsed.keywordHint.trim().slice(0, 240) : '';

  return {
    title,
    subjectId,
    lessonNumber,
    topicTitle,
    description,
    hasVerticalKeyword,
    verticalKeyword: hasVerticalKeyword ? verticalKeyword : '',
    keywordHint: hasVerticalKeyword ? keywordHint : '',
    strictAccents: false,
    rows,
    warnings,
  };
}

const SINGLE_CROSSWORD_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description:
        'Tiêu đề bài học hoặc chủ đề ngắn gọn, KHÔNG cần ghi tiền tố "Ô chữ" hay tên môn học (vd: Bài 19: Đặc điểm chung của nấm)',
    },
    subjectId: {
      type: Type.STRING,
      description: 'Một trong các mã: toan, tieng_viet, tieng_anh, khoa_hoc, lich_su_dia_li, cong_nghe',
    },
    lessonNumber: {
      type: Type.INTEGER,
      description: 'Số thứ tự bài học nếu có trên tiêu đề (vd: 19), không có thì 0',
    },
    topicTitle: {
      type: Type.STRING,
      description: 'Tên bài học hoặc chủ đề ngắn gọn (vd: Bài 19: Đặc điểm chung của nấm)',
    },
    description: {
      type: Type.STRING,
      description: 'Mô tả ngắn 1 câu hướng dẫn học sinh chơi ô chữ này',
    },
    hasVerticalKeyword: {
      type: Type.BOOLEAN,
      description: 'True nếu phiếu ô chữ có cột từ khóa hàng dọc được tô màu nổi bật',
    },
    verticalKeyword: {
      type: Type.STRING,
      description: 'Từ khóa hàng dọc viết HOA KHÔNG DẤU (vd: NAM MOC). Để rỗng nếu không có từ khóa dọc.',
    },
    keywordHint: {
      type: Type.STRING,
      description: 'Gợi ý ngắn gọn 1 câu cho từ khóa hàng dọc (không lộ thẳng đáp án)',
    },
    strictAccents: {
      type: Type.BOOLEAN,
      description: 'Luôn đặt false',
    },
    rows: {
      type: Type.ARRAY,
      description: 'Danh sách từ 2 đến 15 hàng ngang theo đúng thứ tự trên phiếu',
      items: {
        type: Type.OBJECT,
        properties: {
          clue: {
            type: Type.STRING,
            description: 'Câu hỏi gợi ý của hàng ngang',
          },
          answer: {
            type: Type.STRING,
            description: 'Đáp án viết IN HOA KHÔNG DẤU (Đ thành D, số chữ cái bỏ dấu cách khớp đúng cellCount)',
          },
          keywordIndex: {
            type: Type.INTEGER,
            description: 'Vị trí 0-based của ô tô màu vàng từ khóa hàng dọc trong hàng ngang này',
          },
          cellCount: {
            type: Type.INTEGER,
            description: 'Số ô vuông đếm được của hàng ngang này trên phiếu',
          },
        },
        required: ['clue', 'answer', 'keywordIndex', 'cellCount'],
      },
    },
  },
  required: [
    'title',
    'subjectId',
    'lessonNumber',
    'topicTitle',
    'description',
    'hasVerticalKeyword',
    'verticalKeyword',
    'keywordHint',
    'strictAccents',
    'rows',
  ],
};

export async function extractCrosswordFromDocument(params: {
  fileBase64: string;
  mimeType: string;
  fileName: string;
  hintSubjectId?: string;
}): Promise<ExtractedCrosswordResult> {
  const fallbackSubject: SupportedCrosswordSubjectId =
    params.hintSubjectId && VALID_SUBJECT_IDS.has(params.hintSubjectId)
      ? (params.hintSubjectId as SupportedCrosswordSubjectId)
      : 'khoa_hoc';

  const ai = getGeminiClient();

  const prompt = [
    'Bạn là chuyên gia giáo dục Tiểu học Việt Nam (lớp 4) và chuyên gia số hóa phiếu trò chơi Ô chữ.',
    'Hãy phân tích kỹ hình ảnh hoặc tài liệu PDF đính kèm (phiếu trò chơi ô chữ cho học sinh hoặc phiếu kèm đáp án) và trích xuất toàn bộ thành cấu trúc dữ liệu Game Ô chữ tương tác chính xác tuyệt đối.',
    `Môn học gợi ý hiện tại trên hệ thống: ${SUBJECT_NAMES[fallbackSubject]} (subjectId: "${fallbackSubject}"). Nếu trên phiếu ghi rõ môn học khác trong nhóm [toan, tieng_viet, tieng_anh, khoa_hoc, lich_su_dia_li, cong_nghe], hãy chọn đúng subjectId theo phiếu.`,
    '',
    'QUY TẮC BẮT BUỘC:',
    '1. ĐỌC LƯỚI Ô CHỮ CẨN THẬN:',
    '   - Đếm chính xác số ô vuông (cellCount) của từng hàng ngang (Hàng 1, Hàng 2, ...).',
    '   - Quan sát cột ô được tô màu nổi bật (thường là màu vàng/cam/xanh) đại diện cho TỪ KHÓA HÀNG DỌC. Với mỗi hàng ngang, xác định chính xác vị trí ô tô màu tính từ trái sang phải theo chỉ số 0-based (ô đầu tiên là 0, ô thứ 2 là 1, ô thứ 3 là 2, ..., ô cuối của 8 ô là 7).',
    '   - Kiểm tra xem phiếu có dòng "TỪ KHÓA HÀNG DỌC" hoặc số dấu gạch chân (_ _ _ ...) không để biết độ dài từ khóa dọc.',
    '2. TRÍCH XUẤT & GIẢI ĐÁP ÁN CHÍNH XÁC:',
    '   - Giữ đúng toàn bộ câu hỏi gợi ý hàng ngang (clue) theo đúng thứ tự từ Hàng 1 đến hàng cuối. Bỏ tiền tố "Hàng ngang 1 (5 ô):" nếu có, hoặc giữ ngắn gọn rõ nghĩa kèm số ô cuối câu như "(5 ô)".',
    '   - Nếu file đã in sẵn đáp án (trang đáp án PDF hoặc đã điền chữ trong ô), trích xuất nguyên vẹn đáp án đó.',
    '   - Nếu file là phiếu trống chưa điền đáp án, hãy giải chính xác đáp án từng hàng ngang theo chương trình SGK Lớp 4 Việt Nam (Kết nối tri thức / Chân trời sáng tạo / Cánh diều) sao cho:',
    '     * Số chữ cái của `answer` (KHÔNG tính dấu cách) PHẢI BẰNG ĐÚNG `cellCount` (số ô vuông trên hình).',
    '     * Chữ cái tại vị trí `keywordIndex` của từng hàng ngang ghép từ trên xuống dưới tạo thành `verticalKeyword` có nghĩa, liên quan trực tiếp đến bài học trên phiếu.',
    '   - QUAN TRỌNG: Viết `answer` và `verticalKeyword` bằng chữ IN HOA KHÔNG DẤU tiếng Việt (chuyển Đ thành D), giữ khoảng trắng giữa các tiếng để dễ đọc (ví dụ: "MU NAM", "THAN NAM", "CHAN NAM", "GO MUC", "ROM RA MUC", từ khóa dọc: "NAM MOC") để cột từ khóa hàng dọc ghép lại chính xác tuyệt đối, không bị lệch dấu thanh.',
    '3. KIỂM TRA CHÉO TRƯỚC KHI TRẢ VỀ:',
    '   - Với MỖI hàng: đếm lại từng ký tự chữ cái của `answer` (bỏ khoảng trắng), đảm bảo số lượng == `cellCount`.',
    '   - Kiểm tra chữ cái thứ `keywordIndex` (0-based) của `answer` có khớp chính xác với chữ cái tương ứng của `verticalKeyword` không.',
    '   - Luôn đặt `strictAccents: false`.',
    '   - Tối thiểu 2 hàng ngang, tối đa 15 hàng ngang.',
  ].join('\n');

  const rawText = await generateCrosswordJsonWithRetry(
    ai,
    {
      parts: [
        {
          inlineData: {
            mimeType: params.mimeType,
            data: params.fileBase64,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    SINGLE_CROSSWORD_SCHEMA,
  );
  if (!rawText) {
    throw new Error('Không nhận được kết quả trích xuất từ hệ thống AI. Vui lòng thử lại.');
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw new Error('Dữ liệu trích xuất trả về chưa đúng định dạng. Vui lòng thử ảnh/PDF rõ nét hơn.');
  }

  const fallbackTitle = params.fileName.replace(/\.[^.]+$/, '').slice(0, 120) || 'Ô chữ bài học';
  const normalized = normalizeParsedCrossword(parsed, fallbackSubject, fallbackTitle);
  if (!normalized) {
    throw new Error(
      'Không tìm thấy đủ ít nhất 2 hàng ngang ô chữ trong tệp tải lên. Hãy kiểm tra lại ảnh hoặc PDF.',
    );
  }
  return normalized;
}

/**
 * Extracts 0, 1, or multiple crosswords from 1–2 rendered PDF page images.
 * Returns an empty array cleanly if a page is a cover, table of contents, or non-crossword sheet.
 */
export async function extractCrosswordsFromPageImages(params: {
  images: Array<{ fileBase64: string; mimeType: string }>;
  fileName: string;
  hintSubjectId?: string;
  pageLabel?: string;
}): Promise<ExtractedCrosswordResult[]> {
  const fallbackSubject: SupportedCrosswordSubjectId =
    params.hintSubjectId && VALID_SUBJECT_IDS.has(params.hintSubjectId)
      ? (params.hintSubjectId as SupportedCrosswordSubjectId)
      : 'khoa_hoc';

  const ai = getGeminiClient();

  const prompt = [
    'Bạn là chuyên gia giáo dục Tiểu học Việt Nam (lớp 4) và chuyên gia số hóa phiếu trò chơi Ô chữ.',
    `Hãy phân tích kỹ ${params.images.length === 2 ? '2 trang ảnh liền kề đính kèm (có thể là trang đề + trang đáp án của cùng 1 bài, hoặc 2 bài ô chữ riêng biệt)' : 'trang ảnh đính kèm'} thuộc tài liệu PDF "${params.fileName}"${params.pageLabel ? ` (${params.pageLabel})` : ''}.`,
    `Môn học gợi ý hiện tại trên hệ thống: ${SUBJECT_NAMES[fallbackSubject]} (subjectId: "${fallbackSubject}"). Nếu trên phiếu ghi rõ môn học khác trong nhóm [toan, tieng_viet, tieng_anh, khoa_hoc, lich_su_dia_li, cong_nghe], hãy chọn đúng subjectId theo phiếu.`,
    '',
    'QUY TẮC BẮT BUỘC:',
    '1. PHÂN LOẠI TRANG:',
    '   - Nếu trang này là trang bìa, mục lục, trang trắng hoặc KHÔNG có bảng/câu hỏi trò chơi ô chữ (ít hơn 2 hàng ngang), hãy trả về `items: []`.',
    '   - Nếu ảnh chứa 1 bài ô chữ (hoặc 2 trang ghép thành 1 bài đề + đáp án), trả về mảng `items` gồm đúng 1 phần tử.',
    '   - Nếu trang ảnh chứa 2 bài ô chữ độc lập nhau, trả về mảng `items` gồm đầy đủ tất cả các bài đó theo thứ tự từ trên xuống dưới.',
    '2. ĐỌC LƯỚI & ĐÁP ÁN CHÍNH XÁC CHO TỪNG BÀI:',
    '   - Đếm chính xác số ô vuông (cellCount) của từng hàng ngang.',
    '   - Xác định vị trí 0-based của ô tô màu nổi bật (cột TỪ KHÓA HÀNG DỌC) trong từng hàng ngang (`keywordIndex`).',
    '   - Tiêu đề (`title`) ghi ngắn gọn tên bài học/chủ đề (vd: "Bài 19: Đặc điểm chung của nấm"), KHÔNG ghi tiền tố "Ô chữ Công nghệ 4 - " hay tên môn học.',
    '   - QUAN TRỌNG: Viết toàn bộ `answer` và `verticalKeyword` bằng chữ IN HOA KHÔNG DẤU tiếng Việt (chuyển Đ thành D), giữ khoảng trắng giữa các tiếng (vd: "MU NAM", "THAN NAM", "NAM MOC") để từ khóa hàng dọc khớp chính xác tuyệt đối.',
    '   - Số chữ cái của `answer` (bỏ dấu cách) PHẢI BẰNG ĐÚNG `cellCount`, và chữ cái tại vị trí `keywordIndex` ghép thành `verticalKeyword`.',
    '   - Luôn đặt `strictAccents: false`.',
  ].join('\n');

  const parts = [
    ...params.images.map((img) => ({
      inlineData: {
        mimeType: img.mimeType,
        data: img.fileBase64,
      },
    })),
    { text: prompt },
  ];

  const rawText = await generateCrosswordJsonWithRetry(
    ai,
    { parts },
    {
      type: Type.OBJECT,
      properties: {
        items: {
          type: Type.ARRAY,
          description:
            'Danh sách các Game Ô chữ trích xuất được từ trang này (trả về mảng rỗng [] nếu là trang bìa/mục lục/không có ô chữ)',
          items: SINGLE_CROSSWORD_SCHEMA,
        },
      },
      required: ['items'],
    },
  );
  if (!rawText) {
    return [];
  }

  let parsed: { items?: unknown[] };
  try {
    parsed = JSON.parse(rawText) as { items?: unknown[] };
  } catch {
    throw new Error('Dữ liệu trích xuất trả về chưa đúng định dạng.');
  }

  const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
  const results: ExtractedCrosswordResult[] = [];
  const fallbackBase = params.pageLabel || params.fileName.replace(/\.[^.]+$/, '').slice(0, 80) || 'Ô chữ bài học';

  for (let i = 0; i < rawItems.length; i++) {
    const rawItem = rawItems[i];
    if (!rawItem || typeof rawItem !== 'object') continue;
    const normalized = normalizeParsedCrossword(
      rawItem as Record<string, unknown>,
      fallbackSubject,
      rawItems.length > 1 ? `${fallbackBase} (${i + 1})` : fallbackBase,
    );
    if (normalized) {
      results.push(normalized);
    }
  }

  return results;
}
