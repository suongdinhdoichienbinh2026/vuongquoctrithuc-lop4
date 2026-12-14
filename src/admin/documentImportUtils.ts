import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  AlignmentType,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';
import {
  EssayQuestion,
  ExamMeta,
  LessonMeta,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
  SubjectId,
  SubjectMeta,
  TopicMeta,
} from '../types/curriculum';
import { compressDataUrlForQuestion } from '../services/batchQuestionExtractClient';

// Configure local bundled PDF.js worker (zero external CDN dependency)
if (typeof pdfWorkerUrl === 'string' && pdfWorkerUrl.length > 0) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
}

export const TEMPLATE_START_MARKER = '=== BẮT ĐẦU DANH SÁCH CÂU HỎI ===';

export interface ExtractedCurriculumBundle {
  newTopics: TopicMeta[];
  newLessons: LessonMeta[];
  newExams: ExamMeta[];
  matchedTopicIds: string[];
  matchedLessonIds: string[];
  matchedExamIds: string[];
}

export interface ParsedImportResult {
  questions: Question[];
  warnings: string[];
  extracted: ExtractedCurriculumBundle;
}

function normalizeSearchKey(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function shortDeterministicHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).slice(0, 5);
}

function buildDeterministicSlugId(prefix: string, subjectId: string, title: string): string {
  const norm = normalizeSearchKey(title);
  const slug = norm.replace(/\s+/g, '_').slice(0, 26) || 'item';
  const hash = shortDeterministicHash(`${subjectId}:${norm}`);
  return `${prefix}_${subjectId}_${slug}_${hash}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 96);
}

function cleanFileNameToTitle(fileName: string): string {
  const withoutExt = fileName.replace(/\.(docx|doc|pdf|txt|md)$/i, '');
  return withoutExt
    .replace(/[_]+/g, ' ')
    .replace(/\s*-\s*/g, ' – ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizePrompt(raw: string): string {
  return raw
    .replace(/^\s*(?:Câu|Bài)\s*\d+\s*[:.)\-–—]?\s*/i, '')
    .replace(/^\s*Hỏi\s*[:.\-–—]?\s*/i, '')
    .replace(/^\s*[:;.\-–—]+\s*/, '')
    .replace(/\s*\(Mã đề[^)]*\)/gi, '')
    .replace(/TH Võ Văn Tần|GDPT 2018|Ma trận 10 điểm|Đề chính thức HKI|Đề thi chính thức/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function matchByIdOrTitle<T extends { id: string; title: string }>(
  rawValue: string,
  list: T[],
): T | undefined {
  const trimmed = rawValue.trim();
  if (!trimmed) return undefined;
  const exactId = list.find((item) => item.id.toLowerCase() === trimmed.toLowerCase());
  if (exactId) return exactId;

  const norm = normalizeSearchKey(trimmed);
  if (!norm) return undefined;
  const exactTitle = list.find((item) => normalizeSearchKey(item.title) === norm);
  if (exactTitle) return exactTitle;

  // Avoid false-positive fuzzy matches for very short tokens (e.g. "1", "a")
  if (norm.length < 4) return undefined;

  return list.find((item) => {
    const tNorm = normalizeSearchKey(item.title);
    if (tNorm.length < 4) return false;
    return tNorm.includes(norm) || norm.includes(tNorm);
  });
}

type PdfMatrix = [number, number, number, number, number, number];

function multiplyPdfMatrices(m1: PdfMatrix, m2: PdfMatrix): PdfMatrix {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

function transformPdfPoint(m: PdfMatrix, x: number, y: number): [number, number] {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
}

interface DetectedPdfImageRect {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

async function extractEmbeddedImagesFromPdfPage(
  page: Awaited<ReturnType<pdfjsLib.PDFDocumentProxy['getPage']>>,
  pageNum: number,
): Promise<Array<{ refId: string; dataUrl: string; x: number; y: number }>> {
  const results: Array<{ refId: string; dataUrl: string; x: number; y: number }> = [];
  if (typeof document === 'undefined') return results;

  try {
    const opList = await page.getOperatorList();
    const OPS = pdfjsLib.OPS;
    const baseViewport = page.getViewport({ scale: 1 });
    const pageW = Math.max(1, baseViewport.width);
    const pageH = Math.max(1, baseViewport.height);
    const pageArea = pageW * pageH;

    let ctm: PdfMatrix = [1, 0, 0, 1, 0, 0];
    const stack: PdfMatrix[] = [];
    const rawRects: DetectedPdfImageRect[] = [];

    for (let i = 0; i < opList.fnArray.length; i += 1) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];
      if (fn === OPS.save) {
        stack.push([...ctm]);
      } else if (fn === OPS.restore) {
        ctm = stack.pop() ?? [1, 0, 0, 1, 0, 0];
      } else if (fn === OPS.transform && Array.isArray(args) && args.length >= 6) {
        const nextM: PdfMatrix = [
          Number(args[0]) || 0,
          Number(args[1]) || 0,
          Number(args[2]) || 0,
          Number(args[3]) || 0,
          Number(args[4]) || 0,
          Number(args[5]) || 0,
        ];
        ctm = multiplyPdfMatrices(ctm, nextM);
      } else if (
        fn === OPS.paintImageXObject ||
        fn === OPS.paintInlineImageXObject ||
        fn === OPS.paintImageXObjectRepeat
      ) {
        const corners = [
          transformPdfPoint(ctm, 0, 0),
          transformPdfPoint(ctm, 1, 0),
          transformPdfPoint(ctm, 0, 1),
          transformPdfPoint(ctm, 1, 1),
        ];
        const xs = corners.map((c) => c[0]);
        const ys = corners.map((c) => c[1]);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);
        const w = maxX - minX;
        const h = maxY - minY;
        const area = w * h;

        // Ignore tiny bullets/lines (< 26pt) and full-page scanned backgrounds (> 90% of page)
        if (w >= 26 && h >= 26 && area < pageArea * 0.9) {
          rawRects.push({ minX, minY, maxX, maxY });
        }
      }
    }

    if (rawRects.length === 0) return results;

    // Deduplicate overlapping image paint calls (e.g. image + soft mask painted at identical coordinates)
    const uniqueRects: DetectedPdfImageRect[] = [];
    for (const rect of rawRects) {
      const dup = uniqueRects.some(
        (u) =>
          Math.abs(u.minX - rect.minX) < 6 &&
          Math.abs(u.minY - rect.minY) < 6 &&
          Math.abs(u.maxX - rect.maxX) < 6 &&
          Math.abs(u.maxY - rect.maxY) < 6,
      );
      if (!dup) uniqueRects.push(rect);
    }

    // Render the page once at crisp scale (clamped to <= 1700px) and crop each exact image rectangle
    const scale = Math.min(2, 1700 / Math.max(pageW, pageH));
    const renderViewport = page.getViewport({ scale });
    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = Math.max(1, Math.round(renderViewport.width));
    pageCanvas.height = Math.max(1, Math.round(renderViewport.height));
    const pageCtx = pageCanvas.getContext('2d');
    if (!pageCtx) return results;

    pageCtx.fillStyle = '#FFFFFF';
    pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
    await page.render({ canvasContext: pageCtx, viewport: renderViewport, canvas: pageCanvas }).promise;

    let imgIdx = 0;
    const vpMatrix = renderViewport.transform as PdfMatrix;
    for (const rect of uniqueRects) {
      const [vx1, vy1] = transformPdfPoint(vpMatrix, rect.minX, rect.minY);
      const [vx2, vy2] = transformPdfPoint(vpMatrix, rect.maxX, rect.maxY);
      const pad = 4;
      const sx = Math.max(0, Math.floor(Math.min(vx1, vx2)) - pad);
      const sy = Math.max(0, Math.floor(Math.min(vy1, vy2)) - pad);
      const ex = Math.min(pageCanvas.width, Math.ceil(Math.max(vx1, vx2)) + pad);
      const ey = Math.min(pageCanvas.height, Math.ceil(Math.max(vy1, vy2)) + pad);
      const cw = ex - sx;
      const ch = ey - sy;
      if (cw < 24 || ch < 24) continue;

      const cropCanvas = document.createElement('canvas');
      cropCanvas.width = cw;
      cropCanvas.height = ch;
      const cropCtx = cropCanvas.getContext('2d');
      if (!cropCtx) continue;
      cropCtx.fillStyle = '#FFFFFF';
      cropCtx.fillRect(0, 0, cw, ch);
      cropCtx.drawImage(pageCanvas, sx, sy, cw, ch, 0, 0, cw, ch);

      const compressed = await compressDataUrlForQuestion(cropCanvas.toDataURL('image/png'));
      if (compressed) {
        imgIdx += 1;
        results.push({
          refId: `PDF_IMG_${pageNum}_${imgIdx}`,
          dataUrl: compressed,
          x: rect.minX,
          // Use the visual midpoint Y so images next to or just below a question stay attached to it
          y: (rect.minY + rect.maxY) / 2,
        });
      }
    }
  } catch {
    // Non-fatal: still return extracted text even if a PDF page uses unsupported image streams
  }

  return results;
}

/**
 * Extracts readable plain text AND embedded illustrations from .docx (Word), .pdf (PDF),
 * or .txt/.md files directly in the browser, inserting [HÌNH_ẢNH: REF_ID] placeholders
 * in-place so parseStructuredQuestions attaches each image to the right question/option.
 */
export async function extractTextFromUploadedFile(
  file: File,
): Promise<{
  text: string;
  formatLabel: string;
  imageMap: Record<string, string>;
  imageCount: number;
}> {
  const lower = file.name.toLowerCase();
  const imageMap: Record<string, string> = {};

  if (lower.endsWith('.docx')) {
    const arrayBuffer = await file.arrayBuffer();
    let extractedText = '';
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
            const markerNode = doc.createTextNode(` [HÌNH_ẢNH: ${refId}] `);
            imgEl.replaceWith(markerNode);
            continue;
          }
        }
        imgEl.remove();
      }

      doc.querySelectorAll('p, div, li, tr, h1, h2, h3, h4, h5, h6, br').forEach((el) => {
        if (el.tagName === 'BR') {
          el.replaceWith(doc.createTextNode('\n'));
        } else {
          el.appendChild(doc.createTextNode('\n'));
        }
      });
      extractedText = (doc.body.textContent ?? '')
        .replace(/\r\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    } catch {
      const res = await mammoth.extractRawText({ arrayBuffer });
      extractedText = (res.value || '').replace(/\r\n/g, '\n').trim();
    }

    const imageCount = Object.keys(imageMap).length;
    return {
      text: extractedText,
      formatLabel:
        imageCount > 0 ? `Word (.docx) · ${imageCount} hình ảnh` : 'Word (.docx)',
      imageMap,
      imageCount,
    };
  }

  if (lower.endsWith('.doc')) {
    throw new Error(
      'Định dạng Word cũ (.doc) chưa hỗ trợ đọc trực tiếp trên trình duyệt. Vui lòng mở bằng Microsoft Word và chọn Lưu dưới dạng .docx hoặc .pdf, hoặc tải tệp mẫu .docx ở trên.',
    );
  }

  if (lower.endsWith('.pdf')) {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdf = await loadingTask.promise;
    const pageTexts: string[] = [];

    for (let p = 1; p <= pdf.numPages; p += 1) {
      const page = await pdf.getPage(p);
      const content = await page.getTextContent();
      const linesByY: { y: number; items: { x: number; str: string }[] }[] = [];

      for (const rawItem of content.items) {
        if (!('str' in rawItem) || typeof rawItem.str !== 'string') continue;
        const text = rawItem.str;
        if (!text.trim()) continue;
        const transform = Array.isArray(rawItem.transform) ? rawItem.transform : [1, 0, 0, 1, 0, 0];
        const x = Number(transform[4] ?? 0);
        const y = Number(transform[5] ?? 0);

        let targetLine = linesByY.find((line) => Math.abs(line.y - y) <= 4);
        if (!targetLine) {
          targetLine = { y, items: [] };
          linesByY.push(targetLine);
        }
        targetLine.items.push({ x, str: text });
      }

      // Extract embedded raster images on this PDF page and interleave them at their exact Y positions
      const pageImages = await extractEmbeddedImagesFromPdfPage(page, p);
      for (const pImg of pageImages) {
        imageMap[pImg.refId] = pImg.dataUrl;
        linesByY.push({
          y: pImg.y,
          items: [{ x: pImg.x, str: `[HÌNH_ẢNH: ${pImg.refId}]` }],
        });
      }

      linesByY.sort((a, b) => b.y - a.y);
      const pageLines = linesByY.map((line) =>
        line.items
          .sort((a, b) => a.x - b.x)
          .map((i) => i.str)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim(),
      );
      pageTexts.push(pageLines.join('\n'));
    }

    const imageCount = Object.keys(imageMap).length;
    return {
      text: pageTexts.join('\n\n').trim(),
      formatLabel:
        imageCount > 0
          ? `PDF (${pdf.numPages} trang · ${imageCount} hình ảnh)`
          : `PDF (${pdf.numPages} trang)`,
      imageMap,
      imageCount,
    };
  }

  const plain = await file.text();
  return {
    text: plain.replace(/\r\n/g, '\n').trim(),
    formatLabel: 'Văn bản (.txt)',
    imageMap,
    imageCount: 0,
  };
}

/**
 * Splits a single line containing multiple options like "A. 10   B. 20   C. 30   D. 40"
 * into separate option lines so Word/PDF layouts parse reliably.
 */
function expandInlineOptions(line: string): string[] {
  const trimmed = line.trim();
  if (!/^\*?[A-D][.)]\s+/i.test(trimmed)) return [trimmed];
  const parts = trimmed.split(/(?=\s+\*?[B-D][.)]\s+)/i).map((p) => p.trim()).filter(Boolean);
  return parts.length > 1 ? parts : [trimmed];
}

/**
 * Parses structured Vietnamese Word/PDF/Text content into linked Questions
 * supporting Multiple Choice, True/False multi-part, and Essay questions,
 * AND automatically extracts & constructs new Topics (Chuyên đề), Lessons (Bài học),
 * and Exam Sets (Bộ đề) found in document/section headings or per-question metadata.
 */
export function parseStructuredQuestions(
  rawText: string,
  ctx: {
    subjectId: SubjectId;
    defaultTopicId: string;
    defaultLessonId: string;
    defaultExamIds: string[];
    topics: TopicMeta[];
    lessons: LessonMeta[];
    exams: ExamMeta[];
    /** Automatically create new Topic/Lesson/Exam entries when names aren't in existing data */
    autoCreateStructure?: boolean;
    /** Optional uploaded file name used as fallback Exam Set title when auto-extracting */
    sourceFileName?: string;
    /** If true and no explicit exam heading/line exists, infer an exam set from sourceFileName */
    autoInferExamFromFileName?: boolean;
    /** Map of [HÌNH_ẢNH: REF_ID] placeholders extracted from Word (.docx) or PDF (.pdf) */
    imageMap?: Record<string, string>;
  },
): ParsedImportResult {
  const warnings: string[] = [];
  const emptyExtracted: ExtractedCurriculumBundle = {
    newTopics: [],
    newLessons: [],
    newExams: [],
    matchedTopicIds: [],
    matchedLessonIds: [],
    matchedExamIds: [],
  };

  if (!rawText.trim()) {
    return { questions: [], warnings, extracted: emptyExtracted };
  }

  const autoCreate = ctx.autoCreateStructure !== false;

  // Strip template instructions above start marker if present
  let body = rawText.replace(/\r\n/g, '\n');
  const markerIdx = body.indexOf(TEMPLATE_START_MARKER);
  if (markerIdx !== -1) {
    body = body.slice(markerIdx + TEMPLATE_START_MARKER.length).trim();
  }

  // Remove comment lines starting with # or //
  const cleanedLines = body
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => !l.startsWith('#') && !l.startsWith('//'));

  const subjectTopics = ctx.topics.filter((t) => t.subjectId === ctx.subjectId);
  const subjectLessons = ctx.lessons.filter((l) => l.subjectId === ctx.subjectId);
  const subjectExams = ctx.exams.filter((e) => e.subjectId === ctx.subjectId);

  const createdTopics: TopicMeta[] = [];
  const createdLessons: LessonMeta[] = [];
  const createdExams: ExamMeta[] = [];
  const matchedTopicIdSet = new Set<string>();
  const matchedLessonIdSet = new Set<string>();
  const matchedExamIdSet = new Set<string>();

  const getAllTopics = () => [...subjectTopics, ...createdTopics];
  const getAllLessons = () => [...subjectLessons, ...createdLessons];
  const getAllExams = () => [...subjectExams, ...createdExams];

  const resolveOrCreateTopic = (rawTitle: string, blockNum?: number): string | undefined => {
    const cleanTitle = rawTitle.replace(/\s+/g, ' ').trim();
    if (!cleanTitle) return undefined;

    const existing = matchByIdOrTitle(cleanTitle, getAllTopics());
    if (existing) {
      if (subjectTopics.some((t) => t.id === existing.id)) {
        matchedTopicIdSet.add(existing.id);
      }
      return existing.id;
    }

    if (!autoCreate) {
      if (blockNum) {
        warnings.push(`Khối ${blockNum}: Chưa khớp tên chuyên đề "${cleanTitle}", dùng chuyên đề mặc định.`);
      }
      return undefined;
    }

    const id = buildDeterministicSlugId('topic_imp', ctx.subjectId, cleanTitle);
    const alreadyCreated = createdTopics.find((t) => t.id === id);
    if (alreadyCreated) return alreadyCreated.id;

    const maxOrder = getAllTopics().reduce((max, t) => Math.max(max, t.order || 0), 0);
    const nextTopic: TopicMeta = {
      id,
      subjectId: ctx.subjectId,
      title: cleanTitle.slice(0, 200),
      description: `Chuyên đề được trích xuất tự động từ tài liệu nhập.`,
      order: maxOrder + 1,
    };
    createdTopics.push(nextTopic);
    return nextTopic.id;
  };

  const resolveOrCreateLesson = (
    rawTitle: string,
    parentTopicId: string,
    blockNum?: number,
  ): { lessonId: string; topicId: string } | undefined => {
    const cleanTitle = rawTitle.replace(/\s+/g, ' ').trim();
    if (!cleanTitle) return undefined;

    // Prefer exact/title match inside the parentTopicId first, then across subject
    const allLessons = getAllLessons();
    const inTopic = allLessons.filter((l) => l.topicId === parentTopicId);
    const existing = matchByIdOrTitle(cleanTitle, inTopic) ?? matchByIdOrTitle(cleanTitle, allLessons);

    if (existing) {
      if (subjectLessons.some((l) => l.id === existing.id)) {
        matchedLessonIdSet.add(existing.id);
      }
      return { lessonId: existing.id, topicId: existing.topicId };
    }

    if (!autoCreate) {
      if (blockNum) {
        warnings.push(`Khối ${blockNum}: Chưa khớp tên bài học "${cleanTitle}", dùng bài học mặc định.`);
      }
      return undefined;
    }

    const id = buildDeterministicSlugId('lesson_imp', ctx.subjectId, `${parentTopicId}_${cleanTitle}`);
    const alreadyCreated = createdLessons.find((l) => l.id === id);
    if (alreadyCreated) {
      return { lessonId: alreadyCreated.id, topicId: alreadyCreated.topicId };
    }

    const maxOrder = allLessons
      .filter((l) => l.topicId === parentTopicId)
      .reduce((max, l) => Math.max(max, l.order || 0), 0);

    const nextLesson: LessonMeta = {
      id,
      subjectId: ctx.subjectId,
      topicId: parentTopicId,
      title: cleanTitle.slice(0, 200),
      summary: `Bài học được trích xuất tự động từ tài liệu nhập.`,
      estimatedMinutes: 15,
      order: maxOrder + 1,
    };
    createdLessons.push(nextLesson);
    return { lessonId: nextLesson.id, topicId: nextLesson.topicId };
  };

  const resolveOrCreateExam = (
    rawTitle: string,
    durationMinutes: number,
    blockNum?: number,
  ): string | undefined => {
    const cleanTitle = rawTitle.replace(/\s+/g, ' ').trim();
    if (!cleanTitle) return undefined;

    const existing = matchByIdOrTitle(cleanTitle, getAllExams());
    if (existing) {
      if (subjectExams.some((e) => e.id === existing.id)) {
        matchedExamIdSet.add(existing.id);
      }
      return existing.id;
    }

    if (!autoCreate) {
      if (blockNum) {
        warnings.push(`Khối ${blockNum}: Không tìm thấy bộ đề "${cleanTitle}".`);
      }
      return undefined;
    }

    const id = buildDeterministicSlugId('exam_imp', ctx.subjectId, cleanTitle);
    const alreadyCreated = createdExams.find((e) => e.id === id);
    if (alreadyCreated) return alreadyCreated.id;

    const codeMatch = cleanTitle.match(/(?:Đề\s*(?:số)?|Mã\s*đề)\s*0*(\d+[A-Z]?)/i);
    const code = codeMatch
      ? `DE-${codeMatch[1].toUpperCase().padStart(2, '0')}`
      : `DE-${String(getAllExams().length + 1).padStart(2, '0')}`;

    const nextExam: ExamMeta = {
      id,
      subjectId: ctx.subjectId,
      code,
      title: cleanTitle.slice(0, 180),
      durationMinutes: Math.max(5, Math.min(180, durationMinutes || 40)),
      description: 'Bộ đề được trích xuất tự động từ tài liệu Word/PDF.',
      difficulty: 'co_ban',
    };
    createdExams.push(nextExam);
    return nextExam.id;
  };

  const ensureLessonForTopic = (topicId: string, preferredLessonId?: string): string => {
    const allLessons = getAllLessons();
    if (preferredLessonId) {
      const pref = allLessons.find((l) => l.id === preferredLessonId);
      if (pref && pref.topicId === topicId) return pref.id;
    }
    const existingInTopic = allLessons.find((l) => l.topicId === topicId);
    if (existingInTopic) return existingInTopic.id;

    // If this is a newly created topic with no lesson yet, auto-create a matching lesson under it
    const newTopic = createdTopics.find((t) => t.id === topicId);
    if (newTopic && autoCreate) {
      const created = resolveOrCreateLesson(`Bài 1: ${newTopic.title}`, topicId);
      if (created) return created.lessonId;
    }
    return ctx.defaultLessonId || subjectLessons[0]?.id || `${ctx.subjectId}_lesson_1`;
  };

  // Helper regexes to identify standalone section/document headings before/between questions
  const isExamHeadingLine = (line: string): boolean => {
    if (/^(?:ĐÁP\s*ÁN|HƯỚNG\s*DẪN\s*CHẤM|BẢNG\s*ĐÁP\s*ÁN)/i.test(line)) return false;
    return (
      /^Bộ\s*đề\s*:\s*.+/i.test(line) ||
      /^(?:ĐỀ\s*(?:SỐ|KIỂM\s*TRA|THI|ÔN\s*TẬP|MINH\s*HỌA|CHÍNH\s*THỨC|LUYỆN\s*TẬP)(?:\s|[:.\-–—]|$).{0,140})$/i.test(line) ||
      /^MÃ\s*ĐỀ\s*[:.\-–—]?\s*[A-Z0-9-]+/i.test(line)
    );
  };

  const isTopicHeadingLine = (line: string): boolean =>
    /^(?:Chuyên\s*đề|Chủ\s*đề|Chương)\s*(?:\d+|[IVX]+)?\s*[:.\-–—]\s*.+/i.test(line);

  const isExplicitLessonHeadingLine = (line: string): boolean =>
    /^Bài\s*học\s*:\s*.+/i.test(line);

  const isDurationLine = (line: string): boolean =>
    /^(?:Thời\s*gian(?:\s*làm\s*bài)?)\s*[:.\-–—]?\s*\d{1,3}\s*phút/i.test(line);

  const isQuestionStart = (line: string) =>
    /^(?:Câu\s*\d+\s*[:.)]|Bài\s*\d+\s*[:.)]|Hỏi\s*:)/i.test(line);

  // Split cleaned lines into logical blocks, keeping section headings separated from questions
  const blocks: string[][] = [];
  let current: string[] = [];

  for (const line of cleanedLines) {
    if (!line) {
      if (current.length > 0) {
        blocks.push(current);
        current = [];
      }
      continue;
    }

    const startsNewQuestion = isQuestionStart(line);
    const isStandaloneExamOrDuration = isExamHeadingLine(line) || isDurationLine(line);

    // If we're currently inside a question block, keep `Chuyên đề:`, `Bài học:`, `Bộ đề:`
    // attached to that question block unless it's a top-level `ĐỀ SỐ ...` / `MÃ ĐỀ ...` divider!
    const inQuestionBlock = current.length > 0 && isQuestionStart(current[0]);
    const isTopLevelExamDivider =
      !line.toLowerCase().startsWith('bộ đề:') && isStandaloneExamOrDuration;

    if (startsNewQuestion && current.length > 0) {
      blocks.push(current);
      current = [line];
    } else if (isTopLevelExamDivider && current.length > 0) {
      blocks.push(current);
      blocks.push([line]);
      current = [];
    } else if (!inQuestionBlock && (isTopicHeadingLine(line) || isExplicitLessonHeadingLine(line) || isExamHeadingLine(line) || isDurationLine(line))) {
      if (current.length > 0) {
        blocks.push(current);
        current = [];
      }
      blocks.push([line]);
    } else {
      current.push(line);
    }
  }
  if (current.length > 0) {
    blocks.push(current);
  }

  // Coalesce orphaned image-only blocks or blank-line-separated option/answer continuations
  // back into their owning question block (very common in Word .docx & PDF exports).
  const isImageOnlyBlock = (blk: string[]) =>
    blk.length > 0 &&
    blk.every((l) => l.replace(/\[HÌNH_ẢNH:\s*[A-Z0-9_]+\s*\]/gi, '').trim() === '');
  const isQuestionContinuationBlock = (blk: string[]) =>
    blk.length > 0 &&
    !isQuestionStart(blk[0]) &&
    (isImageOnlyBlock(blk) ||
      /^(\*)?\s*[A-D]\s*[.)]\s*/i.test(blk[0]) ||
      /^(?:Ý\s*)?[a-d][).:]\s*.+\[(Đúng|Dung|Đ|Sai|S)\]\s*$/i.test(blk[0]) ||
      /^(?:Đáp\s*án|Đáp\s*án\s*mẫu|Hướng\s*dẫn\s*chấm|Gợi\s*ý\s*[1-3]|Lời\s*giải|Giải|Chú\s*thích\s*(?:ảnh|hình))\s*:/i.test(
        blk[0],
      ));

  const mergedBlocks: string[][] = [];
  let pendingLeadingImageLines: string[] = [];
  for (const blk of blocks) {
    const prev = mergedBlocks[mergedBlocks.length - 1];
    if (
      prev &&
      isQuestionStart(prev[0]) &&
      isQuestionContinuationBlock(blk)
    ) {
      prev.push(...blk);
      continue;
    }
    if (isImageOnlyBlock(blk)) {
      if (prev && !isExamHeadingLine(prev[0]) && !isTopicHeadingLine(prev[0])) {
        prev.push(...blk);
      } else {
        pendingLeadingImageLines.push(...blk);
      }
      continue;
    }
    if (pendingLeadingImageLines.length > 0 && isQuestionStart(blk[0])) {
      mergedBlocks.push([...blk, ...pendingLeadingImageLines]);
      pendingLeadingImageLines = [];
      continue;
    }
    mergedBlocks.push(blk);
  }
  blocks.length = 0;
  blocks.push(...mergedBlocks);

  // Active document/section context propagated down to subsequent questions
  let sectionTopicId: string | undefined;
  let sectionLessonId: string | undefined;
  let sectionExamId: string | undefined;
  let sectionDurationMinutes = 40;
  let sawAnyExplicitExamDirective = false;

  const questions: Question[] = [];
  const baseStamp = Date.now();

  blocks.forEach((rawLines, blockIdx) => {
    const lines = rawLines.flatMap(expandInlineOptions).filter(Boolean);
    if (lines.length === 0) return;

    // 1. Check if this entire block is a standalone document/section header (not a question!)
    const hasQuestionContent = lines.some(
      (l) =>
        /^(?:Câu\s*\d+\s*[:.)]|Hỏi\s*:)/i.test(l) ||
        /^(\*)?\s*[A-D]\s*[.)]\s+/i.test(l) ||
        /^(?:Ý\s*)?[a-d][).:]\s*.+\[(Đúng|Dung|Đ|Sai|S)\]\s*$/i.test(l) ||
        /^(?:Đáp\s*án|Đáp\s*án\s*mẫu|Loại|Dạng)\s*:/i.test(l),
    );

    if (!hasQuestionContent) {
      let consumedAsHeader = false;
      for (const hLine of lines) {
        const durMatch = hLine.match(/Thời\s*gian(?:\s*làm\s*bài)?\s*[:.\-–—]?\s*(\d{1,3})\s*phút/i);
        if (durMatch) {
          sectionDurationMinutes = Math.max(5, Math.min(180, Number(durMatch[1]) || 40));
          if (sectionExamId) {
            const ex = createdExams.find((e) => e.id === sectionExamId);
            if (ex) ex.durationMinutes = sectionDurationMinutes;
          }
          consumedAsHeader = true;
          continue;
        }

        if (isExamHeadingLine(hLine)) {
          const val = hLine.replace(/^Bộ\s*đề\s*:\s*/i, '').trim();
          const normVal = normalizeSearchKey(val);
          sawAnyExplicitExamDirective = true;
          if (!val || normVal === 'khong' || normVal === 'trong' || normVal === 'none' || normVal === 'khong gan') {
            sectionExamId = undefined;
          } else {
            const exId = resolveOrCreateExam(val, sectionDurationMinutes, blockIdx + 1);
            if (exId) sectionExamId = exId;
          }
          consumedAsHeader = true;
          continue;
        }

        if (isTopicHeadingLine(hLine)) {
          // If line is "Chuyên đề: X", extract X; if "Chuyên đề 6: X" / "Chương 2: X", keep full title
          const isPlainPrefix = /^(?:Chuyên\s*đề|Chủ\s*đề)\s*:\s*/i.test(hLine);
          const title = isPlainPrefix
            ? hLine.replace(/^(?:Chuyên\s*đề|Chủ\s*đề)\s*:\s*/i, '').trim()
            : hLine.trim();
          const tId = resolveOrCreateTopic(title, blockIdx + 1);
          if (tId) {
            sectionTopicId = tId;
            sectionLessonId = undefined;
          }
          consumedAsHeader = true;
          continue;
        }

        if (isExplicitLessonHeadingLine(hLine)) {
          const title = hLine.replace(/^Bài\s*học\s*:\s*/i, '').trim();
          const parentTopic =
            sectionTopicId || ctx.defaultTopicId || subjectTopics[0]?.id || `${ctx.subjectId}_topic_1`;
          const res = resolveOrCreateLesson(title, parentTopic, blockIdx + 1);
          if (res) {
            sectionLessonId = res.lessonId;
            sectionTopicId = res.topicId;
          }
          consumedAsHeader = true;
          continue;
        }

        // Pure 1-line "Bài 12: Tên bài học" heading (no options/answers in block)
        if (lines.length === 1 && /^Bài\s*\d+\s*[:.\-–—]\s*.{3,120}$/i.test(hLine) && !/[?？]$/.test(hLine)) {
          const parentTopic =
            sectionTopicId || ctx.defaultTopicId || subjectTopics[0]?.id || `${ctx.subjectId}_topic_1`;
          const res = resolveOrCreateLesson(hLine.trim(), parentTopic, blockIdx + 1);
          if (res) {
            sectionLessonId = res.lessonId;
            sectionTopicId = res.topicId;
          }
          consumedAsHeader = true;
          continue;
        }
      }
      if (consumedAsHeader) return;
    }

    // 2. Parse Question Block
    const promptParts: string[] = [];
    let topicId =
      sectionTopicId || ctx.defaultTopicId || subjectTopics[0]?.id || `${ctx.subjectId}_topic_1`;
    let lessonId =
      sectionLessonId || ctx.defaultLessonId || subjectLessons[0]?.id || `${ctx.subjectId}_lesson_1`;
    let hasExplicitTopicLine = false;
    let hasExplicitLessonLine = false;
    let examIds: string[] = sectionExamId
      ? Array.from(new Set([...ctx.defaultExamIds, sectionExamId]))
      : [...ctx.defaultExamIds];
    let explicitKind: 'multiple_choice' | 'essay' | 'multi_part_choice' | null = null;
    let points = 1;
    let answerLetter = '';
    let step1 = '';
    let step2 = '';
    let step3 = '';
    let modelAnswer = '';
    let rubricGuide = '';
    let questionImageUrl = '';
    let questionImageCaption = '';

    const imageRefRegex = /\[HÌNH_ẢNH:\s*([A-Z0-9_]+)\s*\]/gi;
    const extractImageRefs = (textLine: string): { cleaned: string; urls: string[] } => {
      const urls: string[] = [];
      const cleaned = textLine
        .replace(imageRefRegex, (_full, refId: string) => {
          const resolved = ctx.imageMap?.[refId.trim()];
          if (resolved) urls.push(resolved);
          return '';
        })
        .replace(/\s+/g, ' ')
        .trim();
      return { cleaned, urls };
    };

    const rawOptions: { letter: string; text: string; starred: boolean; imageUrl?: string }[] = [];
    const rawStatements: { label: string; text: string; isTrue: boolean }[] = [];

    for (const line of lines) {
      if (/^(?:Hình\s*ảnh|Ảnh\s*minh\s*họa|Ảnh)\s*:/i.test(line)) {
        const val = line.replace(/^(?:Hình\s*ảnh|Ảnh\s*minh\s*họa|Ảnh)\s*:\s*/i, '').trim();
        const { urls } = extractImageRefs(val);
        if (urls[0]) {
          questionImageUrl = urls[0];
        } else if (ctx.imageMap?.[val]) {
          questionImageUrl = ctx.imageMap[val];
        } else if (/^(https?:\/\/|data:image\/|\/)/i.test(val)) {
          questionImageUrl = val;
        }
        continue;
      }

      if (/^Chú\s*thích\s*(?:ảnh|hình)\s*:/i.test(line)) {
        questionImageCaption = line.replace(/^Chú\s*thích\s*(?:ảnh|hình)\s*:\s*/i, '').trim();
        continue;
      }

      if (/^(?:Chuyên\s*đề|Chủ\s*đề|Chương)\s*:/i.test(line)) {
        const val = line.replace(/^(?:Chuyên\s*đề|Chủ\s*đề|Chương)\s*:\s*/i, '').trim();
        const resolved = resolveOrCreateTopic(val, blockIdx + 1);
        if (resolved) {
          topicId = resolved;
          hasExplicitTopicLine = true;
        }
        continue;
      }

      if (/^Bài\s*học\s*:/i.test(line)) {
        const val = line.replace(/^Bài\s*học\s*:\s*/i, '').trim();
        const resolved = resolveOrCreateLesson(val, topicId, blockIdx + 1);
        if (resolved) {
          lessonId = resolved.lessonId;
          topicId = resolved.topicId;
          hasExplicitLessonLine = true;
        }
        continue;
      }

      if (/^Bộ\s*đề\s*:/i.test(line)) {
        sawAnyExplicitExamDirective = true;
        const val = line.replace(/^Bộ\s*đề\s*:\s*/i, '').trim();
        const norm = normalizeSearchKey(val);
        if (!val || norm === 'khong' || norm === 'trong' || norm === 'none' || norm === 'khong gan') {
          examIds = [];
        } else {
          const tokens = val.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
          const matchedIds: string[] = [];
          for (const tk of tokens) {
            const exId = resolveOrCreateExam(tk, sectionDurationMinutes, blockIdx + 1);
            if (exId) matchedIds.push(exId);
          }
          examIds = Array.from(new Set(matchedIds));
        }
        continue;
      }

      if (/^(?:Loại|Dạng\s*bài|Dạng)\s*:/i.test(line)) {
        const val = normalizeSearchKey(line.replace(/^(?:Loại|Dạng\s*bài|Dạng)\s*:\s*/i, ''));
        if (val.includes('tu luan') || val.includes('essay')) explicitKind = 'essay';
        else if (val.includes('dung') && val.includes('sai')) explicitKind = 'multi_part_choice';
        else explicitKind = 'multiple_choice';
        continue;
      }

      if (/^Điểm\s*:/i.test(line)) {
        const num = Number(line.replace(/^Điểm\s*:\s*/i, '').replace(',', '.').replace(/[^0-9.]/g, ''));
        if (Number.isFinite(num) && num >= 0.25 && num <= 10) {
          points = num;
        }
        continue;
      }

      if (/^Đáp\s*án\s*mẫu\s*:/i.test(line)) {
        modelAnswer = line.replace(/^Đáp\s*án\s*mẫu\s*:\s*/i, '').trim();
        continue;
      }

      if (/^Đáp\s*án\s*:/i.test(line)) {
        const val = line.replace(/^Đáp\s*án\s*:\s*/i, '').trim();
        const letterMatch = val.match(/^([A-D])\b/i);
        if (letterMatch) {
          answerLetter = letterMatch[1].toLowerCase();
        } else if (val) {
          modelAnswer = val;
        }
        continue;
      }

      if (/^Hướng\s*dẫn\s*chấm\s*:/i.test(line)) {
        rubricGuide = line.replace(/^Hướng\s*dẫn\s*chấm\s*:\s*/i, '').trim();
        continue;
      }

      if (/^Gợi\s*ý\s*1\s*:/i.test(line)) {
        step1 = line.replace(/^Gợi\s*ý\s*1\s*:\s*/i, '').trim();
        continue;
      }

      if (/^Gợi\s*ý\s*2\s*:/i.test(line)) {
        step2 = line.replace(/^Gợi\s*ý\s*2\s*:\s*/i, '').trim();
        continue;
      }

      if (/^(?:Lời\s*giải|Giải|Gợi\s*ý\s*3)\s*:/i.test(line)) {
        step3 = line.replace(/^(?:Lời\s*giải|Giải|Gợi\s*ý\s*3)\s*:\s*/i, '').trim();
        continue;
      }

      // True/False statement pattern: "a) Nội dung [Đúng]" or "Ý a: Nội dung [Sai]"
      const tfMatch = line.match(/^(?:Ý\s*)?([a-d])[).:]\s*(.+?)\s*\[(Đúng|Dung|Đ|Sai|S)\]\s*$/i);
      if (tfMatch) {
        const label = tfMatch[1].toLowerCase();
        const { cleaned, urls } = extractImageRefs(tfMatch[2].trim());
        if (!questionImageUrl && urls[0]) questionImageUrl = urls[0];
        const flag = normalizeSearchKey(tfMatch[3]);
        const isTrue = flag === 'dung' || flag === 'd';
        rawStatements.push({ label, text: cleaned || tfMatch[2].trim(), isTrue });
        continue;
      }

      // Multiple-choice option: "*A. ...", "A. ...*", "B) ..." (also supports pure picture options like "A. [HÌNH_ẢNH: ...]")
      const optMatch = line.match(/^(\*)?\s*([A-D])\s*[.)]\s*(.+)$/i);
      if (optMatch) {
        const leadStar = Boolean(optMatch[1]);
        const letter = optMatch[2].toLowerCase();
        let rawOptText = optMatch[3].trim();
        const trailStar = rawOptText.endsWith('*');
        if (trailStar) rawOptText = rawOptText.slice(0, -1).trim();
        const { cleaned, urls } = extractImageRefs(rawOptText);
        rawOptions.push({
          letter,
          text: cleaned || `Hình ${letter.toUpperCase()}`,
          starred: leadStar || trailStar,
          ...(urls[0] ? { imageUrl: urls[0] } : {}),
        });
        continue;
      }

      // Standalone image placeholder line: attach to last picture-less option if options already started and empty, else to main question
      const { cleaned: cleanedPromptLine, urls: lineUrls } = extractImageRefs(line);
      if (lineUrls.length > 0 && !cleanedPromptLine) {
        const lastOpt = rawOptions[rawOptions.length - 1];
        if (lastOpt && !lastOpt.imageUrl && rawOptions.length > 0) {
          lastOpt.imageUrl = lineUrls[0];
        } else if (!questionImageUrl) {
          questionImageUrl = lineUrls[0];
        }
        continue;
      }
      if (lineUrls.length > 0 && !questionImageUrl) {
        questionImageUrl = lineUrls[0];
      }
      if (cleanedPromptLine) {
        promptParts.push(cleanedPromptLine);
      }
    }

    const prompt = sanitizePrompt(promptParts.join(' '));
    if (!prompt) {
      return;
    }

    const resolvedKind =
      explicitKind ??
      (rawStatements.length >= 2
        ? 'multi_part_choice'
        : rawOptions.length >= 2
          ? 'multiple_choice'
          : modelAnswer || rubricGuide || step3
            ? 'essay'
            : null);

    if (!resolvedKind) {
      warnings.push(
        `Khối ${blockIdx + 1} ("${prompt.slice(0, 40)}..."): Không nhận diện được phương án A/B/C/D hoặc đáp án mẫu tự luận.`,
      );
      return;
    }

    // Ensure relational consistency: only force a lesson when an actual topic is selected
    const topicIsUnassigned = !topicId || topicId === 'unassigned_topic';
    if (topicIsUnassigned) {
      if (!hasExplicitLessonLine) {
        lessonId = 'unassigned_lesson';
      }
    } else if (hasExplicitTopicLine && !hasExplicitLessonLine) {
      lessonId = ensureLessonForTopic(topicId, lessonId);
    } else if (!hasExplicitLessonLine && lessonId && lessonId !== 'unassigned_lesson') {
      lessonId = ensureLessonForTopic(topicId, lessonId);
    }

    const qId = `imp_${ctx.subjectId}_${baseStamp}_${blockIdx + 1}`;
    const imageFields = questionImageUrl
      ? {
          imageUrl: questionImageUrl,
          ...(questionImageCaption ? { imageCaption: questionImageCaption } : {}),
        }
      : {};

    if (resolvedKind === 'multiple_choice') {
      if (rawOptions.length < 2) {
        warnings.push(`Khối ${blockIdx + 1}: Câu trắc nghiệm cần tối thiểu 2 phương án A, B.`);
        return;
      }
      const options = rawOptions.map((o, idx) => ({
        id: o.letter || ['a', 'b', 'c', 'd'][idx] || `opt_${idx}`,
        text: o.text,
        ...(o.imageUrl ? { imageUrl: o.imageUrl } : {}),
      }));
      const starredOpt = rawOptions.find((o) => o.starred);
      const correctOptionId =
        (answerLetter && options.some((o) => o.id === answerLetter) ? answerLetter : '') ||
        starredOpt?.letter ||
        options[0].id;

      if (!answerLetter && !starredOpt) {
        warnings.push(
          `Khối ${blockIdx + 1}: Chưa đánh dấu đáp án đúng (* hoặc dòng "Đáp án:"), tạm chọn phương án ${correctOptionId.toUpperCase()}.`,
        );
      }

      const mc: MultipleChoiceQuestion = {
        id: qId,
        subjectId: ctx.subjectId,
        topicId,
        lessonId,
        examIds,
        type: 'multiple_choice',
        difficulty: 'co_ban',
        points,
        prompt,
        ...imageFields,
        options,
        correctOptionId,
        explanation: step3 || 'Đối chiếu với kiến thức bài học để chọn phương án chính xác.',
        rubricGuide: rubricGuide || `Chọn đúng đáp án được ${points} điểm.`,
        hints: {
          step1: step1 || 'Đọc kỹ câu hỏi và xác định từ khóa trọng tâm.',
          step2: step2 || 'So sánh từng phương án A, B, C, D với kiến thức trong bài học.',
          step3: step3 || `Đáp án đúng là phương án ${correctOptionId.toUpperCase()}.`,
        },
      };
      questions.push(mc);
      return;
    }

    if (resolvedKind === 'multi_part_choice') {
      if (rawStatements.length < 2) {
        warnings.push(`Khối ${blockIdx + 1}: Câu Đúng/Sai cần ít nhất 2 ý có đánh dấu [Đúng] hoặc [Sai].`);
        return;
      }
      const perPts = Math.round((points / rawStatements.length) * 100) / 100;
      const mp: MultiPartChoiceQuestion = {
        id: qId,
        subjectId: ctx.subjectId,
        topicId,
        lessonId,
        examIds,
        type: 'multi_part_choice',
        difficulty: 'co_ban',
        points,
        prompt,
        ...imageFields,
        statements: rawStatements.map((s, sIdx) => ({
          id: `${qId}_st_${sIdx + 1}`,
          label: `${s.label})`,
          text: s.text,
          isTrue: s.isTrue,
          points: perPts,
          explanation: s.isTrue ? 'Phát biểu này đúng theo kiến thức bài học.' : 'Phát biểu này chưa chính xác.',
        })),
        rubricGuide: rubricGuide || `Mỗi ý xác định đúng được ${perPts} điểm.`,
        hints: {
          step1: step1 || 'Đọc cẩn thận từng phát biểu a, b, c, d.',
          step2: step2 || 'Kiểm tra tính chính xác của từng chi tiết so với nội dung bài học.',
          step3:
            step3 ||
            rawStatements
              .map((s) => `${s.label}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
              .join('; '),
        },
      };
      questions.push(mp);
      return;
    }

    // Essay question
    const sample = modelAnswer || step3 || 'Học sinh trình bày đầy đủ ý chính rõ ràng, mạch lạc.';
    const essay: EssayQuestion = {
      id: qId,
      subjectId: ctx.subjectId,
      topicId,
      lessonId,
      examIds,
      type: 'essay',
      difficulty: 'van_dung',
      points,
      prompt,
      ...imageFields,
      minWords: 8,
      placeholder: 'Nhập câu trả lời hoặc bài làm của em vào đây...',
      criteria: [
        {
          id: `${qId}_crit_1`,
          label: 'Trình bày đúng nội dung trọng tâm',
          keywords: sample
            .split(/\s+/)
            .map((w) => w.replace(/[.,;:!?()]/g, ''))
            .filter((w) => w.length >= 4)
            .slice(0, 6),
          minMatches: 2,
          points,
          sampleDetail: sample,
        },
      ],
      modelAnswer: sample,
      rubricGuide: rubricGuide || `Trình bày đầy đủ, chính xác đạt ${points} điểm.`,
      hints: {
        step1: step1 || 'Xác định yêu cầu chính của đề bài tự luận.',
        step2: step2 || 'Lập dàn ý ngắn gọn trước khi viết câu trả lời hoàn chỉnh.',
        step3: step3 || sample,
      },
    };
    questions.push(essay);
  });

  // 3. Optional fallback: if file uploaded with auto-extract enabled and NO explicit exam heading/line was found,
  // infer a clean Exam Set from the file name (skipping template files Mau_Cau_Hoi_*)
  if (
    autoCreate &&
    ctx.autoInferExamFromFileName &&
    ctx.sourceFileName &&
    questions.length > 0 &&
    !sawAnyExplicitExamDirective &&
    createdExams.length === 0 &&
    ctx.defaultExamIds.length === 0 &&
    !/^mau[_\s-]*cau[_\s-]*hoi/i.test(ctx.sourceFileName)
  ) {
    const inferredTitle = cleanFileNameToTitle(ctx.sourceFileName);
    if (inferredTitle.length >= 3) {
      const inferredExamId = resolveOrCreateExam(inferredTitle, sectionDurationMinutes);
      if (inferredExamId) {
        for (const q of questions) {
          if (q.examIds.length === 0) {
            q.examIds = [inferredExamId];
          }
        }
      }
    }
  }

  // 4. Prune unused extracted Topics/Lessons/Exams (only keep those referenced by at least 1 question)
  const usedTopicIds = new Set(questions.map((q) => q.topicId));
  const usedLessonIds = new Set(questions.map((q) => q.lessonId));
  const usedExamIds = new Set(questions.flatMap((q) => q.examIds));

  // Also keep any topic referenced by a used new lesson
  const finalNewLessons = createdLessons.filter((l) => usedLessonIds.has(l.id));
  finalNewLessons.forEach((l) => usedTopicIds.add(l.topicId));
  const finalNewTopics = createdTopics.filter((t) => usedTopicIds.has(t.id));
  const finalNewExams = createdExams.filter((e) => usedExamIds.has(e.id));

  return {
    questions,
    warnings,
    extracted: {
      newTopics: finalNewTopics,
      newLessons: finalNewLessons,
      newExams: finalNewExams,
      matchedTopicIds: Array.from(matchedTopicIdSet),
      matchedLessonIds: Array.from(matchedLessonIdSet),
      matchedExamIds: Array.from(matchedExamIdSet),
    },
  };
}

interface SubjectSampleSet {
  q1Prompt: string;
  q1Opts: [string, string, string, string];
  q1Ans: 'A' | 'B' | 'C' | 'D';
  q1Sol: string;
  q2Prompt: string;
  q2Opts: [string, string, string, string];
  q2Ans: 'A' | 'B' | 'C' | 'D';
  q2Sol: string;
  q3Prompt: string;
  q3Model: string;
  q4Prompt: string;
  q4Statements: [
    { text: string; isTrue: boolean },
    { text: string; isTrue: boolean },
  ];
}

function getSubjectSamples(subject: SubjectMeta): SubjectSampleSet {
  switch (subject.id) {
    case 'toan':
      return {
        q1Prompt: 'Giá trị của chữ số 7 trong số 572 418 là bao nhiêu?',
        q1Opts: ['7 000', '70 000', '700 000', '700'],
        q1Ans: 'B',
        q1Sol: 'Chữ số 7 nằm ở hàng chục nghìn nên có giá trị là 70 000.',
        q2Prompt: 'Góc tù là góc có số đo như thế nào so với góc vuông?',
        q2Opts: [
          'Bé hơn góc vuông',
          'Bằng góc vuông',
          'Lớn hơn góc vuông và bé hơn góc bẹt',
          'Bằng hai lần góc vuông',
        ],
        q2Ans: 'C',
        q2Sol: 'Góc tù lớn hơn góc vuông (90 độ) và bé hơn góc bẹt (180 độ).',
        q3Prompt:
          'Một thư viện có 245 quyển sách Toán và nhiều hơn sách Tiếng Việt 38 quyển. Hỏi thư viện có tất cả bao nhiêu quyển sách của cả hai môn?',
        q3Model:
          'Số quyển sách Tiếng Việt là: 245 - 38 = 207 (quyển). Tổng số quyển sách cả hai môn là: 245 + 207 = 452 (quyển). Đáp số: 452 quyển sách.',
        q4Prompt: 'Xác định tính Đúng hoặc Sai cho mỗi nhận định sau về đơn vị đo khối lượng:',
        q4Statements: [
          { text: '1 tấn bằng 1 000 ki-lô-gam', isTrue: true },
          { text: '2 yến bằng 200 ki-lô-gam', isTrue: false },
        ],
      };
    case 'tieng_viet':
      return {
        q1Prompt: 'Từ nào sau đây là động từ chỉ hoạt động?',
        q1Opts: ['Xanh biếc', 'Chạy nhảy', 'Bàn ghế', 'Rực rỡ'],
        q1Ans: 'B',
        q1Sol: '"Chạy nhảy" chỉ hoạt động của người/vật nên là động từ.',
        q2Prompt: 'Biện pháp nghệ thuật nhân hóa trong câu "Chị gió dạo chơi trên cánh đồng" giúp sự vật trở nên như thế nào?',
        q2Opts: [
          'Gần gũi, sinh động như con người',
          'Khó hiểu hơn',
          'Không thay đổi ý nghĩa',
          'Chỉ dùng để đặt câu hỏi',
        ],
        q2Ans: 'A',
        q2Sol: 'Gọi gió là "chị" và tả hành động "dạo chơi" giúp hình ảnh thiên nhiên gần gũi, sinh động.',
        q3Prompt: 'Viết 3 đến 4 câu nêu cảm nghĩ của em về một người bạn thân ở lớp.',
        q3Model:
          'Ở lớp em có một người bạn rất thân tên là Minh. Bạn ấy luôn vui vẻ, chăm học và sẵn sàng giúp đỡ bạn bè mỗi khi gặp bài khó. Em rất quý mến Minh và mong hai đứa sẽ luôn là bạn tốt của nhau.',
        q4Prompt: 'Xác định tính Đúng hoặc Sai cho mỗi nhận định sau về từ loại Tiếng Việt:',
        q4Statements: [
          { text: 'Danh từ là những từ chỉ sự vật (người, vật, hiện tượng tự nhiên, thời gian)', isTrue: true },
          { text: 'Từ "rực rỡ" là động từ chỉ trạng thái', isTrue: false },
        ],
      };
    case 'khoa_hoc':
      return {
        q1Prompt: 'Nước tồn tại ở những thể nào trong tự nhiên?',
        q1Opts: [
          'Chỉ có thể lỏng',
          'Thể lỏng và thể khí',
          'Thể rắn, thể lỏng và thể khí',
          'Chỉ có thể rắn và thể lỏng',
        ],
        q1Ans: 'C',
        q1Sol: 'Nước có thể tồn tại ở cả 3 thể: rắn (nước đá), lỏng (nước thường), khí (hơi nước).',
        q2Prompt: 'Vật nào sau đây cho ánh sáng truyền qua hoàn toàn?',
        q2Opts: ['Tấm gỗ dày', 'Tấm kính trong suốt', 'Quyển vở bìa cứng', 'Bức tường gạch'],
        q2Ans: 'B',
        q2Sol: 'Tấm kính trong suốt là vật cho ánh sáng truyền qua gần như hoàn toàn.',
        q3Prompt: 'Hãy nêu 3 việc làm cụ thể em có thể thực hiện để tiết kiệm nước sạch hằng ngày.',
        q3Model:
          'Khóa vòi nước ngay khi đang đánh răng hoặc xà phòng tay; kiểm tra và báo người lớn sửa ngay vòi nước bị rò rỉ; tận dụng nước vo gạo để tưới cây cảnh.',
        q4Prompt: 'Xác định tính Đúng hoặc Sai cho các nhận định sau về không khí và ánh sáng:',
        q4Statements: [
          { text: 'Không khí trong suốt, không màu, không mùi và không vị', isTrue: true },
          { text: 'Âm thanh không thể truyền qua chất lỏng hoặc chất rắn', isTrue: false },
        ],
      };
    case 'lich_su_dia_li':
      return {
        q1Prompt: 'Lễ giỗ Tổ Hùng Vương hằng năm được tổ chức vào ngày nào theo Âm lịch?',
        q1Opts: ['Ngày mùng 1 tháng 1', 'Ngày mùng 10 tháng 3', 'Ngày 15 tháng 8', 'Ngày mùng 5 tháng 5'],
        q1Ans: 'B',
        q1Sol: 'Lễ giỗ Tổ Hùng Vương diễn ra vào ngày mùng 10 tháng 3 Âm lịch hằng năm tại Đền Hùng (Phú Thọ).',
        q2Prompt: 'Văn Miếu – Quốc Tử Giám ở Hà Nội gắn liền với truyền thống quý báu nào của dân tộc ta?',
        q2Opts: ['Truyền thống đánh bắt xa bờ', 'Truyền thống hiếu học và tôn sư trọng đạo', 'Nghề dệt lụa cổ truyền', 'Nghề làm muối ven biển'],
        q2Ans: 'B',
        q2Sol: 'Văn Miếu – Quốc Tử Giám là trường đại học đầu tiên của nước ta, biểu tượng cho truyền thống hiếu học.',
        q3Prompt: 'Kể tên hai nét văn hóa hoặc địa danh tiêu biểu ở vùng Đồng bằng Bắc Bộ mà em đã học.',
        q3Model:
          'Hai nét tiêu biểu ở vùng Đồng bằng Bắc Bộ là Thăng Long – Hà Nội với Văn Miếu – Quốc Tử Giám và loại hình dân ca Quan họ Bắc Ninh.',
        q4Prompt: 'Xác định tính Đúng hoặc Sai cho các phát biểu sau về Lịch sử và Địa lí Việt Nam:',
        q4Statements: [
          { text: 'Phố cổ Hội An thuộc vùng Duyên hải miền Trung', isTrue: true },
          { text: 'Đền Hùng nằm ở vùng Đồng bằng Nam Bộ', isTrue: false },
        ],
      };
    case 'cong_nghe':
      return {
        q1Prompt: 'Hoa và cây cảnh mang lại lợi ích nào sau đây cho đời sống con người?',
        q1Opts: [
          'Làm đẹp không gian sống và giúp không khí trong lành hơn',
          'Làm tăng tiếng ồn trong nhà',
          'Chỉ dùng để nấu ăn',
          'Làm giảm ánh sáng mặt trời hoàn toàn',
        ],
        q1Ans: 'A',
        q1Sol: 'Hoa và cây cảnh giúp trang trí không gian, tạo cảm giác thư giãn và làm sạch không khí.',
        q2Prompt: 'Khi trồng hoa, cây cảnh trong chậu, vì sao đáy chậu thường có lỗ thoát nước?',
        q2Opts: [
          'Để chậu nhẹ hơn khi di chuyển',
          'Để tránh úng nước gây thối rễ cây',
          'Để trang trí cho đẹp mắt',
          'Để đất rơi hết ra ngoài',
        ],
        q2Ans: 'B',
        q2Sol: 'Lỗ thoát nước ở đáy chậu giúp nước thừa chảy ra ngoài, bảo vệ rễ cây không bị ngập úng.',
        q3Prompt: 'Nêu các bước cơ bản để chăm sóc một chậu cây cảnh ở gia đình em.',
        q3Model:
          'Cần đặt chậu cây ở nơi có ánh sáng phù hợp, tưới nước vừa đủ ẩm hằng ngày, tỉa bỏ lá vàng úa và định kỳ bón thêm phân hữu cơ cho cây phát triển tốt.',
        q4Prompt: 'Xác định tính Đúng hoặc Sai khi trồng và chăm sóc hoa, cây cảnh trong chậu:',
        q4Statements: [
          { text: 'Cần chọn giá thể tơi xốp, thoát nước tốt khi trồng hoa trong chậu', isTrue: true },
          { text: 'Tưới thật nhiều nước ngập mặt chậu mỗi ngày sẽ giúp mọi loại cây lớn nhanh hơn', isTrue: false },
        ],
      };
    case 'tieng_anh':
      return {
        q1Prompt: 'Choose the best answer: "What is your favorite subject at school?" — "______."',
        q1Opts: ['I like English very much', 'I am nine years old', 'It is on Monday', 'She is my teacher'],
        q1Ans: 'A',
        q1Sol: 'Câu hỏi về môn học yêu thích ("favorite subject") trả lời bằng "I like English very much.".',
        q2Prompt: 'Choose the word whose underlined part is pronounced differently from the others:',
        q2Opts: ['book', 'cook', 'school', 'foot'],
        q2Ans: 'C',
        q2Sol: 'Từ "school" đọc âm /uː/ dài, còn "book, cook, foot" đọc âm /ʊ/ ngắn.',
        q3Prompt: 'Write 3 sentences in English to introduce yourself (your name, age, and favorite hobby).',
        q3Model:
          'Hello! My name is Minh. I am nine years old. My favorite hobby is reading English books and playing football.',
        q4Prompt: 'Read and decide if each English sentence below is True (Đúng) or False (Sai) in grammar:',
        q4Statements: [
          { text: 'She goes to school from Monday to Friday.', isTrue: true },
          { text: 'They is playing badminton in the schoolyard now.', isTrue: false },
        ],
      };
    case 'toan_violympic':
      return {
        q1Prompt: 'Tìm số tiếp theo trong dãy số quy luật sau: 2; 6; 12; 20; 30; ...',
        q1Opts: ['36', '40', '42', '48'],
        q1Ans: 'C',
        q1Sol: 'Quy luật: 1×2 = 2; 2×3 = 6; 3×4 = 12; 4×5 = 20; 5×6 = 30; số tiếp theo là 6×7 = 42.',
        q2Prompt: 'Tổng của hai số là 84, hiệu của hai số là 16. Số lớn hơn là bao nhiêu?',
        q2Opts: ['34', '46', '50', '52'],
        q2Ans: 'C',
        q2Sol: 'Số lớn = (Tổng + Hiệu) : 2 = (84 + 16) : 2 = 50.',
        q3Prompt:
          'Có bao nhiêu số tự nhiên có 2 chữ số chia hết cho cả 2 và 5? Hãy trình bày cách tính nhanh.',
        q3Model:
          'Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0. Các số có 2 chữ số là: 10, 20, 30, 40, 50, 60, 70, 80, 90. Vậy có tất cả 9 số.',
        q4Prompt: 'Xác định tính Đúng hoặc Sai cho mỗi nhận định Toán Violympic sau:',
        q4Statements: [
          { text: 'Tổng các chữ số của một số chia hết cho 9 thì số đó chia hết cho 9', isTrue: true },
          { text: 'Trung bình cộng của 3 số 12, 18 và 24 là 20', isTrue: false },
        ],
      };
    default:
      return {
        q1Prompt: `Câu hỏi trắc nghiệm mẫu số 1 thuộc môn ${subject.name} là gì?`,
        q1Opts: ['Phương án A', 'Phương án B (đúng)', 'Phương án C', 'Phương án D'],
        q1Ans: 'B',
        q1Sol: `Giải thích ngắn gọn lý do chọn phương án B theo kiến thức môn ${subject.name}.`,
        q2Prompt: `Câu hỏi trắc nghiệm mẫu số 2 môn ${subject.name} (chỉ gắn Chuyên đề & Bài học, không gắn Bộ đề)?`,
        q2Opts: ['Lựa chọn 1', 'Lựa chọn 2', 'Lựa chọn 3 (đúng)', 'Lựa chọn 4'],
        q2Ans: 'C',
        q2Sol: 'Giải thích ngắn gọn lý do chọn phương án C.',
        q3Prompt: `Hãy trình bày ngắn gọn nội dung trọng tâm của bài học môn ${subject.name}.`,
        q3Model: `Học sinh nêu được đầy đủ các ý cốt lõi của bài học môn ${subject.name}.`,
        q4Prompt: `Xác định tính Đúng hoặc Sai cho các phát biểu mẫu sau của môn ${subject.name}:`,
        q4Statements: [
          { text: 'Phát biểu mẫu đúng số 1', isTrue: true },
          { text: 'Phát biểu mẫu sai số 2', isTrue: false },
        ],
      };
  }
}

export function buildSubjectTemplateText(
  subject: SubjectMeta,
  topics: TopicMeta[],
  lessons: LessonMeta[],
  exams: ExamMeta[],
): string {
  const sTopics = topics.filter((t) => t.subjectId === subject.id);
  const sLessons = lessons.filter((l) => l.subjectId === subject.id);
  const sExams = exams.filter((e) => e.subjectId === subject.id);

  const topic1 = sTopics[0]?.title ?? 'Chuyên đề 1';
  const topic2 = sTopics[1]?.title ?? topic1;
  const lesson1 = sLessons.find((l) => l.topicId === sTopics[0]?.id)?.title ?? sLessons[0]?.title ?? 'Bài 1';
  const lesson2 = sLessons.find((l) => l.topicId === sTopics[1]?.id)?.title ?? sLessons[1]?.title ?? lesson1;
  const exam1 = sExams[0]?.title ?? 'Không';
  const samples = getSubjectSamples(subject);

  return [
    `# MẪU NHẬP NGÂN HÀNG CÂU HỎI — MÔN ${subject.name.toUpperCase()}`,
    `# HƯỚNG DẪN NHANH (để tải lên không bị lỗi):`,
    `# 1. Mỗi câu bắt đầu bằng "Câu 1:", "Câu 2:", ... và cách nhau 1 dòng trống.`,
    `# 2. Ghi "Chuyên đề:", "Bài học:", "Bộ đề:" theo tên có sẵn HOẶC ghi tên MỚI — hệ thống sẽ TỰ ĐỘNG TẠO Chuyên đề, Bài học, Bộ đề tương ứng!`,
    `# 3. Cũng hỗ trợ tiêu đề đầu mục như "ĐỀ SỐ 01...", "Thời gian: 40 phút", "CHUYÊN ĐỀ 6: ...", "Bài học: ...".`,
    `# 4. Dòng "Bộ đề:" KHÔNG BẮT BUỘC — ghi "Không" nếu chỉ muốn lưu câu hỏi theo Chuyên đề/Bài học.`,
    `# 5. Hỗ trợ 3 dạng: "Loại: Trắc nghiệm" (A/B/C/D + Đáp án:), "Loại: Tự luận" (Đáp án mẫu:), "Loại: Đúng/Sai" (a) ... [Đúng]).`,
    `#`,
    `# DANH SÁCH CHUYÊN ĐỀ HIỆN CÓ — ${subject.name} (${sTopics.length} chuyên đề):`,
    ...(sTopics.length > 0 ? sTopics.map((t) => `#   - ${t.title}`) : [`#   - (Chưa có chuyên đề nào)`]),
    `#`,
    `# DANH SÁCH BÀI HỌC HIỆN CÓ — ${subject.name} (${sLessons.length} bài học):`,
    ...(sLessons.length > 0 ? sLessons.map((l) => `#   - ${l.title}`) : [`#   - (Chưa có bài học nào)`]),
    `#`,
    `# DANH SÁCH BỘ ĐỀ HIỆN CÓ — ${subject.name} (${sExams.length} bộ đề):`,
    ...(sExams.length > 0 ? sExams.map((e) => `#   - ${e.title}`) : [`#   - (Chưa có bộ đề nào — để "Bộ đề: Không")`]),
    `#`,
    TEMPLATE_START_MARKER,
    ``,
    `Câu 1: ${samples.q1Prompt}`,
    `Chuyên đề: ${topic1}`,
    `Bài học: ${lesson1}`,
    `Bộ đề: ${exam1}`,
    `Loại: Trắc nghiệm`,
    `Điểm: 1`,
    `A. ${samples.q1Opts[0]}`,
    `B. ${samples.q1Opts[1]}`,
    `C. ${samples.q1Opts[2]}`,
    `D. ${samples.q1Opts[3]}`,
    `Đáp án: ${samples.q1Ans}`,
    `Lời giải: ${samples.q1Sol}`,
    ``,
    `Câu 2: ${samples.q2Prompt}`,
    `Chuyên đề: ${topic2}`,
    `Bài học: ${lesson2}`,
    `Bộ đề: Không`,
    `Loại: Trắc nghiệm`,
    `Điểm: 1`,
    `A. ${samples.q2Opts[0]}`,
    `B. ${samples.q2Opts[1]}`,
    `C. ${samples.q2Opts[2]}`,
    `D. ${samples.q2Opts[3]}`,
    `Đáp án: ${samples.q2Ans}`,
    `Lời giải: ${samples.q2Sol}`,
    ``,
    `Câu 3: ${samples.q3Prompt}`,
    `Chuyên đề: ${topic1}`,
    `Bài học: ${lesson1}`,
    `Bộ đề: Không`,
    `Loại: Tự luận`,
    `Điểm: 2`,
    `Đáp án mẫu: ${samples.q3Model}`,
    `Lời giải: ${samples.q3Model}`,
    ``,
    `Câu 4: ${samples.q4Prompt}`,
    `Chuyên đề: ${topic2}`,
    `Bài học: ${lesson2}`,
    `Bộ đề: Không`,
    `Loại: Đúng/Sai`,
    `Điểm: 1`,
    `a) ${samples.q4Statements[0].text} [${samples.q4Statements[0].isTrue ? 'Đúng' : 'Sai'}]`,
    `b) ${samples.q4Statements[1].text} [${samples.q4Statements[1].isTrue ? 'Đúng' : 'Sai'}]`,
  ].join('\n');
}

function triggerBlobDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates and downloads a real Microsoft Word (.docx) structured template
 * customized with the selected subject's full Topics, Lessons, Exams, and Sample Questions.
 */
export async function downloadSubjectWordTemplate(
  subject: SubjectMeta,
  topics: TopicMeta[],
  lessons: LessonMeta[],
  exams: ExamMeta[],
): Promise<void> {
  const sTopics = topics.filter((t) => t.subjectId === subject.id);
  const sLessons = lessons.filter((l) => l.subjectId === subject.id);
  const sExams = exams.filter((e) => e.subjectId === subject.id);

  const topic1 = sTopics[0]?.title ?? 'Chuyên đề 1';
  const topic2 = sTopics[1]?.title ?? topic1;
  const lesson1 = sLessons.find((l) => l.topicId === sTopics[0]?.id)?.title ?? sLessons[0]?.title ?? 'Bài 1';
  const lesson2 = sLessons.find((l) => l.topicId === sTopics[1]?.id)?.title ?? sLessons[1]?.title ?? lesson1;
  const exam1 = sExams[0]?.title ?? 'Không';
  const samples = getSubjectSamples(subject);

  const makeLine = (text: string, bold = false) =>
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text, bold, font: 'Arial', size: 22 })],
    });

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 160 },
            children: [
              new TextRun({
                text: `FILE CẤU TRÚC MẪU NHẬP CÂU HỎI — MÔN ${subject.name.toUpperCase()}`,
                bold: true,
                font: 'Arial',
                size: 28,
              }),
            ],
          }),
          makeLine('HƯỚNG DẪN SỬ DỤNG (giữ nguyên dòng đánh dấu BẮT ĐẦU bên dưới khi nhập):', true),
          makeLine('1. Mỗi câu hỏi bắt đầu bằng "Câu 1:", "Câu 2:", ... và cách nhau một dòng trống.'),
          makeLine('2. Ghi "Chuyên đề:", "Bài học:", "Bộ đề:" theo danh sách sẵn có HOẶC tên MỚI — hệ thống sẽ tự động trích xuất và tạo mới tương ứng.'),
          makeLine('3. Có thể đặt tiêu đề đề thi (VD: "ĐỀ KIỂM TRA SỐ 01", "Thời gian: 40 phút", "CHUYÊN ĐỀ 6: ...") ngay trước nhóm câu hỏi để tự tạo Bộ đề/Chuyên đề.'),
          makeLine('4. Dòng "Bộ đề:" KHÔNG BẮT BUỘC — để "Không" nếu câu hỏi chỉ gắn theo Chuyên đề và Bài học.'),
          makeLine('5. Hỗ trợ 3 dạng: "Loại: Trắc nghiệm" (A/B/C/D + Đáp án:), "Loại: Tự luận" (Đáp án mẫu:), "Loại: Đúng/Sai" (a) ... [Đúng]).'),
          makeLine('6. Sau khi soạn xong trong Word, lưu file .docx (hoặc xuất ra .pdf) rồi tải trực tiếp vào mục Nhập tài liệu.'),
          new Paragraph({ text: '' }),
          makeLine(`DANH SÁCH CHUYÊN ĐỀ MÔN ${subject.name.toUpperCase()} (${sTopics.length} chuyên đề):`, true),
          ...(sTopics.length > 0
            ? sTopics.map((t) => makeLine(`• ${t.title}`))
            : [makeLine('• (Chưa có chuyên đề nào)')]),
          new Paragraph({ text: '' }),
          makeLine(`DANH SÁCH BÀI HỌC MÔN ${subject.name.toUpperCase()} (${sLessons.length} bài học):`, true),
          ...(sLessons.length > 0
            ? sLessons.map((l) => makeLine(`• ${l.title}`))
            : [makeLine('• (Chưa có bài học nào)')]),
          new Paragraph({ text: '' }),
          makeLine(`DANH SÁCH BỘ ĐỀ MÔN ${subject.name.toUpperCase()} (${sExams.length} bộ đề):`, true),
          ...(sExams.length > 0
            ? sExams.map((e) => makeLine(`• ${e.title}`))
            : [makeLine('• (Chưa có bộ đề nào — ghi "Bộ đề: Không")')]),
          new Paragraph({ text: '' }),
          makeLine(TEMPLATE_START_MARKER, true),
          new Paragraph({ text: '' }),

          // Sample 1: Multiple choice linked to exam
          makeLine(`Câu 1: ${samples.q1Prompt}`, true),
          makeLine(`Chuyên đề: ${topic1}`),
          makeLine(`Bài học: ${lesson1}`),
          makeLine(`Bộ đề: ${exam1}`),
          makeLine('Loại: Trắc nghiệm'),
          makeLine('Điểm: 1'),
          makeLine(`A. ${samples.q1Opts[0]}`),
          makeLine(`B. ${samples.q1Opts[1]}`),
          makeLine(`C. ${samples.q1Opts[2]}`),
          makeLine(`D. ${samples.q1Opts[3]}`),
          makeLine(`Đáp án: ${samples.q1Ans}`),
          makeLine(`Lời giải: ${samples.q1Sol}`),
          new Paragraph({ text: '' }),

          // Sample 2: Multiple choice standalone (no exam required)
          makeLine(`Câu 2: ${samples.q2Prompt}`, true),
          makeLine(`Chuyên đề: ${topic2}`),
          makeLine(`Bài học: ${lesson2}`),
          makeLine('Bộ đề: Không'),
          makeLine('Loại: Trắc nghiệm'),
          makeLine('Điểm: 1'),
          makeLine(`A. ${samples.q2Opts[0]}`),
          makeLine(`B. ${samples.q2Opts[1]}`),
          makeLine(`C. ${samples.q2Opts[2]}`),
          makeLine(`D. ${samples.q2Opts[3]}`),
          makeLine(`Đáp án: ${samples.q2Ans}`),
          makeLine(`Lời giải: ${samples.q2Sol}`),
          new Paragraph({ text: '' }),

          // Sample 3: Essay linked to topic & lesson
          makeLine(`Câu 3: ${samples.q3Prompt}`, true),
          makeLine(`Chuyên đề: ${topic1}`),
          makeLine(`Bài học: ${lesson1}`),
          makeLine('Bộ đề: Không'),
          makeLine('Loại: Tự luận'),
          makeLine('Điểm: 2'),
          makeLine(`Đáp án mẫu: ${samples.q3Model}`),
          makeLine(`Lời giải: ${samples.q3Model}`),
          new Paragraph({ text: '' }),

          // Sample 4: Multi-part True/False
          makeLine(`Câu 4: ${samples.q4Prompt}`, true),
          makeLine(`Chuyên đề: ${topic2}`),
          makeLine(`Bài học: ${lesson2}`),
          makeLine('Bộ đề: Không'),
          makeLine('Loại: Đúng/Sai'),
          makeLine('Điểm: 1'),
          makeLine(
            `a) ${samples.q4Statements[0].text} [${samples.q4Statements[0].isTrue ? 'Đúng' : 'Sai'}]`,
          ),
          makeLine(
            `b) ${samples.q4Statements[1].text} [${samples.q4Statements[1].isTrue ? 'Đúng' : 'Sai'}]`,
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safeSlug = subject.id.replace(/[^a-z0-9_]/gi, '_');
  triggerBlobDownload(blob, `Mau_Cau_Hoi_${safeSlug}.docx`);
}

export function downloadSubjectTextTemplate(
  subject: SubjectMeta,
  topics: TopicMeta[],
  lessons: LessonMeta[],
  exams: ExamMeta[],
): void {
  const content = buildSubjectTemplateText(subject, topics, lessons, exams);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const safeSlug = subject.id.replace(/[^a-z0-9_]/gi, '_');
  triggerBlobDownload(blob, `Mau_Cau_Hoi_${safeSlug}.txt`);
}
