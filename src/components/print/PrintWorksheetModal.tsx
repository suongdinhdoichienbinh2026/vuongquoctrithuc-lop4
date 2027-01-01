import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileCheck2,
  Filter,
  Headphones,
  Loader2,
  Printer,
  RefreshCw,
  Shield,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useAuth } from '../../firebase/authContext';
import type { SavedSession } from '../../types/curriculum';
import type { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import {
  DEFAULT_WORKSHEET_PRINT_OPTIONS,
  WorksheetPrintOptions,
  WorksheetPrintRequest,
  WorksheetQuestionStatusFilter,
  buildPrintableWorksheet,
  buildQuestionStatusMap,
  loadWorksheetPrintPrefs,
  saveWorksheetPrintPrefs,
} from '../../utils/worksheetPrintBuilder';
import { exportWorksheetToPdf } from '../../utils/worksheetPdfExporter';
import { PrintableWorksheetDocument } from './PrintableWorksheetDocument';

interface PrintWorksheetModalProps {
  request: WorksheetPrintRequest | null;
  sessions?: SavedSession[];
  wrongBank?: WrongQuestionBankMap;
  onClose: () => void;
}

/**
 * A4 Color PDF & Print Studio rendered via React Portal at `z-[120]` (above CatalogView's
 * `z-[60]` picker modal). Supports:
 * 1) Direct full-color multi-page A4 `.pdf` download (works reliably in sandboxed iframes,
 *    desktop browsers, and mobile without relying on `window.print()`).
 * 2) Direct browser printing (`window.print()`) with automatic PDF download fallback if
 *    the host iframe blocks the native print dialog.
 */
export const PrintWorksheetModal: React.FC<PrintWorksheetModalProps> = ({
  request,
  sessions,
  wrongBank,
  onClose,
}) => {
  const { isOwner } = useAuth();
  const [options, setOptions] = useState<WorksheetPrintOptions>(() => ({
    ...DEFAULT_WORKSHEET_PRINT_OPTIONS,
    ...loadWorksheetPrintPrefs(),
  }));
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  // Sync template, title & duration defaults whenever a new worksheet request opens
  useEffect(() => {
    if (!request) return;
    const saved = loadWorksheetPrintPrefs();
    setStatusNotice(null);
    setOptions((prev) => ({
      ...prev,
      ...saved,
      template: request.defaultTemplate ?? saved.template ?? 'worksheet',
      customTitle: request.title,
      durationMinutes: request.durationMinutes ?? null,
      questionStatusFilter: 'all',
      questionLimit: null,
      shuffleQuestions: false,
      shuffleOptions: false,
    }));
  }, [request]);

  // Toggle body print isolation class & handle Escape key
  useEffect(() => {
    if (!request) return;
    document.body.classList.add('worksheet-a4-printing');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('worksheet-a4-printing');
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [request, onClose]);

  const updateOptions = (patch: Partial<WorksheetPrintOptions>) => {
    setOptions((prev) => {
      const next = { ...prev, ...patch };
      saveWorksheetPrintPrefs(next);
      return next;
    });
  };

  const handleRerollSeed = () => {
    const nextSeed = 101 + Math.floor(Math.random() * 899);
    updateOptions({ shuffleSeed: nextSeed });
  };

  const questionStatusMap = useMemo(
    () => buildQuestionStatusMap(sessions ?? [], wrongBank ?? {}),
    [sessions, wrongBank],
  );

  // Non-admin accounts ALWAYS include Đội Chiến binh brand identity; only Admin can toggle it off
  const effectiveOptions = useMemo<WorksheetPrintOptions>(
    () => ({
      ...options,
      showBrandIdentity: isOwner ? options.showBrandIdentity : true,
    }),
    [options, isOwner],
  );

  const model = useMemo(() => {
    if (!request) return null;
    return buildPrintableWorksheet(
      {
        ...request,
        questionStatusMap: request.questionStatusMap ?? questionStatusMap,
      },
      effectiveOptions,
    );
  }, [request, questionStatusMap, effectiveOptions]);

  if (!request || !model) return null;

  const totalAvailableQuestions = model.availableQuestionsCount;
  const hasPrintableQuestions = model.totalQuestions > 0;
  const questionPresets = [5, 10, 15, 20].filter((n) => n < totalAvailableQuestions);

  const handleDownloadPdf = async (fallbackReason?: string) => {
    if (isExportingPdf || !hasPrintableQuestions) return;
    setIsExportingPdf(true);
    setStatusNotice(null);
    try {
      const { filename, pageCount } = await exportWorksheetToPdf(model);
      setStatusNotice({
        kind: 'success',
        message: fallbackReason
          ? `${fallbackReason} Đã tự động tải file PDF màu (${pageCount} trang A4 · ${filename}) về máy để bạn mở và in ngay.`
          : `Đã tải file PDF màu chuẩn A4 (${pageCount} trang · ${filename}) về máy!`,
      });
    } catch (err) {
      setStatusNotice({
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
    if (!hasPrintableQuestions) return;
    setStatusNotice(null);
    let printDialogOpened = false;
    const onBeforePrint = () => {
      printDialogOpened = true;
    };
    window.addEventListener('beforeprint', onBeforePrint, { once: true });

    const startedAt = Date.now();
    try {
      window.print();
    } catch {
      // Blocked in sandboxed iframe — handled seamlessly below
    }

    const elapsedMs = Date.now() - startedAt;
    setTimeout(() => {
      window.removeEventListener('beforeprint', onBeforePrint);
      if (!printDialogOpened && elapsedMs < 150) {
        void handleDownloadPdf('Trình duyệt đang chặn hộp thoại in trực tiếp trong khung xem trước.');
      }
    }, 180);
  };

  const modalContent = (
    <div
      className="worksheet-a4-portal fixed inset-0 z-[120] flex flex-col bg-slate-900/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="In phiếu luyện tập và đề kiểm tra A4"
    >
      {/* Top Studio Bar (Hidden on Print) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-white border-b border-slate-200 px-4 sm:px-6 py-3 shrink-0 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-xs"
            style={{ background: model.theme.headerGradient }}
          >
            <Printer className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900 truncate">
              In phiếu màu / Tải PDF chuẩn A4
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium truncate">
              {hasPrintableQuestions ? (
                <>
                  {model.totalQuestions < model.sourceQuestionsCount
                    ? `${model.totalQuestions}/${model.sourceQuestionsCount} câu`
                    : `${model.totalQuestions} câu`}{' '}
                  · Dự kiến ~{model.estimatedStudentPages} trang đề
                  {options.includeAnswerKey
                    ? ` + ~${model.estimatedAnswerKeyPages} trang đáp án`
                    : ''}
                </>
              ) : (
                `0/${model.sourceQuestionsCount} câu phù hợp bộ lọc`
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={isExportingPdf || !hasPrintableQuestions}
            onClick={() => void handleDownloadPdf()}
            className="inline-flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 text-sm sm:text-base font-extrabold text-white shadow-sm hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity cursor-pointer whitespace-nowrap"
            style={{ background: model.theme.headerGradient }}
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Đang tạo PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Tải file PDF (A4)</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={isExportingPdf || !hasPrintableQuestions}
            onClick={handleDirectPrint}
            title="Mở hộp thoại in trực tiếp của trình duyệt (hoặc tự động tải PDF nếu bị chặn)"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed px-3.5 py-2 text-sm font-extrabold text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>In trực tiếp</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ in"
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Live Export Feedback Banner (Hidden on Print) */}
      {statusNotice && (
        <div
          className={`no-print px-4 sm:px-6 py-2.5 border-b flex items-center justify-between gap-3 text-xs sm:text-sm font-bold ${
            statusNotice.kind === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {statusNotice.kind === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span className="truncate sm:whitespace-normal">{statusNotice.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            className="text-xs font-extrabold opacity-75 hover:opacity-100 cursor-pointer shrink-0"
          >
            Ẩn
          </button>
        </div>
      )}

      {/* Main Split Workspace: Left Controls + Right Live A4 Preview */}
      <div className="worksheet-a4-modal-shell flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Customization Sidebar (Hidden on Print) */}
        <aside className="no-print w-full lg:w-[340px] xl:w-[360px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 overflow-y-auto p-4 sm:p-5 space-y-5 max-h-[38vh] lg:max-h-none">
          <div className="flex items-center gap-2 text-slate-800 font-extrabold text-sm">
            <SlidersHorizontal className="w-4 h-4 text-sky-600" />
            <span>Tùy chỉnh phiếu A4 màu</span>
          </div>

          {/* 1. Template Mode */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-500">
              Mẫu trình bày
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'worksheet', label: 'Phiếu luyện tập', desc: 'Có sao tự đánh giá' },
                  { id: 'exam', label: 'Đề kiểm tra', desc: 'Có ô điểm & lời phê' },
                ] as const
              ).map((tpl) => {
                const active = options.template === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => updateOptions({ template: tpl.id })}
                    className={`rounded-xl border-2 px-3 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-500 bg-sky-50 text-sky-950'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="text-sm font-extrabold">{tpl.label}</div>
                    <div className="text-[11px] font-medium opacity-80">{tpl.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Font Scale (Clear Primary School Sizes Only) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-500">
              Cỡ chữ khi in A4
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'standard', label: 'Tiêu chuẩn (12.5pt)', desc: 'Rõ ràng, cân đối' },
                  { id: 'large', label: 'Chữ lớn (14pt)', desc: 'Dễ đọc, dòng rộng' },
                ] as const
              ).map((fs) => {
                const active = options.fontScale === fs.id;
                return (
                  <button
                    key={fs.id}
                    type="button"
                    onClick={() => updateOptions({ fontScale: fs.id })}
                    className={`rounded-xl border-2 px-3 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-500 bg-sky-50 text-sky-950'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-extrabold">{fs.label}</div>
                    <div className="text-[11px] font-medium opacity-80">{fs.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Section Grouping */}
          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-500">
              Bố cục phần bài
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'original', label: 'Thứ tự gốc' },
                  { id: 'by_type', label: 'Tách TN & Tự luận' },
                ] as const
              ).map((grp) => {
                const active = options.sectionGrouping === grp.id;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => updateOptions({ sectionGrouping: grp.id })}
                    className={`rounded-xl border-2 px-3 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-500 bg-sky-50 text-sky-950'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {grp.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3.25 Question Status Filter (All Subjects) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-500">
                <Filter className="w-3.5 h-3.5 text-sky-600" />
                <span>Lọc tình trạng câu hỏi</span>
              </label>
              <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                {totalAvailableQuestions}/{model.sourceQuestionsCount} câu
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  {
                    id: 'all',
                    label: 'Tất cả',
                    activeCls: 'border-sky-500 bg-sky-50 text-sky-950',
                    countCls: 'text-sky-700',
                    fullWidth: false,
                  },
                  {
                    id: 'unanswered',
                    label: 'Chưa làm',
                    activeCls: 'border-indigo-500 bg-indigo-50 text-indigo-950',
                    countCls: 'text-indigo-700',
                    fullWidth: false,
                  },
                  {
                    id: 'wrong',
                    label: 'Làm sai',
                    activeCls: 'border-rose-500 bg-rose-50 text-rose-950',
                    countCls: 'text-rose-700',
                    fullWidth: false,
                  },
                  {
                    id: 'correct',
                    label: 'Đã làm đúng',
                    activeCls: 'border-emerald-500 bg-emerald-50 text-emerald-950',
                    countCls: 'text-emerald-700',
                    fullWidth: false,
                  },
                  {
                    id: 'unmastered',
                    label: 'Chưa làm & làm sai',
                    activeCls: 'border-amber-500 bg-amber-50 text-amber-950',
                    countCls: 'text-amber-700',
                    fullWidth: true,
                  },
                ] as const satisfies ReadonlyArray<{
                  id: WorksheetQuestionStatusFilter;
                  label: string;
                  activeCls: string;
                  countCls: string;
                  fullWidth: boolean;
                }>
              ).map((flt) => {
                const count = model.questionStatusCounts[flt.id];
                const active = options.questionStatusFilter === flt.id;
                return (
                  <button
                    key={flt.id}
                    type="button"
                    onClick={() =>
                      updateOptions({
                        questionStatusFilter: flt.id,
                        questionLimit: null,
                      })
                    }
                    className={`${
                      flt.fullWidth ? 'col-span-2' : ''
                    } flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                      active
                        ? flt.activeCls
                        : count === 0
                          ? 'border-slate-100 bg-slate-50/70 text-slate-400 hover:border-slate-200'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="truncate">{flt.label}</span>
                    <span
                      className={`shrink-0 tabular-nums font-extrabold ${
                        active ? flt.countCls : count === 0 ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3.5 Question Count Selector */}
          {totalAvailableQuestions > 1 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="worksheet-question-limit"
                  className="block text-xs font-extrabold uppercase tracking-wide text-slate-500"
                >
                  Số lượng câu hỏi
                </label>
                <span className="text-xs font-extrabold text-sky-700">
                  {model.totalQuestions} / {totalAvailableQuestions} câu
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {questionPresets.map((count) => {
                  const active = options.questionLimit === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => updateOptions({ questionLimit: count })}
                      className={`rounded-lg border-2 px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                        active
                          ? 'border-sky-500 bg-sky-50 text-sky-900'
                          : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      {count} câu
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => updateOptions({ questionLimit: null })}
                  className={`rounded-lg border-2 px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer ${
                    options.questionLimit === null ||
                    options.questionLimit >= totalAvailableQuestions
                      ? 'border-sky-500 bg-sky-50 text-sky-900'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                  }`}
                >
                  Tất cả ({totalAvailableQuestions})
                </button>
                <input
                  id="worksheet-question-limit"
                  type="number"
                  min={1}
                  max={totalAvailableQuestions}
                  value={options.questionLimit ?? totalAvailableQuestions}
                  onChange={(e) => {
                    const raw = e.target.value.trim();
                    if (!raw) {
                      updateOptions({ questionLimit: null });
                      return;
                    }
                    const parsed = Math.floor(Number(raw));
                    if (!Number.isFinite(parsed) || parsed < 1) return;
                    updateOptions({
                      questionLimit:
                        parsed >= totalAvailableQuestions ? null : parsed,
                    });
                  }}
                  aria-label="Nhập số lượng câu hỏi muốn in"
                  className="w-16 rounded-lg border-2 border-slate-200 px-2 py-1 text-center text-xs font-extrabold text-slate-900 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          )}

          {/* 4. Checkboxes: Answer Key, Grading Guide, Shuffle, Admin Branding */}
          <div className="space-y-2.5 rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={options.includeAnswerKey}
                onChange={(e) => updateOptions({ includeAnswerKey: e.target.checked })}
                className="mt-0.5 w-4 h-4 rounded accent-sky-600"
              />
              <span className="text-sm font-semibold text-slate-800">
                Kèm trang Đáp án
              </span>
            </label>

            {options.includeAnswerKey && (
              <label className="flex items-start gap-2.5 cursor-pointer pl-6">
                <input
                  type="checkbox"
                  checked={options.includeGradingGuide}
                  onChange={(e) => updateOptions({ includeGradingGuide: e.target.checked })}
                  className="mt-0.5 w-4 h-4 rounded accent-emerald-600"
                />
                <span className="text-xs font-semibold text-slate-700">
                  Kèm hướng dẫn chấm / lời giải chi tiết
                </span>
              </label>
            )}

            {model.audioQuestionCount > 0 && options.includeAnswerKey && (
              <label className="flex items-start gap-2.5 cursor-pointer pl-6">
                <input
                  type="checkbox"
                  checked={options.includeAudioTranscriptInKey}
                  onChange={(e) =>
                    updateOptions({ includeAudioTranscriptInKey: e.target.checked })
                  }
                  className="mt-0.5 w-4 h-4 rounded accent-indigo-600"
                />
                <span className="text-xs font-semibold text-slate-700">
                  Kèm lời thoại bài nghe (Tapescript) ở trang đáp án
                </span>
              </label>
            )}

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={options.shuffleQuestions}
                onChange={(e) => updateOptions({ shuffleQuestions: e.target.checked })}
                className="mt-0.5 w-4 h-4 rounded accent-sky-600"
              />
              <span className="text-sm font-semibold text-slate-800">
                Trộn thứ tự câu hỏi (tạo mã đề mới)
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={options.shuffleOptions}
                onChange={(e) => updateOptions({ shuffleOptions: e.target.checked })}
                className="mt-0.5 w-4 h-4 rounded accent-sky-600"
              />
              <span className="text-sm font-semibold text-slate-800">
                Đảo đáp án A–B–C–D (tự khớp trang Đáp án)
              </span>
            </label>

            {(options.shuffleQuestions || options.shuffleOptions) && (
              <div className="pt-1 flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-sky-800">
                  Mã đề hiện tại: {model.examCode}
                </span>
                <button
                  type="button"
                  onClick={handleRerollSeed}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-white hover:bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-800 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Đổi mã đề</span>
                </button>
              </div>
            )}

            {isOwner && (
              <div className="pt-2 mt-1 border-t border-slate-200">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={options.showBrandIdentity}
                    onChange={(e) => updateOptions({ showBrandIdentity: e.target.checked })}
                    className="mt-0.5 w-4 h-4 rounded accent-amber-600"
                  />
                  <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5 flex-wrap">
                    <Shield className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>Hiển thị nhận diện Đội Chiến binh</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">
                      Admin
                    </span>
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* 5. Header Text Customization */}
          <div className="space-y-2.5">
            <label className="block text-xs font-extrabold uppercase tracking-wide text-slate-500">
              Tiêu đề &amp; thông tin đầu trang
            </label>
            <input
              type="text"
              value={options.customTitle ?? ''}
              onChange={(e) => updateOptions({ customTitle: e.target.value })}
              placeholder="Tên phiếu / đề kiểm tra..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-sky-500"
            />
            <input
              type="text"
              value={options.studentName ?? ''}
              onChange={(e) => updateOptions({ studentName: e.target.value })}
              placeholder="Họ và tên học sinh (để trống nếu tự viết)"
              aria-label="Họ và tên học sinh"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-sky-500"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={options.className ?? ''}
                onChange={(e) => updateOptions({ className: e.target.value })}
                placeholder="Lớp (VD: 4A1)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-sky-500"
              />
              <input
                type="number"
                min={5}
                max={120}
                value={options.durationMinutes ?? ''}
                onChange={(e) =>
                  updateOptions({
                    durationMinutes: e.target.value ? Number(e.target.value) : null,
                  })
                }
                placeholder="Thời gian (phút)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-sky-500"
              />
            </div>
            {options.template === 'exam' && (
              <input
                type="text"
                value={options.schoolName ?? ''}
                onChange={(e) => updateOptions({ schoolName: e.target.value })}
                placeholder="Tên trường Tiểu học..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:border-sky-500"
              />
            )}
          </div>

          {/* English Audio QR Notice */}
          {model.audioQuestionCount > 0 && (
            <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-200 p-3.5 flex items-start gap-2.5">
              <Headphones className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div className="text-xs text-indigo-950 leading-relaxed">
                <p className="font-extrabold">
                  Đã tự động gắn mã QR cho {model.audioQuestionCount} câu nghe Tiếng Anh!
                </p>
                <p className="text-indigo-800 mt-0.5">
                  Quét mã QR trên tờ giấy in bằng camera điện thoại để mở ngay trình phát bài nghe.
                </p>
              </div>
            </div>
          )}

          {/* Save-as-PDF Color Tip */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-start gap-2.5 text-xs text-emerald-950 leading-relaxed">
            <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Tải PDF màu chuẩn A4 1 chạm:</span>
              </p>
              <p className="mt-0.5 text-emerald-900">
                Bấm <strong>Tải file PDF (A4)</strong> để tải ngay bản màu đầy đủ về máy và in trực tiếp, không lo bị lệch trang hay mất màu nền.
              </p>
            </div>
          </div>
        </aside>

        {/* Right Live WYSIWYG A4 Paper Preview */}
        <main className="worksheet-a4-preview-pane flex-1 min-w-0 overflow-y-auto bg-slate-200/90 p-4 sm:p-6 lg:p-8 flex justify-center">
          {hasPrintableQuestions ? (
            <div className="worksheet-a4-paper-frame w-full max-w-[210mm] bg-white shadow-2xl rounded-sm p-[12mm] sm:p-[14mm] h-fit">
              <PrintableWorksheetDocument model={model} />
            </div>
          ) : (
            <div className="w-full max-w-md self-center rounded-2xl bg-white border border-slate-200 shadow-lg p-7 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                <Filter className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                Chưa có câu hỏi ở tình trạng này
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bộ đề hiện tại chưa có câu nào khớp với bộ lọc bạn vừa chọn. Hãy chọn nhóm câu hỏi khác hoặc xem toàn bộ đề.
              </p>
              <button
                type="button"
                onClick={() =>
                  updateOptions({ questionStatusFilter: 'all', questionLimit: null })
                }
                className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-extrabold text-white shadow-xs hover:opacity-95 transition-opacity cursor-pointer"
                style={{ background: model.theme.headerGradient }}
              >
                Xem tất cả ({model.sourceQuestionsCount} câu)
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
