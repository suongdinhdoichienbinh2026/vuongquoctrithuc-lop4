import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Edit3,
  Plus,
  RefreshCw,
  Save,
  Star,
  Target,
  Trash2,
  Zap,
} from 'lucide-react';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { PracticeMode, SubjectId } from '../../types/curriculum';
import { COSMETIC_CATALOG } from '../../game/gamification/gamificationDefaults';
import { sanitizeRewardEventId } from '../../game/gamification/gamificationEngine';
import { useQuests } from '../../game/quests/questContext';
import {
  QUEST_CONDITION_LABELS,
  QUEST_TYPE_LABELS,
} from '../../game/quests/questDefaults';
import { fetchAllCloudQuestClaimsForAdmin } from '../../game/quests/questFirebaseService';
import {
  PlayerQuestClaimRecord,
  QuestConditionType,
  QuestDefinitionRecord,
  QuestType,
} from '../../game/quests/questTypes';
import { getVietnamDateKey, getVietnamWeekRange } from '../../game/quests/vietnamTime';

const EMPTY_FORM: Omit<QuestDefinitionRecord, 'updatedAtIso'> = {
  missionId: '',
  title: '',
  description: '',
  type: 'daily',
  subjectId: 'all',
  targetMode: undefined,
  targetId: '',
  conditionType: 'questions_answered_today',
  targetValue: 10,
  startAtIso: new Date().toISOString().slice(0, 10) + 'T00:00:00.000Z',
  endAtIso: '',
  xpReward: 30,
  starReward: 2,
  badgeLabel: '',
  cosmeticRewardId: '',
  enabled: true,
  status: 'published',
  order: 50,
};

export const AdminQuestManagerSection: React.FC = () => {
  const { subjects, exams, topics, lessons } = useSharedCurriculum();
  const {
    adminQuestDefinitions,
    claims: localClaims,
    adminSaveQuest,
    adminDeleteQuest,
    ensureQuestsCloudLoaded,
  } = useQuests();

  useEffect(() => {
    ensureQuestsCloudLoaded('admin');
  }, [ensureQuestsCloudLoaded]);

  const [activeSubTab, setActiveSubTab] = useState<'list' | 'editor' | 'stats'>('list');
  const [filterType, setFilterType] = useState<QuestType | 'all'>('all');
  const [form, setForm] = useState<Omit<QuestDefinitionRecord, 'updatedAtIso'>>(EMPTY_FORM);
  const [isEditingExisting, setIsEditingExisting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [cloudClaims, setCloudClaims] = useState<PlayerQuestClaimRecord[]>([]);
  const [loadingStats, setLoadingStats] = useState(false);

  const loadStats = async () => {
    setLoadingStats(true);
    try {
      const list = await fetchAllCloudQuestClaimsForAdmin();
      setCloudClaims(list);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (activeSubTab !== 'stats') return;
    void loadStats();
  }, [activeSubTab]);

  const filteredQuests = useMemo(() => {
    if (filterType === 'all') return adminQuestDefinitions;
    return adminQuestDefinitions.filter((q) => q.type === filterType);
  }, [adminQuestDefinitions, filterType]);

  // Real completion / claim statistics merging cloud + local records deduplicated by rewardEventId
  const claimStatsByMission = useMemo(() => {
    const mergedMap = new Map<string, PlayerQuestClaimRecord>();
    for (const c of Object.values(localClaims)) mergedMap.set(c.rewardEventId, c);
    for (const c of cloudClaims) mergedMap.set(c.rewardEventId, c);
    const all = Array.from(mergedMap.values());

    const counts = new Map<string, { claims: number; totalXp: number; totalStars: number }>();
    for (const rec of all) {
      const prev = counts.get(rec.missionId) ?? { claims: 0, totalXp: 0, totalStars: 0 };
      counts.set(rec.missionId, {
        claims: prev.claims + 1,
        totalXp: prev.totalXp + rec.xpAwarded,
        totalStars: prev.totalStars + rec.starsAwarded,
      });
    }
    return { allClaims: all, counts };
  }, [cloudClaims, localClaims]);

  const subjectScopedExams = useMemo(
    () =>
      form.subjectId === 'all'
        ? exams
        : exams.filter((e) => e.subjectId === form.subjectId),
    [exams, form.subjectId],
  );
  const subjectScopedTopics = useMemo(
    () =>
      form.subjectId === 'all'
        ? topics
        : topics.filter((t) => t.subjectId === form.subjectId),
    [topics, form.subjectId],
  );
  const subjectScopedLessons = useMemo(
    () =>
      form.subjectId === 'all'
        ? lessons
        : lessons.filter((l) => l.subjectId === form.subjectId),
    [lessons, form.subjectId],
  );

  const openCreateNew = () => {
    setIsEditingExisting(false);
    setForm({
      ...EMPTY_FORM,
      missionId: `q_custom_${Date.now()}`,
      startAtIso: `${getVietnamDateKey()}T00:00:00.000Z`,
      order: adminQuestDefinitions.length + 10,
    });
    setFeedback(null);
    setActiveSubTab('editor');
  };

  const openEdit = (q: QuestDefinitionRecord) => {
    setIsEditingExisting(true);
    setForm({
      missionId: q.missionId,
      title: q.title,
      description: q.description,
      type: q.type,
      subjectId: q.subjectId,
      targetMode: q.targetMode,
      targetId: q.targetId ?? '',
      conditionType: q.conditionType,
      targetValue: q.targetValue,
      startAtIso: q.startAtIso || `${getVietnamDateKey()}T00:00:00.000Z`,
      endAtIso: q.endAtIso ?? '',
      xpReward: q.xpReward,
      starReward: q.starReward,
      badgeLabel: q.badgeLabel ?? '',
      cosmeticRewardId: q.cosmeticRewardId ?? '',
      enabled: q.enabled,
      status: q.status,
      order: q.order,
      isSystemDefault: q.isSystemDefault,
    });
    setFeedback(null);
    setActiveSubTab('editor');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFeedback('Vui lòng nhập tên nhiệm vụ.');
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const safeId = sanitizeRewardEventId(form.missionId || `q_custom_${Date.now()}`);
      const nextRecord: QuestDefinitionRecord = {
        ...form,
        missionId: safeId,
        title: form.title.trim(),
        description:
          form.description.trim() || `Hoàn thành mục tiêu nhiệm vụ "${form.title.trim()}".`,
        targetId: form.targetId?.trim() || undefined,
        endAtIso: form.endAtIso?.trim() || undefined,
        badgeLabel: form.badgeLabel?.trim() || undefined,
        cosmeticRewardId: form.cosmeticRewardId?.trim() || undefined,
      };
      await adminSaveQuest(nextRecord);
      setFeedback(`Đã lưu và xuất bản nhiệm vụ "${nextRecord.title}" lên Cloud Firestore.`);
      setActiveSubTab('list');
    } catch {
      setFeedback('Không thể lưu nhiệm vụ lên Cloud Firestore. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggle = async (q: QuestDefinitionRecord) => {
    setSaving(true);
    try {
      await adminSaveQuest({
        ...q,
        enabled: !q.enabled,
      });
      setFeedback(
        `Đã ${!q.enabled ? 'bật' : 'tắt'} nhiệm vụ "${q.title}" trên toàn hệ thống.`,
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (q: QuestDefinitionRecord) => {
    setSaving(true);
    try {
      await adminDeleteQuest(q.missionId, q.title);
      setFeedback(`Đã xóa nhiệm vụ "${q.title}".`);
    } finally {
      setSaving(false);
    }
  };

  const vnWeek = getVietnamWeekRange();

  return (
    <div className="space-y-6">
      {/* Header Strip */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-sky-700 flex items-center gap-1.5">
            <Target className="w-4 h-4" />
            <span>Admin Quest Manager · Tuần hiện tại ({vnWeek.rangeLabel} · Giờ VN)</span>
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
            Quản lý Nhiệm vụ học tập (Không cần sửa mã nguồn)
          </h2>
          <p className="text-sm text-slate-600">
            Tạo mới, chỉnh sửa chỉ tiêu tuần (ví dụ 2 hoặc 3 bộ đề khác nhau), gắn đúng môn học/bộ đề/bài học/chuyên đề, bật tắt và xem thống kê hoàn thành.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateNew}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold whitespace-nowrap cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo nhiệm vụ mới</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs font-bold text-emerald-800 hover:underline cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="inline-flex items-center gap-1.5 p-1 bg-slate-200/80 rounded-xl">
        <button
          type="button"
          onClick={() => setActiveSubTab('list')}
          className={`px-4 py-2 rounded-lg text-sm font-bold cursor-pointer ${
            activeSubTab === 'list'
              ? 'bg-white text-slate-950 shadow-xs'
              : 'text-slate-700 hover:text-slate-950'
          }`}
        >
          Danh sách nhiệm vụ ({adminQuestDefinitions.length})
        </button>
        <button
          type="button"
          onClick={() => {
            if (!form.missionId) openCreateNew();
            else setActiveSubTab('editor');
          }}
          className={`px-4 py-2 rounded-lg text-sm font-bold cursor-pointer ${
            activeSubTab === 'editor'
              ? 'bg-white text-slate-950 shadow-xs'
              : 'text-slate-700 hover:text-slate-950'
          }`}
        >
          {isEditingExisting ? 'Chỉnh sửa nhiệm vụ' : 'Tạo nhiệm vụ mới'}
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('stats')}
          className={`px-4 py-2 rounded-lg text-sm font-bold cursor-pointer ${
            activeSubTab === 'stats'
              ? 'bg-white text-slate-950 shadow-xs'
              : 'text-slate-700 hover:text-slate-950'
          }`}
        >
          Thống kê hoàn thành ({claimStatsByMission.allClaims.length})
        </button>
      </div>

      {/* TAB 1: QUEST LIST */}
      {activeSubTab === 'list' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer border ${
                filterType === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Tất cả ({adminQuestDefinitions.length})
            </button>
            {(Object.keys(QUEST_TYPE_LABELS) as QuestType[]).map((qt) => (
              <button
                key={qt}
                type="button"
                onClick={() => setFilterType(qt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer border ${
                  filterType === qt
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {QUEST_TYPE_LABELS[qt].shortLabel}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
                  <th className="py-3 px-4">Nhiệm vụ &amp; Loại</th>
                  <th className="py-3 px-4">Môn / Điều kiện</th>
                  <th className="py-3 px-4">Chỉ tiêu</th>
                  <th className="py-3 px-4">Phần thưởng</th>
                  <th className="py-3 px-4">Lượt nhận</th>
                  <th className="py-3 px-4">Trạng thái</th>
                  <th className="py-3 px-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredQuests.map((q) => {
                  const st = claimStatsByMission.counts.get(q.missionId);
                  const subjName =
                    q.subjectId === 'all'
                      ? 'Tất cả môn'
                      : subjects.find((s) => s.id === q.subjectId)?.name ?? q.subjectId;
                  return (
                    <tr key={q.missionId} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="font-bold text-slate-950">{q.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {QUEST_TYPE_LABELS[q.type].label} ·{' '}
                          <span className="font-mono">{q.missionId}</span>
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700">
                        <p className="font-semibold text-slate-900">{subjName}</p>
                        <p className="text-slate-500 mt-0.5">
                          {QUEST_CONDITION_LABELS[q.conditionType]}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900 tabular-nums">
                        {q.targetValue}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-bold tabular-nums whitespace-nowrap">
                        <span className="text-sky-800">+{q.xpReward} XP</span> ·{' '}
                        <span className="text-amber-700">+{q.starReward} Sao</span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-800 tabular-nums">
                        {st?.claims ?? 0}
                      </td>
                      <td className="py-3.5 px-4 text-xs font-bold whitespace-nowrap">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => void handleQuickToggle(q)}
                          className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                            q.enabled && q.status === 'published'
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-slate-100 border-slate-300 text-slate-600'
                          }`}
                        >
                          {q.enabled && q.status === 'published'
                            ? 'Đang bật (Xuất bản)'
                            : q.status === 'draft'
                              ? 'Bản nháp'
                              : 'Đang tắt'}
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(q)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Sửa</span>
                          </button>
                          {!q.isSystemDefault && (
                            <button
                              type="button"
                              disabled={saving}
                              onClick={() => void handleDelete(q)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-xs font-bold text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: CREATE / EDIT FORM */}
      {activeSubTab === 'editor' && (
        <form
          onSubmit={(e) => void handleSave(e)}
          className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">Mã nhiệm vụ (missionId)</span>
              <input
                type="text"
                required
                disabled={isEditingExisting}
                value={form.missionId}
                onChange={(e) => setForm({ ...form, missionId: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono disabled:bg-slate-100"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">Loại nhiệm vụ (9 nhóm)</span>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as QuestType })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                {(Object.keys(QUEST_TYPE_LABELS) as QuestType[]).map((qt) => (
                  <option key={qt} value={qt}>
                    {QUEST_TYPE_LABELS[qt].label}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-bold text-slate-700">Tên nhiệm vụ</span>
              <input
                type="text"
                required
                maxLength={160}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ví dụ: Hoàn thành 3 bộ đề Toán khác nhau trong tuần"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </label>

            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-bold text-slate-700">Mô tả chi tiết</span>
              <textarea
                rows={2}
                maxLength={400}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Giải thích rõ ràng cách hoàn thành để học sinh tiểu học dễ hiểu..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">Môn học áp dụng</span>
              <select
                value={form.subjectId}
                onChange={(e) =>
                  setForm({
                    ...form,
                    subjectId: e.target.value as SubjectId | 'all',
                    targetId: '',
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                <option value="all">Tất cả môn học</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">Điều kiện hoàn thành</span>
              <select
                value={form.conditionType}
                onChange={(e) => {
                  const nextCond = e.target.value as QuestConditionType;
                  const inferredMode: PracticeMode | undefined =
                    nextCond === 'specific_exam_completed' || nextCond === 'weekly_unique_exams'
                      ? 'exam'
                      : nextCond === 'specific_topic_completed'
                        ? 'topic'
                        : nextCond === 'specific_lesson_completed' ||
                            nextCond === 'lesson_completed_today'
                          ? 'lesson'
                          : undefined;
                  setForm({
                    ...form,
                    conditionType: nextCond,
                    targetMode: inferredMode,
                  });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                {(Object.keys(QUEST_CONDITION_LABELS) as QuestConditionType[]).map((c) => (
                  <option key={c} value={c}>
                    {QUEST_CONDITION_LABELS[c]}
                  </option>
                ))}
              </select>
            </label>

            {/* Optional real Curriculum Target selector (Exam / Topic / Lesson) */}
            {(form.conditionType === 'specific_exam_completed' ||
              form.conditionType === 'specific_topic_completed' ||
              form.conditionType === 'specific_lesson_completed') && (
              <label className="space-y-1.5 block md:col-span-2">
                <span className="text-xs font-bold text-slate-700">
                  Chọn học liệu thực tế gắn với nhiệm vụ
                </span>
                <select
                  value={form.targetId ?? ''}
                  onChange={(e) => setForm({ ...form, targetId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="">-- Chọn học liệu --</option>
                  {form.conditionType === 'specific_exam_completed' &&
                    subjectScopedExams.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        [Bộ đề] {ex.title} ({ex.subjectId})
                      </option>
                    ))}
                  {form.conditionType === 'specific_topic_completed' &&
                    subjectScopedTopics.map((tp) => (
                      <option key={tp.id} value={tp.id}>
                        [Chuyên đề] {tp.title} ({tp.subjectId})
                      </option>
                    ))}
                  {form.conditionType === 'specific_lesson_completed' &&
                    subjectScopedLessons.map((ls) => (
                      <option key={ls.id} value={ls.id}>
                        [Bài học] {ls.title} ({ls.subjectId})
                      </option>
                    ))}
                </select>
              </label>
            )}

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">
                Chỉ tiêu số lượng (ví dụ: 10 câu / 2 bộ đề)
              </span>
              <input
                type="number"
                min={1}
                max={500}
                required
                value={form.targetValue}
                onChange={(e) =>
                  setForm({ ...form, targetValue: Math.max(1, Number(e.target.value) || 1) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono tabular-nums"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-sky-600" />
                  <span>XP thưởng (0–500)</span>
                </span>
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={form.xpReward}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      xpReward: Math.max(0, Math.min(500, Number(e.target.value) || 0)),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono tabular-nums"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500" />
                  <span>Sao thưởng (0–25)</span>
                </span>
                <input
                  type="number"
                  min={0}
                  max={25}
                  value={form.starReward}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      starReward: Math.max(0, Math.min(25, Number(e.target.value) || 0)),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono tabular-nums"
                />
              </label>
            </div>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">
                Ngày bắt đầu (Giờ Việt Nam)
              </span>
              <input
                type="date"
                value={(form.startAtIso || '').slice(0, 10)}
                onChange={(e) =>
                  setForm({
                    ...form,
                    startAtIso: e.target.value
                      ? `${e.target.value}T00:00:00+07:00`
                      : `${getVietnamDateKey()}T00:00:00+07:00`,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">
                Ngày kết thúc (để trống nếu không giới hạn)
              </span>
              <input
                type="date"
                value={(form.endAtIso || '').slice(0, 10)}
                onChange={(e) =>
                  setForm({
                    ...form,
                    endAtIso: e.target.value ? `${e.target.value}T23:59:59+07:00` : '',
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">
                Danh hiệu / Huy hiệu tặng kèm (tùy chọn)
              </span>
              <input
                type="text"
                maxLength={120}
                value={form.badgeLabel ?? ''}
                onChange={(e) => setForm({ ...form, badgeLabel: e.target.value })}
                placeholder="Ví dụ: Chiến binh Tuần Xuất sắc"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">
                Vật phẩm trang trí tặng kèm (tùy chọn)
              </span>
              <select
                value={form.cosmeticRewardId ?? ''}
                onChange={(e) => setForm({ ...form, cosmeticRewardId: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">Không tặng vật phẩm</option>
                {COSMETIC_CATALOG.filter((c) => c.starCost > 0).map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700">Trạng thái xuất bản</span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value as QuestDefinitionRecord['status'],
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white"
              >
                <option value="published">Xuất bản ngay cho học sinh</option>
                <option value="draft">Lưu bản nháp</option>
                <option value="archived">Lưu trữ (Ẩn)</option>
              </select>
            </label>

            <div className="flex items-center gap-3 pt-5">
              <input
                id="quest-enabled-toggle"
                type="checkbox"
                checked={form.enabled}
                onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
                className="w-4 h-4 accent-sky-600 cursor-pointer"
              />
              <label
                htmlFor="quest-enabled-toggle"
                className="text-sm font-bold text-slate-800 cursor-pointer"
              >
                Bật nhiệm vụ này (hiển thị tại Trung tâm Nhiệm vụ)
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setActiveSubTab('list')}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Đang lưu...' : 'Lưu & Xuất bản'}</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: REAL COMPLETION & CLAIM STATISTICS */}
      {activeSubTab === 'stats' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <BarChart3 className="w-4 h-4 text-sky-700" />
              <span>Thống kê lượt hoàn thành &amp; nhận thưởng thực tế (Cloud Firestore)</span>
            </div>
            <button
              type="button"
              onClick={() => void loadStats()}
              disabled={loadingStats}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingStats ? 'animate-spin' : ''}`} />
              <span>Làm mới</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
                  <th className="py-3 px-4">Thời điểm nhận</th>
                  <th className="py-3 px-4">Mã nhiệm vụ</th>
                  <th className="py-3 px-4">Kỳ (Ngày/Tuần)</th>
                  <th className="py-3 px-4">XP đã trao</th>
                  <th className="py-3 px-4">Sao đã trao</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {claimStatsByMission.allClaims.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-slate-500">
                      Chưa có lượt nhận thưởng nhiệm vụ nào được ghi nhận.
                    </td>
                  </tr>
                ) : (
                  claimStatsByMission.allClaims.slice(0, 60).map((c) => (
                    <tr key={c.rewardEventId}>
                      <td className="py-3 px-4 text-xs font-mono text-slate-600 tabular-nums">
                        {new Date(c.claimedAtIso).toLocaleString('vi-VN')}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-bold text-slate-900">
                        {c.missionId}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700">
                        {c.periodKey}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-sky-800 tabular-nums">
                        +{c.xpAwarded} XP
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-amber-700 tabular-nums">
                        +{c.starsAwarded} Sao
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
