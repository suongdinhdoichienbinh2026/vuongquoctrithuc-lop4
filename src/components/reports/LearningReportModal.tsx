import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileText,
  Loader2,
  Mail,
  Printer,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../../firebase/authContext';
import {
  buildLearningReportEmail,
  sendLearningReportEmail,
} from '../../firebase/gmailService';
import {
  buildParentZaloSummaryText,
  LearningReportData,
} from '../../utils/learningReportBuilder';
import { exportLearningReportToPdf } from '../../utils/learningReportPdf';

interface LearningReportModalProps {
  report: LearningReportData | null;
  canSendViaGmail: boolean;
  onClose: () => void;
}

async function copyPlainText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const LearningReportModal: React.FC<LearningReportModalProps> = ({
  report,
  canSendViaGmail,
  onClose,
}) => {
  const {
    hasGmailSendToken,
    getGmailAccessToken,
    clearGmailAccessToken,
    connectGmailForSending,
  } = useAuth();

  const [showGmailPanel, setShowGmailPanel] = useState(false);
  const [recipientEmail, setRecipientEmail] = useState('');
  const [confirmSend, setConfirmSend] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [sendSuccess, setSendSuccess] = useState<string | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [copiedZalo, setCopiedZalo] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!report) return;
    setRecipientEmail(report.email || '');
    setConfirmSend(false);
    setShowEmailPreview(false);
    setSendError(null);
    setSendSuccess(null);
    setPdfNotice(null);
    setShowGmailPanel(false);
    setCopiedZalo(false);
  }, [report]);

  useEffect(() => {
    if (!report) return;
    document.body.classList.add('learning-report-printing');
    return () => {
      document.body.classList.remove('learning-report-printing');
    };
  }, [report]);

  if (!report) return null;

  const emailPreview = buildLearningReportEmail(report);

  const handleCopyZalo = async () => {
    const text = buildParentZaloSummaryText(report);
    const ok = await copyPlainText(text);
    if (ok) {
      setCopiedZalo(true);
      setPdfNotice({
        kind: 'success',
        message: 'Đã sao chép bản tóm tắt ngắn gọn. Dán trực tiếp vào Zalo hoặc Messenger để gửi cho phụ huynh.',
      });
      setTimeout(() => setCopiedZalo(false), 2500);
    } else {
      setPdfNotice({
        kind: 'error',
        message: 'Trình duyệt chặn quyền sao chép tự động. Vui lòng thử tải file PDF khổ A4.',
      });
    }
  };

  const handleDownloadPdf = async (fallbackReason?: string) => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    setPdfNotice(null);
    try {
      const filename = await exportLearningReportToPdf(report);
      setPdfNotice({
        kind: 'success',
        message: fallbackReason
          ? `${fallbackReason} Hệ thống đã tự động tải file PDF khổ A4 (${filename}) về máy để cô mở và in ngay.`
          : `Đã tải file PDF khổ A4 (${filename}) về máy.`,
      });
    } catch (err) {
      setPdfNotice({
        kind: 'error',
        message:
          err instanceof Error
            ? `Không thể tạo file PDF: ${err.message}`
            : 'Không thể tạo file PDF lúc này. Vui lòng thử lại.',
      });
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDirectPrint = () => {
    setPdfNotice(null);
    let printDialogOpened = false;
    const onBeforePrint = () => {
      printDialogOpened = true;
    };
    window.addEventListener('beforeprint', onBeforePrint, { once: true });

    const startedAt = Date.now();
    try {
      window.print();
    } catch {
      // Blocked in sandboxed iframe — handled cleanly below
    }

    const elapsedMs = Date.now() - startedAt;
    setTimeout(() => {
      window.removeEventListener('beforeprint', onBeforePrint);
      if (!printDialogOpened && elapsedMs < 150) {
        void handleDownloadPdf(
          'Khung xem trước đang chặn hộp thoại in trực tiếp của trình duyệt.',
        );
      }
    }, 180);
  };

  const handleConnectGmail = async () => {
    setIsConnecting(true);
    setSendError(null);
    try {
      const token = await connectGmailForSending();
      if (!token) {
        setSendError(
          'Chưa lấy được quyền gửi Gmail. Vui lòng chọn đúng tài khoản giáo viên/Admin và cho phép quyền gửi email.',
        );
      }
    } catch (err) {
      setSendError(
        err instanceof Error ? err.message : 'Không thể kết nối Gmail lúc này.',
      );
    } finally {
      setIsConnecting(false);
    }
  };

  const handleSendGmail = async () => {
    if (!confirmSend) return;
    const cleanEmail = recipientEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setSendError('Vui lòng nhập địa chỉ email phụ huynh/học sinh hợp lệ.');
      return;
    }

    setIsSending(true);
    setSendError(null);
    setSendSuccess(null);
    try {
      let token = getGmailAccessToken();
      if (!token) {
        token = await connectGmailForSending();
      }
      if (!token) {
        setSendError(
          'Cần kết nối Gmail của giáo viên/Admin trước khi gửi báo cáo.',
        );
        return;
      }

      await sendLearningReportEmail(token, cleanEmail, report);
      setSendSuccess(`Đã gửi báo cáo học tập thành công tới ${cleanEmail}.`);
      setConfirmSend(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === 'GMAIL_TOKEN_EXPIRED' || msg === 'GMAIL_TOKEN_MISSING') {
        clearGmailAccessToken();
        setSendError(
          'Phiên ủy quyền Gmail đã hết hạn. Vui lòng nhấn "Kết nối lại Gmail" rồi thử gửi lại.',
        );
      } else {
        setSendError(msg || 'Không thể gửi báo cáo qua Gmail.');
      }
    } finally {
      setIsSending(false);
    }
  };

  return createPortal(
    <div
      className="learning-report-portal fixed inset-0 z-[60] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Báo cáo học tập của ${report.studentName}`}
    >
      <div className="learning-report-modal-shell bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Top Action Bar (Hidden in Print/PDF) */}
        <div className="no-print px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-5 h-5 text-sky-600 shrink-0" />
            <div className="min-w-0">
              <h3 className="font-display text-base font-extrabold text-slate-950 truncate">
                Báo cáo điểm yếu & tiến độ · {report.studentName}
              </h3>
              <p className="text-xs text-slate-500">
                Sao chép gửi Zalo, tải PDF khổ A4, in trực tiếp{canSendViaGmail ? ' hoặc gửi Gmail cho phụ huynh' : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyZalo()}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                copiedZalo
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-300 hover:bg-slate-100 text-slate-800'
              }`}
            >
              {copiedZalo ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-sky-600" />
              )}
              <span>{copiedZalo ? 'Đã chép gửi Zalo' : 'Sao chép gửi Zalo'}</span>
            </button>

            <button
              type="button"
              disabled={isExportingPdf}
              onClick={() => void handleDownloadPdf()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60"
            >
              {isExportingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{isExportingPdf ? 'Đang tạo PDF...' : 'Tải PDF'}</span>
            </button>

            <button
              type="button"
              disabled={isExportingPdf}
              onClick={handleDirectPrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60"
            >
              <Printer className="w-4 h-4" />
              <span>In</span>
            </button>

            {canSendViaGmail && (
              <button
                type="button"
                onClick={() => {
                  setShowGmailPanel((prev) => !prev);
                  setSendError(null);
                  setSendSuccess(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                  showGmailPanel
                    ? 'bg-sky-700 text-white'
                    : 'bg-sky-600 hover:bg-sky-700 text-white'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Gửi Gmail</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng báo cáo học tập"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PDF Download / Copy Notice Banner (Hidden in Print/PDF) */}
        {pdfNotice && (
          <div
            className={`no-print px-5 py-2.5 border-b text-xs flex items-center justify-between gap-3 shrink-0 ${
              pdfNotice.kind === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {pdfNotice.kind === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span className="font-semibold">{pdfNotice.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setPdfNotice(null)}
              aria-label="Đóng thông báo"
              className="text-slate-500 hover:text-slate-800 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Collapsible Gmail Sending Drawer (Hidden in Print/PDF) */}
        {canSendViaGmail && showGmailPanel && (
          <div className="no-print px-5 py-4 bg-sky-50/75 border-b border-sky-200 space-y-3 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <Mail className="w-4 h-4 text-sky-600" />
                <span>Gửi báo cáo này tới Phụ huynh qua Gmail</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEmailPreview((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{showEmailPreview ? 'Ẩn xem trước' : 'Xem trước nội dung email'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-end">
              <div>
                <label
                  htmlFor="learning-report-email-input"
                  className="block text-xs font-bold text-slate-700 mb-1"
                >
                  Email người nhận (Phụ huynh hoặc học sinh)
                </label>
                <input
                  id="learning-report-email-input"
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => {
                    setRecipientEmail(e.target.value);
                    setSendError(null);
                  }}
                  placeholder="phuhuynh@gmail.com"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {!hasGmailSendToken ? (
                <button
                  type="button"
                  disabled={isConnecting}
                  onClick={() => void handleConnectGmail()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer disabled:opacity-60 h-[38px]"
                >
                  {isConnecting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-sky-600" />
                  )}
                  <span>Kết nối tài khoản Gmail</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isSending || !confirmSend || !recipientEmail.trim()}
                  onClick={() => void handleSendGmail()}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50 h-[38px]"
                >
                  {isSending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>Gửi báo cáo ngay</span>
                </button>
              )}
            </div>

            {hasGmailSendToken && (
              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={confirmSend}
                  onChange={(e) => setConfirmSend(e.target.checked)}
                  className="mt-0.5 rounded border-slate-400 text-sky-600 focus:ring-sky-500"
                />
                <span>
                  Tôi xác nhận gửi báo cáo học tập của <strong>{report.studentName}</strong> qua Gmail tới địa chỉ{' '}
                  <strong className="font-mono">{recipientEmail.trim() || '(chưa nhập)'}</strong>.
                </span>
              </label>
            )}

            {showEmailPreview && (
              <pre className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 whitespace-pre-wrap font-sans max-h-44 overflow-y-auto">
                {emailPreview.plainPreview}
              </pre>
            )}

            {sendError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-rose-800">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{sendError}</span>
              </div>
            )}

            {sendSuccess && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{sendSuccess}</span>
              </div>
            )}
          </div>
        )}

        {/* Printable A4 Report Body */}
        <div className="learning-report-print-root flex-1 overflow-y-auto p-6 sm:p-8 bg-white text-slate-900 space-y-6">
          {/* Institutional Header */}
          <header className="border-b-2 border-slate-900 pb-4 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                Vương Quốc Tri Thức — Chương trình Lớp 4 (GDPT 2018)
              </p>
              <h1 className="font-display text-2xl font-extrabold text-slate-950">
                PHIẾU BÁO CÁO KẾT QUẢ TỰ HỌC
              </h1>
              <p className="text-xs text-slate-600">{report.periodLabel}</p>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-700 space-y-0.5 tabular-nums">
              <p>
                Ngày xuất báo cáo: <strong>{report.generatedDateVi}</strong>
              </p>
              <p>
                Học sinh: <strong>{report.studentName}</strong>
              </p>
              <p>
                Lớp: <strong>{report.className}</strong>
                {report.email ? ` · ${report.email}` : ''}
              </p>
            </div>
          </header>

          {/* 4 KPI Summary Strip */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-300 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Chính xác TB
              </p>
              <p className="font-mono text-2xl font-extrabold text-sky-700 tabular-nums mt-1">
                {report.overallAvgPercent}%
              </p>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                {report.totalCompletedAttempts} lượt hoàn thành
              </p>
            </div>

            <div className="rounded-xl border border-slate-300 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Hoạt động 7 ngày
              </p>
              <p className="font-mono text-2xl font-extrabold text-emerald-700 tabular-nums mt-1">
                {report.weeklyAttempts} bài
              </p>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                {report.weeklyMinutes} phút thực hành
              </p>
            </div>

            <div className="rounded-xl border border-slate-300 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Chuyên cần & Cấp bậc
              </p>
              <p className="font-mono text-2xl font-extrabold text-indigo-700 tabular-nums mt-1">
                Cấp {report.level}
              </p>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                {report.studyDays} ngày học · {report.totalXp.toLocaleString('vi-VN')} XP
              </p>
            </div>

            <div className="rounded-xl border border-slate-300 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                {report.srsDueCount !== null ? 'Ôn câu sai (SRS)' : 'Tự luận đã nộp'}
              </p>
              <p className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums mt-1">
                {report.srsDueCount !== null
                  ? `${report.srsDueCount} câu`
                  : `${report.essayGradedCount + report.essayPendingCount} bài`}
              </p>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                {report.srsDueCount !== null
                  ? 'Đến hạn nhắc lại hôm nay'
                  : `${report.essayGradedCount} đã chấm · ${report.essayPendingCount} chờ chấm`}
              </p>
            </div>
          </section>

          {/* 1. 7-Subject Progress Table with Inline Visual Mastery Bars */}
          <section className="space-y-2">
            <h2 className="font-display text-base font-extrabold text-slate-950">
              1. Kết quả rèn luyện theo 7 môn học
            </h2>
            <div className="border border-slate-300 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs uppercase">
                    <th className="py-2.5 px-3.5 font-extrabold border-b border-slate-300">
                      Môn học
                    </th>
                    <th className="py-2.5 px-3 font-extrabold border-b border-slate-300 text-right">
                      Lượt
                    </th>
                    <th className="py-2.5 px-3 font-extrabold border-b border-slate-300 text-right">
                      Cao nhất
                    </th>
                    <th className="py-2.5 px-3.5 font-extrabold border-b border-slate-300">
                      Mức thành thạo (TB)
                    </th>
                    <th className="py-2.5 px-3.5 font-extrabold border-b border-slate-300 text-right">
                      Đánh giá
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {report.subjectRows.map((row) => {
                    const barColor =
                      row.avgPercent >= 85
                        ? 'bg-emerald-600'
                        : row.avgPercent >= 70
                          ? 'bg-sky-600'
                          : row.attempts > 0
                            ? 'bg-amber-500'
                            : 'bg-slate-300';
                    const statusColor =
                      row.statusLabel === 'Xuất sắc'
                        ? 'text-emerald-700'
                        : row.statusLabel === 'Khá tốt'
                          ? 'text-sky-700'
                          : row.statusLabel === 'Cần ôn thêm'
                            ? 'text-amber-700'
                            : 'text-slate-500';
                    return (
                      <tr key={row.subjectId}>
                        <td className="py-2.5 px-3.5">
                          <div className="font-bold text-slate-900">{row.subjectName}</div>
                          {row.wrongCount > 0 && (
                            <div className="text-[11px] font-semibold text-amber-700 tabular-nums">
                              {row.wrongCount} câu cần ôn lại
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                          {row.attempts}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-bold text-slate-900">
                          {row.bestPercent}%
                        </td>
                        <td className="py-2.5 px-3.5 min-w-[160px]">
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${barColor}`}
                                style={{
                                  width: `${Math.max(row.avgPercent > 0 ? 6 : 0, Math.min(100, row.avgPercent))}%`,
                                }}
                              />
                            </div>
                            <span className="font-mono text-xs font-bold tabular-nums text-slate-900 w-9 text-right">
                              {row.avgPercent}%
                            </span>
                          </div>
                        </td>
                        <td className={`py-2.5 px-3.5 text-right text-xs font-bold whitespace-nowrap ${statusColor}`}>
                          {row.statusLabel}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Visual Weakness Map & Error Pattern Breakdown */}
          <section className="space-y-2.5">
            <h2 className="font-display text-base font-extrabold text-slate-950">
              2. Bản đồ điểm yếu cần ưu tiên củng cố
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-4">
              {/* Left: Top Weak Topics / Lessons */}
              <div className="rounded-xl border border-slate-300 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                    Chuyên đề / Bài học cần củng cố
                  </h3>
                  {report.weakSpots.length > 0 && (
                    <span className="text-xs font-bold text-amber-700 tabular-nums">
                      {report.weakSpots.length} trọng tâm
                    </span>
                  )}
                </div>

                {report.weakSpots.length === 0 ? (
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 flex items-start gap-2.5 text-xs text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      Chưa ghi nhận lỗ hổng nổi bật — con đang làm chắc kiến thức ở các bài đã luyện.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {report.weakSpots.map((spot) => (
                      <li key={spot.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-500">
                              <span
                                className={
                                  spot.severity === 'priority'
                                    ? 'text-rose-700 font-extrabold'
                                    : 'text-amber-700 font-extrabold'
                                }
                              >
                                {spot.severity === 'priority' ? 'Ưu tiên' : 'Theo dõi'}
                              </span>
                              {' · '}
                              {spot.subjectName}
                            </p>
                            <p className="text-sm font-bold text-slate-950 leading-snug">
                              {spot.topicTitle}
                            </p>
                          </div>
                          <div className="text-right font-mono text-xs font-bold tabular-nums shrink-0 text-slate-800">
                            {spot.accuracyPercent !== null && (
                              <div
                                className={
                                  spot.accuracyPercent < 65
                                    ? 'text-rose-700'
                                    : 'text-amber-700'
                                }
                              >
                                TB {spot.accuracyPercent}%
                              </div>
                            )}
                            {spot.wrongCount > 0 && (
                              <div className="text-[11px] text-slate-600">
                                {spot.wrongCount} câu sai
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {spot.recommendedAction}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Right: Most-Missed Question Formats */}
              <div className="rounded-xl border border-slate-300 p-4 space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  Dạng bài hay nhầm nhất
                </h3>

                {report.questionTypeWeaknesses.length > 0 ? (
                  <div className="space-y-3">
                    {report.questionTypeWeaknesses.map((skill) => (
                      <div key={skill.type} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-slate-900 truncate">
                            {skill.label}
                          </span>
                          <span className="font-mono font-bold text-slate-700 tabular-nums shrink-0">
                            {skill.wrongCount} câu ({skill.sharePercent}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-amber-500"
                            style={{ width: `${Math.max(10, Math.min(100, skill.sharePercent))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2.5 text-xs text-slate-700">
                    {report.strongSubjects.length > 0 && (
                      <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 p-3">
                        <p className="font-extrabold text-emerald-800 mb-0.5">
                          Môn đang nắm vững
                        </p>
                        <p className="text-slate-800 leading-relaxed">
                          {report.strongSubjects.join(', ')}
                        </p>
                      </div>
                    )}
                    {report.focusSubjects.length > 0 ? (
                      <div className="rounded-lg bg-amber-50/70 border border-amber-200 p-3">
                        <p className="font-extrabold text-amber-800 mb-0.5 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>Môn cần tăng luyện tuần tới</span>
                        </p>
                        <p className="text-slate-800 leading-relaxed">
                          {report.focusSubjects.join(', ')}
                        </p>
                      </div>
                    ) : (
                      <p className="text-slate-600 leading-relaxed">
                        Chưa có dữ liệu câu sai theo dạng bài trong phạm vi lọc hiện tại. Khi con luyện tập, hệ thống sẽ tự động phân loại dạng bài con hay nhầm nhất tại đây.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* 3 & 4. Pedagogical Remark & Parent Action Plan */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-300 p-4 space-y-2">
              <h2 className="font-display text-sm font-extrabold text-slate-950">
                3. Nhận xét tổng hợp
              </h2>
              <p className="text-sm text-slate-800 leading-relaxed">
                {report.teacherRemark}
              </p>
              {(report.strongSubjects.length > 0 || report.focusSubjects.length > 0) && (
                <div className="pt-2 border-t border-slate-200 text-xs space-y-1 text-slate-700">
                  {report.strongSubjects.length > 0 && (
                    <p>
                      <strong>Thế mạnh:</strong> {report.strongSubjects.join(', ')}
                    </p>
                  )}
                  {report.focusSubjects.length > 0 && (
                    <p>
                      <strong>Nên ưu tiên củng cố:</strong>{' '}
                      {report.focusSubjects.join(', ')}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-300 p-4 space-y-2">
              <h2 className="font-display text-sm font-extrabold text-slate-950">
                4. Gợi ý đồng hành 15 phút/ngày cùng con
              </h2>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-800 leading-relaxed">
                {report.parentActionTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* Print Signature Footer */}
          <footer className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-6 text-xs text-slate-600">
            <div>
              <p className="font-bold text-slate-800">Xác nhận của Giáo viên / Admin</p>
              <p className="mt-1">Vương Quốc Tri Thức Lớp 4</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-slate-800">Ý kiến / Chữ ký Phụ huynh</p>
              <p className="mt-1">Ngày ...... / ...... / 20......</p>
            </div>
          </footer>
        </div>
      </div>
    </div>,
    document.body,
  );
};

