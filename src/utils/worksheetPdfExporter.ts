import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { AngleDiagramSpec } from '../types/curriculum';
import { hasMathFraction, MathToken, tokenizeMathText } from './mathFormat';
import {
  parseInlineLetterBlankTokens,
  parseWordBoxExpression,
  stripInlineFormatting,
} from './questionDisplay';
import { getSafeMediaUrl } from './safeUrl';
import {
  PrintableQuestionItem,
  PrintableWorksheetModel,
} from './worksheetPrintBuilder';

const PAGE_W = 794; // A4 portrait at 96 DPI (210mm)
const PAGE_H = 1123; // A4 portrait at 96 DPI (297mm)
const CANVAS_SCALE = 2; // 192 DPI crisp output
const MARGIN_X = 44;
const MARGIN_TOP = 38;
const MARGIN_BOTTOM = 44;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const USABLE_BOTTOM = PAGE_H - MARGIN_BOTTOM;

const BODY_FONT =
  '"Plus Jakarta Sans", "Be Vietnam Pro", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const DISPLAY_FONT =
  '"Bricolage Grotesque", "Plus Jakarta Sans", "Be Vietnam Pro", system-ui, sans-serif';

export function buildWorksheetPdfFilename(model: PrintableWorksheetModel): string {
  const prefix = model.options.template === 'exam' ? 'DeKiemTra' : 'PhieuLuyenTap';
  const slug =
    model.title
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 48) || 'Lop4';
  const codeSuffix = model.examCode ? `_MaDe${model.examCode}` : '';
  return `${prefix}_${slug}${codeSuffix}.pdf`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string | CanvasGradient,
  stroke?: string,
  lineWidth = 1.5,
): void {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function drawStarIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill?: string,
  stroke?: string,
): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function drawShieldIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  strokeColor: string,
): void {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + size / 2, y);
  ctx.lineTo(x + size, y + size * 0.24);
  ctx.lineTo(x + size * 0.9, y + size * 0.68);
  ctx.quadraticCurveTo(x + size * 0.5, y + size * 1.05, x + size * 0.1, y + size * 0.68);
  ctx.lineTo(x, y + size * 0.24);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

function drawDottedSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  color = '#64748B',
): void {
  if (x2 - x1 < 8) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.25;
  ctx.setLineDash([2.5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

export interface InlineStyledSpan {
  text: string;
  underline?: boolean;
  bold?: boolean;
}

/**
 * Splits text containing lightweight inline emphasis tags (`<u>`, `<b>`, `<strong>`, `**bold**`)
 * into clean styled spans with zero raw markup tags left behind.
 */
export function parseInlineMarkupSpans(raw: string): InlineStyledSpan[] {
  if (!raw) return [];
  if (!/<(?:u|b|strong)>|\*\*[^*\n]+\*\*/i.test(raw)) {
    return [{ text: raw }];
  }
  const parts = raw.split(/(<u>.*?<\/u>|<b>.*?<\/b>|<strong>.*?<\/strong>|\*\*[^*\n]+\*\*)/gi);
  const spans: InlineStyledSpan[] = [];
  for (const part of parts) {
    if (!part) continue;
    const uMatch = part.match(/^<u>(.*?)<\/u>$/i);
    if (uMatch) {
      if (uMatch[1]) spans.push({ text: uMatch[1], underline: true, bold: true });
      continue;
    }
    const bMatch = part.match(/^<(?:b|strong)>(.*?)<\/(?:b|strong)>$/i);
    if (bMatch) {
      if (bMatch[1]) spans.push({ text: bMatch[1], bold: true });
      continue;
    }
    const mdBoldMatch = part.match(/^\*\*([^*\n]+)\*\*$/);
    if (mdBoldMatch) {
      if (mdBoldMatch[1]) spans.push({ text: mdBoldMatch[1], bold: true });
      continue;
    }
    spans.push({ text: part });
  }
  return spans;
}

interface MeasuredStyledSpan extends InlineStyledSpan {
  width: number;
}

interface RichInlineSegment {
  kind: 'text' | 'fraction' | 'styled_word' | 'inline_blank';
  text?: string;
  spans?: MeasuredStyledSpan[];
  numerator?: string;
  denominator?: string;
  blankColor?: string;
  width: number;
}

interface RichWrappedLine {
  segments: RichInlineSegment[];
  hasFraction: boolean;
  hasInlineBlank?: boolean;
  height: number;
}

function layoutRichText(
  ctx: CanvasRenderingContext2D,
  rawText: string,
  maxWidth: number,
  fontSize: number,
  fontWeight: number,
  lineHeight: number,
): RichWrappedLine[] {
  const safeText = (rawText ?? '').replace(/\r\n/g, '\n');
  const paragraphs = safeText.split('\n');
  const lines: RichWrappedLine[] = [];
  const mainFont = `${fontWeight} ${fontSize}px ${BODY_FONT}`;
  const boldFont = `${Math.max(700, fontWeight)} ${fontSize}px ${BODY_FONT}`;
  const fracFont = `${Math.max(600, fontWeight)} ${Math.round(fontSize * 0.78)}px ${BODY_FONT}`;
  const fracLineH = Math.max(lineHeight + 10, Math.round(fontSize * 2.15));

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push({ segments: [], hasFraction: false, height: Math.round(lineHeight * 0.5) });
      continue;
    }

    // 1. Parse inline emphasis tags first, then math fractions inside each span
    const markupSpans = parseInlineMarkupSpans(trimmed);
    const atoms: RichInlineSegment[] = [];
    let pendingWordSpans: MeasuredStyledSpan[] = [];
    let pendingWordW = 0;

    const flushPendingWord = () => {
      if (pendingWordSpans.length === 0) return;
      if (
        pendingWordSpans.length === 1 &&
        !pendingWordSpans[0].underline &&
        !pendingWordSpans[0].bold
      ) {
        atoms.push({
          kind: 'text',
          text: pendingWordSpans[0].text,
          width: pendingWordSpans[0].width,
        });
      } else {
        atoms.push({
          kind: 'styled_word',
          spans: pendingWordSpans,
          width: pendingWordW,
        });
      }
      pendingWordSpans = [];
      pendingWordW = 0;
    };

    for (const sp of markupSpans) {
      const tokens: MathToken[] =
        !sp.underline && hasMathFraction(sp.text)
          ? tokenizeMathText(sp.text)
          : [{ type: 'text', value: sp.text }];

      for (const tk of tokens) {
        if (tk.type === 'fraction') {
          flushPendingWord();
          ctx.font = fracFont;
          const numW = ctx.measureText(tk.numerator).width;
          const denW = ctx.measureText(tk.denominator).width;
          const w = Math.max(numW, denW, fontSize * 1.05) + 10;
          atoms.push({
            kind: 'fraction',
            numerator: tk.numerator,
            denominator: tk.denominator,
            width: w,
          });
        } else {
          // Support internal inline handwriting blank markers `⟦BLANK:widthPx:hexColor⟧`
          const blankSplit = tk.value.split(/(⟦BLANK:\d+(?::#[0-9a-fA-F]{6})?⟧)/);
          for (const chunkPart of blankSplit) {
            if (!chunkPart) continue;
            const blankMatch = chunkPart.match(/^⟦BLANK:(\d+)(?::(#[0-9a-fA-F]{6}))?⟧$/);
            if (blankMatch) {
              flushPendingWord();
              const blankW = Math.min(maxWidth - 16, Math.max(72, Number(blankMatch[1]) || 140));
              atoms.push({
                kind: 'inline_blank',
                width: blankW + 8,
                blankColor: blankMatch[2] || '#475569',
              });
              continue;
            }
            ctx.font = sp.bold || sp.underline ? boldFont : mainFont;
            const parts = chunkPart.split(/(\s+)/);
            for (const p of parts) {
              if (!p) continue;
              if (!p.trim()) {
                flushPendingWord();
                ctx.font = mainFont;
                atoms.push({
                  kind: 'text',
                  text: p,
                  width: ctx.measureText(p).width,
                });
              } else {
                const w = ctx.measureText(p).width;
                pendingWordSpans.push({
                  text: p,
                  underline: sp.underline,
                  bold: sp.bold,
                  width: w,
                });
                pendingWordW += w;
              }
            }
          }
        }
      }
    }
    flushPendingWord();

    let current: RichInlineSegment[] = [];
    let currentW = 0;
    let currentHasFrac = false;
    let currentHasBlank = false;
    const blankLineH = Math.max(lineHeight + 10, Math.round(fontSize * 2.15));

    const pushLine = () => {
      // Strip trailing whitespace segments
      while (
        current.length > 0 &&
        current[current.length - 1].kind === 'text' &&
        !current[current.length - 1].text?.trim()
      ) {
        current.pop();
      }
      if (current.length > 0) {
        lines.push({
          segments: current,
          hasFraction: currentHasFrac,
          hasInlineBlank: currentHasBlank,
          height: currentHasFrac
            ? Math.max(fracLineH, currentHasBlank ? blankLineH : 0)
            : currentHasBlank
              ? blankLineH
              : lineHeight,
        });
      }
      current = [];
      currentW = 0;
      currentHasFrac = false;
      currentHasBlank = false;
    };

    for (const atom of atoms) {
      const isSpace = atom.kind === 'text' && !atom.text?.trim();
      if (isSpace && current.length === 0) continue;

      if (currentW + atom.width <= maxWidth || current.length === 0) {
        // Break overly long unbroken plain text token
        if (atom.kind === 'text' && atom.width > maxWidth && atom.text) {
          ctx.font = mainFont;
          let chunk = '';
          for (const ch of atom.text) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              current.push({ kind: 'text', text: chunk, width: ctx.measureText(chunk).width });
              pushLine();
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          if (chunk) {
            const cw = ctx.measureText(chunk).width;
            current.push({ kind: 'text', text: chunk, width: cw });
            currentW += cw;
          }
        } else {
          current.push(atom);
          currentW += atom.width;
          if (atom.kind === 'fraction') currentHasFrac = true;
          if (atom.kind === 'inline_blank') currentHasBlank = true;
        }
      } else {
        pushLine();
        if (!isSpace) {
          current.push(atom);
          currentW = atom.width;
          currentHasFrac = atom.kind === 'fraction';
          currentHasBlank = atom.kind === 'inline_blank';
        }
      }
    }
    pushLine();
  }

  return lines;
}

function drawRichLines(
  ctx: CanvasRenderingContext2D,
  lines: RichWrappedLine[],
  startX: number,
  startY: number,
  fontSize: number,
  fontWeight: number,
  color: string,
): number {
  const mainFont = `${fontWeight} ${fontSize}px ${BODY_FONT}`;
  const boldFont = `${Math.max(700, fontWeight)} ${fontSize}px ${BODY_FONT}`;
  const fracFont = `${Math.max(600, fontWeight)} ${Math.round(fontSize * 0.78)}px ${BODY_FONT}`;
  let y = startY;

  for (const line of lines) {
    let x = startX;
    // When a line contains an inline writing blank, place text + baseline lower in the taller line box
    // so Grade-4 handwriting above the dashed line has generous headroom without colliding with the line above.
    const centerY =
      line.hasInlineBlank && !line.hasFraction
        ? y + line.height - fontSize * 0.72
        : y + line.height / 2;

    for (const seg of line.segments) {
      if (seg.kind === 'text' && seg.text) {
        ctx.font = mainFont;
        ctx.fillStyle = color;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(seg.text, x, centerY);
        x += seg.width;
      } else if (seg.kind === 'styled_word' && seg.spans) {
        for (const sp of seg.spans) {
          ctx.font = sp.bold || sp.underline ? boldFont : mainFont;
          ctx.fillStyle = color;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(sp.text, x, centerY);
          if (sp.underline && sp.width > 0) {
            ctx.save();
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.6;
            const underY = centerY + fontSize * 0.44;
            ctx.beginPath();
            ctx.moveTo(x, underY);
            ctx.lineTo(x + sp.width, underY);
            ctx.stroke();
            ctx.restore();
          }
          x += sp.width;
        }
      } else if (seg.kind === 'inline_blank') {
        const lineY = centerY + fontSize * 0.44;
        ctx.save();
        ctx.strokeStyle = seg.blankColor ?? '#475569';
        ctx.lineWidth = 1.7;
        ctx.setLineDash([4.5, 3.5]);
        ctx.beginPath();
        ctx.moveTo(x + 4, lineY);
        ctx.lineTo(x + seg.width - 4, lineY);
        ctx.stroke();
        ctx.restore();
        x += seg.width;
      } else if (seg.kind === 'fraction') {
        const cx = x + seg.width / 2;
        ctx.font = fracFont;
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(seg.numerator ?? '', cx, centerY - 2);
        // Fraction bar
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x + 3, centerY);
        ctx.lineTo(x + seg.width - 3, centerY);
        ctx.stroke();
        // Denominator
        ctx.textBaseline = 'top';
        ctx.fillText(seg.denominator ?? '', cx, centerY + 2);
        x += seg.width;
      }
    }
    y += line.height;
  }

  return y;
}

function drawAngleDiagramOnCanvas(
  ctx: CanvasRenderingContext2D,
  spec: AngleDiagramSpec,
  centerX: number,
  topY: number,
  boxH: number,
): void {
  const degrees = Math.max(5, Math.min(180, Number(spec.degrees) || 90));
  const isRight = Math.abs(degrees - 90) < 0.01;
  const rad = (degrees * Math.PI) / 180;
  const rayLen = Math.min(82, boxH * 0.65);

  // Vertex placed nicely inside box
  const vx = degrees > 105 ? centerX + 18 : centerX - 30;
  const vy = topY + boxH - 22;

  const p1x = vx + rayLen;
  const p1y = vy;
  const p2x = vx + rayLen * Math.cos(rad);
  const p2y = vy - rayLen * Math.sin(rad);

  ctx.save();
  // Angle arc or right-angle square
  if (isRight) {
    const sq = 16;
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    ctx.strokeRect(vx, vy - sq, sq, sq);
  } else {
    ctx.beginPath();
    ctx.arc(vx, vy, 24, -rad, 0, false);
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Two rays
  ctx.strokeStyle = '#0F172A';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(vx, vy);
  ctx.lineTo(p1x, p1y);
  ctx.moveTo(vx, vy);
  ctx.lineTo(p2x, p2y);
  ctx.stroke();

  // Vertex dot
  ctx.fillStyle = '#0284C7';
  ctx.beginPath();
  ctx.arc(vx, vy, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Labels
  ctx.font = `800 14px ${BODY_FONT}`;
  ctx.fillStyle = '#0F172A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(spec.vertex, vx - 12, vy + 12);
  ctx.fillText(spec.ray1, p1x + 12, p1y);
  ctx.fillText(spec.ray2, p2x + Math.cos(rad) * 14, p2y - Math.sin(rad) * 14);
  ctx.restore();
}

function loadImageWithTimeout(src: string, timeoutMs = 4000): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    let settled = false;
    const done = (val: HTMLImageElement | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(val);
    };
    const timer = setTimeout(() => done(null), timeoutMs);
    img.onload = () => done(img.naturalWidth > 0 ? img : null);
    img.onerror = () => done(null);
    img.src = src;
  });
}

interface LoadedAssets {
  images: Map<string, HTMLImageElement>;
  qrImages: Map<string, HTMLImageElement>;
  brandLogo: HTMLImageElement | null;
}

const OFFICIAL_BRAND_LOGO_URL = '/pwa-512x512.png';

async function preloadWorksheetAssets(model: PrintableWorksheetModel): Promise<LoadedAssets> {
  const imageUrls = new Set<string>();
  const qrUrls = new Set<string>();

  for (const item of model.allItems) {
    const qImg = getSafeMediaUrl(item.question.imageUrl);
    if (qImg) imageUrls.add(qImg);

    if (item.mcOptions) {
      for (const opt of item.mcOptions) {
        const oImg = getSafeMediaUrl(opt.imageUrl);
        if (oImg) imageUrls.add(oImg);
      }
    }
    if (item.matchingDisplay) {
      for (const l of item.matchingDisplay.leftItems) {
        const img = getSafeMediaUrl(l.imageUrl);
        if (img) imageUrls.add(img);
      }
      for (const r of item.matchingDisplay.rightItems) {
        const img = getSafeMediaUrl(r.imageUrl);
        if (img) imageUrls.add(img);
      }
    }
    if (item.audioQr?.showQrCard && item.audioQr.qrUrl) {
      qrUrls.add(item.audioQr.qrUrl);
    }
  }

  const images = new Map<string, HTMLImageElement>();
  const qrImages = new Map<string, HTMLImageElement>();
  let brandLogo: HTMLImageElement | null = null;

  await Promise.all([
    ...(model.options.showBrandIdentity
      ? [
          loadImageWithTimeout(OFFICIAL_BRAND_LOGO_URL, 3000).then((img) => {
            brandLogo = img;
          }),
        ]
      : []),
    ...Array.from(imageUrls).map(async (url) => {
      const loaded = await loadImageWithTimeout(url);
      if (loaded) images.set(url, loaded);
    }),
    ...Array.from(qrUrls).map(async (qrUrl) => {
      try {
        const dataUrl = await QRCode.toDataURL(qrUrl, {
          width: 260,
          margin: 1,
          errorCorrectionLevel: 'M',
          color: { dark: '#1E1B4B', light: '#FFFFFF' },
        });
        const loaded = await loadImageWithTimeout(dataUrl, 2500);
        if (loaded) qrImages.set(qrUrl, loaded);
      } catch {
        // Skip QR image on rare encoding error
      }
    }),
  ]);

  return { images, qrImages, brandLogo };
}

class A4PageBook {
  pages: HTMLCanvasElement[] = [];
  ctx!: CanvasRenderingContext2D;
  y = MARGIN_TOP;

  constructor() {
    this.addPage();
  }

  addPage(): void {
    const canvas = document.createElement('canvas');
    canvas.width = PAGE_W * CANVAS_SCALE;
    canvas.height = PAGE_H * CANVAS_SCALE;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Trình duyệt không hỗ trợ tạo trang PDF.');
    }
    ctx.scale(CANVAS_SCALE, CANVAS_SCALE);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    this.pages.push(canvas);
    this.ctx = ctx;
    this.y = MARGIN_TOP;
  }

  ensureSpace(neededHeight: number): void {
    if (this.y > MARGIN_TOP + 6 && this.y + neededHeight > USABLE_BOTTOM) {
      this.addPage();
    }
  }

  addPageFooters(title: string, primaryColor: string): void {
    const total = this.pages.length;
    this.pages.forEach((canvas, idx) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.save();
      ctx.setTransform(CANVAS_SCALE, 0, 0, CANVAS_SCALE, 0, 0);
      const footY = PAGE_H - 22;
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X, footY - 10);
      ctx.lineTo(PAGE_W - MARGIN_X, footY - 10);
      ctx.stroke();

      ctx.font = `600 10.5px ${BODY_FONT}`;
      ctx.fillStyle = '#64748B';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const shortTitle = title.length > 68 ? `${title.slice(0, 67)}…` : title;
      ctx.fillText(shortTitle, MARGIN_X, footY);

      ctx.font = `800 11px ${BODY_FONT}`;
      ctx.fillStyle = primaryColor;
      ctx.textAlign = 'right';
      ctx.fillText(`Trang ${idx + 1} / ${total}`, PAGE_W - MARGIN_X, footY);
      ctx.restore();
    });
  }
}

function drawDashedWritingLines(
  ctx: CanvasRenderingContext2D,
  x: number,
  startY: number,
  width: number,
  count: number,
  spacing: number,
  color: string,
): number {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 4]);
  let y = startY;
  for (let i = 0; i < count; i += 1) {
    y += spacing;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + width, y);
    ctx.stroke();
  }
  ctx.restore();
  return y;
}

function drawClippedLogo(
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement,
  x: number,
  y: number,
  size: number,
  radius: number,
  borderColor?: string,
): void {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + size, y, x + size, y + size, radius);
  ctx.arcTo(x + size, y + size, x, y + size, radius);
  ctx.arcTo(x, y + size, x, y, radius);
  ctx.arcTo(x, y, x + size, y, radius);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(logo, x, y, size, size);
  ctx.restore();
  if (borderColor) {
    drawRoundedRect(ctx, x, y, size, size, radius, undefined, borderColor, 1.2);
  }
}

function drawCenteredRichLines(
  ctx: CanvasRenderingContext2D,
  lines: RichWrappedLine[],
  centerX: number,
  startY: number,
  fontSize: number,
  fontWeight: number,
  color: string,
): number {
  let y = startY;
  for (const line of lines) {
    const lineW = line.segments.reduce((sum, seg) => sum + seg.width, 0);
    y = drawRichLines(ctx, [line], centerX - lineW / 2, y, fontSize, fontWeight, color);
  }
  return y;
}

function drawStudentHeader(
  book: A4PageBook,
  model: PrintableWorksheetModel,
  assets: LoadedAssets,
): void {
  const { ctx } = book;
  const { theme, options } = model;
  const isLarge = options.fontScale === 'large';

  const trimH = 5;
  const brandH = options.showBrandIdentity ? 58 : 0;
  const titleSize = isLarge ? 24.5 : 22.5;
  ctx.font = `800 ${titleSize}px ${DISPLAY_FONT}`;
  const titleMaxW = CONTENT_W - 72;
  const titleLines = layoutRichText(ctx, model.title, titleMaxW, titleSize, 800, titleSize + 7);
  const kickerH = options.showBrandIdentity ? 0 : 20;
  const titleBlockH = titleLines.reduce((sum, l) => sum + l.height, 0);
  const heroH = 14 + kickerH + titleBlockH + 22 + 24 + 16;

  const topExamH = 92;
  const commentExamH = 102;
  const infoH = options.template === 'exam' ? topExamH + commentExamH : 84;
  const totalH = trimH + brandH + heroH + infoH;

  ctx.save();
  // Outer frame base fill
  drawRoundedRect(ctx, MARGIN_X, book.y, CONTENT_W, totalH, 16, '#FFFFFF', theme.border, 1.5);

  // Clip everything cleanly inside the outer rounded header frame
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(MARGIN_X + 16, book.y);
  ctx.arcTo(MARGIN_X + CONTENT_W, book.y, MARGIN_X + CONTENT_W, book.y + totalH, 16);
  ctx.arcTo(MARGIN_X + CONTENT_W, book.y + totalH, MARGIN_X, book.y + totalH, 16);
  ctx.arcTo(MARGIN_X, book.y + totalH, MARGIN_X, book.y, 16);
  ctx.arcTo(MARGIN_X, book.y, MARGIN_X + CONTENT_W, book.y, 16);
  ctx.closePath();
  ctx.clip();

  // ---- Delicate 5px Multi-Tone Top Accent Trim (no heavy dark stripe cutting across!) ----
  const trimGrad = ctx.createLinearGradient(MARGIN_X, book.y, MARGIN_X + CONTENT_W, book.y);
  trimGrad.addColorStop(0, theme.primary);
  trimGrad.addColorStop(0.55, theme.secondary);
  trimGrad.addColorStop(1, theme.accent);
  ctx.fillStyle = trimGrad;
  ctx.fillRect(MARGIN_X, book.y, CONTENT_W, trimH);

  // ---- Luminous Sunlit White-to-Mist Editorial Masthead Stage ----
  const stageY = book.y + trimH;
  const stageH = brandH + heroH;
  const stageGrad = ctx.createLinearGradient(MARGIN_X, stageY, MARGIN_X, stageY + stageH);
  stageGrad.addColorStop(0, '#FFFFFF');
  stageGrad.addColorStop(0.68, '#FFFFFF');
  stageGrad.addColorStop(1, theme.softBg);
  ctx.fillStyle = stageGrad;
  ctx.fillRect(MARGIN_X, stageY, CONTENT_W, stageH);

  // Subtle pastel geometric corner flourishes (airy textbook stationery feel)
  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(MARGIN_X + CONTENT_W - 36, stageY + 34, 52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(MARGIN_X + CONTENT_W - 36, stageY + 34, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = theme.accent;
  ctx.beginPath();
  ctx.arc(MARGIN_X + 18, stageY + stageH - 12, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = 0.13;
  drawStarIcon(ctx, MARGIN_X + CONTENT_W - 118, stageY + 26, 9, 3.8, theme.primary);
  drawStarIcon(ctx, MARGIN_X + 52, stageY + stageH - 34, 7.5, 3.2, theme.accent);
  ctx.restore();

  // ---- ROW 1: Official Brand Lockup (Logo) & Unboxed Academic Classification ----
  if (options.showBrandIdentity) {
    const logoSize = 40;
    const logoX = MARGIN_X + 22;
    const logoY = stageY + (brandH - logoSize) / 2;
    if (assets.brandLogo) {
      drawClippedLogo(ctx, assets.brandLogo, logoX, logoY, logoSize, 10, theme.border);
    } else {
      drawRoundedRect(ctx, logoX, logoY, logoSize, logoSize, 10, theme.primary);
      drawShieldIcon(ctx, logoX + 10, logoY + 9, 20, '#FFFFFF');
    }

    const textX = logoX + logoSize + 12;
    ctx.font = `800 10px ${DISPLAY_FONT}`;
    ctx.fillStyle = theme.primary;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Đ Ộ I   C H I Ế N   B I N H', textX, stageY + 13);

    ctx.font = `800 16px ${DISPLAY_FONT}`;
    ctx.fillStyle = '#0F172A';
    ctx.fillText('Vương Quốc Tri Thức', textX, stageY + 27);

    ctx.font = `800 12.5px ${DISPLAY_FONT}`;
    ctx.fillStyle = theme.primary;
    ctx.textAlign = 'right';
    ctx.fillText(theme.motifLabel.toUpperCase(), MARGIN_X + CONTENT_W - 22, stageY + 14);

    ctx.font = `600 11.5px ${BODY_FONT}`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(
      `${options.template === 'exam' ? 'Đề kiểm tra' : 'Phiếu luyện tập'} · Lớp 4`,
      MARGIN_X + CONTENT_W - 22,
      stageY + 32,
    );

    // Whisper hairline divider separating Brand Row from Editorial Title
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X + 22, stageY + brandH);
    ctx.lineTo(MARGIN_X + CONTENT_W - 22, stageY + brandH);
    ctx.stroke();
  }

  // ---- ROW 2: Centered Editorial Title & Structured Unboxed Metadata ----
  const centerX = MARGIN_X + CONTENT_W / 2;
  let curY = stageY + brandH + 14;

  if (!options.showBrandIdentity) {
    ctx.font = `800 11px ${DISPLAY_FONT}`;
    ctx.fillStyle = theme.primary;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `${theme.motifLabel.toUpperCase()} · ${options.template === 'exam' ? 'ĐỀ KIỂM TRA' : 'PHIẾU LUYỆN TẬP'}`,
      centerX,
      curY,
    );
    curY += 20;
  }

  curY = drawCenteredRichLines(ctx, titleLines, centerX, curY, titleSize, 800, theme.badgeText);

  // Delicate ornamental golden-star divider rule
  const divY = curY + 10;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(centerX - 60, divY);
  ctx.lineTo(centerX - 12, divY);
  ctx.moveTo(centerX + 12, divY);
  ctx.lineTo(centerX + 60, divY);
  ctx.stroke();
  drawStarIcon(ctx, centerX, divY, 5.5, 2.3, theme.accent);

  // Clean unboxed metadata row with vertical hairline separators
  const metaY = divY + 14;
  const metaParts: Array<{ text: string; color: string; weight: number }> = [
    { text: model.subtitle, color: '#475569', weight: 600 },
    { text: `${model.totalQuestions} câu hỏi`, color: '#1E293B', weight: 700 },
  ];
  if (options.durationMinutes) {
    metaParts.push({
      text: `Thời gian: ${options.durationMinutes} phút`,
      color: '#475569',
      weight: 600,
    });
  }
  if (model.examCode) {
    metaParts.push({
      text: `Mã đề: ${model.examCode}`,
      color: theme.primary,
      weight: 800,
    });
  }

  const sepText = '  |  ';
  ctx.font = `600 12.5px ${BODY_FONT}`;
  const sepW = ctx.measureText(sepText).width;
  const measuredParts = metaParts.map((p) => {
    ctx.font = `${p.weight} 12.5px ${BODY_FONT}`;
    return { ...p, width: ctx.measureText(p.text).width };
  });
  const totalMetaW =
    measuredParts.reduce((sum, p) => sum + p.width, 0) +
    sepW * Math.max(0, measuredParts.length - 1);
  let mx = centerX - totalMetaW / 2;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  measuredParts.forEach((part, idx) => {
    if (idx > 0) {
      ctx.font = `400 12.5px ${BODY_FONT}`;
      ctx.fillStyle = '#CBD5E1';
      ctx.fillText(sepText, mx, metaY);
      mx += sepW;
    }
    ctx.font = `${part.weight} 12.5px ${BODY_FONT}`;
    ctx.fillStyle = part.color;
    ctx.fillText(part.text, mx, metaY);
    mx += part.width;
  });

  // ---- ROW 3: Seamless Student Info & Evaluation Panel ----
  const infoY = stageY + stageH;
  ctx.fillStyle = theme.softBg;
  ctx.fillRect(MARGIN_X, infoY, CONTENT_W, infoH);

  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, infoY);
  ctx.lineTo(MARGIN_X + CONTENT_W, infoY);
  ctx.stroke();

  if (options.template === 'exam') {
    const scoreW = 165;
    const scoreX = MARGIN_X + CONTENT_W - scoreW;
    const commentY = infoY + topExamH;

    // Score box background & bottom full-width comment background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(scoreX, infoY + 1, scoreW, topExamH);
    ctx.fillRect(MARGIN_X, commentY, CONTENT_W, commentExamH);

    // Clean hairline dividers
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(scoreX, infoY);
    ctx.lineTo(scoreX, commentY);
    ctx.moveTo(MARGIN_X, commentY);
    ctx.lineTo(MARGIN_X + CONTENT_W, commentY);
    ctx.stroke();

    const leftPadX = MARGIN_X + 20;
    const leftEndX = scoreX - 18;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    // Row 1: Trường
    ctx.font = `700 13.5px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const schoolLbl = 'Trường:';
    ctx.fillText(schoolLbl, leftPadX, infoY + 13);
    const schoolValX = leftPadX + ctx.measureText(schoolLbl).width + 8;
    if (options.schoolName.trim()) {
      ctx.font = `600 13.5px ${BODY_FONT}`;
      ctx.fillStyle = '#0F172A';
      ctx.fillText(options.schoolName.trim(), schoolValX, infoY + 13);
    } else {
      drawDottedSegment(ctx, schoolValX, leftEndX, infoY + 26);
    }

    // Row 2: Họ và tên học sinh
    ctx.font = `700 13.5px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const nameLbl = 'Họ và tên học sinh:';
    ctx.fillText(nameLbl, leftPadX, infoY + 40);
    const nameLineX = leftPadX + ctx.measureText(nameLbl).width + 8;
    const studentNameText = options.studentName?.trim() ?? '';
    if (studentNameText) {
      ctx.font = `700 13.5px ${BODY_FONT}`;
      ctx.fillStyle = '#0F172A';
      ctx.fillText(studentNameText, nameLineX, infoY + 40, Math.max(80, leftEndX - nameLineX));
    } else {
      drawDottedSegment(ctx, nameLineX, leftEndX, infoY + 53);
    }

    // Row 3: Lớp & Ngày kiểm tra
    ctx.font = `700 13.5px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const clsLbl = 'Lớp:';
    ctx.fillText(clsLbl, leftPadX, infoY + 67);
    const clsValX = leftPadX + ctx.measureText(clsLbl).width + 6;
    let dateStartX = clsValX + 80;
    if (options.className.trim()) {
      ctx.font = `700 13.5px ${BODY_FONT}`;
      ctx.fillStyle = '#0F172A';
      ctx.fillText(options.className.trim(), clsValX, infoY + 67);
      dateStartX = Math.max(
        clsValX + ctx.measureText(options.className.trim()).width + 26,
        leftPadX + 145,
      );
    } else {
      drawDottedSegment(ctx, clsValX, clsValX + 68, infoY + 80);
      dateStartX = clsValX + 88;
    }
    ctx.font = `700 13.5px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const dateLbl = 'Ngày kiểm tra:';
    ctx.fillText(dateLbl, dateStartX, infoY + 67);
    ctx.font = `600 13.5px ${BODY_FONT}`;
    ctx.fillStyle = '#334155';
    ctx.fillText('.... / .... / 20....', dateStartX + ctx.measureText(dateLbl).width + 8, infoY + 67);

    // Dedicated ĐIỂM SỐ box
    ctx.font = `800 12px ${DISPLAY_FONT}`;
    ctx.fillStyle = theme.primary;
    ctx.textAlign = 'center';
    ctx.fillText('ĐIỂM SỐ', scoreX + scoreW / 2, infoY + 12);

    // Bottom Full-Width Comment Tier: "Nhận xét của GV/ PH:" + 3 spacious dotted lines
    ctx.font = `800 13px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const commentLbl = 'Nhận xét của GV/ PH:';
    ctx.fillText(commentLbl, leftPadX, commentY + 14);
    const commentLine1X = leftPadX + ctx.measureText(commentLbl).width + 10;
    const fullRightX = MARGIN_X + CONTENT_W - 20;
    drawDottedSegment(ctx, commentLine1X, fullRightX, commentY + 27, '#94A3B8');
    drawDottedSegment(ctx, leftPadX, fullRightX, commentY + 58, '#94A3B8');
    drawDottedSegment(ctx, leftPadX, fullRightX, commentY + 89, '#94A3B8');
  } else {
    // Clean 2-column Worksheet Panel: Left Flex-Aligned Info + Right White Self-Rating Cell
    const rateW = 165;
    const rateX = MARGIN_X + CONTENT_W - rateW;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(rateX, infoY + 1, rateW, infoH);

    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(rateX, infoY);
    ctx.lineTo(rateX, infoY + infoH);
    ctx.stroke();

    const leftPadX = MARGIN_X + 20;
    const leftEndX = rateX - 18;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    // Row 1: Họ và tên + Lớp (single line, zero wrap)
    const row1Y = infoY + 18;
    ctx.font = `700 14px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const nameLbl = 'Họ và tên:';
    ctx.fillText(nameLbl, leftPadX, row1Y);
    const nameLineStartX = leftPadX + ctx.measureText(nameLbl).width + 8;

    const clsText = options.className.trim();
    const clsLbl = 'Lớp:';
    ctx.font = `700 14px ${BODY_FONT}`;
    const clsLblW = ctx.measureText(clsLbl).width;
    const clsValW = clsText ? ctx.measureText(clsText).width : 58;
    const clsBlockX = leftEndX - (clsLblW + 6 + clsValW);

    const studentNameText = options.studentName?.trim() ?? '';
    if (studentNameText) {
      ctx.font = `700 14px ${BODY_FONT}`;
      ctx.fillStyle = '#0F172A';
      ctx.fillText(
        studentNameText,
        nameLineStartX,
        row1Y,
        Math.max(80, clsBlockX - 16 - nameLineStartX),
      );
    } else {
      drawDottedSegment(ctx, nameLineStartX, clsBlockX - 16, row1Y + 14);
    }
    ctx.font = `700 14px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    ctx.fillText(clsLbl, clsBlockX, row1Y);
    if (clsText) {
      ctx.fillStyle = '#0F172A';
      ctx.fillText(clsText, clsBlockX + clsLblW + 6, row1Y);
    } else {
      drawDottedSegment(ctx, clsBlockX + clsLblW + 6, leftEndX, row1Y + 14);
    }

    // Row 2: Ngày làm bài + Lời khen (single line, zero wrap)
    const row2Y = infoY + 50;
    ctx.font = `700 14px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const dateLbl = 'Ngày làm bài:';
    ctx.fillText(dateLbl, leftPadX, row2Y);
    const dateValX = leftPadX + ctx.measureText(dateLbl).width + 7;
    ctx.font = `600 14px ${BODY_FONT}`;
    ctx.fillStyle = '#334155';
    const datePlaceholder = '.... / .... / 20....';
    ctx.fillText(datePlaceholder, dateValX, row2Y);
    const praiseX = dateValX + ctx.measureText(datePlaceholder).width + 20;

    ctx.font = `700 14px ${BODY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    const praiseLbl = 'Lời khen:';
    ctx.fillText(praiseLbl, praiseX, row2Y);
    const praiseLineStartX = praiseX + ctx.measureText(praiseLbl).width + 8;
    drawDottedSegment(ctx, praiseLineStartX, leftEndX, row2Y + 14);

    // Right Self-Rating Cell
    ctx.font = `800 11.5px ${DISPLAY_FONT}`;
    ctx.fillStyle = theme.badgeText;
    ctx.textAlign = 'center';
    ctx.fillText('TỰ ĐÁNH GIÁ', rateX + rateW / 2, infoY + 18);
    for (let s = 0; s < 5; s += 1) {
      drawStarIcon(ctx, rateX + 34 + s * 24, infoY + 52, 9.5, 4.4, undefined, '#F59E0B');
    }
  }

  ctx.restore(); // End inner rounded clip

  // Re-stroke refined outer rounded border
  drawRoundedRect(ctx, MARGIN_X, book.y, CONTENT_W, totalH, 16, undefined, theme.border, 1.5);
  ctx.restore();

  book.y += totalH + 16;
}

function drawSectionHeader(
  book: A4PageBook,
  title: string,
  subtitle: string | undefined,
  model: PrintableWorksheetModel,
): void {
  const { theme } = model;
  const tagH = 29;
  const h = subtitle ? tagH + 22 : tagH + 4;
  book.ensureSpace(h + 80); // Keep section header with first question!

  const { ctx } = book;
  ctx.font = `800 14.5px ${DISPLAY_FONT}`;
  const tagW = Math.min(CONTENT_W - 24, ctx.measureText(title).width + 26);

  drawRoundedRect(ctx, MARGIN_X, book.y, tagW, tagH, 8, theme.primary);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, MARGIN_X + 13, book.y + tagH / 2 + 0.5);

  // Horizontal accent hairline extending across the right
  if (tagW + 14 < CONTENT_W) {
    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X + tagW + 12, book.y + tagH / 2);
    ctx.lineTo(MARGIN_X + CONTENT_W, book.y + tagH / 2);
    ctx.stroke();
  }

  if (subtitle) {
    ctx.font = `500 12.5px ${BODY_FONT}`;
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(subtitle, MARGIN_X + 4, book.y + tagH + 5);
  }

  book.y += h + 10;
}

/**
 * Draws a single question card onto a temporary measurement pass or actual page.
 * When `dryRun === true`, computes exact pixel height without painting pixels so
 * page breaks never slice a question card in half.
 */
function renderQuestionCard(
  ctx: CanvasRenderingContext2D,
  item: PrintableQuestionItem,
  model: PrintableWorksheetModel,
  assets: LoadedAssets,
  startY: number,
  dryRun: boolean,
): number {
  const { question: q } = item;
  const { theme, options } = model;
  const isLarge = options.fontScale === 'large';
  const bodySize = isLarge ? 18 : 16;
  const lineH = isLarge ? 29 : 25;
  const writeSpacing = isLarge ? 38 : 35;

  const padX = 16;
  const padY = 14;
  const innerX = MARGIN_X + padX;
  const innerW = CONTENT_W - padX * 2;
  let curY = startY + padY;

  // 1. Optional QR Listening Card or Shared Reference Tag (clean Cambridge-style listening block)
  if (item.audioQr?.showQrCard) {
    const qrBoxH = 90;
    if (!dryRun) {
      drawRoundedRect(ctx, innerX, curY, innerW, qrBoxH, 11, '#F5F7FF', '#A5B4FC', 1.2);
      const qrImg = assets.qrImages.get(item.audioQr.qrUrl);
      const qrSize = 74;
      drawRoundedRect(ctx, innerX + 8, curY + 8, qrSize, qrSize, 8, '#FFFFFF', '#C7D2FE', 1);
      if (qrImg) {
        ctx.drawImage(qrImg, innerX + 11, curY + 11, qrSize - 6, qrSize - 6);
      }

      const textX = innerX + qrSize + 20;
      const kickerText = item.audioQr.sharedQuestionRange
        ? `BÀI NGHE TIẾNG ANH  ·  ${item.audioQr.sharedQuestionRange.toUpperCase()}`
        : 'BÀI NGHE TIẾNG ANH';
      ctx.font = `800 11px ${DISPLAY_FONT}`;
      ctx.fillStyle = '#4338CA';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(kickerText, textX, curY + 13);

      ctx.font = `800 14.5px ${BODY_FONT}`;
      ctx.fillStyle = '#1E1B4B';
      ctx.fillText('Quét mã QR bằng điện thoại để mở file nghe', textX, curY + 33);

      ctx.font = `500 12px ${BODY_FONT}`;
      ctx.fillStyle = '#3730A3';
      ctx.fillText(
        'Mở Camera điện thoại → Đưa vào mã QR → Bấm Nghe bài nghe (có tốc độ chậm 0.8x).',
        textX,
        curY + 56,
      );
    }
    curY += qrBoxH + 10;
  } else if (item.audioQr) {
    const tagH = 22;
    if (!dryRun) {
      ctx.font = `700 12.5px ${BODY_FONT}`;
      ctx.fillStyle = '#4338CA';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`🎧  ${item.audioQr.trackLabel}`, innerX + 2, curY + tagH / 2);
    }
    curY += tagH + 6;
  }

  // 2. Question Header: Colored `Câu X` badge + Prompt (no per-question points)
  const qBadgeLabel = `Câu ${item.displayNumber}`;
  ctx.font = `800 ${isLarge ? 15 : 14}px ${DISPLAY_FONT}`;
  const qBadgeW = Math.max(64, ctx.measureText(qBadgeLabel).width + 20);
  const qBadgeH = isLarge ? 28 : 26;

  const promptX = innerX + qBadgeW + 10;
  const promptMaxW = innerW - qBadgeW - 10;
  const promptRenderText = item.inlinePromptBlankSpec
    ? item.inlinePromptBlankSpec.segments
        .map((seg) =>
          seg.type === 'blank'
            ? ` ⟦BLANK:${Math.round(seg.widthMm * 3.65)}:${theme.primary}⟧ `
            : seg.text,
        )
        .join('')
    : item.cleanPrompt;
  const promptLines = layoutRichText(
    ctx,
    promptRenderText,
    promptMaxW,
    bodySize,
    700,
    lineH,
  );
  const promptTotalH = Math.max(
    qBadgeH,
    promptLines.reduce((sum, l) => sum + l.height, 0),
  );

  if (!dryRun) {
    drawRoundedRect(ctx, innerX, curY, qBadgeW, qBadgeH, 8, theme.primary);
    ctx.font = `800 ${isLarge ? 15 : 14}px ${DISPLAY_FONT}`;
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(qBadgeLabel, innerX + qBadgeW / 2, curY + qBadgeH / 2 + 0.5);

    drawRichLines(ctx, promptLines, promptX, curY, bodySize, 700, '#0F172A');
  }
  curY += promptTotalH + 8;

  // 3. Optional Context Passage
  const hideExternalPassage = Boolean(item.vietnameseInlinePassage?.suppressExternalPassage);
  if (q.contextPassage?.trim() && !hideExternalPassage) {
    const passLines = layoutRichText(
      ctx,
      q.contextPassage,
      innerW - 28,
      bodySize - 0.5,
      500,
      lineH - 1,
    );
    const passH = passLines.reduce((s, l) => s + l.height, 0) + 18;
    if (!dryRun) {
      drawRoundedRect(ctx, innerX, curY, innerW, passH, 10, theme.softBg, theme.border, 1);
      drawRichLines(ctx, passLines, innerX + 14, curY + 9, bodySize - 0.5, 500, '#1E293B');
    }
    curY += passH + 10;
  }

  // 4. Question-Type-Specific Paper Body Closure (supports both full-width and compact side_left)
  const isEnglish = q.subjectId === 'tieng_anh';
  const renderBody = (
    bodyX: number,
    bodyStartY: number,
    bodyW: number,
    compactSideLayout: boolean,
    bodyDryRun: boolean,
  ): number => {
    const innerX = bodyX;
    const innerW = bodyW;
    const dryRun = bodyDryRun;
    let curY = bodyStartY;

    switch (q.type) {
    case 'multiple_choice': {
      const opts = item.mcOptions ?? [];
      const maxVisibleLen = Math.max(
        ...opts.map((o) => stripInlineFormatting(o.text).trim().length),
        0,
      );
      const cols = compactSideLayout
        ? opts.length === 4 && maxVisibleLen <= 14
          ? 2
          : 1
        : (item.mcColumns ?? 2);
      const gapX = 12;
      const gapY = 9;
      const colW = (innerW - gapX * (cols - 1)) / cols;

      for (let rowStart = 0; rowStart < opts.length; rowStart += cols) {
        const rowOpts = opts.slice(rowStart, rowStart + cols);
        let rowMaxH = 38;
        const optLayouts = rowOpts.map((opt) => {
          const oImgUrl = getSafeMediaUrl(opt.imageUrl);
          const oImg = oImgUrl ? assets.images.get(oImgUrl) : undefined;
          let imgDrawW = 0;
          let imgDrawH = 0;
          if (oImg) {
            const sc = Math.min((colW - 50) / oImg.naturalWidth, 82 / oImg.naturalHeight, 1);
            imgDrawW = Math.round(oImg.naturalWidth * sc);
            imgDrawH = Math.round(oImg.naturalHeight * sc);
          }
          const lines = opt.text.trim()
            ? layoutRichText(ctx, opt.text, colW - 48, bodySize - 0.5, 500, lineH - 2)
            : [];
          const textH = lines.reduce((s, l) => s + l.height, 0);
          const boxH = Math.max(38, 16 + (imgDrawH > 0 ? imgDrawH + 6 : 0) + textH);
          if (boxH > rowMaxH) rowMaxH = boxH;
          return { opt, oImg, imgDrawW, imgDrawH, lines };
        });

        if (!dryRun) {
          optLayouts.forEach((ol, cIdx) => {
            const ox = innerX + cIdx * (colW + gapX);
            // Open clean option on white card (no redundant box-in-box border)
            const cx = ox + 15;
            const cy = curY + 18;
            ctx.beginPath();
            ctx.arc(cx, cy, 12, 0, Math.PI * 2);
            ctx.fillStyle = theme.softBg;
            ctx.fill();
            ctx.strokeStyle = theme.primary;
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.font = `800 13px ${BODY_FONT}`;
            ctx.fillStyle = theme.badgeText;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ol.opt.letter, cx, cy + 0.5);

            let oy = curY + 6;
            if (ol.oImg && ol.imgDrawW > 0) {
              drawRoundedRect(ctx, ox + 34, oy, ol.imgDrawW + 8, ol.imgDrawH + 8, 6, '#FFFFFF', '#E2E8F0', 1);
              ctx.drawImage(ol.oImg, ox + 38, oy + 4, ol.imgDrawW, ol.imgDrawH);
              oy += ol.imgDrawH + 12;
            }
            if (ol.lines.length > 0) {
              drawRichLines(ctx, ol.lines, ox + 36, oy, bodySize - 0.5, 500, '#0F172A');
            }
          });
        }
        curY += rowMaxH + gapY;
      }
      break;
    }

    case 'multi_part_choice': {
      const trueLbl = q.trueLabel ?? (isEnglish ? 'T' : 'Đ');
      const falseLbl = q.falseLabel ?? (isEnglish ? 'F' : 'S');
      const colCheckW = 54;
      const textColW = innerW - colCheckW * 2;
      const headerH = 34;

      const rows = q.statements.map((st) => {
        const lines = layoutRichText(
          ctx,
          `${st.label} ${st.text}`,
          textColW - 22,
          bodySize - 0.5,
          500,
          lineH - 2,
        );
        const h = Math.max(36, lines.reduce((s, l) => s + l.height, 0) + 14);
        return { lines, h };
      });
      const tableH = headerH + rows.reduce((s, r) => s + r.h, 0);

      if (!dryRun) {
        drawRoundedRect(ctx, innerX, curY, innerW, tableH, 10, '#FFFFFF', theme.border, 1.6);
        // Header background
        drawRoundedRect(ctx, innerX + 1, curY + 1, innerW - 2, headerH, 9, theme.softBg);
        ctx.font = `800 13.5px ${BODY_FONT}`;
        ctx.fillStyle = theme.badgeText;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          isEnglish ? 'Statement' : 'Nội dung phát biểu',
          innerX + 12,
          curY + headerH / 2,
        );

        ctx.textAlign = 'center';
        ctx.fillStyle = '#047857';
        ctx.fillText(trueLbl, innerX + textColW + colCheckW / 2, curY + headerH / 2);
        ctx.fillStyle = '#BE123C';
        ctx.fillText(falseLbl, innerX + textColW + colCheckW * 1.5, curY + headerH / 2);

        let ry = curY + headerH;
        rows.forEach((row, idx) => {
          if (idx % 2 === 1) {
            ctx.fillStyle = '#F8FAFC';
            ctx.fillRect(innerX + 1, ry, innerW - 2, row.h);
          }
          ctx.strokeStyle = '#E2E8F0';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(innerX, ry);
          ctx.lineTo(innerX + innerW, ry);
          ctx.stroke();

          drawRichLines(ctx, row.lines, innerX + 12, ry + 7, bodySize - 0.5, 500, '#0F172A');

          // Checkboxes
          const boxSize = 18;
          const by = ry + (row.h - boxSize) / 2;
          drawRoundedRect(
            ctx,
            innerX + textColW + (colCheckW - boxSize) / 2,
            by,
            boxSize,
            boxSize,
            4,
            '#FFFFFF',
            '#10B981',
            1.8,
          );
          drawRoundedRect(
            ctx,
            innerX + textColW + colCheckW + (colCheckW - boxSize) / 2,
            by,
            boxSize,
            boxSize,
            4,
            '#FFFFFF',
            '#F43F5E',
            1.8,
          );
          ry += row.h;
        });

        // Vertical dividers
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(innerX + textColW, curY);
        ctx.lineTo(innerX + textColW, curY + tableH);
        ctx.moveTo(innerX + textColW + colCheckW, curY);
        ctx.lineTo(innerX + textColW + colCheckW, curY + tableH);
        ctx.stroke();
      }
      curY += tableH + 8;
      break;
    }

    case 'vertical_math': {
      const dispOp = q.operator === '-' ? '−' : q.operator;
      const expr = `${q.operandA} ${dispOp} ${q.operandB} = ......................`;
      const pillH = 34;
      const gridH = 174;
      if (!dryRun) {
        ctx.font = `800 ${bodySize + 1}px ${BODY_FONT}`;
        const pw = Math.min(innerW, ctx.measureText(expr).width + 32);
        drawRoundedRect(ctx, innerX, curY, pw, pillH, 10, theme.softBg, theme.border, 1.6);
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(expr, innerX + 16, curY + pillH / 2);

        const gy = curY + pillH + 10;
        drawRoundedRect(ctx, innerX, gy, innerW, gridH, 10, '#FFFFFF', theme.border, 1.6);
        // Subtle 22px squared grid
        ctx.save();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 0.8;
        for (let gx = innerX + 22; gx < innerX + innerW; gx += 22) {
          ctx.beginPath();
          ctx.moveTo(gx, gy + 2);
          ctx.lineTo(gx, gy + gridH - 2);
          ctx.stroke();
        }
        for (let lineY = gy + 22; lineY < gy + gridH; lineY += 22) {
          ctx.beginPath();
          ctx.moveTo(innerX + 2, lineY);
          ctx.lineTo(innerX + innerW - 2, lineY);
          ctx.stroke();
        }
        ctx.restore();
        drawRoundedRect(ctx, innerX + 10, gy + 8, 178, 22, 6, theme.softBg);
        ctx.font = `700 12px ${BODY_FONT}`;
        ctx.fillStyle = theme.badgeText;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('Đặt tính rồi tính vào ô lưới:', innerX + 18, gy + 19);
      }
      curY += pillH + 10 + gridH + 8;
      break;
    }

    case 'convenient_calc': {
      if (item.vietnameseInlinePassage) {
        const spec = item.vietnameseInlinePassage;
        if (spec.quickChoices.length > 0) {
          const bankStr = `Gợi ý từ/dấu điền:  ${spec.quickChoices.map((c) => `[ ${c.label} ]`).join('   ')}`;
          const bLines = layoutRichText(ctx, bankStr, innerW - 24, bodySize - 1, 700, lineH - 2);
          const bH = bLines.reduce((s, l) => s + l.height, 0) + 14;
          if (!dryRun) {
            drawRoundedRect(ctx, innerX, curY, innerW, bH, 10, theme.softAccentBg, theme.border, 1.4);
            drawRichLines(ctx, bLines, innerX + 12, curY + 7, bodySize - 1, 700, theme.badgeText);
          }
          curY += bH + 8;
        }

        const renderedText =
          spec.mode === 'passage'
            ? [
                ...spec.headingLines,
                ...spec.paragraphs.map((p) =>
                  p.tokens
                    .map((tk) =>
                      tk.type === 'text'
                        ? tk.text
                        : ` ${tk.slotLabel} ${spec.isCompactInput ? '........' : '....................'} `,
                    )
                    .join(''),
                ),
              ].join('\n')
            : spec.sentenceRows
                .map((row) =>
                  row.tokens
                    .map((tk) =>
                      tk.type === 'text'
                        ? tk.text
                        : spec.isCompactInput
                          ? ' ........ '
                          : ' .................... ',
                    )
                    .join(''),
                )
                .join('\n');

        const pLines = layoutRichText(ctx, renderedText, innerW - 26, bodySize, 500, lineH + 4);
        const pH = pLines.reduce((s, l) => s + l.height, 0) + 18;
        if (!dryRun) {
          drawRoundedRect(ctx, innerX, curY, innerW, pH, 10, '#FFFFFF', theme.border, 1.4);
          drawRichLines(ctx, pLines, innerX + 13, curY + 9, bodySize, 500, '#0F172A');
        }
        curY += pH + 8;
      } else {
        if (item.normalizedInlineBlankExpr) {
          const tokens = parseInlineLetterBlankTokens(item.normalizedInlineBlankExpr);
          const boxW = 28;
          const boxH = 32;
          const gapX = 5;
          const spaceW = 16;
          const rowGapY = 8;
          let bx = innerX;
          let by = curY;
          let rowsUsed = 1;

          for (const tok of tokens) {
            if (tok.kind === 'space') {
              if (bx > innerX) {
                bx += spaceW;
              }
              continue;
            }
            if (bx + boxW > innerX + innerW && bx > innerX) {
              bx = innerX;
              by += boxH + rowGapY;
              rowsUsed += 1;
            }
            if (!dryRun) {
              if (tok.kind === 'blank') {
                drawRoundedRect(ctx, bx, by, boxW, boxH, 6, '#FFFFFF', theme.primary, 1.8);
              } else {
                drawRoundedRect(ctx, bx, by, boxW, boxH, 6, '#F1F5F9', '#CBD5E1', 1.2);
                ctx.font = `800 15px ${BODY_FONT}`;
                ctx.fillStyle = '#0F172A';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(tok.value, bx + boxW / 2, by + boxH / 2 + 0.5);
              }
            }
            bx += boxW + gapX;
          }
          curY += rowsUsed * boxH + (rowsUsed - 1) * rowGapY + 12;
        } else if (q.underlineSentence) {
          const uLines = layoutRichText(ctx, q.underlineSentence, innerW - 24, bodySize, 600, lineH);
          const uH = uLines.reduce((s, l) => s + l.height, 0) + 16;
          if (!dryRun) {
            drawRoundedRect(ctx, innerX, curY, innerW, uH, 10, '#FFFFFF', theme.border, 1.5);
            drawRichLines(ctx, uLines, innerX + 12, curY + 8, bodySize, 600, '#0F172A');
          }
          curY += uH + 10;
        } else if (parseWordBoxExpression(q.expression)) {
          const wb = parseWordBoxExpression(q.expression)!;
          const chipPadX = 9;
          const chipH = Math.round(bodySize + 10);
          const chipGapX = 7;
          const chipGapY = 7;
          const boxPadX = 12;
          const boxPadY = 9;
          ctx.font = `800 ${bodySize - 1.5}px ${BODY_FONT}`;
          const labelStr = `${wb.label}:`;
          const labelW = ctx.measureText(labelStr).width + 10;

          let cx = innerX + boxPadX + labelW;
          let cy = curY + boxPadY;
          const maxRight = innerX + innerW - boxPadX;
          const chipPlacements: Array<{ word: string; x: number; y: number; w: number }> = [];

          for (const word of wb.words) {
            ctx.font = `700 ${bodySize - 1}px ${BODY_FONT}`;
            const w = Math.ceil(ctx.measureText(stripInlineFormatting(word)).width) + chipPadX * 2;
            if (cx + w > maxRight && cx > innerX + boxPadX) {
              cx = innerX + boxPadX;
              cy += chipH + chipGapY;
            }
            chipPlacements.push({ word, x: cx, y: cy, w });
            cx += w + chipGapX;
          }

          const wbH = cy - curY + chipH + boxPadY;
          if (!dryRun) {
            drawRoundedRect(ctx, innerX, curY, innerW, wbH, 10, theme.softAccentBg, theme.border, 1.4);
            ctx.font = `800 ${bodySize - 1.5}px ${BODY_FONT}`;
            ctx.fillStyle = theme.badgeText;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(labelStr, innerX + boxPadX, curY + boxPadY + chipH / 2);

            for (const cp of chipPlacements) {
              drawRoundedRect(ctx, cp.x, cp.y, cp.w, chipH, 7, '#FFFFFF', theme.border, 1.2);
              const wLines = layoutRichText(ctx, cp.word, cp.w - chipPadX, bodySize - 1, 700, chipH);
              drawRichLines(ctx, wLines, cp.x + chipPadX, cp.y, bodySize - 1, 700, '#0F172A');
            }
          }
          curY += wbH + 10;
        } else if (q.expression?.trim()) {
          const eLines = layoutRichText(ctx, q.expression, innerW - 24, bodySize, 700, lineH);
          const eH = eLines.reduce((s, l) => s + l.height, 0) + 14;
          if (!dryRun) {
            drawRoundedRect(ctx, innerX, curY, innerW, eH, 10, theme.softBg, theme.border, 1.5);
            drawRichLines(ctx, eLines, innerX + 12, curY + 7, bodySize, 700, '#0F172A');
          }
          curY += eH + 10;
        }

        // Fill-in steps (suppressed for square letter-blank boxes so students write straight in the boxes)
        if (!item.normalizedInlineBlankExpr) {
          const twoCols =
            !compactSideLayout &&
            q.steps.length >= 2 &&
            !(item.convenientCalcExtraLines && item.convenientCalcExtraLines > 0) &&
            q.steps.every(
              (st) => st.label.length <= 28 && st.displayAnswer.length <= 16 && !st.label.includes('\n'),
            );
          const cols = twoCols ? 2 : 1;
          const colW = cols === 2 ? (innerW - 18) / 2 : innerW;

          for (let r = 0; r < q.steps.length; r += cols) {
            const rowSteps = q.steps.slice(r, r + cols);
            let rowH = lineH + 10;
            const prepared = rowSteps.map((st, offset) => {
              const idx = r + offset;
              const prefix =
                q.steps.length > 1 && !/^[a-z0-9][).]/i.test(st.label.trim()) ? `${idx + 1}. ` : '';
              const full = `${prefix}${st.label}  ............................`;
              const lines = layoutRichText(ctx, full, colW - 8, bodySize - 0.5, 600, lineH + 4);
              const h = Math.max(lineH + 10, lines.reduce((s, l) => s + l.height, 0) + 4);
              if (h > rowH) rowH = h;
              return lines;
            });
            if (!dryRun) {
              prepared.forEach((lines, cIdx) => {
                drawRichLines(
                  ctx,
                  lines,
                  innerX + cIdx * (colW + 18),
                  curY,
                  bodySize - 0.5,
                  600,
                  '#0F172A',
                );
              });
            }
            curY += rowH + 4;
          }
        }

        // Extra spacious work lines for Math multi-step convenient calculations
        if (item.convenientCalcExtraLines && item.convenientCalcExtraLines > 0) {
          const workH = 26 + item.convenientCalcExtraLines * writeSpacing + 12;
          if (!dryRun) {
            drawRoundedRect(ctx, innerX, curY, innerW, workH, 10, '#FFFFFF', '#E2E8F0', 1.2);
            ctx.font = `700 12.5px ${BODY_FONT}`;
            ctx.fillStyle = theme.badgeText;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText('Trình bày cách tính:', innerX + 12, curY + 8);
            drawDashedWritingLines(
              ctx,
              innerX + 12,
              curY + 24,
              innerW - 24,
              item.convenientCalcExtraLines,
              writeSpacing,
              '#CBD5E1',
            );
          }
          curY += workH + 8;
        }
      }
      break;
    }

    case 'word_problem': {
      const showSeparate =
        Boolean(q.problemText?.trim()) && q.problemText.trim() !== item.cleanPrompt.trim();
      if (showSeparate) {
        const pLines = layoutRichText(ctx, q.problemText, innerW - 24, bodySize - 0.5, 500, lineH);
        const pH = pLines.reduce((s, l) => s + l.height, 0) + 16;
        if (!dryRun) {
          drawRoundedRect(ctx, innerX, curY, innerW, pH, 10, theme.softBg, theme.border, 1.4);
          drawRichLines(ctx, pLines, innerX + 12, curY + 8, bodySize - 0.5, 500, '#0F172A');
        }
        curY += pH + 10;
      }

      const boxH = 38 + item.writingLinesCount * writeSpacing + 14;
      if (!dryRun) {
        drawRoundedRect(ctx, innerX, curY, innerW, boxH, 10, '#FFFFFF', '#E2E8F0', 1.1);
        // Classic primary notebook centered "——— Bài giải ———" heading
        const midX = innerX + innerW / 2;
        const headingY = curY + 20;
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(midX - 96, headingY);
        ctx.lineTo(midX - 42, headingY);
        ctx.moveTo(midX + 42, headingY);
        ctx.lineTo(midX + 96, headingY);
        ctx.stroke();
        ctx.font = `800 14.5px ${DISPLAY_FONT}`;
        ctx.fillStyle = theme.badgeText;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Bài giải', midX, headingY);

        drawDashedWritingLines(
          ctx,
          innerX + 14,
          curY + 34,
          innerW - 28,
          item.writingLinesCount,
          writeSpacing,
          '#CBD5E1',
        );
      }
      curY += boxH + 6;
      break;
    }

    case 'essay': {
      if (item.inlinePromptBlankSpec) {
        break;
      }
      if (item.essaySubparts && item.essaySubparts.length > 0) {
        for (const sub of item.essaySubparts) {
          const sLines = layoutRichText(
            ctx,
            `${sub.label} ${sub.text}`,
            innerW - 24,
            bodySize - 0.5,
            600,
            lineH - 1,
          );
          const textH = sLines.reduce((s, l) => s + l.height, 0);
          const boxH = 12 + textH + sub.lines * writeSpacing + 12;
          if (!dryRun) {
            drawRoundedRect(ctx, innerX, curY, innerW, boxH, 10, '#FFFFFF', '#E2E8F0', 1.2);
            drawRichLines(ctx, sLines, innerX + 12, curY + 10, bodySize - 0.5, 600, '#0F172A');
            drawDashedWritingLines(
              ctx,
              innerX + 12,
              curY + 10 + textH,
              innerW - 24,
              sub.lines,
              writeSpacing,
              '#CBD5E1',
            );
          }
          curY += boxH + 8;
        }
      } else if (item.writingLinesCount > 0) {
        const boxH = item.writingLinesCount * writeSpacing + 16;
        if (!dryRun) {
          drawRoundedRect(ctx, innerX, curY, innerW, boxH, 10, '#FFFFFF', '#E2E8F0', 1.2);
          drawDashedWritingLines(
            ctx,
            innerX + 14,
            curY + 4,
            innerW - 28,
            item.writingLinesCount,
            writeSpacing,
            '#CBD5E1',
          );
        }
        curY += boxH + 6;
      }
      break;
    }

    case 'sentence_order': {
      const chips: string[] = q.words?.length ? q.words : q.correctSentence.split(' ');
      const chipText = chips.map((w) => `[ ${w} ]`).join('   ');
      const cLines = layoutRichText(ctx, chipText, innerW - 24, bodySize - 0.5, 700, lineH + 2);
      const chipBoxH = cLines.reduce((s, l) => s + l.height, 0) + 16;
      const writeCount = Math.max(1, item.writingLinesCount);
      if (!dryRun) {
        drawRoundedRect(ctx, innerX, curY, innerW, chipBoxH, 10, theme.softAccentBg, theme.border, 1.5);
        drawRichLines(ctx, cLines, innerX + 12, curY + 8, bodySize - 0.5, 700, '#0F172A');
        ctx.font = `800 16px ${BODY_FONT}`;
        ctx.fillStyle = theme.primary;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText('⟶', innerX + 2, curY + chipBoxH + writeSpacing + 2);
        drawDashedWritingLines(
          ctx,
          innerX + 26,
          curY + chipBoxH + 4,
          innerW - 26,
          writeCount,
          writeSpacing,
          theme.primary,
        );
      }
      curY += chipBoxH + 4 + writeCount * writeSpacing + 10;
      break;
    }

    case 'matching_pairs': {
      const display = item.matchingDisplay;
      if (display) {
        const midGap = 76;
        const colW = (innerW - midGap) / 2;
        const hdrH = 30;

        if (!dryRun) {
          drawRoundedRect(ctx, innerX, curY, colW, hdrH, 8, theme.softBg);
          ctx.font = `800 13.5px ${BODY_FONT}`;
          ctx.fillStyle = theme.badgeText;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            q.leftColumnTitle || (isEnglish ? 'Column A' : 'Cột A'),
            innerX + colW / 2,
            curY + hdrH / 2,
          );

          drawRoundedRect(ctx, innerX + colW + midGap, curY, colW, hdrH, 8, theme.softAccentBg);
          ctx.fillText(
            q.rightColumnTitle || (isEnglish ? 'Column B' : 'Cột B'),
            innerX + colW + midGap + colW / 2,
            curY + hdrH / 2,
          );
        }
        curY += hdrH + 8;

        for (let idx = 0; idx < display.leftItems.length; idx += 1) {
          const left = display.leftItems[idx];
          const right = display.rightItems[idx];
          const lLines = layoutRichText(ctx, left.text, colW - 50, bodySize - 1, 500, lineH - 2);
          const rLines = right
            ? layoutRichText(ctx, right.text, colW - 50, bodySize - 1, 500, lineH - 2)
            : [];
          const rowH = Math.max(
            40,
            lLines.reduce((s, l) => s + l.height, 0) + 14,
            rLines.reduce((s, l) => s + l.height, 0) + 14,
          );

          if (!dryRun) {
            // Left box
            drawRoundedRect(ctx, innerX, curY, colW, rowH, 10, '#FFFFFF', theme.border, 1.5);
            drawRoundedRect(ctx, innerX + 8, curY + (rowH - 22) / 2, 22, 22, 6, theme.primary);
            ctx.font = `800 12px ${BODY_FONT}`;
            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(left.num), innerX + 19, curY + rowH / 2);
            drawRichLines(ctx, lLines, innerX + 36, curY + 7, bodySize - 1, 500, '#0F172A');
            ctx.fillStyle = theme.primary;
            ctx.beginPath();
            ctx.arc(innerX + colW - 8, curY + rowH / 2, 4, 0, Math.PI * 2);
            ctx.fill();

            // Right box
            if (right) {
              const rx = innerX + colW + midGap;
              drawRoundedRect(ctx, rx, curY, colW, rowH, 10, '#FFFFFF', theme.accent, 1.5);
              ctx.fillStyle = theme.accent;
              ctx.beginPath();
              ctx.arc(rx + 8, curY + rowH / 2, 4, 0, Math.PI * 2);
              ctx.fill();
              drawRoundedRect(ctx, rx + 16, curY + (rowH - 22) / 2, 22, 22, 6, theme.accent);
              ctx.font = `800 12px ${BODY_FONT}`;
              ctx.fillStyle = '#FFFFFF';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(right.letter, rx + 27, curY + rowH / 2);
              drawRichLines(ctx, rLines, rx + 44, curY + 7, bodySize - 1, 500, '#0F172A');
            }
          }
          curY += rowH + 8;
        }
      }
      break;
    }

    case 'drag_drop': {
      const bankStr = `${isEnglish ? 'Word Bank' : 'Kho từ / thẻ'}:  ${q.items.map((it) => `[ ${it.label} ]`).join('   ')}`;
      const bLines = layoutRichText(ctx, bankStr, innerW - 24, bodySize - 1, 700, lineH);
      const bH = bLines.reduce((s, l) => s + l.height, 0) + 16;
      if (!dryRun) {
        drawRoundedRect(ctx, innerX, curY, innerW, bH, 10, theme.softAccentBg, theme.border, 1.5);
        drawRichLines(ctx, bLines, innerX + 12, curY + 8, bodySize - 1, 700, theme.badgeText);
      }
      curY += bH + 10;

      const cols = q.zones.length >= 2 ? 2 : 1;
      const zW = cols === 2 ? (innerW - 12) / 2 : innerW;
      for (let z = 0; z < q.zones.length; z += cols) {
        const pair = q.zones.slice(z, z + cols);
        const pairLineCounts = pair.map((_, cIdx) => item.dragDropZoneLines?.[z + cIdx] ?? 4);
        const maxLines = Math.max(...pairLineCounts, 4);
        const zH = 30 + maxLines * (writeSpacing - 3) + 14;
        if (!dryRun) {
          pair.forEach((zone, cIdx) => {
            const zx = innerX + cIdx * (zW + 12);
            const zoneLines = pairLineCounts[cIdx] ?? 4;
            drawRoundedRect(ctx, zx, curY, zW, zH, 10, '#FFFFFF', theme.primary, 1.5);
            drawRoundedRect(ctx, zx + 1, curY + 1, zW - 2, 28, 9, theme.softBg);
            ctx.font = `800 13.5px ${BODY_FONT}`;
            ctx.fillStyle = theme.badgeText;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(zone.label, zx + 10, curY + 15);
            drawDashedWritingLines(
              ctx,
              zx + 10,
              curY + 30,
              zW - 20,
              zoneLines,
              writeSpacing - 3,
              '#CBD5E1',
            );
          });
        }
        curY += zH + 10;
      }
      break;
    }
    }
    return curY;
  };

  // 5. Smart Editorial Image & Body Placement (side_left | left | center)
  const safeImgUrl = getSafeMediaUrl(q.imageUrl);
  const loadedImg = safeImgUrl ? assets.images.get(safeImgUrl) : undefined;

  if (loadedImg && !q.angleDiagram && item.imageLayout === 'side_left') {
    const maxW = 166;
    const maxH = 132;
    const scale = Math.min(maxW / loadedImg.naturalWidth, maxH / loadedImg.naturalHeight, 1);
    const drawW = Math.round(loadedImg.naturalWidth * scale);
    const drawH = Math.round(loadedImg.naturalHeight * scale);
    const frameW = drawW + 12;
    const frameH = drawH + 12;

    const capLines =
      item.showImageCaptionOnSheet && q.imageCaption?.trim()
        ? layoutRichText(ctx, q.imageCaption, Math.max(frameW, 130), 12, 500, 17)
        : [];
    const capH = capLines.reduce((s, l) => s + l.height, 0);
    const imgBlockH = frameH + (capH > 0 ? capH + 6 : 0);

    const sideGap = 18;
    const bodyX = innerX + frameW + sideGap;
    const bodyW = Math.max(240, innerW - frameW - sideGap);
    const bodyEndDry = renderBody(bodyX, curY, bodyW, true, true);
    const bodyH = Math.max(0, bodyEndDry - curY);
    const rowH = Math.max(imgBlockH, bodyH);

    const imgOffsetY = Math.max(0, Math.round((rowH - imgBlockH) / 2));
    const bodyOffsetY = Math.max(0, Math.round((rowH - bodyH) / 2));

    if (!dryRun) {
      drawRoundedRect(ctx, innerX, curY + imgOffsetY, frameW, frameH, 10, '#FFFFFF', '#E2E8F0', 1.2);
      ctx.drawImage(loadedImg, innerX + 6, curY + imgOffsetY + 6, drawW, drawH);
      if (capLines.length > 0) {
        drawRichLines(ctx, capLines, innerX + 2, curY + imgOffsetY + frameH + 4, 12, 500, '#475569');
      }
      renderBody(bodyX, curY + bodyOffsetY, bodyW, true, false);
    }
    curY += rowH + 6;
  } else {
    if (q.angleDiagram) {
      const diagH = 128;
      if (!dryRun) {
        drawRoundedRect(ctx, innerX + innerW / 2 - 120, curY, 240, diagH, 12, '#FFFFFF', '#CBD5E1', 1.2);
        drawAngleDiagramOnCanvas(ctx, q.angleDiagram, innerX + innerW / 2, curY, diagH);
      }
      curY += diagH + 10;
    }

    if (loadedImg) {
      const isLeftAligned = !q.angleDiagram && item.imageLayout === 'left';
      const maxW = item.isWideImage
        ? innerW - 12
        : isLeftAligned
          ? Math.min(innerW * 0.52, 340)
          : Math.min(innerW * 0.74, 470);
      const maxH = item.isWideImage ? 220 : isLeftAligned ? 148 : 185;
      const scale = Math.min(maxW / loadedImg.naturalWidth, maxH / loadedImg.naturalHeight, 1);
      const drawW = Math.round(loadedImg.naturalWidth * scale);
      const drawH = Math.round(loadedImg.naturalHeight * scale);
      const imgX = isLeftAligned ? innerX + 6 : innerX + (innerW - drawW) / 2;

      if (!dryRun) {
        drawRoundedRect(ctx, imgX - 6, curY, drawW + 12, drawH + 12, 10, '#FFFFFF', '#E2E8F0', 1.2);
        ctx.drawImage(loadedImg, imgX, curY + 6, drawW, drawH);
      }
      curY += drawH + 18;

      if (item.showImageCaptionOnSheet && q.imageCaption?.trim()) {
        const capLines = layoutRichText(ctx, q.imageCaption, innerW - 40, 13, 500, 19);
        const capH = capLines.reduce((s, l) => s + l.height, 0);
        if (!dryRun) {
          if (isLeftAligned) {
            drawRichLines(ctx, capLines, innerX + 4, curY - 4, 13, 500, '#475569');
          } else {
            drawCenteredRichLines(ctx, capLines, innerX + innerW / 2, curY - 4, 13, 500, '#475569');
          }
        }
        curY += capH + 4;
      }
    }

    curY = renderBody(innerX, curY, innerW, false, dryRun);
  }

  const cardH = curY - startY + padY - 4;
  if (!dryRun) {
    // Draw refined card outline behind/around content (stroke only so content stays crisp!)
    drawRoundedRect(ctx, MARGIN_X, startY, CONTENT_W, cardH, 12, undefined, '#DCE4EE', 1.15);
  }
  return cardH;
}

/**
 * Streams a long essay or word_problem card seamlessly across multiple A4 pages so
 * generous writing lines (up to 24 lines or multi-part subparts) NEVER clip or overflow.
 */
function renderPaginatedConstructedCard(
  book: A4PageBook,
  item: PrintableQuestionItem,
  model: PrintableWorksheetModel,
  assets: LoadedAssets,
): void {
  const { question: q } = item;
  const { theme, options } = model;
  const isLarge = options.fontScale === 'large';
  const bodySize = isLarge ? 18 : 16;
  const lineH = isLarge ? 29 : 25;
  const writeSpacing = isLarge ? 38 : 35;
  const padX = 16;
  const padY = 14;
  const innerX = MARGIN_X + padX;
  const innerW = CONTENT_W - padX * 2;

  // Measure header portion (prompt + optional passage/image) so we keep it intact with start of answer box
  const qBadgeLabel = `Câu ${item.displayNumber}`;
  book.ctx.font = `800 ${isLarge ? 15 : 14}px ${DISPLAY_FONT}`;
  const qBadgeW = Math.max(64, book.ctx.measureText(qBadgeLabel).width + 20);
  const qBadgeH = isLarge ? 28 : 26;
  const promptLines = layoutRichText(
    book.ctx,
    item.cleanPrompt,
    innerW - qBadgeW - 10,
    bodySize,
    700,
    lineH,
  );
  const promptTotalH = Math.max(
    qBadgeH,
    promptLines.reduce((s, l) => s + l.height, 0),
  );

  const hideExternalPassage = Boolean(item.vietnameseInlinePassage?.suppressExternalPassage);
  const passLines =
    q.contextPassage?.trim() && !hideExternalPassage
      ? layoutRichText(book.ctx, q.contextPassage, innerW - 28, bodySize - 0.5, 500, lineH - 1)
      : [];
  const passH = passLines.length > 0 ? passLines.reduce((s, l) => s + l.height, 0) + 18 : 0;

  const safeImgUrl = getSafeMediaUrl(q.imageUrl);
  const loadedImg = safeImgUrl ? assets.images.get(safeImgUrl) : undefined;
  let drawW = 0;
  let drawH = 0;
  if (loadedImg) {
    const maxW = item.isWideImage ? innerW - 12 : Math.min(innerW * 0.72, 460);
    const maxH = item.isWideImage ? 215 : 175;
    const scale = Math.min(maxW / loadedImg.naturalWidth, maxH / loadedImg.naturalHeight, 1);
    drawW = Math.round(loadedImg.naturalWidth * scale);
    drawH = Math.round(loadedImg.naturalHeight * scale);
  }

  const minHeaderNeed =
    padY +
    promptTotalH +
    8 +
    (passH > 0 ? passH + 10 : 0) +
    (loadedImg ? drawH + 18 : 0) +
    Math.min(140, writeSpacing * 3 + 36);
  book.ensureSpace(minHeaderNeed);

  // Draw Question Header Box on current page
  const hdrStartY = book.y;
  let curY = hdrStartY + padY;
  drawRoundedRect(book.ctx, innerX, curY, qBadgeW, qBadgeH, 8, theme.primary);
  book.ctx.font = `800 ${isLarge ? 15 : 14}px ${DISPLAY_FONT}`;
  book.ctx.fillStyle = '#FFFFFF';
  book.ctx.textAlign = 'center';
  book.ctx.textBaseline = 'middle';
  book.ctx.fillText(qBadgeLabel, innerX + qBadgeW / 2, curY + qBadgeH / 2 + 0.5);
  drawRichLines(book.ctx, promptLines, innerX + qBadgeW + 10, curY, bodySize, 700, '#0F172A');
  curY += promptTotalH + 8;

  if (passLines.length > 0) {
    drawRoundedRect(book.ctx, innerX, curY, innerW, passH, 10, theme.softBg, theme.border, 1);
    drawRichLines(book.ctx, passLines, innerX + 14, curY + 9, bodySize - 0.5, 500, '#1E293B');
    curY += passH + 10;
  }

  if (loadedImg) {
    const imgX = innerX + (innerW - drawW) / 2;
    drawRoundedRect(book.ctx, imgX - 6, curY, drawW + 12, drawH + 12, 10, '#FFFFFF', '#E2E8F0', 1.2);
    book.ctx.drawImage(loadedImg, imgX, curY + 6, drawW, drawH);
    curY += drawH + 18;
  }

  if (q.type === 'word_problem') {
    const showSeparate =
      Boolean(q.problemText?.trim()) && q.problemText.trim() !== item.cleanPrompt.trim();
    if (showSeparate) {
      const pLines = layoutRichText(book.ctx, q.problemText, innerW - 24, bodySize - 0.5, 500, lineH);
      const pH = pLines.reduce((s, l) => s + l.height, 0) + 16;
      drawRoundedRect(book.ctx, innerX, curY, innerW, pH, 10, theme.softBg, theme.border, 1.4);
      drawRichLines(book.ctx, pLines, innerX + 12, curY + 8, bodySize - 0.5, 500, '#0F172A');
      curY += pH + 10;
    }
  }

  const drawContinuationTag = () => {
    const tagLbl = `Câu ${item.displayNumber} (tiếp theo — phần làm bài)`;
    book.ctx.font = `700 12.5px ${BODY_FONT}`;
    const tw = book.ctx.measureText(tagLbl).width + 22;
    drawRoundedRect(book.ctx, MARGIN_X, book.y, tw, 26, 8, theme.softBg, theme.border, 1.2);
    book.ctx.fillStyle = theme.badgeText;
    book.ctx.textAlign = 'left';
    book.ctx.textBaseline = 'middle';
    book.ctx.fillText(tagLbl, MARGIN_X + 11, book.y + 13);
    book.y += 34;
  };

  // Case A: Multi-part essay subparts — cleanly paginate subpart by subpart
  if (q.type === 'essay' && item.essaySubparts && item.essaySubparts.length > 0) {
    // Close top header box cleanly before streaming subparts
    const hdrBoxH = curY - hdrStartY + 6;
    drawRoundedRect(book.ctx, MARGIN_X, hdrStartY, CONTENT_W, hdrBoxH, 14, undefined, '#CBD5E1', 1.4);
    book.y = hdrStartY + hdrBoxH + 8;

    for (let sIdx = 0; sIdx < item.essaySubparts.length; sIdx += 1) {
      const sub = item.essaySubparts[sIdx];
      const sLines = layoutRichText(
        book.ctx,
        `${sub.label} ${sub.text}`,
        CONTENT_W - 36,
        bodySize - 0.5,
        600,
        lineH - 1,
      );
      const textH = sLines.reduce((s, l) => s + l.height, 0);
      const subBoxH = 14 + textH + sub.lines * writeSpacing + 14;

      if (book.y > MARGIN_TOP + 6 && book.y + subBoxH > USABLE_BOTTOM) {
        book.addPage();
        drawContinuationTag();
      }

      const sy = book.y;
      drawRoundedRect(book.ctx, MARGIN_X, sy, CONTENT_W, subBoxH, 12, '#FFFFFF', '#CBD5E1', 1.4);
      drawRichLines(book.ctx, sLines, MARGIN_X + 16, sy + 10, bodySize - 0.5, 600, '#0F172A');
      drawDashedWritingLines(
        book.ctx,
        MARGIN_X + 16,
        sy + 10 + textH,
        CONTENT_W - 32,
        sub.lines,
        writeSpacing,
        '#CBD5E1',
      );
      book.y = sy + subBoxH + 8;
    }
    book.y += 4;
    return;
  }

  // Case B: Single-part long essay or word_problem — stream writing lines cleanly across pages
  let remainingLines = Math.max(1, item.writingLinesCount);
  let isFirstChunk = true;

  while (remainingLines > 0) {
    const chunkTopY = isFirstChunk ? curY : book.y;
    const headerOffsetInBox = isFirstChunk && q.type === 'word_problem' ? 38 : 10;
    const availH = USABLE_BOTTOM - chunkTopY - headerOffsetInBox - 24;
    let linesThisPage = Math.floor(availH / writeSpacing);

    if (linesThisPage < 2 && (!isFirstChunk || chunkTopY > MARGIN_TOP + 120)) {
      if (isFirstChunk) {
        // Close header card neatly before moving writing lines to next page
        const hdrBoxH = curY - hdrStartY + 6;
        drawRoundedRect(book.ctx, MARGIN_X, hdrStartY, CONTENT_W, hdrBoxH, 14, undefined, '#CBD5E1', 1.4);
        isFirstChunk = false;
      }
      book.addPage();
      drawContinuationTag();
      continue;
    }

    linesThisPage = Math.max(1, Math.min(remainingLines, linesThisPage));
    const boxH = headerOffsetInBox + linesThisPage * writeSpacing + 14;

    if (isFirstChunk) {
      drawRoundedRect(book.ctx, innerX, curY, innerW, boxH, 10, '#FFFFFF', '#E2E8F0', 1.1);
      if (q.type === 'word_problem') {
        const midX = innerX + innerW / 2;
        const headingY = curY + 20;
        book.ctx.strokeStyle = theme.border;
        book.ctx.lineWidth = 1.2;
        book.ctx.beginPath();
        book.ctx.moveTo(midX - 96, headingY);
        book.ctx.lineTo(midX - 42, headingY);
        book.ctx.moveTo(midX + 42, headingY);
        book.ctx.lineTo(midX + 96, headingY);
        book.ctx.stroke();
        book.ctx.font = `800 14.5px ${DISPLAY_FONT}`;
        book.ctx.fillStyle = theme.badgeText;
        book.ctx.textAlign = 'center';
        book.ctx.textBaseline = 'middle';
        book.ctx.fillText('Bài giải', midX, headingY);
      }
      drawDashedWritingLines(
        book.ctx,
        innerX + 14,
        curY + headerOffsetInBox - 4,
        innerW - 28,
        linesThisPage,
        writeSpacing,
        '#CBD5E1',
      );
      const totalCardH = curY + boxH - hdrStartY + padY;
      drawRoundedRect(book.ctx, MARGIN_X, hdrStartY, CONTENT_W, totalCardH, 12, undefined, '#DCE4EE', 1.15);
      book.y = hdrStartY + totalCardH + 11;
      isFirstChunk = false;
    } else {
      drawRoundedRect(book.ctx, MARGIN_X, book.y, CONTENT_W, boxH, 12, '#FFFFFF', '#CBD5E1', 1.4);
      drawDashedWritingLines(
        book.ctx,
        MARGIN_X + 16,
        book.y + 6,
        CONTENT_W - 32,
        linesThisPage,
        writeSpacing,
        '#CBD5E1',
      );
      book.y += boxH + 11;
    }

    remainingLines -= linesThisPage;
    if (remainingLines > 0) {
      book.addPage();
      drawContinuationTag();
    }
  }
}

function drawAnswerKeySection(
  book: A4PageBook,
  model: PrintableWorksheetModel,
  assets: LoadedAssets,
): void {
  book.addPage();
  const { options } = model;
  const isLarge = options.fontScale === 'large';
  const bodySize = isLarge ? 16 : 14.5;
  const lineH = isLarge ? 25 : 22;

  // Luminous Editorial Answer Key Masthead (matching student stationery style, no heavy slab!)
  const hdrH = 88;
  const ctx0 = book.ctx;
  const centerX = MARGIN_X + CONTENT_W / 2;

  ctx0.save();
  drawRoundedRect(ctx0, MARGIN_X, book.y, CONTENT_W, hdrH, 14, '#FFFFFF', '#6EE7B7', 1.5);
  ctx0.save();
  ctx0.beginPath();
  ctx0.moveTo(MARGIN_X + 14, book.y);
  ctx0.arcTo(MARGIN_X + CONTENT_W, book.y, MARGIN_X + CONTENT_W, book.y + hdrH, 14);
  ctx0.arcTo(MARGIN_X + CONTENT_W, book.y + hdrH, MARGIN_X, book.y + hdrH, 14);
  ctx0.arcTo(MARGIN_X, book.y + hdrH, MARGIN_X, book.y, 14);
  ctx0.arcTo(MARGIN_X, book.y, MARGIN_X + CONTENT_W, book.y, 14);
  ctx0.closePath();
  ctx0.clip();

  const trimGrad = ctx0.createLinearGradient(MARGIN_X, book.y, MARGIN_X + CONTENT_W, book.y);
  trimGrad.addColorStop(0, '#059669');
  trimGrad.addColorStop(0.6, '#0D9488');
  trimGrad.addColorStop(1, '#F59E0B');
  ctx0.fillStyle = trimGrad;
  ctx0.fillRect(MARGIN_X, book.y, CONTENT_W, 5);

  const wash = ctx0.createLinearGradient(MARGIN_X, book.y + 5, MARGIN_X, book.y + hdrH);
  wash.addColorStop(0, '#FFFFFF');
  wash.addColorStop(1, '#ECFDF5');
  ctx0.fillStyle = wash;
  ctx0.fillRect(MARGIN_X, book.y + 5, CONTENT_W, hdrH - 5);

  const kicker = options.showBrandIdentity
    ? 'ĐỘI CHIẾN BINH · TÀI LIỆU DÀNH CHO PHỤ HUYNH & GIÁO VIÊN'
    : 'TÀI LIỆU DÀNH CHO PHỤ HUYNH & GIÁO VIÊN';
  ctx0.font = `800 10.5px ${DISPLAY_FONT}`;
  const kickerW = ctx0.measureText(kicker).width;
  const hasMiniLogo = options.showBrandIdentity && Boolean(assets.brandLogo);
  const kickerStartX = centerX - (kickerW + (hasMiniLogo ? 26 : 0)) / 2;
  if (hasMiniLogo && assets.brandLogo) {
    drawClippedLogo(ctx0, assets.brandLogo, kickerStartX, book.y + 12, 18, 4, '#A7F3D0');
  }
  ctx0.fillStyle = '#047857';
  ctx0.textAlign = 'left';
  ctx0.textBaseline = 'top';
  ctx0.fillText(kicker, kickerStartX + (hasMiniLogo ? 24 : 0), book.y + 15);

  ctx0.font = `800 20px ${DISPLAY_FONT}`;
  ctx0.fillStyle = '#064E3B';
  ctx0.textAlign = 'center';
  ctx0.fillText(
    options.includeGradingGuide ? 'ĐÁP ÁN & HƯỚNG DẪN CHẤM' : 'BẢNG ĐÁP ÁN NHANH',
    centerX,
    book.y + 34,
  );

  ctx0.font = `600 12.5px ${BODY_FONT}`;
  ctx0.fillStyle = '#475569';
  const sub = `${model.title}${model.examCode ? ` · Mã đề ${model.examCode}` : ''}`;
  ctx0.fillText(sub.length > 78 ? `${sub.slice(0, 77)}…` : sub, centerX, book.y + 62);

  ctx0.restore();
  drawRoundedRect(ctx0, MARGIN_X, book.y, CONTENT_W, hdrH, 14, undefined, '#6EE7B7', 1.5);
  ctx0.restore();

  book.y += hdrH + 14;

  // Quick MC Grid
  if (model.quickMcKeyItems.length > 0) {
    const cols = 10;
    const rows = Math.ceil(model.quickMcKeyItems.length / cols);
    const cellW = CONTENT_W / cols;
    const cellH = 40;
    const gridH = 28 + rows * cellH;
    book.ensureSpace(gridH + 10);

    const ctx = book.ctx;
    drawRoundedRect(ctx, MARGIN_X, book.y, CONTENT_W, gridH, 10, '#FFFFFF', '#6EE7B7', 1.6);
    drawRoundedRect(ctx, MARGIN_X + 1, book.y + 1, CONTENT_W - 2, 27, 9, '#ECFDF5');
    ctx.font = `800 13px ${BODY_FONT}`;
    ctx.fillStyle = '#065F46';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Bảng đáp án nhanh Trắc nghiệm', MARGIN_X + 12, book.y + 14.5);

    model.quickMcKeyItems.forEach((entry, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const cx = MARGIN_X + c * cellW;
      const cy = book.y + 28 + r * cellH;
      ctx.strokeStyle = '#D1FAE5';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx, cy, cellW, cellH);

      ctx.font = `700 11px ${BODY_FONT}`;
      ctx.fillStyle = '#64748B';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`Câu ${entry.displayNumber}`, cx + cellW / 2, cy + 5);

      ctx.font = `800 15px ${BODY_FONT}`;
      ctx.fillStyle = '#047857';
      ctx.fillText(entry.letter, cx + cellW / 2, cy + 20);
    });

    book.y += gridH + 14;
  }

  // Per-question answers & optional grading guide
  for (const item of model.allItems) {
    const qPrefix = `Câu ${item.displayNumber}: ${item.quickAnswerSummary}`;
    const showDetail =
      options.includeGradingGuide &&
      Boolean(item.detailedSolution?.trim()) &&
      item.detailedSolution.trim() !== item.quickAnswerSummary.trim();

    const quickLines = layoutRichText(book.ctx, qPrefix, CONTENT_W - 28, bodySize, 700, lineH);
    const detailLines = showDetail
      ? layoutRichText(book.ctx, item.detailedSolution, CONTENT_W - 36, bodySize - 1, 500, lineH - 1)
      : [];
    const blockH =
      14 +
      quickLines.reduce((s, l) => s + l.height, 0) +
      (detailLines.length > 0 ? 6 + detailLines.reduce((s, l) => s + l.height, 0) : 0) +
      10;

    book.ensureSpace(Math.min(blockH, 240));
    const ctx = book.ctx;
    drawRoundedRect(ctx, MARGIN_X, book.y, CONTENT_W, blockH, 10, '#FFFFFF', '#A7F3D0', 1.2);
    const afterQ = drawRichLines(
      ctx,
      quickLines,
      MARGIN_X + 14,
      book.y + 10,
      bodySize,
      700,
      '#065F46',
    );
    if (detailLines.length > 0) {
      drawRichLines(ctx, detailLines, MARGIN_X + 20, afterQ + 4, bodySize - 1, 500, '#334155');
    }
    book.y += blockH + 8;
  }

  // Optional English Listening Tapescripts
  const audioScripts = model.allItems.filter(
    (it) => it.audioQr?.showQrCard && it.audioQr.audioScript,
  );
  if (options.includeAudioTranscriptInKey && audioScripts.length > 0) {
    book.ensureSpace(90);
    const ctx = book.ctx;
    drawRoundedRect(ctx, MARGIN_X, book.y, CONTENT_W, 30, 8, '#EEF2FF', '#A5B4FC', 1.4);
    ctx.font = `800 13.5px ${BODY_FONT}`;
    ctx.fillStyle = '#312E81';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('Lời thoại bài nghe Tiếng Anh (Tapescript)', MARGIN_X + 12, book.y + 15);
    book.y += 38;

    for (const item of audioScripts) {
      const heading = item.audioQr?.sharedQuestionRange || `Câu ${item.displayNumber}`;
      const scriptLines = layoutRichText(
        book.ctx,
        item.audioQr?.audioScript ?? '',
        CONTENT_W - 24,
        13.5,
        500,
        20,
      );
      const boxH = 30 + scriptLines.reduce((s, l) => s + l.height, 0) + 12;
      book.ensureSpace(Math.min(boxH, 240));
      const c = book.ctx;
      drawRoundedRect(c, MARGIN_X, book.y, CONTENT_W, boxH, 10, '#FFFFFF', '#C7D2FE', 1.2);
      c.font = `800 13px ${BODY_FONT}`;
      c.fillStyle = '#3730A3';
      c.textAlign = 'left';
      c.textBaseline = 'top';
      c.fillText(heading, MARGIN_X + 12, book.y + 10);
      drawRichLines(c, scriptLines, MARGIN_X + 12, book.y + 30, 13.5, 500, '#334155');
      book.y += boxH + 10;
    }
  }
}

/**
 * Generates a vibrant, multi-page full-color A4 PDF file directly in the browser
 * (192 DPI with full Vietnamese diacritics, stacked fractions, images, diagrams,
 * and scannable QR codes) and triggers a direct file download that works reliably
 * inside sandboxed iframes, desktop browsers, and mobile devices.
 */
export async function exportWorksheetToPdf(model: PrintableWorksheetModel): Promise<{
  filename: string;
  pageCount: number;
}> {
  if (typeof document !== 'undefined' && 'fonts' in document && document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 450)),
      ]);
    } catch {
      // Proceed with fallback system font
    }
  }

  const assets = await preloadWorksheetAssets(model);
  const book = new A4PageBook();

  // 1. Editorial Official-Logo Header & Student Info Panel
  drawStudentHeader(book, model, assets);

  // 2. Render all Sections & Questions with zero-clipping smart pagination
  const maxSinglePageH = USABLE_BOTTOM - MARGIN_TOP - 16;
  for (const section of model.sections) {
    if (model.sections.length > 1 || model.options.template === 'exam') {
      drawSectionHeader(book, section.title, section.subtitle, model);
    }

    for (const item of section.items) {
      const measuredH = renderQuestionCard(book.ctx, item, model, assets, book.y, true);
      const isLongConstructed =
        (item.question.type === 'essay' || item.question.type === 'word_problem') &&
        (measuredH > maxSinglePageH ||
          (book.y + measuredH > USABLE_BOTTOM && measuredH > 460));

      if (isLongConstructed) {
        renderPaginatedConstructedCard(book, item, model, assets);
      } else {
        book.ensureSpace(measuredH);
        const actualH = renderQuestionCard(book.ctx, item, model, assets, book.y, false);
        book.y += actualH + 11;
      }
    }
  }

  // Editorial Closing Stationery Footer at end of student sheet
  book.ensureSpace(40);
  const footTopY = book.y + 6;
  book.ctx.strokeStyle = model.theme.border;
  book.ctx.lineWidth = 1.2;
  book.ctx.beginPath();
  book.ctx.moveTo(MARGIN_X, footTopY);
  book.ctx.lineTo(MARGIN_X + CONTENT_W, footTopY);
  book.ctx.stroke();

  let footerTextX = MARGIN_X + 2;
  if (model.options.showBrandIdentity && assets.brandLogo) {
    drawClippedLogo(book.ctx, assets.brandLogo, MARGIN_X, footTopY + 8, 22, 5, model.theme.border);
    footerTextX = MARGIN_X + 30;
  }
  book.ctx.font = `700 13px ${BODY_FONT}`;
  book.ctx.fillStyle = model.theme.badgeText;
  book.ctx.textAlign = 'left';
  book.ctx.textBaseline = 'middle';
  book.ctx.fillText(
    model.options.showBrandIdentity
      ? 'Đội Chiến binh · Vương Quốc Tri Thức — Chúc con làm bài thật tốt!'
      : 'Chúc con làm bài thật tự tin và đạt kết quả thật cao nhé!',
    footerTextX,
    footTopY + 19,
  );
  book.ctx.font = `800 13px ${DISPLAY_FONT}`;
  book.ctx.fillStyle = model.theme.primary;
  book.ctx.textAlign = 'right';
  book.ctx.fillText('✦ Hết bài ✦', MARGIN_X + CONTENT_W - 2, footTopY + 19);

  // 3. Dedicated Answer Key & Scoring Guide on fresh page
  if (model.options.includeAnswerKey) {
    drawAnswerKeySection(book, model, assets);
  }

  // 4. Add clean page numbers on every page
  const footerTitle = model.options.showBrandIdentity
    ? `Đội Chiến binh · Vương Quốc Tri Thức · ${model.title}`
    : model.title;
  book.addPageFooters(footerTitle, model.theme.primary);

  // 5. Assemble multi-page A4 PDF
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  book.pages.forEach((canvas, idx) => {
    if (idx > 0) pdf.addPage('a4', 'portrait');
    const imgData = canvas.toDataURL('image/jpeg', 0.94);
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  });

  const filename = buildWorksheetPdfFilename(model);
  const blob = pdf.output('blob');
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();

  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(objectUrl);
  }, 2500);

  return { filename, pageCount: book.pages.length };
}
