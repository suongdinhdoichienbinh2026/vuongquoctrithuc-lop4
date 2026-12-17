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
  subjectId:
    | 'toan'
    | 'toan_violympic'
    | 'tieng_viet'
    | 'tieng_anh'
    | 'khoa_hoc'
    | 'lich_su_dia_li'
    | 'cong_nghe';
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
const IMAGE_COMPRESS_THRESHOLD_BYTES = 1.2 * 1024 * 1024; // Keep serverless uploads & vision OCR fast (< 2 MB)
const MAX_IMAGE_DIMENSION = 1800;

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

function readFileAsBase64(file: Blob): Promise<string> {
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

/**
 * Downscales very large images client-side while keeping crisp OCR legibility so uploads
 * stay fast and well within serverless function payload limits (e.g. 6 MB on Netlify).
 */
async function prepareUploadPayload(
  file: File,
  mimeType: string,
): Promise<{ fileBase64: string; mimeType: string }> {
  const isCompressibleImage =
    mimeType === 'image/png' || mimeType === 'image/jpeg' || mimeType === 'image/webp';

  if (!isCompressibleImage || file.size <= IMAGE_COMPRESS_THRESHOLD_BYTES) {
    return {
      fileBase64: await readFileAsBase64(file),
      mimeType,
    };
  }

  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Không thể giải mã ảnh.'));
        el.src = objectUrl;
      });

      const scale = Math.min(
        1,
        MAX_IMAGE_DIMENSION / Math.max(img.naturalWidth || 1, img.naturalHeight || 1),
      );
      const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetH = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return { fileBase64: await readFileAsBase64(file), mimeType };
      }
      // White background prevents transparent PNG artifacts when encoding JPEG
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      const commaIdx = dataUrl.indexOf(',');
      if (commaIdx >= 0) {
        return {
          fileBase64: dataUrl.slice(commaIdx + 1),
          mimeType: 'image/jpeg',
        };
      }
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    // Fall back to original file bytes if canvas encoding fails
  }

  return {
    fileBase64: await readFileAsBase64(file),
    mimeType,
  };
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

  const prepared = await prepareUploadPayload(file, mimeType);
  const MAX_ATTEMPTS = 3;
  const BACKOFF_MS = [0, 2_000, 4_000];
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    if (attempt > 1) {
      await new Promise((resolve) => setTimeout(resolve, BACKOFF_MS[attempt - 1] ?? 3_000));
    }

    try {
      const idToken = await user.getIdToken();
      const response = await fetch('/api/admin/extract-crossword', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          fileBase64: prepared.fileBase64,
          mimeType: prepared.mimeType,
          fileName: file.name,
          subjectId: hintSubjectId,
        }),
      });

      const rawText = (await response.text()).trim();
      if (!rawText || rawText.startsWith('<')) {
        const err = new Error(
          response.status === 404
            ? 'Máy chủ web chưa kích hoạt API trích xuất ô chữ (lỗi 404). Hãy deploy lại bản mới lên Netlify kèm biến môi trường GEMINI_API_KEY rồi thử lại.'
            : 'Máy chủ AI đang bận hoặc xử lý quá thời gian chờ tạm thời. Vui lòng thử lại.',
        );
        lastError = err;
        if (response.status !== 404 && attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      let payload: {
        ok?: boolean;
        httpStatus?: number;
        retryable?: boolean;
        data?: ExtractedCrosswordClientResult;
        error?: string;
      } = {};
      try {
        payload = JSON.parse(rawText) as typeof payload;
      } catch {
        const err = new Error('Phản hồi máy chủ bị gián đoạn tạm thời. Vui lòng thử lại.');
        lastError = err;
        if (attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      const effectiveStatus = payload.httpStatus ?? response.status;
      if (!response.ok || !payload.ok || !payload.data) {
        if (effectiveStatus === 404) {
          throw new Error(
            'Máy chủ web chưa kích hoạt API trích xuất ô chữ (lỗi 404). Hãy deploy lại bản mới lên Netlify kèm biến môi trường GEMINI_API_KEY rồi thử lại.',
          );
        }
        if (effectiveStatus === 413) {
          throw new Error(
            'Tệp tải lên quá lớn so với giới hạn máy chủ. Vui lòng chọn ảnh hoặc PDF gọn hơn (dưới 4 MB).',
          );
        }
        const rawMsg =
          payload.error ||
          `Không thể trích xuất tệp (mã lỗi ${effectiveStatus}). Vui lòng thử lại.`;
        const friendlyMsg = /"code"\s*:\s*503|high demand|UNAVAILABLE/i.test(rawMsg)
          ? 'Máy chủ AI đang quá tải tạm thời (503). Vui lòng thử lại sau vài giây.'
          : rawMsg;
        const err = new Error(friendlyMsg);
        lastError = err;
        const isTransient =
          payload.retryable !== false &&
          (payload.retryable === true ||
            effectiveStatus === 502 ||
            effectiveStatus === 503 ||
            effectiveStatus === 504 ||
            /503|UNAVAILABLE|high demand|overloaded/i.test(rawMsg));
        if (attempt < MAX_ATTEMPTS && isTransient) continue;
        throw err;
      }

      return payload.data;
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error('Lỗi kết nối tới máy chủ trích xuất.');
      lastError = errorObj;
      if (attempt < MAX_ATTEMPTS && err instanceof TypeError) continue;
      throw errorObj;
    }
  }

  throw lastError ?? new Error('Không thể trích xuất tệp. Vui lòng thử lại.');
}
