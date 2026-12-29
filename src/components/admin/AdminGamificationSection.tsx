import React, { useEffect, useState } from 'react';
import {
  Award,
  Save,
  Plus,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Sliders,
  Trophy,
  History,
} from 'lucide-react';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import {
  ACHIEVEMENT_GROUP_LABELS,
  COSMETIC_CATALOG,
  REWARD_RULE_LABELS,
} from '../../game/gamification/gamificationDefaults';
import { sanitizeRewardEventId } from '../../game/gamification/gamificationEngine';
import { fetchCloudGamificationAuditLogs } from '../../game/gamification/gamificationFirebaseService';
import {
  AchievementConditionType,
  AchievementDefinitionRecord,
  AchievementGroup,
  BadgeTier,
  LevelDefinitionRecord,
  RewardEventRecord,
  RewardRuleKey,
  RewardSettingsRecord,
  XpTransactionRecord,
} from '../../game/gamification/gamificationTypes';
import { SubjectId } from '../../types/curriculum';

type GamificationAdminTab = 'xp_rules' | 'levels' | 'achievements' | 'audit_logs';

const CONDITION_LABELS: Record<AchievementConditionType, string> = {
  subject_completed_count: 'Số bài hoàn thành của 1 môn',
  total_completed_sessions: 'Tổng số lượt hoàn thành',
  unique_exams_completed: 'Số bộ đề khác nhau đã chinh phục',
  perfect_self_sessions: 'Số lượt đạt 100% tự làm (không xem Bước 3)',
  unique_topics_completed: 'Số chuyên đề khác nhau đã hoàn thành',
  retried_wrong_count: 'Số câu từng sai đã thử làm lại',
  mastered_wrong_count: 'Số câu sai đã chinh phục (Thung lũng)',
  active_study_days: 'Số ngày có hoạt động luyện tập',
  unique_subjects_studied: 'Số môn học khác nhau đã làm bài',
  math_lab_interactions: 'Số lần tương tác Math Lab',
  simulation_interactions: 'Số lần tương tác mô phỏng',
  explored_kingdoms: 'Số vương quốc đã mở cổng khám phá',
};

export const AdminGamificationSection: React.FC = () => {
  const { subjects } = useSharedCurriculum();
  const {
    state: gState,
    rewardSettings,
    levelDefinitions,
    achievementDefinitions,
    ensureCloudRulesLoaded,
    adminSaveRewardSettings,
    adminSaveLevelDefinition,
    adminSaveAchievementDefinition,
    adminApplyManualAdjustment,
  } = useGamification();

  useEffect(() => {
    ensureCloudRulesLoaded();
  }, [ensureCloudRulesLoaded]);

  const [tab, setTab] = useState<GamificationAdminTab>('xp_rules');
  const [draftSettings, setDraftSettings] = useState<RewardSettingsRecord>(rewardSettings);
  const [draftLevels, setDraftLevels] = useState<LevelDefinitionRecord[]>(levelDefinitions);
  const [savingMsg, setSavingMsg] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  // Add / Edit Achievement form state
  const [editingAch, setEditingAch] = useState<AchievementDefinitionRecord | null>(null);

  // Cloud audit logs & manual adjustment state
  const [cloudTxs, setCloudTxs] = useState<XpTransactionRecord[]>([]);
  const [cloudEvents, setCloudEvents] = useState<RewardEventRecord[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [adjXp, setAdjXp] = useState(0);
  const [adjStars, setAdjStars] = useState(0);
  const [adjReason, setAdjReason] = useState('');

  useEffect(() => {
    setDraftSettings(rewardSettings);
  }, [rewardSettings]);

  useEffect(() => {
    setDraftLevels(levelDefinitions);
  }, [levelDefinitions]);

  const loadCloudLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await fetchCloudGamificationAuditLogs();
      setCloudTxs(res.transactions);
      setCloudEvents(res.events);
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    if (tab === 'audit_logs') {
      void loadCloudLogs();
    }
  }, [tab]);

  const handleSaveSettings = async () => {
    setIsBusy(true);
    setSavingMsg(null);
    try {
      await adminSaveRewardSettings(draftSettings);
      setSavingMsg('Đã lưu cấu hình XP, Sao thưởng và chống gian lận lên Cloud Firestore.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleSaveAllLevels = async () => {
    setIsBusy(true);
    setSavingMsg(null);
    try {
      for (const lvl of draftLevels) {
        await adminSaveLevelDefinition(lvl);
      }
      setSavingMsg('Đã cập nhật toàn bộ 8 mốc Cấp bậc lên Cloud Firestore.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleOpenNewAchievement = () => {
    const nextOrder = achievementDefinitions.length + 1;
    setEditingAch({
      id: sanitizeRewardEventId(`ach_custom_${Date.now()}`),
      code: `CUSTOM_${nextOrder}`,
      title: '',
      description: '',
      group: 'study',
      tier: 'sky',
      conditionType: 'total_completed_sessions',
      targetValue: 3,
      xpReward: 40,
      starReward: 2,
      isActive: true,
      order: nextOrder,
      status: 'published',
    });
  };

  const handleSaveAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAch || !editingAch.title.trim()) return;
    setIsBusy(true);
    setSavingMsg(null);
    try {
      await adminSaveAchievementDefinition(editingAch);
      setEditingAch(null);
      setSavingMsg(`Đã lưu huy hiệu "${editingAch.title}" lên Cloud Firestore.`);
    } finally {
      setIsBusy(false);
    }
  };

  const handleManualAdjust = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjReason.trim() || (adjXp === 0 && adjStars === 0)) return;
    setIsBusy(true);
    setSavingMsg(null);
    try {
      await adminApplyManualAdjustment({
        xpDelta: adjXp,
        starDelta: adjStars,
        reason: adjReason.trim(),
      });
      setAdjXp(0);
      setAdjStars(0);
      setAdjReason('');
      setSavingMsg('Đã thực hiện điều chỉnh thủ công và ghi nhật ký kiểm toán vào Cloud Firestore.');
      await loadCloudLogs();
    } finally {
      setIsBusy(false);
    }
  };

  const mergedTransactions = cloudTxs.length > 0 ? cloudTxs : gState.transactions;
  const mergedEvents =
    cloudEvents.length > 0 ? cloudEvents : Object.values(gState.rewardEvents);

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-bold text-slate-950 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-600" />
            <span>Cài đặt Gamification · XP, Cấp bậc &amp; Huy hiệu</span>
          </h2>
          <p className="text-sm text-slate-600">
            Quản lý mức thưởng XP, 8 mốc cấp bậc, 18+ huy hiệu và nhật ký chống gian lận. Hệ thống XP hoàn toàn tách biệt và không bao giờ thay đổi thang điểm bài kiểm tra.
          </p>
        </div>

        <label className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={draftSettings.enabled}
            onChange={(e) =>
              setDraftSettings((prev) => ({ ...prev, enabled: e.target.checked }))
            }
            className="w-4 h-4 accent-sky-600"
          />
          <span className="text-sm font-bold text-slate-900">
            {draftSettings.enabled ? 'Đang bật hệ thống thưởng XP' : 'Đang tạm tắt thưởng XP'}
          </span>
        </label>
      </section>

      {savingMsg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{savingMsg}</span>
          </span>
          <button
            type="button"
            onClick={() => setSavingMsg(null)}
            className="text-xs font-bold underline cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'xp_rules' as const, label: 'Mức thưởng XP & Chống gian lận', icon: Sliders },
          { id: 'levels' as const, label: 'Mốc 8 Cấp bậc', icon: Sparkles },
          {
            id: 'achievements' as const,
            label: `Quản lý Huy hiệu (${achievementDefinitions.length})`,
            icon: Award,
          },
          { id: 'audit_logs' as const, label: 'Nhật ký XP & Điều chỉnh', icon: History },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: XP REWARD RULES & ANTI-CHEAT CAPS */}
      {tab === 'xp_rules' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-slate-950">
                Bảng định mức XP theo hoạt động học tập
              </h3>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void handleSaveSettings()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>Lưu cấu hình XP</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {(Object.keys(REWARD_RULE_LABELS) as RewardRuleKey[]).map((key) => {
                const meta = REWARD_RULE_LABELS[key];
                return (
                  <div
                    key={key}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <label className="flex items-start gap-3 cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={draftSettings.enabledRules[key]}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            enabledRules: {
                              ...prev.enabledRules,
                              [key]: e.target.checked,
                            },
                          }))
                        }
                        className="mt-1 w-4 h-4 accent-sky-600"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{meta.label}</p>
                        <p className="text-xs text-slate-500">{meta.description}</p>
                      </div>
                    </label>
                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="number"
                        min={0}
                        max={500}
                        value={draftSettings.xpRewards[key]}
                        onChange={(e) =>
                          setDraftSettings((prev) => ({
                            ...prev,
                            xpRewards: {
                              ...prev.xpRewards,
                              [key]: Math.max(0, Math.min(500, Number(e.target.value) || 0)),
                            },
                          }))
                        }
                        className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 font-mono text-sm font-bold text-right"
                      />
                      <span className="text-xs font-bold text-slate-600 w-7">XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Star Rewards */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-950">
                Mức thưởng Sao trang trí (độc lập với XP)
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  { key: 'examComplete' as const, label: 'Hoàn thành bộ đề' },
                  { key: 'perfectSelfScore' as const, label: 'Điểm 100% tự làm' },
                  { key: 'dailyMission' as const, label: 'Nhiệm vụ ngày' },
                  { key: 'weeklyMission' as const, label: 'Nhiệm vụ tuần' },
                  { key: 'levelUp' as const, label: 'Thăng cấp mới' },
                  { key: 'achievementUnlock' as const, label: 'Mở huy hiệu mặc định' },
                ].map((item) => (
                  <label key={item.key} className="space-y-1">
                    <span className="text-xs font-bold text-slate-700">{item.label}</span>
                    <input
                      type="number"
                      min={0}
                      max={25}
                      value={draftSettings.starRewards[item.key]}
                      onChange={(e) =>
                        setDraftSettings((prev) => ({
                          ...prev,
                          starRewards: {
                            ...prev.starRewards,
                            [item.key]: Math.max(0, Math.min(25, Number(e.target.value) || 0)),
                          },
                        }))
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono text-sm font-bold"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Anti-Farming Limits */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-950 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-emerald-700" />
                <span>Giới hạn chống tích điểm lặp</span>
              </h3>
              <div className="space-y-3 text-sm">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Số lần tối đa nhận XP cùng 1 bài/bộ đề trong 1 ngày
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={draftSettings.maxRepeatRewardsPerDay}
                    onChange={(e) =>
                      setDraftSettings((prev) => ({
                        ...prev,
                        maxRepeatRewardsPerDay: Math.max(
                          1,
                          Math.min(50, Number(e.target.value) || 1),
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm font-bold"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-slate-700">
                    Trần XP tối đa mỗi ngày (chống cày điểm bất thường)
                  </span>
                  <input
                    type="number"
                    min={50}
                    max={10000}
                    step={50}
                    value={draftSettings.dailyXpCap}
                    onChange={(e) =>
                      setDraftSettings((prev) => ({
                        ...prev,
                        dailyXpCap: Math.max(
                          50,
                          Math.min(10000, Number(e.target.value) || 500),
                        ),
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm font-bold"
                  />
                </label>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mọi sự kiện thưởng đều khóa chống trùng theo mã duy nhất, không cộng khi tải lại trang và luôn chặn tuyệt đối trong phiên Preview của Admin.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 8 LEVEL DEFINITIONS */}
      {tab === 'levels' && (
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Cấu hình 8 Cấp bậc Chiến binh
              </h3>
              <p className="text-xs text-slate-600">
                Chỉnh sửa tên danh hiệu, mốc XP, lời chúc mừng và vật phẩm trang trí mở khóa theo cấp.
              </p>
            </div>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => void handleSaveAllLevels()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>Lưu 8 mốc Cấp bậc</span>
            </button>
          </div>

          <div className="space-y-3">
            {draftLevels.map((lvl, idx) => (
              <div
                key={lvl.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
              >
                <div className="md:col-span-1 font-mono text-sm font-extrabold text-sky-900">
                  Cấp {lvl.level}
                </div>
                <div className="md:col-span-3">
                  <label className="text-[11px] font-bold text-slate-500 block">Danh hiệu</label>
                  <input
                    type="text"
                    value={lvl.title}
                    onChange={(e) =>
                      setDraftLevels((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, title: e.target.value } : item,
                        ),
                      )
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-bold"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] font-bold text-slate-500 block">Mốc XP</label>
                  <input
                    type="number"
                    min={0}
                    max={100000}
                    value={lvl.minXp}
                    onChange={(e) =>
                      setDraftLevels((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? { ...item, minXp: Math.max(0, Number(e.target.value) || 0) }
                            : item,
                        ),
                      )
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white font-mono text-sm font-bold"
                  />
                </div>
                <div className="md:col-span-3">
                  <label className="text-[11px] font-bold text-slate-500 block">
                    Trang trí mở khóa
                  </label>
                  <select
                    value={lvl.unlockCosmeticId ?? ''}
                    onChange={(e) =>
                      setDraftLevels((prev) =>
                        prev.map((item, i) =>
                          i === idx
                            ? {
                                ...item,
                                unlockCosmeticId: e.target.value || undefined,
                              }
                            : item,
                        ),
                      )
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                  >
                    <option value="">Không có</option>
                    {COSMETIC_CATALOG.filter((c) => c.starCost > 0).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-3">
                  <label className="text-[11px] font-bold text-slate-500 block">
                    Lời chúc mừng
                  </label>
                  <input
                    type="text"
                    value={lvl.congratsMessage}
                    onChange={(e) =>
                      setDraftLevels((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, congratsMessage: e.target.value } : item,
                        ),
                      )
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ACHIEVEMENTS MANAGER */}
      {tab === 'achievements' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600 font-medium">
              Chỉnh sửa điều kiện mở khóa, phần thưởng XP/Sao hoặc thêm huy hiệu mới.
            </p>
            <button
              type="button"
              onClick={handleOpenNewAchievement}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm huy hiệu mới</span>
            </button>
          </div>

          {editingAch && (
            <form
              onSubmit={(e) => void handleSaveAchievement(e)}
              className="rounded-2xl bg-sky-50/70 border-2 border-sky-300 p-5 space-y-4"
            >
              <h3 className="font-display text-lg font-bold text-slate-950">
                {achievementDefinitions.some((a) => a.id === editingAch.id)
                  ? `Chỉnh sửa huy hiệu: ${editingAch.title}`
                  : 'Tạo huy hiệu mới'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Tên huy hiệu</span>
                  <input
                    type="text"
                    required
                    value={editingAch.title}
                    onChange={(e) =>
                      setEditingAch({ ...editingAch, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Nhóm thành tích</span>
                  <select
                    value={editingAch.group}
                    onChange={(e) =>
                      setEditingAch({
                        ...editingAch,
                        group: e.target.value as AchievementGroup,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                  >
                    {(Object.keys(ACHIEVEMENT_GROUP_LABELS) as AchievementGroup[]).map(
                      (g) => (
                        <option key={g} value={g}>
                          {ACHIEVEMENT_GROUP_LABELS[g].title}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Màu huy hiệu</span>
                  <select
                    value={editingAch.tier}
                    onChange={(e) =>
                      setEditingAch({
                        ...editingAch,
                        tier: e.target.value as BadgeTier,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                  >
                    <option value="sky">Xanh bầu trời (Sky)</option>
                    <option value="emerald">Ngọc lục bảo (Emerald)</option>
                    <option value="violet">Tím pha lê (Violet)</option>
                    <option value="gold">Vàng danh dự (Gold)</option>
                  </select>
                </label>

                <label className="space-y-1 md:col-span-2">
                  <span className="text-xs font-bold text-slate-700">Mô tả điều kiện hiển thị</span>
                  <input
                    type="text"
                    required
                    value={editingAch.description}
                    onChange={(e) =>
                      setEditingAch({ ...editingAch, description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Loại điều kiện tự động</span>
                  <select
                    value={editingAch.conditionType}
                    onChange={(e) =>
                      setEditingAch({
                        ...editingAch,
                        conditionType: e.target.value as AchievementConditionType,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold"
                  >
                    {(Object.keys(CONDITION_LABELS) as AchievementConditionType[]).map(
                      (ct) => (
                        <option key={ct} value={ct}>
                          {CONDITION_LABELS[ct]}
                        </option>
                      ),
                    )}
                  </select>
                </label>

                {editingAch.conditionType === 'subject_completed_count' && (
                  <label className="space-y-1">
                    <span className="text-xs font-bold text-slate-700">Áp dụng cho môn</span>
                    <select
                      value={editingAch.conditionSubjectId ?? 'toan'}
                      onChange={(e) =>
                        setEditingAch({
                          ...editingAch,
                          conditionSubjectId: e.target.value as SubjectId,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                    >
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Mốc hoàn thành (số lượng)</span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={editingAch.targetValue}
                    onChange={(e) =>
                      setEditingAch({
                        ...editingAch,
                        targetValue: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng XP</span>
                  <input
                    type="number"
                    min={0}
                    max={1000}
                    value={editingAch.xpReward}
                    onChange={(e) =>
                      setEditingAch({
                        ...editingAch,
                        xpReward: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-xs font-bold text-slate-700">Thưởng Sao</span>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={editingAch.starReward}
                    onChange={(e) =>
                      setEditingAch({
                        ...editingAch,
                        starReward: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono font-bold"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingAch.isActive}
                    onChange={(e) =>
                      setEditingAch({ ...editingAch, isActive: e.target.checked })
                    }
                    className="w-4 h-4 accent-sky-600"
                  />
                  <span>Đang kích hoạt huy hiệu này</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingAch(null)}
                    className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-700 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isBusy}
                    className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold cursor-pointer disabled:opacity-50"
                  >
                    Lưu huy hiệu
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                    <th className="py-3 px-4">Huy hiệu</th>
                    <th className="py-3 px-4">Nhóm</th>
                    <th className="py-3 px-4">Điều kiện</th>
                    <th className="py-3 px-4">Thưởng</th>
                    <th className="py-3 px-4">Trạng thái</th>
                    <th className="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {achievementDefinitions.map((ach) => (
                    <tr key={ach.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-950">{ach.title}</p>
                        <p className="text-xs text-slate-500">{ach.description}</p>
                      </td>
                      <td className="py-3 px-4 text-xs font-bold text-slate-700 whitespace-nowrap">
                        {ACHIEVEMENT_GROUP_LABELS[ach.group].title}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-slate-700">
                        {CONDITION_LABELS[ach.conditionType]} ≥{' '}
                        <span className="font-mono font-bold">{ach.targetValue}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-bold text-sky-800 whitespace-nowrap">
                        +{ach.xpReward} XP · +{ach.starReward} ★
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-bold ${
                            ach.isActive ? 'text-emerald-700' : 'text-slate-400'
                          }`}
                        >
                          {ach.isActive ? 'Đang bật' : 'Tạm ẩn'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setEditingAch(ach)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-sky-50 text-xs font-bold text-sky-800 cursor-pointer"
                        >
                          Chỉnh sửa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: XP AUDIT LOGS & AUDITED MANUAL ADJUSTMENT */}
      {tab === 'audit_logs' && (
        <div className="space-y-6">
          {/* Manual Audited Adjustment Form */}
          <form
            onSubmit={(e) => void handleManualAdjust(e)}
            className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Điều chỉnh XP / Sao thủ công (có ghi log kiểm toán)
              </h3>
              <p className="text-xs text-slate-600">
                Mọi điều chỉnh thủ công đều yêu cầu ghi rõ lý do và được lưu vĩnh viễn vào bảng giao dịch XP lẫn Nhật ký hoạt động Admin.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <label className="space-y-1">
                <span className="text-xs font-bold text-slate-700">Điều chỉnh XP (+/-)</span>
                <input
                  type="number"
                  min={-2000}
                  max={2000}
                  value={adjXp}
                  onChange={(e) => setAdjXp(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm font-bold"
                />
              </label>
              <label className="space-y-1">
                <span className="text-xs font-bold text-slate-700">Điều chỉnh Sao (+/-)</span>
                <input
                  type="number"
                  min={-100}
                  max={100}
                  value={adjStars}
                  onChange={(e) => setAdjStars(Number(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono text-sm font-bold"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="text-xs font-bold text-slate-700">
                  Lý do điều chỉnh (bắt buộc)
                </span>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Thưởng khuyến khích học sinh thi tốt tại lớp"
                  value={adjReason}
                  onChange={(e) => setAdjReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isBusy || !adjReason.trim() || (adjXp === 0 && adjStars === 0)}
                className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer disabled:opacity-40"
              >
                Ghi nhận điều chỉnh có log
              </button>
            </div>
          </form>

          {/* Anti-Cheat Events & XP Ledger */}
          <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950">
                  Nhật ký giao dịch XP &amp; Kiểm tra chống trùng lặp ({mergedTransactions.length})
                </h3>
                <p className="text-xs text-slate-600">
                  Tổng sự kiện đã kiểm soát: {mergedEvents.length} · Lần chặn trùng lặp:{' '}
                  {mergedEvents.reduce((s, e) => s + (e.duplicateAttempts ?? 0), 0)}
                </p>
              </div>
              <button
                type="button"
                disabled={loadingLogs}
                onClick={() => void loadCloudLogs()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingLogs ? 'animate-spin' : ''}`} />
                <span>Tải lại nhật ký Cloud</span>
              </button>
            </div>

            {mergedTransactions.length === 0 ? (
              <p className="text-sm text-slate-500">Chưa có giao dịch XP nào được ghi nhận.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 font-bold text-slate-700">
                      <th className="py-2.5 px-3">Mã sự kiện (Event ID)</th>
                      <th className="py-2.5 px-3">Loại</th>
                      <th className="py-2.5 px-3">Nội dung</th>
                      <th className="py-2.5 px-3 text-right">XP</th>
                      <th className="py-2.5 px-3 text-right">Sao</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {mergedTransactions.slice(0, 60).map((tx) => (
                      <tr key={tx.eventId}>
                        <td className="py-2.5 px-3 font-mono text-xs text-slate-600">
                          {tx.eventId}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-700">
                          {tx.type}
                        </td>
                        <td className="py-2.5 px-3 text-slate-900">
                          {tx.reason}
                          {tx.adminNote && (
                            <span className="block text-xs text-slate-500">
                              Ghi chú: {tx.adminNote}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-sky-800">
                          {tx.xpDelta > 0 ? `+${tx.xpDelta}` : tx.xpDelta}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-amber-700">
                          {tx.starDelta > 0 ? `+${tx.starDelta}` : tx.starDelta}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
