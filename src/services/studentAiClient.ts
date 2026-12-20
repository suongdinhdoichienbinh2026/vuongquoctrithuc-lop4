import { auth } from '../firebase/config';

export interface AiEssayFeedback {
  suggestedScore: number;
  maxPoints: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  criteriaChecklist: Array<{
    label: string;
    met: boolean;
    comment: string;
  }>;
}

async function buildAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  try {
    const token = await auth.currentUser?.getIdToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Allow guest practice requests to proceed without ID token
  }
  return headers;
}

async function parseAiJsonResponse<T>(
  res: Response,
  fallbackError: string,
): Promise<{ ok?: boolean; data?: T; error?: string; httpStatus?: number }> {
  const contentType = res.headers.get('content-type') || '';
  const rawText = await res.text().catch(() => '');
  const trimmed = rawText.trim();

  if (contentType.includes('text/html') || trimmed.startsWith('<!DOCTYPE') || trimmed.startsWith('<html')) {
    throw new Error(
      'Máy chủ chưa kích hoạt API Gia sư AI (cần triển khai lại bản mới có Netlify Functions hoặc khởi động lại máy chủ backend).',
    );
  }

  try {
    return (trimmed ? JSON.parse(trimmed) : {}) as {
      ok?: boolean;
      data?: T;
      error?: string;
      httpStatus?: number;
    };
  } catch {
    if (!res.ok) {
      throw new Error(`${fallbackError} (Mã phản hồi HTTP ${res.status}).`);
    }
    throw new Error(fallbackError);
  }
}

export async function requestAiEssayFeedback(params: {
  prompt: string;
  studentAnswer: string;
  rubricGuide: string;
  modelAnswer?: string;
  subjectName: string;
  maxPoints: number;
  criteria?: Array<{ label: string; points: number; sampleDetail: string }>;
}): Promise<AiEssayFeedback> {
  const headers = await buildAuthHeaders();
  const res = await fetch('/api/ai/grade-essay', {
    method: 'POST',
    headers,
    body: JSON.stringify(params),
  });
  const payload = await parseAiJsonResponse<AiEssayFeedback>(
    res,
    'Không thể nhận phản hồi chấm bài từ AI lúc này.',
  );
  if (!res.ok || !payload.ok || !payload.data) {
    throw new Error(payload.error || 'Không thể nhận phản hồi chấm bài từ AI lúc này.');
  }
  return payload.data;
}

export async function requestAiTutorExplanation(params: {
  prompt: string;
  subjectName: string;
  contextPassage?: string;
  unlockedHints: string[];
  allowFinalAnswer: boolean;
  studentQuestion?: string;
}): Promise<string> {
  const headers = await buildAuthHeaders();
  const res = await fetch('/api/ai/tutor-hint', {
    method: 'POST',
    headers,
    body: JSON.stringify(params),
  });
  const payload = await parseAiJsonResponse<{ explanation?: string }>(
    res,
    'Không thể kết nối Gia sư AI lúc này.',
  );
  if (!res.ok || !payload.ok || !payload.data?.explanation) {
    throw new Error(payload.error || 'Không thể kết nối Gia sư AI lúc này.');
  }
  return payload.data.explanation;
}
