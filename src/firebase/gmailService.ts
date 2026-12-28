/**
 * Gmail API service for sending automatic student approval & 1-year validity emails
 * directly from the authenticated teacher/owner's Gmail account.
 */

export const STUDENT_PORTAL_URL = 'https://vuongquoctrithuc1-lop4.netlify.app/';

/**
 * Formats an ISO or YYYY-MM-DD date string to Vietnamese DD/MM/YYYY display.
 */
export function formatDateVi(dateStr?: string): string {
  if (!dateStr || !dateStr.trim()) return 'Không giới hạn';
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split('-');
    return `${d}/${m}/${y}`;
  }
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return trimmed;
  return parsed.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  });
}

/**
 * Extracts a YYYY-MM-DD date string in Asia/Ho_Chi_Minh timezone from an ISO string (or today).
 */
export function toVietnamDateInput(iso?: string): string {
  if (iso && /^\d{4}-\d{2}-\d{2}$/.test(iso.trim())) {
    return iso.trim();
  }
  const base = iso ? new Date(iso) : new Date();
  const safeDate = Number.isNaN(base.getTime()) ? new Date() : base;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(safeDate);
  const year = parts.find((p) => p.type === 'year')?.value ?? '2026';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

/**
 * Computes exactly +1 calendar year from a registration date (ISO or YYYY-MM-DD),
 * returning YYYY-MM-DD in Asia/Ho_Chi_Minh timezone. Handles Feb 29 leap years safely.
 */
export function computeOneYearExpiryDate(registrationDateIso?: string): string {
  const regDateStr =
    registrationDateIso && /^\d{4}-\d{2}-\d{2}$/.test(registrationDateIso.trim())
      ? registrationDateIso.trim()
      : toVietnamDateInput(registrationDateIso);
  const [yStr, mStr, dStr] = regDateStr.split('-');
  const nextYear = Number(yStr) + 1;
  const month = Number(mStr);
  const day = Number(dStr);

  // Clamp Feb 29 on non-leap target year to Feb 28
  const isNextLeap = (nextYear % 4 === 0 && nextYear % 100 !== 0) || nextYear % 400 === 0;
  const safeDay = month === 2 && day === 29 && !isNextLeap ? 28 : day;

  return `${nextYear}-${String(month).padStart(2, '0')}-${String(safeDay).padStart(2, '0')}`;
}

function utf8ToBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function utf8ToBase64Url(input: string): string {
  return utf8ToBase64(input)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function encodeMimeHeaderUtf8(value: string): string {
  return `=?UTF-8?B?${utf8ToBase64(value)}?=`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface ApprovalEmailParams {
  toEmail: string;
  studentName: string;
  className?: string;
  registeredAtIso?: string;
  expiresAtIso: string;
  maxDevices: number;
  enforceSingleSession: boolean;
  portalUrl?: string;
}

export function buildApprovalEmailPreview(params: ApprovalEmailParams): {
  subject: string;
  plainPreview: string;
  htmlBody: string;
} {
  const portalUrl = params.portalUrl || STUDENT_PORTAL_URL;
  const regDateVi = formatDateVi(toVietnamDateInput(params.registeredAtIso));
  const expDateVi = formatDateVi(params.expiresAtIso);
  const studentDisplay = params.className
    ? `${params.studentName} (Lớp ${params.className})`
    : params.studentName;

  const subject = `[Vương Quốc Tri Thức] Tài khoản học sinh ${params.studentName} đã được duyệt!`;

  const plainPreview = [
    `Xin chào phụ huynh và em ${studentDisplay},`,
    '',
    'Tài khoản học tập trên website Vương Quốc Tri Thức Lớp 4 của em đã được Admin phê duyệt thành công.',
    '',
    `• Tài khoản đăng nhập (Gmail): ${params.toEmail}`,
    `• Ngày đăng ký: ${regDateVi}`,
    `• Thời hạn sử dụng (1 năm): Đến hết ngày ${expDateVi}`,
    `• Quy định thiết bị: Tối đa ${params.maxDevices} thiết bị${
      params.enforceSingleSession ? ' (chỉ 1 máy học tại cùng một thời điểm)' : ''
    }`,
    `• Đường dẫn vào học: ${portalUrl}`,
    '',
    'Chúc em học tập vui vẻ, tự tin chinh phục điểm 10!',
    'Admin Đội Chiến binh — Vương Quốc Tri Thức (Fb Sương Bạch)',
  ].join('\n');

  const safeStudent = escapeHtml(studentDisplay);
  const safeEmail = escapeHtml(params.toEmail);
  const safeRegDate = escapeHtml(regDateVi);
  const safeExpDate = escapeHtml(expDateVi);
  const safeUrl = escapeHtml(portalUrl);
  const deviceRule = params.enforceSingleSession
    ? `Tối đa ${params.maxDevices} thiết bị (chỉ 1 máy học tại cùng một thời điểm)`
    : `Tối đa ${params.maxDevices} thiết bị`;

  const htmlBody = `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;">
          <tr>
            <td style="background:linear-gradient(135deg,#0369a1,#0284c7,#4f46e5);padding:24px 28px;color:#ffffff;">
              <div style="font-size:12px;font-weight:bold;letter-spacing:0.08em;text-transform:uppercase;color:#bae6fd;margin-bottom:6px;">
                Thông báo phê duyệt tài khoản
              </div>
              <div style="font-size:22px;font-weight:800;line-height:1.3;">
                Vương Quốc Tri Thức — Lớp 4
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px;font-size:15px;line-height:1.65;color:#1e293b;">
              <p style="margin:0 0 14px;">Xin chào phụ huynh và em <strong>${safeStudent}</strong>,</p>
              <p style="margin:0 0 18px;">
                Tài khoản học tập trên website <strong>Vương Quốc Tri Thức Lớp 4</strong> của em đã được <strong>Admin</strong> phê duyệt thành công. Em có thể đăng nhập bằng Google để bắt đầu ôn luyện ngay từ bây giờ.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin:0 0 22px;">
                <tr>
                  <td style="padding:16px 18px;font-size:14px;line-height:1.7;">
                    <div><strong>Tài khoản đăng nhập (Gmail):</strong> ${safeEmail}</div>
                    <div><strong>Ngày đăng ký:</strong> ${safeRegDate}</div>
                    <div><strong>Thời hạn sử dụng (1 năm):</strong> <span style="color:#0369a1;font-weight:700;">Đến hết ngày ${safeExpDate}</span></div>
                    <div><strong>Quy định thiết bị:</strong> ${escapeHtml(deviceRule)}</div>
                  </td>
                </tr>
              </table>

              <div style="text-align:center;margin:0 0 22px;">
                <a href="${safeUrl}" style="display:inline-block;background:#0284c7;color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:13px 28px;border-radius:10px;">
                  Vào học ngay trên Vương Quốc Tri Thức
                </a>
              </div>

              <p style="margin:0 0 8px;font-size:13px;color:#475569;">
                Đường dẫn vào học: <a href="${safeUrl}" style="color:#0284c7;">${safeUrl}</a>
              </p>
              <p style="margin:0;font-size:13px;color:#475569;">
                Lưu ý: Nếu em đổi máy mới hoặc cài lại trình duyệt và gặp thông báo giới hạn thiết bị, phụ huynh vui lòng nhắn Admin để được đặt lại thiết bị.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;line-height:1.6;">
              Chúc em học tập vui vẻ, tự tin chinh phục điểm 10!<br />
              <strong>Admin Đội Chiến binh — Vương Quốc Tri Thức (Fb Sương Bạch)</strong>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, plainPreview, htmlBody };
}

export interface SendGmailResult {
  ok: true;
  messageId: string;
}

/**
 * Sends a student approval notification email via Gmail API using an in-memory OAuth access token.
 */
export async function sendStudentApprovalEmail(
  accessToken: string,
  params: ApprovalEmailParams,
): Promise<SendGmailResult> {
  if (!accessToken) {
    throw new Error('GMAIL_TOKEN_MISSING');
  }

  const { subject, htmlBody } = buildApprovalEmailPreview(params);

  const mimeMessage = [
    `To: ${params.toEmail.trim()}`,
    `Subject: ${encodeMimeHeaderUtf8(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    utf8ToBase64(htmlBody),
  ].join('\r\n');

  const raw = utf8ToBase64Url(mimeMessage);

  const response = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    },
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error('GMAIL_TOKEN_EXPIRED');
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Không thể gửi email qua Gmail (${response.status}): ${errText.slice(0, 180)}`,
    );
  }

  const data = (await response.json()) as { id?: string };
  return {
    ok: true,
    messageId: data.id || 'sent',
  };
}

export interface LearningReportEmailInput {
  studentName: string;
  className: string;
  generatedDateVi: string;
  periodLabel: string;
  level: number;
  totalXp: number;
  studyDays: number;
  totalCompletedAttempts: number;
  weeklyAttempts: number;
  weeklyMinutes: number;
  overallAvgPercent: number;
  subjectRows: Array<{
    subjectName: string;
    attempts: number;
    bestPercent: number;
    avgPercent: number;
    wrongCount?: number;
    statusLabel: string;
  }>;
  weakSpots?: Array<{
    subjectName: string;
    topicTitle: string;
    accuracyPercent: number | null;
    wrongCount: number;
    severity: string;
  }>;
  teacherRemark: string;
  parentActionTips: string[];
}

export function buildLearningReportEmail(
  report: LearningReportEmailInput,
  portalUrl = STUDENT_PORTAL_URL,
): {
  subject: string;
  plainPreview: string;
  htmlBody: string;
} {
  const subject = `[Vương Quốc Tri Thức] Báo cáo học tập của em ${report.studentName} (${report.generatedDateVi})`;

  const subjectLines = report.subjectRows
    .map(
      (r) =>
        `• ${r.subjectName}: ${r.attempts} lượt | Cao nhất ${r.bestPercent}% | TB ${r.avgPercent}% (${r.statusLabel})`,
    )
    .join('\n');

  const weakSpots = report.weakSpots ?? [];
  const weakSpotPlainLines =
    weakSpots.length > 0
      ? [
          '',
          'Điểm yếu cần ưu tiên củng cố:',
          ...weakSpots.slice(0, 4).map((w, idx) => {
            const parts: string[] = [];
            if (w.accuracyPercent !== null) parts.push(`TB ${w.accuracyPercent}%`);
            if (w.wrongCount > 0) parts.push(`${w.wrongCount} câu cần ôn`);
            return `${idx + 1}. ${w.subjectName} — ${w.topicTitle}${parts.length > 0 ? ` (${parts.join(', ')})` : ''}`;
          }),
        ]
      : [];

  const tipsLines = report.parentActionTips.map((tip, idx) => `${idx + 1}. ${tip}`).join('\n');

  const plainPreview = [
    `Kính gửi Quý phụ huynh em ${report.studentName} (${report.className}),`,
    '',
    `${report.periodLabel} — Ngày xuất: ${report.generatedDateVi}`,
    '',
    `• Cấp bậc: Cấp ${report.level} (${report.totalXp.toLocaleString('vi-VN')} XP)`,
    `• Chuyên cần: ${report.studyDays} ngày học | 7 ngày qua: ${report.weeklyAttempts} bài (${report.weeklyMinutes} phút)`,
    `• Tổng bài hoàn thành: ${report.totalCompletedAttempts} lượt | Chính xác TB: ${report.overallAvgPercent}%`,
    '',
    'Chi tiết 7 môn học:',
    subjectLines,
    ...weakSpotPlainLines,
    '',
    `Nhận xét học tập: ${report.teacherRemark}`,
    '',
    'Gợi ý đồng hành cùng con:',
    tipsLines,
    '',
    `Cổng học tập: ${portalUrl}`,
    'Trân trọng — Vương Quốc Tri Thức Lớp 4',
  ].join('\n');

  const safeStudent = escapeHtml(report.studentName);
  const safeClass = escapeHtml(report.className);
  const safeDate = escapeHtml(report.generatedDateVi);
  const safePeriod = escapeHtml(report.periodLabel);
  const safeRemark = escapeHtml(report.teacherRemark);
  const safeUrl = escapeHtml(portalUrl);

  const tableRowsHtml = report.subjectRows
    .map((r) => {
      const badgeBg =
        r.statusLabel === 'Xuất sắc'
          ? '#dcfce7;color:#166534'
          : r.statusLabel === 'Khá tốt'
            ? '#e0f2fe;color:#075985'
            : r.statusLabel === 'Cần ôn thêm'
              ? '#fef3c7;color:#92400e'
              : '#f1f5f9;color:#475569';
      return `<tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;">${escapeHtml(r.subjectName)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:monospace;">${r.attempts}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:monospace;">${r.bestPercent}%</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-family:monospace;">${r.avgPercent}%</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">
          <span style="display:inline-block;padding:2px 8px;border-radius:6px;font-size:12px;font-weight:700;background:${badgeBg};">${escapeHtml(r.statusLabel)}</span>
        </td>
      </tr>`;
    })
    .join('');

  const weakSpotsHtmlBlock =
    weakSpots.length > 0
      ? `<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:14px 16px;margin:0 0 16px;">
          <div style="font-size:13px;font-weight:800;color:#92400e;margin-bottom:6px;">Điểm yếu cần ưu tiên củng cố</div>
          <ul style="margin:0;padding-left:18px;font-size:13px;color:#451a03;">
            ${weakSpots
              .slice(0, 4)
              .map((w) => {
                const stats: string[] = [];
                if (w.accuracyPercent !== null) stats.push(`TB ${w.accuracyPercent}%`);
                if (w.wrongCount > 0) stats.push(`${w.wrongCount} câu cần ôn`);
                const statStr = stats.length > 0 ? ` — <strong>${escapeHtml(stats.join(' · '))}</strong>` : '';
                return `<li style="margin:0 0 4px;"><strong>${escapeHtml(w.subjectName)}:</strong> ${escapeHtml(w.topicTitle)}${statStr}</li>`;
              })
              .join('')}
          </ul>
        </div>`
      : '';

  const tipsHtml = report.parentActionTips
    .map((tip) => `<li style="margin:0 0 6px;">${escapeHtml(tip)}</li>`)
    .join('');

  const htmlBody = `<!DOCTYPE html>
<html lang="vi">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:20px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #cbd5e1;">
          <tr>
            <td style="background:#0f172a;padding:22px 26px;color:#ffffff;">
              <div style="font-size:11px;font-weight:bold;letter-spacing:0.08em;text-transform:uppercase;color:#7dd3fc;margin-bottom:4px;">
                ${safePeriod}
              </div>
              <div style="font-size:20px;font-weight:800;line-height:1.3;">
                Báo cáo học tập: ${safeStudent} (${safeClass})
              </div>
              <div style="font-size:12px;color:#cbd5e1;margin-top:4px;">
                Ngày lập báo cáo: ${safeDate} · Vương Quốc Tri Thức Lớp 4
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 26px;font-size:14px;line-height:1.6;color:#1e293b;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 18px;border-collapse:separate;border-spacing:8px 0;">
                <tr>
                  <td width="25%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;text-align:center;">
                    <div style="font-size:11px;color:#64748b;font-weight:700;">CHÍNH XÁC TB</div>
                    <div style="font-size:20px;font-weight:800;color:#0369a1;margin-top:2px;">${report.overallAvgPercent}%</div>
                  </td>
                  <td width="25%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;text-align:center;">
                    <div style="font-size:11px;color:#64748b;font-weight:700;">BÀI HOÀN THÀNH</div>
                    <div style="font-size:20px;font-weight:800;color:#0f172a;margin-top:2px;">${report.totalCompletedAttempts}</div>
                  </td>
                  <td width="25%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;text-align:center;">
                    <div style="font-size:11px;color:#64748b;font-weight:700;">7 NGÀY QUA</div>
                    <div style="font-size:20px;font-weight:800;color:#059669;margin-top:2px;">${report.weeklyAttempts} bài</div>
                  </td>
                  <td width="25%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;text-align:center;">
                    <div style="font-size:11px;color:#64748b;font-weight:700;">CẤP BẬC</div>
                    <div style="font-size:20px;font-weight:800;color:#4f46e5;margin-top:2px;">Cấp ${report.level}</div>
                  </td>
                </tr>
              </table>

              <div style="font-size:14px;font-weight:800;color:#0f172a;margin:0 0 8px;">Bảng tổng hợp 7 môn học</div>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;border-collapse:collapse;font-size:13px;margin:0 0 18px;">
                <thead>
                  <tr style="background:#f8fafc;color:#475569;font-size:12px;">
                    <th align="left" style="padding:8px 10px;border-bottom:1px solid #cbd5e1;">Môn học</th>
                    <th align="right" style="padding:8px 10px;border-bottom:1px solid #cbd5e1;">Lượt</th>
                    <th align="right" style="padding:8px 10px;border-bottom:1px solid #cbd5e1;">Cao nhất</th>
                    <th align="right" style="padding:8px 10px;border-bottom:1px solid #cbd5e1;">TB</th>
                    <th align="center" style="padding:8px 10px;border-bottom:1px solid #cbd5e1;">Đánh giá</th>
                  </tr>
                </thead>
                <tbody>
                  ${tableRowsHtml}
                </tbody>
              </table>

              ${weakSpotsHtmlBlock}

              <div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;padding:14px 16px;margin:0 0 16px;">
                <div style="font-size:13px;font-weight:800;color:#0369a1;margin-bottom:4px;">Nhận xét học tập</div>
                <p style="margin:0;font-size:13px;color:#0f172a;">${safeRemark}</p>
              </div>

              <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin:0 0 18px;">
                <div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:6px;">Gợi ý đồng hành 15 phút/ngày cùng con</div>
                <ol style="margin:0;padding-left:18px;font-size:13px;color:#334155;">${tipsHtml}</ol>
              </div>

              <div style="text-align:center;">
                <a href="${safeUrl}" style="display:inline-block;background:#0284c7;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:11px 24px;border-radius:10px;">
                  Mở Vương Quốc Tri Thức Lớp 4
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 26px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
              Báo cáo được tạo tự động từ hệ thống <strong>Vương Quốc Tri Thức Lớp 4</strong>.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, plainPreview, htmlBody };
}

/**
 * Sends a student learning report email via Gmail API using an in-memory OAuth access token.
 */
export async function sendLearningReportEmail(
  accessToken: string,
  toEmail: string,
  report: LearningReportEmailInput,
): Promise<SendGmailResult> {
  if (!accessToken) {
    throw new Error('GMAIL_TOKEN_MISSING');
  }
  const cleanTo = toEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanTo)) {
    throw new Error('Địa chỉ email người nhận chưa hợp lệ.');
  }

  const { subject, htmlBody } = buildLearningReportEmail(report);

  const mimeMessage = [
    `To: ${cleanTo}`,
    `Subject: ${encodeMimeHeaderUtf8(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    utf8ToBase64(htmlBody),
  ].join('\r\n');

  const raw = utf8ToBase64Url(mimeMessage);

  const response = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    },
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error('GMAIL_TOKEN_EXPIRED');
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Không thể gửi báo cáo qua Gmail (${response.status}): ${errText.slice(0, 180)}`,
    );
  }

  const data = (await response.json()) as { id?: string };
  return {
    ok: true,
    messageId: data.id || 'sent',
  };
}

