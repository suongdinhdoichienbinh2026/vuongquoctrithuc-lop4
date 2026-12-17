import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CloudUpload,
  FileText,
  Grid3X3,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Loader2,
  Play,
  Plus,
  RotateCcw,
  Square,
  Trash2,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import {
  LearningResourceRecord,
  LearningResourceSemester,
  LearningResourceStatus,
  resolveLinkedLessonForResource,
  saveLearningResourceToCloud,
  slugifyLearningResourceId,
} from '../../firebase/learningResourceService';
import {
  extractCrosswordsFromPdfPagesApi,
  isPdfFile,
  isSupportedImageFile,
  LoadedPdfCrosswordDocument,
  MAX_BATCH_ITEMS,
  openPdfForCrosswordBatch,
  renderImageFileForOcr,
  renderImageThumbnail,
  sortFilesNaturally,
} from '../../services/pdfCrosswordBatchClient';
import { LessonMeta } from '../../types/curriculum';
import {
  autoAlignCrosswordRows,
  cleanCrosswordDisplayTitle,
  computeCrosswordGrid,
  CrosswordPayload,
  CrosswordRowItem,
  extractCrosswordLetters,
  stripVietnameseAccents,
  validateCrosswordPayload,
} from '../../utils/crosswordEngine';
import { FreeNumberInput } from './FreeNumberInput';

type CoreLearningSubjectId =
  | 'toan'
  | 'toan_violympic'
  | 'tieng_viet'
  | 'tieng_anh'
  | 'khoa_hoc'
  | 'lich_su_dia_li'
  | 'cong_nghe';

const SUBJECT_OPTIONS: Array<{ id: CoreLearningSubjectId; name: string }> = [
  { id: 'toan', name: 'Toán học' },
  { id: 'toan_violympic', name: 'Toán Violympic' },
  { id: 'tieng_viet', name: 'Tiếng Việt' },
  { id: 'tieng_anh', name: 'Tiếng Anh' },
  { id: 'khoa_hoc', name: 'Khoa học' },
  { id: 'lich_su_dia_li', name: 'Lịch sử & Địa lí' },
  { id: 'cong_nghe', name: 'Công nghệ' },
];

type PageGroupingMode = 'single_page' | 'pair_two_pages';
type ModalStage = 'select' | 'extracting' | 'review';

interface BatchSourceEntry {
  id: string;
  kind: 'pdf_page' | 'image_file';
  label: string;
  sourceFileName: string;
  selected: boolean;
  thumbnailUrl?: string;
  pdfDocKey?: string;
  pageNumber?: number;
  imageFile?: File;
}

interface UnitProgressLog {
  unitKey: string;
  pageLabel: string;
  status: 'pending' | 'processing' | 'done' | 'empty' | 'error';
  foundCount: number;
  message?: string;
}

interface BatchExtractedItemDraft {
  localId: string;
  selected: boolean;
  sourcePageLabel: string;
  title: string;
  subjectId: CoreLearningSubjectId;
  lessonNumber: number;
  topicTitle: string;
  semester: LearningResourceSemester;
  description: string;
  linkedLessonId: string;
  hasVerticalKeyword: boolean;
  verticalKeyword: string;
  keywordHint: string;
  rows: CrosswordRowItem[];
  warnings: string[];
  saveStatus?: 'idle' | 'saving' | 'saved' | 'error';
  saveError?: string;
}

interface BatchPdfCrosswordModalProps {
  open: boolean;
  defaultSubjectId: CoreLearningSubjectId;
  initialFiles?: File[];
  lessons: LessonMeta[];
  startingOrder: number;
  onPreviewCrossword: (record: LearningResourceRecord) => void;
  onSavedBatch: (savedCount: number, subjectId: CoreLearningSubjectId) => void;
  onClose: () => void;
}

// Sequential execution with brief pacing avoids bursting Gemini free-tier rate limits / 503 high-demand spikes
const CONCURRENCY_LIMIT = 1;
const BETWEEN_UNITS_PAUSE_MS = 500;

function shortenFileName(name: string, maxLen = 22): string {
  const withoutExt = name.replace(/\.[^.]+$/, '');
  if (withoutExt.length <= maxLen) return withoutExt;
  return `${withoutExt.slice(0, maxLen - 1)}…`;
}

export const BatchPdfCrosswordModal: React.FC<BatchPdfCrosswordModalProps> = ({
  open,
  defaultSubjectId,
  initialFiles,
  lessons,
  startingOrder,
  onPreviewCrossword,
  onSavedBatch,
  onClose,
}) => {
  const [stage, setStage] = useState<ModalStage>('select');
  const [subjectId, setSubjectId] = useState<CoreLearningSubjectId>(defaultSubjectId);
  const [defaultSemester, setDefaultSemester] = useState<LearningResourceSemester>('hk1');
  const [defaultStatus, setDefaultStatus] = useState<LearningResourceStatus>('published');
  const [groupingMode, setGroupingMode] = useState<PageGroupingMode>('single_page');
  const [isDragging, setIsDragging] = useState(false);

  // Unified loaded sources (PDF pages and/or multiple image files)
  const [loadingSources, setLoadingSources] = useState(false);
  const [sourceNotice, setSourceNotice] = useState<string | null>(null);
  const [entries, setEntries] = useState<BatchSourceEntry[]>([]);
  const pdfDocsRef = useRef<Map<string, LoadedPdfCrosswordDocument>>(new Map());
  const thumbRunIdRef = useRef(0);

  // Extraction queue state
  const [unitLogs, setUnitLogs] = useState<UnitProgressLog[]>([]);
  const [completedUnits, setCompletedUnits] = useState(0);
  const [isStopping, setIsStopping] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const cancelledRef = useRef(false);

  // Review & bulk save state
  const [items, setItems] = useState<BatchExtractedItemDraft[]>([]);
  const resultsByUnitKeyRef = useRef<Map<string, BatchExtractedItemDraft[]>>(new Map());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [savingAll, setSavingAll] = useState(false);
  const [savedProgressCount, setSavedProgressCount] = useState(0);
  const [saveSummaryError, setSaveSummaryError] = useState<string | null>(null);

  const destroyAllPdfDocs = async () => {
    const docs = Array.from(pdfDocsRef.current.values());
    pdfDocsRef.current.clear();
    await Promise.all(
      docs.map(async (doc) => {
        try {
          await doc.destroy();
        } catch {
          // Ignore PDF cleanup errors
        }
      }),
    );
  };

  useEffect(() => {
    if (!open) {
      thumbRunIdRef.current += 1;
      void destroyAllPdfDocs();
      setEntries([]);
      return;
    }

    setSubjectId(defaultSubjectId);
    setStage('select');
    setSourceNotice(null);
    setItems([]);
    setUnitLogs([]);
    setCompletedUnits(0);
    setExpandedId(null);
    setSavingAll(false);
    setSavedProgressCount(0);
    setSaveSummaryError(null);

    if (initialFiles && initialFiles.length > 0) {
      void handleLoadFiles(initialFiles, 'replace');
    }

    return () => {
      cancelledRef.current = true;
      abortControllerRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialFiles]);

  useEffect(() => {
    return () => {
      void destroyAllPdfDocs();
    };
  }, []);

  const subjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === subjectId),
    [lessons, subjectId],
  );

  const handleLoadFiles = async (rawFiles: File[], mode: 'replace' | 'append' = 'replace') => {
    const validFiles = sortFilesNaturally(
      rawFiles.filter((f) => isPdfFile(f) || isSupportedImageFile(f)),
    );
    const skippedCount = rawFiles.length - validFiles.length;

    if (validFiles.length === 0) {
      setSourceNotice(
        'Vui lòng chọn tệp PDF (.pdf) hoặc các tệp ảnh phiếu ô chữ (PNG, JPG, WebP, GIF).',
      );
      return;
    }

    setLoadingSources(true);
    setSourceNotice(null);
    setItems([]);

    const runId = thumbRunIdRef.current + 1;
    thumbRunIdRef.current = runId;

    try {
      let baseEntries: BatchSourceEntry[] = mode === 'append' ? entries : [];
      if (mode === 'replace') {
        await destroyAllPdfDocs();
        baseEntries = [];
      }

      let remainingSlots = Math.max(0, MAX_BATCH_ITEMS - baseEntries.length);
      const addedEntries: BatchSourceEntry[] = [];
      const notices: string[] = [];

      if (skippedCount > 0) {
        notices.push(`Đã bỏ qua ${skippedCount} tệp không phải PDF/ảnh.`);
      }

      for (const file of validFiles) {
        if (remainingSlots <= 0) {
          notices.push(
            `Hệ thống giới hạn tối đa ${MAX_BATCH_ITEMS} trang/ảnh mỗi lượt để đảm bảo xử lý nhanh và ổn định.`,
          );
          break;
        }

        if (isPdfFile(file)) {
          const doc = await openPdfForCrosswordBatch(file);
          if (doc.pageCount === 0) {
            await doc.destroy();
            notices.push(`Tệp "${file.name}" không có trang nào.`);
            continue;
          }

          const pdfDocKey = `pdf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
          pdfDocsRef.current.set(pdfDocKey, doc);

          const takeCount = Math.min(doc.pageCount, remainingSlots);
          if (doc.pageCount > takeCount) {
            notices.push(
              `Tệp "${file.name}" có ${doc.pageCount} trang — đã nạp ${takeCount} trang đầu tiên (tối đa ${MAX_BATCH_ITEMS} trang/lượt).`,
            );
          }

          for (let pageNumber = 1; pageNumber <= takeCount; pageNumber += 1) {
            addedEntries.push({
              id: `${pdfDocKey}_p${pageNumber}`,
              kind: 'pdf_page',
              label: `Trang ${pageNumber}`,
              sourceFileName: file.name,
              selected: true,
              pdfDocKey,
              pageNumber,
            });
          }
          remainingSlots -= takeCount;
        } else if (isSupportedImageFile(file)) {
          const entryId = `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
          addedEntries.push({
            id: entryId,
            kind: 'image_file',
            label: shortenFileName(file.name),
            sourceFileName: file.name,
            selected: true,
            imageFile: file,
          });
          remainingSlots -= 1;
        }
      }

      const mergedEntries = [...baseEntries, ...addedEntries];
      setEntries(mergedEntries);
      if (notices.length > 0) {
        setSourceNotice(notices.join(' '));
      }

      // Progressively generate thumbnails for newly added entries without blocking UI
      void (async () => {
        for (const entry of addedEntries) {
          if (thumbRunIdRef.current !== runId) return;
          try {
            let thumbUrl = '';
            if (entry.kind === 'pdf_page' && entry.pdfDocKey && entry.pageNumber) {
              const doc = pdfDocsRef.current.get(entry.pdfDocKey);
              if (doc) {
                thumbUrl = await doc.renderThumbnail(entry.pageNumber);
              }
            } else if (entry.kind === 'image_file' && entry.imageFile) {
              thumbUrl = await renderImageThumbnail(entry.imageFile);
            }
            if (thumbUrl && thumbRunIdRef.current === runId) {
              setEntries((prev) =>
                prev.map((e) => (e.id === entry.id ? { ...e, thumbnailUrl: thumbUrl } : e)),
              );
            }
          } catch {
            // Keep placeholder if thumbnail fails
          }
        }
      })();
    } catch (err) {
      setSourceNotice(
        err instanceof Error
          ? err.message
          : 'Không thể đọc tệp đã chọn. Hãy kiểm tra định dạng ảnh hoặc PDF.',
      );
    } finally {
      setLoadingSources(false);
    }
  };

  const toggleEntrySelection = (id: string) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, selected: !e.selected } : e)));
  };

  const removeSourceEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const selectedEntries = useMemo(() => entries.filter((e) => e.selected), [entries]);

  const sourceSummaryLabel = useMemo(() => {
    if (entries.length === 0) return '';
    const pdfCount = entries.filter((e) => e.kind === 'pdf_page').length;
    const imgCount = entries.filter((e) => e.kind === 'image_file').length;
    if (pdfCount > 0 && imgCount > 0) {
      return `${pdfCount} trang PDF và ${imgCount} tệp ảnh`;
    }
    if (pdfCount > 0) {
      const uniquePdfs = Array.from(
        new Set(entries.filter((e) => e.kind === 'pdf_page').map((e) => e.sourceFileName)),
      );
      return uniquePdfs.length === 1
        ? `${uniquePdfs[0]} (${pdfCount} trang)`
        : `${uniquePdfs.length} tệp PDF (${pdfCount} trang)`;
    }
    return `${imgCount} tệp ảnh phiếu ô chữ`;
  }, [entries]);

  const plannedUnits = useMemo(() => {
    if (groupingMode === 'single_page') {
      return selectedEntries.map((entry, idx) => ({
        unitKey: entry.id,
        entries: [entry],
        pageLabel:
          entry.kind === 'pdf_page' ? entry.label : `Ảnh ${idx + 1} (${entry.sourceFileName})`,
      }));
    }

    const pairs: Array<{ unitKey: string; entries: BatchSourceEntry[]; pageLabel: string }> = [];
    for (let i = 0; i < selectedEntries.length; i += 2) {
      const first = selectedEntries[i];
      const second = selectedEntries[i + 1];
      if (second) {
        pairs.push({
          unitKey: `${first.id}__${second.id}`,
          entries: [first, second],
          pageLabel:
            first.kind === 'pdf_page' && second.kind === 'pdf_page'
              ? `${first.label} + ${second.label}`
              : `Cặp ${Math.floor(i / 2) + 1} (${first.label} + ${second.label})`,
        });
      } else {
        pairs.push({
          unitKey: first.id,
          entries: [first],
          pageLabel: first.kind === 'pdf_page' ? first.label : `Ảnh ${i + 1} (${first.label})`,
        });
      }
    }
    return pairs;
  }, [groupingMode, selectedEntries]);

  const renderEntryForOcr = async (
    entry: BatchSourceEntry,
  ): Promise<{ fileBase64: string; mimeType: string }> => {
    if (entry.kind === 'pdf_page' && entry.pdfDocKey && entry.pageNumber) {
      const doc = pdfDocsRef.current.get(entry.pdfDocKey);
      if (!doc) {
        throw new Error(`Không tìm thấy dữ liệu PDF cho ${entry.label}.`);
      }
      return doc.renderPageForOcr(entry.pageNumber);
    }
    if (entry.kind === 'image_file' && entry.imageFile) {
      return renderImageFileForOcr(entry.imageFile);
    }
    throw new Error(`Không thể đọc dữ liệu nguồn của ${entry.label}.`);
  };

  const rebuildSortedItemsFromMap = () => {
    const ordered: BatchExtractedItemDraft[] = [];
    for (const u of plannedUnits) {
      const unitDrafts = resultsByUnitKeyRef.current.get(u.unitKey);
      if (unitDrafts && unitDrafts.length > 0) {
        ordered.push(...unitDrafts);
      }
    }
    setItems(ordered);
  };

  const runExtractionUnits = async (retryOnlyFailed: boolean) => {
    if (plannedUnits.length === 0) return;

    const targetIndices: number[] = retryOnlyFailed
      ? unitLogs
          .map((log, idx) => (log.status === 'error' ? idx : -1))
          .filter((idx) => idx >= 0 && idx < plannedUnits.length)
      : plannedUnits.map((_, idx) => idx);

    if (targetIndices.length === 0) return;

    cancelledRef.current = false;
    setIsStopping(false);
    const controller = new AbortController();
    abortControllerRef.current = controller;

    if (!retryOnlyFailed) {
      resultsByUnitKeyRef.current.clear();
      setItems([]);
      setUnitLogs(
        plannedUnits.map((u) => ({
          unitKey: u.unitKey,
          pageLabel: u.pageLabel,
          status: 'pending',
          foundCount: 0,
        })),
      );
      setCompletedUnits(0);
    } else {
      const retryIndexSet = new Set(targetIndices);
      setUnitLogs((prev) =>
        prev.map((log, i) =>
          retryIndexSet.has(i)
            ? { ...log, status: 'pending', message: 'Đang chờ thử lại...' }
            : log,
        ),
      );
      setCompletedUnits(plannedUnits.length - targetIndices.length);
    }

    setStage('extracting');

    let cursor = 0;

    const processUnit = async (unitIdx: number) => {
      const unit = plannedUnits[unitIdx];
      if (!unit || cancelledRef.current) return;

      setUnitLogs((prev) =>
        prev.map((log, i) =>
          i === unitIdx
            ? { ...log, status: 'processing', message: 'Đang phân tích bằng AI...' }
            : log,
        ),
      );

      try {
        const renderedImages: Array<{ fileBase64: string; mimeType: string }> = [];
        for (const entry of unit.entries) {
          if (cancelledRef.current) return;
          const img = await renderEntryForOcr(entry);
          renderedImages.push(img);
        }

        if (cancelledRef.current) return;

        const primaryFileName = unit.entries[0]?.sourceFileName || 'batch_crossword';
        const extractedList = await extractCrosswordsFromPdfPagesApi({
          images: renderedImages,
          fileName: primaryFileName,
          hintSubjectId: subjectId,
          pageLabel: unit.pageLabel,
          signal: controller.signal,
          onRetry: (attempt, maxAttempts) => {
            setUnitLogs((prev) =>
              prev.map((log, i) =>
                i === unitIdx
                  ? {
                      ...log,
                      status: 'processing',
                      message: `AI đang bận, tự động thử lại lần ${attempt}/${maxAttempts}...`,
                    }
                  : log,
              ),
            );
          },
        });

        const drafts: BatchExtractedItemDraft[] = extractedList.map((res, itemIdx) => {
          const cleanTitle = cleanCrosswordDisplayTitle(res.title);
          const itemSubject = (res.subjectId as CoreLearningSubjectId) || subjectId;
          const matchedLesson = resolveLinkedLessonForResource(
            {
              subjectId: itemSubject,
              lessonNumber: res.lessonNumber,
              title: cleanTitle,
            },
            lessons,
          );

          return {
            localId: `${unit.unitKey}_${itemIdx}_${Date.now()}`,
            selected: true,
            sourcePageLabel: unit.pageLabel,
            title: cleanTitle,
            subjectId: itemSubject,
            lessonNumber: res.lessonNumber,
            topicTitle: res.topicTitle || cleanTitle,
            semester: defaultSemester,
            description: res.description,
            linkedLessonId: matchedLesson?.id ?? '',
            hasVerticalKeyword: res.hasVerticalKeyword,
            verticalKeyword: stripVietnameseAccents(res.verticalKeyword || ''),
            keywordHint: res.keywordHint,
            rows: res.rows.map((r, rIdx) => ({
              id: r.id || `row_${rIdx + 1}`,
              clue: r.clue,
              answer: stripVietnameseAccents(r.answer),
              keywordIndex: r.keywordIndex,
            })),
            warnings: res.warnings ?? [],
            saveStatus: 'idle',
          };
        });

        resultsByUnitKeyRef.current.set(unit.unitKey, drafts);
        rebuildSortedItemsFromMap();

        setUnitLogs((prev) =>
          prev.map((log, i) =>
            i === unitIdx
              ? {
                  ...log,
                  status: drafts.length > 0 ? 'done' : 'empty',
                  foundCount: drafts.length,
                  message:
                    drafts.length > 0
                      ? `Tìm thấy ${drafts.length} Game Ô chữ`
                      : 'Không có bảng ô chữ (bỏ qua)',
                }
              : log,
          ),
        );
      } catch (err) {
        if (cancelledRef.current || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        const message = err instanceof Error ? err.message : 'Lỗi trích xuất mục này.';
        setUnitLogs((prev) =>
          prev.map((log, i) =>
            i === unitIdx ? { ...log, status: 'error', message } : log,
          ),
        );
      } finally {
        if (!cancelledRef.current) {
          setCompletedUnits((c) => Math.min(plannedUnits.length, c + 1));
        }
      }
    };

    const workers = Array.from(
      { length: Math.min(CONCURRENCY_LIMIT, targetIndices.length) },
      async () => {
        while (!cancelledRef.current) {
          const listIdx = cursor;
          cursor += 1;
          if (listIdx >= targetIndices.length) break;
          if (listIdx > 0 && BETWEEN_UNITS_PAUSE_MS > 0) {
            await new Promise((resolve) => setTimeout(resolve, BETWEEN_UNITS_PAUSE_MS));
            if (cancelledRef.current) break;
          }
          await processUnit(targetIndices[listIdx]);
        }
      },
    );

    await Promise.all(workers);
    abortControllerRef.current = null;
    setIsStopping(false);
    setStage('review');
  };

  const handleStartExtraction = () => runExtractionUnits(false);
  const handleRetryFailedUnits = () => runExtractionUnits(true);

  const handleStopExtraction = () => {
    cancelledRef.current = true;
    setIsStopping(true);
    abortControllerRef.current?.abort();
  };

  const updateItem = (
    localId: string,
    updater: (item: BatchExtractedItemDraft) => BatchExtractedItemDraft,
  ) => {
    setItems((prev) => prev.map((it) => (it.localId === localId ? updater(it) : it)));
  };

  const removeItem = (localId: string) => {
    setItems((prev) => prev.filter((it) => it.localId !== localId));
    if (expandedId === localId) setExpandedId(null);
  };

  const buildPreviewRecord = (item: BatchExtractedItemDraft): LearningResourceRecord => {
    const payload: CrosswordPayload = {
      hasVerticalKeyword: item.hasVerticalKeyword,
      verticalKeyword: item.hasVerticalKeyword
        ? stripVietnameseAccents(item.verticalKeyword.trim()) || undefined
        : undefined,
      keywordHint: item.hasVerticalKeyword ? item.keywordHint.trim() || undefined : undefined,
      strictAccents: false,
      rows: item.rows.map((r, i) => ({
        id: r.id || `row_${i + 1}`,
        clue: r.clue.trim(),
        answer: stripVietnameseAccents(r.answer.trim()),
        keywordIndex: item.hasVerticalKeyword ? r.keywordIndex : 0,
      })),
    };
    return {
      id: `preview_${item.localId}`,
      subjectId: item.subjectId,
      category: 'crossword',
      title: cleanCrosswordDisplayTitle(item.title) || 'Xem trước Game Ô chữ',
      lessonNumber: item.lessonNumber,
      topicTitle: item.topicTitle.trim() || item.title.trim() || 'Ôn tập kiến thức',
      semester: item.semester,
      description: item.description.trim() || undefined,
      crosswordData: payload,
      xpReward: 20,
      starReward: 1,
      order: 1,
      status: defaultStatus,
      linkedLessonId: item.linkedLessonId || undefined,
    };
  };

  const selectedItems = useMemo(
    () => items.filter((it) => it.selected && it.saveStatus !== 'saved'),
    [items],
  );

  const handleSaveAllSelected = async () => {
    if (savingAll || selectedItems.length === 0) return;
    setSavingAll(true);
    setSaveSummaryError(null);
    setSavedProgressCount(0);

    let savedNow = 0;
    let failedNow = 0;
    let nextOrder = startingOrder;

    for (const item of selectedItems) {
      const cleanTitle = cleanCrosswordDisplayTitle(item.title).trim();
      const grid = computeCrosswordGrid({
        hasVerticalKeyword: item.hasVerticalKeyword,
        verticalKeyword: item.verticalKeyword,
        strictAccents: false,
        rows: item.rows,
      });

      const payload: CrosswordPayload = {
        hasVerticalKeyword: item.hasVerticalKeyword,
        verticalKeyword: item.hasVerticalKeyword
          ? stripVietnameseAccents(
              item.verticalKeyword.trim() || grid.extractedKeywordDisplay,
            ) || undefined
          : undefined,
        keywordHint: item.hasVerticalKeyword ? item.keywordHint.trim() || undefined : undefined,
        strictAccents: false,
        rows: item.rows.map((r, i) => ({
          id: r.id || `row_${i + 1}`,
          clue: r.clue.trim(),
          answer: stripVietnameseAccents(r.answer.trim()),
          keywordIndex: item.hasVerticalKeyword ? r.keywordIndex : 0,
        })),
      };

      const check = validateCrosswordPayload(payload);
      if (!cleanTitle || !check.ok) {
        failedNow += 1;
        updateItem(item.localId, (cur) => ({
          ...cur,
          saveStatus: 'error',
          saveError: !cleanTitle ? 'Chưa có tên bài.' : check.error || 'Dữ liệu ô chữ chưa hợp lệ.',
        }));
        continue;
      }

      updateItem(item.localId, (cur) => ({ ...cur, saveStatus: 'saving', saveError: undefined }));

      try {
        const resourceId = slugifyLearningResourceId(item.subjectId, 'crossword', cleanTitle);
        await saveLearningResourceToCloud({
          id: resourceId,
          subjectId: item.subjectId,
          category: 'crossword',
          title: cleanTitle,
          lessonNumber: item.lessonNumber,
          topicTitle: item.topicTitle.trim() || cleanTitle,
          semester: item.semester,
          description: item.description.trim() || undefined,
          crosswordData: payload,
          xpReward: 20,
          starReward: 1,
          order: nextOrder,
          status: defaultStatus,
          linkedLessonId: item.linkedLessonId || undefined,
        });
        nextOrder += 1;
        savedNow += 1;
        setSavedProgressCount(savedNow);
        updateItem(item.localId, (cur) => ({ ...cur, saveStatus: 'saved', selected: false }));
      } catch (err) {
        failedNow += 1;
        updateItem(item.localId, (cur) => ({
          ...cur,
          saveStatus: 'error',
          saveError: err instanceof Error ? err.message : 'Lỗi khi lưu lên Cloud.',
        }));
      }
    }

    setSavingAll(false);

    if (savedNow > 0 && failedNow === 0) {
      onSavedBatch(savedNow, subjectId);
      onClose();
    } else if (failedNow > 0) {
      setSaveSummaryError(
        `Đã lưu thành công ${savedNow} bài, còn ${failedNow} bài bị lỗi cần kiểm tra lại bên dưới.`,
      );
      if (savedNow > 0) {
        onSavedBatch(savedNow, subjectId);
      }
    }
  };

  if (!open || typeof document === 'undefined') return null;

  const progressPct =
    plannedUnits.length > 0 ? Math.round((completedUnits / plannedUnits.length) * 100) : 0;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nhập hàng loạt Game Ô chữ từ PDF hoặc nhiều ảnh"
      className="fixed inset-0 z-[55] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={() => {
        if (!savingAll && stage !== 'extracting') onClose();
      }}
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[min(92dvh,calc(100dvh-2.5rem))] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 leading-tight">
                Nhập hàng loạt Game Ô chữ (PDF / Nhiều ảnh)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Tải 1 tệp PDF nhiều trang hoặc chọn nhiều ảnh phiếu ô chữ cùng lúc — AI tự trích xuất tất cả các bài không dấu và lưu lên Cloud
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={savingAll || stage === 'extracting'}
            onClick={onClose}
            aria-label="Đóng cửa sổ nhập hàng loạt"
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#F8FAFC] space-y-5">
          {/* STAGE 1: SELECT PDF / MULTIPLE IMAGES */}
          {stage === 'select' && (
            <>
              {/* Unified Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const droppedFiles = Array.from(e.dataTransfer.files || []);
                  if (droppedFiles.length > 0) {
                    void handleLoadFiles(droppedFiles, entries.length > 0 ? 'append' : 'replace');
                  }
                }}
                className={`rounded-2xl border-2 border-dashed p-5 sm:p-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isDragging
                    ? 'border-amber-500 bg-amber-50'
                    : 'border-sky-300 bg-white hover:border-sky-400'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                    {loadingSources ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : entries.some((e) => e.kind === 'image_file') &&
                      !entries.some((e) => e.kind === 'pdf_page') ? (
                      <ImageIcon className="w-5 h-5" />
                    ) : (
                      <FileText className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-extrabold text-slate-950">
                      {entries.length > 0
                        ? `Đã nạp ${sourceSummaryLabel}`
                        : 'Chọn hoặc kéo thả 1 tệp PDF nhiều trang hoặc nhiều ảnh cùng lúc'}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {entries.length > 0
                        ? 'Bấm vào từng thẻ bên dưới để chọn hoặc bỏ qua trang bìa/mục lục, hoặc kéo thả thêm ảnh vào đây rồi bấm Bắt đầu trích xuất.'
                        : `Hỗ trợ PDF nhiều trang và chọn đồng thời nhiều ảnh PNG, JPG, WebP (tối đa ${MAX_BATCH_ITEMS} trang/ảnh mỗi lượt, tự sắp xếp theo thứ tự số bài).`}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {entries.length > 0 && entries.length < MAX_BATCH_ITEMS && (
                    <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap transition-colors">
                      <Plus className="w-4 h-4 shrink-0" />
                      <span>Thêm ảnh / PDF</span>
                      <input
                        type="file"
                        multiple
                        accept="application/pdf,image/png,image/jpeg,image/webp,image/gif,.pdf,.png,.jpg,.jpeg,.webp"
                        className="hidden"
                        onChange={(e) => {
                          const picked = Array.from(e.target.files || []);
                          e.target.value = '';
                          if (picked.length > 0) void handleLoadFiles(picked, 'append');
                        }}
                      />
                    </label>
                  )}

                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer whitespace-nowrap transition-colors">
                    <Upload className="w-4 h-4 shrink-0" />
                    <span>{entries.length > 0 ? 'Chọn bộ tệp mới' : 'Chọn PDF hoặc nhiều Ảnh'}</span>
                    <input
                      type="file"
                      multiple
                      accept="application/pdf,image/png,image/jpeg,image/webp,image/gif,.pdf,.png,.jpg,.jpeg,.webp"
                      className="hidden"
                      onChange={(e) => {
                        const picked = Array.from(e.target.files || []);
                        e.target.value = '';
                        if (picked.length > 0) void handleLoadFiles(picked, 'replace');
                      }}
                    />
                  </label>
                </div>
              </div>

              {sourceNotice && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs sm:text-sm font-semibold text-amber-950 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{sourceNotice}</span>
                </div>
              )}

              {/* Settings Bar + Visual Thumbnail Grid */}
              {entries.length > 0 && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Môn học mặc định
                      </label>
                      <select
                        value={subjectId}
                        onChange={(e) => setSubjectId(e.target.value as CoreLearningSubjectId)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-900"
                      >
                        {SUBJECT_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Học kì mặc định
                      </label>
                      <select
                        value={defaultSemester}
                        onChange={(e) =>
                          setDefaultSemester(e.target.value as LearningResourceSemester)
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-900"
                      >
                        <option value="hk1">Học kì 1</option>
                        <option value="hk2">Học kì 2</option>
                        <option value="all">Cả năm</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Trạng thái khi lưu
                      </label>
                      <select
                        value={defaultStatus}
                        onChange={(e) => setDefaultStatus(e.target.value as LearningResourceStatus)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-900"
                      >
                        <option value="published">Hiển thị ngay cho học sinh</option>
                        <option value="draft">Lưu nháp (Ẩn tạm)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Cách ghép phiếu
                      </label>
                      <select
                        value={groupingMode}
                        onChange={(e) => setGroupingMode(e.target.value as PageGroupingMode)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-900"
                      >
                        <option value="single_page">Mỗi trang / ảnh = 1 (hoặc nhiều) bài</option>
                        <option value="pair_two_pages">
                          Gộp 2 trang / ảnh liền kề = 1 bài (Đề + Đáp án)
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Thumbnail Grid */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-extrabold text-slate-900 tabular-nums">
                        Danh sách trang / ảnh cần trích xuất ({selectedEntries.length}/
                        {entries.length} mục đã chọn)
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setEntries((prev) => prev.map((e) => ({ ...e, selected: true })))
                          }
                          className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                        >
                          Chọn tất cả
                        </button>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setEntries((prev) => prev.map((e) => ({ ...e, selected: false })))
                          }
                          className="text-xs font-bold text-slate-600 hover:underline cursor-pointer"
                        >
                          Bỏ chọn tất cả
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
                      {entries.map((entry, idx) => (
                        <div
                          key={entry.id}
                          className={`group relative rounded-xl border-2 p-1.5 transition-all ${
                            entry.selected
                              ? 'border-amber-500 bg-amber-50/50'
                              : 'border-slate-200 bg-slate-50 opacity-60 hover:opacity-100'
                          }`}
                        >
                          {entry.kind === 'image_file' && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeSourceEntry(entry.id);
                              }}
                              aria-label={`Bỏ ảnh ${entry.sourceFileName}`}
                              className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleEntrySelection(entry.id)}
                            className="w-full text-left cursor-pointer"
                            title={entry.sourceFileName}
                          >
                            <div className="aspect-[3/4] w-full rounded-lg bg-white border border-slate-200 overflow-hidden flex items-center justify-center">
                              {entry.thumbnailUrl ? (
                                <img
                                  src={entry.thumbnailUrl}
                                  alt={entry.sourceFileName}
                                  className="w-full h-full object-contain"
                                />
                              ) : (
                                <Loader2 className="w-4 h-4 text-slate-400 animate-spin" />
                              )}
                            </div>
                            <div className="mt-1.5 flex items-center justify-between gap-1 px-0.5">
                              <span className="text-[11px] font-extrabold text-slate-800 truncate tabular-nums">
                                {entry.kind === 'pdf_page'
                                  ? entry.label
                                  : `${idx + 1}. ${entry.label}`}
                              </span>
                              <span
                                className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 ${
                                  entry.selected
                                    ? 'bg-amber-500 text-slate-950'
                                    : 'border border-slate-300 bg-white'
                                }`}
                              >
                                {entry.selected && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                            </div>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* STAGE 2: LIVE EXTRACTION QUEUE */}
          {stage === 'extracting' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-6 h-6 text-amber-700 animate-spin shrink-0" />
                    <div>
                      <p className="font-display text-base font-extrabold text-amber-950 tabular-nums">
                        Đang trích xuất tự động ({completedUnits}/{plannedUnits.length} lượt · Đã
                        tìm thấy {items.length} Game Ô chữ)
                      </p>
                      <p className="text-xs text-amber-900/80 mt-0.5">
                        AI đang đọc lưới ô chữ, câu hỏi gợi ý, từ khóa hàng dọc không dấu cho từng trang / ảnh...
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isStopping}
                    onClick={handleStopExtraction}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 text-xs font-extrabold cursor-pointer whitespace-nowrap"
                  >
                    <Square className="w-3.5 h-3.5 fill-rose-600" />
                    <span>{isStopping ? 'Đang dừng...' : 'Dừng & xem kết quả đã đọc'}</span>
                  </button>
                </div>

                <div className="h-2.5 w-full rounded-full bg-amber-200/70 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${Math.max(4, progressPct)}%` }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 max-h-[340px] overflow-y-auto">
                {unitLogs.map((log) => (
                  <div
                    key={log.unitKey}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm"
                  >
                    <span className="font-bold text-slate-900 truncate tabular-nums">
                      {log.pageLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold shrink-0 ${
                        log.status === 'done'
                          ? 'text-emerald-700'
                          : log.status === 'error'
                            ? 'text-rose-700'
                            : log.status === 'processing'
                              ? 'text-sky-700'
                              : 'text-slate-500'
                      }`}
                    >
                      {log.status === 'processing' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      {log.status === 'done' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {log.status === 'error' && <AlertCircle className="w-3.5 h-3.5" />}
                      <span>
                        {log.status === 'pending'
                          ? log.message || 'Đang chờ...'
                          : log.status === 'processing'
                            ? log.message || 'Đang phân tích bằng AI...'
                            : log.message}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 3: REVIEW & BULK SAVE */}
          {stage === 'review' && (
            <div className="space-y-4">
              {/* Summary Bar */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="font-display text-base font-extrabold text-slate-950 tabular-nums">
                    Đã trích xuất được {items.length} Game Ô chữ từ {sourceSummaryLabel}
                  </p>
                  <p className="text-xs text-slate-500">
                    Kiểm tra nhanh tên bài, từ khóa hàng dọc không dấu rồi bấm Lưu hàng loạt lên Cloud.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setItems((prev) =>
                        prev.map((it) =>
                          it.saveStatus === 'saved' ? it : { ...it, selected: true },
                        ),
                      )
                    }
                    className="text-xs font-bold text-sky-700 hover:underline px-2 py-1 cursor-pointer"
                  >
                    Chọn tất cả
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('select')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Chọn lại trang / ảnh khác</span>
                  </button>
                </div>
              </div>

              {saveSummaryError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{saveSummaryError}</span>
                </div>
              )}

              {/* Unit error summary with one-click retry for failed pages/images */}
              {unitLogs.some((l) => l.status === 'error') && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-extrabold">
                      Một số trang / ảnh chưa đọc được ({unitLogs.filter((l) => l.status === 'error').length} mục):
                    </p>
                    <button
                      type="button"
                      disabled={savingAll}
                      onClick={() => void handleRetryFailedUnits()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-45 text-slate-950 text-xs font-extrabold cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>
                        Thử lại {unitLogs.filter((l) => l.status === 'error').length} mục bị lỗi
                      </span>
                    </button>
                  </div>
                  <div className="space-y-1">
                    {unitLogs
                      .filter((l) => l.status === 'error')
                      .map((l) => (
                        <p key={l.unitKey}>
                          · <strong>{l.pageLabel}</strong>: {l.message}
                        </p>
                      ))}
                  </div>
                </div>
              )}

              {items.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2.5">
                  <Grid3X3 className="w-9 h-9 text-slate-400 mx-auto" />
                  <p className="font-display text-base font-extrabold text-slate-900">
                    Chưa trích xuất được Game Ô chữ nào
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Hãy đảm bảo bạn đã chọn đúng các trang/ảnh có bảng ô chữ hoặc thử chế độ “Gộp 2 trang / ảnh liền kề = 1 bài” nếu đề bài và đáp án nằm ở 2 ảnh riêng.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item, idx) => {
                    const isExpanded = expandedId === item.localId;
                    const grid = computeCrosswordGrid({
                      hasVerticalKeyword: item.hasVerticalKeyword,
                      verticalKeyword: item.verticalKeyword,
                      strictAccents: false,
                      rows: item.rows,
                    });
                    const matchedLesson = subjectLessons.find((l) => l.id === item.linkedLessonId);

                    return (
                      <div
                        key={item.localId}
                        className={`rounded-2xl border bg-white transition-colors ${
                          item.saveStatus === 'saved'
                            ? 'border-emerald-300 bg-emerald-50/40'
                            : item.saveStatus === 'error'
                              ? 'border-rose-300 bg-rose-50/20'
                              : item.selected
                                ? 'border-amber-300'
                                : 'border-slate-200 opacity-70'
                        }`}
                      >
                        {/* Top Compact Summary Row */}
                        <div className="p-4 flex flex-wrap items-start gap-3">
                          <input
                            type="checkbox"
                            checked={item.selected}
                            disabled={item.saveStatus === 'saved' || savingAll}
                            onChange={(e) =>
                              updateItem(item.localId, (cur) => ({
                                ...cur,
                                selected: e.target.checked,
                              }))
                            }
                            aria-label={`Chọn lưu ${item.title}`}
                            className="mt-1.5 w-4 h-4 accent-amber-500 cursor-pointer shrink-0"
                          />

                          <div className="min-w-0 flex-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md tabular-nums max-w-[240px] truncate">
                                #{idx + 1} · {item.sourcePageLabel}
                              </span>
                              <input
                                type="text"
                                value={item.title}
                                disabled={item.saveStatus === 'saved' || savingAll}
                                onChange={(e) =>
                                  updateItem(item.localId, (cur) => ({
                                    ...cur,
                                    title: e.target.value,
                                  }))
                                }
                                placeholder="Tên bài học / Game Ô chữ..."
                                className="flex-1 min-w-[220px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-sm font-extrabold text-slate-950 focus:outline-none focus:border-amber-500"
                              />
                              <select
                                value={item.semester}
                                disabled={item.saveStatus === 'saved' || savingAll}
                                onChange={(e) =>
                                  updateItem(item.localId, (cur) => ({
                                    ...cur,
                                    semester: e.target.value as LearningResourceSemester,
                                  }))
                                }
                                className="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-800"
                              >
                                <option value="hk1">HK1</option>
                                <option value="hk2">HK2</option>
                                <option value="all">Cả năm</option>
                              </select>
                            </div>

                            {/* Quiet metadata line */}
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600 tabular-nums">
                              <span>{item.rows.length} hàng ngang</span>
                              {item.hasVerticalKeyword && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 font-extrabold text-amber-900">
                                    <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                                    Từ khóa: {grid.extractedKeywordDisplay || item.verticalKeyword}
                                  </span>
                                </>
                              )}
                              {item.lessonNumber > 0 && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>Bài {item.lessonNumber}</span>
                                </>
                              )}
                              {matchedLesson && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-emerald-700 font-semibold">
                                    Liên kết SGK: {matchedLesson.title}
                                  </span>
                                </>
                              )}
                              {item.saveStatus === 'saved' && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Đã lưu lên Cloud
                                  </span>
                                </>
                              )}
                              {item.saveStatus === 'saving' && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 font-bold text-sky-700">
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    Đang lưu...
                                  </span>
                                </>
                              )}
                            </div>

                            {item.saveError && (
                              <p className="text-xs font-bold text-rose-700">{item.saveError}</p>
                            )}

                            {item.warnings.length > 0 && (
                              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-950 space-y-0.5">
                                {item.warnings.map((w, wIdx) => (
                                  <p key={wIdx}>· {w}</p>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Row Actions */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onPreviewCrossword(buildPreviewRecord(item))}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-extrabold cursor-pointer whitespace-nowrap"
                            >
                              <Play className="w-3.5 h-3.5" />
                              <span>Chơi thử</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setExpandedId(isExpanded ? null : item.localId)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer whitespace-nowrap"
                            >
                              <span>{isExpanded ? 'Thu gọn' : 'Chi tiết'}</span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>

                            {item.saveStatus !== 'saved' && (
                              <button
                                type="button"
                                disabled={savingAll}
                                onClick={() => removeItem(item.localId)}
                                aria-label="Xóa mục này khỏi danh sách"
                                className="w-8 h-8 rounded-lg border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-slate-500 hover:text-rose-700 flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Expanded Inline Row Editor */}
                        {isExpanded && (
                          <div className="px-4 pb-4 pt-3 border-t border-slate-100 bg-slate-50/70 space-y-3 rounded-b-2xl">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                  Từ khóa hàng dọc (không dấu)
                                </label>
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="text"
                                    value={item.verticalKeyword}
                                    onChange={(e) =>
                                      updateItem(item.localId, (cur) => ({
                                        ...cur,
                                        verticalKeyword: stripVietnameseAccents(e.target.value),
                                      }))
                                    }
                                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-extrabold uppercase text-slate-900"
                                  />
                                  <button
                                    type="button"
                                    title="Tự động căn cột theo từ khóa"
                                    onClick={() =>
                                      updateItem(item.localId, (cur) => ({
                                        ...cur,
                                        rows: autoAlignCrosswordRows(cur.verticalKeyword, cur.rows)
                                          .rows,
                                      }))
                                    }
                                    className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer shrink-0"
                                  >
                                    <Wand2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                  Bài số SGK
                                </label>
                                <FreeNumberInput
                                  min={0}
                                  max={500}
                                  emptyWhenZero
                                  placeholder="VD: 19"
                                  value={item.lessonNumber}
                                  onChangeValue={(num) => {
                                    const matched =
                                      num > 0
                                        ? resolveLinkedLessonForResource(
                                            {
                                              subjectId: item.subjectId,
                                              lessonNumber: num,
                                              title: item.title,
                                            },
                                            lessons,
                                          )
                                        : null;
                                    updateItem(item.localId, (cur) => ({
                                      ...cur,
                                      lessonNumber: num,
                                      linkedLessonId:
                                        matched && matched.subjectId === cur.subjectId
                                          ? matched.id
                                          : cur.linkedLessonId,
                                    }));
                                  }}
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-900 tabular-nums"
                                />
                              </div>

                              <div>
                                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                  Liên kết bài tập SGK
                                </label>
                                <select
                                  value={item.linkedLessonId}
                                  onChange={(e) =>
                                    updateItem(item.localId, (cur) => ({
                                      ...cur,
                                      linkedLessonId: e.target.value,
                                    }))
                                  }
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800"
                                >
                                  <option value="">Không liên kết</option>
                                  {subjectLessons.map((l) => (
                                    <option key={l.id} value={l.id}>
                                      {l.title}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            {/* Editable Rows */}
                            <div className="space-y-2">
                              {item.rows.map((row, rIdx) => {
                                const letters = extractCrosswordLetters(row.answer).map((ch) =>
                                  stripVietnameseAccents(ch),
                                );
                                return (
                                  <div
                                    key={row.id || rIdx}
                                    className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-2"
                                  >
                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                                      <input
                                        type="text"
                                        value={row.clue}
                                        onChange={(e) =>
                                          updateItem(item.localId, (cur) => ({
                                            ...cur,
                                            rows: cur.rows.map((rr, i) =>
                                              i === rIdx ? { ...rr, clue: e.target.value } : rr,
                                            ),
                                          }))
                                        }
                                        className="sm:col-span-8 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-900"
                                      />
                                      <input
                                        type="text"
                                        value={row.answer}
                                        onChange={(e) =>
                                          updateItem(item.localId, (cur) => ({
                                            ...cur,
                                            rows: cur.rows.map((rr, i) => {
                                              if (i !== rIdx) return rr;
                                              const nextAns = stripVietnameseAccents(e.target.value);
                                              const nextLen = extractCrosswordLetters(nextAns).length;
                                              return {
                                                ...rr,
                                                answer: nextAns,
                                                keywordIndex: Math.min(
                                                  rr.keywordIndex,
                                                  Math.max(0, nextLen - 1),
                                                ),
                                              };
                                            }),
                                          }))
                                        }
                                        className="sm:col-span-4 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-extrabold uppercase text-slate-950"
                                      />
                                    </div>

                                    {item.hasVerticalKeyword && letters.length > 0 && (
                                      <div className="flex flex-wrap items-center gap-1">
                                        <span className="text-[11px] font-semibold text-slate-500 mr-1">
                                          Hàng {rIdx + 1} · Ô từ khóa:
                                        </span>
                                        {letters.map((ch, cIdx) => {
                                          const isKw = cIdx === row.keywordIndex;
                                          return (
                                            <button
                                              key={`${rIdx}_${cIdx}`}
                                              type="button"
                                              onClick={() =>
                                                updateItem(item.localId, (cur) => ({
                                                  ...cur,
                                                  rows: cur.rows.map((rr, i) =>
                                                    i === rIdx ? { ...rr, keywordIndex: cIdx } : rr,
                                                  ),
                                                }))
                                              }
                                              className={`w-6 h-6 rounded-md text-[11px] font-extrabold cursor-pointer ${
                                                isKw
                                                  ? 'bg-amber-400 text-slate-950 border border-amber-600'
                                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                              }`}
                                            >
                                              {ch}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs font-semibold text-slate-600 tabular-nums">
            {stage === 'select' && entries.length > 0
              ? `Sẵn sàng trích xuất ${plannedUnits.length} lượt từ ${selectedEntries.length} trang/ảnh đã chọn`
              : stage === 'extracting'
                ? `Đang xử lý ${completedUnits}/${plannedUnits.length} lượt...`
                : stage === 'review'
                  ? `Đang chọn ${selectedItems.length}/${items.length} Game Ô chữ để lưu lên Cloud`
                  : 'Chọn 1 tệp PDF nhiều trang hoặc nhiều tệp ảnh để bắt đầu'}
          </div>

          <div className="flex items-center gap-2">
            {stage !== 'extracting' && (
              <button
                type="button"
                disabled={savingAll}
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer"
              >
                Đóng
              </button>
            )}

            {stage === 'select' && (
              <button
                type="button"
                disabled={selectedEntries.length === 0 || loadingSources}
                onClick={() => void handleStartExtraction()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-45 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
              >
                <Wand2 className="w-4 h-4 shrink-0" />
                <span>Bắt đầu trích xuất ({plannedUnits.length} lượt)</span>
              </button>
            )}

            {stage === 'review' && items.length > 0 && (
              <button
                type="button"
                disabled={savingAll || selectedItems.length === 0}
                onClick={() => void handleSaveAllSelected()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 text-white text-xs sm:text-sm font-extrabold cursor-pointer transition-colors tabular-nums"
              >
                {savingAll ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>
                      Đang lưu {savedProgressCount}/{selectedItems.length}...
                    </span>
                  </>
                ) : (
                  <>
                    <CloudUpload className="w-4 h-4 shrink-0" />
                    <span>Lưu {selectedItems.length} Game Ô chữ lên Cloud</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
