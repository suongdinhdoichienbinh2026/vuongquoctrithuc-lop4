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

function sanitizeSubjectId(
  raw: unknown,
  fallback: SupportedCrosswordSubjectId,
): SupportedCrosswordSubjectId {
  if (typeof raw === 'string' && VALID_SUBJECT_IDS.has(raw)) {
    return raw as SupportedCrosswordSubjectId;
  }
  return fallback;
}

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

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: {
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
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.HIGH,
      },
      responseMimeType: 'application/json',
      responseSchema: {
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
            description: 'Từ khóa hàng dọc viết HOA (vd: NẤM MỐC). Để rỗng nếu không có từ khóa dọc.',
          },
          keywordHint: {
            type: Type.STRING,
            description: 'Gợi ý ngắn gọn 1 câu cho từ khóa hàng dọc (không lộ thẳng đáp án)',
          },
          strictAccents: {
            type: Type.BOOLEAN,
            description: 'False mặc định để học sinh lớp 4 gõ không dấu vẫn được chấm đúng',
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
                  description: 'Đáp án viết HOA có dấu tự nhiên (số chữ cái bỏ dấu cách phải khớp đúng cellCount)',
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
      },
    },
  });

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error('Không nhận được kết quả trích xuất từ hệ thống AI. Vui lòng thử lại.');
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    throw new Error('Dữ liệu trích xuất trả về chưa đúng định dạng. Vui lòng thử ảnh/PDF rõ nét hơn.');
  }

  const rawRows = Array.isArray(parsed.rows) ? parsed.rows : [];
  if (rawRows.length < 2) {
    throw new Error(
      'Không tìm thấy đủ ít nhất 2 hàng ngang ô chữ trong tệp tải lên. Hãy kiểm tra lại ảnh hoặc PDF.',
    );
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

      // Cross-check cell count against extracted answer length
      if (expectedCellCount > 0 && letters.length > 0 && letters.length !== expectedCellCount) {
        warnings.push(
          `Hàng ${idx + 1}: phiếu có ${expectedCellCount} ô nhưng đáp án gợi ý "${answer}" có ${letters.length} chữ cái — bạn kiểm tra chỉnh lại nếu cần.`,
        );
      }

      // Cross-check vertical keyword alignment; if off by index but target letter exists in row, keep visual index and notify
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
    throw new Error('Không thể trích xuất đủ hàng ngang từ tệp tải lên.');
  }

  const subjectId = sanitizeSubjectId(parsed.subjectId, fallbackSubject);
  const lessonNumber =
    typeof parsed.lessonNumber === 'number' && Number.isFinite(parsed.lessonNumber)
      ? Math.max(0, Math.min(500, Math.round(parsed.lessonNumber)))
      : 0;

  const fallbackTitle = params.fileName.replace(/\.[^.]+$/, '').slice(0, 120) || 'Ô chữ bài học';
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
