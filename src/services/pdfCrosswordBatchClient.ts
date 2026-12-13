import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { auth } from '../firebase/config';
import { ExtractedCrosswordClientResult } from './crosswordExtractClient';

let pdfWorkerReady = false;
function ensurePdfWorker(): void {
  if (!pdfWorkerReady) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    pdfWorkerReady = true;
  }
}

export const MAX_BATCH_ITEMS = 40;
export const MAX_BATCH_PDF_PAGES = MAX_BATCH_ITEMS;
const OCR_MAX_DIMENSION = 1400;
const THUMB_MAX_WIDTH = 220;

const SUPPORTED_IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|gif)$/i;

export function isPdfFile(file: File): boolean {
  return file.type.toLowerCase() === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
}

export function isSupportedImageFile(file: File): boolean {
  const mime = file.type.toLowerCase();
  return (
    mime === 'image/png' ||
    mime === 'image/jpeg' ||
    mime === 'image/webp' ||
    mime === 'image/gif' ||
    SUPPORTED_IMAGE_EXTENSIONS.test(file.name)
  );
}

/**
 * Sorts files in natural numeric order (e.g., bai_1.png, bai_2.png, ..., bai_10.png)
 * so batch-imported lessons stay in exact curriculum sequence.
 */
export function sortFilesNaturally(files: File[]): File[] {
  const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
  return [...files].sort((a, b) => collator.compare(a.name, b.name));
}

export interface LoadedPdfCrosswordDocument {
  fileName: string;
  pageCount: number;
  renderThumbnail: (pageNumber: number) => Promise<string>;
  renderPageForOcr: (pageNumber: number) => Promise<{ fileBase64: string; mimeType: string }>;
  destroy: () => Promise<void>;
}

/**
 * Quickly checks how many pages a PDF file contains (used to detect multi-page PDFs).
 */
export async function getPdfPageCount(file: File): Promise<number> {
  ensurePdfWorker();
  const buf = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buf) });
  const pdf = await loadingTask.promise;
  const count = pdf.numPages;
  await loadingTask.destroy();
  return count;
}

/**
 * Opens a PDF locally in the browser using pdfjs-dist so pages can be previewed as thumbnails
 * and rendered cleanly one-by-one for AI crossword extraction without hitting server body limits.
 */
export async function openPdfForCrosswordBatch(file: File): Promise<LoadedPdfCrosswordDocument> {
  ensurePdfWorker();
  const buf = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buf) });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;

  const renderCanvas = async (pageNumber: number, targetMaxWidth: number, targetMaxDim: number) => {
    const page = await pdf.getPage(pageNumber);
    const baseViewport = page.getViewport({ scale: 1 });
    const baseW = Math.max(1, baseViewport.width);
    const baseH = Math.max(1, baseViewport.height);
    const maxSide = Math.max(baseW, baseH);
    const scaleByWidth = targetMaxWidth / baseW;
    const scaleByMax = targetMaxDim / maxSide;
    const scale = Math.max(0.25, Math.min(scaleByWidth, scaleByMax));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Trình duyệt không hỗ trợ xử lý khung hình PDF.');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({
      canvasContext: ctx,
      viewport,
      canvas,
    }).promise;

    page.cleanup();
    return canvas;
  };

  return {
    fileName: file.name,
    pageCount,
    renderThumbnail: async (pageNumber: number) => {
      const canvas = await renderCanvas(pageNumber, THUMB_MAX_WIDTH, 320);
      return canvas.toDataURL('image/jpeg', 0.72);
    },
    renderPageForOcr: async (pageNumber: number) => {
      const canvas = await renderCanvas(pageNumber, OCR_MAX_DIMENSION, OCR_MAX_DIMENSION);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
      const commaIdx = dataUrl.indexOf(',');
      if (commaIdx < 0) {
        throw new Error(`Không thể chuyển đổi trang ${pageNumber} sang ảnh.`);
      }
      return {
        fileBase64: dataUrl.slice(commaIdx + 1),
        mimeType: 'image/jpeg',
      };
    },
    destroy: async () => {
      await loadingTask.destroy();
    },
  };
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error(`Không thể đọc tệp ảnh "${file.name}".`));
    };
    img.src = objectUrl;
  });
}

function renderImageToJpegDataUrl(
  img: HTMLImageElement,
  maxDimension: number,
  quality: number,
): string {
  const naturalW = Math.max(1, img.naturalWidth || img.width);
  const naturalH = Math.max(1, img.naturalHeight || img.height);
  const maxSide = Math.max(naturalW, naturalH);
  const scale = maxSide > maxDimension ? maxDimension / maxSide : 1;

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(naturalW * scale));
  canvas.height = Math.max(1, Math.round(naturalH * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ nén ảnh xem trước.');
  }

  // Paint white paper backdrop so transparent PNG crossword sheets never render black
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Creates a lightweight preview thumbnail for an uploaded crossword image file.
 */
export async function renderImageThumbnail(file: File): Promise<string> {
  const img = await loadImageElement(file);
  return renderImageToJpegDataUrl(img, 280, 0.72);
}

/**
 * Compresses an uploaded image file to a crisp, OCR-optimized JPEG (<= 1700px)
 * so batch uploads run fast and stay well within Netlify's payload limit.
 */
export async function renderImageFileForOcr(
  file: File,
): Promise<{ fileBase64: string; mimeType: string }> {
  const img = await loadImageElement(file);
  const dataUrl = renderImageToJpegDataUrl(img, OCR_MAX_DIMENSION, 0.86);
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx < 0) {
    throw new Error(`Không thể xử lý ảnh "${file.name}".`);
  }
  return {
    fileBase64: dataUrl.slice(commaIdx + 1),
    mimeType: 'image/jpeg',
  };
}

function waitWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function isTransientStatusOrMessage(status: number, message: string, retryableFlag?: boolean): boolean {
  if (retryableFlag === false) return false;
  if (retryableFlag === true) return true;
  if (status === 502 || status === 503 || status === 504 || status === 408) {
    return true;
  }
  return /503|UNAVAILABLE|high demand|overloaded|quá tải|quá thời gian|timeout|gián đoạn/i.test(
    message,
  );
}

/**
 * Sends 1 or 2 rendered page/worksheet images to /api/admin/extract-crossword in batchMode
 * with automatic exponential-backoff retry for transient AI 503/429 spikes or dropped streams.
 */
export async function extractCrosswordsFromPdfPagesApi(params: {
  images: Array<{ fileBase64: string; mimeType: string }>;
  fileName: string;
  hintSubjectId: string;
  pageLabel: string;
  signal?: AbortSignal;
  onRetry?: (attempt: number, maxAttempts: number, reason: string) => void;
}): Promise<ExtractedCrosswordClientResult[]> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Vui lòng đăng nhập tài khoản quản trị trước khi trích xuất ô chữ hàng loạt.');
  }

  const MAX_ATTEMPTS = 3;
  const BACKOFF_MS = [0, 2_500, 5_000];
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    if (params.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    if (attempt > 1) {
      params.onRetry?.(
        attempt,
        MAX_ATTEMPTS,
        lastError?.message || 'AI đang bận tạm thời, đang tự động thử lại...',
      );
      await waitWithAbort(BACKOFF_MS[attempt - 1] ?? 4_000, params.signal);
    }

    try {
      const idToken = await user.getIdToken();

      const response = await fetch('/api/admin/extract-crossword', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        signal: params.signal,
        body: JSON.stringify({
          batchMode: true,
          images: params.images,
          fileName: params.fileName,
          subjectId: params.hintSubjectId,
          pageLabel: params.pageLabel,
        }),
      });

      const rawText = await response.text();
      const trimmedText = rawText.trim();

      if (!trimmedText) {
        const err = new Error(
          'Máy chủ AI phản hồi chậm hoặc ngắt kết nối giữa chừng (timeout).',
        );
        lastError = err;
        if (attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      if (trimmedText.startsWith('<')) {
        const err = new Error(
          response.status === 404
            ? 'Máy chủ chưa kích hoạt API trích xuất ô chữ (404). Hãy deploy lại bản mới kèm GEMINI_API_KEY.'
            : `Kết nối máy chủ bị gián đoạn tạm thời (HTTP ${response.status}).`,
        );
        lastError = err;
        if (response.status !== 404 && attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      let payload: {
        ok?: boolean;
        httpStatus?: number;
        retryable?: boolean;
        items?: ExtractedCrosswordClientResult[];
        error?: string;
      } = {};
      try {
        payload = JSON.parse(trimmedText) as typeof payload;
      } catch {
        const err = new Error('Phản hồi từ máy chủ bị cắt ngang khi đang xử lý.');
        lastError = err;
        if (attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      const effectiveStatus = payload.httpStatus ?? response.status;
      if (!response.ok || !payload.ok || !Array.isArray(payload.items)) {
        if (effectiveStatus === 404) {
          throw new Error(
            'Máy chủ chưa kích hoạt API trích xuất ô chữ (404). Hãy deploy lại bản mới kèm GEMINI_API_KEY.',
          );
        }
        const rawMsg =
          payload.error ||
          `Không thể trích xuất ${params.pageLabel} (mã lỗi ${effectiveStatus}).`;
        const friendlyMsg = /"code"\s*:\s*503|high demand|UNAVAILABLE/i.test(rawMsg)
          ? 'Máy chủ AI đang quá tải tạm thời (503). Hãy thử lại sau vài giây.'
          : rawMsg;

        const err = new Error(friendlyMsg);
        lastError = err;
        if (
          attempt < MAX_ATTEMPTS &&
          isTransientStatusOrMessage(effectiveStatus, rawMsg, payload.retryable)
        ) {
          continue;
        }
        throw err;
      }

      return payload.items;
    } catch (err) {
      if (params.signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
        throw err;
      }
      const errorObj =
        err instanceof Error
          ? err
          : new Error(`Không thể kết nối tới máy chủ khi xử lý ${params.pageLabel}.`);
      lastError = errorObj;
      const isNetworkOrTransient =
        err instanceof TypeError || isTransientStatusOrMessage(0, errorObj.message);
      if (attempt < MAX_ATTEMPTS && isNetworkOrTransient) {
        continue;
      }
      throw errorObj;
    }
  }

  throw lastError ?? new Error(`Không thể trích xuất ${params.pageLabel}.`);
}
