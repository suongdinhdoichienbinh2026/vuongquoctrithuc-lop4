import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Edit3,
  Eye,
  Gamepad2,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { useMiniGames } from '../../game/minigames/miniGameContext';
import {
  createMiniGameRun,
  filterCompatibleQuestions,
} from '../../game/minigames/miniGameEngine';
import { fetchAdminMiniGameRunStats } from '../../game/minigames/miniGameFirebaseService';
import {
  getMiniGameTemplateById,
  LIVE_MINI_GAME_TEMPLATES,
  PLANNED_MINI_GAME_TEMPLATES,
} from '../../game/minigames/miniGameRegistry';
import {
  LiveMiniGameTemplateId,
  MiniGameBotSpeed,
  MiniGameConfigRecord,
  MiniGameDifficultyFilter,
  MiniGameLaunchSetup,
  MiniGameResultSummary,
  MiniGameRunRecord,
  MiniGameRunSnapshot,
  MiniGameSourceScope,
  MiniGameTimerMode,
} from '../../game/minigames/miniGameTypes';
import { LazyMiniGameRunner } from '../../game/minigames/shared/LazyMiniGameRunner';
import { MiniGameResultScreen } from '../../game/minigames/shared/MiniGameResultScreen';

function createBlankConfig(defaultSubjectId: string, nextOrder: number): MiniGameConfigRecord {
  return {
    configId: `mg_cfg_${Date.now().toString(36)}`,
    gameTemplateId: 'racing_knowledge',
    title: '',
    description: '',
    subjectId: defaultSubjectId,
    sourceScope: 'subject',
    targetId: undefined,
    difficulty: 'all',
    questionCount: 8,
    timerMode: 'off',
    secondsPerQuestion: 0,
    winAccuracyPercent: 75,
    botSpeed: 'normal',
    strictNoLifelines: false,
    xpReward: 35,
    victoryBonusXp: 25,
    starReward: 2,
    victoryBonusStars: 2,
    badgeLabel: '',
    enabled: true,
    status: 'published',
    order: nextOrder,
  };
}

/**
 * Owner-Only Game Manager inside Admin Dashboard (Section 18).
 * Enables reusing any Mini Game template across any Subject / Exam / Topic / Lesson
 * without editing source code, plus isolated Admin Preview (zero XP / zero DB write).
 */
export const AdminMiniGameManagerSection: React.FC = () => {
  const {
    subjects,
    questions,
    questionMap,
    getExamsBySubject,
    getTopicsBySubject,
    getLessonsBySubject,
  } = useSharedCurriculum();
  const {
    adminConfigs,
    templateEnabledMap,
    adminSaveConfig,
    adminDeleteConfig,
    adminSetTemplateEnabled,
    finalizeMiniGameRun,
    ensureMiniGamesCloudLoaded,
  } = useMiniGames();

  useEffect(() => {
    ensureMiniGamesCloudLoaded('admin');
  }, [ensureMiniGamesCloudLoaded]);

  const [tab, setTab] = useState<'configs' | 'templates' | 'stats'>('configs');
  const [editing, setEditing] = useState<MiniGameConfigRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // Admin Preview Modal State (Strictly isolated: isAdminPreview = true)
  const [previewRun, setPreviewRun] = useState<MiniGameRunSnapshot | null>(null);
  const [previewResult, setPreviewResult] = useState<{
    result: MiniGameResultSummary;
    snapshot: MiniGameRunSnapshot;
  } | null>(null);

  // Cloud stats tab
  const [cloudRuns, setCloudRuns] = useState<MiniGameRunRecord[]>([]);
  const [loadingStats, setLoadingStats] = useState(false);

  useEffect(() => {
    if (tab !== 'stats') return;
    setLoadingStats(true);
    void fetchAdminMiniGameRunStats()
      .then((rows) => setCloudRuns(rows))
      .finally(() => setLoadingStats(false));
  }, [tab]);

  const formExams = useMemo(
    () => (editing ? getExamsBySubject(editing.subjectId) : []),
    [editing, getExamsBySubject],
  );
  const formTopics = useMemo(
    () => (editing ? getTopicsBySubject(editing.subjectId) : []),
    [editing, getTopicsBySubject],
  );
  const formLessons = useMemo(
    () => (editing ? getLessonsBySubject(editing.subjectId) : []),
    [editing, getLessonsBySubject],
  );

  const formCompatible = useMemo(() => {
    if (!editing) return null;
    return filterCompatibleQuestions({
      allQuestions: questions,
      templateId: editing.gameTemplateId,
      subjectId: editing.subjectId,
      sourceScope: editing.sourceScope,
      targetId: editing.sourceScope === 'subject' ? undefined : editing.targetId,
      difficulty: editing.difficulty,
    });
  }, [editing, questions]);

  const handleStartPreview = (cfg: MiniGameConfigRecord) => {
    const pool = filterCompatibleQuestions({
      allQuestions: questions,
      templateId: cfg.gameTemplateId,
      subjectId: cfg.subjectId,
      sourceScope: cfg.sourceScope,
      targetId: cfg.sourceScope === 'subject' ? undefined : cfg.targetId,
      difficulty: cfg.difficulty,
    });

    if (pool.questions.length === 0) {
      setFeedback({
        kind: 'err',
        text: 'Cấu hình này chưa có câu hỏi phù hợp trong ngân hàng đề để xem trước.',
      });
      return;
    }

    const subjName = subjects.find((s) => s.id === cfg.subjectId)?.name ?? cfg.subjectId;
    const setup: MiniGameLaunchSetup = {
      gameTemplateId: cfg.gameTemplateId,
      configId: cfg.configId,
      title: cfg.title || `Xem trước: ${getMiniGameTemplateById(cfg.gameTemplateId)?.name ?? ''}`,
      subjectId: cfg.subjectId,
      sourceScope: cfg.sourceScope,
      targetId: cfg.targetId,
      targetTitle: subjName,
      difficulty: cfg.difficulty,
      questionCount: Math.min(cfg.questionCount, pool.questions.length),
      timerMode: cfg.timerMode,
      secondsPerQuestion: cfg.secondsPerQuestion,
      winAccuracyPercent: cfg.winAccuracyPercent,
      botSpeed: cfg.botSpeed ?? 'normal',
      strictNoLifelines: Boolean(cfg.strictNoLifelines),
      xpReward: cfg.xpReward,
      victoryBonusXp: cfg.victoryBonusXp,
      starReward: cfg.starReward,
      victoryBonusStars: cfg.victoryBonusStars,
      badgeLabel: cfg.badgeLabel,
      isAdminPreview: true,
    };

    const run = createMiniGameRun({ setup, compatibleQuestions: pool.questions });
    setPreviewResult(null);
    setPreviewRun(run);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim()) {
      setFeedback({ kind: 'err', text: 'Vui lòng nhập tên bộ Mini Game.' });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      await adminSaveConfig({
        ...editing,
        targetId: editing.sourceScope === 'subject' ? undefined : editing.targetId,
        secondsPerQuestion:
          editing.timerMode === 'off' ? 0 : Math.max(10, editing.secondsPerQuestion || 25),
      });
      setFeedback({
        kind: 'ok',
        text: `Đã lưu và đồng bộ "${editing.title}" lên Cloud Firestore.`,
      });
      setEditing(null);
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Không thể lưu cấu hình Mini Game.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Quản lý Mini Game World (Game Template Engine)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Tái sử dụng 4 template trò chơi đã hoạt động cho mọi môn học, bộ đề, chuyên đề hoặc bài học mà không cần sửa mã nguồn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100">
            {(
              [
                { id: 'configs', label: `Cấu hình Bộ đề (${adminConfigs.length})` },
                { id: 'templates', label: 'Bật/Tắt Template' },
                { id: 'stats', label: 'Thống kê Cloud' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-white text-sky-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setTab('configs');
              setEditing(
                createBlankConfig(subjects[0]?.id ?? 'toan', adminConfigs.length + 1),
              );
              setFeedback(null);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Tạo cấu hình mới</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl px-4 py-3 text-sm font-semibold flex items-center justify-between gap-3 border ${
            feedback.kind === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs font-bold underline cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* TAB 1: Reusable Game Configs CRUD */}
      {tab === 'configs' && (
        <div className="space-y-5">
          {editing && (
            <form
              onSubmit={handleSaveConfig}
              className="rounded-2xl bg-white border-2 border-sky-300 p-5 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Cấu hình Mini Game tái sử dụng ({editing.configId})
                </h3>
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Template trò chơi *</span>
                  <select
                    value={editing.gameTemplateId}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        gameTemplateId: e.target.value as LiveMiniGameTemplateId,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                  >
                    {LIVE_MINI_GAME_TEMPLATES.map((t) => (
                      <option key={t.gameTemplateId} value={t.gameTemplateId}>
                        0{t.orderNumber}. {t.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Tên hiển thị *</span>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    placeholder="VD: Đua xe Ôn tập Đề 1 Toán 4"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Môn học *</span>
                  <select
                    value={editing.subjectId}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        subjectId: e.target.value,
                        sourceScope: 'subject',
                        targetId: undefined,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Phạm vi lấy đề</span>
                  <select
                    value={editing.sourceScope}
                    onChange={(e) => {
                      const nextScope = e.target.value as MiniGameSourceScope;
                      setEditing({
                        ...editing,
                        sourceScope: nextScope,
                        targetId: undefined,
                      });
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                  >
                    <option value="subject">Toàn bộ môn học</option>
                    <option value="exam">Theo Bộ đề cụ thể</option>
                    <option value="topic">Theo Chuyên đề cụ thể</option>
                    <option value="lesson">Theo Bài học cụ thể</option>
                  </select>
                </label>

                {editing.sourceScope === 'exam' && (
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Chọn Bộ đề</span>
                    <select
                      value={editing.targetId ?? ''}
                      onChange={(e) =>
                        setEditing({ ...editing, targetId: e.target.value || undefined })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                    >
                      <option value="">-- Chọn bộ đề --</option>
                      {formExams.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.title}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {editing.sourceScope === 'topic' && (
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Chọn Chuyên đề</span>
                    <select
                      value={editing.targetId ?? ''}
                      onChange={(e) =>
                        setEditing({ ...editing, targetId: e.target.value || undefined })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                    >
                      <option value="">-- Chọn chuyên đề --</option>
                      {formTopics.map((tp) => (
                        <option key={tp.id} value={tp.id}>
                          {tp.title}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {editing.sourceScope === 'lesson' && (
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Chọn Bài học</span>
                    <select
                      value={editing.targetId ?? ''}
                      onChange={(e) =>
                        setEditing({ ...editing, targetId: e.target.value || undefined })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                    >
                      <option value="">-- Chọn bài học --</option>
                      {formLessons.map((ls) => (
                        <option key={ls.id} value={ls.id}>
                          {ls.title}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Độ khó</span>
                  <select
                    value={editing.difficulty}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        difficulty: e.target.value as MiniGameDifficultyFilter,
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                  >
                    <option value="all">Tổng hợp</option>
                    <option value="co_ban">Cơ bản</option>
                    <option value="van_dung">Vận dụng</option>
                    <option value="nang_cao">Nâng cao</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Số câu hỏi (3–30)</span>
                  <input
                    type="number"
                    min={3}
                    max={30}
                    value={editing.questionCount}
                    onChange={(e) =>
                      setEditing({ ...editing, questionCount: Number(e.target.value) })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Chế độ thời gian</span>
                  <select
                    value={editing.timerMode}
                    onChange={(e) => {
                      const mode = e.target.value as MiniGameTimerMode;
                      setEditing({
                        ...editing,
                        timerMode: mode,
                        secondsPerQuestion:
                          mode === 'off' ? 0 : mode === 'relaxed' ? 30 : 18,
                      });
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                  >
                    <option value="off">Không giới hạn thời gian</option>
                    <option value="relaxed">Vừa phải (30s/câu)</option>
                    <option value="challenge">Thử thách (18s/câu)</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Chỉ tiêu chiến thắng (%)</span>
                  <input
                    type="number"
                    min={30}
                    max={100}
                    value={editing.winAccuracyPercent}
                    onChange={(e) =>
                      setEditing({ ...editing, winAccuracyPercent: Number(e.target.value) })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">XP hoàn thành / Thưởng thắng</span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      max={300}
                      value={editing.xpReward}
                      onChange={(e) =>
                        setEditing({ ...editing, xpReward: Number(e.target.value) })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-2 tabular-nums"
                      title="XP hoàn thành"
                    />
                    <input
                      type="number"
                      min={0}
                      max={300}
                      value={editing.victoryBonusXp}
                      onChange={(e) =>
                        setEditing({ ...editing, victoryBonusXp: Number(e.target.value) })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-2 tabular-nums"
                      title="XP thưởng chiến thắng"
                    />
                  </div>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Sao hoàn thành / Thưởng thắng</span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      max={15}
                      value={editing.starReward}
                      onChange={(e) =>
                        setEditing({ ...editing, starReward: Number(e.target.value) })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-2 tabular-nums"
                    />
                    <input
                      type="number"
                      min={0}
                      max={15}
                      value={editing.victoryBonusStars}
                      onChange={(e) =>
                        setEditing({ ...editing, victoryBonusStars: Number(e.target.value) })
                      }
                      className="rounded-lg border border-slate-300 px-2.5 py-2 tabular-nums"
                    />
                  </div>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold text-slate-700">Trạng thái xuất bản</span>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value as MiniGameConfigRecord['status'],
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                  >
                    <option value="published">Xuất bản (Học sinh thấy ngay)</option>
                    <option value="draft">Bản nháp (Chỉ Owner)</option>
                    <option value="archived">Lưu trữ</option>
                  </select>
                </label>

                {editing.gameTemplateId === 'racing_knowledge' && (
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700">Tốc độ Robot máy (AI)</span>
                    <select
                      value={editing.botSpeed ?? 'normal'}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          botSpeed: e.target.value as MiniGameBotSpeed,
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 bg-white"
                    >
                      <option value="slow">Chậm</option>
                      <option value="normal">Cân bằng</option>
                      <option value="fast">Nhanh</option>
                    </select>
                  </label>
                )}

                {editing.gameTemplateId === 'junior_millionaire' && (
                  <label className="flex items-center gap-2 pt-6 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editing.strictNoLifelines)}
                      onChange={(e) =>
                        setEditing({ ...editing, strictNoLifelines: e.target.checked })
                      }
                    />
                    <span className="text-xs font-semibold text-slate-700">
                      Khóa quyền hỗ trợ (Chế độ kiểm tra nghiêm ngặt)
                    </span>
                  </label>
                )}

                <label className="space-y-1 md:col-span-2 lg:col-span-3">
                  <span className="font-semibold text-slate-700">Mô tả ngắn cho học sinh</span>
                  <input
                    type="text"
                    maxLength={400}
                    value={editing.description}
                    onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                    placeholder="VD: Ôn luyện kiến thức trọng tâm học kỳ I với 10 câu hỏi thú vị."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </label>
              </div>

              {formCompatible && (
                <p className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 tabular-nums">
                  Kiểm tra ngân hàng thực tế: Có <strong>{formCompatible.questions.length}</strong> câu hỏi phù hợp với template này
                  {formCompatible.excludedEssayCount > 0
                    ? ` (tự giữ lại ${formCompatible.excludedEssayCount} câu tự luận / toán nhiều bước).`
                    : '.'}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleStartPreview(editing)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Xem trước trò chơi</span>
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Đang lưu...' : 'Lưu & Đồng bộ Cloud'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Existing Configs Table */}
          <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Tên bộ Mini Game</th>
                  <th className="px-4 py-3">Template</th>
                  <th className="px-4 py-3">Nguồn đề</th>
                  <th className="px-4 py-3">Số câu / Thưởng</th>
                  <th className="px-4 py-3">Trạng thái</th>
                  <th className="px-4 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {adminConfigs.map((cfg) => {
                  const tpl = getMiniGameTemplateById(cfg.gameTemplateId);
                  const subjName =
                    subjects.find((s) => s.id === cfg.subjectId)?.name ?? cfg.subjectId;
                  return (
                    <tr key={cfg.configId} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <p className="font-bold text-slate-900">{cfg.title}</p>
                        <p className="text-xs text-slate-500 truncate max-w-xs">
                          {cfg.description}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-slate-700 whitespace-nowrap">
                        {tpl?.name ?? cfg.gameTemplateId}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700 whitespace-nowrap">
                        {subjName} · {cfg.sourceScope}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-700 tabular-nums whitespace-nowrap">
                        {cfg.questionCount} câu · +{cfg.xpReward} XP · +{cfg.starReward} Sao
                      </td>
                      <td className="px-4 py-3 text-xs font-bold whitespace-nowrap">
                        <span
                          className={
                            cfg.status === 'published' && cfg.enabled
                              ? 'text-emerald-700'
                              : 'text-slate-500'
                          }
                        >
                          {cfg.status === 'published' && cfg.enabled
                            ? 'Đang xuất bản'
                            : cfg.status === 'draft'
                              ? 'Bản nháp'
                              : 'Đang ẩn'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleStartPreview(cfg)}
                            title="Xem trước trò chơi (Admin Preview)"
                            className="p-2 rounded-lg border border-slate-200 hover:bg-sky-50 text-sky-700 cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditing(cfg);
                              setFeedback(null);
                            }}
                            title="Chỉnh sửa"
                            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              void adminDeleteConfig(cfg.configId).then(() =>
                                setFeedback({
                                  kind: 'ok',
                                  text: `Đã xóa cấu hình "${cfg.title}".`,
                                }),
                              );
                            }}
                            title="Xóa cấu hình"
                            className="p-2 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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

      {/* TAB 2: Template Registry Toggle & Roadmap */}
      {tab === 'templates' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LIVE_MINI_GAME_TEMPLATES.map((tpl) => {
              const enabled = templateEnabledMap[tpl.gameTemplateId] !== false;
              return (
                <div
                  key={tpl.gameTemplateId}
                  className="rounded-2xl bg-white border border-slate-200 p-5 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Template 0{tpl.orderNumber} · Đã hoạt động thực tế</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {tpl.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{tpl.tagline}</p>
                    <p className="text-xs text-slate-500 pt-1">
                      Mã template: <span className="font-mono">{tpl.gameTemplateId}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => adminSetTemplateEnabled(tpl.gameTemplateId, !enabled)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-colors ${
                      enabled
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    {enabled ? 'Đang bật' : 'Đang tắt'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-2">
            <h3 className="font-display text-sm font-bold text-slate-900">
              8 Template đợt tiếp theo (Chưa triển khai — không hiển thị nút chơi giả cho học sinh)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs text-slate-600">
              {PLANNED_MINI_GAME_TEMPLATES.map((t) => (
                <div key={t.gameTemplateId} className="rounded-xl bg-white border border-slate-200 p-3">
                  <p className="font-bold text-slate-800">
                    {String(t.orderNumber).padStart(2, '0')}. {t.name}
                  </p>
                  <p className="mt-0.5 text-[11px]">{t.tagline}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Cloud Play Statistics */}
      {tab === 'stats' && (
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-sky-600" />
            <h3 className="font-display text-lg font-bold text-slate-950">
              Lượt chơi Mini Game đã ghi nhận trên Cloud Firestore
            </h3>
          </div>

          {loadingStats ? (
            <p className="text-sm text-slate-500">Đang tải thống kê...</p>
          ) : cloudRuns.length === 0 ? (
            <p className="text-sm text-slate-600">
              Chưa có lượt chơi nào đồng bộ lên Cloud (học sinh đăng nhập sau khi hoàn thành Mini Game sẽ xuất hiện tại đây).
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5">Trò chơi</th>
                    <th className="px-3 py-2.5">Môn</th>
                    <th className="px-3 py-2.5">Điểm game</th>
                    <th className="px-3 py-2.5">Kiến thức</th>
                    <th className="px-3 py-2.5">XP / Sao</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {cloudRuns.slice(0, 40).map((r) => (
                    <tr key={r.id}>
                      <td className="px-3 py-2.5 font-semibold text-slate-900">{r.title}</td>
                      <td className="px-3 py-2.5 text-slate-600">{r.subjectId}</td>
                      <td className="px-3 py-2.5 font-mono font-bold text-sky-700">
                        {r.gameScore}
                      </td>
                      <td className="px-3 py-2.5">
                        {r.correctCount}/{r.totalCount} ({r.knowledgeAccuracyPercent}%)
                      </td>
                      <td className="px-3 py-2.5 text-amber-800 font-bold">
                        +{r.xpAwarded} XP · +{r.starsAwarded} Sao
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Isolated Admin Preview Modal (Strictly isAdminPreview = true) */}
      {(previewRun || previewResult) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem trước Mini Game"
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs overflow-y-auto p-4 sm:p-6"
        >
          <div className="max-w-5xl mx-auto bg-[#EEF4FA] rounded-3xl p-4 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Gamepad2 className="w-5 h-5 text-sky-600" />
                <span>Xem trước trực tiếp trong Quản trị (Không ghi điểm thật)</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPreviewRun(null);
                  setPreviewResult(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Đóng xem trước</span>
              </button>
            </div>

            {previewRun && !previewResult && (
              <LazyMiniGameRunner
                initialRun={previewRun}
                questionMap={questionMap}
                onPersistRun={() => {
                  // Intentionally no-op during Admin Preview
                }}
                onCompleteRun={(done) => {
                  const res = finalizeMiniGameRun({
                    completedRun: done,
                    allSessions: [],
                    wrongBank: {},
                  });
                  setPreviewResult({ result: res, snapshot: done });
                  setPreviewRun(null);
                }}
                onExitArena={() => setPreviewRun(null)}
              />
            )}

            {previewResult && (
              <MiniGameResultScreen
                result={previewResult.result}
                completedRun={previewResult.snapshot}
                questionMap={questionMap}
                onRetryWrongQuestions={() => undefined}
                onPlayAgain={() => {
                  setPreviewResult(null);
                  setPreviewRun(null);
                }}
                onBackToHub={() => {
                  setPreviewResult(null);
                  setPreviewRun(null);
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};
