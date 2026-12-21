import { GoogleGenAI } from '@google/genai';
import {
  FirebaseAppletConfig,
  isAuthorizedAdmin,
  loadFirebaseAppletConfig,
  VerifiedFirebaseUser,
  verifyFirebaseIdToken,
} from './extractCrosswordHandler.ts';

export interface StudentAiHandlerResponse {
  status: number;
  body: Record<string, unknown>;
}

interface FirestoreRestValue {
  booleanValue?: boolean;
  stringValue?: string;
}

interface FirestoreRestDoc {
  fields?: Record<string, FirestoreRestValue>;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 20;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function isExpiredDateString(expiresAtIso?: string): boolean {
  if (!expiresAtIso || !expiresAtIso.trim()) return false;
  const trimmed = expiresAtIso.trim();
  const targetMs = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? Date.parse(`${trimmed}T23:59:59+07:00`)
    : Date.parse(trimmed);
  if (Number.isNaN(targetMs)) return false;
  return Date.now() > targetMs;
}

async function fetchFirestoreFields(
  collectionName: string,
  docId: string,
  rawIdToken: string,
  config: FirebaseAppletConfig,
): Promise<{ exists: boolean; fields: Record<string, FirestoreRestValue> }> {
  const dbId = encodeURIComponent(config.firestoreDatabaseId || '(default)');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    config.projectId,
  )}/databases/${dbId}/documents/${encodeURIComponent(collectionName)}/${encodeURIComponent(docId)}`;

  const resp = await fetch(url, {
    headers: {
      Authorization: `Bearer ${rawIdToken}`,
    },
  });

  if (resp.status === 404) {
    return { exists: false, fields: {} };
  }
  if (!resp.ok) {
    throw new Error(`Không thể kiểm tra quyền Gia sư AI trên hệ thống (HTTP ${resp.status}).`);
  }

  const json = (await resp.json()) as FirestoreRestDoc;
  return { exists: true, fields: json.fields ?? {} };
}

/**
 * Server-side authorization gate for AI Tutor & AI Essay Grading:
 * 1. Cryptographically verifies Firebase ID token.
 * 2. Requires `/appSettings/global.aiTutorEnabled === true` (default OFF).
 * 3. Allows authorized Admin OR approved, non-expired student with `aiTutorEnabled === true`.
 */
async function verifyStudentAiAccess(
  authorizationHeader?: string,
): Promise<
  | { ok: true; user: VerifiedFirebaseUser; isAdmin: boolean }
  | { ok: false; response: StudentAiHandlerResponse }
> {
  const authHeader = authorizationHeader ?? '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return {
      ok: false,
      response: {
        status: 401,
        body: {
          ok: false,
          error: 'Vui lòng đăng nhập tài khoản học sinh đã được cấp quyền để sử dụng Gia sư AI.',
        },
      },
    };
  }

  let firebaseConfig: FirebaseAppletConfig;
  try {
    firebaseConfig = loadFirebaseAppletConfig();
  } catch (err) {
    return {
      ok: false,
      response: {
        status: 500,
        body: {
          ok: false,
          error: err instanceof Error ? err.message : 'Thiếu cấu hình Firebase trên máy chủ.',
        },
      },
    };
  }

  const verifiedUser = await verifyFirebaseIdToken(token, firebaseConfig);
  if (!verifiedUser) {
    return {
      ok: false,
      response: {
        status: 401,
        body: {
          ok: false,
          error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Con hãy tải lại trang rồi thử lại nhé.',
        },
      },
    };
  }

  try {
    // 1. Check global AI Tutor master switch (default OFF when missing or false)
    const globalSettings = await fetchFirestoreFields('appSettings', 'global', token, firebaseConfig);
    const globalEnabled = globalSettings.exists && globalSettings.fields.aiTutorEnabled?.booleanValue === true;
    if (!globalEnabled) {
      return {
        ok: false,
        response: {
          status: 403,
          body: {
            ok: false,
            error: 'Tính năng Gia sư AI hiện đang tạm tắt bởi giáo viên.',
          },
        },
      };
    }

    // 2. Admins / Owner can test & use AI Tutor whenever global switch is ON
    const adminAllowed = await isAuthorizedAdmin(verifiedUser, token, firebaseConfig);
    if (adminAllowed) {
      return { ok: true, user: verifiedUser, isAdmin: true };
    }

    // 3. Students must have an approved, non-expired enrollment with aiTutorEnabled === true
    const enrollmentDoc = await fetchFirestoreFields(
      'studentEnrollments',
      verifiedUser.uid,
      token,
      firebaseConfig,
    );
    const status = enrollmentDoc.fields.status?.stringValue ?? '';
    const studentAiEnabled = enrollmentDoc.fields.aiTutorEnabled?.booleanValue === true;
    const expiresAtIso = enrollmentDoc.fields.expiresAtIso?.stringValue;

    if (
      !enrollmentDoc.exists ||
      status !== 'approved' ||
      isExpiredDateString(expiresAtIso) ||
      !studentAiEnabled
    ) {
      return {
        ok: false,
        response: {
          status: 403,
          body: {
            ok: false,
            error: 'Tài khoản của con chưa được giáo viên cấp quyền sử dụng Gia sư AI.',
          },
        },
      };
    }

    return { ok: true, user: verifiedUser, isAdmin: false };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Không thể xác minh quyền Gia sư AI lúc này.';
    return {
      ok: false,
      response: {
        status: 503,
        body: { ok: false, error: msg },
      },
    };
  }
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(clientKey);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (rateBuckets.size > 500) {
      for (const [k, v] of rateBuckets.entries()) {
        if (now > v.resetAt) rateBuckets.delete(k);
      }
    }
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) return false;
  bucket.count += 1;
  return true;
}

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'Máy chủ chưa được cấu hình biến môi trường GEMINI_API_KEY (trong AI Studio: Settings > Secrets; trên Netlify: Site configuration > Environment variables).',
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function shouldFallbackModel(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return /404|NOT_FOUND|429|RESOURCE_EXHAUSTED|503|UNAVAILABLE|overloaded|model.*not found/i.test(msg);
}

async function runInteractionWithFallback(
  ai: GoogleGenAI,
  params: {
    system_instruction: string;
    input: string;
    response_format?: {
      type: 'text';
      mime_type: 'application/json';
      schema: Record<string, unknown>;
    };
  },
): Promise<string> {
  const candidates = ['gemini-helium', 'gemini-4-hydrogen', 'gemini-3.5-flash-lite'] as const;
  let lastError: unknown = null;

  for (let i = 0; i < candidates.length; i += 1) {
    const model = candidates[i];
    try {
      const interaction = await ai.interactions.create({
        model,
        system_instruction: params.system_instruction,
        input: params.input,
        generation_config: { thinking_level: 'low' },
        store: false,
        ...(params.response_format ? { response_format: params.response_format } : {}),
      });
      const text = interaction.output_text?.trim();
      if (text) return text;
    } catch (err) {
      lastError = err;
      if (i < candidates.length - 1 && shouldFallbackModel(err)) {
        continue;
      }
      throw err;
    }
  }

  if (lastError) throw lastError;
  return '';
}

function formatGeminiErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err ?? 'Lỗi kết nối dịch vụ AI.');
  if (/GEMINI_API_KEY/i.test(raw)) return raw;
  if (/429|RESOURCE_EXHAUSTED|quota/i.test(raw)) {
    return 'Hệ thống AI tạm hết lượt miễn phí trong phút này. Con hãy đợi khoảng 1 phút rồi thử bấm lại nhé.';
  }
  if (/401|403|API_KEY_INVALID|permission/i.test(raw)) {
    return 'Khóa GEMINI_API_KEY của máy chủ không hợp lệ hoặc đã hết hạn. Vui lòng kiểm tra lại trong cài đặt môi trường.';
  }
  if (/503|UNAVAILABLE|overloaded/i.test(raw)) {
    return 'Máy chủ Gemini AI đang bận. Con hãy thử bấm lại sau vài giây nhé.';
  }
  return raw;
}

function clampString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function clampNumber(val: unknown, min: number, max: number, fallback: number): number {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

export async function handleGradeEssayWithAi(params: {
  clientKey: string;
  authorizationHeader?: string;
  body: Record<string, unknown>;
}): Promise<StudentAiHandlerResponse> {
  const access = await verifyStudentAiAccess(params.authorizationHeader);
  if (!access.ok) {
    return access.response;
  }

  if (!checkRateLimit(`essay:${access.user.uid}`)) {
    return {
      status: 429,
      body: { ok: false, error: 'Con gửi yêu cầu hơi nhanh, hãy đợi khoảng 1 phút rồi thử lại nhé.' },
    };
  }

  const prompt = clampString(params.body.prompt, 1600);
  const studentAnswer = clampString(params.body.studentAnswer, 4000);
  const rubricGuide = clampString(params.body.rubricGuide, 1600);
  const modelAnswer = clampString(params.body.modelAnswer, 2500);
  const subjectName = clampString(params.body.subjectName, 80) || 'Lớp 4';
  const maxPoints = clampNumber(params.body.maxPoints, 0.25, 10, 2);

  const rawCriteria = Array.isArray(params.body.criteria) ? params.body.criteria.slice(0, 10) : [];
  const criteria = rawCriteria
    .map((c) => {
      if (!c || typeof c !== 'object') return null;
      const obj = c as Record<string, unknown>;
      const label = clampString(obj.label, 200);
      const points = clampNumber(obj.points, 0, maxPoints, 0.5);
      const sampleDetail = clampString(obj.sampleDetail, 400);
      if (!label) return null;
      return { label, points, sampleDetail };
    })
    .filter((x): x is { label: string; points: number; sampleDetail: string } => x !== null);

  if (!prompt || !studentAnswer) {
    return {
      status: 400,
      body: { ok: false, error: 'Con hãy viết câu trả lời tự luận trước khi nhờ AI chấm gợi ý nhé.' },
    };
  }

  try {
    const ai = createGeminiClient();
    const criteriaText =
      criteria.length > 0
        ? criteria
            .map((c, i) => `${i + 1}. ${c.label} (${c.points} điểm) — Gợi ý: ${c.sampleDetail}`)
            .join('\n')
        : 'Chấm theo hướng dẫn thang điểm chung.';

    const userInput = [
      `Môn học: ${subjectName} (Lớp 4 — Chương trình GDPT 2018)`,
      `Đề bài: ${prompt}`,
      `Thang điểm tối đa: ${maxPoints} điểm`,
      `Hướng dẫn chấm điểm: ${rubricGuide || 'Chấm đủ ý, đúng trọng tâm và diễn đạt mạch lạc.'}`,
      `Tiêu chí chi tiết:\n${criteriaText}`,
      modelAnswer ? `Bài mẫu tham khảo:\n${modelAnswer}` : '',
      `Bài làm của học sinh:\n${studentAnswer}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    const rawText = await runInteractionWithFallback(ai, {
      system_instruction:
        'Bạn là giáo viên tiểu học lớp 4 tận tâm, chấm bài tự luận công tâm, dịu dàng và khích lệ theo đúng thang điểm đã cung cấp. Trả về JSON đúng schema, dùng tiếng Việt gần gũi với học sinh lớp 4. Điểm gợi ý phải nằm trong khoảng [0, maxPoints], làm tròn 0.25 điểm.',
      input: userInput,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            suggestedScore: { type: 'number', description: 'Điểm gợi ý từ 0 đến maxPoints' },
            summary: { type: 'string', description: 'Nhận xét tổng quan ngắn gọn 1-2 câu khích lệ học sinh' },
            strengths: {
              type: 'array',
              items: { type: 'string' },
              description: '1 đến 3 điểm học sinh làm tốt',
            },
            improvements: {
              type: 'array',
              items: { type: 'string' },
              description: '1 đến 3 gợi ý cụ thể để bài viết hoàn thiện hơn',
            },
            criteriaChecklist: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string' },
                  met: { type: 'boolean' },
                  comment: { type: 'string' },
                },
                required: ['label', 'met', 'comment'],
              },
            },
          },
          required: ['suggestedScore', 'summary', 'strengths', 'improvements', 'criteriaChecklist'],
        },
      },
    });

    if (!rawText) {
      return {
        status: 502,
        body: { ok: false, error: 'AI chưa trả về kết quả chấm. Con hãy thử bấm lại sau vài giây.' },
      };
    }

    const parsed = JSON.parse(rawText) as {
      suggestedScore?: number;
      summary?: string;
      strengths?: string[];
      improvements?: string[];
      criteriaChecklist?: Array<{ label: string; met: boolean; comment: string }>;
    };

    const rawScore = typeof parsed.suggestedScore === 'number' ? parsed.suggestedScore : 0;
    const clampedScore = Math.max(0, Math.min(maxPoints, Math.round(rawScore * 4) / 4));

    return {
      status: 200,
      body: {
        ok: true,
        data: {
          suggestedScore: clampedScore,
          maxPoints,
          summary: clampString(parsed.summary, 500),
          strengths: Array.isArray(parsed.strengths)
            ? parsed.strengths.slice(0, 4).map((s) => clampString(s, 240)).filter(Boolean)
            : [],
          improvements: Array.isArray(parsed.improvements)
            ? parsed.improvements.slice(0, 4).map((s) => clampString(s, 240)).filter(Boolean)
            : [],
          criteriaChecklist: Array.isArray(parsed.criteriaChecklist)
            ? parsed.criteriaChecklist.slice(0, 8).map((c) => ({
                label: clampString(c?.label, 200),
                met: Boolean(c?.met),
                comment: clampString(c?.comment, 260),
              }))
            : [],
        },
      },
    };
  } catch (err) {
    const msg = formatGeminiErrorMessage(err);
    return {
      status: 500,
      body: { ok: false, error: `Chưa thể chấm gợi ý bằng AI lúc này: ${msg}` },
    };
  }
}

export async function handleTutorExplainWithAi(params: {
  clientKey: string;
  authorizationHeader?: string;
  body: Record<string, unknown>;
}): Promise<StudentAiHandlerResponse> {
  const access = await verifyStudentAiAccess(params.authorizationHeader);
  if (!access.ok) {
    return access.response;
  }

  if (!checkRateLimit(`tutor:${access.user.uid}`)) {
    return {
      status: 429,
      body: { ok: false, error: 'Con hỏi gia sư AI hơi nhanh, hãy đợi một chút rồi hỏi tiếp nhé.' },
    };
  }

  const prompt = clampString(params.body.prompt, 1600);
  const subjectName = clampString(params.body.subjectName, 80) || 'Lớp 4';
  const contextPassage = clampString(params.body.contextPassage, 2000);
  const unlockedHints = Array.isArray(params.body.unlockedHints)
    ? params.body.unlockedHints
        .slice(0, 3)
        .map((h) => clampString(h, 500))
        .filter(Boolean)
    : [];
  const allowFinalAnswer = Boolean(params.body.allowFinalAnswer);
  const studentQuestion = clampString(params.body.studentQuestion, 400);

  if (!prompt) {
    return {
      status: 400,
      body: { ok: false, error: 'Thiếu nội dung câu hỏi cần giải thích.' },
    };
  }

  try {
    const ai = createGeminiClient();
    const policyRule = allowFinalAnswer
      ? 'Học sinh đã kiểm tra bài hoặc đã mở Bước 3 nên con có thể giải thích đầy đủ kèm ví dụ minh họa và chốt đáp án rõ ràng.'
      : 'QUAN TRỌNG: Học sinh CHƯA nộp/chưa mở lời giải cuối — tuyệt đối KHÔNG tiết lộ đáp án cuối cùng. Chỉ dùng phương pháp gợi mở Socratic bằng ví dụ tương tự gần gũi đời sống để học sinh tự suy ra đáp án.';

    const userInput = [
      `Môn học: ${subjectName} (Lớp 4)`,
      `Đề bài: ${prompt}`,
      contextPassage ? `Đoạn văn / dữ kiện kèm theo:\n${contextPassage}` : '',
      unlockedHints.length > 0 ? `Các gợi ý học sinh đã mở:\n- ${unlockedHints.join('\n- ')}` : '',
      studentQuestion
        ? `Thắc mắc của học sinh: ${studentQuestion}`
        : 'Học sinh bấm nút "Giải thích dễ hiểu hơn". Hãy giải thích thật ngắn gọn, trực quan, dễ hiểu cho học sinh lớp 4.',
    ]
      .filter(Boolean)
      .join('\n\n');

    const explanation = await runInteractionWithFallback(ai, {
      system_instruction: `Bạn là Gia sư Tiểu học lớp 4 siêu thân thiện, giải thích dễ hiểu bằng ví dụ đời thường, mỗi câu ngắn gọn, trình bày tối đa 3 gạch đầu dòng ngắn. ${policyRule}`,
      input: userInput,
    });

    if (!explanation) {
      return {
        status: 502,
        body: { ok: false, error: 'Gia sư AI chưa kịp phản hồi. Con hãy bấm thử lại nhé.' },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        data: { explanation },
      },
    };
  } catch (err) {
    const msg = formatGeminiErrorMessage(err);
    return {
      status: 500,
      body: { ok: false, error: `Chưa thể kết nối Gia sư AI lúc này: ${msg}` },
    };
  }
}
