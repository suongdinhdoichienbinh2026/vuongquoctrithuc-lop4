import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  Grid3X3,
  Headphones,
  Image as ImageIcon,
  Layers,
  Link2,
  ListOrdered,
  Lock,
  Map as MapIcon,
  RotateCcw,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Video,
  X,
  Zap,
  Calculator,
  Printer,
} from 'lucide-react';
import { useAuth } from '../../firebase/authContext';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { MockExamTimerConfig } from '../../firebase/progressService';
import {
  MathSimulationMeta,
  refreshPublishedSimulations,
  resolveLinkedLessonForSimulation,
  subscribePublishedSimulations,
} from '../../firebase/simulationService';
import {
  LearningResourceRecord,
  resolveLinkedLessonForResource,
  subscribePublishedLearningResources,
} from '../../firebase/learningResourceService';
import {
  ExamMeta,
  LessonMeta,
  PracticeMode,
  SavedSession,
  SemesterId,
  StudyMode,
  SubjectId,
  TopicMeta,
  ViolympicLevelId,
} from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import {
  buildViolympicExamLevelMap,
  buildViolympicScopedTargetId,
  getAvailableViolympicLevels,
  getViolympicLevelDef,
  getViolympicLevelFilterLabel,
  questionMatchesViolympicLevel,
  resolveViolympicExamLevel,
  ViolympicLevelFilter,
} from '../../utils/violympicLevelUtils';
import {
  ALL_RESOURCE_CATEGORY_KEYS,
  LEARNING_RESOURCE_CATEGORY_DEFS,
} from '../../utils/accessControl';
import {
  CatalogSortOption,
  computeSubjectSmartRecommendation,
  matchesVietnameseQuery,
  QuickCatalogSearchItem,
  sortCatalogEntries,
} from '../../utils/catalogSmartHelper';
import {
  isTntvExamId,
  TNTV_EXAM_DISPLAY_META,
} from '../../data/questionBank/tiengVietTntvCurriculum';
import {
  getExamCardDisplayInfo,
  organizeExamsForCatalog,
} from '../../utils/examCatalogOrganizer';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { getKingdomTheme } from '../../game/kingdomThemes';
import { GameControlPanelDialog } from '../../game/ui/GameDesignSystem';
import { useQuests } from '../../game/quests/questContext';
import { buildKingdomAdventureMap } from '../../game/quests/questEngine';
import { CrosswordGameViewer } from './CrosswordGameViewer';
import { HeyzineLessonViewer } from './HeyzineLessonViewer';
import { KingdomAdventureMap } from './KingdomAdventureMap';
import { LearningResourcesLibraryModal } from './LearningResourcesLibraryModal';
import { MathSimulationLibraryModal } from './MathSimulationLibraryModal';
import { MathSimulationViewer } from './MathSimulationViewer';
import { SubjectBannerCard } from './SubjectBannerCard';
import { YouTubeVideoLessonViewer } from './YouTubeVideoLessonViewer';
import { WorksheetPrintRequest } from '../../utils/worksheetPrintBuilder';

type CatalogTabMode = 'adventure' | PracticeMode;
type MathTrack = 'sgk' | 'iq24' | 'chon_loc';
type MathTrackFilter = 'all' | MathTrack;

const getMathTrack = (topic: TopicMeta): MathTrack => {
  if (topic.id.includes('_cd_iq')) return 'iq24';
  if (topic.id === 'toan_hk2_cd_chon_loc') return 'chon_loc';
  return 'sgk';
};

const getTopicIndexLabel = (topic: TopicMeta, idx: number): string => {
  if (topic.id === 'toan_hk2_cd_chon_loc') return 'CL';
  if (topic.id === 'lsdl_sgk_cd0') return 'MĐ';
  const cdMatch = topic.title.match(/^Chuyên đề\s+(\d+)/i);
  if (cdMatch) return `CĐ ${cdMatch[1].padStart(2, '0')}`;
  const topicMatch = topic.title.match(/^Chủ đề\s+(\d+)/i);
  if (topicMatch) return topicMatch[1].padStart(2, '0');
  return String(idx + 1).padStart(2, '0');
};

interface CatalogViewProps {
  selectedSubjectId: SubjectId;
  onChangeSubject: (subjectId: SubjectId) => void;
  selectedSemester?: 'all' | SemesterId;
  onChangeSemester?: (semester: 'all' | SemesterId) => void;
  studyMode: StudyMode;
  onChangeStudyMode: (mode: StudyMode) => void;
  mockTimerConfig: MockExamTimerConfig;
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  publishedSimulations?: MathSimulationMeta[];
  initialCatalogMode?: CatalogTabMode;
  shuffleOptions: boolean;
  onToggleShuffle: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onStartPractice: (params: {
    mode: PracticeMode;
    studyMode?: StudyMode;
    durationMinutes?: number;
    subjectId: SubjectId;
    targetId: string;
    targetTitle: string;
    questionIds: string[];
    shuffleQuestions?: boolean;
    forceShuffleOptions?: boolean;
  }) => void;
  onResumeSession: (session: SavedSession) => void;
  onOpenQuests: () => void;
  onBackToMap: () => void;
  onRequireMember?: (label: string) => void;
  onOpenPrintWorksheet?: (request: WorksheetPrintRequest) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  selectedSubjectId,
  onChangeSubject,
  selectedSemester: controlledSemester,
  onChangeSemester,
  studyMode,
  onChangeStudyMode,
  mockTimerConfig,
  sessions,
  wrongBank,
  publishedSimulations,
  initialCatalogMode,
  shuffleOptions,
  onToggleShuffle,
  onStartPractice,
  onResumeSession,
  onOpenQuests,
  onBackToMap,
  onRequireMember,
  onOpenPrintWorksheet,
}) => {
  const {
    subjects: SUBJECTS,
    questions: ALL_QUESTIONS,
    getFeatureAccess,
    getKingdomAccess,
    getResourceCategoryAccess,
    getLearningResourceAccess,
    getSubjectMetaById: getSubjectMeta,
    getExamsBySubject,
    getLessonsByTopic,
    getLessonsBySubject,
    getQuestionsByExam,
    getQuestionsByLesson,
    getQuestionsByTopic,
    getTopicsBySubject,
  } = useSharedCurriculum();
  const { canAccessApp, user, isRegisteredMember } = useAuth();
  const { hasExploredSimulation, hasCompletedLearningResource } = useGamification();
  const { evaluateQuests } = useQuests();

  const learningResourcesAccess = getFeatureAccess('learning_resources');
  const lessonsAccess = getFeatureAccess('catalog_lessons');
  const topicsAccess = getFeatureAccess('catalog_topics');
  const simulationsAccess = getFeatureAccess('simulations');
  const examsAccess = getFeatureAccess('catalog_exams');
  const mockExamAccess = getFeatureAccess('mock_exam');
  const adventureMapAccess = getFeatureAccess('adventure_map');

  // Only open a picker list when the student actively chooses Bộ đề / Chuyên đề / Bài học
  // (or arrives from a Quest targeting a specific practice mode).
  const [pickerMode, setPickerMode] = useState<PracticeMode | null>(
    initialCatalogMode && initialCatalogMode !== 'adventure' ? initialCatalogMode : null,
  );
  const [showAdventureMap, setShowAdventureMap] = useState<boolean>(
    initialCatalogMode === 'adventure',
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [quickSearchQuery, setQuickSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<CatalogSortOption>('default');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const pickerSearchInputRef = useRef<HTMLInputElement | null>(null);
  const activeSubjectTabRef = useRef<HTMLButtonElement | null>(null);
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string>('all');
  const [mathTrackFilter, setMathTrackFilter] = useState<MathTrackFilter>('all');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'todo' | 'needs_review' | 'in_progress' | 'done'
  >('all');
  const preserveTopicFilterRef = useRef<boolean>(false);
  const [localSemester, setLocalSemester] = useState<'all' | SemesterId>(
    controlledSemester ?? 'all',
  );
  const selectedSemester = controlledSemester ?? localSemester;
  const setSelectedSemester = (next: 'all' | SemesterId) => {
    setLocalSemester(next);
    onChangeSemester?.(next);
  };
  const [selectedViolympicLevel, setSelectedViolympicLevel] =
    useState<ViolympicLevelFilter>('all');
  const isViolympicSubject = selectedSubjectId === 'toan_violympic';
  const [vnExamScope, setVnExamScope] = useState<'tntv' | null>(null);
  const [vnTntvDifficultyFilter, setVnTntvDifficultyFilter] = useState<
    'all' | 'co_ban' | 'nang_cao'
  >('all');
  const [selectedExamGroupId, setSelectedExamGroupId] = useState<string>('all');
  const [collapsedExamGroupIds, setCollapsedExamGroupIds] = useState<Record<string, boolean>>({});
  const [englishLessonTab, setEnglishLessonTab] = useState<'units' | 'skills'>('units');
  const [expandedUnitIds, setExpandedUnitIds] = useState<Record<string, boolean>>({});
  const [expandedSpecialistTopicIds, setExpandedSpecialistTopicIds] = useState<
    Record<string, boolean>
  >({});
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Interactive HTML simulations for the current subject (e.g. Vương quốc Toán học)
  const [localSimulations, setLocalSimulations] = useState<MathSimulationMeta[]>([]);
  const simulations = publishedSimulations ?? localSimulations;
  const [simLibraryOpen, setSimLibraryOpen] = useState(false);
  const [activeSimulation, setActiveSimulation] = useState<MathSimulationMeta | null>(null);
  const [simOpenedFromLibrary, setSimOpenedFromLibrary] = useState(false);

  // Heyzine Lessons, Comics & Interactive Crosswords across all 4 core subjects
  const [learningResources, setLearningResources] = useState<LearningResourceRecord[]>([]);
  const [learningLibraryOpen, setLearningLibraryOpen] = useState(false);
  const [activeLearningResource, setActiveLearningResource] =
    useState<LearningResourceRecord | null>(null);
  const [learningOpenedFromLibrary, setLearningOpenedFromLibrary] = useState(false);

  useEffect(() => {
    if (!canAccessApp || publishedSimulations !== undefined) return;
    const unsub = subscribePublishedSimulations(selectedSubjectId, setLocalSimulations);
    return () => unsub();
  }, [canAccessApp, publishedSimulations, selectedSubjectId, user?.uid, isRegisteredMember]);

  useEffect(() => {
    if (!canAccessApp) return;
    const unsub = subscribePublishedLearningResources(selectedSubjectId, setLearningResources);
    return () => unsub();
  }, [canAccessApp, selectedSubjectId, user?.uid, isRegisteredMember]);

  useEffect(() => {
    setSimLibraryOpen(false);
    setActiveSimulation(null);
    setSimOpenedFromLibrary(false);
    setLearningLibraryOpen(false);
    setActiveLearningResource(null);
    setLearningOpenedFromLibrary(false);
    setVnExamScope(null);
    setVnTntvDifficultyFilter('all');
    setSelectedExamGroupId('all');
    setCollapsedExamGroupIds({});
  }, [selectedSubjectId]);

  const semesterSimulations = useMemo(
    () =>
      simulations.filter(
        (s) =>
          isViolympicSubject ||
          selectedSemester === 'all' ||
          s.semester === 'all' ||
          s.semester === selectedSemester,
      ),
    [isViolympicSubject, selectedSemester, simulations],
  );

  const exploredSimCount = useMemo(
    () => semesterSimulations.filter((s) => hasExploredSimulation(s.id)).length,
    [hasExploredSimulation, semesterSimulations],
  );

  const visibleLearningResources = useMemo(
    () => learningResources.filter((r) => getLearningResourceAccess(r) !== 'hidden'),
    [getLearningResourceAccess, learningResources],
  );

  const allowedLearningResources = useMemo(
    () => learningResources.filter((r) => getLearningResourceAccess(r) === 'allowed'),
    [getLearningResourceAccess, learningResources],
  );

  const semesterLearningResources = useMemo(
    () =>
      visibleLearningResources.filter(
        (r) =>
          isViolympicSubject ||
          selectedSemester === 'all' ||
          r.semester === 'all' ||
          r.semester === selectedSemester,
      ),
    [isViolympicSubject, selectedSemester, visibleLearningResources],
  );

  const learningStats = useMemo(() => {
    const heyzineCount = semesterLearningResources.filter(
      (r) => r.category === 'heyzine_lesson' || r.category === 'heyzine_comic',
    ).length;
    const videoCount = semesterLearningResources.filter(
      (r) => r.category === 'video_lesson',
    ).length;
    const crosswordCount = semesterLearningResources.filter(
      (r) => r.category === 'crossword',
    ).length;
    const completedCount = semesterLearningResources.filter((r) =>
      hasCompletedLearningResource(r.id),
    ).length;
    return {
      total: semesterLearningResources.length,
      heyzineCount,
      videoCount,
      crosswordCount,
      completedCount,
    };
  }, [hasCompletedLearningResource, semesterLearningResources]);

  const visibleResourceCategoriesForSubject = useMemo(
    () =>
      ALL_RESOURCE_CATEGORY_KEYS.filter(
        (cat) => getResourceCategoryAccess(cat, selectedSubjectId) !== 'hidden',
      ),
    [getResourceCategoryAccess, selectedSubjectId],
  );

  const showSimulationCard =
    selectedSubjectId === 'toan' ||
    selectedSubjectId === 'khoa_hoc' ||
    simulations.length > 0;

  const showLearningResourceCard =
    visibleResourceCategoriesForSubject.length > 0 &&
    (selectedSubjectId === 'toan' ||
      selectedSubjectId === 'toan_violympic' ||
      selectedSubjectId === 'tieng_viet' ||
      selectedSubjectId === 'tieng_anh' ||
      selectedSubjectId === 'khoa_hoc' ||
      selectedSubjectId === 'lich_su_dia_li' ||
      selectedSubjectId === 'cong_nghe' ||
      visibleLearningResources.length > 0);

  // Enforce access constraints when switching role or when Admin updates settings live
  useEffect(() => {
    if (mockExamAccess !== 'allowed' && studyMode === 'mock_exam') {
      onChangeStudyMode('practice');
    }
  }, [mockExamAccess, onChangeStudyMode, studyMode]);

  useEffect(() => {
    if (adventureMapAccess !== 'allowed' && showAdventureMap) {
      setShowAdventureMap(false);
    }
  }, [adventureMapAccess, showAdventureMap]);

  useEffect(() => {
    if (getKingdomAccess(selectedSubjectId) !== 'allowed') {
      const firstAllowed = SUBJECTS.find((s) => getKingdomAccess(s.id) === 'allowed');
      if (firstAllowed && firstAllowed.id !== selectedSubjectId) {
        onChangeSubject(firstAllowed.id);
      }
    }
  }, [SUBJECTS, getKingdomAccess, onChangeSubject, selectedSubjectId]);

  useEffect(() => {
    if (initialCatalogMode === 'adventure') {
      setShowAdventureMap(adventureMapAccess === 'allowed');
      setPickerMode(null);
    } else if (initialCatalogMode) {
      setShowAdventureMap(false);
      const modeFeatureKey =
        initialCatalogMode === 'lesson'
          ? 'catalog_lessons'
          : initialCatalogMode === 'topic'
            ? 'catalog_topics'
            : 'catalog_exams';
      setPickerMode(getFeatureAccess(modeFeatureKey) === 'allowed' ? initialCatalogMode : null);
    } else {
      setShowAdventureMap(false);
      setPickerMode(null);
    }
  }, [adventureMapAccess, getFeatureAccess, initialCatalogMode]);

  // Reset search, topic, status & semester filter when switching subject or picker category
  useEffect(() => {
    setSearchQuery('');
    setStatusFilter('all');
    setSortBy('default');
    setSelectedExamGroupId('all');
    setMobileFiltersOpen(false);
    if (preserveTopicFilterRef.current) {
      preserveTopicFilterRef.current = false;
    } else {
      setSelectedTopicFilter('all');
    }
    setExpandedUnitIds({});
  }, [selectedSubjectId, pickerMode]);

  useEffect(() => {
    if (controlledSemester === undefined) {
      setLocalSemester('all');
    }
    setSelectedViolympicLevel('all');
    setEnglishLessonTab('units');
    setMathTrackFilter('all');
    setStatusFilter('all');
    setSortBy('default');
    setQuickSearchQuery('');
    setExpandedSpecialistTopicIds({});
  }, [controlledSemester, selectedSubjectId]);

  // Keep the active subject tab centered on mobile/tablet horizontal strip
  useEffect(() => {
    activeSubjectTabRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [selectedSubjectId]);

  // Close picker modal cleanly on Escape & focus search on '/' shortcut
  useEffect(() => {
    if (!pickerMode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPickerMode(null);
        return;
      }
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        if (pickerSearchInputRef.current) {
          e.preventDefault();
          pickerSearchInputRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [pickerMode]);

  const subject = getSubjectMeta(selectedSubjectId);
  const kingdomTheme = getKingdomTheme(subject.id);

  const exams = getExamsBySubject(subject.id);
  const topics = getTopicsBySubject(subject.id);
  const subjectLessons = getLessonsBySubject(subject.id);
  const simulationByLinkedLessonId = useMemo(() => {
    const map = new Map<string, MathSimulationMeta>();
    for (const sim of simulations) {
      const matched = resolveLinkedLessonForSimulation(sim, subjectLessons);
      if (matched && !map.has(matched.id)) {
        map.set(matched.id, sim);
      }
    }
    return map;
  }, [simulations, subjectLessons]);

  const learningResourceByLinkedLessonId = useMemo(() => {
    const map = new Map<string, LearningResourceRecord>();
    for (const res of allowedLearningResources) {
      const matched = resolveLinkedLessonForResource(res, subjectLessons);
      if (matched && !map.has(matched.id)) {
        map.set(matched.id, res);
      }
    }
    return map;
  }, [allowedLearningResources, subjectLessons]);
  const subjectQuestions = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.subjectId === subject.id),
    [ALL_QUESTIONS, subject.id],
  );
  const adminDurationOverride = mockTimerConfig[subject.id];
  const isMockMode = studyMode === 'mock_exam';

  const adventureMapData = useMemo(() => {
    if (!showAdventureMap) return null;
    const { allQuests } = evaluateQuests(sessions, wrongBank);
    return buildKingdomAdventureMap({
      subjectId: subject.id,
      topics,
      lessons: subjectLessons,
      exams,
      questions: ALL_QUESTIONS,
      sessions,
      activeQuests: allQuests,
    });
  }, [
    ALL_QUESTIONS,
    evaluateQuests,
    exams,
    sessions,
    showAdventureMap,
    subject.id,
    subjectLessons,
    topics,
    wrongBank,
  ]);

  const isEnglishSubject = subject.id === 'tieng_anh';
  const isVietnameseSubject = subject.id === 'tieng_viet';
  const isMathSubject = subject.id === 'toan';
  const isHistoryGeoSubject = subject.id === 'lich_su_dia_li';

  // For English, Step 4 showcases real Mock Exams & Review sets (hiding duplicate per-unit practice packs)
  // while keeping all unit_practice IDs in EXAMS so existing student drafts still resume cleanly.
  const displayExams = useMemo(() => {
    if (!isEnglishSubject) return exams;
    return exams.filter((ex) => ex.examCategory !== 'unit_practice');
  }, [exams, isEnglishSubject]);

  const violympicExamLevelById = useMemo(
    () =>
      isViolympicSubject
        ? buildViolympicExamLevelMap(exams)
        : new Map<string, ViolympicLevelId>(),
    [exams, isViolympicSubject],
  );

  const availableViolympicLevels = useMemo(
    () => (isViolympicSubject ? getAvailableViolympicLevels(displayExams) : []),
    [displayExams, isViolympicSubject],
  );

  const violympicHasMultipleLevels = isViolympicSubject && availableViolympicLevels.length > 1;

  const getScopedQuestionsByLesson = useCallback(
    (lessonId: string) => {
      const qs = getQuestionsByLesson(lessonId);
      if (!isViolympicSubject || selectedViolympicLevel === 'all') return qs;
      return qs.filter((q) =>
        questionMatchesViolympicLevel(q, selectedViolympicLevel, violympicExamLevelById),
      );
    },
    [getQuestionsByLesson, isViolympicSubject, selectedViolympicLevel, violympicExamLevelById],
  );

  const getScopedQuestionsByTopic = useCallback(
    (topicId: string) => {
      const qs = getQuestionsByTopic(topicId);
      if (!isViolympicSubject || selectedViolympicLevel === 'all') return qs;
      return qs.filter((q) =>
        questionMatchesViolympicLevel(q, selectedViolympicLevel, violympicExamLevelById),
      );
    },
    [getQuestionsByTopic, isViolympicSubject, selectedViolympicLevel, violympicExamLevelById],
  );

  const matchesSemester = (sem?: SemesterId) => {
    if (isViolympicSubject) return true;
    if (selectedSemester === 'all') return true;
    return (sem ?? 'hk1') === selectedSemester;
  };

  const vietnameseExamBuckets = useMemo(() => {
    if (!isVietnameseSubject) return null;
    const tntv = displayExams.filter((ex) => isTntvExamId(ex.id));
    if (tntv.length === 0) return null;
    const hk1Regular = displayExams.filter(
      (ex) => !isTntvExamId(ex.id) && (ex.semester ?? 'hk1') === 'hk1',
    );
    const hk2Regular = displayExams.filter(
      (ex) => !isTntvExamId(ex.id) && ex.semester === 'hk2',
    );
    return {
      all: displayExams,
      hk1Regular,
      hk2Regular,
      tntv,
      tntvCoBanCount: tntv.filter((ex) => ex.difficulty !== 'nang_cao').length,
      tntvNangCaoCount: tntv.filter((ex) => ex.difficulty === 'nang_cao').length,
    };
  }, [displayExams, isVietnameseSubject]);

  const semesterExams = useMemo(() => {
    if (isViolympicSubject) {
      if (selectedViolympicLevel === 'all') return displayExams;
      return displayExams.filter((ex) => resolveViolympicExamLevel(ex) === selectedViolympicLevel);
    }
    if (vietnameseExamBuckets && pickerMode === 'exam') {
      if (vnExamScope === 'tntv') return vietnameseExamBuckets.tntv;
      if (selectedSemester === 'hk1') return vietnameseExamBuckets.hk1Regular;
      if (selectedSemester === 'hk2') return vietnameseExamBuckets.hk2Regular;
      return vietnameseExamBuckets.all;
    }
    return displayExams.filter((ex) => matchesSemester(ex.semester));
  }, [
    displayExams,
    isViolympicSubject,
    pickerMode,
    selectedSemester,
    selectedViolympicLevel,
    vietnameseExamBuckets,
    vnExamScope,
  ]);

  const semesterTopics = useMemo(() => {
    if (isViolympicSubject) {
      if (selectedViolympicLevel === 'all') return topics;
      return topics.filter((t) => getScopedQuestionsByTopic(t.id).length > 0);
    }
    return topics.filter((t) => matchesSemester(t.semester));
  }, [getScopedQuestionsByTopic, isViolympicSubject, selectedSemester, selectedViolympicLevel, topics]);

  const semesterLessons = useMemo(() => {
    if (isViolympicSubject) {
      if (selectedViolympicLevel === 'all') return subjectLessons;
      return subjectLessons.filter((l) => getScopedQuestionsByLesson(l.id).length > 0);
    }
    return subjectLessons.filter((l) => matchesSemester(l.semester));
  }, [
    getScopedQuestionsByLesson,
    isViolympicSubject,
    selectedSemester,
    selectedViolympicLevel,
    subjectLessons,
  ]);

  const subjectHasMultipleSemesters = useMemo(() => {
    if (isViolympicSubject) return false;
    const hasBoth = <T extends { semester?: SemesterId }>(items: T[]) => {
      let hasHk1 = false;
      let hasHk2 = false;
      for (const item of items) {
        if ((item.semester ?? 'hk1') === 'hk2') hasHk2 = true;
        else hasHk1 = true;
        if (hasHk1 && hasHk2) return true;
      }
      return false;
    };
    return hasBoth(subjectLessons) || hasBoth(topics) || hasBoth(displayExams);
  }, [displayExams, isViolympicSubject, subjectLessons, topics]);

  const englishUnitTopicsCount = useMemo(
    () =>
      isEnglishSubject
        ? semesterTopics.filter((t) => t.topicCategory === 'unit' && /^Unit\s+\d+/i.test(t.title))
            .length
        : 0,
    [isEnglishSubject, semesterTopics],
  );

  // Real subject completion progress — synchronized with selectedSemester or Violympic competition level
  const playableTargetIds = useMemo(() => {
    const ids = new Set<string>();
    for (const exam of semesterExams) ids.add(exam.id);
    for (const topic of semesterTopics) {
      const topicLessons = semesterLessons.filter((l) => l.topicId === topic.id);
      if (topicLessons.length > 0) {
        for (const lesson of topicLessons) {
          ids.add(
            isViolympicSubject
              ? buildViolympicScopedTargetId(lesson.id, selectedViolympicLevel)
              : lesson.id,
          );
        }
      } else {
        ids.add(
          isViolympicSubject
            ? buildViolympicScopedTargetId(topic.id, selectedViolympicLevel)
            : topic.id,
        );
      }
    }
    return ids;
  }, [isViolympicSubject, selectedViolympicLevel, semesterExams, semesterLessons, semesterTopics]);

  const isTargetInActiveScope = useCallback(
    (targetId: string) => {
      if (isViolympicSubject) {
        if (selectedViolympicLevel === 'all') return true;
        return (
          playableTargetIds.has(targetId) ||
          semesterTopics.some(
            (t) => buildViolympicScopedTargetId(t.id, selectedViolympicLevel) === targetId,
          )
        );
      }
      return selectedSemester === 'all' || playableTargetIds.has(targetId);
    },
    [
      isViolympicSubject,
      playableTargetIds,
      selectedSemester,
      selectedViolympicLevel,
      semesterTopics,
    ],
  );

  const semesterQuestionsCount = useMemo(() => {
    if (isViolympicSubject) {
      if (selectedViolympicLevel === 'all') return subjectQuestions.length;
      return subjectQuestions.filter((q) =>
        questionMatchesViolympicLevel(q, selectedViolympicLevel, violympicExamLevelById),
      ).length;
    }
    if (selectedSemester === 'all') return subjectQuestions.length;
    const ids = new Set<string>();
    for (const l of semesterLessons) {
      for (const q of getQuestionsByLesson(l.id)) ids.add(q.id);
    }
    for (const t of semesterTopics) {
      for (const q of getQuestionsByTopic(t.id)) ids.add(q.id);
    }
    for (const ex of semesterExams) {
      for (const q of getQuestionsByExam(ex.id)) ids.add(q.id);
    }
    return ids.size;
  }, [
    getQuestionsByExam,
    getQuestionsByLesson,
    getQuestionsByTopic,
    isViolympicSubject,
    selectedSemester,
    selectedViolympicLevel,
    semesterExams,
    semesterLessons,
    semesterTopics,
    subjectQuestions,
    violympicExamLevelById,
  ]);

  const subjCompleted = useMemo(
    () =>
      sessions.filter(
        (s) =>
          s.status === 'completed' &&
          s.subjectId === subject.id &&
          isTargetInActiveScope(s.targetId),
      ),
    [isTargetInActiveScope, sessions, subject.id],
  );

  const uniqueCompletedTargets = new Set(
    subjCompleted.filter((s) => playableTargetIds.has(s.targetId)).map((s) => s.targetId),
  ).size;
  const totalSubjectTargets = playableTargetIds.size;
  const subjectProgressPercent =
    totalSubjectTargets > 0
      ? Math.min(100, Math.round((uniqueCompletedTargets / totalSubjectTargets) * 100))
      : 0;

  // Latest in-progress draft for the currently selected subject (synchronized with active scope)
  const latestSubjectDraft = useMemo(() => {
    const drafts = sessions
      .filter(
        (s) =>
          s.status === 'in_progress' &&
          s.subjectId === subject.id &&
          isTargetInActiveScope(s.targetId),
      )
      .sort((a, b) => b.updatedAtIso.localeCompare(a.updatedAtIso));
    return drafts[0] ?? null;
  }, [isTargetInActiveScope, sessions, subject.id]);

  const findDraftForTarget = (
    mode: PracticeMode,
    targetId: string,
    overrideMode?: StudyMode,
  ) => {
    const targetMode = overrideMode ?? studyMode;
    return sessions.find(
      (s) =>
        s.status === 'in_progress' &&
        s.mode === mode &&
        s.targetId === targetId &&
        (s.studyMode ?? 'practice') === targetMode,
    );
  };

  const findBestCompleted = (
    mode: PracticeMode,
    targetId: string,
    overrideMode?: StudyMode,
  ) => {
    const targetMode = overrideMode ?? studyMode;
    const matches = sessions.filter(
      (s) =>
        s.status === 'completed' &&
        s.mode === mode &&
        s.targetId === targetId &&
        (s.studyMode ?? 'practice') === targetMode,
    );
    if (matches.length === 0) return null;
    return matches.reduce((best, cur) =>
      cur.accuracyPercent > best.accuracyPercent ? cur : best,
    );
  };

  const activeWrongTargetSets = useMemo(() => {
    const topicIds = new Set<string>();
    const lessonIds = new Set<string>();
    for (const rec of Object.values(wrongBank)) {
      if (rec.subjectId !== subject.id || rec.status !== 'needs_review') continue;
      if (rec.topicId) topicIds.add(rec.topicId);
      if (rec.lessonId) lessonIds.add(rec.lessonId);
    }
    return { topicIds, lessonIds };
  }, [subject.id, wrongBank]);

  const matchesStatusFilter = useCallback(
    (
      mode: PracticeMode,
      targetId: string,
      filter: 'all' | 'todo' | 'needs_review' | 'in_progress' | 'done',
    ): boolean => {
      if (filter === 'all') return true;
      const draft = sessions.find(
        (s) =>
          s.status === 'in_progress' &&
          s.mode === mode &&
          s.targetId === targetId &&
          (s.studyMode ?? 'practice') === studyMode,
      );
      const completedMatches = sessions.filter(
        (s) =>
          s.status === 'completed' &&
          s.mode === mode &&
          s.targetId === targetId &&
          (s.studyMode ?? 'practice') === studyMode,
      );
      const best =
        completedMatches.length > 0
          ? completedMatches.reduce((acc, cur) =>
              cur.accuracyPercent > acc.accuracyPercent ? cur : acc,
            )
          : null;
      const hasActiveWrong =
        (mode === 'lesson' && activeWrongTargetSets.lessonIds.has(targetId)) ||
        (mode === 'topic' && activeWrongTargetSets.topicIds.has(targetId));

      if (filter === 'in_progress') return Boolean(draft);
      if (filter === 'needs_review') {
        return (best !== null && best.accuracyPercent < 80) || hasActiveWrong;
      }
      if (filter === 'done') {
        return best !== null && best.accuracyPercent >= 80 && !hasActiveWrong;
      }
      return !draft && !best;
    },
    [activeWrongTargetSets, sessions, studyMode],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const preStatusFilteredExams = useMemo(() => {
    const isTntvScopeActive = Boolean(vietnameseExamBuckets && pickerMode === 'exam' && vnExamScope === 'tntv');
    return semesterExams.filter((exam) => {
      if (isTntvScopeActive && vnTntvDifficultyFilter !== 'all') {
        const isAdv = exam.difficulty === 'nang_cao';
        if (vnTntvDifficultyFilter === 'nang_cao' && !isAdv) return false;
        if (vnTntvDifficultyFilter === 'co_ban' && isAdv) return false;
      }
      if (!normalizedQuery) return true;
      const tntvMeta = TNTV_EXAM_DISPLAY_META[exam.id];
      return (
        matchesVietnameseQuery(exam.title, searchQuery) ||
        matchesVietnameseQuery(exam.code, searchQuery) ||
        matchesVietnameseQuery(exam.description, searchQuery) ||
        matchesVietnameseQuery(tntvMeta?.shortTitle, searchQuery)
      );
    });
  }, [
    normalizedQuery,
    pickerMode,
    searchQuery,
    semesterExams,
    vietnameseExamBuckets,
    vnExamScope,
    vnTntvDifficultyFilter,
  ]);

  const filteredExams = useMemo(() => {
    const base =
      statusFilter === 'all'
        ? preStatusFilteredExams
        : preStatusFilteredExams.filter((exam) =>
            matchesStatusFilter('exam', exam.id, statusFilter),
          );
    return sortCatalogEntries(base, sortBy, (exam) => {
      const rowMode: StudyMode = exam.defaultStudyMode === 'mock_exam' ? 'mock_exam' : studyMode;
      const draft = findDraftForTarget('exam', exam.id, rowMode);
      const best = findBestCompleted('exam', exam.id, rowMode);
      return {
        hasDraft: Boolean(draft),
        needsReview: best !== null && best.accuracyPercent < 80,
        isDone: best !== null && best.accuracyPercent >= 80,
        questionCount: getQuestionsByExam(exam.id).length,
      };
    });
  }, [
    getQuestionsByExam,
    matchesStatusFilter,
    preStatusFilteredExams,
    sessions,
    sortBy,
    statusFilter,
    studyMode,
  ]);

  const mathTrackSummary = useMemo(() => {
    if (!isMathSubject) return null;
    const topicCounts: Record<MathTrack, number> = { sgk: 0, iq24: 0, chon_loc: 0 };
    const lessonCounts: Record<MathTrack, number> = { sgk: 0, iq24: 0, chon_loc: 0 };
    for (const topic of semesterTopics) {
      const track = getMathTrack(topic);
      topicCounts[track] += 1;
      const lessonsInSem = getLessonsByTopic(topic.id).filter((lesson) =>
        matchesSemester(lesson.semester ?? topic.semester),
      ).length;
      lessonCounts[track] += lessonsInSem;
    }
    const activeTracks = (['sgk', 'iq24', 'chon_loc'] as const).filter(
      (track) => topicCounts[track] > 0,
    );
    return {
      hasMultipleTracks: activeTracks.length > 1,
      topicCounts,
      lessonCounts,
      totalTopics: semesterTopics.length,
      totalLessons: lessonCounts.sgk + lessonCounts.iq24 + lessonCounts.chon_loc,
    };
  }, [getLessonsByTopic, isMathSubject, selectedSemester, semesterTopics]);

  const effectiveMathTrackFilter: MathTrackFilter =
    isMathSubject && mathTrackSummary?.hasMultipleTracks ? mathTrackFilter : 'all';

  const openTopicLessons = (topicId: string) => {
    audioManager.play('click');
    preserveTopicFilterRef.current = true;
    setMathTrackFilter('all');
    setStatusFilter('all');
    setSelectedTopicFilter(topicId);
    setExpandedSpecialistTopicIds((prev) => ({ ...prev, [topicId]: true }));
    setPickerMode('lesson');
  };

  const preStatusFilteredTopics = useMemo(() => {
    return semesterTopics.filter((topic) => {
      if (effectiveMathTrackFilter !== 'all' && getMathTrack(topic) !== effectiveMathTrackFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        matchesVietnameseQuery(topic.title, searchQuery) ||
        matchesVietnameseQuery(topic.description, searchQuery)
      );
    });
  }, [effectiveMathTrackFilter, normalizedQuery, searchQuery, semesterTopics]);

  const filteredTopics = useMemo(() => {
    const base =
      statusFilter === 'all'
        ? preStatusFilteredTopics
        : preStatusFilteredTopics.filter((topic) =>
            matchesStatusFilter('topic', topic.id, statusFilter),
          );
    return sortCatalogEntries(base, sortBy, (topic) => {
      const scopedId = isViolympicSubject
        ? buildViolympicScopedTargetId(topic.id, selectedViolympicLevel)
        : topic.id;
      const draft = findDraftForTarget('topic', scopedId);
      const best = findBestCompleted('topic', scopedId);
      const hasWrong = activeWrongTargetSets.topicIds.has(topic.id);
      return {
        hasDraft: Boolean(draft),
        needsReview: (best !== null && best.accuracyPercent < 80) || hasWrong,
        isDone: best !== null && best.accuracyPercent >= 80 && !hasWrong,
        questionCount: getScopedQuestionsByTopic(topic.id).length,
      };
    });
  }, [
    activeWrongTargetSets.topicIds,
    getScopedQuestionsByTopic,
    isViolympicSubject,
    matchesStatusFilter,
    preStatusFilteredTopics,
    selectedViolympicLevel,
    sessions,
    sortBy,
    statusFilter,
    studyMode,
  ]);

  // Independent of searchQuery so the Option A topic dropdown never disappears while typing
  const topicDropdownOptions = useMemo(() => {
    if (isEnglishSubject) return [];
    return semesterTopics
      .filter(
        (topic) =>
          effectiveMathTrackFilter === 'all' || getMathTrack(topic) === effectiveMathTrackFilter,
      )
      .map((topic) => {
        const count = getLessonsByTopic(topic.id).filter((lesson) =>
          isViolympicSubject
            ? selectedViolympicLevel === 'all' || getScopedQuestionsByLesson(lesson.id).length > 0
            : matchesSemester(lesson.semester ?? topic.semester),
        ).length;
        return { topic, count };
      })
      .filter((item) => item.count > 0);
  }, [
    effectiveMathTrackFilter,
    getLessonsByTopic,
    getScopedQuestionsByLesson,
    isEnglishSubject,
    isViolympicSubject,
    selectedSemester,
    selectedViolympicLevel,
    semesterTopics,
  ]);

  const preStatusLessonGroups = useMemo(() => {
    const targetTopics = isEnglishSubject
      ? semesterTopics.filter((t) =>
          englishLessonTab === 'units' ? t.topicCategory === 'unit' : t.topicCategory !== 'unit',
        )
      : selectedTopicFilter === 'all'
        ? semesterTopics.filter(
            (t) =>
              effectiveMathTrackFilter === 'all' || getMathTrack(t) === effectiveMathTrackFilter,
          )
        : semesterTopics.filter((t) => t.id === selectedTopicFilter);

    return targetTopics
      .map((topic) => {
        const lessons = getLessonsByTopic(topic.id).filter((lesson) => {
          if (isViolympicSubject) {
            if (
              selectedViolympicLevel !== 'all' &&
              getScopedQuestionsByLesson(lesson.id).length === 0
            ) {
              return false;
            }
          } else if (!matchesSemester(lesson.semester ?? topic.semester)) {
            return false;
          }
          if (!normalizedQuery) return true;
          return (
            matchesVietnameseQuery(lesson.title, searchQuery) ||
            matchesVietnameseQuery(lesson.summary, searchQuery) ||
            matchesVietnameseQuery(topic.title, searchQuery)
          );
        });
        return { topic, lessons };
      })
      .filter((group) => group.lessons.length > 0);
  }, [
    effectiveMathTrackFilter,
    englishLessonTab,
    getLessonsByTopic,
    getScopedQuestionsByLesson,
    isEnglishSubject,
    isViolympicSubject,
    normalizedQuery,
    searchQuery,
    selectedSemester,
    selectedTopicFilter,
    selectedViolympicLevel,
    semesterTopics,
  ]);

  const filteredLessonGroups = useMemo(() => {
    const statusFiltered =
      statusFilter === 'all'
        ? preStatusLessonGroups
        : preStatusLessonGroups
            .map((group) => ({
              topic: group.topic,
              lessons: group.lessons.filter((lesson) =>
                matchesStatusFilter('lesson', lesson.id, statusFilter),
              ),
            }))
            .filter((group) => group.lessons.length > 0);

    if (sortBy === 'default') return statusFiltered;

    return statusFiltered.map((group) => ({
      topic: group.topic,
      lessons: sortCatalogEntries(group.lessons, sortBy, (lesson) => {
        const scopedId = isViolympicSubject
          ? buildViolympicScopedTargetId(lesson.id, selectedViolympicLevel)
          : lesson.id;
        const draft = findDraftForTarget('lesson', scopedId);
        const best = findBestCompleted('lesson', scopedId);
        const hasWrong = activeWrongTargetSets.lessonIds.has(lesson.id);
        return {
          hasDraft: Boolean(draft),
          needsReview: (best !== null && best.accuracyPercent < 80) || hasWrong,
          isDone: best !== null && best.accuracyPercent >= 80 && !hasWrong,
          questionCount: getScopedQuestionsByLesson(lesson.id).length,
        };
      }),
    }));
  }, [
    activeWrongTargetSets.lessonIds,
    getScopedQuestionsByLesson,
    isViolympicSubject,
    matchesStatusFilter,
    preStatusLessonGroups,
    selectedViolympicLevel,
    sessions,
    sortBy,
    statusFilter,
    studyMode,
  ]);

  const statusFilterCounts = useMemo(() => {
    const counts = { all: 0, todo: 0, needs_review: 0, in_progress: 0, done: 0 };
    if (!pickerMode) return counts;
    const ids: string[] =
      pickerMode === 'exam'
        ? preStatusFilteredExams.map((e) => e.id)
        : pickerMode === 'topic'
          ? preStatusFilteredTopics.map((t) => t.id)
          : preStatusLessonGroups.flatMap((g) => g.lessons.map((l) => l.id));
    counts.all = ids.length;
    for (const id of ids) {
      if (matchesStatusFilter(pickerMode, id, 'todo')) counts.todo += 1;
      if (matchesStatusFilter(pickerMode, id, 'needs_review')) counts.needs_review += 1;
      if (matchesStatusFilter(pickerMode, id, 'in_progress')) counts.in_progress += 1;
      if (matchesStatusFilter(pickerMode, id, 'done')) counts.done += 1;
    }
    return counts;
  }, [
    matchesStatusFilter,
    pickerMode,
    preStatusFilteredExams,
    preStatusFilteredTopics,
    preStatusLessonGroups,
  ]);

  const totalFilteredLessons = useMemo(
    () => filteredLessonGroups.reduce((sum, g) => sum + g.lessons.length, 0),
    [filteredLessonGroups],
  );

  const scopedDropdownLessonsTotal = useMemo(
    () => topicDropdownOptions.reduce((sum, item) => sum + item.count, 0),
    [topicDropdownOptions],
  );

  const scopedLessonsTotalInModal = useMemo(() => {
    if (!isEnglishSubject) return semesterLessons.length;
    return semesterTopics
      .filter((t) =>
        englishLessonTab === 'units' ? t.topicCategory === 'unit' : t.topicCategory !== 'unit',
      )
      .reduce(
        (sum, t) =>
          sum +
          getLessonsByTopic(t.id).filter((l) => matchesSemester(l.semester ?? t.semester)).length,
        0,
      );
  }, [
    englishLessonTab,
    getLessonsByTopic,
    isEnglishSubject,
    selectedSemester,
    semesterLessons.length,
    semesterTopics,
  ]);

  const semesterCounts = useMemo(() => {
    if (isViolympicSubject) return null;
    if (pickerMode === 'exam') {
      if (vietnameseExamBuckets) {
        return {
          all: vietnameseExamBuckets.all.length,
          hk1: vietnameseExamBuckets.hk1Regular.length,
          hk2: vietnameseExamBuckets.hk2Regular.length,
          tntv: vietnameseExamBuckets.tntv.length,
        };
      }
      const hk1 = displayExams.filter((e) => (e.semester ?? 'hk1') === 'hk1').length;
      const hk2 = displayExams.filter((e) => e.semester === 'hk2').length;
      if (hk1 === 0 || hk2 === 0) return null;
      return { all: displayExams.length, hk1, hk2, tntv: 0 };
    }
    if (pickerMode === 'topic') {
      const hk1 = topics.filter((t) => (t.semester ?? 'hk1') === 'hk1').length;
      const hk2 = topics.filter((t) => t.semester === 'hk2').length;
      if (hk1 === 0 || hk2 === 0) return null;
      return { all: topics.length, hk1, hk2, tntv: 0 };
    }
    const scopedTopics = isEnglishSubject
      ? topics.filter((t) =>
          englishLessonTab === 'units' ? t.topicCategory === 'unit' : t.topicCategory !== 'unit',
        )
      : topics;
    const countForSem = (sem?: SemesterId) =>
      scopedTopics.reduce(
        (sum, t) =>
          sum +
          getLessonsByTopic(t.id).filter(
            (lesson) => !sem || (lesson.semester ?? t.semester ?? 'hk1') === sem,
          ).length,
        0,
      );
    const hk1 = countForSem('hk1');
    const hk2 = countForSem('hk2');
    if (hk1 === 0 || hk2 === 0) return null;
    return { all: countForSem(), hk1, hk2, tntv: 0 };
  }, [
    displayExams,
    englishLessonTab,
    getLessonsByTopic,
    isEnglishSubject,
    isViolympicSubject,
    pickerMode,
    topics,
    vietnameseExamBuckets,
  ]);

  const violympicLevelCounts = useMemo(() => {
    if (!isViolympicSubject || !violympicHasMultipleLevels) return null;
    if (pickerMode === 'exam') {
      const items = availableViolympicLevels.map((def) => ({
        id: def.id,
        label: def.shortLabel,
        count: displayExams.filter((e) => resolveViolympicExamLevel(e) === def.id).length,
      }));
      return { all: displayExams.length, items };
    }
    if (pickerMode === 'topic') {
      const items = availableViolympicLevels.map((def) => ({
        id: def.id,
        label: def.shortLabel,
        count: topics.filter((t) =>
          getQuestionsByTopic(t.id).some((q) =>
            questionMatchesViolympicLevel(q, def.id, violympicExamLevelById),
          ),
        ).length,
      }));
      return { all: topics.length, items };
    }
    const items = availableViolympicLevels.map((def) => ({
      id: def.id,
      label: def.shortLabel,
      count: subjectLessons.filter((l) =>
        getQuestionsByLesson(l.id).some((q) =>
          questionMatchesViolympicLevel(q, def.id, violympicExamLevelById),
        ),
      ).length,
    }));
    return { all: subjectLessons.length, items };
  }, [
    availableViolympicLevels,
    displayExams,
    getQuestionsByLesson,
    getQuestionsByTopic,
    isViolympicSubject,
    pickerMode,
    subjectLessons,
    topics,
    violympicExamLevelById,
    violympicHasMultipleLevels,
  ]);

  const openPicker = (mode: PracticeMode) => {
    audioManager.play('click');
    setShowAdventureMap(false);
    setPickerMode(mode);
  };

  const launchItem = (params: {
    mode: PracticeMode;
    durationMinutes: number;
    targetId: string;
    targetTitle: string;
    questionIds: string[];
    draft: SavedSession | undefined;
    best: SavedSession | null;
    forceFresh?: boolean;
    overrideStudyMode?: StudyMode;
  }) => {
    if (params.questionIds.length === 0) return;
    const effectiveMode = params.overrideStudyMode ?? studyMode;
    audioManager.play('portal');
    setPickerMode(null);
    if (params.draft && !params.forceFresh) {
      onResumeSession(params.draft);
      return;
    }
    if (params.overrideStudyMode && params.overrideStudyMode !== studyMode) {
      onChangeStudyMode(params.overrideStudyMode);
    }
    onStartPractice({
      mode: params.mode,
      studyMode: effectiveMode,
      durationMinutes: params.durationMinutes,
      subjectId: subject.id,
      targetId: params.targetId,
      targetTitle: `${subject.name} — ${params.targetTitle}`,
      questionIds: params.questionIds,
      shuffleQuestions: Boolean(params.draft || params.best),
      forceShuffleOptions: Boolean(params.draft || params.best),
    });
  };

  const renderEmptyIslandState = (scopeLabel: string) => {
    const isEnglish = subject.id === 'tieng_anh';
    const isViolympic = subject.id === 'toan_violympic';

    const capabilities = isEnglish
      ? [
          {
            icon: Headphones,
            title: 'Bài nghe hiểu',
            desc: 'Trình phát âm thanh chuẩn, hỗ trợ nghe lại và chỉnh tốc độ chậm 0.8x.',
          },
          {
            icon: ListOrdered,
            title: 'Sắp xếp câu',
            desc: 'Bấm chọn từng thẻ từ để ghép câu tiếng Anh hoàn chỉnh và tự động chấm.',
          },
          {
            icon: Link2,
            title: 'Nối từ / Ghép cặp',
            desc: 'Nối từ tiếng Anh với nghĩa tiếng Việt hoặc nối từ với hình ảnh minh họa.',
          },
          {
            icon: ImageIcon,
            title: 'Nhìn tranh chọn đáp án',
            desc: 'Hỗ trợ hình minh họa đề bài và đáp án trắc nghiệm bằng hình ảnh A/B/C/D.',
          },
        ]
      : isViolympic
        ? [
            {
              icon: Calculator,
              title: 'Tính nhanh & Mẹo giải',
              desc: 'Hỗ trợ bài toán tính thuận tiện, điền kết quả và đặt tính cột thẳng hàng.',
            },
            {
              icon: Compass,
              title: 'Tư duy logic & Hình học',
              desc: 'Hiển thị hình vẽ toán học chính xác theo số đo và dãy số quy luật.',
            },
            {
              icon: Trophy,
              title: 'Đấu trường bấm giờ',
              desc: 'Chế độ thi thử đếm ngược, đánh dấu câu xem lại và chấm điểm tự động.',
            },
            {
              icon: Sparkles,
              title: 'Lời giải 3 bước',
              desc: 'Gợi ý từng bước sau khi học sinh làm bài, kèm hướng dẫn chấm chi tiết.',
            },
          ]
        : [];

    return (
      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-5 text-center sm:text-left">
        <div className="space-y-2">
          <p className={`text-sm font-bold ${subject.accentTextClass}`}>
            {kingdomTheme.kingdomVietnamese}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
            Chưa có {scopeLabel} nào cho môn {subject.name}
          </h3>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Nội dung môn {subject.name} đang được Admin Đội chiến binh cập nhật thêm. Em có thể chọn môn khác để luyện tập ngay nhé.
          </p>
        </div>

        {capabilities.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 flex items-start gap-3 text-left"
                >
                  <div
                    className={`w-9 h-9 rounded-lg ${subject.accentBgClass} text-white flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-extrabold text-slate-950">
                      {cap.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  type LearningPathCardTone = 'emerald' | 'subject' | 'indigo' | 'teal' | 'exam';

  interface LearningPathCardItem {
    id: string;
    shortFlowLabel: string;
    title: string;
    countLabel: string;
    progressLabel?: string;
    description: string;
    ctaLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    tone: LearningPathCardTone;
    disabled: boolean;
    locked?: boolean;
    isHighlightedExam?: boolean;
    onClick: () => void;
  }

  const learningPathCards: LearningPathCardItem[] = [];

  if (showLearningResourceCard && learningResourcesAccess !== 'hidden') {
    const isLocked = learningResourcesAccess === 'locked_member_only';
    const summaryParts: string[] = [];
    if (learningStats.heyzineCount > 0) summaryParts.push(`${learningStats.heyzineCount} bài`);
    if (learningStats.videoCount > 0) summaryParts.push(`${learningStats.videoCount} video`);
    if (learningStats.crosswordCount > 0) summaryParts.push(`${learningStats.crosswordCount} ô chữ`);
    const summaryText = summaryParts.length > 0 ? summaryParts.join(' · ') : 'Sẵn sàng';

    const availableLabels: string[] = [];
    if (learningStats.heyzineCount > 0) availableLabels.push('bài học lý thuyết & truyện tranh');
    if (learningStats.videoCount > 0) availableLabels.push('video bài giảng');
    if (learningStats.crosswordCount > 0) availableLabels.push('game ô chữ tương tác');

    const visibleCategoryLabels = LEARNING_RESOURCE_CATEGORY_DEFS.filter((def) =>
      visibleResourceCategoriesForSubject.includes(def.key),
    ).map((def) => def.label.toLowerCase());

    const dynamicDescription =
      learningStats.total > 0 && availableLabels.length > 0
        ? learningStats.crosswordCount === learningStats.total
          ? `Chơi ${learningStats.crosswordCount} game ô chữ từ vựng tương tác theo từng bài học và nhận thưởng XP.`
          : `Khám phá ${availableLabels.join(', ')} nhận thưởng XP.`
        : visibleCategoryLabels.length > 0
          ? `Khám phá ${visibleCategoryLabels.join(', ')} nhận thưởng XP.`
          : 'Xem học liệu trực quan sinh động và nhận thưởng XP.';

    const singleCategoryDef =
      visibleResourceCategoriesForSubject.length === 1
        ? LEARNING_RESOURCE_CATEGORY_DEFS.find(
            (def) => def.key === visibleResourceCategoriesForSubject[0],
          )
        : null;

    learningPathCards.push({
      id: 'learning_resources',
      shortFlowLabel: singleCategoryDef ? singleCategoryDef.label : 'Học liệu trực quan',
      title: singleCategoryDef ? singleCategoryDef.label : 'Học liệu trực quan',
      countLabel: summaryText,
      progressLabel:
        learningStats.total > 0
          ? `Đã xong ${learningStats.completedCount}/${learningStats.total}`
          : undefined,
      description: dynamicDescription,
      ctaLabel: singleCategoryDef ? `Mở ${singleCategoryDef.label}` : 'Mở thư viện học liệu',
      icon: BookMarked,
      tone: 'emerald',
      disabled: false,
      locked: isLocked,
      onClick: () => {
        audioManager.play('click');
        if (isLocked) {
          onRequireMember?.(singleCategoryDef ? singleCategoryDef.label : 'Học liệu trực quan');
          return;
        }
        setLearningLibraryOpen(true);
      },
    });
  }

  const activeViolympicLevelLabel = getViolympicLevelFilterLabel(selectedViolympicLevel);
  const activeSemesterLabel =
    selectedSemester === 'hk1'
      ? 'Học kì 1'
      : selectedSemester === 'hk2'
        ? 'Học kì 2'
        : 'Cả năm';
  const activeScopeLabel = isViolympicSubject ? activeViolympicLevelLabel : activeSemesterLabel;

  if (lessonsAccess !== 'hidden') {
    const isLocked = lessonsAccess === 'locked_member_only';
    learningPathCards.push({
      id: 'lesson',
      shortFlowLabel: 'Bài tập theo Bài học',
      title: 'Bài tập theo Bài học',
      countLabel:
        semesterLessons.length > 0
          ? isEnglishSubject && englishUnitTopicsCount > 0
            ? `${englishUnitTopicsCount} Unit · ${semesterLessons.length} phần`
            : `${semesterLessons.length} bài học`
          : 'Đang cập nhật',
      description: isEnglishSubject
        ? selectedSemester === 'hk1'
          ? 'Học kì 1 (Units 1–10), mở từng Unit luyện đủ 5 kỹ năng.'
          : selectedSemester === 'hk2'
            ? 'Học kì 2 (Units 11–20), mở từng Unit luyện đủ 5 kỹ năng.'
            : 'Units 1–20 chia rõ theo học kì, luyện đủ 5 kỹ năng.'
        : isViolympicSubject
          ? selectedViolympicLevel === 'all'
            ? 'Chọn đúng dạng bài trọng tâm xuyên suốt các cấp thi.'
            : `Luyện các dạng bài trọng tâm thuộc ${activeViolympicLevelLabel}.`
          : 'Luyện tập bám sát từng bài học để nắm chắc từng phần kiến thức.',
      ctaLabel: 'Chọn bài học',
      icon: BookOpen,
      tone: 'subject',
      disabled: !isLocked && subjectLessons.length === 0,
      locked: isLocked,
      onClick: () => {
        if (isLocked) {
          audioManager.play('click');
          onRequireMember?.('Bài tập theo từng Bài học');
          return;
        }
        openPicker('lesson');
      },
    });
  }

  if (topicsAccess !== 'hidden') {
    const isLocked = topicsAccess === 'locked_member_only';
    learningPathCards.push({
      id: 'topic',
      shortFlowLabel: 'Bài tập theo Chuyên đề',
      title: 'Bài tập theo Chuyên đề',
      countLabel: semesterTopics.length > 0 ? `${semesterTopics.length} chuyên đề` : 'Đang cập nhật',
      description: isEnglishSubject
        ? 'Ôn tập trung theo kỹ năng (Nghe hiểu, Xem giờ, Sắp xếp câu...) hoặc trọn bộ từng Unit.'
        : isViolympicSubject
          ? selectedViolympicLevel === 'all'
            ? 'Ôn tổng hợp các chuyên đề tư duy theo từng mảng kiến thức.'
            : `Ôn tổng hợp các chuyên đề thuộc ${activeViolympicLevelLabel}.`
          : 'Ôn tổng hợp câu hỏi trọng tâm theo từng chủ đề của môn học.',
      ctaLabel: 'Chọn chuyên đề',
      icon: Layers,
      tone: 'subject',
      disabled: !isLocked && topics.length === 0,
      locked: isLocked,
      onClick: () => {
        if (isLocked) {
          audioManager.play('click');
          onRequireMember?.('Bài tập theo Chuyên đề');
          return;
        }
        openPicker('topic');
      },
    });
  }

  if (showSimulationCard && simulationsAccess !== 'hidden') {
    const isLocked = simulationsAccess === 'locked_member_only';
    const isScienceSim = selectedSubjectId === 'khoa_hoc';
    learningPathCards.push({
      id: 'simulations',
      shortFlowLabel: 'Xưởng Mô phỏng trực quan',
      title: 'Xưởng Mô phỏng trực quan',
      countLabel: `${semesterSimulations.length} bài mô phỏng`,
      progressLabel:
        semesterSimulations.length > 0
          ? `Đã xem ${exploredSimCount}/${semesterSimulations.length}`
          : undefined,
      description: isScienceSim
        ? 'Thí nghiệm ảo trực quan từng bài Khoa học, trò chơi & phiếu A4.'
        : 'Mô phỏng tương tác từng bài học, chơi thử thách & in phiếu A4.',
      ctaLabel: 'Mở Xưởng mô phỏng',
      icon: FlaskConical,
      tone: isScienceSim ? 'teal' : 'indigo',
      disabled: false,
      locked: isLocked,
      onClick: () => {
        audioManager.play('click');
        if (isLocked) {
          onRequireMember?.('Xưởng Mô phỏng trực quan');
          return;
        }
        setSimLibraryOpen(true);
      },
    });
  }

  if (examsAccess !== 'hidden') {
    const isLocked = examsAccess === 'locked_member_only';
    learningPathCards.push({
      id: 'exam',
      shortFlowLabel: 'Bộ đề tổng hợp',
      title: 'Bộ đề ôn tập tổng hợp',
      countLabel: semesterExams.length > 0 ? `${semesterExams.length} bộ đề` : 'Đang cập nhật',
      description: isEnglishSubject
        ? selectedSemester === 'hk1'
          ? '5 đề thi thử 40 phút có bài nghe (HK1) và bộ Tổng ôn Review 1–2.'
          : selectedSemester === 'hk2'
            ? '5 đề thi thử 40 phút có bài nghe (HK2) và bộ Tổng ôn Review 3–4.'
            : '10 đề thi thử 40 phút có bài nghe và bộ Tổng ôn Review 1–4.'
        : isViolympicSubject
          ? selectedViolympicLevel === 'all'
            ? 'Làm trọn bộ đề thi Violympic phân theo từng cấp thi.'
            : `Làm trọn bộ đề thi Violympic thuộc ${activeViolympicLevelLabel}.`
          : isVietnameseSubject && vietnameseExamBuckets
            ? 'Bộ đề kiểm tra định kì (HK1, HK2) và 12 đề Trạng Nguyên Tiếng Việt.'
            : isHistoryGeoSubject
              ? selectedSemester === 'hk1'
                ? '10 bộ đề ôn tập tổng hợp và 11 đề kiểm tra theo bài học (HK1).'
                : selectedSemester === 'hk2'
                  ? '54 bài kiểm tra Bài 15–23 (mỗi bài 6 đề chuẩn Học kì 2).'
                  : '54 bài kiểm tra Bài 15–23 (HK2), 10 đề tổng hợp và 11 đề kiểm tra theo bài (HK1).'
              : 'Làm trọn vẹn các bộ đề ôn tập và kiểm tra định kì lớp 4.',
      ctaLabel: 'Chọn bộ đề',
      icon: FileSpreadsheet,
      tone: 'exam',
      disabled: !isLocked && displayExams.length === 0,
      locked: isLocked,
      isHighlightedExam: !isLocked && semesterExams.length > 0,
      onClick: () => {
        if (isLocked) {
          audioManager.play('click');
          onRequireMember?.('Bộ đề ôn tập tổng hợp');
          return;
        }
        openPicker('exam');
      },
    });
  }

  // Client-side smart next-step recommendation (0 Firestore reads/writes)
  const smartNextRecommendation = useMemo(() => {
    if (latestSubjectDraft || showAdventureMap) return null;
    return computeSubjectSmartRecommendation({
      subjectId: subject.id,
      subjectName: subject.name,
      studyMode,
      adminDurationOverride,
      lessonsAllowed: lessonsAccess === 'allowed',
      topicsAllowed: topicsAccess === 'allowed',
      examsAllowed: examsAccess === 'allowed',
      semesterLessons,
      semesterTopics,
      semesterExams,
      sessions,
      wrongBank,
      getLessonQuestions: getScopedQuestionsByLesson,
      getTopicQuestions: getScopedQuestionsByTopic,
      getExamQuestions: getQuestionsByExam,
      resolveScopedTargetId: (rawId) =>
        isViolympicSubject ? buildViolympicScopedTargetId(rawId, selectedViolympicLevel) : rawId,
      resolveScopedTitle: (rawTitle) =>
        isViolympicSubject && selectedViolympicLevel !== 'all'
          ? `${rawTitle} (${activeViolympicLevelLabel})`
          : rawTitle,
    });
  }, [
    activeViolympicLevelLabel,
    adminDurationOverride,
    examsAccess,
    getQuestionsByExam,
    getScopedQuestionsByLesson,
    getScopedQuestionsByTopic,
    isViolympicSubject,
    latestSubjectDraft,
    lessonsAccess,
    selectedViolympicLevel,
    semesterExams,
    semesterLessons,
    semesterTopics,
    sessions,
    showAdventureMap,
    studyMode,
    subject.id,
    subject.name,
    topicsAccess,
    wrongBank,
  ]);

  // Cross-category quick search right on the Subject page (0 Firestore reads/writes)
  const quickSearchResults = useMemo<QuickCatalogSearchItem[]>(() => {
    const trimmed = quickSearchQuery.trim();
    if (!trimmed) return [];
    const results: QuickCatalogSearchItem[] = [];

    if (lessonsAccess === 'allowed') {
      for (const lesson of semesterLessons) {
        if (
          !matchesVietnameseQuery(lesson.title, trimmed) &&
          !matchesVietnameseQuery(lesson.summary, trimmed)
        ) {
          continue;
        }
        const qs = getScopedQuestionsByLesson(lesson.id);
        if (qs.length === 0) continue;
        const scopedId = isViolympicSubject
          ? buildViolympicScopedTargetId(lesson.id, selectedViolympicLevel)
          : lesson.id;
        const scopedTitle =
          isViolympicSubject && selectedViolympicLevel !== 'all'
            ? `${lesson.title} (${activeViolympicLevelLabel})`
            : lesson.title;
        const draft = findDraftForTarget('lesson', scopedId);
        const best = findBestCompleted('lesson', scopedId);
        results.push({
          id: `lesson:${lesson.id}`,
          mode: 'lesson',
          modeLabel: 'Bài học',
          title: lesson.title,
          subtitle: `${qs.length} câu hỏi`,
          questionCount: qs.length,
          questionIds: qs.map((q) => q.id),
          targetId: scopedId,
          targetTitle: scopedTitle,
          durationMinutes: adminDurationOverride ?? Math.max(5, lesson.estimatedMinutes),
          hasDraft: Boolean(draft),
          bestAccuracy: best?.accuracyPercent,
        });
        if (results.length >= 10) break;
      }
    }

    if (examsAccess === 'allowed' && results.length < 10) {
      for (const exam of semesterExams) {
        const tntvMeta = TNTV_EXAM_DISPLAY_META[exam.id];
        if (
          !matchesVietnameseQuery(exam.title, trimmed) &&
          !matchesVietnameseQuery(exam.code, trimmed) &&
          !matchesVietnameseQuery(tntvMeta?.shortTitle, trimmed)
        ) {
          continue;
        }
        const qs = getQuestionsByExam(exam.id);
        if (qs.length === 0) continue;
        const rowStudyMode: StudyMode =
          exam.defaultStudyMode === 'mock_exam' ? 'mock_exam' : studyMode;
        const draft = findDraftForTarget('exam', exam.id, rowStudyMode);
        const best = findBestCompleted('exam', exam.id, rowStudyMode);
        results.push({
          id: `exam:${exam.id}`,
          mode: 'exam',
          modeLabel: 'Bộ đề',
          title: tntvMeta ? tntvMeta.shortTitle : exam.title,
          subtitle: `${qs.length} câu hỏi · ${adminDurationOverride ?? exam.durationMinutes} phút`,
          questionCount: qs.length,
          questionIds: qs.map((q) => q.id),
          targetId: exam.id,
          targetTitle: exam.title,
          durationMinutes: adminDurationOverride ?? exam.durationMinutes,
          overrideStudyMode: rowStudyMode,
          hasDraft: Boolean(draft),
          bestAccuracy: best?.accuracyPercent,
        });
        if (results.length >= 10) break;
      }
    }

    if (topicsAccess === 'allowed' && results.length < 10) {
      for (const topic of semesterTopics) {
        if (
          !matchesVietnameseQuery(topic.title, trimmed) &&
          !matchesVietnameseQuery(topic.description, trimmed)
        ) {
          continue;
        }
        const qs = getScopedQuestionsByTopic(topic.id);
        if (qs.length === 0) continue;
        const scopedId = isViolympicSubject
          ? buildViolympicScopedTargetId(topic.id, selectedViolympicLevel)
          : topic.id;
        const scopedTitle =
          isViolympicSubject && selectedViolympicLevel !== 'all'
            ? `${topic.title} (${activeViolympicLevelLabel})`
            : topic.title;
        const draft = findDraftForTarget('topic', scopedId);
        const best = findBestCompleted('topic', scopedId);
        results.push({
          id: `topic:${topic.id}`,
          mode: 'topic',
          modeLabel: 'Chuyên đề',
          title: topic.title,
          subtitle: `${qs.length} câu hỏi`,
          questionCount: qs.length,
          questionIds: qs.map((q) => q.id),
          targetId: scopedId,
          targetTitle: scopedTitle,
          durationMinutes:
            adminDurationOverride ?? Math.max(15, Math.min(60, Math.round(qs.length * 1.5))),
          hasDraft: Boolean(draft),
          bestAccuracy: best?.accuracyPercent,
        });
        if (results.length >= 10) break;
      }
    }

    return results.slice(0, 8);
  }, [
    activeViolympicLevelLabel,
    adminDurationOverride,
    examsAccess,
    getQuestionsByExam,
    getScopedQuestionsByLesson,
    getScopedQuestionsByTopic,
    isViolympicSubject,
    lessonsAccess,
    quickSearchQuery,
    selectedViolympicLevel,
    semesterExams,
    semesterLessons,
    semesterTopics,
    sessions,
    studyMode,
    topicsAccess,
  ]);

  const isVietnameseTntvExamScope = Boolean(
    vietnameseExamBuckets && pickerMode === 'exam' && vnExamScope === 'tntv',
  );

  const pickerTitle =
    pickerMode === 'exam'
      ? `Chọn Bộ đề — ${subject.name}`
      : pickerMode === 'topic'
        ? `Chọn Chuyên đề — ${subject.name}`
        : `Chọn Bài học — ${subject.name}`;

  const modalScopeLabel = isVietnameseTntvExamScope
    ? 'Trạng Nguyên Tiếng Việt · Vòng Phường/xã · Thang 300 điểm'
    : activeScopeLabel;

  const organizedExamGroups = useMemo(
    () =>
      pickerMode === 'exam'
        ? organizeExamsForCatalog({
            subjectId: selectedSubjectId,
            exams: filteredExams,
            selectedSemester,
            selectedViolympicLevel,
            isVietnameseTntvExamScope,
            hasSearchQuery: Boolean(normalizedQuery),
          })
        : [],
    [
      filteredExams,
      isVietnameseTntvExamScope,
      normalizedQuery,
      pickerMode,
      selectedSemester,
      selectedSubjectId,
      selectedViolympicLevel,
    ],
  );

  const activeExamGroupId =
    selectedExamGroupId !== 'all' && organizedExamGroups.some((g) => g.id === selectedExamGroupId)
      ? selectedExamGroupId
      : 'all';

  const visibleExamGroups = useMemo(
    () =>
      activeExamGroupId === 'all'
        ? organizedExamGroups
        : organizedExamGroups.filter((g) => g.id === activeExamGroupId),
    [activeExamGroupId, organizedExamGroups],
  );

  const visibleExamsCount = useMemo(
    () => visibleExamGroups.reduce((sum, g) => sum + g.exams.length, 0),
    [visibleExamGroups],
  );

  const pickerSubtitle = (() => {
    const unit =
      pickerMode === 'exam' ? 'bộ đề' : pickerMode === 'topic' ? 'chuyên đề' : 'bài học';
    const visibleCount =
      pickerMode === 'exam'
        ? visibleExamsCount
        : pickerMode === 'topic'
          ? filteredTopics.length
          : totalFilteredLessons;
    const scopedTotal =
      pickerMode === 'exam'
        ? semesterExams.length
        : pickerMode === 'topic'
          ? semesterTopics.length
          : scopedLessonsTotalInModal;
    const hasNarrowFilter =
      Boolean(normalizedQuery) ||
      statusFilter !== 'all' ||
      (pickerMode === 'exam' && activeExamGroupId !== 'all') ||
      (isVietnameseTntvExamScope && vnTntvDifficultyFilter !== 'all') ||
      (effectiveMathTrackFilter !== 'all' && (pickerMode === 'topic' || pickerMode === 'lesson')) ||
      (!isEnglishSubject && pickerMode === 'lesson' && selectedTopicFilter !== 'all');
    if (hasNarrowFilter) {
      const activeGroupLabel =
        pickerMode === 'exam' && activeExamGroupId !== 'all'
          ? organizedExamGroups.find((g) => g.id === activeExamGroupId)?.jumpLabel
          : null;
      return `Hiển thị ${visibleCount}/${scopedTotal} ${unit} · ${activeGroupLabel ? `${activeGroupLabel} · ` : ''}${modalScopeLabel}`;
    }
    if (pickerMode === 'exam' && scopedTotal > 0) {
      const doneExamsCount = semesterExams.filter((ex) => {
        const modeForExam: StudyMode = ex.defaultStudyMode === 'mock_exam' ? 'mock_exam' : studyMode;
        const best = findBestCompleted('exam', ex.id, modeForExam);
        return best !== null && best.accuracyPercent >= 80;
      }).length;
      return `${modalScopeLabel} · ${scopedTotal} ${unit} · Đã đạt ${doneExamsCount}/${scopedTotal}`;
    }
    return `${modalScopeLabel} · ${scopedTotal} ${unit} · Bấm chọn để vào làm bài ngay`;
  })();

  const hasActiveNarrowFilter =
    Boolean(normalizedQuery) ||
    statusFilter !== 'all' ||
    sortBy !== 'default' ||
    (pickerMode === 'exam' && selectedExamGroupId !== 'all') ||
    (isVietnameseTntvExamScope && vnTntvDifficultyFilter !== 'all') ||
    (effectiveMathTrackFilter !== 'all' && (pickerMode === 'topic' || pickerMode === 'lesson')) ||
    (!isEnglishSubject && pickerMode === 'lesson' && selectedTopicFilter !== 'all');

  const activeMobileFilterCount =
    (statusFilter !== 'all' ? 1 : 0) +
    (sortBy !== 'default' ? 1 : 0) +
    (effectiveMathTrackFilter !== 'all' && (pickerMode === 'topic' || pickerMode === 'lesson') ? 1 : 0) +
    (!isEnglishSubject && pickerMode === 'lesson' && selectedTopicFilter !== 'all' ? 1 : 0) +
    (isVietnameseTntvExamScope && vnTntvDifficultyFilter !== 'all' ? 1 : 0);

  const resetNarrowFilters = () => {
    audioManager.play('click');
    setSearchQuery('');
    setStatusFilter('all');
    setSortBy('default');
    setSelectedTopicFilter('all');
    setSelectedExamGroupId('all');
    setMathTrackFilter('all');
    setVnTntvDifficultyFilter('all');
  };

  const showSearchInput =
    (pickerMode === 'exam' && displayExams.length > 6) ||
    (pickerMode === 'topic' && topics.length > 6) ||
    (pickerMode === 'lesson' && subjectLessons.length > 6);

  const showStatusFilter =
    (pickerMode === 'exam' && semesterExams.length > 3) ||
    (pickerMode === 'topic' && semesterTopics.length > 3) ||
    (pickerMode === 'lesson' && scopedLessonsTotalInModal > 3);

  const showTopicDropdown =
    !isEnglishSubject && pickerMode === 'lesson' && topicDropdownOptions.length > 1;

  const showMathTrackFilter =
    isMathSubject &&
    Boolean(mathTrackSummary?.hasMultipleTracks) &&
    (pickerMode === 'topic' || pickerMode === 'lesson');

  const showVnTntvDifficultyFilter =
    isVietnameseTntvExamScope &&
    Boolean(vietnameseExamBuckets) &&
    vietnameseExamBuckets!.tntvCoBanCount > 0 &&
    vietnameseExamBuckets!.tntvNangCaoCount > 0;

  const renderDraftMeta = (draft: SavedSession, currentQuestionCount?: number) => {
    const total = Math.max(1, draft.questionIds.length);
    const step = Math.min(draft.currentIndex + 1, total);
    const isOutdated =
      typeof currentQuestionCount === 'number' &&
      currentQuestionCount > 0 &&
      draft.questionIds.length !== currentQuestionCount;
    return (
      <>
        <span aria-hidden="true">·</span>
        <span
          className="inline-flex items-center gap-1 text-amber-700 font-bold"
          title={
            isOutdated
              ? `Bản làm dở lưu từ bộ câu hỏi cũ (${total} câu). Hiện đã cập nhật thành ${currentQuestionCount} câu — bấm "Làm mới" để làm bộ đầy đủ mới nhất.`
              : undefined
          }
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          Đang làm dở (Câu {step}/{total}
          {isOutdated ? ' · bản cũ' : ''})
        </span>
      </>
    );
  };

  const renderBestMeta = (best: SavedSession) => {
    const passed = best.accuracyPercent >= 50;
    return (
      <>
        <span aria-hidden="true">·</span>
        {passed ? (
          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            Cao nhất {best.accuracyPercent}%
          </span>
        ) : (
          <span
            className={`inline-flex items-center gap-1 font-semibold ${
              best.accuracyPercent > 0 ? 'text-amber-700' : 'text-slate-500'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            Cao nhất {best.accuracyPercent}% · Cần ôn lại
          </span>
        )}
      </>
    );
  };

  const renderSmartEmptyState = (itemLabel: string) => {
    const hasScopeFilter = isViolympicSubject
      ? selectedViolympicLevel !== 'all'
      : isVietnameseTntvExamScope || selectedSemester !== 'all';
    const allScopeLabel = isViolympicSubject ? 'Tất cả các cấp' : 'Tất cả bộ đề';

    return (
      <div className="py-12 text-center space-y-3">
        <p className="text-base font-bold text-slate-800">
          {hasScopeFilter
            ? `Không tìm thấy ${itemLabel} nào phù hợp trong ${modalScopeLabel}.`
            : `Không tìm thấy ${itemLabel} nào phù hợp.`}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {hasScopeFilter && (
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                if (isViolympicSubject) {
                  setSelectedViolympicLevel('all');
                } else {
                  setVnExamScope(null);
                  setVnTntvDifficultyFilter('all');
                  setSelectedSemester('all');
                }
                setSelectedTopicFilter('all');
                setMathTrackFilter('all');
                setStatusFilter('all');
              }}
              className={`px-4 py-2 rounded-xl text-white text-sm font-bold cursor-pointer transition-colors ${
                isViolympicSubject
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-sky-600 hover:bg-sky-700'
              }`}
            >
              {normalizedQuery
                ? `Tìm "${searchQuery.trim()}" trong ${allScopeLabel}`
                : `Xem ${allScopeLabel}`}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              setSearchQuery('');
              setStatusFilter('all');
              setSelectedTopicFilter('all');
              setMathTrackFilter('all');
              setVnTntvDifficultyFilter('all');
              if (isViolympicSubject) {
                setSelectedViolympicLevel('all');
              } else {
                setVnExamScope(null);
                setSelectedSemester('all');
              }
            }}
            className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            {hasScopeFilter ||
            statusFilter !== 'all' ||
            effectiveMathTrackFilter !== 'all' ||
            vnTntvDifficultyFilter !== 'all'
              ? 'Xóa bộ lọc'
              : `Xem tất cả ${itemLabel}`}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5 animate-page-reveal">
      {/* Row 1: Unified Top Breadcrumb & Concise Preferences */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            if (showAdventureMap) {
              setShowAdventureMap(false);
            } else {
              onBackToMap();
            }
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] text-sm sm:text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span className="sm:hidden">{showAdventureMap ? 'Cách học' : 'Bản đồ'}</span>
          <span className="hidden sm:inline">
            {showAdventureMap ? 'Quay lại chọn cách học' : 'Quay lại Bản đồ'}
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            aria-pressed={shuffleOptions}
            title={shuffleOptions ? 'Đang bật đảo thứ tự đáp án A/B/C/D' : 'Đang giữ nguyên thứ tự đáp án'}
            onClick={() => {
              audioManager.play('click');
              onToggleShuffle();
            }}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              shuffleOptions
                ? 'bg-sky-50 border-sky-300 text-sky-900'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Đảo đáp án: {shuffleOptions ? 'Bật' : 'Tắt'}</span>
            <span className="sm:hidden">{shuffleOptions ? 'Đảo: Bật' : 'Đảo: Tắt'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              setSettingsOpen(true);
            }}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-sky-700 shrink-0" />
            <span>Tùy chỉnh</span>
          </button>
        </div>
      </div>

      <GameControlPanelDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />

      {/* Row 2: Subject Switcher Tabs (Smooth horizontal scroll on mobile/tablet) */}
      <div
        role="tablist"
        aria-label="Chọn môn học"
        className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 -mx-1 px-1 snap-x"
      >
        {SUBJECTS.map((s) => {
          const isSelected = s.id === subject.id;
          const isKingdomLocked = getKingdomAccess(s.id) === 'locked_member_only';
          return (
            <button
              key={s.id}
              ref={isSelected ? activeSubjectTabRef : null}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                audioManager.play('click');
                if (isKingdomLocked) {
                  onRequireMember?.(`${s.islandName} (${s.name})`);
                  return;
                }
                onChangeSubject(s.id);
              }}
              className={`snap-center inline-flex items-center gap-1.5 min-h-[40px] px-3 sm:px-4 py-2 rounded-xl text-sm sm:text-[15px] font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                isKingdomLocked
                  ? 'bg-slate-50 text-slate-500 border-amber-300/80 hover:bg-amber-50 hover:text-amber-800'
                  : isSelected
                    ? `${s.accentBgClass} text-white border-transparent shadow-sm`
                    : 'bg-white text-slate-800 border-slate-300 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              <span>{s.name}</span>
              {isKingdomLocked && <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Row 3: Graphic Subject Banner + Study Mode Control */}
      <SubjectBannerCard
        subject={subject}
        examsCount={semesterExams.length}
        topicsCount={semesterTopics.length}
        lessonsCount={semesterLessons.length}
        questionsCount={semesterQuestionsCount}
        progressPercent={subjectProgressPercent}
        completedTurns={subjCompleted.length}
        studyMode={studyMode}
        semesterScopeLabel={
          isViolympicSubject
            ? selectedViolympicLevel === 'all'
              ? undefined
              : activeViolympicLevelLabel
            : selectedSemester === 'all'
              ? undefined
              : activeSemesterLabel
        }
        adminDurationOverride={adminDurationOverride}
        mockExamAccess={mockExamAccess}
        onRequireMember={onRequireMember}
        onChangeStudyMode={onChangeStudyMode}
      />

      {/* Row 4: Unified Quick Action Strip (Resume Draft OR Smart Next Recommendation — 0 server reads) */}
      {latestSubjectDraft && !showAdventureMap ? (() => {
        const draftTotal = Math.max(1, latestSubjectDraft.questionIds.length);
        const draftStep = Math.min(latestSubjectDraft.currentIndex + 1, draftTotal);
        const draftPercent = Math.round((latestSubjectDraft.currentIndex / draftTotal) * 100);
        const isDraftMock = (latestSubjectDraft.studyMode ?? 'practice') === 'mock_exam';

        return (
          <section className="rounded-2xl bg-gradient-to-r from-amber-50 via-amber-50/95 to-orange-50/85 border border-amber-300 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold tabular-nums text-amber-800">
                <span className="font-extrabold">Đang làm dở</span>
                <span aria-hidden="true">·</span>
                <span>{isDraftMock ? 'Thi thử' : 'Luyện tập'}</span>
                <span aria-hidden="true">·</span>
                <span>
                  Câu {draftStep}/{draftTotal} ({draftPercent}%)
                </span>
              </div>
              <p className="font-display text-sm sm:text-base font-extrabold text-amber-950 truncate">
                {latestSubjectDraft.targetTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                onResumeSession(latestSubjectDraft);
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold game-btn-amber whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Làm tiếp ngay</span>
            </button>
          </section>
        );
      })() : smartNextRecommendation && !showAdventureMap ? (
        <section
          aria-label="Gợi ý học tiếp theo"
          className={`rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            smartNextRecommendation.kind === 'wrong_review'
              ? 'bg-rose-50/80 border-rose-200'
              : 'bg-sky-50/80 border-sky-200'
          }`}
        >
          <div className="min-w-0 flex-1 space-y-0.5">
            <div
              className={`flex items-center gap-1.5 text-xs font-extrabold ${
                smartNextRecommendation.kind === 'wrong_review'
                  ? 'text-rose-700'
                  : 'text-sky-700'
              }`}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>{smartNextRecommendation.kicker}</span>
            </div>
            <p className="font-display text-sm sm:text-base font-extrabold text-slate-950 truncate">
              {smartNextRecommendation.title}
            </p>
            <p className="text-xs font-medium text-slate-600 line-clamp-1 tabular-nums">
              {smartNextRecommendation.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioManager.play('portal');
              if (
                smartNextRecommendation.overrideStudyMode &&
                smartNextRecommendation.overrideStudyMode !== studyMode
              ) {
                onChangeStudyMode(smartNextRecommendation.overrideStudyMode);
              }
              onStartPractice({
                mode: smartNextRecommendation.mode,
                studyMode: smartNextRecommendation.overrideStudyMode ?? studyMode,
                durationMinutes: smartNextRecommendation.durationMinutes,
                subjectId: subject.id,
                targetId: smartNextRecommendation.targetId,
                targetTitle: `${subject.name} — ${smartNextRecommendation.targetTitle}`,
                questionIds: smartNextRecommendation.questionIds,
                shuffleQuestions: smartNextRecommendation.shuffleQuestions,
                forceShuffleOptions: smartNextRecommendation.forceShuffleOptions,
              });
            }}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              smartNextRecommendation.kind === 'wrong_review'
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-sky-600 hover:bg-sky-700'
            }`}
          >
            <span>{smartNextRecommendation.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </section>
      ) : null}

      {/* Main Content Area: Either Clean Pathway Selector OR Optional Adventure Map */}
      {showAdventureMap ? (
        adventureMapData && adventureMapData.nodes.length > 0 ? (
          <KingdomAdventureMap
            subject={subject}
            mapData={adventureMapData}
            studyMode={studyMode}
            adminDurationOverride={adminDurationOverride}
            onLaunchNode={(node, mode, durationMinutes) => {
              const isRetry =
                node.status === 'completed' ||
                Boolean(findDraftForTarget(node.nodeType, node.id));
              onStartPractice({
                mode,
                studyMode,
                durationMinutes,
                subjectId: subject.id,
                targetId: node.id,
                targetTitle: `${subject.name} — ${node.title}`,
                questionIds: node.questionIds,
                shuffleQuestions: isRetry,
                forceShuffleOptions: isRetry,
              });
            }}
            onResumeNodeDraft={(node) => {
              const draft = findDraftForTarget(node.nodeType, node.id);
              if (draft) onResumeSession(draft);
            }}
            onOpenQuestCenter={onOpenQuests}
          />
        ) : (
          renderEmptyIslandState('chặng hành trình')
        )
      ) : (
        <section aria-label="Lộ trình học tập" className="space-y-3.5 sm:space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
              Lộ trình học môn {subject.name}
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {violympicHasMultipleLevels && (
                <div
                  role="group"
                  aria-label="Lọc lộ trình Violympic theo cấp thi"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-rose-200 shadow-xs overflow-x-auto max-w-full"
                >
                  <button
                    type="button"
                    aria-pressed={selectedViolympicLevel === 'all'}
                    onClick={() => {
                      audioManager.play('click');
                      setSelectedViolympicLevel('all');
                      setSelectedTopicFilter('all');
                    }}
                    className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      selectedViolympicLevel === 'all'
                        ? 'bg-rose-600 text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-rose-50'
                    }`}
                  >
                    Tất cả
                  </button>
                  {availableViolympicLevels.map((lvl) => {
                    const active = selectedViolympicLevel === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          audioManager.play('click');
                          setSelectedViolympicLevel(lvl.id);
                          setSelectedTopicFilter('all');
                        }}
                        className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          active
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'text-slate-700 hover:text-slate-950 hover:bg-rose-50'
                        }`}
                      >
                        {lvl.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {subjectHasMultipleSemesters && (
                <div
                  role="group"
                  aria-label="Lọc lộ trình theo học kì"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 shadow-xs"
                >
                  {(
                    [
                      { id: 'all' as const, label: 'Cả năm' },
                      { id: 'hk1' as const, label: 'Học kì 1' },
                      { id: 'hk2' as const, label: 'Học kì 2' },
                    ] as const
                  ).map((sem) => {
                    const active = selectedSemester === sem.id;
                    return (
                      <button
                        key={sem.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          audioManager.play('click');
                          setSelectedSemester(sem.id);
                          setSelectedTopicFilter('all');
                        }}
                        className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                          active
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'text-slate-700 hover:text-slate-950 hover:bg-slate-50'
                        }`}
                      >
                        {sem.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {adventureMapAccess !== 'hidden' && (
                <button
                  type="button"
                  onClick={() => {
                    audioManager.play('click');
                    if (adventureMapAccess === 'locked_member_only') {
                      onRequireMember?.('Bản đồ Hành trình từng Vương quốc');
                      return;
                    }
                    setShowAdventureMap(true);
                  }}
                  className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                    adventureMapAccess === 'locked_member_only'
                      ? 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900'
                      : 'border-sky-300 bg-sky-50 hover:bg-sky-100 hover:border-sky-400 text-sky-900'
                  }`}
                >
                  {adventureMapAccess === 'locked_member_only' ? (
                    <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                  ) : (
                    <MapIcon className="w-4 h-4 text-sky-700 shrink-0" />
                  )}
                  <span>Bản đồ Hành trình</span>
                </button>
              )}
            </div>
          </div>

          {/* Inline Cross-Category Quick Search (Vietnamese diacritic-insensitive, 0 server reads) */}
          {(lessonsAccess === 'allowed' || examsAccess === 'allowed' || topicsAccess === 'allowed') &&
            semesterQuestionsCount > 0 && (
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={quickSearchQuery}
                  onChange={(e) => setQuickSearchQuery(e.target.value)}
                  placeholder={`Tìm nhanh bài học, chuyên đề, bộ đề môn ${subject.name} (gõ không dấu được)...`}
                  aria-label={`Tìm nhanh nội dung môn ${subject.name}`}
                  className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 focus:border-sky-500 focus:outline-none text-sm font-medium text-slate-900 placeholder:text-slate-500 shadow-xs"
                />
                {quickSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setQuickSearchQuery('')}
                    aria-label="Xóa từ khóa tìm nhanh"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                {quickSearchQuery.trim() && (
                  <div className="mt-2 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden divide-y divide-slate-100">
                    {quickSearchResults.length > 0 ? (
                      quickSearchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            const draft = findDraftForTarget(
                              item.mode,
                              item.targetId,
                              item.overrideStudyMode,
                            );
                            const best = findBestCompleted(
                              item.mode,
                              item.targetId,
                              item.overrideStudyMode,
                            );
                            setQuickSearchQuery('');
                            launchItem({
                              mode: item.mode,
                              durationMinutes: item.durationMinutes,
                              targetId: item.targetId,
                              targetTitle: item.targetTitle,
                              questionIds: item.questionIds,
                              draft,
                              best,
                              overrideStudyMode: item.overrideStudyMode,
                            });
                          }}
                          className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-sky-50/70 transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="font-display text-sm sm:text-[15px] font-extrabold text-slate-950 truncate">
                              {item.title}
                            </p>
                            <p className="text-xs font-medium text-slate-600 tabular-nums mt-0.5">
                              <span className="font-bold text-sky-700">{item.modeLabel}</span>
                              <span aria-hidden="true"> · </span>
                              <span>{item.subtitle}</span>
                              {item.hasDraft && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span className="font-bold text-amber-700">Đang làm dở</span>
                                </>
                              )}
                              {!item.hasDraft && typeof item.bestAccuracy === 'number' && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span
                                    className={
                                      item.bestAccuracy >= 80
                                        ? 'font-bold text-emerald-700'
                                        : 'font-bold text-amber-700'
                                    }
                                  >
                                    Cao nhất {item.bestAccuracy}%
                                  </span>
                                </>
                              )}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold text-sky-700 shrink-0 whitespace-nowrap">
                            <span>{item.hasDraft ? 'Tiếp tục' : 'Vào học'}</span>
                            <ChevronRight className="w-4 h-4" />
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-center text-sm font-medium text-slate-600">
                        Không tìm thấy bài phù hợp với "{quickSearchQuery.trim()}" trong{' '}
                        {activeScopeLabel}.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          {/* Balanced Orphan-Free Learning Pathway Grid (5-card: 3 over 2 Bento | 4-card: 4 cols | 3-card: 3 cols) */}
          <div
            className={`grid grid-cols-1 gap-4 ${
              learningPathCards.length === 5
                ? 'sm:grid-cols-2 lg:grid-cols-6'
                : learningPathCards.length === 4
                  ? 'sm:grid-cols-2 xl:grid-cols-4'
                  : 'md:grid-cols-3'
            }`}
          >
            {learningPathCards.map((card, index) => {
              const Icon = card.icon;
              const stepNumber = index + 1;
              const isHighlightedExam = Boolean(card.isHighlightedExam);

              // Span logic for 5-card Bento layout: top row 3 equal cards (col-span-2), bottom row 2 wide cards (col-span-3)
              const bentoSpanClass =
                learningPathCards.length === 5
                  ? index < 3
                    ? 'lg:col-span-2'
                    : index === 4
                      ? 'sm:col-span-2 lg:col-span-3'
                      : 'lg:col-span-3'
                  : '';

              const iconBgClass = card.disabled
                ? 'bg-slate-400'
                : card.tone === 'emerald'
                  ? 'bg-emerald-600'
                  : card.tone === 'indigo'
                    ? 'bg-indigo-600'
                    : card.tone === 'teal'
                      ? 'bg-teal-600'
                      : isHighlightedExam
                        ? 'bg-amber-500'
                        : isMockMode
                          ? 'bg-amber-600'
                          : subject.accentBgClass;

              const cardSurfaceClass = isHighlightedExam
                ? 'bg-gradient-to-b from-amber-50/80 via-white to-white border-2 border-amber-300 shadow-[0_4px_0_0_#fcd34d,0_10px_24px_-12px_rgba(180,83,9,0.16)] hover:border-amber-400 hover:-translate-y-0.5 focus-visible:outline-amber-600'
                : `game-surface ${
                    card.disabled
                      ? 'opacity-80 hover:border-slate-300 focus-visible:outline-slate-500'
                      : card.tone === 'emerald'
                        ? 'hover:border-emerald-400 hover:-translate-y-0.5 focus-visible:outline-emerald-600'
                        : card.tone === 'indigo'
                          ? 'hover:border-indigo-400 hover:-translate-y-0.5 focus-visible:outline-indigo-600'
                          : card.tone === 'teal'
                            ? 'hover:border-teal-400 hover:-translate-y-0.5 focus-visible:outline-teal-600'
                            : isMockMode
                              ? 'hover:border-amber-400 hover:-translate-y-0.5 focus-visible:outline-amber-600'
                              : 'hover:border-sky-400 hover:-translate-y-0.5 focus-visible:outline-sky-600'
                  }`;

              const stepKickerClass = card.disabled
                ? 'text-slate-500'
                : card.tone === 'emerald'
                  ? 'text-emerald-700'
                  : card.tone === 'indigo'
                    ? 'text-indigo-700'
                    : card.tone === 'teal'
                      ? 'text-teal-700'
                      : isHighlightedExam || isMockMode
                        ? 'text-amber-800'
                        : 'text-sky-700';

              const ctaTextClass = card.disabled
                ? 'text-slate-500'
                : card.tone === 'emerald'
                  ? 'text-emerald-700'
                  : card.tone === 'indigo'
                    ? 'text-indigo-700'
                    : card.tone === 'teal'
                      ? 'text-teal-700'
                      : isHighlightedExam || isMockMode
                        ? 'text-amber-800'
                        : 'text-sky-700';

              const arrowBgClass = card.disabled
                ? 'bg-slate-100 text-slate-400'
                : card.tone === 'emerald'
                  ? 'bg-emerald-100 text-emerald-800 group-hover:translate-x-0.5'
                  : card.tone === 'indigo'
                    ? 'bg-indigo-100 text-indigo-800 group-hover:translate-x-0.5'
                    : card.tone === 'teal'
                      ? 'bg-teal-100 text-teal-800 group-hover:translate-x-0.5'
                      : isHighlightedExam || isMockMode
                        ? 'bg-amber-100 text-amber-800 group-hover:translate-x-0.5'
                        : 'bg-sky-100 text-sky-800 group-hover:translate-x-0.5';

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={card.onClick}
                  className={`group text-left rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4 transition-all duration-200 cursor-pointer focus-visible:outline-2 ${bentoSpanClass} ${cardSurfaceClass}`}
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0 ${
                          card.locked ? 'bg-amber-500' : iconBgClass
                        }`}
                      >
                        {card.locked ? <Lock className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                      </div>

                      <div className="text-right tabular-nums min-w-0">
                        {card.locked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-800">
                            <Lock className="w-3.5 h-3.5 shrink-0" />
                            <span>Thành viên</span>
                          </span>
                        ) : (
                          <>
                            <span
                              className={`text-xs sm:text-sm font-extrabold block ${
                                card.disabled
                                  ? 'text-slate-500'
                                  : isHighlightedExam
                                    ? 'text-amber-900'
                                    : 'text-slate-700'
                              }`}
                            >
                              {card.countLabel}
                            </span>
                            {card.progressLabel && (
                              <span
                                className={`text-[11px] font-bold block mt-0.5 ${stepKickerClass}`}
                              >
                                {card.progressLabel}
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p
                        className={`text-xs font-extrabold tracking-wide tabular-nums ${
                          card.locked ? 'text-amber-800' : stepKickerClass
                        }`}
                      >
                        {String(stepNumber).padStart(2, '0')}
                        {card.locked
                          ? ' · Dành cho Thành viên'
                          : isHighlightedExam
                            ? ' · Ưu tiên ôn thi'
                            : ''}
                      </p>
                      <h3 className="font-display text-base sm:text-xl font-extrabold text-slate-950 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`pt-2.5 sm:pt-3 border-t flex items-center justify-between gap-2 ${
                      card.locked || isHighlightedExam ? 'border-amber-200' : 'border-slate-200'
                    }`}
                  >
                    <span
                      className={`text-sm font-extrabold ${
                        card.locked ? 'text-amber-800' : ctaTextClass
                      }`}
                    >
                      {card.locked
                        ? 'Đăng nhập để mở khóa'
                        : card.disabled
                          ? 'Chưa có nội dung'
                          : card.ctaLabel}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform duration-200 shrink-0 ${
                        card.locked ? 'bg-amber-100 text-amber-800' : arrowBgClass
                      }`}
                    >
                      {card.locked ? (
                        <Lock className="w-4 h-4" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Focused Selection List Dialog: Opens when student clicks Bộ đề / Chuyên đề / Bài học */}
      {pickerMode &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalog-picker-title"
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/55 backdrop-blur-[2px]"
            onClick={() => setPickerMode(null)}
          >
            <div
              className="w-full max-w-5xl max-h-[92dvh] sm:max-h-[min(90dvh,calc(100dvh-3rem))] rounded-t-3xl sm:rounded-3xl bg-white border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Streamlined 2-Tier Modal Header */}
            <div className="px-4 sm:px-6 pt-3.5 sm:pt-4 pb-3 border-b border-slate-200 space-y-2.5 shrink-0 bg-white">
              {/* Tier 1: Title + Contextual Summary + Study Mode Toggle + Close */}
              <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                <div className="min-w-0">
                  <h2
                    id="catalog-picker-title"
                    className="font-display text-base sm:text-2xl font-extrabold text-slate-950 leading-tight truncate"
                  >
                    {pickerTitle}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5 tabular-nums truncate">
                    {pickerSubtitle}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {/* Inline Quick Toggle: Luyện tập <-> Thi thử */}
                  <div
                    role="group"
                    aria-label="Đổi chế độ làm bài"
                    className="inline-flex items-center gap-0.5 sm:gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200"
                  >
                    <button
                      type="button"
                      aria-pressed={!isMockMode}
                      onClick={() => {
                        audioManager.play('click');
                        onChangeStudyMode('practice');
                      }}
                      className={`inline-flex items-center gap-1 min-h-[32px] px-2 sm:px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                        !isMockMode
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span>Luyện tập</span>
                    </button>
                    {mockExamAccess !== 'hidden' && (
                      <button
                        type="button"
                        aria-pressed={isMockMode}
                        onClick={() => {
                          audioManager.play('click');
                          if (mockExamAccess === 'locked_member_only') {
                            onRequireMember?.('Chế độ Đấu trường Thi thử bấm giờ');
                            return;
                          }
                          onChangeStudyMode('mock_exam');
                        }}
                        className={`inline-flex items-center gap-1 min-h-[32px] px-2 sm:px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                          mockExamAccess === 'locked_member_only'
                            ? 'text-amber-700 hover:bg-amber-50'
                            : isMockMode
                              ? 'bg-amber-400 text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {mockExamAccess === 'locked_member_only' ? (
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Trophy className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>Thi thử</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPickerMode(null)}
                    aria-label="Đóng danh sách"
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 hover:text-slate-950 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Tier 2A: Mode Switcher + Unified Semester/Level Filter (Horizontal scroll on mobile) */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto pb-0.5">
                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 shrink-0">
                  {(
                    [
                      {
                        id: 'lesson' as const,
                        label: `Bài học (${semesterLessons.length})`,
                        access: lessonsAccess,
                        memberTitle: 'Bài tập theo từng Bài học',
                      },
                      {
                        id: 'topic' as const,
                        label: `Chuyên đề (${semesterTopics.length})`,
                        access: topicsAccess,
                        memberTitle: 'Bài tập theo Chuyên đề',
                      },
                      {
                        id: 'exam' as const,
                        label: `Bộ đề (${
                          vietnameseExamBuckets
                            ? vnExamScope === 'tntv'
                              ? vietnameseExamBuckets.tntv.length
                              : selectedSemester === 'hk1'
                                ? vietnameseExamBuckets.hk1Regular.length
                                : selectedSemester === 'hk2'
                                  ? vietnameseExamBuckets.hk2Regular.length
                                  : vietnameseExamBuckets.all.length
                            : semesterExams.length
                        })`,
                        access: examsAccess,
                        memberTitle: 'Bộ đề ôn tập tổng hợp',
                      },
                    ]
                  )
                    .filter((tab) => tab.access !== 'hidden')
                    .map((tab) => {
                      const isLocked = tab.access === 'locked_member_only';
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            audioManager.play('click');
                            if (isLocked) {
                              onRequireMember?.(tab.memberTitle);
                              return;
                            }
                            setPickerMode(tab.id);
                          }}
                          className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                            pickerMode === tab.id
                              ? 'bg-white text-slate-950 shadow-xs'
                              : isLocked
                                ? 'text-slate-500 hover:text-amber-700'
                                : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          <span>{tab.label}</span>
                          {isLocked && <Lock className="w-3 h-3 text-amber-600" />}
                        </button>
                      );
                    })}
                </div>

                {violympicLevelCounts && (
                  <div
                    role="group"
                    aria-label="Lọc theo cấp thi Violympic"
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-rose-50/90 border border-rose-200 shrink-0"
                  >
                    <button
                      type="button"
                      aria-pressed={selectedViolympicLevel === 'all'}
                      onClick={() => {
                        audioManager.play('click');
                        setSelectedViolympicLevel('all');
                        setSelectedTopicFilter('all');
                      }}
                      className={`min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1 ${
                        selectedViolympicLevel === 'all'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-950'
                      }`}
                    >
                      Tất cả ({violympicLevelCounts.all})
                    </button>
                    {violympicLevelCounts.items.map((lvl) => (
                      <button
                        key={lvl.id}
                        type="button"
                        aria-pressed={selectedViolympicLevel === lvl.id}
                        onClick={() => {
                          audioManager.play('click');
                          setSelectedViolympicLevel(lvl.id);
                          setSelectedTopicFilter('all');
                        }}
                        className={`min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1 ${
                          selectedViolympicLevel === lvl.id
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'text-slate-700 hover:text-slate-950'
                        }`}
                      >
                        {lvl.label} ({lvl.count})
                      </button>
                    ))}
                  </div>
                )}

                {semesterCounts && (
                  <div
                    role="group"
                    aria-label={
                      semesterCounts.tntv > 0
                        ? 'Lọc theo học kì hoặc Trạng Nguyên Tiếng Việt'
                        : 'Lọc theo học kì'
                    }
                    className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0"
                  >
                    {(
                      [
                        { id: 'all' as const, label: `Tất cả (${semesterCounts.all})` },
                        { id: 'hk1' as const, label: `HK1 (${semesterCounts.hk1})` },
                        { id: 'hk2' as const, label: `HK2 (${semesterCounts.hk2})` },
                      ] as const
                    ).map((sem) => {
                      const isActive = !isVietnameseTntvExamScope && selectedSemester === sem.id;
                      return (
                        <button
                          key={sem.id}
                          type="button"
                          aria-pressed={isActive}
                            onClick={() => {
                              audioManager.play('click');
                              setVnExamScope(null);
                              setVnTntvDifficultyFilter('all');
                              setSelectedSemester(sem.id);
                              setSelectedTopicFilter('all');
                              setSelectedExamGroupId('all');
                              setMathTrackFilter('all');
                            }}
                          className={`min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                            isActive
                              ? 'bg-sky-600 text-white shadow-xs'
                              : 'text-slate-700 hover:text-slate-950'
                          }`}
                        >
                          {sem.label}
                        </button>
                      );
                    })}
                    {semesterCounts.tntv > 0 && pickerMode === 'exam' && (
                      <button
                        type="button"
                        aria-pressed={isVietnameseTntvExamScope}
                        onClick={() => {
                          audioManager.play('click');
                          setVnExamScope('tntv');
                          setVnTntvDifficultyFilter('all');
                          setSelectedExamGroupId('all');
                        }}
                        className={`min-h-[34px] px-2.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1 ${
                          isVietnameseTntvExamScope
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'text-rose-700 hover:bg-rose-50 hover:text-rose-800'
                        }`}
                      >
                        Trạng Nguyên TV ({semesterCounts.tntv})
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Tier 2B: Search + Collapsible Mobile Filter Drawer + Smart Sort */}
              {(showMathTrackFilter ||
                showTopicDropdown ||
                (isEnglishSubject && pickerMode === 'lesson') ||
                showVnTntvDifficultyFilter ||
                showStatusFilter ||
                showSearchInput) && (() => {
                const hasSecondaryFilters =
                  showMathTrackFilter ||
                  showTopicDropdown ||
                  (isEnglishSubject && pickerMode === 'lesson') ||
                  showVnTntvDifficultyFilter ||
                  showStatusFilter;

                return (
                  <div className="space-y-2">
                    {/* Mobile Compact Row: Always-visible Search + Collapsible Bộ lọc button */}
                    <div className="flex sm:hidden items-center gap-2">
                      {showSearchInput && (
                        <div className="relative flex-1 min-w-0">
                          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Tìm nhanh (không dấu được)..."
                            aria-label="Tìm kiếm trong danh sách"
                            className="w-full min-h-[40px] pl-9 pr-8 py-2 rounded-xl border border-slate-300 bg-white focus:border-sky-500 focus:outline-none text-sm font-medium text-slate-900 placeholder:text-slate-500"
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              onClick={() => setSearchQuery('')}
                              aria-label="Xóa từ khóa tìm kiếm"
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}
                      {hasSecondaryFilters && (
                        <button
                          type="button"
                          aria-expanded={mobileFiltersOpen}
                          onClick={() => {
                            audioManager.play('click');
                            setMobileFiltersOpen((prev) => !prev);
                          }}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl border text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                            mobileFiltersOpen || activeMobileFilterCount > 0
                              ? 'bg-sky-50 border-sky-300 text-sky-900'
                              : 'bg-white border-slate-300 text-slate-700'
                          }`}
                        >
                          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            Bộ lọc{activeMobileFilterCount > 0 ? ` (${activeMobileFilterCount})` : ''}
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Desktop/Tablet Flat Inline Toolbar & Mobile Collapsible Drawer (No nested box chrome) */}
                    <div
                      className={`${
                        mobileFiltersOpen ? 'flex' : 'hidden sm:flex'
                      } flex-wrap items-center gap-2 pt-0.5`}
                    >
                      {/* Compact Math Track Select */}
                      {showMathTrackFilter && mathTrackSummary && (
                        <div className="relative w-full sm:w-auto sm:min-w-[175px] shrink-0">
                          <BookOpen className="w-4 h-4 text-sky-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={effectiveMathTrackFilter}
                            onChange={(e) => {
                              audioManager.play('click');
                              setMathTrackFilter(e.target.value as MathTrackFilter);
                              setSelectedTopicFilter('all');
                            }}
                            aria-label="Lọc theo chương trình Toán 4"
                            className="w-full min-h-[38px] appearance-none pl-9 pr-8 py-1.5 rounded-xl border border-slate-300 bg-white hover:border-slate-400 focus:border-sky-500 focus:outline-none text-xs sm:text-sm font-bold text-slate-800 cursor-pointer truncate"
                          >
                            <option value="all">
                              {pickerMode === 'lesson'
                                ? `Tất cả Toán 4 (${mathTrackSummary.totalLessons})`
                                : `Tất cả nhóm (${mathTrackSummary.totalTopics})`}
                            </option>
                            {(pickerMode === 'lesson'
                              ? mathTrackSummary.lessonCounts.sgk > 0
                              : mathTrackSummary.topicCounts.sgk > 0) && (
                              <option value="sgk">
                                SGK Toán 4 (
                                {pickerMode === 'lesson'
                                  ? mathTrackSummary.lessonCounts.sgk
                                  : mathTrackSummary.topicCounts.sgk}
                                )
                              </option>
                            )}
                            {(pickerMode === 'lesson'
                              ? mathTrackSummary.lessonCounts.iq24 > 0
                              : mathTrackSummary.topicCounts.iq24 > 0) && (
                              <option value="iq24">
                                Bồi dưỡng CĐ 1–24 (
                                {pickerMode === 'lesson'
                                  ? mathTrackSummary.lessonCounts.iq24
                                  : mathTrackSummary.topicCounts.iq24}
                                )
                              </option>
                            )}
                            {(pickerMode === 'lesson'
                              ? mathTrackSummary.lessonCounts.chon_loc > 0
                              : mathTrackSummary.topicCounts.chon_loc > 0) && (
                              <option value="chon_loc">
                                Toán chọn lọc (
                                {pickerMode === 'lesson'
                                  ? mathTrackSummary.lessonCounts.chon_loc
                                  : mathTrackSummary.topicCounts.chon_loc}
                                )
                              </option>
                            )}
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      )}

                      {showTopicDropdown && (
                        <div className="relative flex-1 min-w-[180px] w-full sm:w-auto">
                          <Layers className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={selectedTopicFilter}
                            onChange={(e) => {
                              audioManager.play('click');
                              setSelectedTopicFilter(e.target.value);
                            }}
                            aria-label="Lọc theo chủ đề hoặc tuần"
                            className="w-full min-h-[38px] appearance-none pl-9 pr-8 py-1.5 rounded-xl border border-slate-300 bg-white hover:border-slate-400 focus:border-sky-500 focus:outline-none text-xs sm:text-sm font-bold text-slate-800 cursor-pointer truncate"
                          >
                            <option value="all">
                              {isMathSubject
                                ? `Tất cả chủ đề (${scopedDropdownLessonsTotal} bài)`
                                : `Tất cả chủ đề / tuần (${scopedLessonsTotalInModal} bài)`}
                            </option>
                            {(() => {
                              const renderOpt = (topic: TopicMeta, count: number) => {
                                const semPrefix =
                                  selectedSemester === 'all' && subjectHasMultipleSemesters
                                    ? `[${(topic.semester ?? 'hk1') === 'hk1' ? 'HK1' : 'HK2'}] `
                                    : '';
                                const unitText =
                                  topic.id === 'toan_hk2_cd_chon_loc' ? 'chủ đề' : 'bài';
                                return (
                                  <option key={topic.id} value={topic.id}>
                                    {semPrefix}
                                    {topic.title} ({count} {unitText})
                                  </option>
                                );
                              };
                              if (isMathSubject) {
                                const sgkOpts = topicDropdownOptions.filter(
                                  (item) => getMathTrack(item.topic) === 'sgk',
                                );
                                const iqOpts = topicDropdownOptions.filter(
                                  (item) => getMathTrack(item.topic) === 'iq24',
                                );
                                const chonLocOpts = topicDropdownOptions.filter(
                                  (item) => getMathTrack(item.topic) === 'chon_loc',
                                );
                                const activeGroups = [sgkOpts, iqOpts, chonLocOpts].filter(
                                  (g) => g.length > 0,
                                ).length;
                                if (activeGroups > 1) {
                                  return (
                                    <>
                                      {sgkOpts.length > 0 && (
                                        <optgroup label="Chương trình SGK Toán 4">
                                          {sgkOpts.map(({ topic, count }) => renderOpt(topic, count))}
                                        </optgroup>
                                      )}
                                      {iqOpts.length > 0 && (
                                        <optgroup label="Tuyển tập Bồi dưỡng Toán 4 (Chuyên đề 1–24)">
                                          {iqOpts.map(({ topic, count }) => renderOpt(topic, count))}
                                        </optgroup>
                                      )}
                                      {chonLocOpts.length > 0 && (
                                        <optgroup label="Toán chọn lọc – nâng cao (216 bài)">
                                          {chonLocOpts.map(({ topic, count }) =>
                                            renderOpt(topic, count),
                                          )}
                                        </optgroup>
                                      )}
                                    </>
                                  );
                                }
                              }
                              if (isVietnameseSubject) {
                                const specialistOpts = topicDropdownOptions.filter(
                                  (item) => item.topic.topicCategory === 'skill',
                                );
                                const regularOpts = topicDropdownOptions.filter(
                                  (item) => item.topic.topicCategory !== 'skill',
                                );
                                if (specialistOpts.length > 0 && regularOpts.length > 0) {
                                  return (
                                    <>
                                      <optgroup label="Chuyên đề chuyên sâu">
                                        {specialistOpts.map(({ topic, count }) =>
                                          renderOpt(topic, count),
                                        )}
                                      </optgroup>
                                      <optgroup label="Luyện tập theo Tuần SGK / Học kì">
                                        {regularOpts.map(({ topic, count }) => renderOpt(topic, count))}
                                      </optgroup>
                                    </>
                                  );
                                }
                              }
                              return topicDropdownOptions.map(({ topic, count }) =>
                                renderOpt(topic, count),
                              );
                            })()}
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      )}

                      {showVnTntvDifficultyFilter && vietnameseExamBuckets && (
                        <div
                          role="group"
                          aria-label="Lọc mức độ đề Trạng Nguyên Tiếng Việt"
                          className="inline-flex items-center gap-1 p-1 rounded-xl bg-rose-50 border border-rose-200 shrink-0"
                        >
                          {(
                            [
                              {
                                id: 'all' as const,
                                label: `Tất cả (${vietnameseExamBuckets.tntv.length})`,
                              },
                              {
                                id: 'co_ban' as const,
                                label: `Cơ bản (${vietnameseExamBuckets.tntvCoBanCount})`,
                              },
                              {
                                id: 'nang_cao' as const,
                                label: `Nâng cao (${vietnameseExamBuckets.tntvNangCaoCount})`,
                              },
                            ] as const
                          ).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              aria-pressed={vnTntvDifficultyFilter === item.id}
                              onClick={() => {
                                audioManager.play('click');
                                setVnTntvDifficultyFilter(item.id);
                              }}
                              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1 ${
                                vnTntvDifficultyFilter === item.id
                                  ? 'bg-white text-rose-800 shadow-xs'
                                  : 'text-slate-600 hover:text-slate-950'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {isEnglishSubject && pickerMode === 'lesson' && (
                        <div
                          role="group"
                          aria-label="Cách hiển thị bài học Tiếng Anh"
                          className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 shrink-0"
                        >
                          <button
                            type="button"
                            aria-pressed={englishLessonTab === 'units'}
                            onClick={() => {
                              audioManager.play('click');
                              setEnglishLessonTab('units');
                            }}
                            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                              englishLessonTab === 'units'
                                ? 'bg-sky-600 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-950'
                            }`}
                          >
                            Theo Unit SGK
                          </button>
                          <button
                            type="button"
                            aria-pressed={englishLessonTab === 'skills'}
                            onClick={() => {
                              audioManager.play('click');
                              setEnglishLessonTab('skills');
                            }}
                            className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-1 ${
                              englishLessonTab === 'skills'
                                ? 'bg-sky-600 text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-950'
                            }`}
                          >
                            Kỹ năng &amp; Nghe hiểu
                          </button>
                        </div>
                      )}

                      {/* Learning Progress Status Filter */}
                      {showStatusFilter && (
                        <div className="relative w-full sm:w-auto sm:min-w-[165px] shrink-0">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={statusFilter}
                            onChange={(e) => {
                              audioManager.play('click');
                              setStatusFilter(
                                e.target.value as
                                  | 'all'
                                  | 'todo'
                                  | 'needs_review'
                                  | 'in_progress'
                                  | 'done',
                              );
                            }}
                            aria-label="Lọc theo trạng thái hoàn thành"
                            className={`w-full min-h-[38px] appearance-none pl-8 pr-8 py-1.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer truncate focus:outline-none focus:border-sky-500 ${
                              statusFilter !== 'all'
                                ? 'bg-sky-50 border-sky-300 text-sky-900'
                                : 'bg-white border-slate-300 text-slate-800 hover:border-slate-400'
                            }`}
                          >
                            <option value="all">Tất cả trạng thái ({statusFilterCounts.all})</option>
                            <option value="todo">Chưa làm ({statusFilterCounts.todo})</option>
                            <option value="needs_review">
                              Cần ôn lại ({statusFilterCounts.needs_review})
                            </option>
                            <option value="in_progress">
                              Đang làm dở ({statusFilterCounts.in_progress})
                            </option>
                            <option value="done">Đã đạt ≥80% ({statusFilterCounts.done})</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      )}

                      {/* Smart Sort Selector (0 server reads) */}
                      {showStatusFilter && (
                        <div className="relative w-full sm:w-auto sm:min-w-[155px] shrink-0">
                          <ArrowUpDown className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            value={sortBy}
                            onChange={(e) => {
                              audioManager.play('click');
                              setSortBy(e.target.value as CatalogSortOption);
                            }}
                            aria-label="Sắp xếp danh sách"
                            className={`w-full min-h-[38px] appearance-none pl-8 pr-8 py-1.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer truncate focus:outline-none focus:border-sky-500 ${
                              sortBy !== 'default'
                                ? 'bg-sky-50 border-sky-300 text-sky-900'
                                : 'bg-white border-slate-300 text-slate-800 hover:border-slate-400'
                            }`}
                          >
                            <option value="default">Thứ tự mặc định</option>
                            <option value="priority_todo">Ưu tiên cần làm</option>
                            <option value="shortest_first">Ít câu hỏi nhất</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      )}

                      {/* Desktop/Tablet Search Input (Hidden on mobile where dedicated top row is shown) */}
                      {showSearchInput && (
                        <div
                          className={`relative hidden sm:block ${
                            showTopicDropdown || showMathTrackFilter
                              ? 'w-full lg:w-48 shrink-0'
                              : 'flex-1 min-w-[170px]'
                          }`}
                        >
                          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            ref={pickerSearchInputRef}
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={
                              isVietnameseTntvExamScope
                                ? 'Tìm đề (gõ không dấu)...'
                                : 'Tìm nhanh (/)...'
                            }
                            aria-label="Tìm kiếm trong danh sách"
                            className="w-full min-h-[38px] pl-9 pr-8 py-1.5 rounded-xl border border-slate-300 bg-white focus:border-sky-500 focus:outline-none text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-500"
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              onClick={() => setSearchQuery('')}
                              aria-label="Xóa từ khóa tìm kiếm"
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}

                      {hasActiveNarrowFilter && (
                        <button
                          type="button"
                          onClick={resetNarrowFilters}
                          className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Đặt lại</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Modal Scrollable List Body with Subtle Scroll-Bottom Fade */}
            <div className="relative flex-1 min-h-0 flex flex-col">
              <div className="flex-1 overflow-y-auto px-4 sm:px-6 pt-3.5 sm:pt-4 pb-7 space-y-2.5 bg-slate-50/60">
              {/* List 1: Bộ đề — Grouped by Lesson/Theme with 1-Tap Quick-Jump & Responsive 2/3-Col Cards */}
              {pickerMode === 'exam' &&
                (displayExams.length === 0 ? (
                  renderEmptyIslandState('bộ đề')
                ) : filteredExams.length === 0 ? (
                  renderSmartEmptyState('bộ đề')
                ) : (
                  (() => {
                    const examGroups = organizedExamGroups;
                    const activeGroupId = activeExamGroupId;
                    const visibleGroups = visibleExamGroups;

                    // Find the most recent in-progress exam draft in current filtered list for 1-click resume
                    const resumeCandidate = (() => {
                      let latest: {
                        exam: ExamMeta;
                        draft: SavedSession;
                        qsLength: number;
                        rowStudyMode: StudyMode;
                        effectiveDuration: number;
                      } | null = null;
                      for (const ex of filteredExams) {
                        const rowMode: StudyMode =
                          ex.defaultStudyMode === 'mock_exam' ? 'mock_exam' : studyMode;
                        const d = findDraftForTarget('exam', ex.id, rowMode);
                        if (!d) continue;
                        if (
                          !latest ||
                          (d.updatedAtIso ?? '').localeCompare(latest.draft.updatedAtIso ?? '') > 0
                        ) {
                          latest = {
                            exam: ex,
                            draft: d,
                            qsLength: getQuestionsByExam(ex.id).length,
                            rowStudyMode: rowMode,
                            effectiveDuration: adminDurationOverride ?? ex.durationMinutes,
                          };
                        }
                      }
                      return latest;
                    })();

                    const renderExamCard = (
                      exam: ExamMeta,
                      groupId: string,
                      compactGrid: boolean,
                    ) => {
                      const qs = getQuestionsByExam(exam.id);
                      const hasQuestions = qs.length > 0;
                      const isDedicatedMock = exam.defaultStudyMode === 'mock_exam';
                      const rowStudyMode: StudyMode = isDedicatedMock ? 'mock_exam' : studyMode;
                      const rowIsMock = rowStudyMode === 'mock_exam';
                      const hasAudio = Boolean(
                        exam.hasListeningAudio ||
                          qs.some((q) => Boolean(q.audioUrl || q.audioScript)),
                      );
                      const draft = findDraftForTarget('exam', exam.id, rowStudyMode);
                      const best = findBestCompleted('exam', exam.id, rowStudyMode);
                      const practiceDraft = isDedicatedMock
                        ? findDraftForTarget('exam', exam.id, 'practice')
                        : undefined;
                      const practiceBest = isDedicatedMock
                        ? findBestCompleted('exam', exam.id, 'practice')
                        : null;
                      const effectiveDuration = adminDurationOverride ?? exam.durationMinutes;
                      const cardInfo = getExamCardDisplayInfo(exam, groupId);
                      const isDone = Boolean(!draft && best && best.accuracyPercent >= 80);
                      const isNeedsReview = Boolean(!draft && best && best.accuracyPercent < 80);
                      const isDraftOutdated = Boolean(
                        draft && qs.length > 0 && draft.questionIds.length !== qs.length,
                      );

                      const handleOpenExam = () => {
                        if (!hasQuestions) return;
                        launchItem({
                          mode: 'exam',
                          durationMinutes: effectiveDuration,
                          targetId: exam.id,
                          targetTitle: exam.title,
                          questionIds: qs.map((q) => q.id),
                          draft,
                          best,
                          overrideStudyMode: rowStudyMode,
                        });
                      };

                      return (
                        <div
                          key={exam.id}
                          role="button"
                          tabIndex={hasQuestions ? 0 : -1}
                          aria-disabled={!hasQuestions}
                          onClick={handleOpenExam}
                          onKeyDown={(e) => {
                            if (!hasQuestions) return;
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleOpenExam();
                            }
                          }}
                          className={`group rounded-xl bg-white border p-3.5 flex flex-col justify-between gap-2.5 transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                            !hasQuestions
                              ? 'border-slate-200 opacity-60 cursor-not-allowed'
                              : draft
                                ? 'border-amber-300 bg-amber-50/30 hover:border-amber-400 hover:bg-amber-50/60 cursor-pointer'
                                : isDone
                                  ? 'border-emerald-200/90 bg-emerald-50/20 hover:border-emerald-400 hover:bg-emerald-50/45 cursor-pointer'
                                  : 'border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 cursor-pointer'
                          }`}
                        >
                          {/* Top Content: Clean Title + Optional 1-Line Focus + Unboxed Metadata */}
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <p
                                className={`font-display font-extrabold text-slate-950 leading-snug group-hover:text-sky-900 ${
                                  compactGrid ? 'text-[15px]' : 'text-base'
                                }`}
                              >
                                {cardInfo.shortTitle}
                              </p>
                              {cardInfo.codeLabel && (
                                <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap shrink-0 pt-0.5 tabular-nums">
                                  {cardInfo.codeLabel}
                                </span>
                              )}
                            </div>

                            {cardInfo.subtitle && (
                              <p
                                className="text-xs sm:text-[13px] font-medium text-slate-600 line-clamp-1"
                                title={cardInfo.subtitle}
                              >
                                {cardInfo.subtitle}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-medium text-slate-500 tabular-nums pt-0.5">
                              {isEnglishSubject && exam.semester && (
                                <>
                                  <span className="font-bold text-indigo-700">
                                    {exam.semester === 'hk1' ? 'HK1' : 'HK2'}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                </>
                              )}
                              <span>{qs.length} câu</span>
                              {hasQuestions && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{effectiveDuration} phút</span>
                                </>
                              )}
                              {cardInfo.difficultyLabel && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    className={`font-semibold ${
                                      cardInfo.difficultyLabel === 'Nâng cao'
                                        ? 'text-rose-700'
                                        : 'text-slate-600'
                                    }`}
                                  >
                                    {cardInfo.difficultyLabel}
                                  </span>
                                </>
                              )}
                              {hasAudio && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="inline-flex items-center gap-1 text-indigo-700 font-semibold">
                                    <Headphones className="w-3 h-3 shrink-0" />
                                    Có nghe
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Footer Row: Dual-Coded Status on Left, Clean Actions on Right */}
                          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                            <div className="min-w-0 flex items-center gap-1.5 text-xs tabular-nums">
                              {!hasQuestions ? (
                                <span className="font-semibold text-slate-400">Đang cập nhật</span>
                              ) : draft ? (
                                <span className="inline-flex items-center gap-1 font-bold text-amber-700 truncate">
                                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">
                                    Đang làm {Math.min(draft.currentIndex + 1, Math.max(1, draft.questionIds.length))}/
                                    {Math.max(1, draft.questionIds.length)}
                                  </span>
                                </span>
                              ) : isDone && best ? (
                                <span className="inline-flex items-center gap-1 font-bold text-emerald-700 truncate">
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">
                                    Đạt {best.accuracyPercent}%
                                  </span>
                                </span>
                              ) : isNeedsReview && best ? (
                                <span className="inline-flex items-center gap-1 font-bold text-amber-700 truncate">
                                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">
                                    {best.accuracyPercent}% · Cần ôn
                                  </span>
                                </span>
                              ) : (
                                <span className="font-medium text-slate-400">Chưa làm</span>
                              )}
                            </div>

                            {hasQuestions && (
                              <div className="flex items-center gap-1.5 shrink-0">
                                {isDedicatedMock && !draft && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      launchItem({
                                        mode: 'exam',
                                        durationMinutes: effectiveDuration,
                                        targetId: exam.id,
                                        targetTitle: exam.title,
                                        questionIds: qs.map((q) => q.id),
                                        draft: practiceDraft,
                                        best: practiceBest,
                                        overrideStudyMode: 'practice',
                                      });
                                    }}
                                    className="hidden sm:inline-flex items-center min-h-[32px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer transition-colors"
                                  >
                                    Luyện tập
                                  </button>
                                )}
                                {draft && (
                                  <button
                                    type="button"
                                    title={isDraftOutdated ? `Làm mới theo bộ ${qs.length} câu` : 'Làm lại từ đầu'}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      launchItem({
                                        mode: 'exam',
                                        durationMinutes: effectiveDuration,
                                        targetId: exam.id,
                                        targetTitle: exam.title,
                                        questionIds: qs.map((q) => q.id),
                                        draft,
                                        best,
                                        forceFresh: true,
                                        overrideStudyMode: rowStudyMode,
                                      });
                                    }}
                                    className="inline-flex items-center min-h-[32px] px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 whitespace-nowrap cursor-pointer transition-colors"
                                  >
                                    Làm mới
                                  </button>
                                )}
                                {onOpenPrintWorksheet && (
                                  <button
                                    type="button"
                                    title="In đề màu / Lưu PDF chuẩn A4"
                                    aria-label={`In đề ${exam.title}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenPrintWorksheet({
                                        subjectId: selectedSubjectId,
                                        subjectName: getSubjectMeta(selectedSubjectId).name,
                                        title: exam.title,
                                        subtitle: `${getSubjectMeta(selectedSubjectId).name} · Lớp 4`,
                                        durationMinutes: effectiveDuration,
                                        defaultTemplate: 'exam',
                                        questions: qs,
                                      });
                                    }}
                                    className="inline-flex items-center justify-center gap-1 min-h-[32px] px-2 rounded-lg border border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50 text-slate-600 hover:text-sky-800 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
                                  >
                                    <Printer className="w-3.5 h-3.5 shrink-0" />
                                    <span className="hidden sm:inline">PDF</span>
                                  </button>
                                )}
                                <span
                                  className={`inline-flex items-center gap-0.5 text-xs sm:text-sm font-extrabold whitespace-nowrap pl-0.5 ${
                                    draft || rowIsMock ? 'text-amber-700' : 'text-sky-700'
                                  }`}
                                >
                                  <span>
                                    {draft ? 'Tiếp tục' : rowIsMock ? 'Thi thử' : 'Làm bài'}
                                  </span>
                                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    };

                    return (
                      <div className="space-y-4">
                        {/* Conditional 1-Click Resume Bar — appears ONLY when student has an active draft */}
                        {resumeCandidate && (
                          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 flex items-center justify-between gap-3">
                            <div className="min-w-0 flex items-center gap-2.5">
                              <RotateCcw className="w-4 h-4 text-amber-700 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-amber-800">
                                  Đang làm dở · Câu{' '}
                                  {Math.min(
                                    resumeCandidate.draft.currentIndex + 1,
                                    Math.max(1, resumeCandidate.draft.questionIds.length),
                                  )}
                                  /{Math.max(1, resumeCandidate.draft.questionIds.length)}
                                </p>
                                <p className="font-display text-sm font-extrabold text-slate-950 truncate">
                                  {resumeCandidate.exam.title}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                launchItem({
                                  mode: 'exam',
                                  durationMinutes: resumeCandidate.effectiveDuration,
                                  targetId: resumeCandidate.exam.id,
                                  targetTitle: resumeCandidate.exam.title,
                                  questionIds: getQuestionsByExam(resumeCandidate.exam.id).map(
                                    (q) => q.id,
                                  ),
                                  draft: resumeCandidate.draft,
                                  best: findBestCompleted(
                                    'exam',
                                    resumeCandidate.exam.id,
                                    resumeCandidate.rowStudyMode,
                                  ),
                                  overrideStudyMode: resumeCandidate.rowStudyMode,
                                });
                              }}
                              className="inline-flex items-center gap-1 min-h-[36px] px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                            >
                              <span>Tiếp tục</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        )}

                        {/* 1-Tap Quick-Jump Strip when 2+ groups exist (e.g. Bài 15 → Bài 23) */}
                        {examGroups.length >= 2 && (
                          <div
                            role="group"
                            aria-label="Chọn nhanh nhóm bộ đề"
                            className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-0.5 px-0.5"
                          >
                            <button
                              type="button"
                              aria-pressed={activeGroupId === 'all'}
                              onClick={() => {
                                audioManager.play('click');
                                setSelectedExamGroupId('all');
                              }}
                              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                activeGroupId === 'all'
                                  ? 'bg-sky-600 text-white shadow-xs'
                                  : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-800'
                              }`}
                            >
                              Tất cả ({examGroups.length})
                            </button>
                            {examGroups.map((group) => {
                              const groupDoneCount = group.exams.filter((ex) => {
                                const m: StudyMode =
                                  ex.defaultStudyMode === 'mock_exam' ? 'mock_exam' : studyMode;
                                const b = findBestCompleted('exam', ex.id, m);
                                return b !== null && b.accuracyPercent >= 80;
                              }).length;
                              const isAllDone =
                                group.exams.length > 0 && groupDoneCount === group.exams.length;
                              const isSelected = activeGroupId === group.id;
                              return (
                                <button
                                  key={group.id}
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => {
                                    audioManager.play('click');
                                    setSelectedExamGroupId(group.id);
                                    setCollapsedExamGroupIds((prev) => ({
                                      ...prev,
                                      [group.id]: false,
                                    }));
                                  }}
                                  className={`inline-flex items-center gap-1 min-h-[34px] px-3 py-1 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                    isSelected
                                      ? 'bg-sky-600 text-white shadow-xs'
                                      : isAllDone
                                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 hover:border-emerald-400'
                                        : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-800'
                                  }`}
                                >
                                  {isAllDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                                  <span>{group.jumpLabel}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Grouped Exam Sections */}
                        <div className="space-y-6">
                          {visibleGroups.map((group) => {
                            const completedCount = group.exams.filter((ex) => {
                              const m: StudyMode =
                                ex.defaultStudyMode === 'mock_exam' ? 'mock_exam' : studyMode;
                              const b = findBestCompleted('exam', ex.id, m);
                              return b !== null && b.accuracyPercent >= 80;
                            }).length;
                            const completionPct =
                              group.exams.length > 0
                                ? Math.round((completedCount / group.exams.length) * 100)
                                : 0;
                            const canCollapse =
                              visibleGroups.length > 1 && !normalizedQuery;
                            const explicitCollapse = collapsedExamGroupIds[group.id];
                            const isCollapsed = Boolean(
                              canCollapse &&
                                (explicitCollapse !== undefined
                                  ? explicitCollapse
                                  : group.collapsibleByDefault),
                            );

                            const headerBorderClass =
                              group.accentTone === 'rose'
                                ? 'border-rose-200/90'
                                : group.accentTone === 'indigo'
                                  ? 'border-indigo-200/90'
                                  : 'border-slate-200';
                            const headerTitleClass =
                              group.accentTone === 'rose'
                                ? 'text-rose-900'
                                : group.accentTone === 'indigo'
                                  ? 'text-indigo-950'
                                  : 'text-slate-900';

                            return (
                              <section key={group.id} className="space-y-2.5">
                                {group.themeKicker && activeGroupId === 'all' && (
                                  <p className="text-xs font-extrabold text-sky-700 px-0.5 pt-1">
                                    {group.themeKicker}
                                  </p>
                                )}

                                <div
                                  className={`pb-2 border-b ${headerBorderClass} flex items-center justify-between gap-3`}
                                >
                                  <div className="min-w-0">
                                    <h3
                                      className={`font-display text-sm sm:text-base font-extrabold leading-snug ${headerTitleClass}`}
                                    >
                                      {group.title}
                                    </h3>
                                  </div>

                                  <div className="flex items-center gap-2.5 shrink-0">
                                    <div className="hidden sm:flex items-center gap-2">
                                      <div className="w-14 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                                        <div
                                          className={`h-full rounded-full transition-all ${
                                            completionPct === 100 ? 'bg-emerald-500' : 'bg-sky-500'
                                          }`}
                                          style={{ width: `${completionPct}%` }}
                                        />
                                      </div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-500 tabular-nums whitespace-nowrap">
                                      {completedCount}/{group.exams.length} đề
                                    </span>
                                    {canCollapse && (
                                      <button
                                        type="button"
                                        aria-expanded={!isCollapsed}
                                        aria-label={`${isCollapsed ? 'Mở rộng' : 'Thu gọn'} ${group.title}`}
                                        onClick={() => {
                                          audioManager.play('click');
                                          setCollapsedExamGroupIds((prev) => ({
                                            ...prev,
                                            [group.id]: !isCollapsed,
                                          }));
                                        }}
                                        className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer transition-colors"
                                      >
                                        <ChevronDown
                                          className={`w-4 h-4 transition-transform ${
                                            isCollapsed ? '' : 'rotate-180'
                                          }`}
                                        />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {!isCollapsed && (
                                  <div
                                    className={
                                      group.gridCols === 3
                                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5'
                                        : 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                                    }
                                  >
                                    {group.exams.map((exam) =>
                                      renderExamCard(exam, group.id, group.gridCols === 3),
                                    )}
                                  </div>
                                )}
                              </section>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()
                ))}

              {/* List 2: Chuyên đề */}
              {pickerMode === 'topic' &&
                (topics.length === 0 ? (
                  renderEmptyIslandState('chuyên đề')
                ) : filteredTopics.length === 0 ? (
                  renderSmartEmptyState('chuyên đề')
                ) : (
                  (() => {
                    const renderTopicRow = (topic: TopicMeta, idx: number) => {
                      const qs = getScopedQuestionsByTopic(topic.id);
                      const hasQuestions = qs.length > 0;
                      const lessons = getLessonsByTopic(topic.id).filter((lesson) =>
                        isViolympicSubject
                          ? selectedViolympicLevel === 'all' ||
                            getScopedQuestionsByLesson(lesson.id).length > 0
                          : matchesSemester(lesson.semester ?? topic.semester),
                      );
                      const scopedTargetId = isViolympicSubject
                        ? buildViolympicScopedTargetId(topic.id, selectedViolympicLevel)
                        : topic.id;
                      const scopedTargetTitle =
                        isViolympicSubject && selectedViolympicLevel !== 'all'
                          ? `${topic.title} (${activeViolympicLevelLabel})`
                          : topic.title;
                      const draft = findDraftForTarget('topic', scopedTargetId);
                      const best = findBestCompleted('topic', scopedTargetId);
                      const topicMinutes =
                        adminDurationOverride ??
                        Math.max(15, Math.min(60, Math.round(qs.length * 1.5)));
                      const indexLabel = getTopicIndexLabel(topic, idx);
                      const isChonLoc = topic.id === 'toan_hk2_cd_chon_loc';
                      const isTntvXa = topic.id === 'tv_hk2_cd_tntv_xa';
                      const childUnitLabel = isChonLoc
                        ? 'chủ đề'
                        : isTntvXa
                          ? 'đề'
                          : isVietnameseSubject && topic.topicCategory === 'skill'
                            ? 'phiếu'
                            : 'bài học';
                      const isDraftOutdated = Boolean(
                        draft && qs.length > 0 && draft.questionIds.length !== qs.length,
                      );

                      return (
                        <div
                          key={topic.id}
                          role="button"
                          tabIndex={hasQuestions ? 0 : -1}
                          aria-disabled={!hasQuestions}
                          onClick={() => {
                            if (!hasQuestions) return;
                            launchItem({
                              mode: 'topic',
                              durationMinutes: topicMinutes,
                              targetId: scopedTargetId,
                              targetTitle: scopedTargetTitle,
                              questionIds: qs.map((q) => q.id),
                              draft,
                              best,
                            });
                          }}
                          onKeyDown={(e) => {
                            if (!hasQuestions) return;
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              launchItem({
                                mode: 'topic',
                                durationMinutes: topicMinutes,
                                targetId: scopedTargetId,
                                targetTitle: scopedTargetTitle,
                                questionIds: qs.map((q) => q.id),
                                draft,
                                best,
                              });
                            }
                          }}
                          className={`group w-full rounded-2xl bg-white border border-slate-200 px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                            hasQuestions
                              ? 'hover:border-sky-400 hover:bg-sky-50/50 cursor-pointer'
                              : 'opacity-65 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`font-mono text-xs sm:text-sm font-bold text-slate-500 pt-0.5 shrink-0 tabular-nums whitespace-nowrap ${
                                indexLabel.length > 2 ? 'w-11' : 'w-7'
                              }`}
                            >
                              {indexLabel}
                            </span>
                            <div className="min-w-0 space-y-1">
                              <p className="font-display text-base sm:text-[17px] font-extrabold text-slate-950 leading-snug group-hover:text-sky-900">
                                {topic.title}
                              </p>
                              <p className="text-sm text-slate-600 line-clamp-1">
                                {topic.description}
                              </p>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-slate-600 tabular-nums">
                                {isEnglishSubject && topic.semester && (
                                  <>
                                    <span className="font-extrabold text-indigo-700">
                                      {topic.semester === 'hk1' ? 'HK1' : 'HK2'}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                {isViolympicSubject && selectedViolympicLevel !== 'all' && (
                                  <>
                                    <span className="font-extrabold text-rose-700">
                                      {activeViolympicLevelLabel}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                <span>
                                  {lessons.length} {childUnitLabel}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{qs.length} câu hỏi</span>
                                {hasQuestions && isMockMode && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1 text-amber-800 font-semibold">
                                      <Clock className="w-3.5 h-3.5" />
                                      {topicMinutes} phút
                                    </span>
                                  </>
                                )}
                                {draft && renderDraftMeta(draft, qs.length)}
                                {!draft && best && renderBestMeta(best)}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {hasQuestions ? (
                              <>
                                {lessons.length > 1 && lessonsAccess === 'allowed' && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openTopicLessons(topic.id);
                                    }}
                                    className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white hover:border-sky-300 text-xs font-bold text-slate-700 hover:text-sky-800 whitespace-nowrap cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                                  >
                                    {isChonLoc
                                      ? 'Xem chủ đề'
                                      : isTntvXa
                                        ? 'Xem đề'
                                        : isVietnameseSubject && topic.topicCategory === 'skill'
                                          ? 'Xem phiếu'
                                          : 'Xem bài'}
                                  </button>
                                )}
                                {draft && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      launchItem({
                                        mode: 'topic',
                                        durationMinutes: topicMinutes,
                                        targetId: scopedTargetId,
                                        targetTitle: scopedTargetTitle,
                                        questionIds: qs.map((q) => q.id),
                                        draft,
                                        best,
                                        forceFresh: true,
                                      });
                                    }}
                                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                      isDraftOutdated
                                        ? 'border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800'
                                        : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-700'
                                    }`}
                                  >
                                    {isDraftOutdated ? `Làm mới (${qs.length} câu)` : 'Làm mới'}
                                  </button>
                                )}
                                {onOpenPrintWorksheet && (
                                  <button
                                    type="button"
                                    title="In phiếu màu / Lưu PDF chuẩn A4"
                                    aria-label={`In chuyên đề ${scopedTargetTitle}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenPrintWorksheet({
                                        subjectId: selectedSubjectId,
                                        subjectName: getSubjectMeta(selectedSubjectId).name,
                                        title: scopedTargetTitle,
                                        subtitle: `${getSubjectMeta(selectedSubjectId).name} · Lớp 4`,
                                        durationMinutes: topicMinutes,
                                        defaultTemplate: 'worksheet',
                                        questions: qs,
                                      });
                                    }}
                                    className="inline-flex items-center justify-center gap-1.5 min-h-[34px] px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50/80 hover:bg-sky-100 text-sky-800 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                                  >
                                    <Printer className="w-3.5 h-3.5 shrink-0" />
                                    <span className="hidden md:inline">In PDF</span>
                                  </button>
                                )}
                                <span
                                  className={`inline-flex items-center gap-1 text-sm font-extrabold whitespace-nowrap ${
                                    draft || isMockMode ? 'text-amber-700' : 'text-sky-700'
                                  }`}
                                >
                                  <span className="hidden sm:inline">
                                    {draft ? 'Tiếp tục' : isMockMode ? 'Thi thử' : 'Làm bài'}
                                  </span>
                                  <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                                </span>
                              </>
                            ) : (
                              <span className="text-xs font-bold text-slate-400 whitespace-nowrap">
                                Chưa có câu hỏi
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    };

                    if (isEnglishSubject) {
                      const skillTopics = filteredTopics.filter((t) => t.topicCategory !== 'unit');
                      const unitTopics = filteredTopics.filter((t) => t.topicCategory === 'unit');
                      return (
                        <div className="space-y-5">
                          {skillTopics.length > 0 && (
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                  Chuyên đề kỹ năng trọng tâm (Nghe hiểu, Xem giờ, Sắp xếp câu...)
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {skillTopics.length} chuyên đề
                                </span>
                              </div>
                              {skillTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                            </div>
                          )}
                          {unitTopics.length > 0 && (
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                  <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                    Tổng hợp trọn bộ theo Unit SGK
                                  </h3>
                                  <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                    {unitTopics.length} chủ đề
                                  </span>
                                </div>
                                {unitTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                              </div>
                            )}
                          </div>
                        );
                      }

                      if (isMathSubject) {
                        const sgkTopics = filteredTopics.filter((t) => getMathTrack(t) === 'sgk');
                        const iqTopics = filteredTopics.filter((t) => getMathTrack(t) === 'iq24');
                        const chonLocTopics = filteredTopics.filter(
                          (t) => getMathTrack(t) === 'chon_loc',
                        );
                        const hk1Sgk = sgkTopics.filter((t) => (t.semester ?? 'hk1') === 'hk1');
                        const hk2Sgk = sgkTopics.filter((t) => t.semester === 'hk2');
                        const chonLocUnitCount = chonLocTopics.reduce(
                          (sum, t) => sum + getLessonsByTopic(t.id).length,
                          0,
                        );

                        return (
                          <div className="space-y-5">
                            {sgkTopics.length > 0 &&
                              (selectedSemester === 'all' && hk1Sgk.length > 0 && hk2Sgk.length > 0 ? (
                                <>
                                  <div className="space-y-2.5">
                                    <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                      <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                        Học kì 1 · SGK Toán 4
                                      </h3>
                                      <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                        {hk1Sgk.length} chủ đề
                                      </span>
                                    </div>
                                    {hk1Sgk.map((topic, idx) => renderTopicRow(topic, idx))}
                                  </div>
                                  <div className="space-y-2.5">
                                    <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                      <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                        Học kì 2 · SGK Toán 4
                                      </h3>
                                      <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                        {hk2Sgk.length} chủ đề
                                      </span>
                                    </div>
                                    {hk2Sgk.map((topic, idx) => renderTopicRow(topic, idx))}
                                  </div>
                                </>
                              ) : (
                                <div className="space-y-2.5">
                                  <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                    <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                      Chương trình SGK Toán 4
                                    </h3>
                                  <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                    {sgkTopics.length} chủ đề
                                  </span>
                                </div>
                                {sgkTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                              </div>
                            ))}

                          {iqTopics.length > 0 && (
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                  Tuyển tập Bồi dưỡng Toán 4 (Chuyên đề 1–24)
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {normalizedQuery
                                    ? `${iqTopics.length} chuyên đề`
                                    : `Đã có ${iqTopics.length}/24 chuyên đề`}
                                </span>
                              </div>
                              {iqTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                            </div>
                          )}

                          {chonLocTopics.length > 0 && (
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                  Toán chọn lọc – nâng cao (216 bài)
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {chonLocUnitCount} chủ đề tư duy
                                </span>
                              </div>
                              {chonLocTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    if (isVietnameseSubject) {
                      const specialistTopics = filteredTopics.filter(
                        (t) => t.topicCategory === 'skill',
                      );
                      const regularTopics = filteredTopics.filter(
                        (t) => t.topicCategory !== 'skill',
                      );
                      if (specialistTopics.length > 0 && regularTopics.length > 0) {
                        const hk1Regular = regularTopics.filter(
                          (t) => (t.semester ?? 'hk1') === 'hk1',
                        );
                        const hk2Regular = regularTopics.filter((t) => t.semester === 'hk2');
                        return (
                          <div className="space-y-5">
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                  Chuyên đề chuyên sâu Tiếng Việt 4
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {specialistTopics.length} chuyên đề
                                </span>
                              </div>
                              {specialistTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                            </div>
                            {selectedSemester === 'all' &&
                            hk1Regular.length > 0 &&
                            hk2Regular.length > 0 ? (
                              <>
                                <div className="space-y-2.5">
                                  <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                    <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                      Học kì 2 · Luyện tập theo Tuần SGK
                                    </h3>
                                    <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                      {hk2Regular.length} tuần
                                    </span>
                                  </div>
                                  {hk2Regular.map((topic, idx) => renderTopicRow(topic, idx))}
                                </div>
                                <div className="space-y-2.5">
                                  <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                    <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                      Học kì 1
                                    </h3>
                                    <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                      {hk1Regular.length} chuyên đề
                                    </span>
                                  </div>
                                  {hk1Regular.map((topic, idx) => renderTopicRow(topic, idx))}
                                </div>
                              </>
                            ) : (
                              <div className="space-y-2.5">
                                <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                  <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                    Luyện tập theo Tuần SGK
                                  </h3>
                                  <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                    {regularTopics.length} tuần
                                  </span>
                                </div>
                                {regularTopics.map((topic, idx) => renderTopicRow(topic, idx))}
                              </div>
                            )}
                          </div>
                        );
                      }
                    }

                    if (selectedSemester === 'all' && subjectHasMultipleSemesters) {
                      const hk1Topics = filteredTopics.filter(
                        (t) => (t.semester ?? 'hk1') === 'hk1',
                      );
                      const hk2Topics = filteredTopics.filter((t) => t.semester === 'hk2');
                      if (hk1Topics.length > 0 && hk2Topics.length > 0) {
                        return (
                          <div className="space-y-5">
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                  Học kì 1
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {hk1Topics.length} chuyên đề
                                </span>
                              </div>
                              {hk1Topics.map((topic, idx) => renderTopicRow(topic, idx))}
                            </div>
                            <div className="space-y-2.5">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                  Học kì 2
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {hk2Topics.length} chuyên đề
                                </span>
                              </div>
                              {hk2Topics.map((topic, idx) => renderTopicRow(topic, idx))}
                            </div>
                          </div>
                        );
                      }
                    }

                    return filteredTopics.map((topic, idx) => renderTopicRow(topic, idx));
                  })()
                ))}

              {/* List 3: Bài học (English: Expandable Unit -> 5 Skills | Other subjects: grouped by Topic) */}
              {pickerMode === 'lesson' &&
                (subjectLessons.length === 0 ? (
                  renderEmptyIslandState('bài học')
                ) : filteredLessonGroups.length === 0 ? (
                  renderSmartEmptyState('bài học')
                ) : isEnglishSubject && englishLessonTab === 'units' ? (
                  <div className="space-y-2.5">
                    {filteredLessonGroups.map(({ topic, lessons }, groupIdx) => {
                      const isExpanded =
                        Boolean(normalizedQuery) ||
                        expandedUnitIds[topic.id] === true ||
                        (Object.keys(expandedUnitIds).length === 0 && groupIdx === 0);
                      const unitQuestionCount = lessons.reduce(
                        (sum, l) => sum + getQuestionsByLesson(l.id).length,
                        0,
                      );
                      const completedInUnit = lessons.filter((l) =>
                        Boolean(findBestCompleted('lesson', l.id)),
                      ).length;
                      const hasDraftInUnit = lessons.some((l) =>
                        Boolean(findDraftForTarget('lesson', l.id)),
                      );

                      return (
                        <div
                          key={topic.id}
                          className="rounded-2xl bg-white border border-slate-200 overflow-hidden transition-colors"
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => {
                              audioManager.play('click');
                              setExpandedUnitIds((prev) => ({
                                ...prev,
                                [topic.id]: !isExpanded,
                              }));
                            }}
                            className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <p className="font-display text-base sm:text-[17px] font-extrabold text-slate-950 leading-snug">
                                {topic.title}
                              </p>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                                {topic.semester && (
                                  <>
                                    <span className="font-extrabold text-indigo-700">
                                      {topic.semester === 'hk1' ? 'HK1' : 'HK2'}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                <span>{lessons.length} phần kỹ năng</span>
                                <span aria-hidden="true">·</span>
                                <span>{unitQuestionCount} câu hỏi</span>
                                {completedInUnit > 0 && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-emerald-700 font-bold">
                                      Đã xong {completedInUnit}/{lessons.length}
                                    </span>
                                  </>
                                )}
                                {hasDraftInUnit && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-amber-700 font-bold">
                                      Đang làm dở
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 text-slate-700 shrink-0">
                              {isExpanded ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </span>
                          </button>

                          {isExpanded && (
                            <div className="px-3 sm:px-4 pb-3.5 pt-2 border-t border-slate-100 bg-slate-50/70 space-y-2">
                              {lessons.map((lesson, lIdx) => {
                                const qs = getQuestionsByLesson(lesson.id);
                                const hasQuestions = qs.length > 0;
                                const draft = findDraftForTarget('lesson', lesson.id);
                                const best = findBestCompleted('lesson', lesson.id);
                                const linkedLearningRes = learningResourceByLinkedLessonId.get(
                                  lesson.id,
                                );
                                const lessonMinutes =
                                  adminDurationOverride ?? Math.max(5, lesson.estimatedMinutes);

                                return (
                                  <div
                                    key={lesson.id}
                                    role="button"
                                    tabIndex={hasQuestions ? 0 : -1}
                                    aria-disabled={!hasQuestions}
                                    onClick={() => {
                                      if (!hasQuestions) return;
                                      launchItem({
                                        mode: 'lesson',
                                        durationMinutes: lessonMinutes,
                                        targetId: lesson.id,
                                        targetTitle: lesson.title,
                                        questionIds: qs.map((q) => q.id),
                                        draft,
                                        best,
                                      });
                                    }}
                                    onKeyDown={(e) => {
                                      if (!hasQuestions) return;
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        launchItem({
                                          mode: 'lesson',
                                          durationMinutes: lessonMinutes,
                                          targetId: lesson.id,
                                          targetTitle: lesson.title,
                                          questionIds: qs.map((q) => q.id),
                                          draft,
                                          best,
                                        });
                                      }
                                    }}
                                    className={`group w-full rounded-xl bg-white border border-slate-200 px-3.5 sm:px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                                      hasQuestions
                                        ? 'hover:border-sky-400 hover:bg-sky-50/50 cursor-pointer'
                                        : 'opacity-65 cursor-not-allowed'
                                    }`}
                                  >
                                    <div className="flex items-center gap-3 min-w-0">
                                      <span className="font-mono text-xs font-extrabold text-indigo-700 bg-indigo-50 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 tabular-nums">
                                        {lIdx + 1}
                                      </span>
                                      <div className="min-w-0">
                                        <p className="font-display text-sm sm:text-[15px] font-extrabold text-slate-950 leading-snug group-hover:text-sky-900">
                                          {lesson.title}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-medium text-slate-600 mt-0.5 tabular-nums">
                                          <span>{qs.length} câu hỏi</span>
                                          {draft && renderDraftMeta(draft, qs.length)}
                                          {!draft && best && renderBestMeta(best)}
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0 ml-auto">
                                      {linkedLearningRes && (
                                        <button
                                          type="button"
                                          title={`Mở ${linkedLearningRes.title}`}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            audioManager.play('portal');
                                            setPickerMode(null);
                                            setLearningOpenedFromLibrary(false);
                                            setActiveLearningResource(linkedLearningRes);
                                          }}
                                          className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                                        >
                                          <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                                          <span>Chơi Ô chữ</span>
                                        </button>
                                      )}
                                      {hasQuestions && onOpenPrintWorksheet && (
                                        <button
                                          type="button"
                                          title="In phiếu màu / Lưu PDF chuẩn A4"
                                          aria-label={`In bài ${lesson.title}`}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            onOpenPrintWorksheet({
                                              subjectId: selectedSubjectId,
                                              subjectName: getSubjectMeta(selectedSubjectId).name,
                                              title: lesson.title,
                                              subtitle: `${getSubjectMeta(selectedSubjectId).name} · Lớp 4`,
                                              defaultTemplate: 'worksheet',
                                              questions: qs,
                                            });
                                          }}
                                          className="inline-flex items-center justify-center gap-1 min-h-[32px] px-2.5 py-1 rounded-lg border border-sky-200 bg-sky-50/80 hover:bg-sky-100 text-sky-800 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                                        >
                                          <Printer className="w-3.5 h-3.5 shrink-0" />
                                          <span className="hidden md:inline">In PDF</span>
                                        </button>
                                      )}
                                      {hasQuestions && (
                                        <span
                                          className={`inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold whitespace-nowrap ${
                                            draft || isMockMode ? 'text-amber-700' : 'text-sky-700'
                                          }`}
                                        >
                                          <span className="hidden sm:inline">
                                            {draft ? 'Tiếp tục' : isMockMode ? 'Thi thử' : 'Làm bài'}
                                          </span>
                                          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  (() => {
                    const renderStandardLessonRow = (lesson: LessonMeta, lessonIdx: number) => {
                      const qs = getScopedQuestionsByLesson(lesson.id);
                      const hasQuestions = qs.length > 0;
                      const scopedTargetId = isViolympicSubject
                        ? buildViolympicScopedTargetId(lesson.id, selectedViolympicLevel)
                        : lesson.id;
                      const scopedTargetTitle =
                        isViolympicSubject && selectedViolympicLevel !== 'all'
                          ? `${lesson.title} (${activeViolympicLevelLabel})`
                          : lesson.title;
                      const draft = findDraftForTarget('lesson', scopedTargetId);
                      const best = findBestCompleted('lesson', scopedTargetId);
                      const linkedSim = simulationByLinkedLessonId.get(lesson.id);
                      const linkedLearningRes = learningResourceByLinkedLessonId.get(lesson.id);
                      const lessonMinutes =
                        adminDurationOverride ?? Math.max(5, lesson.estimatedMinutes);

                      return (
                        <div
                          key={lesson.id}
                          role="button"
                          tabIndex={hasQuestions ? 0 : -1}
                          aria-disabled={!hasQuestions}
                          onClick={() => {
                            if (!hasQuestions) return;
                            launchItem({
                              mode: 'lesson',
                              durationMinutes: lessonMinutes,
                              targetId: scopedTargetId,
                              targetTitle: scopedTargetTitle,
                              questionIds: qs.map((q) => q.id),
                              draft,
                              best,
                            });
                          }}
                          onKeyDown={(e) => {
                            if (!hasQuestions) return;
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              launchItem({
                                mode: 'lesson',
                                durationMinutes: lessonMinutes,
                                targetId: scopedTargetId,
                                targetTitle: scopedTargetTitle,
                                questionIds: qs.map((q) => q.id),
                                draft,
                                best,
                              });
                            }
                          }}
                          className={`group w-full rounded-2xl bg-white border border-slate-200 px-4 sm:px-5 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 transition-all focus-visible:outline-2 focus-visible:outline-sky-600 ${
                            hasQuestions
                              ? 'hover:border-sky-400 hover:bg-sky-50/50 cursor-pointer'
                              : linkedSim || linkedLearningRes
                                ? 'border-indigo-200/80'
                                : 'opacity-65 cursor-not-allowed'
                          }`}
                        >
                          <div
                            className={`flex items-center gap-3.5 min-w-0 ${
                              !hasQuestions && (linkedSim || linkedLearningRes) ? 'opacity-75' : ''
                            }`}
                          >
                            <span className="font-mono text-sm font-bold text-slate-500 w-7 shrink-0 tabular-nums">
                              {String(lessonIdx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <p className="font-display text-base sm:text-[17px] font-extrabold text-slate-950 leading-snug group-hover:text-sky-900">
                                {lesson.title}
                              </p>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-slate-600 mt-0.5 tabular-nums">
                                {isEnglishSubject && lesson.semester && (
                                  <>
                                    <span className="font-extrabold text-indigo-700">
                                      {lesson.semester === 'hk1' ? 'HK1' : 'HK2'}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                {isViolympicSubject && selectedViolympicLevel !== 'all' && (
                                  <>
                                    <span className="font-extrabold text-rose-700">
                                      {activeViolympicLevelLabel}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                <span>{qs.length} câu hỏi</span>
                                {hasQuestions && isMockMode && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1 text-amber-800 font-semibold">
                                      <Clock className="w-3.5 h-3.5" />
                                      {lessonMinutes} phút
                                    </span>
                                  </>
                                )}
                                {draft && renderDraftMeta(draft, qs.length)}
                                {!draft && best && renderBestMeta(best)}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 ml-auto">
                            {linkedLearningRes && (
                              <button
                                type="button"
                                title={`Mở ${linkedLearningRes.title}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  audioManager.play('portal');
                                  setPickerMode(null);
                                  setLearningOpenedFromLibrary(false);
                                  setActiveLearningResource(linkedLearningRes);
                                }}
                                className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-xl border text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors ${
                                  linkedLearningRes.category === 'crossword'
                                    ? 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900'
                                    : linkedLearningRes.category === 'video_lesson'
                                      ? 'border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900'
                                      : linkedLearningRes.category === 'heyzine_comic'
                                        ? 'border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900'
                                        : 'border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-900'
                                }`}
                              >
                                {linkedLearningRes.category === 'crossword' ? (
                                  <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                                ) : linkedLearningRes.category === 'video_lesson' ? (
                                  <Video className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <BookMarked className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <span>
                                  {linkedLearningRes.category === 'crossword'
                                    ? 'Chơi Ô chữ'
                                    : linkedLearningRes.category === 'video_lesson'
                                      ? 'Xem Video bài giảng'
                                      : linkedLearningRes.category === 'heyzine_comic'
                                        ? 'Truyện tranh kiến thức'
                                        : 'Bài học lý thuyết'}
                                </span>
                              </button>
                            )}
                            {linkedSim && (
                              <button
                                type="button"
                                title={`Mở bài mô phỏng trực quan: ${linkedSim.title}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  audioManager.play('portal');
                                  setPickerMode(null);
                                  setSimOpenedFromLibrary(false);
                                  setActiveSimulation(linkedSim);
                                }}
                                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-xl border border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                              >
                                <FlaskConical className="w-3.5 h-3.5 shrink-0" />
                                <span>Xem mô phỏng</span>
                              </button>
                            )}
                            {hasQuestions ? (
                              <>
                                {draft && (() => {
                                  const isDraftOutdated =
                                    qs.length > 0 && draft.questionIds.length !== qs.length;
                                  return (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        launchItem({
                                          mode: 'lesson',
                                          durationMinutes: lessonMinutes,
                                          targetId: scopedTargetId,
                                          targetTitle: scopedTargetTitle,
                                          questionIds: qs.map((q) => q.id),
                                          draft,
                                          best,
                                          forceFresh: true,
                                        });
                                      }}
                                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                                        isDraftOutdated
                                          ? 'border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800'
                                          : 'border-slate-300 bg-white hover:bg-slate-100 text-slate-700'
                                      }`}
                                    >
                                      {isDraftOutdated ? `Làm mới (${qs.length} câu)` : 'Làm mới'}
                                    </button>
                                  );
                                })()}
                                {onOpenPrintWorksheet && (
                                  <button
                                    type="button"
                                    title="In phiếu màu / Lưu PDF chuẩn A4"
                                    aria-label={`In bài ${scopedTargetTitle}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onOpenPrintWorksheet({
                                        subjectId: selectedSubjectId,
                                        subjectName: getSubjectMeta(selectedSubjectId).name,
                                        title: scopedTargetTitle,
                                        subtitle: `${getSubjectMeta(selectedSubjectId).name} · Lớp 4`,
                                        durationMinutes: lessonMinutes,
                                        defaultTemplate: 'worksheet',
                                        questions: qs,
                                      });
                                    }}
                                    className="inline-flex items-center justify-center gap-1.5 min-h-[34px] px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50/80 hover:bg-sky-100 text-sky-800 text-xs font-extrabold whitespace-nowrap cursor-pointer transition-colors"
                                  >
                                    <Printer className="w-3.5 h-3.5 shrink-0" />
                                    <span className="hidden md:inline">In PDF</span>
                                  </button>
                                )}
                                <span
                                  className={`inline-flex items-center gap-1 text-sm font-extrabold whitespace-nowrap ${
                                    draft || isMockMode ? 'text-amber-700' : 'text-sky-700'
                                  }`}
                                >
                                  <span className="hidden sm:inline">
                                    {draft ? 'Tiếp tục' : isMockMode ? 'Thi thử' : 'Làm bài'}
                                  </span>
                                  <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                                </span>
                              </>
                            ) : (
                              <span className="text-xs font-bold text-slate-400 whitespace-nowrap">
                                Chưa có câu hỏi
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    };

                    if (isMathSubject && selectedTopicFilter === 'all') {
                      const sgkGroups = filteredLessonGroups.filter(
                        (g) => getMathTrack(g.topic) === 'sgk',
                      );
                      const iqGroups = filteredLessonGroups.filter(
                        (g) => getMathTrack(g.topic) === 'iq24',
                      );
                      const chonLocGroups = filteredLessonGroups.filter(
                        (g) => getMathTrack(g.topic) === 'chon_loc',
                      );
                      const sgkLessonTotal = sgkGroups.reduce(
                        (sum, g) => sum + g.lessons.length,
                        0,
                      );
                      const iqLessonTotal = iqGroups.reduce((sum, g) => sum + g.lessons.length, 0);
                      const chonLocLessonTotal = chonLocGroups.reduce(
                        (sum, g) => sum + g.lessons.length,
                        0,
                      );
                      const chonLocQuestionTotal = chonLocGroups.reduce(
                        (sum, g) =>
                          sum + g.lessons.reduce((ls, l) => ls + getQuestionsByLesson(l.id).length, 0),
                        0,
                      );

                      const renderMathAccordionCard = (
                        topic: TopicMeta,
                        lessons: LessonMeta[],
                        idx: number,
                        unitLabel: 'bài học' | 'chủ đề',
                        expandLabel: string,
                      ) => {
                        const isExpanded =
                          Boolean(normalizedQuery) || expandedSpecialistTopicIds[topic.id] === true;
                        const topicQuestionCount = lessons.reduce(
                          (sum, l) => sum + getQuestionsByLesson(l.id).length,
                          0,
                        );
                        const completedInTopic = lessons.filter((l) =>
                          Boolean(findBestCompleted('lesson', l.id)),
                        ).length;
                        const draftLessonCount = lessons.filter((l) =>
                          Boolean(findDraftForTarget('lesson', l.id)),
                        ).length;
                        const indexLabel = getTopicIndexLabel(topic, idx);

                        return (
                          <div
                            key={topic.id}
                            className="rounded-2xl bg-white border border-slate-200 overflow-hidden transition-colors"
                          >
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() => {
                                audioManager.play('click');
                                setExpandedSpecialistTopicIds((prev) => ({
                                  ...prev,
                                  [topic.id]: !isExpanded,
                                }));
                              }}
                              className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-sky-50/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <span
                                  className={`font-mono text-xs sm:text-sm font-bold text-slate-500 pt-0.5 shrink-0 tabular-nums whitespace-nowrap ${
                                    indexLabel.length > 2 ? 'w-11' : 'w-7'
                                  }`}
                                >
                                  {indexLabel}
                                </span>
                                <div className="min-w-0 space-y-0.5">
                                  <p className="font-display text-base sm:text-[17px] font-extrabold text-slate-950 leading-snug">
                                    {topic.title}
                                  </p>
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                                    <span>
                                      {lessons.length} {unitLabel}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{topicQuestionCount} câu hỏi</span>
                                    {completedInTopic > 0 && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                          Đã xong {completedInTopic}/{lessons.length}
                                        </span>
                                      </>
                                    )}
                                    {draftLessonCount > 0 && (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                                          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                                          Đang làm dở {draftLessonCount}{' '}
                                          {unitLabel === 'chủ đề' ? 'chủ đề' : 'bài'}
                                        </span>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 shrink-0 whitespace-nowrap">
                                <span className="hidden sm:inline">
                                  {isExpanded ? 'Thu gọn' : expandLabel}
                                </span>
                                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 text-slate-700">
                                  {isExpanded ? (
                                    <ChevronDown className="w-4 h-4" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4" />
                                  )}
                                </span>
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="px-3 sm:px-4 pb-3.5 pt-2 border-t border-slate-100 bg-slate-50/70 space-y-2">
                                {lessons.map((lesson, lessonIdx) =>
                                  renderStandardLessonRow(lesson, lessonIdx),
                                )}
                              </div>
                            )}
                          </div>
                        );
                      };

                      const showSgkBanner =
                        sgkGroups.length > 0 && (iqGroups.length > 0 || chonLocGroups.length > 0);

                      return (
                        <div className="space-y-6">
                          {sgkGroups.length > 0 && (
                            <div className="space-y-4">
                              {showSgkBanner && (
                                <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                  <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                    Chương trình SGK Toán 4
                                  </h3>
                                  <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                    {sgkGroups.length} chủ đề · {sgkLessonTotal} bài học
                                  </span>
                                </div>
                              )}
                              {sgkGroups.map(({ topic, lessons }) => (
                                <div key={topic.id} className="space-y-2">
                                  <div className="px-1 pt-0.5 pb-1 border-b border-slate-200/80 flex items-center justify-between gap-2">
                                    <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                      {selectedSemester === 'all' &&
                                        subjectHasMultipleSemesters &&
                                        topic.semester && (
                                          <span className="text-sky-700 mr-1.5">
                                            {topic.semester === 'hk1' ? 'HK1' : 'HK2'} ·
                                          </span>
                                        )}
                                      {topic.title}
                                    </h4>
                                    <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                      {lessons.length} bài học
                                    </span>
                                  </div>
                                  {lessons.map((lesson, lessonIdx) =>
                                    renderStandardLessonRow(lesson, lessonIdx),
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {iqGroups.length > 0 && (
                            <div className="space-y-2">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                  Tuyển tập Bồi dưỡng Toán 4 (Chuyên đề 1–24)
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {normalizedQuery
                                    ? `${iqGroups.length} chuyên đề`
                                    : `Đã có ${iqGroups.length}/24 chuyên đề`}{' '}
                                  · {iqLessonTotal} bài học
                                </span>
                              </div>
                              {iqGroups.map(({ topic, lessons }, idx) =>
                                renderMathAccordionCard(
                                  topic,
                                  lessons,
                                  idx,
                                  'bài học',
                                  'Xem bài học',
                                ),
                              )}
                            </div>
                          )}

                          {chonLocGroups.length > 0 && (
                            <div className="space-y-2">
                              <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                  Toán chọn lọc – nâng cao (216 bài)
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {chonLocLessonTotal} chủ đề · {chonLocQuestionTotal} câu hỏi
                                </span>
                              </div>
                              {chonLocGroups.map(({ topic, lessons }, idx) =>
                                renderMathAccordionCard(
                                  topic,
                                  lessons,
                                  idx,
                                  'chủ đề',
                                  'Xem chủ đề',
                                ),
                              )}
                            </div>
                          )}
                        </div>
                      );
                    }

                    const specialistLessonGroups = isVietnameseSubject
                      ? filteredLessonGroups.filter((g) => g.topic.topicCategory === 'skill')
                      : [];
                    const regularLessonGroups = isVietnameseSubject
                      ? filteredLessonGroups.filter((g) => g.topic.topicCategory !== 'skill')
                      : filteredLessonGroups;
                    const showCompactSpecialistDeck =
                      isVietnameseSubject &&
                      selectedTopicFilter === 'all' &&
                      specialistLessonGroups.length > 0 &&
                      regularLessonGroups.length > 0;

                    if (showCompactSpecialistDeck) {
                      const specialistLessonTotal = specialistLessonGroups.reduce(
                        (sum, g) => sum + g.lessons.length,
                        0,
                      );
                      return (
                        <div className="space-y-5">
                          <div className="space-y-2">
                            <div className="px-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                              <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                                Chuyên đề chuyên sâu Tiếng Việt 4
                              </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {specialistLessonGroups.length} chuyên đề · {specialistLessonTotal}{' '}
                                  phiếu / đề
                                </span>
                              </div>

                              {specialistLessonGroups.map(({ topic, lessons }) => {
                                const unitWord = topic.id === 'tv_hk2_cd_tntv_xa' ? 'đề' : 'phiếu';
                                const isExpanded =
                                  Boolean(normalizedQuery) ||
                                  expandedSpecialistTopicIds[topic.id] === true;
                                const topicQuestionCount = lessons.reduce(
                                  (sum, l) => sum + getQuestionsByLesson(l.id).length,
                                  0,
                                );
                                const completedInTopic = lessons.filter((l) =>
                                  Boolean(findBestCompleted('lesson', l.id)),
                                ).length;
                                const draftLessonCount = lessons.filter((l) =>
                                  Boolean(findDraftForTarget('lesson', l.id)),
                                ).length;

                                return (
                                  <div
                                    key={topic.id}
                                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden transition-colors"
                                  >
                                    <button
                                      type="button"
                                      aria-expanded={isExpanded}
                                      onClick={() => {
                                        audioManager.play('click');
                                        setExpandedSpecialistTopicIds((prev) => ({
                                          ...prev,
                                          [topic.id]: !isExpanded,
                                        }));
                                      }}
                                      className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-sky-50/40 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-500"
                                    >
                                      <div className="min-w-0 space-y-0.5">
                                        <p className="font-display text-base sm:text-[17px] font-extrabold text-slate-950 leading-snug">
                                          {topic.title}
                                        </p>
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                                          <span>
                                            {lessons.length} {unitWord}
                                          </span>
                                          <span aria-hidden="true">·</span>
                                          <span>{topicQuestionCount} câu hỏi</span>
                                          {completedInTopic > 0 && (
                                            <>
                                              <span aria-hidden="true">·</span>
                                              <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                                Đã xong {completedInTopic}/{lessons.length}
                                              </span>
                                            </>
                                          )}
                                          {draftLessonCount > 0 && (
                                            <>
                                              <span aria-hidden="true">·</span>
                                              <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                                                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                                                Đang làm dở {draftLessonCount} {unitWord}
                                              </span>
                                            </>
                                          )}
                                        </div>
                                      </div>
                                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 shrink-0 whitespace-nowrap">
                                        <span className="hidden sm:inline">
                                          {isExpanded ? 'Thu gọn' : `Xem ${unitWord}`}
                                        </span>
                                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 text-slate-700">
                                        {isExpanded ? (
                                          <ChevronDown className="w-4 h-4" />
                                        ) : (
                                          <ChevronRight className="w-4 h-4" />
                                        )}
                                      </span>
                                    </span>
                                  </button>

                                  {isExpanded && (
                                    <div className="px-3 sm:px-4 pb-3.5 pt-2 border-t border-slate-100 bg-slate-50/70 space-y-2">
                                      {lessons.map((lesson, lessonIdx) =>
                                        renderStandardLessonRow(lesson, lessonIdx),
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {regularLessonGroups.map(({ topic, lessons }) => (
                            <div key={topic.id} className="space-y-2">
                              <div className="px-1 pt-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                  {selectedSemester === 'all' &&
                                    subjectHasMultipleSemesters &&
                                    topic.semester && (
                                      <span className="text-sky-700 mr-1.5">
                                        {topic.semester === 'hk1' ? 'HK1' : 'HK2'} ·
                                      </span>
                                    )}
                                  {topic.title}
                                </h3>
                                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                                  {lessons.length} bài
                                </span>
                              </div>
                              {lessons.map((lesson, lessonIdx) =>
                                renderStandardLessonRow(lesson, lessonIdx),
                              )}
                            </div>
                          ))}
                        </div>
                      );
                    }

                    return (
                      <div className="space-y-5">
                        {filteredLessonGroups.map(({ topic, lessons }) => (
                          <div key={topic.id} className="space-y-2">
                            <div className="px-1 pt-1 pb-1 border-b border-slate-200 flex items-center justify-between gap-2">
                              <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-800">
                                {selectedSemester === 'all' &&
                                  subjectHasMultipleSemesters &&
                                  topic.semester && (
                                    <span className="text-sky-700 mr-1.5">
                                      {topic.semester === 'hk1' ? 'HK1' : 'HK2'} ·
                                    </span>
                                  )}
                                {topic.title}
                              </h3>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <span className="text-xs font-bold text-slate-500 tabular-nums">
                                  {lessons.length}{' '}
                                  {topic.id === 'toan_hk2_cd_chon_loc' ? 'chủ đề' : 'bài học'}
                                </span>
                                {selectedTopicFilter !== 'all' && !isEnglishSubject && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      audioManager.play('click');
                                      setSelectedTopicFilter('all');
                                    }}
                                    className="text-xs font-bold text-sky-700 hover:text-sky-900 whitespace-nowrap cursor-pointer"
                                  >
                                    Xem tất cả
                                  </button>
                                )}
                              </div>
                            </div>

                            {lessons.map((lesson, lessonIdx) =>
                              renderStandardLessonRow(lesson, lessonIdx),
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  })()
                ))}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white via-white/75 to-transparent"
              />
            </div>
          </div>
          </div>,
          document.body,
        )}

      {/* Interactive Math Simulation Library Modal */}
      <MathSimulationLibraryModal
        open={simLibraryOpen}
        subjectName={subject.name}
        simulations={simulations}
        selectedSemester={isViolympicSubject ? 'all' : selectedSemester}
        onChangeSemester={isViolympicSubject ? undefined : setSelectedSemester}
        onOpenSimulation={(sim) => {
          setSimLibraryOpen(false);
          setSimOpenedFromLibrary(true);
          setActiveSimulation(sim);
        }}
        resolveLinkedPractice={(sim) => {
          const matched = resolveLinkedLessonForSimulation(sim, subjectLessons);
          if (!matched) return null;
          const qs = getQuestionsByLesson(matched.id);
          return {
            lessonId: matched.id,
            lessonTitle: matched.title,
            questionCount: qs.length,
          };
        }}
        onLaunchLinkedLesson={(lessonId) => {
          const targetLesson = subjectLessons.find((l) => l.id === lessonId);
          const qs = getQuestionsByLesson(lessonId);
          if (!targetLesson || qs.length === 0) return;
          const draft = findDraftForTarget('lesson', targetLesson.id);
          const best = findBestCompleted('lesson', targetLesson.id);
          const lessonMinutes = adminDurationOverride ?? Math.max(5, targetLesson.estimatedMinutes);
          launchItem({
            mode: 'lesson',
            durationMinutes: lessonMinutes,
            targetId: targetLesson.id,
            targetTitle: targetLesson.title,
            questionIds: qs.map((q) => q.id),
            draft,
            best,
          });
        }}
        onRefresh={() => refreshPublishedSimulations(selectedSubjectId)}
        onClose={() => setSimLibraryOpen(false)}
      />

      {/* Full-Viewport Sandboxed Simulation Viewer */}
      {activeSimulation && (() => {
        const matchedLesson = resolveLinkedLessonForSimulation(activeSimulation, subjectLessons);
        const matchedQuestions = matchedLesson ? getQuestionsByLesson(matchedLesson.id) : [];
        const matchedDraft = matchedLesson ? findDraftForTarget('lesson', matchedLesson.id) : null;
        const linkedPractice = matchedLesson
          ? {
              lessonId: matchedLesson.id,
              lessonTitle: matchedLesson.title,
              lessonNumber: activeSimulation.lessonNumber,
              questionCount: matchedQuestions.length,
              hasDraft: Boolean(matchedDraft),
            }
          : null;

        return (
          <MathSimulationViewer
            simulation={activeSimulation}
            allSimulations={simulations}
            backLabel={simOpenedFromLibrary ? 'Danh sách' : 'Quay lại'}
            sessions={sessions}
            wrongBank={wrongBank}
            linkedPractice={linkedPractice}
            onLaunchLinkedPractice={(lessonId) => {
              const targetLesson = subjectLessons.find((l) => l.id === lessonId);
              const qs = getQuestionsByLesson(lessonId);
              if (!targetLesson || qs.length === 0) return;
              const draft = findDraftForTarget('lesson', targetLesson.id);
              const best = findBestCompleted('lesson', targetLesson.id);
              const lessonMinutes =
                adminDurationOverride ?? Math.max(5, targetLesson.estimatedMinutes);
              setSimOpenedFromLibrary(false);
              setActiveSimulation(null);
              launchItem({
                mode: 'lesson',
                durationMinutes: lessonMinutes,
                targetId: targetLesson.id,
                targetTitle: targetLesson.title,
                questionIds: qs.map((q) => q.id),
                draft,
                best,
              });
            }}
            onSelectSimulation={(nextSim) => setActiveSimulation(nextSim)}
            onClose={() => {
              const reopenLibrary = simOpenedFromLibrary;
              setActiveSimulation(null);
              setSimOpenedFromLibrary(false);
              if (reopenLibrary) {
                setSimLibraryOpen(true);
              }
            }}
          />
        );
      })()}

      {/* Student Library Modal: Heyzine Lessons, Videos, Comics & Interactive Crosswords */}
      <LearningResourcesLibraryModal
        open={learningLibraryOpen}
        subjectId={selectedSubjectId}
        subjectName={subject.name}
        resources={visibleLearningResources}
        selectedSemester={isViolympicSubject ? 'all' : selectedSemester}
        onChangeSemester={isViolympicSubject ? undefined : setSelectedSemester}
        onOpenResource={(res) => {
          const itemAccess = getLearningResourceAccess(res);
          if (itemAccess !== 'allowed') {
            if (itemAccess === 'locked_member_only') {
              onRequireMember?.(res.title);
            }
            return;
          }
          setLearningLibraryOpen(false);
          setLearningOpenedFromLibrary(true);
          setActiveLearningResource(res);
        }}
        resolveLinkedPractice={(res) => {
          const matched = resolveLinkedLessonForResource(res, subjectLessons);
          if (!matched) return null;
          const qs = getQuestionsByLesson(matched.id);
          return {
            lessonId: matched.id,
            lessonTitle: matched.title,
            questionCount: qs.length,
          };
        }}
        onLaunchLinkedLesson={(lessonId) => {
          if (lessonsAccess !== 'allowed') {
            if (lessonsAccess === 'locked_member_only') {
              onRequireMember?.('Luyện theo Bài học');
            }
            return;
          }
          const targetLesson = subjectLessons.find((l) => l.id === lessonId);
          const qs = getQuestionsByLesson(lessonId);
          if (!targetLesson || qs.length === 0) return;
          const draft = findDraftForTarget('lesson', targetLesson.id);
          const best = findBestCompleted('lesson', targetLesson.id);
          const lessonMinutes = adminDurationOverride ?? Math.max(5, targetLesson.estimatedMinutes);
          launchItem({
            mode: 'lesson',
            durationMinutes: lessonMinutes,
            targetId: targetLesson.id,
            targetTitle: targetLesson.title,
            questionIds: qs.map((q) => q.id),
            draft,
            best,
          });
        }}
        onRequireMember={onRequireMember}
        onClose={() => setLearningLibraryOpen(false)}
      />

      {/* Full-Viewport Heyzine Flipbook Reader OR Interactive Crossword Game */}
      {activeLearningResource && (() => {
        const matchedLesson = resolveLinkedLessonForResource(
          activeLearningResource,
          subjectLessons,
        );
        const matchedQuestions = matchedLesson ? getQuestionsByLesson(matchedLesson.id) : [];
        const matchedDraft = matchedLesson ? findDraftForTarget('lesson', matchedLesson.id) : null;
        const linkedPractice = matchedLesson
          ? {
              lessonId: matchedLesson.id,
              lessonTitle: matchedLesson.title,
              lessonNumber: activeLearningResource.lessonNumber,
              questionCount: matchedQuestions.length,
              hasDraft: Boolean(matchedDraft),
            }
          : null;

        const handleLaunchLinkedPractice = (lessonId: string) => {
          if (lessonsAccess !== 'allowed') {
            if (lessonsAccess === 'locked_member_only') {
              onRequireMember?.('Luyện theo Bài học');
            }
            return;
          }
          const targetLesson = subjectLessons.find((l) => l.id === lessonId);
          const qs = getQuestionsByLesson(lessonId);
          if (!targetLesson || qs.length === 0) return;
          const draft = findDraftForTarget('lesson', targetLesson.id);
          const best = findBestCompleted('lesson', targetLesson.id);
          const lessonMinutes =
            adminDurationOverride ?? Math.max(5, targetLesson.estimatedMinutes);
          setLearningOpenedFromLibrary(false);
          setActiveLearningResource(null);
          launchItem({
            mode: 'lesson',
            durationMinutes: lessonMinutes,
            targetId: targetLesson.id,
            targetTitle: targetLesson.title,
            questionIds: qs.map((q) => q.id),
            draft,
            best,
          });
        };

        const handleCloseViewer = () => {
          const reopenLibrary = learningOpenedFromLibrary;
          setActiveLearningResource(null);
          setLearningOpenedFromLibrary(false);
          if (reopenLibrary) {
            setLearningLibraryOpen(true);
          }
        };

        if (activeLearningResource.category === 'crossword') {
          return (
            <CrosswordGameViewer
              resource={activeLearningResource}
              allResources={allowedLearningResources}
              backLabel={learningOpenedFromLibrary ? 'Danh sách' : 'Quay lại'}
              sessions={sessions}
              wrongBank={wrongBank}
              linkedPractice={lessonsAccess === 'allowed' ? linkedPractice : null}
              onLaunchLinkedPractice={handleLaunchLinkedPractice}
              onSelectResource={(nextRes) => {
                if (getLearningResourceAccess(nextRes) === 'allowed') {
                  setActiveLearningResource(nextRes);
                }
              }}
              onClose={handleCloseViewer}
            />
          );
        }

        if (activeLearningResource.category === 'video_lesson') {
          return (
            <YouTubeVideoLessonViewer
              resource={activeLearningResource}
              allResources={allowedLearningResources}
              backLabel={learningOpenedFromLibrary ? 'Danh sách' : 'Quay lại'}
              sessions={sessions}
              wrongBank={wrongBank}
              linkedPractice={lessonsAccess === 'allowed' ? linkedPractice : null}
              onLaunchLinkedPractice={handleLaunchLinkedPractice}
              onSelectResource={(nextRes) => {
                if (getLearningResourceAccess(nextRes) === 'allowed') {
                  setActiveLearningResource(nextRes);
                }
              }}
              onClose={handleCloseViewer}
            />
          );
        }

        return (
          <HeyzineLessonViewer
            resource={activeLearningResource}
            allResources={allowedLearningResources}
            backLabel={learningOpenedFromLibrary ? 'Danh sách' : 'Quay lại'}
            sessions={sessions}
            wrongBank={wrongBank}
            linkedPractice={lessonsAccess === 'allowed' ? linkedPractice : null}
            onLaunchLinkedPractice={handleLaunchLinkedPractice}
            onSelectResource={(nextRes) => {
              if (getLearningResourceAccess(nextRes) === 'allowed') {
                setActiveLearningResource(nextRes);
              }
            }}
            onClose={handleCloseViewer}
          />
        );
      })()}
    </div>
  );
};
