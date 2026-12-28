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
  const cardH = 74;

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
    ctx.font = `700 9.5px ${FONT_FAMILY}`;
    ctx.fillText(card.label, cx + 12, y + 10);

    ctx.fillStyle = card.valueColor;
    ctx.font = `800 20px ${FONT_FAMILY}`;
    ctx.fillText(card.value, cx + 12, y + 25);

    ctx.fillStyle = '#475569';
    ctx.font = `500 10px ${FONT_FAMILY}`;
    const subTrimmed = wrapTextLines(ctx, card.sub, cardW - 24)[0] ?? card.sub;
    ctx.fillText(subTrimmed, cx + 12, y + 52);
  });

  y += cardH + 20;

  // -------------------------------------------------------------------------
  // 3. Section 1: 7-Subject Progress Table with Visual Mastery Bars
  // -------------------------------------------------------------------------
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#020617';
  ctx.font = `800 14px ${FONT_FAMILY}`;
  ctx.fillText('1. Kết quả rèn luyện theo 7 môn học', MARGIN_X, y);
  y += 22;

  const headerH = 29;
  const rowH = 31;
  const tableH = headerH + report.subjectRows.length * rowH;

  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_WIDTH, tableH, 10, '#ffffff', '#cbd5e1', 1);

  ctx.save();
  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_WIDTH, tableH, 10);
  ctx.clip();
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(MARGIN_X, y, CONTENT_WIDTH, headerH);
  ctx.restore();

  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(MARGIN_X, y + headerH, CONTENT_WIDTH, 1);

  const colSubjectX = MARGIN_X + 14;
  const colAttemptsX = MARGIN_X + 265;
  const colBestX = MARGIN_X + 340;
  const colBarX = MARGIN_X + 368;
  const colBarW = 112;
  const colAvgX = MARGIN_X + 528;
  const colStatusCenterX = MARGIN_X + CONTENT_WIDTH - 80;

  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#334155';
  ctx.font = `800 10px ${FONT_FAMILY}`;
  ctx.textAlign = 'left';
  ctx.fillText('MÔN HỌC', colSubjectX, y + headerH / 2);
  ctx.textAlign = 'right';
  ctx.fillText('LƯỢT', colAttemptsX, y + headerH / 2);
  ctx.fillText('CAO NHẤT', colBestX, y + headerH / 2);
  ctx.textAlign = 'left';
  ctx.fillText('MỨC THÀNH THẠO', colBarX, y + headerH / 2);
  ctx.textAlign = 'right';
  ctx.fillText('TB', colAvgX, y + headerH / 2);
  ctx.textAlign = 'center';
  ctx.fillText('ĐÁNH GIÁ', colStatusCenterX, y + headerH / 2);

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
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(row.subjectName, colSubjectX, midY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#334155';
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillText(String(row.attempts), colAttemptsX, midY);

    ctx.fillStyle = '#0f172a';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(`${row.bestPercent}%`, colBestX, midY);

    // Visual mastery bar
    const barH = 8;
    const barY = midY - barH / 2;
    drawRoundedRect(ctx, colBarX, barY, colBarW, barH, 4, '#e2e8f0');
    const clampedPct = Math.max(0, Math.min(100, row.avgPercent));
    if (clampedPct > 0) {
      const fillColor =
        clampedPct >= 85
          ? '#059669'
          : clampedPct >= 70
            ? '#0284c7'
            : '#d97706';
      drawRoundedRect(
        ctx,
        colBarX,
        barY,
        Math.max(8, (colBarW * clampedPct) / 100),
        barH,
        4,
        fillColor,
      );
    }

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(`${row.avgPercent}%`, colAvgX, midY);

    drawBadge(ctx, colStatusCenterX, midY, row.statusLabel);
  });

  drawRoundedRect(ctx, MARGIN_X, y, CONTENT_WIDTH, tableH, 10, undefined, '#cbd5e1', 1);

  y += tableH + 18;

  // -------------------------------------------------------------------------
  // 4. Section 2: Visual Weakness Diagnosis Panel (for Parents)
  // -------------------------------------------------------------------------
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#020617';
  ctx.font = `800 14px ${FONT_FAMILY}`;
  ctx.fillText('2. Bản đồ điểm yếu cần ưu tiên củng cố', MARGIN_X, y);
  y += 22;

  const topWeakSpots = report.weakSpots.slice(0, 3);
  const weakPanelH = topWeakSpots.length > 0 ? 32 + topWeakSpots.length * 36 : 58;
  drawRoundedRect(
    ctx,
    MARGIN_X,
    y,
    CONTENT_WIDTH,
    weakPanelH,
    10,
    topWeakSpots.length > 0 ? '#fffbeb' : '#f0fdf4',
    topWeakSpots.length > 0 ? '#fde68a' : '#bbf7d0',
    1,
  );

  if (topWeakSpots.length === 0) {
    ctx.fillStyle = '#166534';
    ctx.font = `700 12px ${FONT_FAMILY}`;
    ctx.fillText(
      'Chưa ghi nhận chuyên đề yếu nổi bật — em đang nắm vững kiến thức đồng đều ở các bài đã luyện.',
      MARGIN_X + 14,
      y + 21,
    );
  } else {
    ctx.fillStyle = '#92400e';
    ctx.font = `700 10.5px ${FONT_FAMILY}`;
    const skillNote =
      report.questionTypeWeaknesses.length > 0
        ? `Dạng bài hay nhầm: ${report.questionTypeWeaknesses
            .slice(0, 2)
            .map((s) => `${s.label} (${s.wrongCount})`)
            .join(' · ')}`
        : 'Các chuyên đề dưới 80% hoặc còn câu sai cần ôn lại';
    ctx.fillText(skillNote, MARGIN_X + 14, y + 10);

    topWeakSpots.forEach((spot, idx) => {
      const sy = y + 30 + idx * 36;
      if (idx > 0) {
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(MARGIN_X + 14, sy - 4, CONTENT_WIDTH - 28, 1);
      }

      const tagLabel = spot.severity === 'priority' ? 'Ưu tiên' : 'Cần theo dõi';
      const tagColor = spot.severity === 'priority' ? '#b91c1c' : '#b45309';

      ctx.textAlign = 'left';
      ctx.fillStyle = tagColor;
      ctx.font = `800 10.5px ${FONT_FAMILY}`;
      ctx.fillText(`[${tagLabel}]`, MARGIN_X + 14, sy + 2);

      ctx.fillStyle = '#0f172a';
      ctx.font = `700 12px ${FONT_FAMILY}`;
      const titleText = `${spot.subjectName}: ${spot.topicTitle}`;
      const trimmedTitle = wrapTextLines(ctx, titleText, CONTENT_WIDTH - 260)[0] ?? titleText;
      ctx.fillText(trimmedTitle, MARGIN_X + 94, sy + 1);

      const metricParts: string[] = [];
      if (spot.accuracyPercent !== null) metricParts.push(`TB ${spot.accuracyPercent}%`);
      if (spot.wrongCount > 0) metricParts.push(`${spot.wrongCount} câu cần ôn`);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#78350f';
      ctx.font = `700 11.5px ${FONT_FAMILY}`;
      ctx.fillText(metricParts.join(' · '), MARGIN_X + CONTENT_WIDTH - 14, sy + 1);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#57534e';
      ctx.font = `500 10.5px ${FONT_FAMILY}`;
      const actionTrimmed =
        wrapTextLines(ctx, spot.recommendedAction, CONTENT_WIDTH - 28)[0] ??
        spot.recommendedAction;
      ctx.fillText(actionTrimmed, MARGIN_X + 14, sy + 17);
    });
  }

  y += weakPanelH + 18;

  // -------------------------------------------------------------------------
  // 5. Sections 3 & 4: Pedagogical Remark & Parent Action Plan (2 Columns)
  // -------------------------------------------------------------------------
  const boxGap = 16;
  const boxW = (CONTENT_WIDTH - boxGap) / 2;
  const boxPad = 14;
  const innerW = boxW - boxPad * 2;
  const lineH = 17.5;

  ctx.font = `500 11.8px ${FONT_FAMILY}`;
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
    24 +
    remarkLines.length * lineH +
    (strongLines.length > 0 || focusLines.length > 0
      ? 12 + (strongLines.length + focusLines.length) * 16
      : 0);

  const wrappedTips = report.parentActionTips.map((tip, idx) =>
    wrapTextLines(ctx, `${idx + 1}. ${tip}`, innerW),
  );
  const rightLinesCount = wrappedTips.reduce((sum, arr) => sum + arr.length, 0);
  const rightContentHeight =
    24 + rightLinesCount * lineH + Math.max(0, wrappedTips.length - 1) * 5;

  const maxAvailableBoxH = LOGICAL_HEIGHT - 108 - y;
  const boxH = Math.min(
    Math.max(150, Math.max(leftContentHeight, rightContentHeight) + boxPad * 2),
    Math.max(150, maxAvailableBoxH),
  );

  // Left card: 3. Nhận xét tổng hợp
  drawRoundedRect(ctx, MARGIN_X, y, boxW, boxH, 10, '#ffffff', '#cbd5e1', 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#020617';
  ctx.font = `800 13px ${FONT_FAMILY}`;
  ctx.fillText('3. Nhận xét tổng hợp', MARGIN_X + boxPad, y + boxPad);

  let ly = y + boxPad + 23;
  ctx.fillStyle = '#1e293b';
  ctx.font = `500 11.8px ${FONT_FAMILY}`;
  for (const line of remarkLines) {
    if (ly + lineH > y + boxH - 10) break;
    ctx.fillText(line, MARGIN_X + boxPad, ly);
    ly += lineH;
  }

  if (strongLines.length > 0 || focusLines.length > 0) {
    ly += 5;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(MARGIN_X + boxPad, ly, innerW, 1);
    ly += 7;
    ctx.fillStyle = '#334155';
    ctx.font = `600 11px ${FONT_FAMILY}`;
    for (const line of [...strongLines, ...focusLines]) {
      if (ly + 16 > y + boxH - 8) break;
      ctx.fillText(line, MARGIN_X + boxPad, ly);
      ly += 16;
    }
  }

  // Right card: 4. Gợi ý đồng hành 15 phút/ngày cùng con
  const rx = MARGIN_X + boxW + boxGap;
  drawRoundedRect(ctx, rx, y, boxW, boxH, 10, '#ffffff', '#cbd5e1', 1);
  ctx.fillStyle = '#020617';
  ctx.font = `800 13px ${FONT_FAMILY}`;
  ctx.fillText('4. Gợi ý đồng hành 15 phút/ngày', rx + boxPad, y + boxPad);

  let ry = y + boxPad + 23;
  ctx.fillStyle = '#1e293b';
  ctx.font = `500 11.8px ${FONT_FAMILY}`;
  for (const tipLines of wrappedTips) {
    for (const line of tipLines) {
      if (ry + lineH > y + boxH - 8) break;
      ctx.fillText(line, rx + boxPad, ry);
      ry += lineH;
    }
    ry += 5;
  }

  y += boxH + 18;

  // -------------------------------------------------------------------------
  // 6. Signature Footer
  // -------------------------------------------------------------------------
  const footerY = Math.min(Math.max(y, LOGICAL_HEIGHT - 96), LOGICAL_HEIGHT - 84);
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
