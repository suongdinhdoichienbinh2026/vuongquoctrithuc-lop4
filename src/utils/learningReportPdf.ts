import { jsPDF } from 'jspdf';
import { LearningReportData } from './learningReportBuilder';

const LOGICAL_WIDTH = 794; // A4 portrait at 96 DPI
const LOGICAL_HEIGHT = 1123;
const CANVAS_SCALE = 2; // 192 DPI crisp print output
const MARGIN_X = 44;
const CONTENT_WIDTH = LOGICAL_WIDTH - MARGIN_X * 2;
const FONT_FAMILY =
  '"Be Vietnam Pro", "Plus Jakarta Sans", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

export function buildReportPdfFilename(report: LearningReportData): string {
  const slugName = report.studentName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40) || 'HocSinh';

  const safeDate = (report.generatedDateVi || '')
    .replace(/[^0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || new Date().toISOString().slice(0, 10);

  return `BaoCaoHocTap_${slugName}_${safeDate}.pdf`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string,
  stroke?: string,
  lineWidth = 1,
): void {
  const radius = Math.min(r, w / 2, h / 2);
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

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        // Handle extremely long unbroken tokens gracefully
        if (ctx.measureText(word).width > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawBadge(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  label: string,
): void {
  let bg = '#f1f5f9';
  let border = '#e2e8f0';
  let color = '#475569';

  if (label === 'Xuất sắc') {
    bg = '#ecfdf5';
    border = '#a7f3d0';
    color = '#065f46';
  } else if (label === 'Khá tốt') {
    bg = '#f0f9ff';
    border = '#bae6fd';
    color = '#075985';
  } else if (label === 'Cần ôn thêm') {
    bg = '#fffbeb';
    border = '#fde68a';
    color = '#78350f';
  }

  ctx.font = `700 11px ${FONT_FAMILY}`;
  const textW = ctx.measureText(label).width;
  const padX = 10;
  const pillW = textW + padX * 2;
  const pillH = 22;

  drawRoundedRect(
    ctx,
    centerX - pillW / 2,
    centerY - pillH / 2,
    pillW,
    pillH,
    6,
    bg,
    border,
    1,
  );
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, centerX, centerY + 0.5);
}

function renderReportToCanvas(report: LearningReportData): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = LOGICAL_WIDTH * CANVAS_SCALE;
  canvas.height = LOGICAL_HEIGHT * CANVAS_SCALE;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ tạo bản vẽ PDF.');
  }

  ctx.scale(CANVAS_SCALE, CANVAS_SCALE);

  // White A4 background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  let y = 42;

  // -------------------------------------------------------------------------
  // 1. Institutional Header
  // -------------------------------------------------------------------------
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0369a1';
  ctx.font = `800 11px ${FONT_FAMILY}`;
  ctx.fillText('VƯƠNG QUỐC TRI THỨC — CHƯƠNG TRÌNH LỚP 4 (GDPT 2018)', MARGIN_X, y);

  // Right metadata block
  ctx.textAlign = 'right';
  ctx.fillStyle = '#334155';
  ctx.font = `500 11.5px ${FONT_FAMILY}`;
  const rightX = LOGICAL_WIDTH - MARGIN_X;
  ctx.fillText(`Ngày xuất báo cáo: ${report.generatedDateVi}`, rightX, y);
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.fillStyle = '#0f172a';
  ctx.fillText(`Học sinh: ${report.studentName}`, rightX, y + 18);
  ctx.font = `500 11.5px ${FONT_FAMILY}`;
  ctx.fillStyle = '#334155';
  const classEmailLine = `Lớp: ${report.className}${report.email ? ` · ${report.email}` : ''}`;
  ctx.fillText(classEmailLine, rightX, y + 36);

  // Main title on left
  ctx.textAlign = 'left';
  ctx.fillStyle = '#020617';
  ctx.font = `800 22px ${FONT_FAMILY}`;
  ctx.fillText('PHIẾU BÁO CÁO KẾT QUẢ TỰ HỌC', MARGIN_X, y + 17);

  ctx.fillStyle = '#475569';
  ctx.font = `500 11.5px ${FONT_FAMILY}`;
  const periodLines = wrapTextLines(ctx, report.periodLabel, CONTENT_WIDTH - 240);
  ctx.fillText(periodLines[0] ?? report.periodLabel, MARGIN_X, y + 46);

  y += 72;

  // Heavy divider line
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(MARGIN_X, y, CONTENT_WIDTH, 2);
  y += 20;

  // -------------------------------------------------------------------------
  // 2. Four KPI Cards
  // -------------------------------------------------------------------------
  const cardGap = 12;
  const cardW = (CONTENT_WIDTH - cardGap * 3) / 4;
  const cardH = 84;

  const kpiCards = [
    {
      label: 'CHÍNH XÁC TB',
      value: `${report.overallAvgPercent}%`,
      valueColor: '#0369a1',
      sub: `${report.totalCompletedAttempts} lượt hoàn thành`,
    },
    {
      label: 'HOẠT ĐỘNG 7 NGÀY',
      value: `${report.weeklyAttempts} bài`,
      valueColor: '#047857',
      sub: `${report.weeklyMinutes} phút thực hành`,
    },
    {
      label: 'CHUYÊN CẦN & CẤP BẬC',
      value: `Cấp ${report.level}`,
      valueColor: '#4338ca',
      sub: `${report.studyDays} ngày học · ${report.totalXp.toLocaleString('vi-VN')} XP`,
    },
    {
      label: report.srsDueCount !== null ? 'ÔN CÂU SAI (SRS)' : 'TỰ LUẬN ĐÃ NỘP',
      value:
        report.srsDueCount !== null
          ? `${report.srsDueCount} câu`
          : `${report.essayGradedCount + report.essayPendingCount} bài`,
      valueColor: '#020617',
      sub:
        report.srsDueCount !== null
          ? 'Đến hạn nhắc lại hôm nay'
          : `${report.essayGradedCount} đã chấm · ${report.essayPendingCount} chờ chấm`,
    },
  ];

  kpiCards.forEach((card, idx) => {
    const cx = MARGIN_X + idx * (cardW + cardGap);
    drawRoundedRect(ctx, cx, y, cardW, cardH, 10, '#ffffff', '#cbd5e1', 1);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#64748b';
    ctx.font = `700 10px ${FONT_FAMILY}`;
    ctx.fillText(card.label, cx + 12, y + 12);

    ctx.fillStyle = card.valueColor;
    ctx.font = `800 22px ${FONT_FAMILY}`;
    ctx.fillText(card.value, cx + 12, y + 30);

    ctx.fillStyle = '#475569';
    ctx.font = `500 10.5px ${FONT_FAMILY}`;
    const subTrimmed = wrapTextLines(ctx, card.sub, cardW - 24)[0] ?? card.sub;
    ctx.fillText(subTrimmed, cx + 12, y + 60);
  });

  y += cardH + 26;

  // -------------------------------------------------------------------------
  // 3. Section 1: 7-Subject Progress Table
  // -------------------------------------------------------------------------
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#020617';
  ctx.font = `800 14.5px ${FONT_FAMILY}`;
  ctx.fillText('1. Kết quả rèn luyện theo 7 môn học', MARGIN_X, y);
  y += 24;

  const headerH = 34;
  const rowH = 36;
  const tableH = headerH + report.subjectRows.length * rowH;

  // Outer table container
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_WIDTH, tableH, 10, '#ffffff', '#cbd5e1', 1);

  // Header background clipped to top corners
  ctx.save();
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_WIDTH, tableH, 10);
  ctx.clip();
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(MARGIN_X, y, CONTENT_WIDTH, headerH);
  ctx.restore();

  // Header bottom border
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(MARGIN_X, y + headerH, CONTENT_WIDTH, 1);

  const colSubjectX = MARGIN_X + 14;
  const colAttemptsX = MARGIN_X + 315;
  const colBestX = MARGIN_X + 415;
  const colAvgX = MARGIN_X + 520;
  const colStatusCenterX = MARGIN_X + CONTENT_WIDTH - 86;

  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#334155';
  ctx.font = `800 10.5px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('MÔN HỌC', colSubjectX, y + headerH / 2);
  ctx.textAlign = 'right';
  ctx.fillText('LƯỢT LÀM', colAttemptsX, y + headerH / 2);
  ctx.fillText('CAO NHẤT', colBestX, y + headerH / 2);
  ctx.fillText('TRUNG BÌNH', colAvgX, y + headerH / 2);
  ctx.textAlign = 'center';
  ctx.fillText('MỨC ĐỘ', colStatusCenterX, y + headerH / 2);

  report.subjectRows.forEach((row, idx) => {
    const ry = y + headerH + idx * rowH;
    if (idx > 0) {
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(MARGIN_X + 1, ry, CONTENT_WIDTH - 2, 1);
    }
    const midY = ry + rowH / 2;
    ctx.textBaseline = 'middle';

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 12.5px ${FONT_FAMILY}`;
    ctx.fillText(row.subjectName, colSubjectX, midY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#334155';
    ctx.font = `600 12.5px ${FONT_FAMILY}`;
    ctx.fillText(String(row.attempts), colAttemptsX, midY);

    ctx.fillStyle = '#0f172a';
    ctx.font = `700 12.5px ${FONT_FAMILY}`;
    ctx.fillText(`${row.bestPercent}%`, colBestX, midY);

    ctx.fillStyle = '#334155';
    ctx.font = `600 12.5px ${FONT_FAMILY}`;
    ctx.fillText(`${row.avgPercent}%`, colAvgX, midY);

    drawBadge(ctx, colStatusCenterX, midY, row.statusLabel);
  });

  // Redraw outer border crisp on top
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_WIDTH, tableH, 10, undefined, '#cbd5e1', 1);

  y += tableH + 24;

  // -------------------------------------------------------------------------
  // 4. Sections 2 & 3: Pedagogical Remark & Parent Action Plan (2 Columns)
  // -------------------------------------------------------------------------
  const boxGap = 16;
  const boxW = (CONTENT_WIDTH - boxGap) / 2;
  const boxPad = 16;
  const innerW = boxW - boxPad * 2;
  const lineH = 19;

  // Measure left box lines
  ctx.font = `500 12.5px ${FONT_FAMILY}`;
  const remarkLines = wrapTextLines(ctx, report.teacherRemark, innerW);
  const strongLines =
    report.strongSubjects.length > 0
      ? wrapTextLines(ctx, `Thế mạnh: ${report.strongSubjects.join(', ')}`, innerW)
      : [];
  const focusLines =
    report.focusSubjects.length > 0
      ? wrapTextLines(
          ctx,
          `Nên ưu tiên củng cố: ${report.focusSubjects.join(', ')}`,
          innerW,
        )
      : [];

  const leftContentHeight =
    26 +
    remarkLines.length * lineH +
    (strongLines.length > 0 || focusLines.length > 0
      ? 14 + (strongLines.length + focusLines.length) * 17
      : 0);

  // Measure right box lines
  const wrappedTips = report.parentActionTips.map((tip, idx) =>
    wrapTextLines(ctx, `${idx + 1}. ${tip}`, innerW),
  );
  const rightLinesCount = wrappedTips.reduce((sum, arr) => sum + arr.length, 0);
  const rightContentHeight =
    26 + rightLinesCount * lineH + Math.max(0, wrappedTips.length - 1) * 6;

  const maxAvailableBoxH = LOGICAL_HEIGHT - 125 - y;
  const boxH = Math.min(
    Math.max(185, Math.max(leftContentHeight, rightContentHeight) + boxPad * 2),
    Math.max(185, maxAvailableBoxH),
  );

  // Left card: 2. Nhận xét tổng hợp
  drawRoundedRect(ctx, MARGIN_X, y, boxW, boxH, 10, '#ffffff', '#cbd5e1', 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#020617';
  ctx.font = `800 13.5px ${FONT_FAMILY}`;
  ctx.fillText('2. Nhận xét tổng hợp', MARGIN_X + boxPad, y + boxPad);

  let ly = y + boxPad + 26;
  ctx.fillStyle = '#1e293b';
  ctx.font = `500 12.5px ${FONT_FAMILY}`;
  for (const line of remarkLines) {
    if (ly + lineH > y + boxH - 12) break;
    ctx.fillText(line, MARGIN_X + boxPad, ly);
    ly += lineH;
  }

  if (strongLines.length > 0 || focusLines.length > 0) {
    ly += 6;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(MARGIN_X + boxPad, ly, innerW, 1);
    ly += 8;
    ctx.fillStyle = '#334155';
    ctx.font = `600 11.5px ${FONT_FAMILY}`;
    for (const line of [...strongLines, ...focusLines]) {
      if (ly + 17 > y + boxH - 10) break;
      ctx.fillText(line, MARGIN_X + boxPad, ly);
      ly += 17;
    }
  }

  // Right card: 3. Gợi ý đồng hành 15 phút/ngày cùng con
  const rx = MARGIN_X + boxW + boxGap;
  drawRoundedRect(ctx, rx, y, boxW, boxH, 10, '#ffffff', '#cbd5e1', 1);
  ctx.fillStyle = '#020617';
  ctx.font = `800 13.5px ${FONT_FAMILY}`;
  ctx.fillText('3. Gợi ý đồng hành 15 phút/ngày cùng con', rx + boxPad, y + boxPad);

  let ry = y + boxPad + 26;
  ctx.fillStyle = '#1e293b';
  ctx.font = `500 12.5px ${FONT_FAMILY}`;
  for (const tipLines of wrappedTips) {
    for (const line of tipLines) {
      if (ry + lineH > y + boxH - 10) break;
      ctx.fillText(line, rx + boxPad, ry);
      ry += lineH;
    }
    ry += 6;
  }

  y += boxH + 28;

  // -------------------------------------------------------------------------
  // 5. Signature Footer
  // -------------------------------------------------------------------------
  const footerY = Math.min(Math.max(y, LOGICAL_HEIGHT - 115), LOGICAL_HEIGHT - 95);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(MARGIN_X, footerY, CONTENT_WIDTH, 1);

  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1e293b';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.fillText('Xác nhận của Giáo viên / Admin', MARGIN_X, footerY + 14);
  ctx.fillStyle = '#475569';
  ctx.font = `500 11.5px ${FONT_FAMILY}`;
  ctx.fillText('Vương Quốc Tri Thức Lớp 4', MARGIN_X, footerY + 34);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#1e293b';
  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.fillText('Ý kiến / Chữ ký Phụ huynh', rightX, footerY + 14);
  ctx.fillStyle = '#475569';
  ctx.font = `500 11.5px ${FONT_FAMILY}`;
  ctx.fillText('Ngày ...... / ...... / 20......', rightX, footerY + 34);

  return canvas;
}

/**
 * Generates a crisp A4 portrait PDF with full Vietnamese Unicode fidelity
 * and triggers a native browser file download (works inside sandboxed iframes,
 * desktop browsers, and mobile without calling window.open or window.print).
 */
export async function exportLearningReportToPdf(
  report: LearningReportData,
): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document && document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    } catch {
      // Proceed with fallback system font
    }
  }

  const canvas = renderReportToCanvas(report);
  const imgData = canvas.toDataURL('image/jpeg', 0.95);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

  const filename = buildReportPdfFilename(report);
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
  }, 2000);

  return filename;
}
