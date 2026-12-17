import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  CloudUpload,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Grid3X3,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Link2,
  Loader2,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
  Wand2,
  X,
} from 'lucide-react';
import { extractCrosswordFromUploadedFile } from '../../services/crosswordExtractClient';
import { getPdfPageCount, isPdfFile } from '../../services/pdfCrosswordBatchClient';
import { BatchPdfCrosswordModal } from './BatchPdfCrosswordModal';
import { FreeNumberInput } from './FreeNumberInput';
import {
  deleteLearningResourceFromCloud,
  LEARNING_RESOURCE_CATEGORY_LABELS,
  LearningResourceCategory,
  LearningResourceRecord,
  LearningResourceSemester,
  LearningResourceStatus,
  resolveLinkedLessonForResource,
  saveLearningResourceToCloud,
  slugifyLearningResourceId,
  subscribeAllLearningResourcesForAdmin,
  updateLearningResourceStatus,
} from '../../firebase/learningResourceService';
import { LessonMeta } from '../../types/curriculum';
import {
  autoAlignCrosswordRows,
  computeCrosswordGrid,
  CrosswordPayload,
  CrosswordRowItem,
  extractCrosswordLetters,
  parseBulkCrosswordLines,
  stripVietnameseAccents,
  validateCrosswordPayload,
} from '../../utils/crosswordEngine';
import { validateHeyzineUrl } from '../../utils/heyzineUrl';
import { validateYouTubeUrl } from '../../utils/youtubeUrl';
import { CrosswordGameViewer } from '../views/CrosswordGameViewer';
import { HeyzineLessonViewer } from '../views/HeyzineLessonViewer';
import { YouTubeVideoLessonViewer } from '../views/YouTubeVideoLessonViewer';

type CoreLearningSubjectId =
  | 'toan'
  | 'toan_violympic'
  | 'tieng_viet'
  | 'tieng_anh'
  | 'khoa_hoc'
  | 'lich_su_dia_li'
  | 'cong_nghe';

const SUBJECT_CONFIG: Record<
  CoreLearningSubjectId,
  {
    id: CoreLearningSubjectId;
    name: string;
    activeClass: string;
    accentText: string;
  }
> = {
  toan: {
    id: 'toan',
    name: 'Toán học',
    activeClass: 'bg-sky-600 text-white shadow-xs',
    accentText: 'text-sky-700',
  },
  toan_violympic: {
    id: 'toan_violympic',
    name: 'Toán Violympic',
    activeClass: 'bg-amber-600 text-white shadow-xs',
    accentText: 'text-amber-700',
  },
  tieng_viet: {
    id: 'tieng_viet',
    name: 'Tiếng Việt',
    activeClass: 'bg-rose-600 text-white shadow-xs',
    accentText: 'text-rose-700',
  },
  tieng_anh: {
    id: 'tieng_anh',
    name: 'Tiếng Anh',
    activeClass: 'bg-indigo-600 text-white shadow-xs',
    accentText: 'text-indigo-700',
  },
  khoa_hoc: {
    id: 'khoa_hoc',
    name: 'Khoa học',
    activeClass: 'bg-emerald-600 text-white shadow-xs',
    accentText: 'text-emerald-700',
  },
  lich_su_dia_li: {
    id: 'lich_su_dia_li',
    name: 'Lịch sử & Địa lí',
    activeClass: 'bg-orange-600 text-white shadow-xs',
    accentText: 'text-orange-700',
  },
  cong_nghe: {
    id: 'cong_nghe',
    name: 'Công nghệ',
    activeClass: 'bg-teal-600 text-white shadow-xs',
    accentText: 'text-teal-700',
  },
};

const CORE_SUBJECT_ORDER: CoreLearningSubjectId[] = [
  'toan',
  'toan_violympic',
  'tieng_viet',
  'tieng_anh',
  'khoa_hoc',
  'lich_su_dia_li',
  'cong_nghe',
];

const SEMESTER_LABELS: Record<LearningResourceSemester, string> = {
  hk1: 'Học kì 1',
  hk2: 'Học kì 2',
  all: 'Cả năm',
};

interface AdminLearningResourcesSectionProps {
  lessons: LessonMeta[];
}

interface HeyzineFormDraft {
  id: string | null;
  subjectId: CoreLearningSubjectId;
  category: 'heyzine_lesson' | 'heyzine_comic';
  title: string;
  topicTitle: string;
  lessonNumber: number;
  semester: LearningResourceSemester;
  heyzineRawInput: string;
  description: string;
  linkedLessonId: string;
  xpReward: number;
  starReward: number;
  order: number;
  status: LearningResourceStatus;
}

interface VideoFormDraft {
  id: string | null;
  subjectId: CoreLearningSubjectId;
  title: string;
  topicTitle: string;
  lessonNumber: number;
  semester: LearningResourceSemester;
  youtubeRawInput: string;
  videoDurationMinutes: number;
  description: string;
  linkedLessonId: string;
  xpReward: number;
  starReward: number;
  order: number;
  status: LearningResourceStatus;
}

interface CrosswordFormDraft {
  id: string | null;
  subjectId: CoreLearningSubjectId;
  title: string;
  topicTitle: string;
  lessonNumber: number;
  semester: LearningResourceSemester;
  description: string;
  linkedLessonId: string;
  xpReward: number;
  starReward: number;
  order: number;
  status: LearningResourceStatus;
  hasVerticalKeyword: boolean;
  verticalKeyword: string;
  keywordHint: string;
  strictAccents: boolean;
  rows: CrosswordRowItem[];
}

function createEmptyCrosswordRows(): CrosswordRowItem[] {
  return [
    { id: 'row_1', clue: '', answer: '', keywordIndex: 0 },
    { id: 'row_2', clue: '', answer: '', keywordIndex: 0 },
    { id: 'row_3', clue: '', answer: '', keywordIndex: 0 },
    { id: 'row_4', clue: '', answer: '', keywordIndex: 0 },
  ];
}

export const AdminLearningResourcesSection: React.FC<AdminLearningResourcesSectionProps> = ({
  lessons,
}) => {
  const [activeSubject, setActiveSubject] = useState<CoreLearningSubjectId>('toan');
  const [cloudResources, setCloudResources] = useState<LearningResourceRecord[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  // Filters
  const [categoryFilter, setCategoryFilter] = useState<'all' | LearningResourceCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | LearningResourceStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Status feedback
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Modals: Heyzine editor, YouTube Video editor, Crossword builder, Live preview
  const [heyzineDraft, setHeyzineDraft] = useState<HeyzineFormDraft | null>(null);
  const [savingHeyzine, setSavingHeyzine] = useState(false);

  const [videoDraft, setVideoDraft] = useState<VideoFormDraft | null>(null);
  const [savingVideo, setSavingVideo] = useState(false);

  const [crosswordDraft, setCrosswordDraft] = useState<CrosswordFormDraft | null>(null);
  const [savingCrossword, setSavingCrossword] = useState(false);
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [bulkImportText, setBulkImportText] = useState('');
  const [alignNotice, setAlignNotice] = useState<string | null>(null);
  const [extractingFile, setExtractingFile] = useState(false);
  const [extractedSourceName, setExtractedSourceName] = useState<string | null>(null);
  const [extractedPreviewUrl, setExtractedPreviewUrl] = useState<string | null>(null);
  const [extractedWarnings, setExtractedWarnings] = useState<string[]>([]);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [batchInitialFiles, setBatchInitialFiles] = useState<File[]>([]);
  const [previewResource, setPreviewResource] = useState<LearningResourceRecord | null>(null);

  useEffect(() => {
    return () => {
      if (extractedPreviewUrl) {
        URL.revokeObjectURL(extractedPreviewUrl);
      }
    };
  }, [extractedPreviewUrl]);

  useEffect(() => {
    setLoadingList(true);
    const unsub = subscribeAllLearningResourcesForAdmin(
      (items) => {
        setCloudResources(items);
        setLoadingList(false);
        setListError(null);
      },
      (err) => {
        setListError(
          err instanceof Error
            ? err.message
            : 'Không thể tải danh sách bài học & ô chữ từ Cloud.',
        );
        setLoadingList(false);
      },
    );
    return () => unsub();
  }, []);

  const subjectMeta = SUBJECT_CONFIG[activeSubject];

  const subjectLessons = useMemo(
    () => lessons.filter((l) => l.subjectId === activeSubject),
    [activeSubject, lessons],
  );

  const countBySubject = useMemo(() => {
    const map: Record<CoreLearningSubjectId, number> = {
      toan: 0,
      toan_violympic: 0,
      tieng_viet: 0,
      tieng_anh: 0,
      khoa_hoc: 0,
      lich_su_dia_li: 0,
      cong_nghe: 0,
    };
    for (const item of cloudResources) {
      if (item.subjectId in map) {
        map[item.subjectId as CoreLearningSubjectId] += 1;
      }
    }
    return map;
  }, [cloudResources]);

  const subjectResources = useMemo(
    () => cloudResources.filter((r) => r.subjectId === activeSubject),
    [activeSubject, cloudResources],
  );

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subjectResources.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.topicTitle.toLowerCase().includes(q) ||
        (item.heyzineUrl?.toLowerCase().includes(q) ?? false) ||
        (item.youtubeUrl?.toLowerCase().includes(q) ?? false) ||
        (item.lessonNumber > 0 && `bài ${item.lessonNumber}`.includes(q))
      );
    });
  }, [categoryFilter, searchQuery, statusFilter, subjectResources]);

  const kpiStats = useMemo(() => {
    const total = subjectResources.length;
    const heyzineCount = subjectResources.filter(
      (r) => r.category === 'heyzine_lesson' || r.category === 'heyzine_comic',
    ).length;
    const videoCount = subjectResources.filter((r) => r.category === 'video_lesson').length;
    const crosswordCount = subjectResources.filter((r) => r.category === 'crossword').length;
    const publishedCount = subjectResources.filter((r) => r.status === 'published').length;
    return { total, heyzineCount, videoCount, crosswordCount, publishedCount };
  }, [subjectResources]);

  const handleSwitchSubject = (subj: CoreLearningSubjectId) => {
    if (subj === activeSubject) return;
    setActiveSubject(subj);
    setCategoryFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
    setConfirmDeleteId(null);
  };

  // --- Heyzine Modal Handlers ---
  const openCreateHeyzine = (defaultCategory: 'heyzine_lesson' | 'heyzine_comic' = 'heyzine_lesson') => {
    setToast(null);
    setHeyzineDraft({
      id: null,
      subjectId: activeSubject,
      category: defaultCategory,
      title: '',
      topicTitle: '',
      lessonNumber: 0,
      semester: 'hk1',
      heyzineRawInput: '',
      description: '',
      linkedLessonId: '',
      xpReward: 15,
      starReward: 1,
      order: subjectResources.length + 1,
      status: 'published',
    });
  };

  const openEditHeyzine = (item: LearningResourceRecord) => {
    setToast(null);
    setHeyzineDraft({
      id: item.id,
      subjectId: (item.subjectId in SUBJECT_CONFIG
        ? item.subjectId
        : activeSubject) as CoreLearningSubjectId,
      category: item.category === 'heyzine_comic' ? 'heyzine_comic' : 'heyzine_lesson',
      title: item.title,
      topicTitle: item.topicTitle,
      lessonNumber: item.lessonNumber,
      semester: item.semester,
      heyzineRawInput: item.heyzineUrl ?? '',
      description: item.description ?? '',
      linkedLessonId: item.linkedLessonId ?? '',
      xpReward: item.xpReward,
      starReward: item.starReward,
      order: item.order,
      status: item.status,
    });
  };

  const heyzineUrlValidation = useMemo(() => {
    if (!heyzineDraft) return null;
    if (!heyzineDraft.heyzineRawInput.trim()) return null;
    return validateHeyzineUrl(heyzineDraft.heyzineRawInput);
  }, [heyzineDraft]);

  const handleSaveHeyzine = async () => {
    if (!heyzineDraft || savingHeyzine) return;
    const title = heyzineDraft.title.trim();
    if (!title) {
      setToast({ type: 'error', text: 'Vui lòng nhập tên bài học hoặc truyện tranh.' });
      return;
    }
    const urlCheck = validateHeyzineUrl(heyzineDraft.heyzineRawInput);
    if (!urlCheck.ok || !urlCheck.url) {
      setToast({ type: 'error', text: urlCheck.error ?? 'Đường dẫn bài học chưa hợp lệ.' });
      return;
    }

    setSavingHeyzine(true);
    try {
      const resourceId =
        heyzineDraft.id ||
        slugifyLearningResourceId(heyzineDraft.subjectId, heyzineDraft.category, title);

      // Auto-resolve linked lesson if teacher left it empty but specified lessonNumber
      let linkedLessonId = heyzineDraft.linkedLessonId || undefined;
      if (!linkedLessonId && heyzineDraft.lessonNumber > 0) {
        const autoMatch = resolveLinkedLessonForResource(
          {
            subjectId: heyzineDraft.subjectId,
            lessonNumber: heyzineDraft.lessonNumber,
            title,
          },
          lessons,
        );
        if (autoMatch) linkedLessonId = autoMatch.id;
      }

      const defaultTopicTitle =
        heyzineDraft.category === 'heyzine_comic'
          ? 'Truyện tranh kiến thức'
          : 'Bài học lý thuyết';

      await saveLearningResourceToCloud({
        id: resourceId,
        subjectId: heyzineDraft.subjectId,
        category: heyzineDraft.category,
        title,
        lessonNumber: heyzineDraft.lessonNumber,
        topicTitle: heyzineDraft.topicTitle.trim() || defaultTopicTitle,
        semester: heyzineDraft.semester,
        description: heyzineDraft.description.trim() || undefined,
        heyzineUrl: urlCheck.url,
        xpReward: heyzineDraft.xpReward,
        starReward: heyzineDraft.starReward,
        order: heyzineDraft.order,
        status: heyzineDraft.status,
        linkedLessonId,
      });

      setHeyzineDraft(null);
      setToast({
        type: 'success',
        text: heyzineDraft.id
          ? `Đã cập nhật "${title}".`
          : `Đã thêm mới "${title}" vào môn ${SUBJECT_CONFIG[heyzineDraft.subjectId].name}.`,
      });
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu học liệu lên Cloud.',
      });
    } finally {
      setSavingHeyzine(false);
    }
  };

  // --- YouTube Video Modal Handlers ---
  const openCreateVideo = () => {
    setToast(null);
    setVideoDraft({
      id: null,
      subjectId: activeSubject,
      title: '',
      topicTitle: '',
      lessonNumber: 0,
      semester: 'hk1',
      youtubeRawInput: '',
      videoDurationMinutes: 0,
      description: '',
      linkedLessonId: '',
      xpReward: 15,
      starReward: 1,
      order: subjectResources.length + 1,
      status: 'published',
    });
  };

  const openEditVideo = (item: LearningResourceRecord) => {
    setToast(null);
    setVideoDraft({
      id: item.id,
      subjectId: (item.subjectId in SUBJECT_CONFIG
        ? item.subjectId
        : activeSubject) as CoreLearningSubjectId,
      title: item.title,
      topicTitle: item.topicTitle,
      lessonNumber: item.lessonNumber,
      semester: item.semester,
      youtubeRawInput: item.youtubeUrl ?? '',
      videoDurationMinutes: item.videoDurationMinutes ?? 0,
      description: item.description ?? '',
      linkedLessonId: item.linkedLessonId ?? '',
      xpReward: item.xpReward,
      starReward: item.starReward,
      order: item.order,
      status: item.status,
    });
  };

  const youtubeUrlValidation = useMemo(() => {
    if (!videoDraft) return null;
    if (!videoDraft.youtubeRawInput.trim()) return null;
    return validateYouTubeUrl(videoDraft.youtubeRawInput);
  }, [videoDraft]);

  const handleSaveVideo = async () => {
    if (!videoDraft || savingVideo) return;
    const title = videoDraft.title.trim();
    if (!title) {
      setToast({ type: 'error', text: 'Vui lòng nhập tên Video bài giảng.' });
      return;
    }
    const urlCheck = validateYouTubeUrl(videoDraft.youtubeRawInput);
    if (!urlCheck.ok || !urlCheck.url) {
      setToast({ type: 'error', text: urlCheck.error ?? 'Đường dẫn YouTube chưa hợp lệ.' });
      return;
    }

    setSavingVideo(true);
    try {
      const resourceId =
        videoDraft.id ||
        slugifyLearningResourceId(videoDraft.subjectId, 'video_lesson', title);

      let linkedLessonId = videoDraft.linkedLessonId || undefined;
      if (!linkedLessonId && videoDraft.lessonNumber > 0) {
        const autoMatch = resolveLinkedLessonForResource(
          {
            subjectId: videoDraft.subjectId,
            lessonNumber: videoDraft.lessonNumber,
            title,
          },
          lessons,
        );
        if (autoMatch) linkedLessonId = autoMatch.id;
      }

      await saveLearningResourceToCloud({
        id: resourceId,
        subjectId: videoDraft.subjectId,
        category: 'video_lesson',
        title,
        lessonNumber: videoDraft.lessonNumber,
        topicTitle: videoDraft.topicTitle.trim() || 'Video bài giảng',
        semester: videoDraft.semester,
        description: videoDraft.description.trim() || undefined,
        youtubeUrl: urlCheck.url,
        videoDurationMinutes:
          videoDraft.videoDurationMinutes > 0 ? videoDraft.videoDurationMinutes : undefined,
        xpReward: videoDraft.xpReward,
        starReward: videoDraft.starReward,
        order: videoDraft.order,
        status: videoDraft.status,
        linkedLessonId,
      });

      setVideoDraft(null);
      setToast({
        type: 'success',
        text: videoDraft.id
          ? `Đã cập nhật video "${title}".`
          : `Đã thêm Video bài giảng "${title}" vào môn ${SUBJECT_CONFIG[videoDraft.subjectId].name}.`,
      });
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu Video bài giảng lên Cloud.',
      });
    } finally {
      setSavingVideo(false);
    }
  };

  const clearExtractedUploadState = () => {
    setExtractedSourceName(null);
    setExtractedWarnings([]);
    setIsDraggingFile(false);
    setExtractedPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  // --- Crossword Builder Handlers ---
  const openCreateCrossword = () => {
    setToast(null);
    setAlignNotice(null);
    setShowBulkImport(false);
    setBulkImportText('');
    clearExtractedUploadState();
    setCrosswordDraft({
      id: null,
      subjectId: activeSubject,
      title: '',
      topicTitle: 'Ôn tập kiến thức',
      lessonNumber: 0,
      semester: 'hk1',
      description: '',
      linkedLessonId: '',
      xpReward: 20,
      starReward: 1,
      order: subjectResources.length + 1,
      status: 'published',
      hasVerticalKeyword: true,
      verticalKeyword: '',
      keywordHint: '',
      strictAccents: false,
      rows: createEmptyCrosswordRows(),
    });
  };

  const openEditCrossword = (item: LearningResourceRecord) => {
    setToast(null);
    setAlignNotice(null);
    setShowBulkImport(false);
    setBulkImportText('');
    clearExtractedUploadState();
    const cw = item.crosswordData;
    setCrosswordDraft({
      id: item.id,
      subjectId: (item.subjectId in SUBJECT_CONFIG
        ? item.subjectId
        : activeSubject) as CoreLearningSubjectId,
      title: item.title,
      topicTitle: item.topicTitle,
      lessonNumber: item.lessonNumber,
      semester: item.semester,
      description: item.description ?? '',
      linkedLessonId: item.linkedLessonId ?? '',
      xpReward: item.xpReward,
      starReward: item.starReward,
      order: item.order,
      status: item.status,
      hasVerticalKeyword: Boolean(cw?.hasVerticalKeyword),
      verticalKeyword: cw?.verticalKeyword ?? '',
      keywordHint: cw?.keywordHint ?? '',
      strictAccents: Boolean(cw?.strictAccents),
      rows:
        cw && cw.rows.length >= 2
          ? cw.rows.map((r, i) => ({
              id: r.id || `row_${i + 1}`,
              clue: r.clue,
              answer: r.answer,
              keywordIndex: r.keywordIndex,
            }))
          : createEmptyCrosswordRows(),
    });
  };

  const handleExtractCrosswordFiles = async (files: File[]) => {
    if (!crosswordDraft || extractingFile || files.length === 0) return;

    // If user selects/drops multiple files (e.g. multiple crossword images), launch batch mode automatically
    if (files.length > 1) {
      setCrosswordDraft(null);
      setBatchInitialFiles(files);
      setBatchModalOpen(true);
      return;
    }

    const singleFile = files[0];
    // If user uploads a multi-page PDF into the single builder, switch seamlessly to batch mode
    if (isPdfFile(singleFile)) {
      try {
        const pageCount = await getPdfPageCount(singleFile);
        if (pageCount > 1) {
          setCrosswordDraft(null);
          setBatchInitialFiles([singleFile]);
          setBatchModalOpen(true);
          return;
        }
      } catch {
        // Fall back to standard single-file extraction if page count check fails
      }
    }

    await handleExtractCrosswordFile(singleFile);
  };

  const handleExtractCrosswordFile = async (file: File) => {
    if (!crosswordDraft || extractingFile) return;
    setExtractingFile(true);
    setAlignNotice(null);
    setExtractedWarnings([]);
    setExtractedSourceName(file.name);
    setExtractedPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
    });

    try {
      const result = await extractCrosswordFromUploadedFile(file, crosswordDraft.subjectId);
      const targetSubject: CoreLearningSubjectId =
        result.subjectId in SUBJECT_CONFIG ? result.subjectId : crosswordDraft.subjectId;

      // Auto-link SGK lesson if lessonNumber or title matches
      const autoLinked = resolveLinkedLessonForResource(
        {
          subjectId: targetSubject,
          lessonNumber: result.lessonNumber,
          title: result.title,
        },
        lessons,
      );

      setCrosswordDraft((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          subjectId: targetSubject,
          title: result.title || prev.title,
          topicTitle: result.topicTitle || prev.topicTitle,
          lessonNumber: result.lessonNumber > 0 ? result.lessonNumber : prev.lessonNumber,
          description: result.description || prev.description,
          linkedLessonId: autoLinked?.id ?? prev.linkedLessonId,
          hasVerticalKeyword: result.hasVerticalKeyword,
          verticalKeyword: result.verticalKeyword,
          keywordHint: result.keywordHint,
          strictAccents: result.strictAccents,
          rows: result.rows.map((r, idx) => ({
            id: r.id || `row_${idx + 1}`,
            clue: r.clue,
            answer: r.answer,
            keywordIndex: r.keywordIndex,
          })),
        };
      });

      setExtractedWarnings(result.warnings);
      const kwSummary =
        result.hasVerticalKeyword && result.verticalKeyword
          ? ` và từ khóa dọc "${result.verticalKeyword}"`
          : '';
      const subjectSwitchedNote =
        targetSubject !== crosswordDraft.subjectId
          ? ` (tự nhận diện môn ${SUBJECT_CONFIG[targetSubject].name})`
          : '';
      setAlignNotice(
        `Đã trích xuất xong ${result.rows.length} hàng ngang${kwSummary} từ "${file.name}"${subjectSwitchedNote}. Kiểm tra nhanh lưới ô chữ bên phải rồi bấm "Chơi thử ngay" hoặc "Đăng Game Ô chữ".`,
      );
    } catch (err) {
      setAlignNotice(
        err instanceof Error
          ? err.message
          : 'Không thể trích xuất ô chữ từ tệp tải lên. Vui lòng thử ảnh/PDF rõ nét hơn.',
      );
    } finally {
      setExtractingFile(false);
    }
  };

  const liveCrosswordGrid = useMemo(() => {
    if (!crosswordDraft) return null;
    return computeCrosswordGrid({
      hasVerticalKeyword: crosswordDraft.hasVerticalKeyword,
      verticalKeyword: crosswordDraft.verticalKeyword,
      keywordHint: crosswordDraft.keywordHint,
      strictAccents: crosswordDraft.strictAccents,
      rows: crosswordDraft.rows,
    });
  }, [crosswordDraft]);

  const updateCrosswordRow = (idx: number, patch: Partial<CrosswordRowItem>) => {
    setCrosswordDraft((prev) => {
      if (!prev) return prev;
      const nextRows = prev.rows.map((row, rIdx) => {
        if (rIdx !== idx) return row;
        const merged = { ...row, ...patch };
        const letters = extractCrosswordLetters(merged.answer);
        if (letters.length > 0 && merged.keywordIndex >= letters.length) {
          merged.keywordIndex = Math.max(0, letters.length - 1);
        }
        return merged;
      });
      return { ...prev, rows: nextRows };
    });
  };

  const addCrosswordRow = () => {
    setCrosswordDraft((prev) => {
      if (!prev || prev.rows.length >= 15) return prev;
      return {
        ...prev,
        rows: [
          ...prev.rows,
          {
            id: `row_${Date.now().toString(36)}_${prev.rows.length + 1}`,
            clue: '',
            answer: '',
            keywordIndex: 0,
          },
        ],
      };
    });
  };

  const removeCrosswordRow = (idx: number) => {
    setCrosswordDraft((prev) => {
      if (!prev || prev.rows.length <= 2) return prev;
      return {
        ...prev,
        rows: prev.rows.filter((_, rIdx) => rIdx !== idx),
      };
    });
  };

  const moveCrosswordRow = (idx: number, direction: -1 | 1) => {
    setCrosswordDraft((prev) => {
      if (!prev) return prev;
      const target = idx + direction;
      if (target < 0 || target >= prev.rows.length) return prev;
      const copy = [...prev.rows];
      const temp = copy[idx];
      copy[idx] = copy[target];
      copy[target] = temp;
      return { ...prev, rows: copy };
    });
  };

  const handleAutoAlignKeyword = () => {
    if (!crosswordDraft) return;
    const kw = crosswordDraft.verticalKeyword.trim();
    if (!kw) {
      setAlignNotice('Hãy nhập Từ khóa hàng dọc trước rồi bấm Tự động căn cột.');
      return;
    }
    const { rows, unmatchedRowIndices } = autoAlignCrosswordRows(kw, crosswordDraft.rows);
    setCrosswordDraft((prev) => (prev ? { ...prev, hasVerticalKeyword: true, rows } : prev));
    if (unmatchedRowIndices.length === 0) {
      setAlignNotice('Đã căn thẳng cột từ khóa cho tất cả các hàng ngang!');
    } else {
      const nums = unmatchedRowIndices.map((i) => i + 1).join(', ');
      setAlignNotice(
        `Đã căn xong. Lưu ý: Hàng ${nums} chưa có đúng chữ cái tương ứng của từ khóa — bạn có thể chỉnh lại đáp án hoặc bấm trực tiếp vào chữ cái muốn chọn.`,
      );
    }
  };

  const handleApplyBulkImport = () => {
    if (!crosswordDraft) return;
    const rawParsed = parseBulkCrosswordLines(bulkImportText);
    const parsed = crosswordDraft.strictAccents
      ? rawParsed
      : rawParsed.map((r) => ({ ...r, answer: stripVietnameseAccents(r.answer) }));
    if (parsed.length < 2) {
      setAlignNotice(
        'Cần ít nhất 2 dòng đúng định dạng "Câu hỏi gợi ý | ĐÁP ÁN" (mỗi dòng 1 hàng ngang).',
      );
      return;
    }
    const aligned =
      crosswordDraft.hasVerticalKeyword && crosswordDraft.verticalKeyword.trim()
        ? autoAlignCrosswordRows(crosswordDraft.verticalKeyword, parsed).rows
        : parsed;
    setCrosswordDraft((prev) => (prev ? { ...prev, rows: aligned } : prev));
    setShowBulkImport(false);
    setBulkImportText('');
    setAlignNotice(`Đã tạo nhanh ${aligned.length} hàng ngang từ văn bản.`);
  };

  const buildCrosswordPreviewRecord = (draft: CrosswordFormDraft): LearningResourceRecord | null => {
    const payload: CrosswordPayload = {
      hasVerticalKeyword: draft.hasVerticalKeyword,
      verticalKeyword: draft.verticalKeyword.trim()
        ? draft.strictAccents
          ? draft.verticalKeyword.trim().toUpperCase()
          : stripVietnameseAccents(draft.verticalKeyword.trim())
        : undefined,
      keywordHint: draft.keywordHint.trim() || undefined,
      strictAccents: draft.strictAccents,
      rows: draft.rows,
    };
    const check = validateCrosswordPayload(payload);
    if (!check.ok) {
      setAlignNotice(check.error ?? 'Vui lòng hoàn thiện ít nhất 2 hàng ngang trước khi chơi thử.');
      return null;
    }
    return {
      id: draft.id || 'preview_crossword',
      subjectId: draft.subjectId,
      category: 'crossword',
      title: draft.title.trim() || 'Xem trước Game Ô chữ',
      lessonNumber: draft.lessonNumber,
      topicTitle: draft.topicTitle.trim() || 'Ôn tập kiến thức',
      semester: draft.semester,
      description: draft.description.trim() || undefined,
      crosswordData: payload,
      xpReward: draft.xpReward,
      starReward: draft.starReward,
      order: draft.order,
      status: draft.status,
      linkedLessonId: draft.linkedLessonId || undefined,
    };
  };

  const handleSaveCrossword = async () => {
    if (!crosswordDraft || savingCrossword) return;
    const title = crosswordDraft.title.trim();
    if (!title) {
      setAlignNotice('Vui lòng nhập tên Game Ô chữ.');
      return;
    }
    const formatText = (val: string) => {
      const clean = val.trim().toUpperCase();
      return crosswordDraft.strictAccents ? clean : stripVietnameseAccents(clean);
    };
    const rawKeyword =
      crosswordDraft.verticalKeyword.trim() || liveCrosswordGrid?.extractedKeywordDisplay || '';
    const payload: CrosswordPayload = {
      hasVerticalKeyword: crosswordDraft.hasVerticalKeyword,
      verticalKeyword:
        crosswordDraft.hasVerticalKeyword && rawKeyword ? formatText(rawKeyword) : undefined,
      keywordHint: crosswordDraft.hasVerticalKeyword
        ? crosswordDraft.keywordHint.trim() || undefined
        : undefined,
      strictAccents: crosswordDraft.strictAccents,
      rows: crosswordDraft.rows.map((r, i) => ({
        id: r.id || `row_${i + 1}`,
        clue: r.clue.trim(),
        answer: formatText(r.answer),
        keywordIndex: crosswordDraft.hasVerticalKeyword ? r.keywordIndex : 0,
      })),
    };
    const validation = validateCrosswordPayload(payload);
    if (!validation.ok) {
      setAlignNotice(validation.error ?? 'Dữ liệu Game Ô chữ chưa hợp lệ.');
      return;
    }

    setSavingCrossword(true);
    try {
      const resourceId =
        crosswordDraft.id ||
        slugifyLearningResourceId(crosswordDraft.subjectId, 'crossword', title);

      let linkedLessonId = crosswordDraft.linkedLessonId || undefined;
      if (!linkedLessonId && crosswordDraft.lessonNumber > 0) {
        const matched = resolveLinkedLessonForResource(
          {
            subjectId: crosswordDraft.subjectId,
            lessonNumber: crosswordDraft.lessonNumber,
            title,
          },
          lessons,
        );
        if (matched && matched.subjectId === crosswordDraft.subjectId) {
          linkedLessonId = matched.id;
        }
      }

      await saveLearningResourceToCloud({
        id: resourceId,
        subjectId: crosswordDraft.subjectId,
        category: 'crossword',
        title,
        lessonNumber: crosswordDraft.lessonNumber,
        topicTitle: crosswordDraft.topicTitle.trim() || 'Game Ô chữ ôn tập',
        semester: crosswordDraft.semester,
        description: crosswordDraft.description.trim() || undefined,
        crosswordData: payload,
        xpReward: crosswordDraft.xpReward,
        starReward: crosswordDraft.starReward,
        order: crosswordDraft.order,
        status: crosswordDraft.status,
        linkedLessonId,
      });

      setCrosswordDraft(null);
      setAlignNotice(null);
      setToast({
        type: 'success',
        text: crosswordDraft.id
          ? `Đã cập nhật Game Ô chữ "${title}".`
          : `Đã tạo Game Ô chữ "${title}" cho môn ${SUBJECT_CONFIG[crosswordDraft.subjectId].name}.`,
      });
    } catch (err) {
      setAlignNotice(
        err instanceof Error ? err.message : 'Không thể lưu Game Ô chữ lên Cloud.',
      );
    } finally {
      setSavingCrossword(false);
    }
  };

  // --- List Actions ---
  const handleToggleStatus = async (item: LearningResourceRecord) => {
    if (busyId) return;
    const next: LearningResourceStatus = item.status === 'published' ? 'draft' : 'published';
    setBusyId(item.id);
    try {
      await updateLearningResourceStatus(item.id, next);
      setToast({
        type: 'success',
        text:
          next === 'published'
            ? `Đã bật hiển thị "${item.title}" cho học sinh.`
            : `Đã chuyển "${item.title}" về Bản nháp (ẩn với học sinh).`,
      });
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể đổi trạng thái hiển thị.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: LearningResourceRecord) => {
    if (busyId) return;
    setBusyId(item.id);
    try {
      await deleteLearningResourceFromCloud(item.id);
      setConfirmDeleteId(null);
      setToast({ type: 'success', text: `Đã xóa "${item.title}".` });
    } catch (err) {
      setToast({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa học liệu.',
      });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Row 1: 4-Subject Switcher & Primary Creation CTAs */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100">
            {CORE_SUBJECT_ORDER.map((subjId) => {
              const cfg = SUBJECT_CONFIG[subjId];
              const active = activeSubject === subjId;
              return (
                <button
                  key={subjId}
                  type="button"
                  onClick={() => handleSwitchSubject(subjId)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                    active ? cfg.activeClass : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <span>{cfg.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-700'
                    }`}
                  >
                    {countBySubject[subjId]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openCreateHeyzine('heyzine_lesson')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Bài học / Truyện tranh</span>
          </button>

          <button
            type="button"
            onClick={openCreateVideo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs transition-colors"
          >
            <Video className="w-4 h-4" />
            <span>Thêm Video YouTube</span>
          </button>

          <button
            type="button"
            onClick={openCreateCrossword}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs transition-colors"
          >
            <Grid3X3 className="w-4 h-4" />
            <span>Tạo Game Ô chữ</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setToast(null);
              setBatchInitialFiles([]);
              setBatchModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-extrabold cursor-pointer shadow-xs transition-colors"
          >
            <Layers className="w-4 h-4 text-amber-700" />
            <span>Nhập hàng loạt (PDF / Nhiều ảnh)</span>
          </button>
        </div>
      </div>

      {/* Row 2: Compact KPI Overview */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">
            Tổng học liệu {subjectMeta.name}
          </p>
          <p className="font-display text-2xl font-extrabold text-slate-950 mt-1 tabular-nums">
            {kpiStats.total}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Bài học &amp; Truyện tranh</p>
          <p className="font-display text-2xl font-extrabold text-sky-700 mt-1 tabular-nums">
            {kpiStats.heyzineCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Video bài giảng (YouTube)</p>
          <p className="font-display text-2xl font-extrabold text-violet-700 mt-1 tabular-nums">
            {kpiStats.videoCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Game Ô chữ tương tác</p>
          <p className="font-display text-2xl font-extrabold text-amber-700 mt-1 tabular-nums">
            {kpiStats.crosswordCount}
          </p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4">
          <p className="text-xs font-semibold text-slate-500">Đang hiển thị cho học sinh</p>
          <p className="font-display text-2xl font-extrabold text-emerald-700 mt-1 tabular-nums">
            {kpiStats.publishedCount}
          </p>
        </div>
      </div>

      {/* Status Toast */}
      {toast && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3 ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-xs font-bold hover:underline cursor-pointer shrink-0"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Main Cloud Resource List */}
      <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-950 flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-sky-600" />
            <span>
              Kho Bài học &amp; Ô chữ môn {subjectMeta.name} ({filteredResources.length})
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value as 'all' | LearningResourceCategory)
              }
              aria-label="Lọc theo phân loại"
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800"
            >
              <option value="all">Tất cả loại</option>
              <option value="heyzine_lesson">Bài học lý thuyết</option>
              <option value="video_lesson">Video bài giảng (YouTube)</option>
              <option value="heyzine_comic">Truyện tranh</option>
              <option value="crossword">Game Ô chữ</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | LearningResourceStatus)
              }
              aria-label="Lọc theo trạng thái"
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="published">Đang hiển thị</option>
              <option value="draft">Bản nháp (Ẩn)</option>
            </select>

            <div className="relative w-52">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên bài, chủ đề..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {loadingList ? (
          <div className="p-8 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
            <span>Đang tải kho bài học &amp; ô chữ...</span>
          </div>
        ) : listError ? (
          <div className="p-6 text-center text-sm text-rose-700">{listError}</div>
        ) : filteredResources.length === 0 ? (
          <div className="p-8 text-center space-y-3">
            <p className="font-display text-base font-bold text-slate-800">
              {subjectResources.length === 0
                ? `Chưa có học liệu trực quan nào cho môn ${subjectMeta.name}`
                : 'Không có mục nào khớp bộ lọc hiện tại'}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
              Dán đường dẫn sách lật (Heyzine / aflip.in), video bài giảng YouTube, hoặc dùng trình tạo Game Ô chữ tương tác để thêm mới ngay cho học sinh.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => openCreateHeyzine('heyzine_lesson')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Thêm Bài học / Truyện tranh</span>
              </button>
              <button
                type="button"
                onClick={openCreateVideo}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold cursor-pointer"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Thêm Video YouTube</span>
              </button>
              <button
                type="button"
                onClick={openCreateCrossword}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold cursor-pointer"
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                <span>Tạo Game Ô chữ mới</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredResources.map((item) => {
              const isCrossword = item.category === 'crossword';
              const isVideo = item.category === 'video_lesson';
              const isComic = item.category === 'heyzine_comic';
              const Icon = isCrossword
                ? Grid3X3
                : isVideo
                  ? Video
                  : isComic
                    ? ImageIcon
                    : BookOpen;
              const linkedLesson = item.linkedLessonId
                ? subjectLessons.find((l) => l.id === item.linkedLessonId)
                : null;
              const isBusy = busyId === item.id;

              return (
                <div
                  key={item.id}
                  className="px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isCrossword
                          ? 'bg-amber-100 text-amber-800'
                          : isVideo
                            ? 'bg-violet-100 text-violet-700'
                            : isComic
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-slate-500 tabular-nums">
                        <span className="font-mono text-sky-700 font-bold">#{item.order}</span>
                        <span>·</span>
                        <span className="text-slate-700 font-bold">
                          {LEARNING_RESOURCE_CATEGORY_LABELS[item.category]}
                        </span>
                        <span>·</span>
                        <span>{item.topicTitle}</span>
                        <span>·</span>
                        <span>{SEMESTER_LABELS[item.semester]}</span>
                        {isVideo &&
                          item.videoDurationMinutes &&
                          item.videoDurationMinutes > 0 && (
                            <>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 text-violet-700 font-semibold">
                                <Clock className="w-3 h-3" />
                                {item.videoDurationMinutes} phút
                              </span>
                            </>
                          )}
                        {isCrossword && item.crosswordData && (
                          <>
                            <span>·</span>
                            <span>{item.crosswordData.rows.length} hàng ngang</span>
                          </>
                        )}
                        <span>·</span>
                        <span
                          className={
                            item.status === 'published'
                              ? 'text-emerald-700 font-bold'
                              : 'text-amber-700 font-bold'
                          }
                        >
                          {item.status === 'published' ? 'Đang hiển thị' : 'Bản nháp (Ẩn)'}
                        </span>
                      </div>

                      <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
                        {item.title}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600">
                        <span className="font-semibold text-amber-700 tabular-nums">
                          Thưởng: +{item.xpReward} XP · +{item.starReward} Sao
                        </span>
                        {item.heyzineUrl && (
                          <a
                            href={item.heyzineUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sky-700 hover:underline truncate max-w-xs"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">{item.heyzineUrl}</span>
                          </a>
                        )}
                        {item.youtubeUrl && (
                          <a
                            href={item.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-violet-700 hover:underline truncate max-w-xs"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">{item.youtubeUrl}</span>
                          </a>
                        )}
                        {isCrossword &&
                          item.crosswordData?.hasVerticalKeyword &&
                          item.crosswordData.verticalKeyword && (
                            <span className="inline-flex items-center gap-1 text-amber-800 font-semibold">
                              <KeyRound className="w-3 h-3 shrink-0" />
                              Từ khóa: {item.crosswordData.verticalKeyword}
                            </span>
                          )}
                        {linkedLesson && (
                          <span className="text-emerald-700 font-medium truncate">
                            Gắn bài SGK: {linkedLesson.title}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewResource(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      {isCrossword ? (
                        <Play className="w-3.5 h-3.5 text-amber-600" />
                      ) : isVideo ? (
                        <Play className="w-3.5 h-3.5 text-violet-600" />
                      ) : (
                        <Eye className="w-3.5 h-3.5 text-sky-600" />
                      )}
                      <span>{isCrossword ? 'Chơi thử' : isVideo ? 'Xem thử' : 'Xem trước'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        isCrossword
                          ? openEditCrossword(item)
                          : isVideo
                            ? openEditVideo(item)
                            : openEditHeyzine(item)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-sky-600" />
                      <span>Sửa</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => void handleToggleStatus(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      {item.status === 'published' ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-amber-600" />
                          <span>Ẩn</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Hiển thị</span>
                        </>
                      )}
                    </button>

                    {confirmDeleteId === item.id ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(item)}
                          className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label={`Xóa ${item.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Xóa</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* =================================================================== */}
      {/* MODAL 1: ADD / EDIT HEYZINE LESSON OR COMIC                         */}
      {/* =================================================================== */}
      {heyzineDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Thêm hoặc chỉnh sửa Bài học lý thuyết và Truyện tranh"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            if (!savingHeyzine) setHeyzineDraft(null);
          }}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-950">
                  {heyzineDraft.id
                    ? 'Chỉnh sửa Bài học lý thuyết / Truyện tranh'
                    : 'Thêm Bài học lý thuyết hoặc Truyện tranh'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Môn {SUBJECT_CONFIG[heyzineDraft.subjectId].name} · Hỗ trợ dán trực tiếp link doichienbinh.aflip.in hoặc mã nhúng iframe
                </p>
              </div>
              <button
                type="button"
                disabled={savingHeyzine}
                onClick={() => setHeyzineDraft(null)}
                aria-label="Đóng"
                className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {/* Category Selector */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-700">Loại nội dung</span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setHeyzineDraft((prev) =>
                        prev ? { ...prev, category: 'heyzine_lesson' } : prev,
                      )
                    }
                    className={`rounded-xl border p-3 text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
                      heyzineDraft.category === 'heyzine_lesson'
                        ? 'border-sky-500 bg-sky-50 text-sky-950'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <BookOpen className="w-5 h-5 text-sky-600 shrink-0" />
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold">Bài học lý thuyết</p>
                      <p className="text-[11px] text-slate-500">Sách lật tóm tắt kiến thức trực quan, dễ nhớ</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setHeyzineDraft((prev) =>
                        prev ? { ...prev, category: 'heyzine_comic' } : prev,
                      )
                    }
                    className={`rounded-xl border p-3 text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
                      heyzineDraft.category === 'heyzine_comic'
                        ? 'border-rose-500 bg-rose-50 text-rose-950'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <ImageIcon className="w-5 h-5 text-rose-600 shrink-0" />
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold">Truyện tranh</p>
                      <p className="text-[11px] text-slate-500">Truyện tranh kiến thức, kể chuyện sinh động</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Flipbook URL or iframe input */}
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700">
                  Đường dẫn sách lật (hoặc dán nguyên đoạn mã &lt;iframe&gt;) *
                </span>
                <input
                  type="text"
                  value={heyzineDraft.heyzineRawInput}
                  onChange={(e) =>
                    setHeyzineDraft((prev) =>
                      prev ? { ...prev, heyzineRawInput: e.target.value } : prev,
                    )
                  }
                  placeholder="https://doichienbinh.aflip.in/... hoặc https://heyzine.com/flip-book/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-sky-500"
                />
                {heyzineUrlValidation && (
                  <p
                    className={`text-xs font-semibold flex items-center gap-1.5 ${
                      heyzineUrlValidation.ok ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {heyzineUrlValidation.ok ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Link hợp lệ: {heyzineUrlValidation.url}</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{heyzineUrlValidation.error}</span>
                      </>
                    )}
                  </p>
                )}
              </label>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Tên bài học / truyện tranh *</span>
                  <input
                    type="text"
                    value={heyzineDraft.title}
                    onChange={(e) =>
                      setHeyzineDraft((prev) => (prev ? { ...prev, title: e.target.value } : prev))
                    }
                    placeholder="Ví dụ: Bài 5: Góc nhọn, góc tù, góc bẹt"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Chủ đề / Chương</span>
                  <input
                    type="text"
                    value={heyzineDraft.topicTitle}
                    onChange={(e) =>
                      setHeyzineDraft((prev) =>
                        prev ? { ...prev, topicTitle: e.target.value } : prev,
                      )
                    }
                    placeholder="Ví dụ: Hình học cơ bản"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Học kì</span>
                  <select
                    value={heyzineDraft.semester}
                    onChange={(e) =>
                      setHeyzineDraft((prev) =>
                        prev
                          ? { ...prev, semester: e.target.value as LearningResourceSemester }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="hk1">Học kì 1</option>
                    <option value="hk2">Học kì 2</option>
                    <option value="all">Cả năm</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Số bài SGK (nếu có)</span>
                  <FreeNumberInput
                    min={0}
                    max={500}
                    emptyWhenZero
                    placeholder="VD: 12"
                    value={heyzineDraft.lessonNumber}
                    onChangeValue={(n) => {
                      setHeyzineDraft((prev) => {
                        if (!prev) return prev;
                        let nextLinked = prev.linkedLessonId;
                        if (n > 0) {
                          const matched = resolveLinkedLessonForResource(
                            {
                              subjectId: prev.subjectId,
                              lessonNumber: n,
                              title: prev.title,
                            },
                            lessons,
                          );
                          if (matched && matched.subjectId === prev.subjectId) {
                            nextLinked = matched.id;
                          }
                        }
                        return { ...prev, lessonNumber: n, linkedLessonId: nextLinked };
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thứ tự sắp xếp</span>
                  <FreeNumberInput
                    min={0}
                    max={5000}
                    placeholder="VD: 1"
                    value={heyzineDraft.order}
                    onChangeValue={(n) =>
                      setHeyzineDraft((prev) => (prev ? { ...prev, order: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Gắn nút "Làm bài tập SGK" đi kèm (tùy chọn)
                  </span>
                  <select
                    value={heyzineDraft.linkedLessonId}
                    onChange={(e) =>
                      setHeyzineDraft((prev) =>
                        prev ? { ...prev, linkedLessonId: e.target.value } : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="">-- Không gắn bài tập cụ thể --</option>
                    {lessons
                      .filter((l) => l.subjectId === heyzineDraft.subjectId)
                      .map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.title}
                        </option>
                      ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng XP khi đọc</span>
                  <FreeNumberInput
                    min={0}
                    max={100}
                    placeholder="0–100"
                    value={heyzineDraft.xpReward}
                    onChangeValue={(n) =>
                      setHeyzineDraft((prev) => (prev ? { ...prev, xpReward: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng Sao</span>
                  <FreeNumberInput
                    min={0}
                    max={10}
                    placeholder="0–10"
                    value={heyzineDraft.starReward}
                    onChangeValue={(n) =>
                      setHeyzineDraft((prev) => (prev ? { ...prev, starReward: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Trạng thái đăng</span>
                  <select
                    value={heyzineDraft.status}
                    onChange={(e) =>
                      setHeyzineDraft((prev) =>
                        prev
                          ? { ...prev, status: e.target.value as LearningResourceStatus }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="published">Hiển thị ngay cho học sinh</option>
                    <option value="draft">Lưu nháp (chưa hiển thị)</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={!heyzineUrlValidation?.ok || !heyzineUrlValidation.url}
                onClick={() => {
                  if (!heyzineUrlValidation?.ok || !heyzineUrlValidation.url) return;
                  setPreviewResource({
                    id: heyzineDraft.id || 'preview_heyzine',
                    subjectId: heyzineDraft.subjectId,
                    category: heyzineDraft.category,
                    title: heyzineDraft.title.trim() || 'Xem trước bài học',
                    lessonNumber: heyzineDraft.lessonNumber,
                    topicTitle:
                      heyzineDraft.topicTitle.trim() ||
                      (heyzineDraft.category === 'heyzine_comic'
                        ? 'Truyện tranh kiến thức'
                        : 'Bài học lý thuyết'),
                    semester: heyzineDraft.semester,
                    heyzineUrl: heyzineUrlValidation.url,
                    xpReward: heyzineDraft.xpReward,
                    starReward: heyzineDraft.starReward,
                    order: heyzineDraft.order,
                    status: heyzineDraft.status,
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-50 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-sky-600" />
                <span>Xem thử trực tiếp</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={savingHeyzine}
                  onClick={() => setHeyzineDraft(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={savingHeyzine}
                  onClick={() => void handleSaveHeyzine()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  {savingHeyzine ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CloudUpload className="w-4 h-4" />
                  )}
                  <span>{heyzineDraft.id ? 'Lưu thay đổi' : 'Đăng lên Cloud'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 1B: ADD / EDIT YOUTUBE VIDEO LESSON                           */}
      {/* =================================================================== */}
      {videoDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Thêm hoặc chỉnh sửa Video bài giảng YouTube"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            if (!savingVideo) setVideoDraft(null);
          }}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-extrabold text-slate-950 truncate">
                    {videoDraft.id
                      ? 'Chỉnh sửa Video bài giảng (YouTube)'
                      : 'Thêm Video bài giảng từ YouTube'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Môn {SUBJECT_CONFIG[videoDraft.subjectId].name} · Dán link YouTube (watch, youtu.be, shorts) hoặc mã nhúng &lt;iframe&gt;
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={savingVideo}
                onClick={() => setVideoDraft(null)}
                aria-label="Đóng"
                className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              {/* YouTube URL or iframe input */}
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700">
                  Đường dẫn video YouTube (hoặc dán đoạn mã &lt;iframe&gt;) *
                </span>
                <input
                  type="text"
                  value={videoDraft.youtubeRawInput}
                  onChange={(e) =>
                    setVideoDraft((prev) =>
                      prev ? { ...prev, youtubeRawInput: e.target.value } : prev,
                    )
                  }
                  placeholder="https://www.youtube.com/watch?v=... hoặc https://youtu.be/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-violet-500"
                />
                {youtubeUrlValidation && (
                  <p
                    className={`text-xs font-semibold flex items-center gap-1.5 ${
                      youtubeUrlValidation.ok ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {youtubeUrlValidation.ok ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">
                          Link YouTube hợp lệ (ID: {youtubeUrlValidation.videoId}) · Tự động phát qua chế độ riêng tư youtube-nocookie
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{youtubeUrlValidation.error}</span>
                      </>
                    )}
                  </p>
                )}
              </label>

              {/* Live Thumbnail Preview when URL is valid */}
              {youtubeUrlValidation?.ok && youtubeUrlValidation.thumbnailUrl && (
                <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-3 flex items-center gap-3.5">
                  <div className="relative w-32 aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-200 shrink-0">
                    <img
                      src={youtubeUrlValidation.thumbnailUrl}
                      alt="Ảnh thu nhỏ video YouTube"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-950/25 flex items-center justify-center">
                      <span className="w-7 h-7 rounded-full bg-white/95 text-violet-700 flex items-center justify-center shadow-xs">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-extrabold text-violet-950">
                      Nhận diện video YouTube thành công
                    </p>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Khuyến nghị dùng video chế độ <strong>Không công khai (Unlisted)</strong> hoặc <strong>Công khai</strong> và tắt giới hạn nhúng trên YouTube Studio để học sinh xem mượt trên web.
                    </p>
                  </div>
                </div>
              )}

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Tên Video bài giảng *</span>
                  <input
                    type="text"
                    value={videoDraft.title}
                    onChange={(e) =>
                      setVideoDraft((prev) => (prev ? { ...prev, title: e.target.value } : prev))
                    }
                    placeholder="Ví dụ: Bài 12: Hai đường thẳng vuông góc (Giảng chi tiết)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Chủ đề / Chương</span>
                  <input
                    type="text"
                    value={videoDraft.topicTitle}
                    onChange={(e) =>
                      setVideoDraft((prev) =>
                        prev ? { ...prev, topicTitle: e.target.value } : prev,
                      )
                    }
                    placeholder="Ví dụ: Hình học cơ bản"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Học kì</span>
                  <select
                    value={videoDraft.semester}
                    onChange={(e) =>
                      setVideoDraft((prev) =>
                        prev
                          ? { ...prev, semester: e.target.value as LearningResourceSemester }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="hk1">Học kì 1</option>
                    <option value="hk2">Học kì 2</option>
                    <option value="all">Cả năm</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Số bài SGK (nếu có)</span>
                  <FreeNumberInput
                    min={0}
                    max={500}
                    emptyWhenZero
                    placeholder="VD: 12"
                    value={videoDraft.lessonNumber}
                    onChangeValue={(n) => {
                      setVideoDraft((prev) => {
                        if (!prev) return prev;
                        let nextLinked = prev.linkedLessonId;
                        if (n > 0) {
                          const matched = resolveLinkedLessonForResource(
                            {
                              subjectId: prev.subjectId,
                              lessonNumber: n,
                              title: prev.title,
                            },
                            lessons,
                          );
                          if (matched && matched.subjectId === prev.subjectId) {
                            nextLinked = matched.id;
                          }
                        }
                        return { ...prev, lessonNumber: n, linkedLessonId: nextLinked };
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thời lượng video (phút)</span>
                  <FreeNumberInput
                    min={0}
                    max={180}
                    emptyWhenZero
                    placeholder="Ví dụ: 7"
                    value={videoDraft.videoDurationMinutes}
                    onChangeValue={(n) =>
                      setVideoDraft((prev) =>
                        prev ? { ...prev, videoDurationMinutes: n } : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Gắn nút "Làm bài tập SGK" ngay sau khi xem video (tùy chọn)
                  </span>
                  <select
                    value={videoDraft.linkedLessonId}
                    onChange={(e) =>
                      setVideoDraft((prev) =>
                        prev ? { ...prev, linkedLessonId: e.target.value } : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="">-- Không gắn bài tập cụ thể --</option>
                    {lessons
                      .filter((l) => l.subjectId === videoDraft.subjectId)
                      .map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.title}
                        </option>
                      ))}
                  </select>
                </label>

                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Ghi chú / Trọng tâm cần nhớ khi xem video (tùy chọn)
                  </span>
                  <textarea
                    rows={2}
                    maxLength={400}
                    value={videoDraft.description}
                    onChange={(e) =>
                      setVideoDraft((prev) =>
                        prev ? { ...prev, description: e.target.value } : prev,
                      )
                    }
                    placeholder="Ví dụ: Chú ý cách đặt ê-ke kiểm tra góc vuông ở phút 2:30, sau đó bấm Làm bài tập nhé!"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 resize-none"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thứ tự sắp xếp</span>
                  <FreeNumberInput
                    min={0}
                    max={5000}
                    placeholder="VD: 1"
                    value={videoDraft.order}
                    onChangeValue={(n) =>
                      setVideoDraft((prev) => (prev ? { ...prev, order: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Trạng thái đăng</span>
                  <select
                    value={videoDraft.status}
                    onChange={(e) =>
                      setVideoDraft((prev) =>
                        prev
                          ? { ...prev, status: e.target.value as LearningResourceStatus }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="published">Hiển thị ngay cho học sinh</option>
                    <option value="draft">Lưu nháp (chưa hiển thị)</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng XP khi xem</span>
                  <FreeNumberInput
                    min={0}
                    max={100}
                    placeholder="0–100"
                    value={videoDraft.xpReward}
                    onChangeValue={(n) =>
                      setVideoDraft((prev) => (prev ? { ...prev, xpReward: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng Sao</span>
                  <FreeNumberInput
                    min={0}
                    max={10}
                    placeholder="0–10"
                    value={videoDraft.starReward}
                    onChangeValue={(n) =>
                      setVideoDraft((prev) => (prev ? { ...prev, starReward: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={!youtubeUrlValidation?.ok || !youtubeUrlValidation.url}
                onClick={() => {
                  if (!youtubeUrlValidation?.ok || !youtubeUrlValidation.url) return;
                  setPreviewResource({
                    id: videoDraft.id || 'preview_video',
                    subjectId: videoDraft.subjectId,
                    category: 'video_lesson',
                    title: videoDraft.title.trim() || 'Xem trước Video bài giảng',
                    lessonNumber: videoDraft.lessonNumber,
                    topicTitle: videoDraft.topicTitle.trim() || 'Video bài giảng',
                    semester: videoDraft.semester,
                    description: videoDraft.description.trim() || undefined,
                    youtubeUrl: youtubeUrlValidation.url,
                    videoDurationMinutes:
                      videoDraft.videoDurationMinutes > 0
                        ? videoDraft.videoDurationMinutes
                        : undefined,
                    xpReward: videoDraft.xpReward,
                    starReward: videoDraft.starReward,
                    order: videoDraft.order,
                    status: videoDraft.status,
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-violet-300 bg-violet-50 hover:bg-violet-100 disabled:opacity-50 text-xs sm:text-sm font-bold text-violet-900 cursor-pointer"
              >
                <Play className="w-4 h-4 text-violet-600" />
                <span>Xem thử video ngay</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={savingVideo}
                  onClick={() => setVideoDraft(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={savingVideo}
                  onClick={() => void handleSaveVideo()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  {savingVideo ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CloudUpload className="w-4 h-4" />
                  )}
                  <span>{videoDraft.id ? 'Lưu thay đổi' : 'Đăng Video lên Cloud'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 2: VISUAL INTERACTIVE CROSSWORD BUILDER                       */}
      {/* =================================================================== */}
      {crosswordDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Trình tạo Game Ô chữ tương tác"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          onClick={() => {
            if (!savingCrossword) setCrosswordDraft(null);
          }}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-6xl max-h-[94vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                  <Grid3X3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-slate-950">
                    {crosswordDraft.id ? 'Chỉnh sửa Game Ô chữ' : 'Tạo Game Ô chữ tương tác mới'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Môn {SUBJECT_CONFIG[crosswordDraft.subjectId].name} · Nhập câu hỏi và đáp án, bấm vào chữ cái để căn cột từ khóa hàng dọc
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={savingCrossword}
                onClick={() => setCrosswordDraft(null)}
                aria-label="Đóng trình tạo ô chữ"
                className="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Smart Upload Banner: Extract Crossword automatically from Image or PDF */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!extractingFile) setIsDraggingFile(true);
                }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(false);
                  const dropped = Array.from(e.dataTransfer.files || []);
                  if (dropped.length > 0 && !extractingFile) {
                    void handleExtractCrosswordFiles(dropped);
                  }
                }}
                className={`rounded-2xl border-2 border-dashed p-4 transition-colors ${
                  isDraggingFile
                    ? 'border-sky-500 bg-sky-50'
                    : 'border-sky-300/90 bg-gradient-to-r from-sky-50/75 via-white to-amber-50/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    {extractedPreviewUrl ? (
                      <img
                        src={extractedPreviewUrl}
                        alt="Ảnh phiếu ô chữ đã tải lên"
                        className="w-14 h-14 rounded-xl object-cover border border-slate-200 shadow-xs shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        {extractingFile ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <Upload className="w-5 h-5" />
                        )}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-extrabold text-slate-950">
                        {extractingFile
                          ? 'Đang phân tích phiếu Ô chữ từ tệp tải lên...'
                          : 'Tạo nhanh từ Ảnh hoặc PDF phiếu Ô chữ'}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                        {extractingFile
                          ? 'Hệ thống đang đếm số ô, nhận diện vị trí ô màu vàng, đọc câu hỏi gợi ý và tự điền đáp án tương ứng.'
                          : extractedSourceName
                            ? `Đã đọc từ tệp: ${extractedSourceName}. Bạn có thể tải ảnh/PDF khác để thay thế hoặc chỉnh trực tiếp bên dưới.`
                            : 'Tải 1 ảnh/PDF để tạo nhanh 1 bài, hoặc chọn nhiều ảnh cùng lúc / 1 PDF nhiều trang để tự động chuyển sang trích xuất hàng loạt.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <label
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors whitespace-nowrap ${
                        extractingFile ? 'opacity-60 pointer-events-none' : 'cursor-pointer'
                      }`}
                    >
                      {extractingFile ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4" />
                      )}
                      <span>{extractingFile ? 'Đang trích xuất...' : 'Chọn Ảnh / PDF'}</span>
                      <input
                        type="file"
                        multiple
                        accept="image/png,image/jpeg,image/webp,image/gif,application/pdf,.pdf,.png,.jpg,.jpeg,.webp"
                        disabled={extractingFile}
                        onChange={(e) => {
                          const picked = Array.from(e.target.files || []);
                          e.target.value = '';
                          if (picked.length > 0) {
                            void handleExtractCrosswordFiles(picked);
                          }
                        }}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                {extractedWarnings.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-amber-200/80 space-y-1">
                    <p className="text-xs font-extrabold text-amber-900">
                      Lưu ý kiểm tra lại sau khi trích xuất:
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs text-amber-900/90">
                      {extractedWarnings.map((w, i) => (
                        <li key={i}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {alignNotice && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-amber-950 flex items-center justify-between gap-2">
                  <span>{alignNotice}</span>
                  <button
                    type="button"
                    onClick={() => setAlignNotice(null)}
                    className="text-xs font-bold underline cursor-pointer shrink-0"
                  >
                    Đóng
                  </button>
                </div>
              )}

              {/* Section A: Basic Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Tên Game Ô chữ *</span>
                  <input
                    type="text"
                    value={crosswordDraft.title}
                    onChange={(e) =>
                      setCrosswordDraft((prev) =>
                        prev ? { ...prev, title: e.target.value } : prev,
                      )
                    }
                    placeholder="Ví dụ: Ô chữ: Khám phá Hình học lớp 4"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Môn học</span>
                  <select
                    value={crosswordDraft.subjectId}
                    onChange={(e) =>
                      setCrosswordDraft((prev) =>
                        prev
                          ? {
                              ...prev,
                              subjectId: e.target.value as CoreLearningSubjectId,
                              linkedLessonId: '',
                            }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900"
                  >
                    {CORE_SUBJECT_ORDER.map((subjId) => (
                      <option key={subjId} value={subjId}>
                        {SUBJECT_CONFIG[subjId].name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Học kì</span>
                  <select
                    value={crosswordDraft.semester}
                    onChange={(e) =>
                      setCrosswordDraft((prev) =>
                        prev
                          ? { ...prev, semester: e.target.value as LearningResourceSemester }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="hk1">Học kì 1</option>
                    <option value="hk2">Học kì 2</option>
                    <option value="all">Cả năm</option>
                  </select>
                </label>

                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Chủ đề / Tên bài</span>
                  <input
                    type="text"
                    value={crosswordDraft.topicTitle}
                    onChange={(e) =>
                      setCrosswordDraft((prev) =>
                        prev ? { ...prev, topicTitle: e.target.value } : prev,
                      )
                    }
                    placeholder="Ví dụ: Bài 19: Đặc điểm chung của nấm"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Số bài SGK (nếu có)</span>
                  <FreeNumberInput
                    min={0}
                    max={500}
                    emptyWhenZero
                    placeholder="VD: 19"
                    value={crosswordDraft.lessonNumber}
                    onChangeValue={(n) => {
                      setCrosswordDraft((prev) => {
                        if (!prev) return prev;
                        let nextLinked = prev.linkedLessonId;
                        if (n > 0) {
                          const matched = resolveLinkedLessonForResource(
                            {
                              subjectId: prev.subjectId,
                              lessonNumber: n,
                              title: prev.title,
                            },
                            lessons,
                          );
                          if (matched && matched.subjectId === prev.subjectId) {
                            nextLinked = matched.id;
                          }
                        }
                        return { ...prev, lessonNumber: n, linkedLessonId: nextLinked };
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thứ tự sắp xếp</span>
                  <FreeNumberInput
                    min={0}
                    max={5000}
                    placeholder="VD: 1"
                    value={crosswordDraft.order}
                    onChangeValue={(n) =>
                      setCrosswordDraft((prev) => (prev ? { ...prev, order: n } : prev))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                  />
                </label>

                <label className="sm:col-span-2 block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Gắn bài tập SGK (tùy chọn)</span>
                  <select
                    value={crosswordDraft.linkedLessonId}
                    onChange={(e) =>
                      setCrosswordDraft((prev) =>
                        prev ? { ...prev, linkedLessonId: e.target.value } : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="">-- Không gắn bài tập cụ thể --</option>
                    {lessons
                      .filter((l) => l.subjectId === crosswordDraft.subjectId)
                      .map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.title}
                        </option>
                      ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700">Thưởng XP</span>
                    <FreeNumberInput
                      min={0}
                      max={100}
                      placeholder="0–100"
                      value={crosswordDraft.xpReward}
                      onChangeValue={(n) =>
                        setCrosswordDraft((prev) => (prev ? { ...prev, xpReward: n } : prev))
                      }
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-bold text-slate-700">Thưởng Sao</span>
                    <FreeNumberInput
                      min={0}
                      max={10}
                      placeholder="0–10"
                      value={crosswordDraft.starReward}
                      onChangeValue={(n) =>
                        setCrosswordDraft((prev) => (prev ? { ...prev, starReward: n } : prev))
                      }
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 tabular-nums"
                    />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">Trạng thái</span>
                  <select
                    value={crosswordDraft.status}
                    onChange={(e) =>
                      setCrosswordDraft((prev) =>
                        prev
                          ? { ...prev, status: e.target.value as LearningResourceStatus }
                          : prev,
                      )
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm text-slate-900"
                  >
                    <option value="published">Hiển thị ngay</option>
                    <option value="draft">Bản nháp (Ẩn)</option>
                  </select>
                </label>
              </div>

              {/* Section B: Vertical Keyword & Grading Rules */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/45 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={crosswordDraft.hasVerticalKeyword}
                      onChange={(e) =>
                        setCrosswordDraft((prev) =>
                          prev ? { ...prev, hasVerticalKeyword: e.target.checked } : prev,
                        )
                      }
                      className="w-4 h-4 accent-amber-600 rounded"
                    />
                    <span className="text-sm font-extrabold text-amber-950">
                      Có Từ khóa hàng dọc (cột ô màu vàng)
                    </span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={crosswordDraft.strictAccents}
                      onChange={(e) =>
                        setCrosswordDraft((prev) =>
                          prev ? { ...prev, strictAccents: e.target.checked } : prev,
                        )
                      }
                      className="w-4 h-4 accent-sky-600 rounded"
                    />
                    <span className="text-xs font-bold text-slate-700">
                      Bắt buộc gõ đúng dấu tiếng Việt (mặc định tắt để học sinh lớp 4 dễ gõ)
                    </span>
                  </label>
                </div>

                {crosswordDraft.hasVerticalKeyword && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-amber-900">
                        Từ khóa hàng dọc (ví dụ: TOÁN HỌC)
                      </span>
                      <input
                        type="text"
                        value={crosswordDraft.verticalKeyword}
                        onChange={(e) =>
                          setCrosswordDraft((prev) =>
                            prev ? { ...prev, verticalKeyword: e.target.value } : prev,
                          )
                        }
                        placeholder="Nhập từ khóa hàng dọc..."
                        className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white text-sm font-bold text-slate-900 uppercase"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-xs font-bold text-amber-900">
                        Gợi ý từ khóa hàng dọc (tùy chọn)
                      </span>
                      <input
                        type="text"
                        value={crosswordDraft.keywordHint}
                        onChange={(e) =>
                          setCrosswordDraft((prev) =>
                            prev ? { ...prev, keywordHint: e.target.value } : prev,
                          )
                        }
                        placeholder="Ví dụ: Môn học về các con số và hình khối"
                        className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white text-sm text-slate-900"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={handleAutoAlignKeyword}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer transition-colors"
                    >
                      <Wand2 className="w-4 h-4" />
                      <span>Tự động căn cột từ khóa</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Section C: Split Workspace — Row Editor + Live Grid Preview */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                {/* Left: Rows Editor */}
                <div className="xl:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-950">
                      Danh sách hàng ngang ({crosswordDraft.rows.length}/15)
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowBulkImport((v) => !v)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-sky-600" />
                        <span>Nhập nhanh từ văn bản</span>
                      </button>

                      <button
                        type="button"
                        disabled={crosswordDraft.rows.length >= 15}
                        onClick={addCrosswordRow}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Thêm hàng</span>
                      </button>
                    </div>
                  </div>

                  {/* Bulk Paste Helper */}
                  {showBulkImport && (
                    <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 space-y-2.5">
                      <p className="text-xs font-bold text-sky-950">
                        Dán danh sách câu hỏi và đáp án (mỗi dòng 1 hàng ngang theo cú pháp{' '}
                        <code className="bg-white px-1.5 py-0.5 rounded border border-sky-200">
                          Câu hỏi gợi ý | ĐÁP ÁN
                        </code>
                        ):
                      </p>
                      <textarea
                        rows={5}
                        value={bulkImportText}
                        onChange={(e) => setBulkImportText(e.target.value)}
                        placeholder={
                          '1. Hình có 4 góc vuông và 4 cạnh bằng nhau | HÌNH VUÔNG\n2. Kết quả của phép cộng gọi là gì? | TỔNG'
                        }
                        className="w-full px-3 py-2 rounded-xl border border-sky-300 bg-white text-xs sm:text-sm text-slate-900 font-mono"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowBulkImport(false)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          Đóng
                        </button>
                        <button
                          type="button"
                          onClick={handleApplyBulkImport}
                          className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
                        >
                          Tạo các hàng ngang
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Row Cards */}
                  <div className="space-y-2.5">
                    {crosswordDraft.rows.map((row, idx) => {
                      const letters = extractCrosswordLetters(row.answer);
                      return (
                        <div
                          key={row.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-extrabold text-sky-700 tabular-nums">
                              Hàng {idx + 1} · {letters.length} chữ cái
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveCrosswordRow(idx, -1)}
                                aria-label="Chuyển lên"
                                className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center text-slate-600 cursor-pointer"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === crosswordDraft.rows.length - 1}
                                onClick={() => moveCrosswordRow(idx, 1)}
                                aria-label="Chuyển xuống"
                                className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center text-slate-600 cursor-pointer"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={crosswordDraft.rows.length <= 2}
                                onClick={() => removeCrosswordRow(idx)}
                                aria-label="Xóa hàng"
                                className="w-7 h-7 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 disabled:opacity-40 flex items-center justify-center text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={row.clue}
                              onChange={(e) => updateCrosswordRow(idx, { clue: e.target.value })}
                              placeholder="Câu hỏi gợi ý cho hàng ngang này..."
                              className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm text-slate-900"
                            />
                            <input
                              type="text"
                              value={row.answer}
                              onChange={(e) =>
                                updateCrosswordRow(idx, { answer: e.target.value.toUpperCase() })
                              }
                              placeholder="ĐÁP ÁN"
                              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-extrabold uppercase text-slate-900 tracking-wide"
                            />
                          </div>

                          {/* Clickable Letter Chips to Pick Vertical Keyword Column */}
                          {crosswordDraft.hasVerticalKeyword && letters.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1 pt-0.5">
                              <span className="text-[11px] font-semibold text-slate-500 mr-1">
                                Ô từ khóa:
                              </span>
                              {letters.map((ch, letterIdx) => {
                                const selected = row.keywordIndex === letterIdx;
                                const displayCh = crosswordDraft.strictAccents
                                  ? ch
                                  : stripVietnameseAccents(ch);
                                return (
                                  <button
                                    key={`${row.id}_${letterIdx}`}
                                    type="button"
                                    onClick={() =>
                                      updateCrosswordRow(idx, { keywordIndex: letterIdx })
                                    }
                                    className={`w-6 h-6 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${
                                      selected
                                        ? 'bg-amber-400 text-slate-950 ring-2 ring-amber-600'
                                        : 'bg-white border border-slate-300 text-slate-700 hover:border-amber-400'
                                    }`}
                                  >
                                    {displayCh}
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

                {/* Right: Live Aligned Grid Preview */}
                <div className="xl:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3 xl:sticky xl:top-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-extrabold text-slate-950">
                      Xem trước bảng Ô chữ trực quan
                    </h4>
                    {crosswordDraft.hasVerticalKeyword &&
                      liveCrosswordGrid &&
                      liveCrosswordGrid.extractedKeywordDisplay && (
                        <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                          Cột dọc: {liveCrosswordGrid.extractedKeywordDisplay}
                        </span>
                      )}
                  </div>

                  {liveCrosswordGrid && liveCrosswordGrid.rows.length > 0 ? (
                    (() => {
                      const cols = liveCrosswordGrid.totalCols;
                      const previewCellClass =
                        cols <= 11
                          ? 'w-7 h-7 text-xs rounded-md'
                          : cols <= 15
                            ? 'w-6 h-6 text-[11px] rounded'
                            : 'w-5 h-5 text-[10px] rounded';
                      const previewGapClass = cols <= 13 ? 'gap-1' : 'gap-0.5';
                      return (
                        <div className="w-full overflow-x-auto pb-1">
                          <div className="flex flex-col gap-1.5 w-fit mx-auto">
                            {liveCrosswordGrid.rows.map((row) => (
                              <div key={row.id} className={`flex items-center ${previewGapClass}`}>
                                <span className="w-5 text-[11px] font-mono font-bold text-slate-500 text-right shrink-0 tabular-nums">
                                  {row.rowIndex + 1}
                                </span>
                                {Array.from({ length: liveCrosswordGrid.totalCols }).map(
                                  (_, colIdx) => {
                                    const letterOffset = colIdx - row.startCol;
                                    const isCell =
                                      letterOffset >= 0 &&
                                      letterOffset < row.displayLetters.length;
                                    if (!isCell) {
                                      return (
                                        <span
                                          key={colIdx}
                                          className={`${previewCellClass} shrink-0`}
                                        />
                                      );
                                    }
                                    const isKw =
                                      crosswordDraft.hasVerticalKeyword &&
                                      colIdx === liveCrosswordGrid.keywordCol;
                                    return (
                                      <span
                                        key={colIdx}
                                        className={`${previewCellClass} flex items-center justify-center font-extrabold shrink-0 border ${
                                          isKw
                                            ? 'bg-amber-300 border-amber-500 text-slate-950 shadow-xs'
                                            : 'bg-white border-slate-300 text-slate-800'
                                        }`}
                                      >
                                        {row.displayLetters[letterOffset]}
                                      </span>
                                    );
                                  },
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="py-10 text-center text-xs text-slate-500">
                      Nhập đáp án ở các hàng bên trái để xem bảng ô chữ tự động căn hàng.
                    </div>
                  )}

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Mặc định các ô chữ và cột từ khóa hàng dọc xuất <strong>IN HOA KHÔNG DẤU</strong> (ví dụ: <strong>HÌNH VUÔNG</strong> → <strong>H I N H V U O N G</strong>) để chữ cái trên cột từ khóa dọc khớp chính xác tuyệt đối.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const preview = buildCrosswordPreviewRecord(crosswordDraft);
                  if (preview) setPreviewResource(preview);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Chơi thử ngay</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={savingCrossword}
                  onClick={() => setCrosswordDraft(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={savingCrossword}
                  onClick={() => void handleSaveCrossword()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-slate-950 text-xs sm:text-sm font-extrabold cursor-pointer"
                >
                  {savingCrossword ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <CloudUpload className="w-4 h-4" />
                  )}
                  <span>{crosswordDraft.id ? 'Lưu thay đổi' : 'Đăng Game Ô chữ'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* BATCH CROSSWORD IMPORTER (MULTI-PAGE PDF OR MULTIPLE IMAGES)        */}
      {/* =================================================================== */}
      <BatchPdfCrosswordModal
        open={batchModalOpen}
        defaultSubjectId={activeSubject}
        initialFiles={batchInitialFiles}
        lessons={lessons}
        startingOrder={subjectResources.length + 1}
        onPreviewCrossword={(rec) => setPreviewResource(rec)}
        onSavedBatch={(savedCount, savedSubject) => {
          setActiveSubject(savedSubject);
          setToast({
            type: 'success',
            text: `Đã lưu hàng loạt thành công ${savedCount} Game Ô chữ lên Cloud (môn ${SUBJECT_CONFIG[savedSubject].name}).`,
          });
        }}
        onClose={() => {
          setBatchModalOpen(false);
          setBatchInitialFiles([]);
        }}
      />

      {/* =================================================================== */}
      {/* LIVE PREVIEW VIEWERS (Heyzine, YouTube Video, or Crossword)         */}
      {/* =================================================================== */}
      {previewResource &&
        (previewResource.category === 'crossword' ? (
          <CrosswordGameViewer
            resource={previewResource}
            isAdminPreview
            backLabel="Đóng xem thử"
            onClose={() => setPreviewResource(null)}
          />
        ) : previewResource.category === 'video_lesson' ? (
          <YouTubeVideoLessonViewer
            resource={previewResource}
            isAdminPreview
            backLabel="Đóng xem thử"
            onClose={() => setPreviewResource(null)}
          />
        ) : (
          <HeyzineLessonViewer
            resource={previewResource}
            isAdminPreview
            backLabel="Đóng xem thử"
            onClose={() => setPreviewResource(null)}
          />
        ))}
    </div>
  );
};
