import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { EXAMS, LESSONS, TOPICS } from '../data/curriculumMeta';
import { ALL_QUESTIONS } from '../data/questionBank';
import { isLichSuKnttB15B17ExamOnlyQuestion } from '../data/questionBank/lichSuDiaLiKnttB15B17Helpers';
import {
  SUBJECTS,
  resolveSubjectDescription,
  resolveSubjectImageUrl,
  resolveSubjectTagline,
} from '../data/subjects';
import {
  ExamMeta,
  LessonMeta,
  Question,
  SubjectId,
  SubjectMeta,
  TopicMeta,
} from '../types/curriculum';
import {
  AccessControlConfig,
  AccessResolution,
  AppFeatureKey,
  normalizeAccessControl,
  resolveFeatureAccess,
  resolveKingdomAccess,
  resolveLearningResourceItemAccess,
  resolveMiniGameAccess,
  resolveResourceCategoryAccess,
  ViewerRole,
} from '../utils/accessControl';
import { LearningResourceCategory } from './learningResourceService';
import { resolveCurriculumVersionKey } from '../utils/curriculumQuotaHelper';
import { compareQuestionIdsNaturally } from '../utils/questionDisplayNormalizer';
import { MockExamTimerConfig } from './progressService';
import { useAuth } from './authContext';
import {
  fetchPublicAppSettings,
  fetchPublishedQuestionsForSubject,
  PublishedCloudSnapshot,
  questionRecordToQuestion,
  subscribePublishedCurriculum,
} from './sharedDbService';
import {
  AnswerKeyRecord,
  AppSettingsRecord,
  ChapterRecord,
  KnowledgeUnitRecord,
  MediaAssetRecord,
  QuestionRecord,
  ScoringRubricRecord,
} from './sharedDbTypes';

interface SharedCurriculumContextValue {
  isCloudLoading: boolean;
  isFullCloudBankSeeded: boolean;
  cloudCounts: {
    subjects: number;
    chapters: number;
    topics: number;
    lessons: number;
    knowledgeUnits: number;
    examSets: number;
    questions: number;
    answerKeys: number;
    scoringRubrics: number;
    mediaAssets: number;
  };
  /** All subjects merged from baseline + cloud before role/visibility filtering */
  allUnfilteredSubjects: SubjectMeta[];
  /** Subjects visible to the current viewer (omits globally hidden or role-hidden kingdoms; keeps locked_member_only when showLockedItemsToGuests is enabled) */
  subjects: SubjectMeta[];
  subjectMap: Record<SubjectId, SubjectMeta>;
  chapters: ChapterRecord[];
  topics: TopicMeta[];
  lessons: LessonMeta[];
  knowledgeUnits: KnowledgeUnitRecord[];
  exams: ExamMeta[];
  questions: Question[];
  questionMap: Record<string, Question>;
  answerKeysByQuestionId: Record<string, AnswerKeyRecord>;
  rubricsByQuestionId: Record<string, ScoringRubricRecord>;
  mediaAssets: MediaAssetRecord[];
  appSettings: AppSettingsRecord | null;
  publicSettingsLoaded: boolean;
  accessControl: AccessControlConfig;
  viewerRole: ViewerRole;
  getFeatureAccess: (featureKey: AppFeatureKey) => AccessResolution;
  getKingdomAccess: (subjectId: SubjectId | string) => AccessResolution;
  getResourceCategoryAccess: (
    category: LearningResourceCategory,
    subjectId?: SubjectId | string,
  ) => AccessResolution;
  getLearningResourceAccess: (item: {
    id: string;
    category: LearningResourceCategory;
    subjectId?: string;
  }) => AccessResolution;
  getMiniGameAccess: (templateId: string) => AccessResolution;
  isFeatureAllowed: (featureKey: AppFeatureKey) => boolean;
  isKingdomAllowed: (subjectId: SubjectId | string) => boolean;
  patchAppSettingsLocally: (next: AppSettingsRecord) => void;
  ensureSubjectCloudQuestionsLoaded: (subjectId: SubjectId) => Promise<void>;
  cloudMockTimerConfig: MockExamTimerConfig;
  getSubjectMetaById: (subjectId: SubjectId) => SubjectMeta;
  getExamsBySubject: (subjectId: SubjectId) => ExamMeta[];
  getTopicsBySubject: (subjectId: SubjectId) => TopicMeta[];
  getLessonsByTopic: (topicId: string) => LessonMeta[];
  getLessonsBySubject: (subjectId: SubjectId) => LessonMeta[];
  getQuestionsBySubject: (subjectId: SubjectId) => Question[];
  getQuestionsByExam: (examId: string) => Question[];
  getQuestionsByTopic: (topicId: string) => Question[];
  getQuestionsByLesson: (lessonId: string) => Question[];
}

const SharedCurriculumContext = createContext<SharedCurriculumContextValue | null>(null);

const EMPTY_SNAPSHOT: PublishedCloudSnapshot = {
  subjects: [],
  chapters: [],
  topics: [],
  lessons: [],
  knowledgeUnits: [],
  examSets: [],
  questions: [],
  answerKeys: [],
  scoringRubrics: [],
  mediaAssets: [],
  appSettings: null,
};

export const SharedCurriculumProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { canAccessApp, isGuestMode, isRegisteredMember } = useAuth();
  const [cloud, setCloud] = useState<PublishedCloudSnapshot>(EMPTY_SNAPSHOT);
  const [cloudQuestionsBySubject, setCloudQuestionsBySubject] = useState<
    Partial<Record<SubjectId, QuestionRecord[]>>
  >({});
  const [isCloudLoading, setIsCloudLoading] = useState(false);
  const [publicSettingsLoaded, setPublicSettingsLoaded] = useState(false);

  const requestedSubjectsRef = useRef<Set<SubjectId>>(new Set());
  const loadedVersionBySubjectRef = useRef<Partial<Record<SubjectId, string>>>({});

  const patchAppSettingsLocally = useCallback((next: AppSettingsRecord) => {
    setCloud((prev) => ({
      ...prev,
      appSettings: next,
    }));
  }, []);

  const ensureSubjectCloudQuestionsLoaded = useCallback(
    async (subjectId: SubjectId): Promise<void> => {
      if (!subjectId) return;
      requestedSubjectsRef.current.add(subjectId);
      if (!canAccessApp || isCloudLoading) return;

      const versionKey = resolveCurriculumVersionKey(cloud.appSettings);
      const subjectSig = `${versionKey}:${(cloud.appSettings?.cloudQuestionSubjects ?? ['legacy']).join(',')}`;
      if (loadedVersionBySubjectRef.current[subjectId] === subjectSig) {
        return;
      }

      loadedVersionBySubjectRef.current[subjectId] = subjectSig;
      const records = await fetchPublishedQuestionsForSubject(subjectId, cloud.appSettings);
      setCloudQuestionsBySubject((prev) => {
        const existing = prev[subjectId];
        if (existing && existing.length === 0 && records.length === 0) return prev;
        return {
          ...prev,
          [subjectId]: records,
        };
      });
    },
    [canAccessApp, cloud.appSettings, isCloudLoading],
  );

  useEffect(() => {
    if (!canAccessApp || isCloudLoading) return;
    for (const subjectId of Array.from(requestedSubjectsRef.current)) {
      void ensureSubjectCloudQuestionsLoaded(subjectId);
    }
  }, [canAccessApp, ensureSubjectCloudQuestionsLoaded, isCloudLoading]);

  useEffect(() => {
    if (!canAccessApp) {
      let cancelled = false;
      setIsCloudLoading(false);
      // Fetch non-PII public appSettings/global once (cached 10 min) so App knows immediately if Guest Mode is enabled
      void fetchPublicAppSettings()
        .then((publicSettings) => {
          if (cancelled) return;
          setCloud({
            ...EMPTY_SNAPSHOT,
            appSettings: publicSettings,
          });
          setPublicSettingsLoaded(true);
        })
        .catch(() => {
          if (!cancelled) {
            setPublicSettingsLoaded(true);
          }
        });
      return () => {
        cancelled = true;
      };
    }

    setPublicSettingsLoaded(true);
    setIsCloudLoading(true);
    const unsub = subscribePublishedCurriculum(
      (partial) => {
        setCloud((prev) => ({ ...prev, ...partial }));
      },
      () => setIsCloudLoading(false),
    );
    return unsub;
  }, [canAccessApp]);

  const viewerRole: ViewerRole = isGuestMode && !isRegisteredMember ? 'guest' : 'member';

  const value = useMemo<SharedCurriculumContextValue>(() => {
    // Once the baseline has been seeded into Cloud Firestore, published Firestore docs act as sole truth.
    const isFullCloudBankSeeded =
      cloud.subjects.length >= SUBJECTS.length &&
      cloud.examSets.length >= EXAMS.length &&
      cloud.questions.length >= ALL_QUESTIONS.length;

    const hidden = cloud.appSettings?.hiddenBaselineIds;
    const accessControl = normalizeAccessControl(
      cloud.appSettings?.accessControl,
      hidden?.subjects,
    );

    const hiddenTopics = new Set(hidden?.topics ?? []);
    const hiddenLessons = new Set(hidden?.lessons ?? []);
    const hiddenExams = new Set(hidden?.exams ?? []);
    const hiddenQuestions = new Set(hidden?.questions ?? []);

    const getFeatureAccess = (featureKey: AppFeatureKey): AccessResolution =>
      resolveFeatureAccess(accessControl, viewerRole, featureKey);

    const getKingdomAccess = (subjectId: SubjectId | string): AccessResolution =>
      resolveKingdomAccess(accessControl, viewerRole, subjectId);

    const getResourceCategoryAccess = (
      category: LearningResourceCategory,
      subjectId?: SubjectId | string,
    ): AccessResolution =>
      resolveResourceCategoryAccess(accessControl, viewerRole, category, subjectId);

    const getLearningResourceAccess = (item: {
      id: string;
      category: LearningResourceCategory;
      subjectId?: string;
    }): AccessResolution => resolveLearningResourceItemAccess(accessControl, viewerRole, item);

    const getMiniGameAccess = (templateId: string): AccessResolution =>
      resolveMiniGameAccess(accessControl, viewerRole, templateId);

    const isFeatureAllowed = (featureKey: AppFeatureKey): boolean =>
      getFeatureAccess(featureKey) === 'allowed';

    const isKingdomAllowed = (subjectId: SubjectId | string): boolean =>
      getKingdomAccess(subjectId) === 'allowed';

    // 1. Merge all subjects first (supports editing, hiding, deleting, AND newly added custom subjects)
    const unfilteredSubjectById = new Map<SubjectId, SubjectMeta>();
    for (const s of SUBJECTS) {
      unfilteredSubjectById.set(s.id, s);
    }
    const fallbackAccentPalettes = [
      {
        accentHex: '#0284C7',
        accentBgClass: 'bg-sky-600',
        accentTextClass: 'text-sky-700',
        accentBorderClass: 'border-sky-300',
        accentSoftBgClass: 'bg-sky-50',
        shadowHex: '#0369A1',
      },
      {
        accentHex: '#059669',
        accentBgClass: 'bg-emerald-600',
        accentTextClass: 'text-emerald-700',
        accentBorderClass: 'border-emerald-300',
        accentSoftBgClass: 'bg-emerald-50',
        shadowHex: '#047857',
      },
      {
        accentHex: '#7C3AED',
        accentBgClass: 'bg-violet-600',
        accentTextClass: 'text-violet-700',
        accentBorderClass: 'border-violet-300',
        accentSoftBgClass: 'bg-violet-50',
        shadowHex: '#6D28D9',
      },
    ];
    let customSubjIdx = 0;
    for (const cs of cloud.subjects) {
      const existing = SUBJECTS.find((s) => s.id === cs.id);
      if (existing) {
        unfilteredSubjectById.set(cs.id, {
          ...existing,
          name: cs.name || existing.name,
          islandName: cs.islandName || existing.islandName,
          tagline: resolveSubjectTagline(cs.tagline, existing.tagline),
          description: resolveSubjectDescription(cs.description, existing.description),
          imageUrl: resolveSubjectImageUrl(cs.imageUrl, existing.imageUrl),
        });
      } else {
        const pal = fallbackAccentPalettes[customSubjIdx % fallbackAccentPalettes.length];
        customSubjIdx += 1;
        unfilteredSubjectById.set(cs.id, {
          id: cs.id,
          name: cs.name,
          islandName: cs.islandName || `Đảo ${cs.name}`,
          tagline: cs.tagline || 'Môn học mở rộng',
          description: cs.description || 'Nội dung luyện tập do giáo viên biên soạn.',
          imageUrl: cs.imageUrl || SUBJECTS[0].imageUrl,
          ...pal,
        });
      }
    }

    const allUnfilteredSubjects = Array.from(unfilteredSubjectById.values());
    const subjects = allUnfilteredSubjects.filter(
      (s) => resolveKingdomAccess(accessControl, viewerRole, s.id) !== 'hidden',
    );
    const visibleSubjectIds = new Set(subjects.map((s) => s.id));
    const subjectMap = subjects.reduce(
      (acc, s) => {
        acc[s.id] = s;
        return acc;
      },
      {} as Record<SubjectId, SubjectMeta>,
    );

    // 2. Topics merged by ID
    const topicById = new Map<string, TopicMeta>();
    if (!isFullCloudBankSeeded) {
      for (const t of TOPICS) {
        if (!hiddenTopics.has(t.id) && visibleSubjectIds.has(t.subjectId)) {
          topicById.set(t.id, t);
        }
      }
    }
    const baselineTopicById = new Map(TOPICS.map((t) => [t.id, t]));
    const normalizeLegacyLsdlTopicId = (topicId: string, lessonId?: string): string => {
      if (topicId === 'lsdl_sgk_cd6') return 'lsdl_sgk_cd5';
      if (
        topicId === 'lsdl_sgk_cd5' &&
        (lessonId === 'lsdl_sgk_b20' || lessonId === 'lsdl_sgk_b21')
      ) {
        return 'lsdl_sgk_cd4';
      }
      return topicId;
    };
    for (const ct of cloud.topics) {
      if (ct.id === 'lsdl_sgk_cd6') continue;
      if (hiddenTopics.has(ct.id) || !visibleSubjectIds.has(ct.subjectId)) continue;
      const baseTopic = baselineTopicById.get(ct.id);
      const isStaleLsdlTopicTitle =
        (ct.id === 'lsdl_sgk_cd4' && /Duyên hải miền Trung/i.test(ct.title)) ||
        (ct.id === 'lsdl_sgk_cd5' && /Tây Nguyên/i.test(ct.title));
      topicById.set(ct.id, {
        id: ct.id,
        subjectId: ct.subjectId,
        title: isStaleLsdlTopicTitle && baseTopic ? baseTopic.title : ct.title,
        description:
          isStaleLsdlTopicTitle && baseTopic ? baseTopic.description : (ct.description ?? ''),
        order: baseTopic?.order ?? ct.order,
        semester: ct.semester ?? baseTopic?.semester,
        topicCategory: baseTopic?.topicCategory,
      });
    }
    const topics = Array.from(topicById.values()).sort((a, b) => a.order - b.order);

    // 3. Lessons merged by ID
    const lessonById = new Map<string, LessonMeta>();
    if (!isFullCloudBankSeeded) {
      for (const l of LESSONS) {
        if (
          !hiddenLessons.has(l.id) &&
          !hiddenTopics.has(l.topicId) &&
          visibleSubjectIds.has(l.subjectId)
        ) {
          lessonById.set(l.id, l);
        }
      }
    }
    const baselineLessonById = new Map(LESSONS.map((l) => [l.id, l]));
    for (const cl of cloud.lessons) {
      const normalizedTopicId = normalizeLegacyLsdlTopicId(cl.topicId, cl.id);
      if (
        hiddenLessons.has(cl.id) ||
        hiddenTopics.has(normalizedTopicId) ||
        !visibleSubjectIds.has(cl.subjectId)
      ) {
        continue;
      }
      const baseLesson = baselineLessonById.get(cl.id);
      lessonById.set(cl.id, {
        id: cl.id,
        subjectId: cl.subjectId,
        topicId: normalizedTopicId,
        title: cl.title,
        summary: cl.summary ?? '',
        estimatedMinutes: cl.estimatedMinutes,
        order: cl.order,
        semester: cl.semester ?? baseLesson?.semester,
      });
    }
    const lessons = Array.from(lessonById.values()).sort((a, b) => a.order - b.order);

    // 4. ExamSets merged by ID (any newly published cloud exam appears immediately across devices!)
    const examById = new Map<string, ExamMeta>();
    if (!isFullCloudBankSeeded) {
      for (const ex of EXAMS) {
        if (!hiddenExams.has(ex.id) && visibleSubjectIds.has(ex.subjectId)) {
          examById.set(ex.id, ex);
        }
      }
    }
    const isDeprecatedLsdlHk2LessonExamId = (examId: string): boolean => {
      const m = /^lsdl_nh_b(\d+)$/.exec(examId);
      return Boolean(m && Number(m[1]) >= 15);
    };
    const baselineExamById = new Map(EXAMS.map((ex) => [ex.id, ex]));
    for (const ce of cloud.examSets) {
      if (isDeprecatedLsdlHk2LessonExamId(ce.id)) continue;
      if (hiddenExams.has(ce.id) || !visibleSubjectIds.has(ce.subjectId)) continue;
      const baseEx = baselineExamById.get(ce.id);
      const isStaleLsdlKnttExamTitle =
        Boolean(baseEx) &&
        /^lsdl_b(1[5-9]|2[0-3])_(m10[123]|de0[123])$/.test(ce.id) &&
        /^(Phiếu ôn tập|Đề ôn tập)\s+Bài\s+(1[5-9]|2[0-3])/i.test(ce.title);
      examById.set(ce.id, {
        id: ce.id,
        subjectId: ce.subjectId,
        code: isStaleLsdlKnttExamTitle && baseEx ? baseEx.code : ce.code,
        title: isStaleLsdlKnttExamTitle && baseEx ? baseEx.title : ce.title,
        durationMinutes: ce.durationMinutes,
        description: ce.description ?? '',
        difficulty: ce.difficulty,
        semester: ce.semester ?? baseEx?.semester,
        violympicLevel: baseEx?.violympicLevel,
        examCategory: baseEx?.examCategory,
        defaultStudyMode: baseEx?.defaultStudyMode,
        hasListeningAudio: baseEx?.hasListeningAudio,
      });
    }
    const exams = Array.from(examById.values());

    // 5. AnswerKeys & ScoringRubrics indexed by questionId
    const answerKeysByQuestionId: Record<string, AnswerKeyRecord> = {};
    for (const ak of cloud.answerKeys) {
      answerKeysByQuestionId[ak.questionId] = ak;
    }
    const rubricsByQuestionId: Record<string, ScoringRubricRecord> = {};
    for (const rb of cloud.scoringRubrics) {
      rubricsByQuestionId[rb.questionId] = rb;
    }

    // 6. Questions merged by ID: bundled ALL_QUESTIONS + lazily-loaded per-subject Cloud overrides
    const allLoadedCloudQuestions: QuestionRecord[] = [
      ...cloud.questions,
      ...Object.values(cloudQuestionsBySubject).flatMap((list) => list ?? []),
    ];

    const questionById = new Map<string, Question>();
    if (!isFullCloudBankSeeded) {
      for (const q of ALL_QUESTIONS) {
        if (!hiddenQuestions.has(q.id) && visibleSubjectIds.has(q.subjectId)) {
          questionById.set(q.id, q);
        }
      }
    }
    for (const cq of allLoadedCloudQuestions) {
      if (hiddenQuestions.has(cq.id) || !visibleSubjectIds.has(cq.subjectId)) continue;
      const hydrated = questionRecordToQuestion(cq);
      const normalizedTopicId = normalizeLegacyLsdlTopicId(hydrated.topicId, hydrated.lessonId);
      const ak = answerKeysByQuestionId[hydrated.id];
      const rb = rubricsByQuestionId[hydrated.id];
      const merged: Question = {
        ...hydrated,
        topicId: normalizedTopicId,
        examIds: (hydrated.examIds ?? []).filter((id) => !isDeprecatedLsdlHk2LessonExamId(id)),
        points: rb?.maxPoints ?? hydrated.points,
        hints: ak?.hints ? { ...hydrated.hints, ...ak.hints } : hydrated.hints,
      };
      questionById.set(merged.id, merged);
    }
    const questions = Array.from(questionById.values());
    const questionMap = questions.reduce<Record<string, Question>>((acc, q) => {
      acc[q.id] = q;
      return acc;
    }, {});

    // 7. Cloud examSet -> questionIds index (supports linking via either examSet.questionIds or question.examIds)
    const cloudExamQuestionIdMap = new Map<string, string[]>();
    for (const ce of cloud.examSets) {
      if (ce.questionIds && ce.questionIds.length > 0) {
        cloudExamQuestionIdMap.set(ce.id, ce.questionIds);
      }
    }

    const cloudMockTimerConfig: MockExamTimerConfig = cloud.appSettings?.mockExamTimers ?? {};

    const getSubjectMetaById = (subjectId: SubjectId): SubjectMeta =>
      subjectMap[subjectId] ??
      unfilteredSubjectById.get(subjectId) ??
      subjects[0] ??
      SUBJECTS[0];

    const getExamsBySubject = (subjectId: SubjectId): ExamMeta[] =>
      exams.filter((e) => e.subjectId === subjectId);

    const getTopicsBySubject = (subjectId: SubjectId): TopicMeta[] =>
      topics.filter((t) => t.subjectId === subjectId).sort((a, b) => a.order - b.order);

    const getLessonsByTopic = (topicId: string): LessonMeta[] =>
      lessons.filter((l) => l.topicId === topicId).sort((a, b) => a.order - b.order);

    const getLessonsBySubject = (subjectId: SubjectId): LessonMeta[] =>
      lessons.filter((l) => l.subjectId === subjectId).sort((a, b) => a.order - b.order);

    const getQuestionsBySubject = (subjectId: SubjectId): Question[] =>
      questions.filter((q) => q.subjectId === subjectId);

    const getQuestionsByExam = (examId: string): Question[] => {
      const explicitIds = cloudExamQuestionIdMap.get(examId);
      const byTag = questions
        .filter((q) => q.examIds.includes(examId))
        .sort((a, b) => compareQuestionIdsNaturally(a.id, b.id));
      if (!explicitIds || explicitIds.length === 0) return byTag;

      const seen = new Set<string>();
      const ordered: Question[] = [];
      for (const id of explicitIds) {
        const q = questionMap[id];
        if (q && !seen.has(q.id)) {
          seen.add(q.id);
          ordered.push(q);
        }
      }
      for (const q of byTag) {
        if (!seen.has(q.id)) {
          seen.add(q.id);
          ordered.push(q);
        }
      }
      return ordered;
    };

    const getQuestionsByTopic = (topicId: string): Question[] =>
      questions.filter((q) => q.topicId === topicId && !isLichSuKnttB15B17ExamOnlyQuestion(q));

    const getQuestionsByLesson = (lessonId: string): Question[] =>
      questions.filter((q) => q.lessonId === lessonId && !isLichSuKnttB15B17ExamOnlyQuestion(q));

    return {
      isCloudLoading,
      isFullCloudBankSeeded,
      cloudCounts: {
        subjects: cloud.subjects.length,
        chapters: cloud.chapters.length,
        topics: cloud.topics.length,
        lessons: cloud.lessons.length,
        knowledgeUnits: cloud.knowledgeUnits.length,
        examSets: cloud.examSets.length,
        questions: allLoadedCloudQuestions.length,
        answerKeys: cloud.answerKeys.length,
        scoringRubrics: cloud.scoringRubrics.length,
        mediaAssets: cloud.mediaAssets.length,
      },
      allUnfilteredSubjects,
      subjects,
      subjectMap,
      chapters: cloud.chapters,
      topics,
      lessons,
      knowledgeUnits: cloud.knowledgeUnits,
      exams,
      questions,
      questionMap,
      answerKeysByQuestionId,
      rubricsByQuestionId,
      mediaAssets: cloud.mediaAssets,
      appSettings: cloud.appSettings,
      publicSettingsLoaded,
      accessControl,
      viewerRole,
      getFeatureAccess,
      getKingdomAccess,
      getResourceCategoryAccess,
      getLearningResourceAccess,
      getMiniGameAccess,
      isFeatureAllowed,
      isKingdomAllowed,
      patchAppSettingsLocally,
      ensureSubjectCloudQuestionsLoaded,
      cloudMockTimerConfig,
      getSubjectMetaById,
      getExamsBySubject,
      getTopicsBySubject,
      getLessonsByTopic,
      getLessonsBySubject,
      getQuestionsBySubject,
      getQuestionsByExam,
      getQuestionsByTopic,
      getQuestionsByLesson,
    };
  }, [
    cloud,
    cloudQuestionsBySubject,
    ensureSubjectCloudQuestionsLoaded,
    isCloudLoading,
    patchAppSettingsLocally,
    publicSettingsLoaded,
    viewerRole,
  ]);

  return (
    <SharedCurriculumContext.Provider value={value}>
      {children}
    </SharedCurriculumContext.Provider>
  );
};

export function useSharedCurriculum(): SharedCurriculumContextValue {
  const ctx = useContext(SharedCurriculumContext);
  if (!ctx) {
    throw new Error('useSharedCurriculum must be used inside SharedCurriculumProvider');
  }
  return ctx;
}
