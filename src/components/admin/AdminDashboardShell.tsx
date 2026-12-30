import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  LayoutDashboard,
  BookMarked,
  BookOpen,
  FileStack,
  FlaskConical,
  Database,
  Upload,
  ShieldCheck,
  GraduationCap,
  FolderTree,
  Network,
  CheckSquare,
  Scale,
  Image as ImageIcon,
  PenTool,
  ClipboardCheck,
  HardDrive,
  History,
  Settings,
  Trophy,
  Target,
  Gamepad2,
  Search,
  Menu,
  X,
  ArrowLeft,
  LogOut,
  Cloud,
  AlertCircle,
  AlertTriangle,
  Gauge,
  Users,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../../firebase/authContext';
import { useQuotaMonitor } from '../../firebase/quotaMonitor';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { MockExamTimerConfig } from '../../firebase/progressService';
import {
  AdminCloudCollections,
  getCachedAdminCollections,
  getRequiredAdminGroupsForSection,
  gradeStudentEssayAnswerInCloud,
  invalidatePublishedCurriculumCache,
  patchAdminCollectionsCache,
  questionToQuestionRecord,
  saveAppSettingsToCloud,
  subscribeAdminCollections,
  syncHiddenBaselineIdsInCloud,
  upsertExamSetDoc,
  touchPublishedCurriculumVersion,
  upsertLessonDoc,
  upsertQuestionDoc,
  upsertReviewQueueDoc,
  upsertSubjectDoc,
  upsertTopicDoc,
  writeAdminLogDoc,
} from '../../firebase/sharedDbService';
import {
  AdminLogRecord,
  ExamSetRecord,
  HiddenBaselineIds,
  LessonRecord,
  QuestionRecord,
  ReviewQueueRecord,
  StudentAnswerRecord,
  SubjectRecord,
  TopicRecord,
} from '../../firebase/sharedDbTypes';
import { Question, SavedSession, SubjectId } from '../../types/curriculum';
import { buildEffectiveAdminDataFromCloud } from '../../admin/adminStore';
import { AdminCmsState, AdminSectionId } from '../../admin/adminTypes';
import {
  diffRecordEntries,
  shouldBumpCurriculumVersion,
} from '../../utils/firestoreQuotaHelpers';
import {
  AdminExamsSection,
  AdminImportDocsSection,
  AdminModerationSection,
  AdminOverviewSection,
  AdminQuestionsSection,
  AdminSubjectsSection,
} from './AdminCoreSections';
import {
  AdminAnswersSolutionsSection,
  AdminEssayGradingSection,
  AdminKnowledgeMapSection,
  AdminLessonsSection,
  AdminMediaSection,
  AdminScoringSection,
  AdminTopicsSection,
} from './AdminCurriculumSections';
import {
  AdminActivityLogsSection,
  AdminBackupRestoreSection,
  AdminQualityAuditSection,
  AdminSettingsSection,
} from './AdminSystemSections';
import { AdminGamificationSection } from './AdminGamificationSection';
import { AdminQuestManagerSection } from './AdminQuestManagerSection';
import { AdminMiniGameManagerSection } from './AdminMiniGameManagerSection';
import { AdminSimulationsSection } from './AdminSimulationsSection';
import { AdminLearningResourcesSection } from './AdminLearningResourcesSection';
import { AdminStudentsSection } from './AdminStudentsSection';
import { AdminAccessControlSection } from './AdminAccessControlSection';
import { AdminQuotaMonitorSection } from './AdminQuotaMonitorSection';
import { fetchPendingStudentCount } from '../../firebase/studentAccessService';

interface AdminDashboardShellProps {
  sessions: SavedSession[];
  mockTimerConfig: MockExamTimerConfig;
  onUpdateMockTimerConfig: (next: MockExamTimerConfig) => void;
  onExitToStudentApp: () => void;
}

interface NavGroup {
  groupTitle: string;
  items: {
    id: AdminSectionId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    groupTitle: 'Điều hành & Ngân hàng',
    items: [
      { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
      { id: 'students', label: 'Học sinh & Thiết bị', icon: Users },
      { id: 'access_control', label: 'Phân quyền & Ẩn/Hiện', icon: KeyRound },
      { id: 'subjects', label: 'Quản lý môn học', icon: BookOpen },
      { id: 'exams', label: 'Quản lý bộ đề', icon: FileStack },
      { id: 'questions', label: 'Ngân hàng câu hỏi', icon: Database },
      { id: 'import_docs', label: 'Nhập tài liệu', icon: Upload },
      { id: 'moderation', label: 'Kiểm duyệt nội dung', icon: ShieldCheck },
    ],
  },
  {
    groupTitle: 'Chương trình & Tri thức',
    items: [
      { id: 'lessons', label: 'Quản lý bài học', icon: GraduationCap },
      { id: 'learning_resources', label: 'Bài học & Ô chữ', icon: BookMarked },
      { id: 'simulations', label: 'Xưởng Mô phỏng', icon: FlaskConical },
      { id: 'topics', label: 'Quản lý chuyên đề', icon: FolderTree },
      { id: 'knowledge_map', label: 'Bản đồ kiến thức', icon: Network },
    ],
  },
  {
    groupTitle: 'Học thuật & Chấm bài',
    items: [
      { id: 'answers_solutions', label: 'Quản lý đáp án và lời giải', icon: CheckSquare },
      { id: 'scoring', label: 'Quản lý thang điểm', icon: Scale },
      { id: 'media', label: 'Quản lý hình ảnh', icon: ImageIcon },
      { id: 'essay_grading', label: 'Chấm bài tự luận', icon: PenTool },
    ],
  },
  {
    groupTitle: 'Chất lượng & Hệ thống',
    items: [
      { id: 'quality_audit', label: 'Kiểm định ngân hàng câu hỏi', icon: ClipboardCheck },
      { id: 'backup_restore', label: 'Sao lưu và khôi phục', icon: HardDrive },
      { id: 'activity_logs', label: 'Nhật ký hoạt động', icon: History },
      { id: 'quests', label: 'Quản lý Nhiệm vụ', icon: Target },
      { id: 'minigames', label: 'Quản lý Mini Game', icon: Gamepad2 },
      { id: 'gamification', label: 'Cài đặt Gamification', icon: Trophy },
      { id: 'quota_monitor', label: 'Hạn mức & Cảnh báo', icon: Gauge },
      { id: 'settings', label: 'Cài đặt hệ thống', icon: Settings },
    ],
  },
];

const ALL_NAV_ITEMS = ADMIN_NAV_GROUPS.flatMap((g) => g.items);

const EMPTY_ADMIN_CLOUD: AdminCloudCollections = {
  allExamSets: [],
  allQuestions: [],
  allTopics: [],
  allLessons: [],
  allSubjects: [],
  allChapters: [],
  allKnowledgeUnits: [],
  allMediaAssets: [],
  reviewQueue: [],
  importJobs: [],
  sourceDocuments: [],
  adminLogs: [],
  backups: [],
  studentAttempts: [],
  studentAnswers: [],
};

export const AdminDashboardShell: React.FC<AdminDashboardShellProps> = ({
  sessions,
  mockTimerConfig,
  onUpdateMockTimerConfig,
  onExitToStudentApp,
}) => {
  const { user, isOwner, signOut } = useAuth();
  const { appSettings, lessons: sharedLessons, patchAppSettingsLocally } = useSharedCurriculum();
  const quotaHealth = useQuotaMonitor();
  const [activeSection, setActiveSection] = useState<AdminSectionId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);
  const [adminCloud, setAdminCloud] = useState<AdminCloudCollections>(EMPTY_ADMIN_CLOUD);
  const [adminCloudRefreshTick, setAdminCloudRefreshTick] = useState(0);
  const [cloudWriteState, setCloudWriteState] = useState<'idle' | 'saving' | 'error'>('idle');
  const [cloudWriteMessage, setCloudWriteMessage] = useState<string | null>(null);
  const [pendingStudentsCount, setPendingStudentsCount] = useState<number>(0);

  const actorEmail = user?.email ?? 'suongdinh1502@gmail.com';

  const requiredAdminGroups = useMemo(
    () => getRequiredAdminGroupsForSection(activeSection),
    [activeSection],
  );
  const requiredAdminGroupsKey = requiredAdminGroups.join(',');

  // Quota-safe: 1-read pending student count on mount only (cached 10 min in studentAccessService)
  useEffect(() => {
    if (!user || !user.emailVerified || !isOwner) return;
    let active = true;
    void fetchPendingStudentCount().then((cnt) => {
      if (active) setPendingStudentsCount(cnt);
    });
    return () => {
      active = false;
    };
  }, [isOwner, user]);

  const lastExplicitRefreshTickRef = useRef<number>(0);

  // Quota-safe lazy per-group fetch of ONLY the Admin collections needed by the active tab
  // (persisted in IndexedDB 24h for curriculum/questions & patched locally after writes -> 0 reads on reload!)
  useEffect(() => {
    if (!user || !user.emailVerified || !isOwner || requiredAdminGroups.length === 0) return;
    const forceNetwork =
      adminCloudRefreshTick > 0 &&
      adminCloudRefreshTick !== lastExplicitRefreshTickRef.current;
    lastExplicitRefreshTickRef.current = adminCloudRefreshTick;

    const unsubAdmin = subscribeAdminCollections(
      (partial) => {
        setAdminCloud((prev) => ({ ...prev, ...partial }));
      },
      { forceRefresh: forceNetwork, groups: requiredAdminGroups },
    );
    return () => {
      unsubAdmin();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminCloudRefreshTick, isOwner, requiredAdminGroupsKey, user]);

  const { cms, data: effectiveData } = useMemo(
    () => buildEffectiveAdminDataFromCloud(adminCloud, appSettings),
    [adminCloud, appSettings],
  );

  /**
   * Persists every CMS edit (Add / Edit / Hide-Show / Delete) directly to Cloud Firestore
   * across the 22 shared collections, syncs hiddenBaselineIds for cross-device consistency,
   * and writes an audit entry to /adminLogs.
   */
  const handleUpdateCms = (
    updater: (prev: AdminCmsState) => AdminCmsState,
    logSection: string,
    logAction: string,
    logDetail: string,
  ) => {
    const nextCms = updater(cms);

    void (async () => {
      setCloudWriteState('saving');
      setCloudWriteMessage(null);
      try {
        const tasks: Promise<unknown>[] = [];
        const hiddenSyncOps: { kind: keyof HiddenBaselineIds; id: string; hidden: boolean }[] = [];
        const nowIso = new Date().toISOString();

        // Track optimistic local patches so Admin UI updates immediately with 0 Firestore re-reads
        const patchedSubjects: SubjectRecord[] = [];
        const patchedExams: ExamSetRecord[] = [];
        const patchedTopics: TopicRecord[] = [];
        const patchedLessons: LessonRecord[] = [];
        const patchedQuestions: QuestionRecord[] = [];
        const patchedReviews: ReviewQueueRecord[] = [];
        const patchedAnswers: StudentAnswerRecord[] = [];

        const existingCloudSubjectIds = new Set(adminCloud.allSubjects.map((s) => s.id));
        const existingCloudSubjectOrder = new Map(adminCloud.allSubjects.map((s) => [s.id, s.order]));
        const existingCloudExamIds = new Set(adminCloud.allExamSets.map((e) => e.id));
        const existingCloudTopicIds = new Set(adminCloud.allTopics.map((t) => t.id));
        const existingCloudLessonIds = new Set(adminCloud.allLessons.map((l) => l.id));
        const existingCloudQuestionIds = new Set(adminCloud.allQuestions.map((q) => q.id));
        const existingCloudReviewIds = new Set(adminCloud.reviewQueue.map((r) => r.questionId));

        // 1. Subjects: Add, Edit, Hide/Show, Delete (diff-filtered + 0 pre-check reads!)
        const prevCustomSubjIds = new Set((cms.customSubjects ?? []).map((s) => s.id));
        for (const s of nextCms.customSubjects ?? []) {
          if (!prevCustomSubjIds.has(s.id)) {
            const ord = effectiveData.subjects.length + 1;
            tasks.push(
              upsertSubjectDoc(
                s,
                'published',
                ord,
                existingCloudSubjectIds.has(s.id) ? 'update' : 'create',
              ),
            );
            patchedSubjects.push({
              id: s.id,
              name: s.name,
              islandName: s.islandName,
              tagline: s.tagline,
              description: s.description,
              imageUrl: s.imageUrl,
              order: ord,
              status: 'published',
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        for (const [sId, ov] of diffRecordEntries(cms.subjectOverrides, nextCms.subjectOverrides)) {
          const base = effectiveData.subjects.find((s) => s.id === sId);
          if (base) {
            const nextEnabled = ov.enabled ?? base.enabled;
            const nextStatus = nextEnabled ? 'published' : 'draft';
            const ord = existingCloudSubjectOrder.get(sId) ?? 1;
            const mergedSubj = {
              ...base,
              name: ov.name ?? base.name,
              islandName: ov.islandName ?? base.islandName,
              tagline: ov.tagline ?? base.tagline,
              description: ov.description ?? base.description,
            };
            tasks.push(
              upsertSubjectDoc(
                mergedSubj,
                nextStatus,
                ord,
                existingCloudSubjectIds.has(sId) ? 'update' : 'create',
              ),
            );
            if (nextEnabled !== base.enabled) {
              hiddenSyncOps.push({ kind: 'subjects', id: sId, hidden: !nextEnabled });
            }
            patchedSubjects.push({
              id: base.id,
              name: mergedSubj.name,
              islandName: mergedSubj.islandName,
              tagline: mergedSubj.tagline,
              description: mergedSubj.description,
              imageUrl: mergedSubj.imageUrl,
              order: ord,
              status: nextStatus,
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        const prevDelSubj = new Set(cms.deletedSubjectIds ?? []);
        for (const delId of nextCms.deletedSubjectIds ?? []) {
          if (!prevDelSubj.has(delId)) {
            const base = effectiveData.subjects.find((s) => s.id === delId);
            if (base) {
              const ord = existingCloudSubjectOrder.get(delId) ?? 1;
              tasks.push(
                upsertSubjectDoc(
                  base,
                  'archived',
                  ord,
                  existingCloudSubjectIds.has(delId) ? 'update' : 'create',
                ),
              );
              hiddenSyncOps.push({ kind: 'subjects', id: delId, hidden: true });
              patchedSubjects.push({
                id: base.id,
                name: base.name,
                islandName: base.islandName,
                tagline: base.tagline,
                description: base.description,
                imageUrl: base.imageUrl,
                order: ord,
                status: 'archived',
                createdAtIso: nowIso,
                updatedAtIso: nowIso,
              });
            }
          }
        }

        // 2. ExamSets: Add, Edit, Hide/Show, Delete (diff-filtered + 0 pre-check reads!)
        const prevExamIds = new Set(cms.customExams.map((e) => e.id));
        for (const ex of nextCms.customExams) {
          if (!prevExamIds.has(ex.id)) {
            tasks.push(
              upsertExamSetDoc(
                ex,
                'published',
                undefined,
                undefined,
                existingCloudExamIds.has(ex.id) ? 'update' : 'create',
              ),
            );
            patchedExams.push({
              id: ex.id,
              subjectId: ex.subjectId,
              code: ex.code,
              title: ex.title,
              description: ex.description,
              durationMinutes: ex.durationMinutes,
              difficulty: ex.difficulty,
              semester: ex.semester,
              status: 'published',
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        for (const [exId, ov] of diffRecordEntries(cms.examOverrides, nextCms.examOverrides)) {
          const base = effectiveData.exams.find((e) => e.id === exId);
          if (base) {
            const nextPublished = ov.published ?? base.published;
            const nextStatus = nextPublished ? 'published' : 'draft';
            const qIds = effectiveData.questions
              .filter((q) => q.examIds.includes(exId))
              .map((q) => q.id);
            const mergedEx = {
              ...base,
              title: ov.title ?? base.title,
              durationMinutes: ov.durationMinutes ?? base.durationMinutes,
              semester: ov.semester ?? base.semester,
            };
            tasks.push(
              upsertExamSetDoc(
                mergedEx,
                nextStatus,
                qIds,
                undefined,
                existingCloudExamIds.has(exId) ? 'update' : 'create',
              ),
            );
            if (nextPublished !== base.published) {
              hiddenSyncOps.push({ kind: 'exams', id: exId, hidden: !nextPublished });
            }
            patchedExams.push({
              id: base.id,
              subjectId: base.subjectId,
              code: base.code,
              title: mergedEx.title,
              description: mergedEx.description,
              durationMinutes: mergedEx.durationMinutes,
              difficulty: mergedEx.difficulty,
              questionIds: qIds,
              semester: mergedEx.semester,
              status: nextStatus,
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        const prevDelExam = new Set(cms.deletedExamIds ?? []);
        for (const delId of nextCms.deletedExamIds ?? []) {
          if (!prevDelExam.has(delId)) {
            const base = effectiveData.exams.find((e) => e.id === delId);
            if (base) {
              tasks.push(
                upsertExamSetDoc(
                  base,
                  'archived',
                  undefined,
                  undefined,
                  existingCloudExamIds.has(delId) ? 'update' : 'create',
                ),
              );
              hiddenSyncOps.push({ kind: 'exams', id: delId, hidden: true });
              patchedExams.push({
                id: base.id,
                subjectId: base.subjectId,
                code: base.code,
                title: base.title,
                description: base.description,
                durationMinutes: base.durationMinutes,
                difficulty: base.difficulty,
                status: 'archived',
                createdAtIso: nowIso,
                updatedAtIso: nowIso,
              });
            }
          }
        }

        // 3. Topics: Add, Edit, Hide/Show, Delete (diff-filtered + 0 pre-check reads!)
        const prevTopicIds = new Set(cms.customTopics.map((t) => t.id));
        for (const t of nextCms.customTopics) {
          if (!prevTopicIds.has(t.id)) {
            tasks.push(
              upsertTopicDoc(
                t,
                'published',
                undefined,
                existingCloudTopicIds.has(t.id) ? 'update' : 'create',
              ),
            );
            patchedTopics.push({
              id: t.id,
              subjectId: t.subjectId,
              title: t.title,
              description: t.description,
              order: t.order,
              semester: t.semester,
              status: 'published',
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        for (const [tId, ov] of diffRecordEntries(cms.topicOverrides, nextCms.topicOverrides)) {
          const base = effectiveData.topics.find((t) => t.id === tId);
          if (base) {
            const nextPublished = ov.published ?? base.published;
            const nextStatus = nextPublished ? 'published' : 'draft';
            const mergedTopic = {
              ...base,
              title: ov.title ?? base.title,
              description: ov.description ?? base.description,
              order: ov.order ?? base.order,
              semester: ov.semester ?? base.semester,
            };
            tasks.push(
              upsertTopicDoc(
                mergedTopic,
                nextStatus,
                undefined,
                existingCloudTopicIds.has(tId) ? 'update' : 'create',
              ),
            );
            if (nextPublished !== base.published) {
              hiddenSyncOps.push({ kind: 'topics', id: tId, hidden: !nextPublished });
            }
            patchedTopics.push({
              id: base.id,
              subjectId: base.subjectId,
              title: mergedTopic.title,
              description: mergedTopic.description,
              order: mergedTopic.order,
              semester: mergedTopic.semester,
              status: nextStatus,
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        const prevDelTopic = new Set(cms.deletedTopicIds ?? []);
        for (const delId of nextCms.deletedTopicIds ?? []) {
          if (!prevDelTopic.has(delId)) {
            const base = effectiveData.topics.find((t) => t.id === delId);
            if (base) {
              tasks.push(
                upsertTopicDoc(
                  base,
                  'archived',
                  undefined,
                  existingCloudTopicIds.has(delId) ? 'update' : 'create',
                ),
              );
              hiddenSyncOps.push({ kind: 'topics', id: delId, hidden: true });
              patchedTopics.push({
                id: base.id,
                subjectId: base.subjectId,
                title: base.title,
                description: base.description,
                order: base.order,
                status: 'archived',
                createdAtIso: nowIso,
                updatedAtIso: nowIso,
              });
            }
          }
        }

        // 4. Lessons: Add, Edit, Hide/Show, Delete (diff-filtered + 0 pre-check reads!)
        const prevLessonIds = new Set(cms.customLessons.map((l) => l.id));
        for (const l of nextCms.customLessons) {
          if (!prevLessonIds.has(l.id)) {
            tasks.push(
              upsertLessonDoc(
                l,
                'published',
                undefined,
                existingCloudLessonIds.has(l.id) ? 'update' : 'create',
              ),
            );
            patchedLessons.push({
              id: l.id,
              subjectId: l.subjectId,
              topicId: l.topicId,
              title: l.title,
              summary: l.summary,
              estimatedMinutes: l.estimatedMinutes,
              order: l.order,
              semester: l.semester,
              status: 'published',
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        for (const [lId, ov] of diffRecordEntries(cms.lessonOverrides, nextCms.lessonOverrides)) {
          const base = effectiveData.lessons.find((l) => l.id === lId);
          if (base) {
            const nextPublished = ov.published ?? base.published;
            const nextStatus = nextPublished ? 'published' : 'draft';
            const mergedLesson = {
              ...base,
              title: ov.title ?? base.title,
              summary: ov.summary ?? base.summary,
              topicId: ov.topicId ?? base.topicId,
              order: ov.order ?? base.order,
              semester: ov.semester ?? base.semester,
            };
            tasks.push(
              upsertLessonDoc(
                mergedLesson,
                nextStatus,
                undefined,
                existingCloudLessonIds.has(lId) ? 'update' : 'create',
              ),
            );
            if (nextPublished !== base.published) {
              hiddenSyncOps.push({ kind: 'lessons', id: lId, hidden: !nextPublished });
            }
            patchedLessons.push({
              id: base.id,
              subjectId: base.subjectId,
              topicId: mergedLesson.topicId,
              title: mergedLesson.title,
              summary: mergedLesson.summary,
              estimatedMinutes: mergedLesson.estimatedMinutes,
              order: mergedLesson.order,
              semester: mergedLesson.semester,
              status: nextStatus,
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }
        const prevDelLesson = new Set(cms.deletedLessonIds ?? []);
        for (const delId of nextCms.deletedLessonIds ?? []) {
          if (!prevDelLesson.has(delId)) {
            const base = effectiveData.lessons.find((l) => l.id === delId);
            if (base) {
              tasks.push(
                upsertLessonDoc(
                  base,
                  'archived',
                  undefined,
                  existingCloudLessonIds.has(delId) ? 'update' : 'create',
                ),
              );
              hiddenSyncOps.push({ kind: 'lessons', id: delId, hidden: true });
              patchedLessons.push({
                id: base.id,
                subjectId: base.subjectId,
                topicId: base.topicId,
                title: base.title,
                summary: base.summary,
                estimatedMinutes: base.estimatedMinutes,
                order: base.order,
                status: 'archived',
                createdAtIso: nowIso,
                updatedAtIso: nowIso,
              });
            }
          }
        }

        // 5. Questions: Add, Edit (including links & options), Hide/Show, Delete (1 write / question, 0 pre-check reads!)
        const prevQIds = new Set(cms.customQuestions.map((q) => q.id));
        for (const q of nextCms.customQuestions) {
          if (!prevQIds.has(q.id)) {
            tasks.push(
              upsertQuestionDoc(q, {
                status: 'published',
                knownMode: existingCloudQuestionIds.has(q.id) ? 'update' : 'create',
              }),
            );
            patchedQuestions.push(questionToQuestionRecord(q, 'published'));
          }
        }
        const changedOverrides = diffRecordEntries(
          cms.questionOverrides,
          nextCms.questionOverrides,
        );
        const questionWriteFns: Array<() => Promise<unknown>> = [];

        for (const [qId, ov] of changedOverrides) {
          const base = effectiveData.questions.find((q) => q.id === qId);
          if (base) {
            const nextPublished = ov.published ?? base.published;
            const nextStatus = nextPublished ? 'published' : 'draft';
            const { published: _unusedPub, ...restOv } = ov;
            const { published: _basePub, ...baseQuestion } = base;
            const merged = {
              ...baseQuestion,
              ...restOv,
              hints: {
                ...baseQuestion.hints,
                ...(restOv.hints ?? {}),
              },
            } as Question;
            if (!merged.imageUrl || !merged.imageUrl.trim()) {
              delete merged.imageUrl;
              delete merged.imageCaption;
            } else if (!merged.imageCaption || !merged.imageCaption.trim()) {
              delete merged.imageCaption;
            }
            const knownMode = existingCloudQuestionIds.has(qId) ? 'update' : 'create';
            questionWriteFns.push(() =>
              upsertQuestionDoc(merged, {
                status: nextStatus,
                knownMode,
              }),
            );
            patchedQuestions.push(questionToQuestionRecord(merged, nextStatus));
            if (nextPublished !== base.published) {
              hiddenSyncOps.push({ kind: 'questions', id: qId, hidden: !nextPublished });
            }
          }
        }
        const prevDeleted = new Set(cms.deletedQuestionIds);
        for (const delId of nextCms.deletedQuestionIds) {
          if (!prevDeleted.has(delId)) {
            const base = effectiveData.questions.find((q) => q.id === delId);
            if (base) {
              const { published: _basePub, ...baseQuestion } = base;
              const knownMode = existingCloudQuestionIds.has(delId) ? 'update' : 'create';
              questionWriteFns.push(() =>
                upsertQuestionDoc(baseQuestion as Question, {
                  status: 'archived',
                  knownMode,
                }),
              );
              patchedQuestions.push(questionToQuestionRecord(baseQuestion as Question, 'archived'));
              hiddenSyncOps.push({ kind: 'questions', id: delId, hidden: true });
            }
          }
        }
        if (questionWriteFns.length > 0) {
          tasks.push(
            (async () => {
              const CHUNK_SIZE = 15;
              for (let i = 0; i < questionWriteFns.length; i += CHUNK_SIZE) {
                await Promise.all(questionWriteFns.slice(i, i + CHUNK_SIZE).map((fn) => fn()));
              }
            })(),
          );
        }

        // 6. Moderation queue updates -> /reviewQueue/{questionId}
        for (const [qId, rec] of Object.entries(nextCms.moderationMap)) {
          const prevRec = cms.moderationMap[qId];
          if (
            !prevRec ||
            prevRec.status !== rec.status ||
            prevRec.note !== rec.note
          ) {
            const q =
              effectiveData.questions.find((item) => item.id === qId) ??
              nextCms.customQuestions.find((item) => item.id === qId);
            const subjId = (q?.subjectId ?? 'toan') as SubjectId;
            tasks.push(
              upsertReviewQueueDoc({
                questionId: qId,
                subjectId: subjId,
                status: rec.status,
                note: rec.note,
                reviewerEmail: rec.reviewerEmail ?? actorEmail,
                knownMode: existingCloudReviewIds.has(qId) ? 'update' : 'create',
              }),
            );
            patchedReviews.push({
              id: qId,
              questionId: qId,
              subjectId: subjId,
              status: rec.status,
              note: rec.note,
              reviewerEmail: rec.reviewerEmail ?? actorEmail,
              createdAtIso: nowIso,
              updatedAtIso: nowIso,
            });
          }
        }

        // 7. Manual essay grading -> /studentAnswers/{id}
        for (const [key, grade] of Object.entries(nextCms.essayGrades)) {
          const prevGrade = cms.essayGrades[key];
          if (
            !prevGrade ||
            prevGrade.earnedPoints !== grade.earnedPoints ||
            prevGrade.teacherFeedback !== grade.teacherFeedback
          ) {
            const q = effectiveData.questions.find((item) => item.id === grade.questionId);
            const cloudAns = adminCloud.studentAnswers.find(
              (a) => a.attemptId === grade.sessionId && a.questionId === grade.questionId,
            );
            const localSess = sessions.find((s) => s.sessionId === grade.sessionId);
            const localAns = localSess?.answers[grade.questionId];
            const ansText =
              (typeof cloudAns?.answerPayload?.text === 'string' && cloudAns.answerPayload.text) ||
              (localAns && 'text' in localAns ? String(localAns.text) : '') ||
              'Bài làm tự luận';
            const answerId = cloudAns?.id ?? `${grade.sessionId}_${grade.questionId}`;
            const subjId = (q?.subjectId ?? cloudAns?.subjectId ?? 'toan') as SubjectId;
            tasks.push(
              gradeStudentEssayAnswerInCloud({
                answerId,
                attemptId: grade.sessionId,
                userId: cloudAns?.userId ?? user?.uid ?? 'student_local',
                questionId: grade.questionId,
                subjectId: subjId,
                answerText: ansText,
                earnedPoints: grade.earnedPoints,
                maxPoints: grade.maxPoints,
                teacherFeedback: grade.teacherFeedback,
              }),
            );
            patchedAnswers.push({
              id: answerId,
              attemptId: grade.sessionId,
              userId: cloudAns?.userId ?? user?.uid ?? 'student_local',
              questionId: grade.questionId,
              subjectId: subjId,
              answerPayload: { type: 'essay', text: ansText },
              autoScore: cloudAns?.autoScore ?? 0,
              maxPoints: grade.maxPoints,
              teacherEarnedPoints: grade.earnedPoints,
              teacherFeedback: grade.teacherFeedback,
              gradedBy: actorEmail,
              status: 'teacher_graded',
              createdAtIso: cloudAns?.createdAtIso ?? nowIso,
              updatedAtIso: nowIso,
            });
          }
        }

        // 8. System settings -> /appSettings/global (does NOT bump curriculumVersion or invalidate student caches)
        if (
          JSON.stringify(nextCms.systemSettings) !== JSON.stringify(cms.systemSettings)
        ) {
          tasks.push(
            saveAppSettingsToCloud({
              ...nextCms.systemSettings,
              mockExamTimers: mockTimerConfig,
            }).then((savedRecord) => {
              patchAppSettingsLocally(savedRecord);
            }),
          );
        }

        // 9. Sync hiddenBaselineIds ONLY when visibility actually changed or an item was deleted
        if (hiddenSyncOps.length > 0) {
          tasks.push(syncHiddenBaselineIdsInCloud(hiddenSyncOps));
        }

        const hasCurriculumMutation = shouldBumpCurriculumVersion({
          patchedSubjects,
          patchedExams,
          patchedTopics,
          patchedLessons,
          patchedQuestions,
          hiddenSyncOpsCount: hiddenSyncOps.length,
        });
        const touchedQuestionSubjects = Array.from(
          new Set(
            patchedQuestions
              .filter((q) => q.status === 'published')
              .map((q) => q.subjectId)
              .filter(Boolean),
          ),
        );

        const hasActualMutations = tasks.length > 0;
        let optimisticLog: AdminLogRecord | null = null;
        if (hasActualMutations) {
          // 10. Append single audit record to /adminLogs
          tasks.push(
            writeAdminLogDoc({
              section: logSection,
              action: logAction,
              detail: logDetail,
            }),
          );
          optimisticLog = {
            id: `log_local_${Date.now()}`,
            actorUid: user?.uid ?? '',
            actorEmail,
            section: logSection,
            action: logAction,
            detail: logDetail,
            status: 'recorded',
            createdAtIso: nowIso,
            updatedAtIso: nowIso,
          };
        }

        await Promise.all(tasks);

        // Bump appSettings/global.curriculumVersion ONLY when curriculum content changed (NEVER for Settings/Moderation/Essay grading!)
        if (hasCurriculumMutation) {
          void touchPublishedCurriculumVersion({
            force: touchedQuestionSubjects.length > 0,
            touchedQuestionSubjects,
          });
        }

        // Patch local Admin state + 30-min cache directly in memory (0 Firestore re-reads!)
        const applyLocalPatch = (prev: AdminCloudCollections): AdminCloudCollections => {
          const mergeById = <T extends { id: string }>(existing: T[], incoming: T[]): T[] => {
            if (incoming.length === 0) return existing;
            const map = new Map(existing.map((item) => [item.id, item]));
            for (const item of incoming) map.set(item.id, item);
            return Array.from(map.values());
          };
          return {
            ...prev,
            allSubjects: mergeById(prev.allSubjects, patchedSubjects),
            allExamSets: mergeById(prev.allExamSets, patchedExams),
            allTopics: mergeById(prev.allTopics, patchedTopics),
            allLessons: mergeById(prev.allLessons, patchedLessons),
            allQuestions: mergeById(prev.allQuestions, patchedQuestions),
            reviewQueue: mergeById(prev.reviewQueue, patchedReviews),
            studentAnswers: mergeById(prev.studentAnswers, patchedAnswers),
            adminLogs: optimisticLog ? [optimisticLog, ...prev.adminLogs] : prev.adminLogs,
          };
        };

        const patchedCache = patchAdminCollectionsCache(applyLocalPatch);
        setAdminCloud((prev) => patchedCache ?? applyLocalPatch(prev));
        if (hasCurriculumMutation) {
          invalidatePublishedCurriculumCache();
        }
        setCloudWriteState('idle');
      } catch (err) {
        console.error('Cloud Firestore admin write failed:', err);
        setCloudWriteState('error');
        setCloudWriteMessage(
          'Không thể lưu thay đổi lên Cloud Firestore. Vui lòng kiểm tra kết nối và quyền tài khoản Chủ sở hữu.',
        );
      }
    })();
  };

  const handleSelectSection = (section: AdminSectionId, questionId?: string) => {
    setActiveSection(section);
    setSidebarOpen(false);
    if (questionId) {
      setFocusedQuestionId(questionId);
    }
  };

  const activeNavMeta =
    ALL_NAV_ITEMS.find((i) => i.id === activeSection) ?? ALL_NAV_ITEMS[0];

  const commonProps = {
    cms,
    data: effectiveData,
    adminCloud,
    sessions,
    mockTimerConfig,
    globalSearch,
    actorEmail,
    focusedQuestionId,
    onClearFocusedQuestion: () => setFocusedQuestionId(null),
    onSelectSection: handleSelectSection,
    onUpdateCms: handleUpdateCms,
    onUpdateMockTimerConfig,
    onRefreshAdminCloud: () => {
      // Sync immediately from the already-patched in-memory cache (0 Firestore reads!)
      // Only trigger a network fetch if the Admin cache has not been populated yet.
      const cached = getCachedAdminCollections();
      if (cached) {
        setAdminCloud(cached);
      } else {
        setAdminCloudRefreshTick((t) => t + 1);
      }
      invalidatePublishedCurriculumCache();
    },
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-950 text-slate-200">
      {/* Sidebar Brand Header */}
      <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-white truncate">
            Quản trị Nội dung
          </p>
          <p className="text-[11px] text-slate-400 truncate">
            Cloud Firestore · Vương Quốc Tri Thức
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Đóng thanh bên"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 17 Grouped Navigation Items */}
      <nav
        aria-label="Menu quản trị"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.groupTitle} className="space-y-1">
            <p className="px-3 text-[11px] font-semibold text-slate-400 tracking-wide">
              {group.groupTitle}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectSection(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'bg-sky-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate flex-1">{item.label}</span>
                  {item.id === 'students' && pendingStudentsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[11px] font-extrabold leading-none">
                      {pendingStudentsCount}
                    </span>
                  )}
                  {item.id === 'quota_monitor' && quotaHealth.alertLevel !== 'safe' && (
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold leading-none ${
                        quotaHealth.alertLevel === 'warning'
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      {quotaHealth.alertLevel === 'exceeded'
                        ? 'HẾT'
                        : `${Math.round(
                            Math.max(
                              quotaHealth.effectiveReadPercent,
                              quotaHealth.effectiveWritePercent,
                            ),
                          )}%`}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Sidebar Bottom Account Footer */}
      <div className="p-4 border-t border-slate-800 space-y-2.5 shrink-0">
        <div className="text-xs">
          <p className="font-semibold text-white truncate">
            {user?.displayName || 'Chủ sở hữu'}
          </p>
          <p className="text-slate-400 truncate font-mono text-[11px]">{actorEmail}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExitToStudentApp}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Trang học sinh</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            title="Đăng xuất"
            className="inline-flex items-center justify-center px-2.5 py-2 rounded-lg bg-slate-900 hover:bg-rose-950 text-slate-300 hover:text-rose-200 text-xs cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex">
      {/* Desktop Fixed Left Sidebar (264px) */}
      <aside className="hidden lg:block w-[264px] shrink-0 border-r border-slate-200 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile / Tablet Slide-Over Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[272px] max-w-[85vw] h-full shadow-xl">
            {renderSidebarContent()}
          </div>
          <button
            type="button"
            aria-label="Đóng menu"
            onClick={() => setSidebarOpen(false)}
            className="flex-1 bg-slate-950/50 cursor-pointer"
          />
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Modern Dashboard Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Mở menu quản trị"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <span>Quản trị</span>
                <span>/</span>
                <span className="font-semibold text-slate-900 truncate">
                  {activeNavMeta.label}
                </span>
              </div>
              <h1 className="font-display text-lg font-bold text-slate-950 truncate leading-tight">
                {activeNavMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {cloudWriteState === 'saving' && (
              <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
                <Cloud className="w-4 h-4 animate-pulse" />
                <span>Đang lưu Cloud Firestore...</span>
              </span>
            )}

            {/* Global Quick Search (hidden on Students & Quota Monitor sections) */}
            {activeSection !== 'students' && activeSection !== 'quota_monitor' && (
              <div className="relative hidden sm:block w-52 md:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && globalSearch.trim() && activeSection === 'overview') {
                      setActiveSection('questions');
                    }
                  }}
                  placeholder="Tìm nhanh câu hỏi, đề, bài học..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white focus:border-sky-600 focus:outline-none text-sm"
                />
              </div>
            )}

            {/* Compact Live Quota Indicator (0 Cloud reads, 1-click jump to Quota Monitor) */}
            {activeSection !== 'quota_monitor' && (
              <button
                type="button"
                onClick={() => handleSelectSection('quota_monitor')}
                title={`Hạn mức Firestore · Máy này hôm nay: ${quotaHealth.metrics.readsToday.toLocaleString('vi-VN')} đọc, ${quotaHealth.metrics.writesToday.toLocaleString('vi-VN')} ghi · Dự báo lớp: ${Math.max(quotaHealth.effectiveReadPercent, quotaHealth.effectiveWritePercent).toFixed(1)}%`}
                className={`hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold tabular-nums whitespace-nowrap transition-colors cursor-pointer ${
                  quotaHealth.alertLevel === 'safe'
                    ? 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                    : quotaHealth.alertLevel === 'warning'
                      ? 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900'
                      : 'border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-900'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    quotaHealth.alertLevel === 'safe'
                      ? 'bg-emerald-500'
                      : quotaHealth.alertLevel === 'warning'
                        ? 'bg-amber-500'
                        : 'bg-rose-600'
                  }`}
                />
                <span>
                  Đọc {quotaHealth.metrics.readsToday.toLocaleString('vi-VN')} · Ghi{' '}
                  {quotaHealth.metrics.writesToday.toLocaleString('vi-VN')}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onExitToStudentApp}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden md:inline">Về giao diện học sinh</span>
              <span className="md:hidden">Học sinh</span>
            </button>
          </div>
        </header>

        {/* Active Section Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto space-y-4">
          {cloudWriteState === 'error' && cloudWriteMessage && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-900 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span className="font-semibold">{cloudWriteMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCloudWriteState('idle');
                  setCloudWriteMessage(null);
                }}
                className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer shrink-0"
              >
                Đóng
              </button>
            </div>
          )}

          {/* Global Firestore Quota Early-Warning Banner */}
          {quotaHealth.alertLevel !== 'safe' && activeSection !== 'quota_monitor' && (
            <div
              role="alert"
              className={`rounded-xl border px-4 py-3 text-sm flex flex-wrap items-center justify-between gap-3 ${
                quotaHealth.alertLevel === 'warning'
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <AlertTriangle
                  className={`w-4 h-4 shrink-0 mt-0.5 ${
                    quotaHealth.alertLevel === 'warning' ? 'text-amber-600' : 'text-rose-600'
                  }`}
                />
                <div className="min-w-0">
                  <p className="font-bold leading-snug">{quotaHealth.alertHeadline}</p>
                  <p className="text-xs opacity-90 mt-0.5">{quotaHealth.alertDetail}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSelectSection('quota_monitor')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer shrink-0 ${
                  quotaHealth.alertLevel === 'warning'
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-rose-600 hover:bg-rose-700 text-white'
                }`}
              >
                Xem Hạn mức & Cảnh báo
              </button>
            </div>
          )}

          {activeSection === 'overview' && <AdminOverviewSection {...commonProps} />}
          {activeSection === 'students' && <AdminStudentsSection />}
          {activeSection === 'access_control' && (
            <AdminAccessControlSection {...commonProps} />
          )}
          {activeSection === 'subjects' && <AdminSubjectsSection {...commonProps} />}
          {activeSection === 'exams' && <AdminExamsSection {...commonProps} />}
          {activeSection === 'questions' && <AdminQuestionsSection {...commonProps} />}
          {activeSection === 'import_docs' && <AdminImportDocsSection {...commonProps} />}
          {activeSection === 'moderation' && <AdminModerationSection {...commonProps} />}
          {activeSection === 'lessons' && <AdminLessonsSection {...commonProps} />}
          {activeSection === 'learning_resources' && (
            <AdminLearningResourcesSection
              lessons={effectiveData.lessons.length > 0 ? effectiveData.lessons : sharedLessons}
            />
          )}
          {activeSection === 'simulations' && (
            <AdminSimulationsSection
              lessons={effectiveData.lessons.length > 0 ? effectiveData.lessons : sharedLessons}
            />
          )}
          {activeSection === 'topics' && <AdminTopicsSection {...commonProps} />}
          {activeSection === 'knowledge_map' && <AdminKnowledgeMapSection {...commonProps} />}
          {activeSection === 'answers_solutions' && (
            <AdminAnswersSolutionsSection {...commonProps} />
          )}
          {activeSection === 'scoring' && <AdminScoringSection {...commonProps} />}
          {activeSection === 'media' && <AdminMediaSection {...commonProps} />}
          {activeSection === 'essay_grading' && <AdminEssayGradingSection {...commonProps} />}
          {activeSection === 'quality_audit' && <AdminQualityAuditSection {...commonProps} />}
          {activeSection === 'backup_restore' && <AdminBackupRestoreSection {...commonProps} />}
          {activeSection === 'activity_logs' && <AdminActivityLogsSection {...commonProps} />}
          {activeSection === 'quests' && <AdminQuestManagerSection />}
          {activeSection === 'minigames' && <AdminMiniGameManagerSection />}
          {activeSection === 'gamification' && <AdminGamificationSection />}
          {activeSection === 'quota_monitor' && <AdminQuotaMonitorSection />}
          {activeSection === 'settings' && <AdminSettingsSection {...commonProps} />}
        </main>
      </div>
    </div>
  );
};
