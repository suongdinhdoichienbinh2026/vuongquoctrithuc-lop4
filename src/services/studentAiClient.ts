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
  const payload = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    data?: AiEssayFeedback;
    error?: string;
  };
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
  const payload = (await res.json().catch(() => ({}))) as {
    ok?: boolean;
    data?: { explanation?: string };
    error?: string;
  };
  if (!res.ok || !payload.ok || !payload.data?.explanation) {
    throw new Error(payload.error || 'Không thể kết nối Gia sư AI lúc này.');
  }
  return payload.data.explanation;
}
