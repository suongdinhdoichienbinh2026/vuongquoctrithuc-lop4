import mammoth from 'mammoth';
import { auth } from '../firebase/config';
import { tryUploadToCloudStorage } from '../firebase/sharedDbService';
import {
  ConvenientCalcQuestion,
  EssayQuestion,
  LessonMeta,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
  SubjectId,
  SubjectMeta,
  TopicMeta,
  UNASSIGNED_LESSON_ID,
  UNASSIGNED_TOPIC_ID,
} from '../types/curriculum';
import {
  isPdfFile,
  isSupportedImageFile,
  LoadedPdfCrosswordDocument,
  openPdfForCrosswordBatch,
  renderImageFileForOcr,
  renderImageThumbnail,
  sortFilesNaturally,
} from './pdfCrosswordBatchClient';

export {
  isPdfFile,
  isSupportedImageFile,
  openPdfForCrosswordBatch,
  renderImageFileForOcr,
  renderImageThumbnail,
  sortFilesNaturally,
};
export type { LoadedPdfCrosswordDocument };

export const MAX_QUESTION_BATCH_ITEMS = 40;
export const MAX_LOADED_BATCH_ITEMS = 500;
const WORD_CHUNK_MAX_CHARS = 5800;
const PDF_PROGRESS_STORAGE_KEY = 'sgk_ai_batch_pdf_progress_v1';

interface StoredFileBatchProgress {
  extractedIndices: number[];
  updatedAt: number;
}

export function buildFileProgressKey(file: Pick<File, 'name' | 'size'>): string {
  return `${file.name.trim().toLowerCase()}::${file.size}`;
}

function readAllFileBatchProgress(): Record<string, StoredFileBatchProgress> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PDF_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, StoredFileBatchProgress>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeAllFileBatchProgress(map: Record<string, StoredFileBatchProgress>): void {
  if (typeof window === 'undefined') return;
  try {
    // Keep only the 30 most recently updated files so localStorage stays tiny
    const entries = Object.entries(map)
      .sort((a, b) => (b[1]?.updatedAt ?? 0) - (a[1]?.updatedAt ?? 0))
      .slice(0, 30);
    window.localStorage.setItem(PDF_PROGRESS_STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function loadExtractedItemIndices(fileKey: string): Set<number> {
  const all = readAllFileBatchProgress();
  const record = all[fileKey];
  if (!record || !Array.isArray(record.extractedIndices)) return new Set();
  return new Set(record.extractedIndices.filter((n) => Number.isInteger(n) && n > 0));
}

export function markExtractedItemIndices(fileKey: string, indices: number[]): void {
  if (!fileKey || indices.length === 0) return;
  const all = readAllFileBatchProgress();
  const prev = new Set(all[fileKey]?.extractedIndices ?? []);
  for (const idx of indices) {
    if (Number.isInteger(idx) && idx > 0) prev.add(idx);
  }
  all[fileKey] = {
    extractedIndices: Array.from(prev).sort((a, b) => a - b),
    updatedAt: Date.now(),
  };
  writeAllFileBatchProgress(all);
}

export function clearExtractedItemIndices(fileKeys: string[]): void {
  if (fileKeys.length === 0) return;
  const all = readAllFileBatchProgress();
  let changed = false;
  for (const key of fileKeys) {
    if (key in all) {
      delete all[key];
      changed = true;
    }
  }
  if (changed) writeAllFileBatchProgress(all);
}

function normalizeTextForFingerprint(text: string): string {
  return text
    .toLowerCase()
    .replace(/^(?:câu|bài|question|ex|part|phần)\s*\d+\s*[:.)\-–]?\s*/i, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Builds a deterministic fingerprint for any Question or AI-extracted draft so
 * re-scanned pages or multi-batch PDF imports never create duplicate questions.
 */
export function buildQuestionFingerprint(input: {
  prompt: string;
  options?: Array<{ text: string }>;
  displayAnswer?: string;
  correctSentence?: string;
  statements?: Array<{ text: string }>;
  expression?: string;
}): string {
  const normPrompt = normalizeTextForFingerprint(input.prompt || '').slice(0, 180);
  if (!normPrompt) return '';

  // For short generic prompts (e.g. "Tính:", "Điền số thích hợp:"), include answer/options detail
  let discriminator = '';
  if (normPrompt.length < 48) {
    if (input.options && input.options.length > 0) {
      discriminator = input.options
        .slice(0, 4)
        .map((o) => normalizeTextForFingerprint(o.text).slice(0, 40))
        .join('|');
    } else if (input.expression) {
      discriminator = normalizeTextForFingerprint(input.expression).slice(0, 80);
    } else if (input.displayAnswer) {
      discriminator = normalizeTextForFingerprint(input.displayAnswer).slice(0, 60);
    } else if (input.correctSentence) {
      discriminator = normalizeTextForFingerprint(input.correctSentence).slice(0, 80);
    } else if (input.statements && input.statements.length > 0) {
      discriminator = input.statements
        .slice(0, 3)
        .map((s) => normalizeTextForFingerprint(s.text).slice(0, 40))
        .join('|');
    }
  }

  return discriminator ? `${normPrompt}::${discriminator}` : normPrompt;
}

export function buildExistingQuestionFingerprintSet(questions: Question[]): Set<string> {
  const set = new Set<string>();
  for (const q of questions) {
    let fp = '';
    if (q.type === 'multiple_choice') {
      fp = buildQuestionFingerprint({ prompt: q.prompt, options: q.options });
    } else if (q.type === 'multi_part_choice') {
      fp = buildQuestionFingerprint({ prompt: q.prompt, statements: q.statements });
    } else if (q.type === 'convenient_calc') {
      fp = buildQuestionFingerprint({
        prompt: q.prompt,
        expression: q.expression,
        displayAnswer: q.steps[0]?.displayAnswer,
      });
    } else if (q.type === 'sentence_order') {
      fp = buildQuestionFingerprint({ prompt: q.prompt, correctSentence: q.correctSentence });
    } else {
      fp = buildQuestionFingerprint({ prompt: q.prompt });
    }
    if (fp) set.add(fp);
  }
  return set;
}


export type ExtractedQuestionTypeClient =
  | 'multiple_choice'
  | 'multi_part_choice'
  | 'convenient_calc'
  | 'matching_pairs'
  | 'sentence_order'
  | 'essay';

export interface CurriculumCatalogSubjectClient {
  id: string;
  name: string;
  topics: Array<{
    id: string;
    title: string;
    lessons: Array<{ id: string; title: string }>;
  }>;
}

export function buildCurriculumCatalog(
  subjects: SubjectMeta[],
  topics: TopicMeta[],
  lessons: LessonMeta[],
): CurriculumCatalogSubjectClient[] {
  return subjects.map((subj) => {
    const subjTopics = topics
      .filter((t) => t.subjectId === subj.id)
      .slice(0, 30)
      .map((t) => ({
        id: t.id,
        title: t.title,
        lessons: lessons
          .filter((l) => l.subjectId === subj.id && l.topicId === t.id)
          .slice(0, 25)
          .map((l) => ({ id: l.id, title: l.title })),
      }));
    return {
      id: subj.id,
      name: subj.name,
      topics: subjTopics,
    };
  });
}

export interface ExtractedImageBoxClient {
  imageIndex: number;
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
}

export interface ExtractedQuestionDraftClient {
  type: ExtractedQuestionTypeClient;
  difficulty: 'co_ban' | 'van_dung' | 'nang_cao';
  points: number;
  prompt: string;
  contextPassage?: string;
  detectedSubjectId?: SubjectId;
  detectedTopicId?: string;
  detectedLessonId?: string;
  imageBox?: ExtractedImageBoxClient;
  imageRefId?: string;
  imageUrl?: string;
  imageCaption?: string;
  options?: Array<{
    id: string;
    text: string;
    imageBox?: ExtractedImageBoxClient;
    imageRefId?: string;
    imageUrl?: string;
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

export interface ExtractedQuestionsBatchClientResult {
  detectedSubjectId?: SubjectId;
  detectedExamTitle?: string;
  detectedTopicTitle?: string;
  detectedLessonTitle?: string;
  questions: ExtractedQuestionDraftClient[];
  warnings: string[];
}

export function isWordFile(file: File): boolean {
  const lower = file.name.toLowerCase();
  const mime = file.type.toLowerCase();
  return (
    lower.endsWith('.docx') ||
    mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  );
}

export function isPlainTextFile(file: File): boolean {
  const lower = file.name.toLowerCase();
  const mime = file.type.toLowerCase();
  return lower.endsWith('.txt') || lower.endsWith('.md') || mime === 'text/plain';
}

export function isSupportedQuestionImportFile(file: File): boolean {
  return (
    isPdfFile(file) ||
    isSupportedImageFile(file) ||
    isWordFile(file) ||
    isPlainTextFile(file)
  );
}

const QUESTION_IMAGE_MAX_DIM = 680;
const QUESTION_IMAGE_JPEG_QUALITY = 0.78;
const MAX_INLINE_IMAGE_DATA_URL_LEN = 95_000; // ~70KB binary ceiling for safe Firestore doc fallback

function loadImageFromSrc(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Không thể nạp hình ảnh để cắt khung.'));
    img.src = src;
  });
}

function encodeCanvasCompactJpeg(canvas: HTMLCanvasElement): string {
  let quality = QUESTION_IMAGE_JPEG_QUALITY;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  while (dataUrl.length > MAX_INLINE_IMAGE_DATA_URL_LEN && quality > 0.42) {
    quality = Math.max(0.42, quality - 0.12);
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }
  return dataUrl;
}

export async function compressDataUrlForQuestion(rawDataUrl: string): Promise<string | undefined> {
  try {
    const img = await loadImageFromSrc(rawDataUrl);
    const natW = Math.max(1, img.naturalWidth || img.width);
    const natH = Math.max(1, img.naturalHeight || img.height);
    if (natW < 18 || natH < 18) return undefined; // Ignore tiny decorative icons/bullets
    const scale = Math.min(1, QUESTION_IMAGE_MAX_DIM / Math.max(natW, natH));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(natW * scale));
    canvas.height = Math.max(1, Math.round(natH * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return encodeCanvasCompactJpeg(canvas);
  } catch {
    return undefined;
  }
}

export async function readAndCompressImageBlob(blob: Blob | null): Promise<string | null> {
  if (!blob) return null;
  const raw = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => resolve('');
    reader.readAsDataURL(blob);
  });
  if (!raw || !raw.startsWith('data:image/')) return null;
  return (await compressDataUrlForQuestion(raw)) ?? raw;
}

function extractImgSrcFromHtmlSnippet(html: string): string | null {
  if (!html || !/<img\b/i.test(html)) return null;
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const img = doc.querySelector('img');
    const src = img?.getAttribute('src')?.trim() ?? '';
    if (src.startsWith('data:image/') || /^https?:\/\//i.test(src)) {
      return src;
    }
  } catch {
    // Ignore malformed HTML fragments
  }
  return null;
}

/**
 * Synchronous check used inside React onPaste handlers so preventDefault/stopPropagation
 * only run when the clipboard actually holds an image (leaving normal text paste untouched).
 */
export function clipboardDataHasImage(data: DataTransfer | null | undefined): boolean {
  if (!data) return false;
  if (data.items) {
    for (let i = 0; i < data.items.length; i += 1) {
      const item = data.items[i];
      if (item.type && item.type.startsWith('image/')) return true;
    }
  }
  if (data.files) {
    for (let i = 0; i < data.files.length; i += 1) {
      const file = data.files[i];
      if (file.type && file.type.startsWith('image/')) return true;
    }
  }
  const plain = data.getData('text/plain')?.trim() ?? '';
  if (!plain) {
    const html = data.getData('text/html') ?? '';
    if (extractImgSrcFromHtmlSnippet(html)) return true;
  }
  return false;
}

/**
 * Extracts and compresses an image pasted via Ctrl+V / Cmd+V from screenshots,
 * Word, browser "Copy Image", or local file clipboard.
 */
export async function extractImageDataUrlFromClipboardData(
  data: DataTransfer | null | undefined,
): Promise<string | null> {
  if (!data) return null;

  if (data.items) {
    for (let i = 0; i < data.items.length; i += 1) {
      const item = data.items[i];
      if (item.type && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        const compressed = await readAndCompressImageBlob(file);
        if (compressed) return compressed;
      }
    }
  }

  if (data.files) {
    for (let i = 0; i < data.files.length; i += 1) {
      const file = data.files[i];
      if (file.type && file.type.startsWith('image/')) {
        const compressed = await readAndCompressImageBlob(file);
        if (compressed) return compressed;
      }
    }
  }

  const plain = data.getData('text/plain')?.trim() ?? '';
  if (!plain) {
    const html = data.getData('text/html') ?? '';
    const src = extractImgSrcFromHtmlSnippet(html);
    if (src) {
      if (src.startsWith('data:image/')) {
        return (await compressDataUrlForQuestion(src)) ?? src;
      }
      return src;
    }
  }

  return null;
}

/**
 * Reads an image directly from the OS clipboard when Admin clicks the "Dán ảnh" button.
 * Gracefully falls back with a Vietnamese hint if browser/iframe policy blocks navigator.clipboard.read().
 */
export async function readImageDataUrlFromClipboard(): Promise<{
  dataUrl?: string;
  error?: string;
}> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof navigator.clipboard.read !== 'function'
  ) {
    return {
      error:
        'Trình duyệt không hỗ trợ đọc ảnh bằng nút bấm — hãy bấm vào khung ảnh rồi nhấn trực tiếp Ctrl+V (hoặc Cmd+V).',
    };
  }

  try {
    const clipboardItems = await navigator.clipboard.read();
    for (const item of clipboardItems) {
      const imageType = item.types.find((t) => t.startsWith('image/'));
      if (imageType) {
        const blob = await item.getType(imageType);
        const compressed = await readAndCompressImageBlob(blob);
        if (compressed) return { dataUrl: compressed };
      }
    }

    for (const item of clipboardItems) {
      if (item.types.includes('text/html')) {
        const htmlBlob = await item.getType('text/html');
        const htmlText = await htmlBlob.text();
        const src = extractImgSrcFromHtmlSnippet(htmlText);
        if (src) {
          if (src.startsWith('data:image/')) {
            return { dataUrl: (await compressDataUrlForQuestion(src)) ?? src };
          }
          return { dataUrl: src };
        }
      }
    }

    return {
      error:
        'Bộ nhớ tạm hiện chưa có hình ảnh. Hãy sao chép ảnh (Ctrl+C / chụp màn hình) trước rồi dán.',
    };
  } catch {
    return {
      error:
        'Trình duyệt chặn nút đọc bộ nhớ tạm — bạn chỉ cần bấm vào khung ảnh rồi nhấn trực tiếp Ctrl+V (hoặc Cmd+V) để dán ảnh!',
    };
  }
}


/**
 * Crops a normalized [ymin, xmin, ymax, xmax] (0..1000) illustration box out of a rendered
 * PDF page or uploaded worksheet photo into a crisp, compact JPEG data URL.
 */
export async function cropImageBoxFromBase64(
  source: { fileBase64: string; mimeType: string },
  box: ExtractedImageBoxClient,
): Promise<string | undefined> {
  try {
    const srcUrl = `data:${source.mimeType};base64,${source.fileBase64}`;
    const img = await loadImageFromSrc(srcUrl);
    const natW = Math.max(1, img.naturalWidth || img.width);
    const natH = Math.max(1, img.naturalHeight || img.height);

    // Add gentle 1.2% padding so diagram labels near edges are never clipped
    const padX = Math.round(natW * 0.012);
    const padY = Math.round(natH * 0.012);

    const sx = Math.max(0, Math.floor((box.xmin / 1000) * natW) - padX);
    const sy = Math.max(0, Math.floor((box.ymin / 1000) * natH) - padY);
    const ex = Math.min(natW, Math.ceil((box.xmax / 1000) * natW) + padX);
    const ey = Math.min(natH, Math.ceil((box.ymax / 1000) * natH) + padY);
    const cropW = ex - sx;
    const cropH = ey - sy;
    if (cropW < 24 || cropH < 24) return undefined;

    const scale = Math.min(1, QUESTION_IMAGE_MAX_DIM / Math.max(cropW, cropH));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(cropW * scale));
    canvas.height = Math.max(1, Math.round(cropH * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, canvas.width, canvas.height);
    return encodeCanvasCompactJpeg(canvas);
  } catch {
    return undefined;
  }
}

/**
 * Resolves all extracted images for a question draft (both PDF/photo bounding boxes and Word image refs),
 * covering the main question illustration and picture multiple-choice options.
 */
export async function resolveQuestionDraftImages(
  draft: ExtractedQuestionDraftClient,
  sourceImages?: Array<{ fileBase64: string; mimeType: string }>,
  wordImageMap?: Record<string, string>,
): Promise<ExtractedQuestionDraftClient> {
  let imageUrl = draft.imageUrl;

  if (!imageUrl && draft.imageRefId && wordImageMap?.[draft.imageRefId]) {
    imageUrl = wordImageMap[draft.imageRefId];
  } else if (!imageUrl && draft.imageBox && sourceImages && sourceImages.length > 0) {
    const src = sourceImages[draft.imageBox.imageIndex] ?? sourceImages[0];
    if (src) {
      imageUrl = await cropImageBoxFromBase64(src, draft.imageBox);
    }
  }

  let resolvedOptions = draft.options;
  if (draft.options && draft.options.length > 0) {
    resolvedOptions = await Promise.all(
      draft.options.map(async (opt) => {
        let optImg = opt.imageUrl;
        if (!optImg && opt.imageRefId && wordImageMap?.[opt.imageRefId]) {
          optImg = wordImageMap[opt.imageRefId];
        } else if (!optImg && opt.imageBox && sourceImages && sourceImages.length > 0) {
          const src = sourceImages[opt.imageBox.imageIndex] ?? sourceImages[0];
          if (src) {
            optImg = await cropImageBoxFromBase64(src, opt.imageBox);
          }
        }
        return optImg ? { ...opt, imageUrl: optImg } : opt;
      }),
    );
  }

  return {
    ...draft,
    ...(imageUrl ? { imageUrl } : {}),
    ...(resolvedOptions ? { options: resolvedOptions } : {}),
  };
}

let cloudStorageUnavailableForSession = false;

function dataUrlToJpegFile(dataUrl: string, fileName: string): File | null {
  try {
    const [header, b64] = dataUrl.split(',');
    if (!b64) return null;
    const mimeMatch = header.match(/data:([^;]+);/i);
    const mime = mimeMatch?.[1] || 'image/jpeg';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new File([bytes], fileName, { type: mime });
  } catch {
    return null;
  }
}

/**
 * Attempts to upload a cropped/extracted data-URI image to Firebase Cloud Storage so
 * Firestore docs remain tiny; if Cloud Storage is unavailable, gracefully falls back
 * to the compact JPEG data URI (<= 70 KB).
 */
export async function prepareImageUrlForCloudSave(
  rawUrl: string | undefined,
  fileHint: string,
): Promise<string | undefined> {
  if (!rawUrl || !rawUrl.trim()) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith('data:image/')) return trimmed;

  if (!cloudStorageUnavailableForSession) {
    const file = dataUrlToJpegFile(trimmed, `${fileHint}.jpg`);
    if (file) {
      const uploaded = await tryUploadToCloudStorage(file, 'media_assets');
      if (uploaded?.downloadUrl) {
        return uploaded.downloadUrl;
      }
      cloudStorageUnavailableForSession = true;
    }
  }
  return trimmed;
}

/**
 * Extracts text AND embedded images from a Word (.docx) or plain text file, inserting
 * clean [HÌNH_ẢNH: DOCX_IMG_k] placeholders right where images appear and splitting long
 * documents along paragraph boundaries so each AI request stays fast and accurate.
 */
export async function extractWordOrTextWithImages(
  file: File,
): Promise<{ chunks: string[]; imageMap: Record<string, string> }> {
  let rawText = '';
  const imageMap: Record<string, string> = {};

  if (isWordFile(file)) {
    const arrayBuffer = await file.arrayBuffer();
    try {
      const htmlRes = await mammoth.convertToHtml({ arrayBuffer });
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlRes.value || '', 'text/html');
      const imgElements = Array.from(doc.querySelectorAll('img'));
      let imgCounter = 0;

      for (const imgEl of imgElements) {
        const src = imgEl.getAttribute('src') || '';
        if (src.startsWith('data:image/')) {
          const compressed = await compressDataUrlForQuestion(src);
          if (compressed) {
            imgCounter += 1;
            const refId = `DOCX_IMG_${imgCounter}`;
            imageMap[refId] = compressed;
            const markerNode = doc.createTextNode(`\n[HÌNH_ẢNH: ${refId}]\n`);
            imgEl.replaceWith(markerNode);
            continue;
          }
        }
        imgEl.remove();
      }

      // Convert block elements to newlines so paragraph structure stays clean
      doc.querySelectorAll('p, div, li, tr, h1, h2, h3, h4, h5, h6, br').forEach((el) => {
        if (el.tagName === 'BR') {
          el.replaceWith(doc.createTextNode('\n'));
        } else {
          el.appendChild(doc.createTextNode('\n'));
        }
      });
      rawText = doc.body.textContent ?? '';
    } catch {
      const res = await mammoth.extractRawText({ arrayBuffer });
      rawText = res.value ?? '';
    }
  } else {
    rawText = await file.text();
  }

  const normalized = rawText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (!normalized) return { chunks: [], imageMap };
  if (normalized.length <= WORD_CHUNK_MAX_CHARS) return { chunks: [normalized], imageMap };

  const paragraphs = normalized.split('\n');
  const chunks: string[] = [];
  let current = '';

  for (const para of paragraphs) {
    const candidate = current ? `${current}\n${para}` : para;
    if (candidate.length > WORD_CHUNK_MAX_CHARS && current.trim().length > 0) {
      chunks.push(current.trim());
      current = para;
    } else {
      current = candidate;
    }
  }
  if (current.trim().length > 0) {
    chunks.push(current.trim());
  }
  return { chunks, imageMap };
}

export async function extractWordOrTextChunks(file: File): Promise<string[]> {
  const { chunks } = await extractWordOrTextWithImages(file);
  return chunks;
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

function isTransientStatusOrMessage(
  status: number,
  message: string,
  retryableFlag?: boolean,
): boolean {
  if (retryableFlag === false) return false;
  if (retryableFlag === true) return true;
  if (status === 429 || status === 502 || status === 503 || status === 504 || status === 408) {
    return true;
  }
  return /429|503|UNAVAILABLE|high demand|overloaded|quá tải|quá thời gian|timeout|gián đoạn/i.test(
    message,
  );
}

/**
 * Calls POST /api/admin/extract-questions with either page/photo images or Word text chunk.
 */
export async function extractQuestionsViaAiApi(params: {
  images?: Array<{ fileBase64: string; mimeType: string }>;
  documentText?: string;
  fileName: string;
  subjectId: SubjectId | 'auto';
  catalog?: CurriculumCatalogSubjectClient[];
  autoClassifyStructure?: boolean;
  sourceLabel: string;
  signal?: AbortSignal;
  onRetry?: (attempt: number, maxAttempts: number, reason: string) => void;
}): Promise<ExtractedQuestionsBatchClientResult> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Vui lòng đăng nhập tài khoản Admin trước khi trích xuất câu hỏi bằng AI.');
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
      const response = await fetch('/api/admin/extract-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        signal: params.signal,
        body: JSON.stringify({
          images: params.images,
          documentText: params.documentText,
          fileName: params.fileName,
          subjectId: params.subjectId,
          catalog: params.catalog,
          autoClassifyStructure: params.autoClassifyStructure ?? true,
          sourceLabel: params.sourceLabel,
        }),
      });

      const rawText = (await response.text()).trim();
      if (!rawText) {
        const err = new Error('Máy chủ AI phản hồi chậm hoặc ngắt kết nối giữa chừng (timeout).');
        lastError = err;
        if (attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      if (rawText.startsWith('<')) {
        const err = new Error(
          response.status === 404
            ? 'Máy chủ chưa kích hoạt API trích xuất câu hỏi (404). Hãy deploy lại kèm GEMINI_API_KEY.'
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
        data?: ExtractedQuestionsBatchClientResult;
        error?: string;
      } = {};
      try {
        payload = JSON.parse(rawText) as typeof payload;
      } catch {
        const err = new Error('Phản hồi từ máy chủ bị cắt ngang khi đang xử lý.');
        lastError = err;
        if (attempt < MAX_ATTEMPTS) continue;
        throw err;
      }

      const effectiveStatus = payload.httpStatus ?? response.status;
      if (!response.ok || !payload.ok || !payload.data) {
        if (effectiveStatus === 404) {
          throw new Error(
            'Máy chủ chưa kích hoạt API trích xuất câu hỏi (404). Hãy deploy lại kèm GEMINI_API_KEY.',
          );
        }
        const rawMsg =
          payload.error || `Không thể trích xuất ${params.sourceLabel} (mã lỗi ${effectiveStatus}).`;
        const friendlyMsg = /"code"\s*:\s*503|high demand|UNAVAILABLE/i.test(rawMsg)
          ? 'Máy chủ AI đang quá tải tạm thời (503). Vui lòng thử lại sau vài giây.'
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

      return payload.data;
    } catch (err) {
      if (params.signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
        throw err;
      }
      const errorObj =
        err instanceof Error
          ? err
          : new Error(`Không thể kết nối tới máy chủ khi xử lý ${params.sourceLabel}.`);
      lastError = errorObj;
      const isNetworkOrTransient =
        err instanceof TypeError || isTransientStatusOrMessage(0, errorObj.message);
      if (attempt < MAX_ATTEMPTS && isNetworkOrTransient) {
        continue;
      }
      throw errorObj;
    }
  }

  throw lastError ?? new Error(`Không thể trích xuất ${params.sourceLabel}.`);
}

/**
 * Converts an AI-extracted draft into a fully typed, Cloud-ready Curriculum Question.
 */
export function convertExtractedDraftToQuestion(
  draft: ExtractedQuestionDraftClient,
  meta: {
    id: string;
    subjectId: SubjectId;
    topicId?: string;
    lessonId?: string;
    examIds: string[];
  },
): Question {
  const base = {
    id: meta.id,
    subjectId: meta.subjectId,
    topicId: meta.topicId?.trim() || UNASSIGNED_TOPIC_ID,
    lessonId: meta.lessonId?.trim() || UNASSIGNED_LESSON_ID,
    examIds: meta.examIds,
    difficulty: draft.difficulty,
    prompt: draft.prompt.trim(),
    ...(draft.contextPassage?.trim()
      ? { contextPassage: draft.contextPassage.trim() }
      : {}),
    ...(draft.imageUrl?.trim() ? { imageUrl: draft.imageUrl.trim() } : {}),
    ...(draft.imageUrl?.trim() && draft.imageCaption?.trim()
      ? { imageCaption: draft.imageCaption.trim() }
      : {}),
    points: Math.max(0.25, Math.min(20, Number(draft.points) || 1)),
    hints: {
      step1:
        draft.hintStep1.trim() ||
        'Đọc kỹ câu hỏi và xác định các dữ kiện chính của đề bài.',
      step2:
        draft.hintStep2.trim() || 'Áp dụng kiến thức hoặc công thức liên quan để giải.',
      step3:
        draft.hintStep3.trim() || 'Kiểm tra lại kết quả trước khi hoàn thành.',
    },
    rubricGuide:
      draft.explanation?.trim() ||
      draft.modelAnswer?.trim() ||
      draft.displayAnswer?.trim() ||
      draft.hintStep3.trim() ||
      'Chấm theo đáp án chuẩn của câu hỏi.',
  };

  if (draft.type === 'multiple_choice' && draft.options && draft.options.length >= 2) {
    const cleanOptions = draft.options.map((o, idx) => ({
      id: o.id.trim() || String.fromCharCode(65 + idx),
      text: o.text.trim() || `Lựa chọn ${idx + 1}`,
      ...(o.imageUrl?.trim() ? { imageUrl: o.imageUrl.trim() } : {}),
    }));
    const correctId = cleanOptions.some((o) => o.id === draft.correctOptionId)
      ? (draft.correctOptionId as string)
      : cleanOptions[0].id;
    const mc: MultipleChoiceQuestion = {
      ...base,
      type: 'multiple_choice',
      options: cleanOptions,
      correctOptionId: correctId,
      explanation: draft.explanation?.trim() || base.hints.step3,
    };
    return mc;
  }

  if (draft.type === 'multi_part_choice' && draft.statements && draft.statements.length >= 1) {
    const perStmtPts =
      Math.round((base.points / Math.max(1, draft.statements.length)) * 100) / 100 || 0.25;
    const mp: MultiPartChoiceQuestion = {
      ...base,
      type: 'multi_part_choice',
      statements: draft.statements.map((st, idx) => ({
        id: `${meta.id}_st_${idx + 1}`,
        label: st.label.trim() || `${String.fromCharCode(97 + idx)})`,
        text: st.text.trim(),
        isTrue: Boolean(st.isTrue),
        points: perStmtPts,
        explanation: st.explanation.trim() || (st.isTrue ? 'Phát biểu này đúng.' : 'Phát biểu này sai.'),
      })),
    };
    return mp;
  }

  if (
    draft.type === 'convenient_calc' &&
    ((draft.acceptedAnswers && draft.acceptedAnswers.length > 0) || draft.displayAnswer?.trim())
  ) {
    const displayAns =
      draft.displayAnswer?.trim() || draft.acceptedAnswers?.[0]?.trim() || '';
    const accepted = Array.from(
      new Set(
        [displayAns, ...(draft.acceptedAnswers ?? [])]
          .map((x) => x.trim())
          .filter(Boolean),
      ),
    );
    const calc: ConvenientCalcQuestion = {
      ...base,
      type: 'convenient_calc',
      expression: draft.expression?.trim() || base.prompt,
      steps: [
        {
          id: `${meta.id}_ans`,
          label: 'Đáp án',
          placeholder: 'Nhập kết quả...',
          acceptedAnswers: accepted,
          displayAnswer: displayAns || accepted[0],
          points: base.points,
        },
      ],
    };
    return calc;
  }

  if (draft.type === 'matching_pairs' && draft.pairs && draft.pairs.length >= 2) {
    const mp: MatchingPairsQuestion = {
      ...base,
      type: 'matching_pairs',
      instruction: 'Ghép mỗi ý ở cột A với ý tương ứng ở cột B.',
      leftColumnTitle: 'Cột A',
      rightColumnTitle: 'Cột B',
      pairs: draft.pairs.map((p, idx) => ({
        id: `${meta.id}_pair_${idx + 1}`,
        leftText: p.leftText.trim(),
        rightText: p.rightText.trim(),
      })),
    };
    return mp;
  }

  if (
    draft.type === 'sentence_order' &&
    draft.correctSentence?.trim() &&
    draft.words &&
    draft.words.length >= 2
  ) {
    const so: SentenceOrderQuestion = {
      ...base,
      type: 'sentence_order',
      instruction: 'Sắp xếp các từ/cụm từ sau thành câu đúng.',
      words: draft.words.map((w) => w.trim()).filter(Boolean),
      correctSentence: draft.correctSentence.trim(),
      ...(draft.translationHint?.trim()
        ? { translationHint: draft.translationHint.trim() }
        : {}),
    };
    return so;
  }

  const sampleAnswer = draft.modelAnswer?.trim() || base.hints.step3;
  const keywords =
    draft.keywords && draft.keywords.length > 0
      ? draft.keywords.map((k) => k.trim()).filter(Boolean)
      : sampleAnswer
          .split(/\s+/)
          .filter((w) => w.length >= 3)
          .slice(0, 5);

  const essay: EssayQuestion = {
    ...base,
    type: 'essay',
    minWords: 5,
    placeholder: 'Nhập câu trả lời hoặc bài giải của em tại đây...',
    criteria: [
      {
        id: `${meta.id}_crit_1`,
        label: 'Đúng ý trọng tâm và trình bày rõ ràng',
        keywords: keywords.length > 0 ? keywords : ['đáp án'],
        minMatches: Math.min(2, Math.max(1, keywords.length)),
        points: base.points,
        sampleDetail: sampleAnswer.slice(0, 240),
      },
    ],
    modelAnswer: sampleAnswer,
  };
  return essay;
}
