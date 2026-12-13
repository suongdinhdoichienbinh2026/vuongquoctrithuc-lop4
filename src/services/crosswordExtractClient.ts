import { auth } from '../firebase/config';

export interface ExtractedCrosswordRowClient {
  id: string;
  clue: string;
  answer: string;
  keywordIndex: number;
  expectedCellCount?: number;
}

export interface ExtractedCrosswordClientResult {
  title: string;
  subjectId: 'toan' | 'tieng_viet' | 'tieng_anh' | 'khoa_hoc' | 'lich_su_dia_li' | 'cong_nghe';
  lessonNumber: number;
  topicTitle: string;
  description: string;
  hasVerticalKeyword: boolean;
  verticalKeyword: string;
  keywordHint: string;
  strictAccents: boolean;
  rows: ExtractedCrosswordRowClient[];
  warnings: string[];
}

const ACCEPTED_MIME_TYPES = new Set<string>([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function inferMimeType(file: File): string {
  const direct = file.type.trim().toLowerCase();
  if (ACCEPTED_MIME_TYPES.has(direct)) return direct;
  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith('.pdf')) return 'application/pdf';
  if (lowerName.endsWith('.png')) return 'image/png';
  if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) return 'image/jpeg';
  if (lowerName.endsWith('.webp')) return 'image/webp';
  if (lowerName.endsWith('.gif')) return 'image/gif';
  return direct;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      if (commaIdx < 0) {
        reject(new Error('Không thể đọc nội dung tệp tải lên.'));
        return;
      }
      resolve(result.slice(commaIdx + 1));
    };
    reader.onerror = () => reject(new Error('Lỗi khi đọc tệp từ máy của bạn.'));
    reader.readAsDataURL(file);
  });
}

export async function extractCrosswordFromUploadedFile(
  file: File,
  hintSubjectId: string,
): Promise<ExtractedCrosswordClientResult> {
  const mimeType = inferMimeType(file);
  if (!ACCEPTED_MIME_TYPES.has(mimeType)) {
    throw new Error('Chỉ hỗ trợ ảnh (PNG, JPG, WebP) hoặc tệp PDF phiếu ô chữ.');
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('Tệp vượt quá giới hạn 10 MB. Vui lòng chọn ảnh/PDF nhẹ hơn.');
  }

  const user = auth.currentUser;
  if (!user) {
    throw new Error('Vui lòng đăng nhập tài khoản quản trị trước khi tải tệp lên.');
  }

  const idToken = await user.getIdToken();
  const fileBase64 = await readFileAsBase64(file);

  const response = await fetch('/api/admin/extract-crossword', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      fileBase64,
      mimeType,
      fileName: file.name,
      subjectId: hintSubjectId,
    }),
  });

  let payload: { ok?: boolean; data?: ExtractedCrosswordClientResult; error?: string } = {};
  try {
    payload = (await response.json()) as typeof payload;
  } catch {
    // Non-JSON response fallback
  }

  if (!response.ok || !payload.ok || !payload.data) {
    throw new Error(
      payload.error ||
        `Không thể trích xuất tệp (mã lỗi ${response.status}). Vui lòng thử lại.`,
    );
  }

  return payload.data;
}
