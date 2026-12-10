import { SubjectId } from '../types/curriculum';

export type MathSimulationSemester = 'hk1' | 'hk2' | 'all';

export interface ParsedSimulationFile {
  suggestedId: string;
  title: string;
  lessonNumber: number;
  topicTitle: string;
  semester: MathSimulationSemester;
  description: string;
  fileName: string;
  fileSizeBytes: number;
  htmlContent: string;
}

export const MAX_SIMULATION_HTML_BYTES = 850_000;

export function getSimulationIdPrefix(subjectId: SubjectId = 'toan'): string {
  return subjectId === 'khoa_hoc' ? 'sim_khoa_hoc' : `sim_${subjectId}`;
}

/**
 * Normalize Vietnamese / Unicode string to a safe ASCII Firestore document ID slug.
 */
export function slugifySimulationId(input: string, fallbackPrefix = 'sim_toan'): string {
  const normalized = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .replace(/_+/g, '_');

  const body = normalized.slice(0, 74) || `${Date.now()}`;
  const full = body.startsWith(`${fallbackPrefix}_`) ? body : `${fallbackPrefix}_${body}`;
  return full.slice(0, 100);
}

function toNaturalVietnameseCase(raw: string): string {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  // If mostly uppercase (e.g. "SỐ VÀ PHÉP TÍNH" or "CHỦ ĐỀ CHẤT"), convert to sentence case
  const lettersOnly = cleaned.replace(/[^a-zA-ZÀ-ỹ]/g, '');
  const upperCount = lettersOnly
    .split('')
    .filter((ch) => ch === ch.toUpperCase() && ch !== ch.toLowerCase()).length;
  if (lettersOnly.length > 0 && upperCount / lettersOnly.length > 0.75) {
    const lower = cleaned.toLocaleLowerCase('vi-VN');
    return lower.charAt(0).toLocaleUpperCase('vi-VN') + lower.slice(1);
  }
  return cleaned;
}

function extractLessonNumber(text: string, fileName: string): number {
  const titleMatch = text.match(/bài\s*(\d{1,3})/i);
  if (titleMatch) {
    const n = Number(titleMatch[1]);
    if (Number.isInteger(n) && n >= 0 && n <= 500) return n;
  }
  const fileMatch = fileName.match(/bai[\s_-]*(\d{1,3})/i);
  if (fileMatch) {
    const n = Number(fileMatch[1]);
    if (Number.isInteger(n) && n >= 0 && n <= 500) return n;
  }
  return 0;
}

function cleanSimulationTitle(
  rawTitle: string,
  fileName: string,
  subjectId: SubjectId,
): string {
  let t = rawTitle.replace(/\s+/g, ' ').trim();
  // Remove trailing "· Toán 4", "- Khoa học 4", "| Khoa học lớp 4", etc.
  t = t
    .replace(/\s*[·\-–|]\s*(toán|khoa\s*học)\s*(lớp\s*)?4\s*$/i, '')
    .trim();
  if (t.length >= 2) return t.slice(0, 190);

  // Fallback to cleaned file name
  const base = fileName
    .replace(/\.html?$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const defaultTitle =
    subjectId === 'khoa_hoc' ? 'Bài mô phỏng Khoa học 4' : 'Bài mô phỏng Toán 4';
  return (base || defaultTitle).slice(0, 190);
}

/**
 * Safely parses a self-contained HTML simulation file using DOMParser
 * (never executes inline scripts) to extract title, lesson number, topic, and summary.
 */
export function parseSimulationHtmlText(
  htmlContent: string,
  fileName: string,
  subjectId: SubjectId = 'toan',
): { ok: true; data: ParsedSimulationFile } | { ok: false; error: string } {
  const trimmed = htmlContent.trim();
  if (!trimmed) {
    return { ok: false, error: `File "${fileName}" đang rỗng.` };
  }

  const byteSize = new TextEncoder().encode(htmlContent).length;
  if (byteSize > MAX_SIMULATION_HTML_BYTES) {
    const kb = Math.round(byteSize / 1024);
    return {
      ok: false,
      error: `File "${fileName}" (${kb} KB) vượt quá giới hạn tối đa ${Math.round(MAX_SIMULATION_HTML_BYTES / 1024)} KB mỗi bài mô phỏng.`,
    };
  }

  if (!/<(html|body|main|section|svg|div|header|!doctype)/i.test(trimmed)) {
    return {
      ok: false,
      error: `File "${fileName}" không đúng định dạng HTML hợp lệ.`,
    };
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');

  const h1Text = doc.querySelector('h1')?.textContent?.trim() ?? '';
  const docTitle = doc.querySelector('title')?.textContent?.trim() ?? '';
  const title = cleanSimulationTitle(h1Text || docTitle, fileName, subjectId);

  const lessonNumber = extractLessonNumber(title, fileName);

  // Detect topic from hero kicker (e.g. "TOÁN 4 · SỐ VÀ PHÉP TÍNH" or "KHOA HỌC 4 · CHỦ ĐỀ CHẤT")
  const kickerRaw =
    doc.querySelector('.hero-copy p')?.textContent?.trim() ||
    doc.querySelector('header p')?.textContent?.trim() ||
    '';

  let topicTitle = subjectId === 'khoa_hoc' ? 'Khám phá Khoa học' : 'Khám phá Toán học';
  if (kickerRaw) {
    const parts = kickerRaw
      .split(/[·|•\-–]/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0 && !/^(toán|khoa\s*học)\s*(lớp\s*)?4$/i.test(p));
    if (parts.length > 0) {
      topicTitle = toNaturalVietnameseCase(parts[parts.length - 1]).slice(0, 150);
    }
  }

  // Extract a friendly 1-line description from explore heading or game heading
  const exploreHeading =
    doc.querySelector('#explore h2')?.textContent?.trim() ||
    doc.querySelector('main h2')?.textContent?.trim() ||
    '';
  const hasGame = Boolean(doc.querySelector('#game, [data-panel="game"]'));
  const hasSheet = Boolean(doc.querySelector('#sheet, [data-panel="sheet"]'));

  const extraTags: string[] = [];
  if (hasGame) extraTags.push('trò chơi tương tác');
  if (hasSheet) extraTags.push('phiếu học tập in A4');

  const subjectLabel = subjectId === 'khoa_hoc' ? 'Khoa học lớp 4' : 'Toán lớp 4';
  let description = exploreHeading
    ? `${exploreHeading}${extraTags.length > 0 ? ` · Kèm ${extraTags.join(' và ')}` : ''}.`
    : `Mô phỏng trực quan sinh động giúp học sinh hiểu sâu bản chất bài học ${subjectLabel}.`;
  description = description.replace(/\s+/g, ' ').trim().slice(0, 380);

  // Khoa học 4 KNTT: HK1 (Bài 1-18), HK2 (Bài 19+); Toán 4: HK1 (Bài 1-36), HK2 (Bài 37+)
  const hk2Threshold = subjectId === 'khoa_hoc' ? 19 : 37;
  const semester: MathSimulationSemester =
    lessonNumber >= hk2Threshold ? 'hk2' : lessonNumber >= 1 ? 'hk1' : 'hk1';

  const suggestedId = slugifySimulationId(
    lessonNumber > 0 ? `bai_${lessonNumber}_${title}` : title,
    getSimulationIdPrefix(subjectId),
  );

  return {
    ok: true,
    data: {
      suggestedId,
      title,
      lessonNumber,
      topicTitle,
      semester,
      description,
      fileName: fileName.slice(0, 230),
      fileSizeBytes: byteSize,
      htmlContent,
    },
  };
}

export async function readAndParseSimulationFile(
  file: File,
  subjectId: SubjectId = 'toan',
): Promise<{ ok: true; data: ParsedSimulationFile } | { ok: false; error: string }> {
  const lowerName = file.name.toLowerCase();
  if (!lowerName.endsWith('.html') && !lowerName.endsWith('.htm')) {
    return {
      ok: false,
      error: `File "${file.name}" không phải file .html / .htm.`,
    };
  }
  if (file.size > MAX_SIMULATION_HTML_BYTES) {
    return {
      ok: false,
      error: `File "${file.name}" (${Math.round(file.size / 1024)} KB) vượt quá giới hạn ${Math.round(MAX_SIMULATION_HTML_BYTES / 1024)} KB.`,
    };
  }
  const text = await file.text();
  return parseSimulationHtmlText(text, file.name, subjectId);
}
