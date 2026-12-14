import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardPaste,
  CloudUpload,
  FileText,
  Image as ImageIcon,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  publishImportedExamAndQuestionsToCloud,
  writeAdminLogDoc,
} from '../../firebase/sharedDbService';
import {
  buildCurriculumCatalog,
  buildExistingQuestionFingerprintSet,
  buildFileProgressKey,
  buildQuestionFingerprint,
  clearExtractedItemIndices,
  clipboardDataHasImage,
  convertExtractedDraftToQuestion,
  ExtractedQuestionDraftClient,
  ExtractedQuestionTypeClient,
  extractImageDataUrlFromClipboardData,
  extractQuestionsViaAiApi,
  extractWordOrTextWithImages,
  isPdfFile,
  isPlainTextFile,
  isSupportedImageFile,
  isSupportedQuestionImportFile,
  isWordFile,
  loadExtractedItemIndices,
  LoadedPdfCrosswordDocument,
  markExtractedItemIndices,
  MAX_LOADED_BATCH_ITEMS,
  MAX_QUESTION_BATCH_ITEMS,
  openPdfForCrosswordBatch,
  prepareImageUrlForCloudSave,
  readAndCompressImageBlob,
  readImageDataUrlFromClipboard,
  renderImageFileForOcr,
  renderImageThumbnail,
  resolveQuestionDraftImages,
  sortFilesNaturally,
} from '../../services/batchQuestionExtractClient';
import {
  ExamMeta,
  isUnassignedLessonId,
  isUnassignedTopicId,
  LessonMeta,
  Question,
  SubjectId,
  SubjectMeta,
  TopicMeta,
  UNASSIGNED_LESSON_ID,
  UNASSIGNED_TOPIC_ID,
} from '../../types/curriculum';

type ModalStage = 'select' | 'extracting' | 'review';
type ImageGroupingMode = 'single' | 'pair_two';
type ExamAttachMode = 'none' | 'existing' | 'new';

interface BatchSourceEntry {
  id: string;
  kind: 'pdf_page' | 'image_file' | 'word_chunk';
  label: string;
  sourceFileName: string;
  fileProgressKey?: string;
  itemIndex?: number;
  selected: boolean;
  extracted: boolean;
  thumbnailUrl?: string;
  pdfDocKey?: string;
  pageNumber?: number;
  imageFile?: File;
  textChunk?: string;
  charCount?: number;
  wordImageMap?: Record<string, string>;
}

interface UnitProgressLog {
  unitKey: string;
  label: string;
  status: 'pending' | 'processing' | 'done' | 'empty' | 'error';
  foundCount: number;
  message?: string;
}

interface ExtractedQuestionItem extends ExtractedQuestionDraftClient {
  localId: string;
  selected: boolean;
  sourceLabel: string;
  savedToCloud: boolean;
  fingerprint: string;
  duplicateReason?: 'bank' | 'batch';
  resolvedSubjectId: SubjectId;
  resolvedTopicId: string;
  resolvedLessonId: string;
}

export interface BatchQuestionImportModalProps {
  open: boolean;
  defaultSubjectId?: SubjectId | 'auto';
  initialFiles?: File[];
  subjects: SubjectMeta[];
  topics: TopicMeta[];
  lessons: LessonMeta[];
  exams: ExamMeta[];
  existingQuestions?: Question[];
  onImportedBatch: (result: {
    importedCount: number;
    subjectId: SubjectId | 'all';
    subjectIds: SubjectId[];
    examTitle?: string;
  }) => void;
  onClose: () => void;
}

const BETWEEN_UNITS_PAUSE_MS = 450;

const QUESTION_TYPE_LABELS: Record<ExtractedQuestionTypeClient, string> = {
  multiple_choice: 'Trắc nghiệm',
  multi_part_choice: 'Đúng / Sai',
  convenient_calc: 'Điền đáp án',
  matching_pairs: 'Nối cặp',
  sentence_order: 'Sắp xếp câu',
  essay: 'Tự luận',
};

const DIFFICULTY_LABELS: Record<'co_ban' | 'van_dung' | 'nang_cao', string> = {
  co_ban: 'Cơ bản',
  van_dung: 'Vận dụng',
  nang_cao: 'Nâng cao',
};

function shortenFileName(name: string, maxLen = 24): string {
  const withoutExt = name.replace(/\.[^.]+$/, '');
  if (withoutExt.length <= maxLen) return withoutExt;
  return `${withoutExt.slice(0, maxLen - 1)}…`;
}

const STRUCTURE_AI_AUTO = '__ai__';
const STRUCTURE_UNASSIGNED = '__none__';

export const BatchQuestionImportModal: React.FC<BatchQuestionImportModalProps> = ({
  open,
  defaultSubjectId = 'auto',
  initialFiles,
  subjects,
  topics,
  lessons,
  exams,
  existingQuestions = [],
  onImportedBatch,
  onClose,
}) => {
  const [stage, setStage] = useState<ModalStage>('select');
  const [subjectMode, setSubjectMode] = useState<SubjectId | 'auto'>(defaultSubjectId);
  const [topicSelection, setTopicSelection] = useState<string>(STRUCTURE_AI_AUTO);
  const [lessonSelection, setLessonSelection] = useState<string>(STRUCTURE_AI_AUTO);
  const [examAttachMode, setExamAttachMode] = useState<ExamAttachMode>('none');
  const [selectedExistingExamId, setSelectedExistingExamId] = useState('');
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamDuration, setNewExamDuration] = useState('40');
  const [publishImmediately, setPublishImmediately] = useState(true);
  const [autoSaveToBank, setAutoSaveToBank] = useState(true);
  const [groupingMode, setGroupingMode] = useState<ImageGroupingMode>('single');
  const [isDragging, setIsDragging] = useState(false);

  const [loadingSources, setLoadingSources] = useState(false);
  const [sourceNotice, setSourceNotice] = useState<string | null>(null);
  const [entries, setEntries] = useState<BatchSourceEntry[]>([]);
  const [activeBatchIndex, setActiveBatchIndex] = useState(0);
  const [rangeStartInput, setRangeStartInput] = useState('1');
  const [rangeEndInput, setRangeEndInput] = useState(String(MAX_QUESTION_BATCH_ITEMS));
  const pdfDocsRef = useRef<Map<string, LoadedPdfCrosswordDocument>>(new Map());
  const thumbRunIdRef = useRef(0);
  const sessionSavedFingerprintsRef = useRef<Set<string>>(new Set());
  const sessionCreatedExamsRef = useRef<Map<SubjectId, { id: string; title: string }>>(new Map());

  const [unitLogs, setUnitLogs] = useState<UnitProgressLog[]>([]);
  const [completedUnits, setCompletedUnits] = useState(0);
  const [totalUnits, setTotalUnits] = useState(0);
  const [autoSavingNow, setAutoSavingNow] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const [items, setItems] = useState<ExtractedQuestionItem[]>([]);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [isSavingBatch, setIsSavingBatch] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [detectedExamTitle, setDetectedExamTitle] = useState('');
  const [extractWarnings, setExtractWarnings] = useState<string[]>([]);
  const [pasteFeedback, setPasteFeedback] = useState<{
    localId: string;
    ok: boolean;
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const existingBankFingerprints = useMemo(
    () => buildExistingQuestionFingerprintSet(existingQuestions),
    [existingQuestions],
  );

  const subjectTopics = useMemo(
    () => (subjectMode === 'auto' ? [] : topics.filter((t) => t.subjectId === subjectMode)),
    [topics, subjectMode],
  );

  const subjectLessons = useMemo(() => {
    if (subjectMode === 'auto') return [];
    const hasSpecificTopic =
      topicSelection !== STRUCTURE_AI_AUTO && topicSelection !== STRUCTURE_UNASSIGNED;
    if (hasSpecificTopic) {
      const byTopic = lessons.filter(
        (l) => l.subjectId === subjectMode && l.topicId === topicSelection,
      );
      if (byTopic.length > 0) return byTopic;
    }
    return lessons.filter((l) => l.subjectId === subjectMode);
  }, [lessons, subjectMode, topicSelection]);

  const subjectExams = useMemo(
    () => (subjectMode === 'auto' ? exams : exams.filter((e) => e.subjectId === subjectMode)),
    [exams, subjectMode],
  );

  const getSubjectName = (sId: SubjectId): string =>
    subjects.find((s) => s.id === sId)?.name ?? String(sId);

  const getTopicTitle = (tId: string): string | null =>
    isUnassignedTopicId(tId) ? null : topics.find((t) => t.id === tId)?.title ?? null;

  const getLessonTitle = (lId: string): string | null =>
    isUnassignedLessonId(lId) ? null : lessons.find((l) => l.id === lId)?.title ?? null;

  const cleanupPdfDocs = () => {
    pdfDocsRef.current.forEach((doc) => {
      void doc.destroy();
    });
    pdfDocsRef.current.clear();
  };

  useEffect(() => {
    if (!open) {
      abortControllerRef.current?.abort();
      thumbRunIdRef.current += 1;
      cleanupPdfDocs();
      sessionSavedFingerprintsRef.current.clear();
      sessionCreatedExamsRef.current.clear();
      setStage('select');
      setEntries([]);
      setActiveBatchIndex(0);
      setRangeStartInput('1');
      setRangeEndInput(String(MAX_QUESTION_BATCH_ITEMS));
      setItems([]);
      setUnitLogs([]);
      setSourceNotice(null);
      setSaveNotice(null);
      setSaveError(null);
      setExtractWarnings([]);
      setDetectedExamTitle('');
      setAutoSavingNow(false);
      setIsExtracting(false);
      return;
    }
    setSubjectMode(defaultSubjectId ?? 'auto');
    setTopicSelection(STRUCTURE_AI_AUTO);
    setLessonSelection(STRUCTURE_AI_AUTO);
    setSelectedExistingExamId('');
  }, [open, defaultSubjectId]);

  useEffect(() => {
    if (open && initialFiles && initialFiles.length > 0 && entries.length === 0) {
      void handleAddFiles(initialFiles);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialFiles]);

  const handleAddFiles = async (rawFiles: File[]) => {
    if (rawFiles.length === 0) return;
    const sorted = sortFilesNaturally(rawFiles);
    const supported = sorted.filter(isSupportedQuestionImportFile);
    const unsupportedCount = sorted.length - supported.length;

    if (supported.length === 0) {
      setSourceNotice(
        'Vui lòng chọn tệp PDF (.pdf), Word (.docx), văn bản (.txt) hoặc ảnh (PNG, JPG, WebP).',
      );
      return;
    }

    setLoadingSources(true);
    setSourceNotice(null);
    setSaveNotice(null);
    setSaveError(null);

    const newlyCreated: BatchSourceEntry[] = [];
    const remainingCapacity = Math.max(0, MAX_LOADED_BATCH_ITEMS - entries.length);
    let currentSelectedCount = entries.filter((e) => e.selected).length;
    let skippedDueToHardLimit = 0;
    let previouslyExtractedCount = 0;

    try {
      for (const file of supported) {
        if (newlyCreated.length >= remainingCapacity) {
          skippedDueToHardLimit += 1;
          continue;
        }

        const fileKey = buildFileProgressKey(file);
        const alreadyExtractedIndices = loadExtractedItemIndices(fileKey);

        if (isPdfFile(file)) {
          const pdfDoc = await openPdfForCrosswordBatch(file);
          const docKey = `pdf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
          pdfDocsRef.current.set(docKey, pdfDoc);

          for (let pageNum = 1; pageNum <= pdfDoc.pageCount; pageNum += 1) {
            if (newlyCreated.length >= remainingCapacity) {
              skippedDueToHardLimit += 1;
              break;
            }
            const wasExtracted = alreadyExtractedIndices.has(pageNum);
            if (wasExtracted) previouslyExtractedCount += 1;
            const shouldSelect =
              !wasExtracted && currentSelectedCount < MAX_QUESTION_BATCH_ITEMS;
            if (shouldSelect) currentSelectedCount += 1;

            newlyCreated.push({
              id: `${docKey}_p_${pageNum}`,
              kind: 'pdf_page',
              label: `${shortenFileName(file.name, 18)} · Trang ${pageNum}`,
              sourceFileName: file.name,
              fileProgressKey: fileKey,
              itemIndex: pageNum,
              selected: shouldSelect,
              extracted: wasExtracted,
              pdfDocKey: docKey,
              pageNumber: pageNum,
            });
          }
        } else if (isSupportedImageFile(file)) {
          const wasExtracted = alreadyExtractedIndices.has(1);
          if (wasExtracted) previouslyExtractedCount += 1;
          const shouldSelect =
            !wasExtracted && currentSelectedCount < MAX_QUESTION_BATCH_ITEMS;
          if (shouldSelect) currentSelectedCount += 1;

          newlyCreated.push({
            id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            kind: 'image_file',
            label: shortenFileName(file.name, 24),
            sourceFileName: file.name,
            fileProgressKey: fileKey,
            itemIndex: 1,
            selected: shouldSelect,
            extracted: wasExtracted,
            imageFile: file,
          });
        } else if (isWordFile(file) || isPlainTextFile(file)) {
          const { chunks, imageMap } = await extractWordOrTextWithImages(file);
          if (chunks.length === 0) {
            setSourceNotice(`Tệp "${file.name}" không chứa nội dung chữ để trích xuất.`);
            continue;
          }
          const hasEmbeddedImages = Object.keys(imageMap).length > 0;
          chunks.forEach((chunkText, idx) => {
            if (newlyCreated.length >= remainingCapacity) {
              skippedDueToHardLimit += 1;
              return;
            }
            const chunkNum = idx + 1;
            const wasExtracted = alreadyExtractedIndices.has(chunkNum);
            if (wasExtracted) previouslyExtractedCount += 1;
            const shouldSelect =
              !wasExtracted && currentSelectedCount < MAX_QUESTION_BATCH_ITEMS;
            if (shouldSelect) currentSelectedCount += 1;

            newlyCreated.push({
              id: `doc_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 7)}`,
              kind: 'word_chunk',
              label:
                chunks.length > 1
                  ? `${shortenFileName(file.name, 18)} · Phần ${chunkNum}/${chunks.length}`
                  : shortenFileName(file.name, 24),
              sourceFileName: file.name,
              fileProgressKey: fileKey,
              itemIndex: chunkNum,
              selected: shouldSelect,
              extracted: wasExtracted,
              textChunk: chunkText,
              charCount: chunkText.length,
              wordImageMap: hasEmbeddedImages ? imageMap : undefined,
            });
          });
        }
      }

      const combinedEntries = [...entries, ...newlyCreated];
      if (newlyCreated.length > 0) {
        setEntries(combinedEntries);
        // Jump the active batch view to the first selected (or first unextracted) entry
        const firstSelectedIdx = combinedEntries.findIndex((e) => e.selected);
        const firstUnextractedIdx = combinedEntries.findIndex((e) => !e.extracted);
        const focusIdx = firstSelectedIdx >= 0 ? firstSelectedIdx : Math.max(0, firstUnextractedIdx);
        const nextBatchIdx = Math.floor(focusIdx / MAX_QUESTION_BATCH_ITEMS);
        setActiveBatchIndex(nextBatchIdx);
        const start1 = focusIdx + 1;
        const end1 = Math.min(combinedEntries.length, start1 + MAX_QUESTION_BATCH_ITEMS - 1);
        setRangeStartInput(String(start1));
        setRangeEndInput(String(end1));
      }

      const notices: string[] = [];
      if (unsupportedCount > 0) {
        notices.push(`Đã bỏ qua ${unsupportedCount} tệp không đúng định dạng PDF/Word/Ảnh.`);
      }
      if (previouslyExtractedCount > 0) {
        const newlySelectedCount = combinedEntries.filter((e) => e.selected).length;
        notices.push(
          newlySelectedCount > 0
            ? `Phát hiện ${previouslyExtractedCount} mục/trang đã được trích xuất trước đó — hệ thống đã tự bỏ chọn phần cũ và chọn sẵn ${newlySelectedCount} mục tiếp theo chưa chạy.`
            : `Tất cả ${previouslyExtractedCount} mục/trang trong tệp này đều đã được trích xuất trước đó. Bạn có thể bấm "Đặt lại lịch sử" nếu muốn quét lại từ đầu.`,
        );
      } else if (combinedEntries.length > MAX_QUESTION_BATCH_ITEMS) {
        notices.push(
          `Đã nạp đầy đủ ${combinedEntries.length} mục/trang và tự chọn sẵn Đợt 1 (${Math.min(MAX_QUESTION_BATCH_ITEMS, combinedEntries.length)} mục đầu tiên). Sau khi xong Đợt 1, chỉ cần bấm "Chạy tiếp đợt kế tiếp" ngay trong cửa sổ này mà không cần tách hay tải lại tệp.`,
        );
      }
      if (skippedDueToHardLimit > 0) {
        notices.push(
          `Hỗ trợ nạp tối đa ${MAX_LOADED_BATCH_ITEMS} trang/mục trong một phiên (đã giữ ${MAX_LOADED_BATCH_ITEMS} mục đầu tiên).`,
        );
      }
      if (notices.length > 0) {
        setSourceNotice(notices.join(' '));
      }
    } catch (err) {
      setSourceNotice(
        err instanceof Error ? err.message : 'Không thể đọc tệp vừa tải lên. Vui lòng thử lại.',
      );
    } finally {
      setLoadingSources(false);
    }
  };

  const totalBatches = Math.max(1, Math.ceil(entries.length / MAX_QUESTION_BATCH_ITEMS));
  const safeBatchIndex = Math.min(activeBatchIndex, totalBatches - 1);
  const visibleBatchStart = safeBatchIndex * MAX_QUESTION_BATCH_ITEMS;
  const visibleBatchEnd = Math.min(entries.length, visibleBatchStart + MAX_QUESTION_BATCH_ITEMS);
  const visibleEntries = useMemo(
    () => entries.slice(visibleBatchStart, visibleBatchEnd),
    [entries, visibleBatchStart, visibleBatchEnd],
  );

  // Lazily render thumbnails only for the currently displayed batch window (fast even for 200-page PDFs)
  const missingVisibleThumbIds = useMemo(
    () =>
      visibleEntries
        .filter((e) => !e.thumbnailUrl && (e.kind === 'pdf_page' || e.kind === 'image_file'))
        .map((e) => e.id)
        .join('|'),
    [visibleEntries],
  );

  useEffect(() => {
    if (!open || stage !== 'select' || !missingVisibleThumbIds) return;
    const runId = ++thumbRunIdRef.current;
    const targets = visibleEntries.filter(
      (e) => !e.thumbnailUrl && (e.kind === 'pdf_page' || e.kind === 'image_file'),
    );
    void (async () => {
      for (const entry of targets) {
        if (thumbRunIdRef.current !== runId) return;
        try {
          let thumbUrl: string | undefined;
          if (entry.kind === 'pdf_page' && entry.pdfDocKey && entry.pageNumber) {
            const doc = pdfDocsRef.current.get(entry.pdfDocKey);
            if (doc) thumbUrl = await doc.renderThumbnail(entry.pageNumber);
          } else if (entry.kind === 'image_file' && entry.imageFile) {
            thumbUrl = await renderImageThumbnail(entry.imageFile);
          }
          if (thumbUrl && thumbRunIdRef.current === runId) {
            setEntries((prev) =>
              prev.map((e) => (e.id === entry.id ? { ...e, thumbnailUrl: thumbUrl } : e)),
            );
          }
        } catch {
          // Skip thumbnail error silently; OCR still runs cleanly
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, stage, missingVisibleThumbIds]);

  const selectedEntries = useMemo(() => entries.filter((e) => e.selected), [entries]);
  const extractedEntriesCount = useMemo(
    () => entries.filter((e) => e.extracted).length,
    [entries],
  );
  const remainingUnextractedEntries = useMemo(
    () => entries.filter((e) => !e.extracted),
    [entries],
  );
  const selectedItems = useMemo(() => items.filter((it) => it.selected), [items]);
  const duplicateItemsCount = useMemo(
    () => items.filter((it) => Boolean(it.duplicateReason)).length,
    [items],
  );
  const unsavedSelectedItems = useMemo(
    () => items.filter((it) => it.selected && !it.savedToCloud),
    [items],
  );

  const selectBatchSlice = (batchIdx: number, preferUnextracted = true) => {
    const start = batchIdx * MAX_QUESTION_BATCH_ITEMS;
    const end = Math.min(entries.length, start + MAX_QUESTION_BATCH_ITEMS);
    setActiveBatchIndex(batchIdx);
    setRangeStartInput(String(start + 1));
    setRangeEndInput(String(end));
    setSourceNotice(null);

    const hasUnextractedInSlice = entries.slice(start, end).some((e) => !e.extracted);
    setEntries((prev) =>
      prev.map((entry, idx) => {
        const inSlice = idx >= start && idx < end;
        if (!inSlice) return { ...entry, selected: false };
        if (preferUnextracted && hasUnextractedInSlice) {
          return { ...entry, selected: !entry.extracted };
        }
        return { ...entry, selected: true };
      }),
    );
  };

  const selectNextUnextractedBatch = () => {
    const nextIds = new Set(
      entries
        .filter((e) => !e.extracted)
        .slice(0, MAX_QUESTION_BATCH_ITEMS)
        .map((e) => e.id),
    );
    if (nextIds.size === 0) {
      setSourceNotice('Tất cả các trang/mục đã nạp đều đã được trích xuất xong.');
      return;
    }
    const firstIdx = entries.findIndex((e) => nextIds.has(e.id));
    const lastIdx = entries.reduce((acc, e, i) => (nextIds.has(e.id) ? i : acc), firstIdx);
    setActiveBatchIndex(Math.floor(Math.max(0, firstIdx) / MAX_QUESTION_BATCH_ITEMS));
    setRangeStartInput(String(firstIdx + 1));
    setRangeEndInput(String(lastIdx + 1));
    setEntries((prev) => prev.map((e) => ({ ...e, selected: nextIds.has(e.id) })));
    setSourceNotice(
      `Đã tự chọn sẵn đợt kế tiếp gồm ${nextIds.size} mục chưa chạy (từ mục ${firstIdx + 1} đến ${lastIdx + 1}).`,
    );
  };

  const handleApplyCustomRange = () => {
    if (entries.length === 0) return;
    const rawFrom = Math.max(1, Math.min(entries.length, Number(rangeStartInput) || 1));
    const rawTo = Math.max(rawFrom, Math.min(entries.length, Number(rangeEndInput) || rawFrom));
    const cappedTo = Math.min(rawTo, rawFrom + MAX_QUESTION_BATCH_ITEMS - 1);

    setRangeStartInput(String(rawFrom));
    setRangeEndInput(String(cappedTo));
    setActiveBatchIndex(Math.floor((rawFrom - 1) / MAX_QUESTION_BATCH_ITEMS));

    setEntries((prev) =>
      prev.map((e, idx) => ({
        ...e,
        selected: idx >= rawFrom - 1 && idx <= cappedTo - 1,
      })),
    );

    if (rawTo > cappedTo) {
      setSourceNotice(
        `Mỗi đợt AI xử lý tối đa ${MAX_QUESTION_BATCH_ITEMS} mục — đã chọn từ mục ${rawFrom} đến ${cappedTo}. Phần từ mục ${cappedTo + 1} trở đi sẽ chạy ở đợt tiếp theo.`,
      );
    } else {
      setSourceNotice(null);
    }
  };

  const handleToggleEntrySelection = (entryId: string) => {
    setEntries((prev) => {
      const target = prev.find((e) => e.id === entryId);
      if (!target) return prev;
      if (!target.selected) {
        const currentCount = prev.filter((e) => e.selected).length;
        if (currentCount >= MAX_QUESTION_BATCH_ITEMS) {
          setSourceNotice(
            `Mỗi đợt chạy AI chọn tối đa ${MAX_QUESTION_BATCH_ITEMS} mục để đảm bảo tốc độ và độ chính xác. Hãy chạy đợt hiện tại trước rồi bấm "Chạy tiếp đợt kế tiếp".`,
          );
          return prev;
        }
      }
      setSourceNotice(null);
      return prev.map((e) => (e.id === entryId ? { ...e, selected: !e.selected } : e));
    });
  };

  const handleResetProgressForLoadedFiles = () => {
    const fileKeys = Array.from(
      new Set(entries.map((e) => e.fileProgressKey).filter((k): k is string => Boolean(k))),
    );
    clearExtractedItemIndices(fileKeys);
    setEntries((prev) =>
      prev.map((e, idx) => ({
        ...e,
        extracted: false,
        selected: idx < MAX_QUESTION_BATCH_ITEMS,
      })),
    );
    setActiveBatchIndex(0);
    setRangeStartInput('1');
    setRangeEndInput(String(Math.min(entries.length, MAX_QUESTION_BATCH_ITEMS)));
    setSourceNotice('Đã đặt lại lịch sử trang đã trích xuất cho các tệp hiện tại.');
  };

  const commitQuestionsToCloud = async (
    targetItems: ExtractedQuestionItem[],
    fallbackExamTitle: string,
    sourceNameSummary: string,
  ): Promise<{ totalSaved: number; subjectIds: SubjectId[] }> => {
    if (targetItems.length === 0) return { totalSaved: 0, subjectIds: [] };

    // Group questions by their resolvedSubjectId so mixed-subject uploads save cleanly per subject
    const groupedBySubject = new Map<SubjectId, ExtractedQuestionItem[]>();
    for (const item of targetItems) {
      const sId = item.resolvedSubjectId || subjects[0]?.id || 'toan';
      const arr = groupedBySubject.get(sId) ?? [];
      arr.push(item);
      groupedBySubject.set(sId, arr);
    }

    const nowStamp = Date.now();
    let totalSaved = 0;
    const savedSubjectIds: SubjectId[] = [];
    let primaryCreatedExamTitle: string | undefined;
    let firstTargetId = '';

    for (const [groupSubjId, groupItems] of groupedBySubject.entries()) {
      const groupSubjName = getSubjectName(groupSubjId);
      const examSetsToCreate: ExamMeta[] = [];
      const examIdsForQuestions: string[] = [];

      if (examAttachMode === 'existing' && selectedExistingExamId) {
        const chosenEx = exams.find((ex) => ex.id === selectedExistingExamId);
        if (!chosenEx || chosenEx.subjectId === groupSubjId) {
          examIdsForQuestions.push(selectedExistingExamId);
        }
      } else if (examAttachMode === 'new') {
        const existingSessionExam = sessionCreatedExamsRef.current.get(groupSubjId);
        if (existingSessionExam) {
          // Reuse the exam created in Batch 1 so Batch 2/3 append cleanly to the exact same Exam Set
          examIdsForQuestions.push(existingSessionExam.id);
          if (!primaryCreatedExamTitle) primaryCreatedExamTitle = existingSessionExam.title;
        } else {
          const baseTitle =
            newExamTitle.trim() ||
            fallbackExamTitle.trim() ||
            `Bộ đề AI — ${groupSubjName} (${new Date().toLocaleDateString('vi-VN')})`;
          const resolvedTitle =
            groupedBySubject.size > 1 &&
            !baseTitle.toLowerCase().includes(groupSubjName.toLowerCase())
              ? `${baseTitle} (${groupSubjName})`
              : baseTitle;
          const examId = `exam_ai_${groupSubjId}_${nowStamp}`;
          examSetsToCreate.push({
            id: examId,
            subjectId: groupSubjId,
            code: `AI-${String(nowStamp).slice(-4)}`,
            title: resolvedTitle,
            durationMinutes: Math.max(5, Math.min(180, Number(newExamDuration) || 40)),
            description: `Tự động nhập từ ${sourceNameSummary}`,
            difficulty: 'co_ban',
          });
          sessionCreatedExamsRef.current.set(groupSubjId, { id: examId, title: resolvedTitle });
          examIdsForQuestions.push(examId);
          if (!primaryCreatedExamTitle) primaryCreatedExamTitle = resolvedTitle;
        }
      }

      const questionsToSave: Question[] = [];
      for (let idx = 0; idx < groupItems.length; idx += 1) {
        const draft = groupItems[idx];
        const qId = `q_ai_${groupSubjId}_${nowStamp}_${idx + 1}`;
        const preparedImageUrl = draft.imageUrl
          ? await prepareImageUrlForCloudSave(draft.imageUrl, `${qId}_main`)
          : undefined;
        let preparedOptions = draft.options;
        if (draft.options && draft.options.some((o) => Boolean(o.imageUrl))) {
          preparedOptions = [];
          for (let oIdx = 0; oIdx < draft.options.length; oIdx += 1) {
            const opt = draft.options[oIdx];
            const optUrl = opt.imageUrl
              ? await prepareImageUrlForCloudSave(opt.imageUrl, `${qId}_opt_${opt.id || oIdx}`)
              : undefined;
            preparedOptions.push(optUrl ? { ...opt, imageUrl: optUrl } : opt);
          }
        }
        questionsToSave.push(
          convertExtractedDraftToQuestion(
            {
              ...draft,
              imageUrl: preparedImageUrl,
              options: preparedOptions,
            },
            {
              id: qId,
              subjectId: groupSubjId,
              topicId: draft.resolvedTopicId || UNASSIGNED_TOPIC_ID,
              lessonId: draft.resolvedLessonId || UNASSIGNED_LESSON_ID,
              examIds: examIdsForQuestions,
            },
          ),
        );
      }

      const res = await publishImportedExamAndQuestionsToCloud({
        subjectId: groupSubjId,
        examSets: examSetsToCreate,
        questions: questionsToSave,
        publishImmediately,
        sourceFileName: sourceNameSummary,
        sourceFile: null,
      });

      totalSaved += res.importedCount;
      savedSubjectIds.push(groupSubjId);
      if (!firstTargetId) firstTargetId = res.examSetId ?? res.importJobId;
    }

    // Remember saved fingerprints in this modal session so subsequent batches never re-import them
    for (const item of targetItems) {
      if (item.fingerprint) sessionSavedFingerprintsRef.current.add(item.fingerprint);
    }

    const subjNamesSummary = savedSubjectIds.map(getSubjectName).join(', ');
    await writeAdminLogDoc({
      section: 'Ngân hàng câu hỏi (Nhập AI)',
      action: publishImmediately
        ? 'Trích xuất AI & xuất bản câu hỏi lên Cloud'
        : 'Trích xuất AI & lưu nháp câu hỏi',
      targetCollection: primaryCreatedExamTitle ? 'examSets' : 'questions',
      targetId: firstTargetId,
      detail: `${subjNamesSummary} · ${totalSaved} câu hỏi từ ${sourceNameSummary}`,
    });

    const savedIdSet = new Set(targetItems.map((t) => t.localId));
    setItems((prev) =>
      prev.map((it) => (savedIdSet.has(it.localId) ? { ...it, savedToCloud: true } : it)),
    );

    onImportedBatch({
      importedCount: totalSaved,
      subjectId: savedSubjectIds.length === 1 ? savedSubjectIds[0] : 'all',
      subjectIds: savedSubjectIds,
      examTitle: primaryCreatedExamTitle,
    });

    return { totalSaved, subjectIds: savedSubjectIds };
  };

  const handleStartExtraction = async () => {
    if (selectedEntries.length === 0) return;

    // Build sequential processing units:
    // - Word chunks run individually
    // - Image/PDF entries run 1 per call OR paired 2 per call if groupingMode === 'pair_two'
    interface ProcessingUnit {
      unitKey: string;
      label: string;
      fileName: string;
      kind: 'images' | 'word_chunk';
      entries: BatchSourceEntry[];
    }

    const units: ProcessingUnit[] = [];
    let pendingVisualPair: BatchSourceEntry[] = [];

    const flushVisualPair = () => {
      if (pendingVisualPair.length === 0) return;
      const group = [...pendingVisualPair];
      pendingVisualPair = [];
      units.push({
        unitKey: group.map((g) => g.id).join('__'),
        label: group.length === 1 ? group[0].label : `${group[0].label} + ${group[1].label}`,
        fileName: group[0].sourceFileName,
        kind: 'images',
        entries: group,
      });
    };

    for (const entry of selectedEntries) {
      if (entry.kind === 'word_chunk') {
        flushVisualPair();
        units.push({
          unitKey: entry.id,
          label: entry.label,
          fileName: entry.sourceFileName,
          kind: 'word_chunk',
          entries: [entry],
        });
      } else {
        pendingVisualPair.push(entry);
        const maxPerUnit = groupingMode === 'pair_two' ? 2 : 1;
        if (pendingVisualPair.length >= maxPerUnit) {
          flushVisualPair();
        }
      }
    }
    flushVisualPair();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStage('extracting');
    setIsExtracting(true);
    setAutoSavingNow(false);
    setItems([]);
    setSaveNotice(null);
    setSaveError(null);
    setExtractWarnings([]);
    setDetectedExamTitle('');
    setCompletedUnits(0);
    setTotalUnits(units.length);
    setUnitLogs(
      units.map((u) => ({
        unitKey: u.unitKey,
        label: u.label,
        status: 'pending',
        foundCount: 0,
      })),
    );

    const collectedItems: ExtractedQuestionItem[] = [];
    let firstDetectedExamTitle = '';
    const collectedWarnings: string[] = [];
    const catalog = buildCurriculumCatalog(subjects, topics, lessons);
    const shouldAutoClassifyStructure =
      topicSelection === STRUCTURE_AI_AUTO || lessonSelection === STRUCTURE_AI_AUTO;
    const fallbackSubjectId: SubjectId =
      subjectMode !== 'auto' ? subjectMode : subjects[0]?.id ?? 'toan';

    const knownBankSet = new Set<string>(existingBankFingerprints);
    sessionSavedFingerprintsRef.current.forEach((fp) => knownBankSet.add(fp));
    const seenInBatchSet = new Set<string>();

    try {
      for (let idx = 0; idx < units.length; idx += 1) {
        if (controller.signal.aborted) break;
        const unit = units[idx];

        if (idx > 0) {
          await new Promise((r) => setTimeout(r, BETWEEN_UNITS_PAUSE_MS));
          if (controller.signal.aborted) break;
        }

        setUnitLogs((prev) =>
          prev.map((log) =>
            log.unitKey === unit.unitKey
              ? { ...log, status: 'processing', message: 'Đang đọc và phân loại câu hỏi bằng AI...' }
              : log,
          ),
        );

        try {
          let result;
          let unitSourceImages: Array<{ fileBase64: string; mimeType: string }> | undefined;
          let unitWordImageMap: Record<string, string> | undefined;

          if (unit.kind === 'word_chunk') {
            const chunk = unit.entries[0]?.textChunk ?? '';
            unitWordImageMap = unit.entries[0]?.wordImageMap;
            result = await extractQuestionsViaAiApi({
              documentText: chunk,
              fileName: unit.fileName,
              subjectId: subjectMode,
              catalog,
              autoClassifyStructure: shouldAutoClassifyStructure,
              sourceLabel: unit.label,
              signal: controller.signal,
              onRetry: (attempt, maxAttempts, reason) => {
                setUnitLogs((prev) =>
                  prev.map((log) =>
                    log.unitKey === unit.unitKey
                      ? { ...log, message: `Thử lại lần ${attempt}/${maxAttempts}: ${reason}` }
                      : log,
                  ),
                );
              },
            });
          } else {
            const renderedImages: Array<{ fileBase64: string; mimeType: string }> = [];
            for (const visualEntry of unit.entries) {
              if (visualEntry.kind === 'pdf_page' && visualEntry.pdfDocKey && visualEntry.pageNumber) {
                const doc = pdfDocsRef.current.get(visualEntry.pdfDocKey);
                if (!doc) throw new Error('Không tìm thấy tệp PDF đã tải.');
                renderedImages.push(await doc.renderPageForOcr(visualEntry.pageNumber));
              } else if (visualEntry.kind === 'image_file' && visualEntry.imageFile) {
                renderedImages.push(await renderImageFileForOcr(visualEntry.imageFile));
              }
            }
            unitSourceImages = renderedImages;
            result = await extractQuestionsViaAiApi({
              images: renderedImages,
              fileName: unit.fileName,
              subjectId: subjectMode,
              catalog,
              autoClassifyStructure: shouldAutoClassifyStructure,
              sourceLabel: unit.label,
              signal: controller.signal,
              onRetry: (attempt, maxAttempts, reason) => {
                setUnitLogs((prev) =>
                  prev.map((log) =>
                    log.unitKey === unit.unitKey
                      ? { ...log, message: `Thử lại lần ${attempt}/${maxAttempts}: ${reason}` }
                      : log,
                  ),
                );
              },
            });
          }

          if (!firstDetectedExamTitle && result.detectedExamTitle) {
            firstDetectedExamTitle = result.detectedExamTitle;
            setDetectedExamTitle(result.detectedExamTitle);
            if (!newExamTitle.trim()) {
              setNewExamTitle(result.detectedExamTitle);
            }
          }

          if (result.warnings.length > 0) {
            for (const w of result.warnings) {
              collectedWarnings.push(`[${unit.label}] ${w}`);
            }
            setExtractWarnings([...collectedWarnings]);
          }

          const resolvedDrafts = await Promise.all(
            result.questions.map((q) =>
              resolveQuestionDraftImages(q, unitSourceImages, unitWordImageMap),
            ),
          );

          const mappedItems: ExtractedQuestionItem[] = resolvedDrafts.map((q, qIdx) => {
            const resolvedSubj: SubjectId =
              subjectMode !== 'auto'
                ? subjectMode
                : q.detectedSubjectId || result.detectedSubjectId || fallbackSubjectId;

            let resolvedTopic = UNASSIGNED_TOPIC_ID;
            if (
              subjectMode !== 'auto' &&
              topicSelection !== STRUCTURE_AI_AUTO &&
              topicSelection !== STRUCTURE_UNASSIGNED
            ) {
              resolvedTopic = topicSelection;
            } else if (topicSelection === STRUCTURE_AI_AUTO && q.detectedTopicId) {
              resolvedTopic = q.detectedTopicId;
            }

            let resolvedLesson = UNASSIGNED_LESSON_ID;
            if (
              subjectMode !== 'auto' &&
              lessonSelection !== STRUCTURE_AI_AUTO &&
              lessonSelection !== STRUCTURE_UNASSIGNED
            ) {
              resolvedLesson = lessonSelection;
            } else if (lessonSelection === STRUCTURE_AI_AUTO && q.detectedLessonId) {
              resolvedLesson = q.detectedLessonId;
            }

            const fingerprint = buildQuestionFingerprint({
              prompt: q.prompt,
              options: q.options,
              displayAnswer: q.displayAnswer,
              correctSentence: q.correctSentence,
              statements: q.statements,
              expression: q.expression,
            });
            let duplicateReason: 'bank' | 'batch' | undefined;
            if (fingerprint) {
              if (knownBankSet.has(fingerprint)) {
                duplicateReason = 'bank';
              } else if (seenInBatchSet.has(fingerprint)) {
                duplicateReason = 'batch';
              } else {
                seenInBatchSet.add(fingerprint);
              }
            }

            return {
              ...q,
              localId: `qdraft_${Date.now()}_${idx}_${qIdx}_${Math.random().toString(36).slice(2, 6)}`,
              selected: !duplicateReason,
              sourceLabel: unit.label,
              savedToCloud: false,
              fingerprint,
              duplicateReason,
              resolvedSubjectId: resolvedSubj,
              resolvedTopicId: resolvedTopic,
              resolvedLessonId: resolvedLesson,
            };
          });

          // Mark these pages/chunks as extracted immediately & persist progress so Admin can resume cleanly
          const doneEntryIds = new Set(unit.entries.map((e) => e.id));
          setEntries((prev) =>
            prev.map((e) => (doneEntryIds.has(e.id) ? { ...e, extracted: true, selected: false } : e)),
          );
          const byFileKey = new Map<string, number[]>();
          for (const doneEntry of unit.entries) {
            if (doneEntry.fileProgressKey && doneEntry.itemIndex) {
              const arr = byFileKey.get(doneEntry.fileProgressKey) ?? [];
              arr.push(doneEntry.itemIndex);
              byFileKey.set(doneEntry.fileProgressKey, arr);
            }
          }
          byFileKey.forEach((indices, fKey) => {
            markExtractedItemIndices(fKey, indices);
          });

          collectedItems.push(...mappedItems);
          setItems([...collectedItems]);

          const unitSubjSummary = Array.from(
            new Set(mappedItems.map((m) => getSubjectName(m.resolvedSubjectId))),
          ).join(', ');
          const unitDupCount = mappedItems.filter((m) => Boolean(m.duplicateReason)).length;
          const unitImageCount = mappedItems.reduce(
            (sum, m) =>
              sum +
              (m.imageUrl ? 1 : 0) +
              (m.options ? m.options.filter((o) => Boolean(o.imageUrl)).length : 0),
            0,
          );

          setUnitLogs((prev) =>
            prev.map((log) =>
              log.unitKey === unit.unitKey
                ? {
                    ...log,
                    status: mappedItems.length > 0 ? 'done' : 'empty',
                    foundCount: mappedItems.length,
                    message:
                      mappedItems.length > 0
                        ? `Tìm thấy ${mappedItems.length} câu (${unitSubjSummary})${unitImageCount > 0 ? ` · kèm ${unitImageCount} hình ảnh` : ''}${unitDupCount > 0 ? ` · bỏ qua ${unitDupCount} câu trùng` : ''}`
                        : 'Không tìm thấy câu hỏi (có thể là trang bìa/trống)',
                  }
                : log,
            ),
          );
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') break;
          const errMsg = err instanceof Error ? err.message : 'Lỗi trích xuất mục này.';
          setUnitLogs((prev) =>
            prev.map((log) =>
              log.unitKey === unit.unitKey
                ? { ...log, status: 'error', message: errMsg }
                : log,
            ),
          );
        } finally {
          setCompletedUnits((c) => c + 1);
        }
      }

      // If autoSaveToBank is enabled, commit ONLY non-duplicate selected questions straight to Cloud!
      const uniqueItemsToCommit = collectedItems.filter((it) => it.selected && !it.duplicateReason);
      const skippedDupCount = collectedItems.length - uniqueItemsToCommit.length;

      if (autoSaveToBank && collectedItems.length > 0 && !controller.signal.aborted) {
        if (uniqueItemsToCommit.length === 0) {
          setSaveNotice(
            `Tất cả ${collectedItems.length} câu hỏi trích xuất ở đợt này đều đã tồn tại trong Ngân hàng câu hỏi — hệ thống đã tự bỏ qua để tránh trùng lặp.`,
          );
        } else {
          setAutoSavingNow(true);
          try {
            const uniqueFiles = Array.from(new Set(selectedEntries.map((e) => e.sourceFileName)));
            const summaryName =
              uniqueFiles.length === 1
                ? uniqueFiles[0]
                : `${uniqueFiles[0]} (+${uniqueFiles.length - 1} tệp)`;
            const { totalSaved, subjectIds } = await commitQuestionsToCloud(
              uniqueItemsToCommit,
              firstDetectedExamTitle,
              summaryName,
            );
            const subjLabel = subjectIds.map(getSubjectName).join(', ');
            const dupSuffix =
              skippedDupCount > 0 ? ` (đã tự bỏ qua ${skippedDupCount} câu trùng lặp)` : '';
            setSaveNotice(
              publishImmediately
                ? `Đã tự động nhận diện môn (${subjLabel}) và cập nhật ${totalSaved} câu hỏi mới vào Ngân hàng câu hỏi Cloud${dupSuffix}!`
                : `Đã tự động nhận diện môn (${subjLabel}) và lưu nháp ${totalSaved} câu hỏi mới vào Ngân hàng câu hỏi Cloud${dupSuffix}.`,
            );
          } catch (err) {
            setSaveError(
              err instanceof Error
                ? err.message
                : 'Đã trích xuất xong nhưng chưa thể tự lưu lên Cloud. Bạn có thể bấm nút Lưu bên dưới để thử lại.',
            );
          } finally {
            setAutoSavingNow(false);
          }
        }
      }
    } finally {
      setIsExtracting(false);
      setStage('review');
    }
  };

  const handleManualSaveSelected = async () => {
    const targets = unsavedSelectedItems.length > 0 ? unsavedSelectedItems : selectedItems;
    if (targets.length === 0) return;
    setIsSavingBatch(true);
    setSaveError(null);
    setSaveNotice(null);
    try {
      const uniqueFiles = Array.from(new Set(selectedEntries.map((e) => e.sourceFileName)));
      const summaryName =
        uniqueFiles.length > 0
          ? uniqueFiles.length === 1
            ? uniqueFiles[0]
            : `${uniqueFiles[0]} (+${uniqueFiles.length - 1} tệp)`
          : `nhap_ai_${subjectMode}`;
      const { totalSaved, subjectIds } = await commitQuestionsToCloud(
        targets,
        detectedExamTitle,
        summaryName,
      );
      const subjLabel = subjectIds.map(getSubjectName).join(', ');
      setSaveNotice(
        publishImmediately
          ? `Đã cập nhật và xuất bản thành công ${totalSaved} câu hỏi (${subjLabel}) vào Ngân hàng câu hỏi Cloud!`
          : `Đã lưu ${totalSaved} câu hỏi (${subjLabel}) dạng bản nháp vào Ngân hàng câu hỏi Cloud.`,
      );
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'Không thể lưu câu hỏi lên Cloud Firestore. Vui lòng kiểm tra kết nối mạng.',
      );
    } finally {
      setIsSavingBatch(false);
    }
  };

  const updateItemField = (
    localId: string,
    updater: (prev: ExtractedQuestionItem) => ExtractedQuestionItem,
  ) => {
    setItems((prev) =>
      prev.map((it) => (it.localId === localId ? updater(it) : it)),
    );
  };

  const applyImageDataUrlToItem = (
    localId: string,
    imageUrl: string,
    optionIndex?: number,
  ) => {
    updateItemField(localId, (prev) => {
      if (typeof optionIndex === 'number' && prev.options) {
        return {
          ...prev,
          options: prev.options.map((o, i) =>
            i === optionIndex ? { ...o, imageUrl } : o,
          ),
          savedToCloud: false,
        };
      }
      return {
        ...prev,
        imageUrl,
        savedToCloud: false,
      };
    });
  };

  const handleUploadReplacementImage = async (
    localId: string,
    file: File | null,
    optionIndex?: number,
  ) => {
    const compressed = await readAndCompressImageBlob(file);
    if (!compressed) return;
    applyImageDataUrlToItem(localId, compressed, optionIndex);
    setPasteFeedback(null);
  };

  const handlePasteFromButton = async (
    localId: string,
    optionIndex?: number,
    optionLabel?: string,
  ) => {
    const res = await readImageDataUrlFromClipboard();
    if (res.dataUrl) {
      applyImageDataUrlToItem(localId, res.dataUrl, optionIndex);
      setPasteFeedback({
        localId,
        ok: true,
        text: optionLabel
          ? `Đã dán ảnh vào đáp án ${optionLabel} từ bộ nhớ tạm!`
          : 'Đã dán ảnh minh họa câu hỏi từ bộ nhớ tạm!',
      });
    } else if (res.error) {
      setPasteFeedback({ localId, ok: false, text: res.error });
    }
  };

  const progressPercent =
    totalUnits > 0 ? Math.min(100, Math.round((completedUnits / totalUnits) * 100)) : 0;

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Nhập hàng loạt câu hỏi bằng AI từ PDF, Word hoặc nhiều ảnh"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-600 shrink-0" />
              <h2 className="font-display text-lg font-extrabold text-slate-950 truncate">
                Nhập câu hỏi tự động bằng AI (PDF / Word / Nhiều ảnh)
              </h2>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              Tải lên 1 hoặc nhiều ảnh bài tập, tệp PDF nhiều trang hoặc Word (.docx) — AI tự nhận diện dạng câu hỏi, cắt và trích xuất cả hình ảnh minh họa đi kèm rồi cập nhật thẳng vào Ngân hàng câu hỏi.
            </p>
          </div>
          <button
            type="button"
            disabled={isExtracting || isSavingBatch}
            onClick={onClose}
            aria-label="Đóng cửa sổ nhập câu hỏi AI"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer disabled:opacity-40 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Scrollable Stage */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* STAGE 1: SELECT FILES & CONFIG */}
          {stage === 'select' && (
            <>
              {/* Configuration Strip */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700">
                      Môn học (tự động hoặc chọn trước)
                    </span>
                    <select
                      value={subjectMode}
                      onChange={(e) => {
                        const nextMode = e.target.value as SubjectId | 'auto';
                        setSubjectMode(nextMode);
                        setTopicSelection(STRUCTURE_AI_AUTO);
                        setLessonSelection(STRUCTURE_AI_AUTO);
                        setSelectedExistingExamId('');
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                    >
                      <option value="auto">✨ Tự động nhận diện bằng AI (Tất cả các môn)</option>
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          Cố định môn: {s.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700">
                      Chuyên đề (không bắt buộc)
                    </span>
                    <select
                      value={topicSelection}
                      onChange={(e) => {
                        setTopicSelection(e.target.value);
                        if (e.target.value === STRUCTURE_UNASSIGNED) {
                          setLessonSelection(STRUCTURE_UNASSIGNED);
                        } else if (e.target.value !== STRUCTURE_AI_AUTO) {
                          setLessonSelection(STRUCTURE_AI_AUTO);
                        }
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800"
                    >
                      <option value={STRUCTURE_AI_AUTO}>✨ AI tự nhận diện (hoặc để trống)</option>
                      <option value={STRUCTURE_UNASSIGNED}>Không gắn (tự cập nhật sau)</option>
                      {subjectTopics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700">
                      Bài học (không bắt buộc)
                    </span>
                    <select
                      value={lessonSelection}
                      onChange={(e) => setLessonSelection(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-800"
                    >
                      <option value={STRUCTURE_AI_AUTO}>✨ AI tự nhận diện (hoặc để trống)</option>
                      <option value={STRUCTURE_UNASSIGNED}>Không gắn (tự cập nhật sau)</option>
                      {subjectLessons.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Không bắt buộc chọn trước môn học, chuyên đề hay bài học. Ở chế độ tự động, AI đọc nội dung để phân loại đúng môn học (kể cả khi tải lẫn nhiều môn) và chỉ gắn chuyên đề/bài học khi khớp rõ ràng; câu chưa gắn có thể cập nhật sau trong Ngân hàng câu hỏi.
                </p>

                {/* Exam Linking + Automation Options */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2 border-t border-slate-200/80">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700 block">
                      Gắn câu hỏi vào Bộ đề (tùy chọn)
                    </span>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
                      {[
                        { id: 'none' as const, label: 'Chỉ thêm vào Ngân hàng' },
                        { id: 'existing' as const, label: 'Gắn bộ đề có sẵn' },
                        { id: 'new' as const, label: 'Tạo bộ đề mới' },
                      ].map((opt) => (
                        <label key={opt.id} className="inline-flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="radio"
                            name="ai_exam_attach_mode"
                            checked={examAttachMode === opt.id}
                            onChange={() => setExamAttachMode(opt.id)}
                            className="accent-sky-600"
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>

                    {examAttachMode === 'existing' && (
                      <select
                        value={selectedExistingExamId}
                        onChange={(e) => setSelectedExistingExamId(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
                      >
                        <option value="">-- Chọn bộ đề --</option>
                        {subjectExams.map((ex) => (
                          <option key={ex.id} value={ex.id}>
                            {ex.title}
                          </option>
                        ))}
                      </select>
                    )}

                    {examAttachMode === 'new' && (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newExamTitle}
                          onChange={(e) => setNewExamTitle(e.target.value)}
                          placeholder="Tên bộ đề mới (để trống AI tự đặt theo tài liệu)..."
                          className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                        />
                        <input
                          type="number"
                          min={5}
                          max={180}
                          value={newExamDuration}
                          onChange={(e) => setNewExamDuration(e.target.value)}
                          className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono"
                          title="Thời gian làm bài (phút)"
                        />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-start gap-2 text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoSaveToBank}
                        onChange={(e) => setAutoSaveToBank(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-emerald-600 shrink-0"
                      />
                      <span>
                        Tự động cập nhật vào Ngân hàng câu hỏi ngay sau khi trích xuất xong
                        <span className="block font-normal text-emerald-800 mt-0.5">
                          (Tắt chọn nếu bạn muốn rà soát/chỉnh sửa từng câu rồi mới bấm Lưu)
                        </span>
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={publishImmediately}
                          onChange={(e) => setPublishImmediately(e.target.checked)}
                          className="w-3.5 h-3.5 accent-sky-600"
                        />
                        <span>Xuất bản ngay cho học sinh</span>
                      </label>

                      <div className="inline-flex items-center gap-1.5 text-slate-700">
                        <Layers className="w-3.5 h-3.5 text-slate-500" />
                        <select
                          value={groupingMode}
                          onChange={(e) => setGroupingMode(e.target.value as ImageGroupingMode)}
                          className="px-2 py-1 rounded-md border border-slate-300 bg-white text-xs font-semibold"
                        >
                          <option value="single">Xử lý từng ảnh / từng trang</option>
                          <option value="pair_two">Gộp 2 ảnh/trang liền nhau (bài đọc dài)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Drop Zone (PDF / Word / Multiple Images) */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const dropped = Array.from(e.dataTransfer.files);
                  if (dropped.length > 0) void handleAddFiles(dropped);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`rounded-2xl border-2 border-dashed p-7 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? 'border-sky-500 bg-sky-50'
                    : 'border-sky-300 bg-sky-50/40 hover:bg-sky-50/80'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.docx,.txt,.md,image/png,image/jpeg,image/webp,image/gif"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []);
                    if (files.length > 0) void handleAddFiles(files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
                <div className="mx-auto w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3">
                  {loadingSources ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <Upload className="w-6 h-6" />
                  )}
                </div>
                <p className="text-sm font-extrabold text-slate-900">
                  Kéo thả hoặc bấm để chọn nhiều Ảnh (PNG/JPG/WebP), PDF hoặc Word (.docx)
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Hỗ trợ PDF dài hàng trăm trang (tự chia thành từng đợt {MAX_QUESTION_BATCH_ITEMS} mục/lượt và ghi nhớ trang đã chạy để không thiếu hay trùng câu hỏi), Word (.docx) hoặc nhiều ảnh cùng lúc.
                </p>
              </div>

              {sourceNotice && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs font-semibold text-amber-900 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>{sourceNotice}</span>
                </div>
              )}

              {/* Loaded Sources Grid + Multi-Batch Controls */}
              {entries.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <p className="font-extrabold text-slate-800">
                        Đã nạp {entries.length} mục (đang chọn {selectedEntries.length}/{MAX_QUESTION_BATCH_ITEMS} cho lượt này)
                      </p>
                      {extractedEntriesCount > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold">
                          Đã trích xuất: {extractedEntriesCount}/{entries.length}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {remainingUnextractedEntries.length > 0 && (
                        <button
                          type="button"
                          onClick={selectNextUnextractedBatch}
                          className="px-2.5 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 font-bold text-sky-900 cursor-pointer"
                        >
                          Chọn {Math.min(MAX_QUESTION_BATCH_ITEMS, remainingUnextractedEntries.length)} mục chưa chạy tiếp theo
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => selectBatchSlice(safeBatchIndex, false)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 cursor-pointer"
                      >
                        Chọn đợt đang xem
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEntries((prev) => prev.map((e) => ({ ...e, selected: false })))
                        }
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 cursor-pointer"
                      >
                        Bỏ chọn
                      </button>
                      {extractedEntriesCount > 0 && (
                        <button
                          type="button"
                          onClick={handleResetProgressForLoadedFiles}
                          className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 font-semibold text-amber-800 cursor-pointer"
                        >
                          Đặt lại lịch sử
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          cleanupPdfDocs();
                          setEntries([]);
                          setActiveBatchIndex(0);
                          setSourceNotice(null);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 font-semibold text-rose-700 cursor-pointer"
                      >
                        Xóa hết danh sách
                      </button>
                    </div>
                  </div>

                  {/* Multi-batch selector & custom page/item range (shown when file > 40 items) */}
                  {totalBatches > 1 && (
                    <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-sky-950">
                          Tài liệu dài {entries.length} mục — chia tự động thành {totalBatches} đợt (tối đa {MAX_QUESTION_BATCH_ITEMS} mục/đợt):
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="text-slate-600 font-semibold">Chọn nhanh từ mục</span>
                          <input
                            type="number"
                            min={1}
                            max={entries.length}
                            value={rangeStartInput}
                            onChange={(e) => setRangeStartInput(e.target.value)}
                            className="w-16 px-2 py-1 rounded-md border border-slate-300 bg-white font-mono text-xs"
                          />
                          <span className="text-slate-600 font-semibold">đến</span>
                          <input
                            type="number"
                            min={1}
                            max={entries.length}
                            value={rangeEndInput}
                            onChange={(e) => setRangeEndInput(e.target.value)}
                            className="w-16 px-2 py-1 rounded-md border border-slate-300 bg-white font-mono text-xs"
                          />
                          <button
                            type="button"
                            onClick={handleApplyCustomRange}
                            className="px-2.5 py-1 rounded-md bg-sky-600 hover:bg-sky-700 text-white font-bold cursor-pointer"
                          >
                            Chọn khoảng
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {Array.from({ length: totalBatches }, (_, bIdx) => {
                          const bStart = bIdx * MAX_QUESTION_BATCH_ITEMS;
                          const bEnd = Math.min(entries.length, bStart + MAX_QUESTION_BATCH_ITEMS);
                          const slice = entries.slice(bStart, bEnd);
                          const doneInSlice = slice.filter((e) => e.extracted).length;
                          const allDone = doneInSlice === slice.length && slice.length > 0;
                          const isCurrent = bIdx === safeBatchIndex;
                          return (
                            <button
                              key={bIdx}
                              type="button"
                              onClick={() => selectBatchSlice(bIdx, true)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-sky-600 text-white border-sky-600'
                                  : allDone
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {allDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                              <span>
                                Đợt {bIdx + 1} ({bStart + 1}–{bEnd})
                              </span>
                              {doneInSlice > 0 && !allDone && (
                                <span className="font-mono text-[10px] opacity-85">
                                  ({doneInSlice}/{slice.length})
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {visibleEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className={`relative rounded-xl border p-2 transition-all ${
                          entry.selected
                            ? 'border-sky-500 bg-sky-50/40 ring-1 ring-sky-200'
                            : entry.extracted
                              ? 'border-emerald-200 bg-emerald-50/35'
                              : 'border-slate-200 bg-slate-50 opacity-70'
                        }`}
                      >
                        {entry.extracted && (
                          <span className="absolute top-1.5 left-1.5 z-10 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold shadow-xs">
                            <Check className="w-2.5 h-2.5" />
                            <span>Đã chạy</span>
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setEntries((prev) => prev.filter((e) => e.id !== entry.id))
                          }
                          title="Xóa mục này"
                          className="absolute top-1.5 right-1.5 z-10 w-6 h-6 rounded-full bg-white/95 border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-slate-500 flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleEntrySelection(entry.id)}
                          className="w-full text-left cursor-pointer space-y-2"
                        >
                          {entry.kind === 'word_chunk' ? (
                            <div className="aspect-[3/4] rounded-lg bg-indigo-50 border border-indigo-200 flex flex-col items-center justify-center p-3 text-center gap-2">
                              <FileText className="w-8 h-8 text-indigo-600" />
                              <span className="text-[11px] font-bold text-indigo-900">
                                Word / Văn bản
                              </span>
                              <span className="text-[10px] font-mono text-indigo-700">
                                {(entry.charCount ?? 0).toLocaleString('vi-VN')} ký tự
                              </span>
                            </div>
                          ) : entry.thumbnailUrl ? (
                            <img
                              src={entry.thumbnailUrl}
                              alt={entry.label}
                              className="w-full aspect-[3/4] object-cover rounded-lg border border-slate-200 bg-white"
                            />
                          ) : (
                            <div className="aspect-[3/4] rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center gap-1.5 text-slate-400">
                              <ImageIcon className="w-6 h-6" />
                              <span className="text-[10px]">Đang tạo ảnh...</span>
                            </div>
                          )}

                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                                entry.selected
                                  ? 'bg-sky-600 text-white'
                                  : 'bg-white border border-slate-300'
                              }`}
                            >
                              {entry.selected && <Check className="w-3 h-3" />}
                            </span>
                            <span className="text-[11px] font-bold text-slate-800 truncate">
                              {entry.label}
                            </span>
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* STAGE 2: EXTRACTING PROGRESS */}
          {stage === 'extracting' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-sky-950">
                    <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
                    <span>
                      {autoSavingNow
                        ? `Đang tự động cập nhật ${items.length} câu hỏi vào Ngân hàng câu hỏi Cloud...`
                        : `Đang trích xuất AI (${completedUnits}/${totalUnits} mục · Đã tìm thấy ${items.length} câu hỏi)`}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-sky-800 tabular-nums">
                    {progressPercent}%
                  </span>
                </div>

                <div className="h-2.5 rounded-full bg-white border border-sky-200 overflow-hidden">
                  <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-full block">
                    <rect
                      x="0"
                      y="0"
                      width={autoSavingNow ? 100 : progressPercent}
                      height="10"
                      rx="5"
                      className={autoSavingNow ? 'fill-emerald-500' : 'fill-sky-600'}
                    />
                  </svg>
                </div>
              </div>

              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                {unitLogs.map((log) => (
                  <div
                    key={log.unitKey}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {log.status === 'processing' && (
                        <Loader2 className="w-4 h-4 animate-spin text-sky-600 shrink-0" />
                      )}
                      {log.status === 'done' && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {log.status === 'empty' && (
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      {log.status === 'error' && (
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      {log.status === 'pending' && (
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0 ml-0.5" />
                      )}
                      <span className="font-bold text-slate-900 truncate">{log.label}</span>
                    </div>
                    <span
                      className={`font-semibold text-right shrink-0 ${
                        log.status === 'done'
                          ? 'text-emerald-700'
                          : log.status === 'error'
                            ? 'text-rose-700'
                            : 'text-slate-500'
                      }`}
                    >
                      {log.message || 'Đang chờ...'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 3: REVIEW / RESULT */}
          {stage === 'review' && (
            <div className="space-y-4">
              {saveNotice && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 text-sm font-bold text-emerald-900 flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{saveNotice}</span>
                </div>
              )}

              {saveError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3.5 text-sm font-semibold text-rose-900 flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <span>{saveError}</span>
                </div>
              )}

              {extractWarnings.length > 0 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 space-y-1">
                  <p className="font-bold">Lưu ý từ AI khi đọc tài liệu ({extractWarnings.length}):</p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {extractWarnings.slice(0, 5).map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {remainingUnextractedEntries.length > 0 && (
                <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs font-semibold text-sky-950 flex flex-wrap items-center justify-between gap-2.5">
                  <span>
                    Còn <strong className="font-extrabold">{remainingUnextractedEntries.length} mục/trang</strong> chưa trích xuất trong tệp đã nạp — không cần tải lại hay tách file PDF!
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      selectNextUnextractedBatch();
                      setStage('select');
                      setSaveNotice(null);
                      setSaveError(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold cursor-pointer shrink-0"
                  >
                    <span>
                      Chuyển sang đợt kế tiếp ({Math.min(MAX_QUESTION_BATCH_ITEMS, remainingUnextractedEntries.length)} mục)
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-800">
                    Chưa trích xuất được câu hỏi nào từ các tệp đã chọn.
                  </p>
                  <p className="text-xs text-slate-500">
                    Hãy kiểm tra lại ảnh chụp có rõ chữ không hoặc thử chọn tệp khác.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-extrabold text-slate-900">
                      Kết quả trích xuất: {items.length} câu hỏi ({selectedItems.length} đang chọn
                      {duplicateItemsCount > 0 ? ` · tự bỏ qua ${duplicateItemsCount} câu trùng lặp` : ''})
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() =>
                          setItems((prev) =>
                            prev.map((it) => ({ ...it, selected: !it.duplicateReason })),
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 cursor-pointer"
                      >
                        Chọn tất cả câu mới
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setItems((prev) => prev.map((it) => ({ ...it, selected: false })))
                        }
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 cursor-pointer"
                      >
                        Bỏ chọn
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {items.map((item, idx) => {
                      const isExpanded = expandedItemId === item.localId;
                      return (
                        <div
                          key={item.localId}
                          className={`rounded-xl border p-4 space-y-2.5 ${
                            item.savedToCloud
                              ? 'border-emerald-200 bg-emerald-50/30'
                              : item.duplicateReason
                                ? 'border-amber-200 bg-amber-50/40 opacity-80'
                                : item.selected
                                  ? 'border-slate-200 bg-white'
                                  : 'border-slate-200 bg-slate-50 opacity-65'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-2.5 min-w-0 flex-1">
                              <input
                                type="checkbox"
                                checked={item.selected}
                                onChange={(e) =>
                                  updateItemField(item.localId, (prev) => ({
                                    ...prev,
                                    selected: e.target.checked,
                                  }))
                                }
                                className="mt-1 w-4 h-4 accent-sky-600 shrink-0"
                              />
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                                  <span className="font-mono font-extrabold text-slate-700">
                                    Câu {idx + 1}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-900 font-bold">
                                    {getSubjectName(item.resolvedSubjectId)}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 font-bold">
                                    {QUESTION_TYPE_LABELS[item.type]}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                                    {DIFFICULTY_LABELS[item.difficulty]} · {item.points} điểm
                                  </span>
                                  <span className="text-slate-500">· {item.sourceLabel}</span>
                                  {(item.imageUrl || item.options?.some((o) => Boolean(o.imageUrl))) && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-100 text-violet-900 font-bold">
                                      <ImageIcon className="w-3 h-3" />
                                      Có hình ảnh
                                    </span>
                                  )}
                                  {item.duplicateReason && (
                                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-bold">
                                      {item.duplicateReason === 'bank'
                                        ? 'Đã có trong Ngân hàng — tự bỏ qua'
                                        : 'Trùng câu trong đợt — tự bỏ qua'}
                                    </span>
                                  )}
                                  {item.savedToCloud && (
                                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold">
                                      Đã lưu Cloud
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500">
                                  {getTopicTitle(item.resolvedTopicId) ? (
                                    <>
                                      <span className="font-semibold text-slate-700">
                                        {getTopicTitle(item.resolvedTopicId)}
                                      </span>
                                      {getLessonTitle(item.resolvedLessonId) && (
                                        <>
                                          <span className="mx-1">→</span>
                                          <span>{getLessonTitle(item.resolvedLessonId)}</span>
                                        </>
                                      )}
                                    </>
                                  ) : (
                                    <span className="text-amber-700 font-medium">
                                      Chưa gắn chuyên đề / bài học (có thể cập nhật sau)
                                    </span>
                                  )}
                                </p>
                                <p className="text-sm font-bold text-slate-900 whitespace-pre-wrap">
                                  {item.prompt}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedItemId(isExpanded ? null : item.localId)
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                              >
                                {isExpanded ? (
                                  <>
                                    <ChevronUp className="w-3.5 h-3.5" />
                                    <span>Thu gọn</span>
                                  </>
                                ) : (
                                  <>
                                    <ChevronDown className="w-3.5 h-3.5" />
                                    <span>Sửa</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setItems((prev) =>
                                    prev.filter((x) => x.localId !== item.localId),
                                  )
                                }
                                title="Xóa câu hỏi này"
                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-slate-500 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Compact answer & image preview when collapsed */}
                          {!isExpanded && (
                            <div className="pl-6.5 text-xs text-slate-600 space-y-2">
                              {item.imageUrl && (
                                <figure className="inline-flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-2 max-w-sm">
                                  <img
                                    src={item.imageUrl}
                                    alt={item.imageCaption || 'Hình ảnh câu hỏi trích xuất'}
                                    className="max-h-40 w-auto object-contain rounded-lg"
                                  />
                                  {item.imageCaption && (
                                    <figcaption className="text-[11px] text-slate-500">
                                      {item.imageCaption}
                                    </figcaption>
                                  )}
                                </figure>
                              )}
                              {item.type === 'multiple_choice' && item.options && (
                                <div className="flex flex-wrap gap-3">
                                  {item.options.map((opt) => (
                                    <div
                                      key={opt.id}
                                      className={`inline-flex items-center gap-2 ${
                                        opt.id === item.correctOptionId
                                          ? 'font-bold text-emerald-700'
                                          : ''
                                      }`}
                                    >
                                      {opt.imageUrl && (
                                        <img
                                          src={opt.imageUrl}
                                          alt={`Đáp án ${opt.id}`}
                                          className="w-12 h-12 object-contain rounded-lg border border-slate-200 bg-white p-0.5 shrink-0"
                                        />
                                      )}
                                      <span>
                                        {opt.id}. {opt.text}
                                        {opt.id === item.correctOptionId ? ' ✓' : ''}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                              {item.type === 'convenient_calc' && (
                                <p className="font-semibold text-emerald-700">
                                  Đáp án: {item.displayAnswer}
                                </p>
                              )}
                              {item.type === 'multi_part_choice' && item.statements && (
                                <p>
                                  {item.statements
                                    .map((s) => `${s.label} ${s.isTrue ? 'Đúng' : 'Sai'}`)
                                    .join(' · ')}
                                </p>
                              )}
                              {item.type === 'matching_pairs' && item.pairs && (
                                <p>{item.pairs.length} cặp ghép đôi</p>
                              )}
                              {item.type === 'sentence_order' && (
                                <p className="font-semibold text-emerald-700">
                                  Câu đúng: {item.correctSentence}
                                </p>
                              )}
                              {item.type === 'essay' && item.modelAnswer && (
                                <p className="line-clamp-2">Gợi ý đáp án: {item.modelAnswer}</p>
                              )}
                            </div>
                          )}

                          {/* Inline Editor when expanded */}
                          {isExpanded && (
                            <div
                              className="pl-6.5 pt-2 border-t border-slate-200/80 space-y-3 text-xs"
                              onPaste={(e) => {
                                if (!clipboardDataHasImage(e.clipboardData)) return;
                                e.preventDefault();
                                void extractImageDataUrlFromClipboardData(e.clipboardData).then(
                                  (img) => {
                                    if (img) {
                                      applyImageDataUrlToItem(item.localId, img);
                                      setPasteFeedback({
                                        localId: item.localId,
                                        ok: true,
                                        text: 'Đã dán ảnh minh họa câu hỏi từ bộ nhớ tạm!',
                                      });
                                    }
                                  },
                                );
                              }}
                            >
                              {/* Inline Subject / Topic / Lesson classification editor (all optional for topic/lesson) */}
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <label className="space-y-1">
                                  <span className="font-bold text-slate-700">Môn học</span>
                                  <select
                                    value={item.resolvedSubjectId}
                                    onChange={(e) => {
                                      const nextSubj = e.target.value as SubjectId;
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        resolvedSubjectId: nextSubj,
                                        resolvedTopicId: UNASSIGNED_TOPIC_ID,
                                        resolvedLessonId: UNASSIGNED_LESSON_ID,
                                        savedToCloud: false,
                                      }));
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                                  >
                                    {subjects.map((s) => (
                                      <option key={s.id} value={s.id}>
                                        {s.name}
                                      </option>
                                    ))}
                                  </select>
                                </label>
                                <label className="space-y-1">
                                  <span className="font-bold text-slate-700">Chuyên đề (tùy chọn)</span>
                                  <select
                                    value={item.resolvedTopicId}
                                    onChange={(e) => {
                                      const nextTopic = e.target.value;
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        resolvedTopicId: nextTopic,
                                        resolvedLessonId: UNASSIGNED_LESSON_ID,
                                        savedToCloud: false,
                                      }));
                                    }}
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                  >
                                    <option value={UNASSIGNED_TOPIC_ID}>Chưa gắn (cập nhật sau)</option>
                                    {topics
                                      .filter((t) => t.subjectId === item.resolvedSubjectId)
                                      .map((t) => (
                                        <option key={t.id} value={t.id}>
                                          {t.title}
                                        </option>
                                      ))}
                                  </select>
                                </label>
                                <label className="space-y-1">
                                  <span className="font-bold text-slate-700">Bài học (tùy chọn)</span>
                                  <select
                                    value={item.resolvedLessonId}
                                    onChange={(e) =>
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        resolvedLessonId: e.target.value,
                                        savedToCloud: false,
                                      }))
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                  >
                                    <option value={UNASSIGNED_LESSON_ID}>Chưa gắn (cập nhật sau)</option>
                                    {lessons
                                      .filter(
                                        (l) =>
                                          l.subjectId === item.resolvedSubjectId &&
                                          (isUnassignedTopicId(item.resolvedTopicId) ||
                                            l.topicId === item.resolvedTopicId),
                                      )
                                      .map((l) => (
                                        <option key={l.id} value={l.id}>
                                          {l.title}
                                        </option>
                                      ))}
                                  </select>
                                </label>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <label className="space-y-1">
                                  <span className="font-bold text-slate-700">Mức độ</span>
                                  <select
                                    value={item.difficulty}
                                    onChange={(e) =>
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        difficulty: e.target.value as
                                          | 'co_ban'
                                          | 'van_dung'
                                          | 'nang_cao',
                                        savedToCloud: false,
                                      }))
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                  >
                                    <option value="co_ban">Cơ bản</option>
                                    <option value="van_dung">Vận dụng</option>
                                    <option value="nang_cao">Nâng cao</option>
                                  </select>
                                </label>
                                <label className="space-y-1">
                                  <span className="font-bold text-slate-700">Điểm số</span>
                                  <input
                                    type="number"
                                    step={0.25}
                                    min={0.25}
                                    max={20}
                                    value={item.points}
                                    onChange={(e) =>
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        points: Number(e.target.value) || 1,
                                        savedToCloud: false,
                                      }))
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono"
                                  />
                                </label>
                              </div>

                              <label className="block space-y-1">
                                <span className="font-bold text-slate-700">Nội dung câu hỏi</span>
                                <textarea
                                  rows={2}
                                  value={item.prompt}
                                  onChange={(e) =>
                                    updateItemField(item.localId, (prev) => ({
                                      ...prev,
                                      prompt: e.target.value,
                                      savedToCloud: false,
                                    }))
                                  }
                                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                                />
                              </label>

                              {/* Extracted Question Illustration Editor + Direct Clipboard Paste */}
                              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-bold text-slate-700 inline-flex items-center gap-1.5">
                                    <ImageIcon className="w-3.5 h-3.5 text-violet-600" />
                                    Hình ảnh minh họa câu hỏi
                                  </span>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => void handlePasteFromButton(item.localId)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 border border-violet-300 hover:bg-violet-100 text-[11px] font-bold text-violet-800 cursor-pointer"
                                    >
                                      <ClipboardPaste className="w-3 h-3" />
                                      <span>Dán ảnh (Ctrl+V)</span>
                                    </button>
                                    <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer">
                                      <Upload className="w-3 h-3" />
                                      <span>{item.imageUrl ? 'Thay ảnh' : 'Thêm ảnh'}</span>
                                      <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        className="hidden"
                                        onChange={(e) => {
                                          const picked = e.target.files?.[0] ?? null;
                                          e.target.value = '';
                                          void handleUploadReplacementImage(item.localId, picked);
                                        }}
                                      />
                                    </label>
                                    {item.imageUrl && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          updateItemField(item.localId, (prev) => ({
                                            ...prev,
                                            imageUrl: undefined,
                                            imageCaption: undefined,
                                            savedToCloud: false,
                                          }));
                                          setPasteFeedback(null);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 hover:bg-rose-100 text-[11px] font-bold text-rose-700 cursor-pointer"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                        <span>Xóa ảnh</span>
                                      </button>
                                    )}
                                  </div>
                                </div>
                                {item.imageUrl ? (
                                  <div className="flex flex-col sm:flex-row items-start gap-3">
                                    <img
                                      src={item.imageUrl}
                                      alt={item.imageCaption || 'Hình ảnh câu hỏi'}
                                      className="max-h-40 max-w-full sm:max-w-[220px] object-contain rounded-lg border border-slate-200 bg-white p-1"
                                    />
                                    <div className="flex-1 w-full space-y-1.5">
                                      <label className="block space-y-1">
                                        <span className="text-[11px] font-semibold text-slate-600">
                                          Chú thích hình ảnh (tùy chọn)
                                        </span>
                                        <input
                                          type="text"
                                          placeholder="Ví dụ: Hình vẽ tam giác ABC, Bản đồ Việt Nam..."
                                          value={item.imageCaption ?? ''}
                                          onChange={(e) =>
                                            updateItemField(item.localId, (prev) => ({
                                              ...prev,
                                              imageCaption: e.target.value,
                                              savedToCloud: false,
                                            }))
                                          }
                                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                        />
                                      </label>
                                      <p className="text-[11px] text-slate-500">
                                        Mẹo: Có thể copy ảnh mới rồi nhấn <strong className="text-slate-700">Ctrl+V</strong> ngay trong khung này để thay ảnh tức thì.
                                      </p>
                                    </div>
                                  </div>
                                ) : (
                                  <div
                                    tabIndex={0}
                                    className="rounded-lg border border-dashed border-violet-300 bg-white/85 px-3 py-2 text-[11px] text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-400 cursor-text"
                                  >
                                    Copy ảnh (hoặc chụp màn hình) rồi bấm vào đây và nhấn{' '}
                                    <strong className="text-violet-700">Ctrl+V</strong> (hoặc bấm nút{' '}
                                    <strong className="text-violet-700">Dán ảnh</strong> ở trên) để dán trực tiếp.
                                  </div>
                                )}
                                {pasteFeedback?.localId === item.localId && (
                                  <p
                                    className={`text-[11px] font-semibold ${
                                      pasteFeedback.ok ? 'text-emerald-700' : 'text-amber-700'
                                    }`}
                                  >
                                    {pasteFeedback.text}
                                  </p>
                                )}
                              </div>

                              {item.type === 'multiple_choice' && item.options && (
                                <div className="space-y-1.5">
                                  <span className="font-bold text-slate-700 block">
                                    Các đáp án (chọn đáp án đúng · có thể tải hoặc Ctrl+V dán ảnh trực tiếp vào từng đáp án)
                                  </span>
                                  {item.options.map((opt, optIdx) => (
                                    <div
                                      key={opt.id}
                                      className="flex items-center gap-1.5"
                                      onPaste={(e) => {
                                        if (!clipboardDataHasImage(e.clipboardData)) return;
                                        e.preventDefault();
                                        e.stopPropagation();
                                        void extractImageDataUrlFromClipboardData(
                                          e.clipboardData,
                                        ).then((img) => {
                                          if (img) {
                                            applyImageDataUrlToItem(item.localId, img, optIdx);
                                            setPasteFeedback({
                                              localId: item.localId,
                                              ok: true,
                                              text: `Đã dán ảnh vào đáp án ${opt.id} từ bộ nhớ tạm!`,
                                            });
                                          }
                                        });
                                      }}
                                    >
                                      <input
                                        type="radio"
                                        name={`correct_${item.localId}`}
                                        checked={item.correctOptionId === opt.id}
                                        onChange={() =>
                                          updateItemField(item.localId, (prev) => ({
                                            ...prev,
                                            correctOptionId: opt.id,
                                            savedToCloud: false,
                                          }))
                                        }
                                        className="accent-emerald-600"
                                      />
                                      <span className="font-mono font-bold w-5">{opt.id}.</span>
                                      {opt.imageUrl && (
                                        <div className="relative shrink-0">
                                          <img
                                            src={opt.imageUrl}
                                            alt={`Hình đáp án ${opt.id}`}
                                            className="w-11 h-11 object-contain rounded-lg border border-slate-200 bg-white p-0.5"
                                          />
                                          <button
                                            type="button"
                                            title="Xóa hình đáp án này"
                                            onClick={() =>
                                              updateItemField(item.localId, (prev) => ({
                                                ...prev,
                                                options: (prev.options ?? []).map((o, i) =>
                                                  i === optIdx ? { ...o, imageUrl: undefined } : o,
                                                ),
                                                savedToCloud: false,
                                              }))
                                            }
                                            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center cursor-pointer"
                                          >
                                            <X className="w-2.5 h-2.5" />
                                          </button>
                                        </div>
                                      )}
                                      <input
                                        type="text"
                                        value={opt.text}
                                        placeholder={`Nội dung hoặc Ctrl+V dán ảnh đáp án ${opt.id}`}
                                        onChange={(e) =>
                                          updateItemField(item.localId, (prev) => ({
                                            ...prev,
                                            options: (prev.options ?? []).map((o, i) =>
                                              i === optIdx ? { ...o, text: e.target.value } : o,
                                            ),
                                            savedToCloud: false,
                                          }))
                                        }
                                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                      />
                                      <button
                                        type="button"
                                        title={`Dán ảnh từ bộ nhớ tạm vào đáp án ${opt.id}`}
                                        onClick={() =>
                                          void handlePasteFromButton(item.localId, optIdx, opt.id)
                                        }
                                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-700 cursor-pointer shrink-0"
                                      >
                                        <ClipboardPaste className="w-3.5 h-3.5" />
                                      </button>
                                      <label
                                        title={opt.imageUrl ? 'Thay ảnh đáp án từ máy' : 'Thêm ảnh đáp án từ máy'}
                                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
                                      >
                                        <ImageIcon className="w-3.5 h-3.5" />
                                        <input
                                          type="file"
                                          accept="image/png,image/jpeg,image/webp"
                                          className="hidden"
                                          onChange={(e) => {
                                            const picked = e.target.files?.[0] ?? null;
                                            e.target.value = '';
                                            void handleUploadReplacementImage(
                                              item.localId,
                                              picked,
                                              optIdx,
                                            );
                                          }}
                                        />
                                      </label>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {item.type === 'convenient_calc' && (
                                <label className="block space-y-1">
                                  <span className="font-bold text-slate-700">Đáp án chuẩn</span>
                                  <input
                                    type="text"
                                    value={item.displayAnswer ?? ''}
                                    onChange={(e) =>
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        displayAnswer: e.target.value,
                                        acceptedAnswers: [e.target.value],
                                        savedToCloud: false,
                                      }))
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                  />
                                </label>
                              )}

                              {item.type === 'essay' && (
                                <label className="block space-y-1">
                                  <span className="font-bold text-slate-700">Đáp án mẫu</span>
                                  <textarea
                                    rows={2}
                                    value={item.modelAnswer ?? ''}
                                    onChange={(e) =>
                                      updateItemField(item.localId, (prev) => ({
                                        ...prev,
                                        modelAnswer: e.target.value,
                                        savedToCloud: false,
                                      }))
                                    }
                                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                                  />
                                </label>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {stage === 'select' && (
            <>
              <span className="text-xs font-semibold text-slate-600">
                {selectedEntries.length > 0
                  ? `Sẵn sàng trích xuất ${selectedEntries.length} mục bằng AI`
                  : 'Hãy tải lên ít nhất 1 tệp PDF, Word (.docx) hoặc Ảnh'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  disabled={selectedEntries.length === 0 || loadingSources}
                  onClick={() => void handleStartExtraction()}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-40"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>
                    {autoSaveToBank
                      ? `Trích xuất AI & Tự cập nhật (${selectedEntries.length} mục)`
                      : `Bắt đầu trích xuất AI (${selectedEntries.length} mục)`}
                  </span>
                </button>
              </div>
            </>
          )}

          {stage === 'extracting' && (
            <>
              <span className="text-xs font-semibold text-slate-600">
                Vui lòng giữ cửa sổ mở trong khi AI đọc từng trang/ảnh...
              </span>
              <button
                type="button"
                disabled={autoSavingNow}
                onClick={() => abortControllerRef.current?.abort()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-40"
              >
                <Square className="w-3.5 h-3.5" />
                <span>Dừng trích xuất</span>
              </button>
            </>
          )}

          {stage === 'review' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setStage('select');
                  setSaveNotice(null);
                  setSaveError(null);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Quay lại chọn trang / tải thêm</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Đóng
                </button>
                {remainingUnextractedEntries.length > 0 && (
                  <button
                    type="button"
                    disabled={isSavingBatch}
                    onClick={() => {
                      selectNextUnextractedBatch();
                      setStage('select');
                      setSaveNotice(null);
                      setSaveError(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-40"
                  >
                    <span>
                      Chọn đợt kế tiếp ({Math.min(MAX_QUESTION_BATCH_ITEMS, remainingUnextractedEntries.length)} mục · Còn {remainingUnextractedEntries.length})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                {unsavedSelectedItems.length > 0 && (
                  <button
                    type="button"
                    disabled={isSavingBatch}
                    onClick={() => void handleManualSaveSelected()}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer disabled:opacity-40"
                  >
                    {isSavingBatch ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CloudUpload className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {isSavingBatch
                        ? 'Đang cập nhật lên Cloud...'
                        : `Lưu ${unsavedSelectedItems.length} câu vào Ngân hàng câu hỏi`}
                    </span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
