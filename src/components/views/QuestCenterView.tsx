import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Gift,
  Heart,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { QUEST_CENTER_HERO_URL } from '../../data/subjects';
import { useSharedCurriculum } from '../../firebase/sharedCurriculumContext';
import { SavedSession, SubjectId } from '../../types/curriculum';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { useGamification } from '../../game/gamification/gamificationContext';
import { COSMETIC_CATALOG } from '../../game/gamification/gamificationDefaults';
import { CharacterAvatar } from '../../game/svg/CharacterAvatar';
import { QUEST_TYPE_LABELS } from '../../game/quests/questDefaults';
import { useQuests } from '../../game/quests/questContext';
import { EvaluatedQuest, QuestActionTarget } from '../../game/quests/questTypes';

type QuestCenterTab = 'today' | 'weekly' | 'subject' | 'special' | 'completed';

interface QuestCenterViewProps {
  sessions: SavedSession[];
  wrongBank: WrongQuestionBankMap;
  onExecuteQuestAction: (action: QuestActionTarget) => void;
  onBackToMap: () => void;
}

function getQuestSortWeight(quest: EvaluatedQuest): number {
  if (quest.canClaimNow) return 0;
  if (!quest.isClaimed && quest.progressPercent > 0) return 1;
  if (!quest.isClaimed) return 2;
  return 3;
}

export const QuestCenterView: React.FC<QuestCenterViewProps> = ({
  sessions,
  wrongBank,
  onExecuteQuestAction,
  onBackToMap,
}) => {
  const { subjects } = useSharedCurriculum();
  const { settings } = useGameSettings();
  const { state: gState } = useGamification();
  const { evaluateQuests, getStudyRhythm, claimQuest, ensureQuestsCloudLoaded } = useQuests();

  useEffect(() => {
    ensureQuestsCloudLoaded('student');
  }, [ensureQuestsCloudLoaded]);

  const [activeTab, setActiveTab] = useState<QuestCenterTab>('today');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [showFull14Days, setShowFull14Days] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const { allQuests, personalizedQuests, claimableCount } = useMemo(
    () => evaluateQuests(sessions, wrongBank),
    [evaluateQuests, sessions, wrongBank],
  );

  const studyRhythm = useMemo(
    () => getStudyRhythm(sessions),
    [getStudyRhythm, sessions],
  );

  const subjectNameMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const s of subjects) m.set(s.id, s.name);
    return m;
  }, [subjects]);

  const tabBuckets = useMemo(() => {
    const today = allQuests.filter((q) => q.definition.type === 'daily');
    const weekly = allQuests.filter((q) => q.definition.type === 'weekly');
    const bySubject = allQuests.filter((q) =>
      ['subject', 'lesson', 'topic', 'wrong_answer', 'simulation'].includes(
        q.definition.type,
      ),
    );
    const special = allQuests.filter((q) =>
      ['special_event', 'achievement'].includes(q.definition.type),
    );
    const completed = [...allQuests, ...personalizedQuests].filter(
      (q, idx, arr) =>
        (q.isClaimed || q.isCompleted) &&
        arr.findIndex((x) => x.claimEventId === q.claimEventId) === idx,
    );
    return { today, weekly, bySubject, special, completed };
  }, [allQuests, personalizedQuests]);

  const sidebarPersonalizedQuests = useMemo(() => {
    const todayIds = new Set(tabBuckets.today.map((q) => q.claimEventId));
    const todayTargetKeys = new Set(
      tabBuckets.today
        .filter((q) => q.action.targetId)
        .map((q) => `${q.action.kind}:${q.action.practiceMode ?? ''}:${q.action.targetId}`),
    );
    return personalizedQuests
      .filter((q) => {
        if (todayIds.has(q.claimEventId)) return false;
        if (
          q.action.targetId &&
          todayTargetKeys.has(
            `${q.action.kind}:${q.action.practiceMode ?? ''}:${q.action.targetId}`,
          )
        ) {
          return false;
        }
        return true;
      })
      .slice(0, 3);
  }, [personalizedQuests, tabBuckets.today]);

  const displayedQuests = useMemo(() => {
    let list: EvaluatedQuest[];
    if (activeTab === 'today') {
      list = tabBuckets.today;
    } else if (activeTab === 'weekly') {
      list = tabBuckets.weekly;
    } else if (activeTab === 'special') {
      list = tabBuckets.special;
    } else if (activeTab === 'completed') {
      list = tabBuckets.completed;
    } else {
      list =
        subjectFilter === 'all'
          ? tabBuckets.bySubject
          : tabBuckets.bySubject.filter(
              (q) =>
                q.definition.subjectId === subjectFilter ||
                q.definition.subjectId === 'all',
            );
    }

    return list
      .map((item, index) => ({ item, index }))
      .sort((a, b) => {
        const diff = getQuestSortWeight(a.item) - getQuestSortWeight(b.item);
        return diff !== 0 ? diff : a.index - b.index;
      })
      .map((entry) => entry.item);
  }, [activeTab, subjectFilter, tabBuckets]);

  const visibleCalendarDays = useMemo(
    () =>
      showFull14Days
        ? studyRhythm.calendarDays
        : studyRhythm.calendarDays.slice(-7),
    [showFull14Days, studyRhythm.calendarDays],
  );

  const handleClaim = (quest: EvaluatedQuest) => {
    const res = claimQuest({
      quest,
      sessions,
      wrongBank,
      isAdminPreview: false,
    });
    if (!res.claimed && res.reason) {
      setStatusMessage(res.reason);
    } else if (res.claimed) {
      setStatusMessage(null);
    }
  };

  const renderCompactMissionRow = (quest: EvaluatedQuest) => {
    const def = quest.definition;
    const typeMeta = QUEST_TYPE_LABELS[def.type];
    const subjectLabel =
      def.subjectId === 'all'
        ? 'Tất cả môn'
        : subjectNameMap.get(def.subjectId) ?? def.subjectId;
    const cosmeticDef = def.cosmeticRewardId
      ? COSMETIC_CATALOG.find((c) => c.id === def.cosmeticRewardId)
      : undefined;

    const barColorClass = quest.isClaimed
      ? 'bg-emerald-500'
      : quest.canClaimNow
        ? 'bg-amber-500'
        : 'bg-sky-600';

    return (
      <article
        key={`${quest.claimEventId}_${quest.isPersonalized ? 'p' : 's'}`}
        className={`game-surface rounded-2xl px-4 py-3.5 transition-all ${
          quest.canClaimNow
            ? 'border-amber-400 bg-amber-50/55 ring-1 ring-amber-300/60'
            : quest.isClaimed
              ? 'border-emerald-200/80 bg-emerald-50/25 opacity-85'
              : 'bg-white'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Left: Title + compact subtitle + slim progress track */}
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h3 className="font-display text-base sm:text-[17px] font-extrabold text-slate-900 leading-snug">
                {def.title}
              </h3>
              <span className="text-xs font-bold text-slate-500">
                <span className={typeMeta.accentClass}>{typeMeta.shortLabel}</span>
                {' · '}
                {subjectLabel}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-snug line-clamp-1">
              {quest.secondaryNote || def.description}
            </p>

            {/* Compact Slim Progress Bar */}
            <div className="flex items-center gap-2.5 pt-0.5">
              <div
                className="flex-1 h-2 rounded-full bg-slate-200/90 overflow-hidden"
                role="progressbar"
                aria-valuenow={quest.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={def.title}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${barColorClass}`}
                  style={{ width: `${Math.min(100, Math.max(0, quest.progressPercent))}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-slate-700 tabular-nums whitespace-nowrap shrink-0">
                {quest.progressText}
              </span>
            </div>
          </div>

          {/* Right: Compact Rewards + Single Action CTA */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 sm:min-w-[152px] pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
            <div className="flex flex-wrap sm:justify-end items-center gap-x-2.5 gap-y-1 text-xs font-extrabold tabular-nums">
              <span className="inline-flex items-center gap-0.5 text-sky-800">
                <Zap className="w-3.5 h-3.5 text-sky-600" />
                <span>+{def.xpReward}</span>
              </span>
              <span className="inline-flex items-center gap-0.5 text-amber-700">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>+{def.starReward}</span>
              </span>
              {def.badgeLabel && (
                <span
                  className="inline-flex items-center gap-0.5 text-emerald-800"
                  title={def.badgeLabel}
                >
                  <Award className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="max-w-[110px] truncate">{def.badgeLabel}</span>
                </span>
              )}
              {cosmeticDef && (
                <span
                  className="inline-flex items-center gap-0.5 text-indigo-800"
                  title={cosmeticDef.title}
                >
                  <Gift className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="max-w-[110px] truncate">{cosmeticDef.title}</span>
                </span>
              )}
            </div>

            {quest.canClaimNow ? (
              <button
                type="button"
                onClick={() => handleClaim(quest)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold game-btn-amber whitespace-nowrap cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>Nhận thưởng</span>
              </button>
            ) : quest.isClaimed ? (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>Đã nhận</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  onExecuteQuestAction(quest.action);
                }}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold game-btn-primary whitespace-nowrap cursor-pointer"
              >
                <span>{quest.action.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  const renderSidebarSuggestion = (quest: EvaluatedQuest) => {
    const def = quest.definition;
    return (
      <div
        key={`${quest.claimEventId}_sidebar`}
        className={`rounded-xl border p-3 space-y-2 transition-colors ${
          quest.canClaimNow
            ? 'border-amber-300 bg-amber-50/70'
            : 'border-slate-200 bg-slate-50/70 hover:border-sky-200'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
          <span className="inline-flex items-center gap-1 text-indigo-700 truncate">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{quest.personalizedReason ?? 'Gợi ý cho em'}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-700 tabular-nums shrink-0">
            <span className="text-sky-700">+{def.xpReward} XP</span>
            <span className="text-amber-700">+{def.starReward}★</span>
          </span>
        </div>

        <p className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2">
          {def.title}
        </p>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-xs font-bold text-slate-600 tabular-nums">
            Tiến độ: {quest.progressText}
          </span>

          {quest.canClaimNow ? (
            <button
              type="button"
              onClick={() => handleClaim(quest)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Nhận thưởng</span>
            </button>
          ) : quest.isClaimed ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Đã nhận</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                onExecuteQuestAction(quest.action);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <span>Làm ngay</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    );
  };

  const tabs: { id: QuestCenterTab; label: string; count: number; claimable: number }[] = [
    {
      id: 'today',
      label: 'Hôm nay',
      count: tabBuckets.today.length,
      claimable: tabBuckets.today.filter((q) => q.canClaimNow).length,
    },
    {
      id: 'weekly',
      label: 'Trong tuần',
      count: tabBuckets.weekly.length,
      claimable: tabBuckets.weekly.filter((q) => q.canClaimNow).length,
    },
    {
      id: 'subject',
      label: 'Theo môn',
      count: tabBuckets.bySubject.length,
      claimable: tabBuckets.bySubject.filter((q) => q.canClaimNow).length,
    },
    {
      id: 'special',
      label: 'Đặc biệt',
      count: tabBuckets.special.length,
      claimable: tabBuckets.special.filter((q) => q.canClaimNow).length,
    },
    {
      id: 'completed',
      label: 'Đã xong',
      count: tabBuckets.completed.length,
      claimable: 0,
    },
  ];

  return (
    <div className="space-y-5 animate-page-reveal">
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>
      </div>

      {/* Compact Hero Banner (~145px) so Tabs + Missions + Rhythm are immediately visible */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900 text-white">
        <div className="relative min-h-[140px] sm:min-h-[155px] flex items-center">
          {!heroImgFailed ? (
            <img
              src={QUEST_CENTER_HERO_URL}
              alt="Đảo Trung tâm Nhiệm vụ học tập — Vương Quốc Tri Thức"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-sky-900 via-indigo-900 to-emerald-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/68 to-sky-950/30" />

          <div className="relative z-10 w-full px-5 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <p className="text-xs font-bold text-amber-200 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 shrink-0" />
                <span>Trung tâm Nhiệm vụ học tập · Vương Quốc Tri Thức</span>
              </p>
              <h1
                className="font-display text-xl sm:text-3xl font-extrabold text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Chinh phục mục tiêu mỗi ngày
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/95 font-medium">
                {claimableCount > 0
                  ? `Em đang có ${claimableCount} phần thưởng sẵn sàng nhận ngay hôm nay!`
                  : 'Hoàn thành nhiệm vụ để gom thêm XP, Sao thưởng và huy hiệu mới.'}
              </p>
            </div>

            {/* Cohesive Smoked-Glass Hero Status Panel */}
            <div className="rounded-2xl bg-[#0B1B36]/72 backdrop-blur-md border border-sky-300/35 ring-1 ring-white/10 shadow-[0_12px_30px_-10px_rgba(2,6,23,0.75)] px-4 py-2.5 flex items-center gap-3.5 shrink-0 w-fit">
              <div className="flex items-center gap-3.5 text-center">
                <div className="min-w-[78px]">
                  <p className="text-[11px] font-bold text-sky-100/90">Chờ nhận</p>
                  <p className="font-display text-2xl font-extrabold text-amber-300 tabular-nums leading-tight">
                    {claimableCount}
                  </p>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div className="min-w-[78px]">
                  <p className="text-[11px] font-bold text-sky-100/90">Đã xong</p>
                  <p className="font-display text-2xl font-extrabold text-emerald-300 tabular-nums leading-tight">
                    {tabBuckets.completed.length}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center justify-center rounded-xl bg-white/10 border border-white/15 p-1">
                <CharacterAvatar
                  character={settings.heroAvatar}
                  mood={claimableCount > 0 ? 'celebration' : 'greeting'}
                  size="sm"
                  outfitVariant={gState.profile.equippedOutfit}
                  accessorySlot={gState.profile.equippedAccessory}
                  petSlot={gState.profile.equippedPet}
                  animated={!settings.reduceMotion}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {statusMessage && (
        <div
          role="status"
          className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-3 text-sm font-bold text-amber-950 flex items-center justify-between gap-3"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-xs font-extrabold text-amber-800 hover:underline cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Main 2-Column Scannable Layout: Left = Compact Mission List, Right = Study Rhythm + Next Step */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN (8/12): 5 Tabs + Compact Horizontal Mission Rows */}
        <section className="lg:col-span-8 space-y-3.5">
          {/* Compact 5-Tab Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="tablist"
              aria-label="Danh mục Trung tâm Nhiệm vụ"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-2xl"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      setActiveTab(tab.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    <span>
                      {tab.label} ({tab.count})
                    </span>
                    {tab.claimable > 0 && (
                      <span
                        className="w-2 h-2 rounded-full bg-amber-500 shrink-0"
                        aria-label={`${tab.claimable} nhiệm vụ chờ nhận thưởng`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Filter Chips (Only on "Theo môn" tab) */}
          {activeTab === 'subject' && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer border ${
                  subjectFilter === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                }`}
              >
                Tất cả môn
              </button>
              {subjects.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubjectFilter(s.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer border ${
                    subjectFilter === s.id
                      ? `${s.accentBgClass} text-white border-transparent`
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          {/* Compact Mission List */}
          {displayedQuests.length === 0 ? (
            <div className="game-surface rounded-2xl p-7 text-center space-y-2.5">
              <Trophy className="w-9 h-9 text-amber-500 mx-auto" />
              <h3 className="font-display text-lg font-extrabold text-slate-950">
                {activeTab === 'completed'
                  ? 'Chưa có nhiệm vụ nào hoàn thành'
                  : 'Chưa có nhiệm vụ đang mở ở mục này'}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {activeTab === 'completed'
                  ? 'Hãy hoàn thành một nhiệm vụ hôm nay hoặc trong tuần để nhận thưởng XP & Sao đầu tiên nhé!'
                  : 'Thử chuyển sang tab khác hoặc chọn một môn học trên bản đồ để bắt đầu ngay.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {displayedQuests.map((q) => renderCompactMissionRow(q))}
            </div>
          )}
        </section>

        {/* RIGHT COLUMN (4/12): Compact Study Rhythm (7-day default / 14-day toggle) + Personalized Next Steps */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-20">
          {/* Card 1: Compact Weekly Study Rhythm */}
          <section className="game-surface rounded-2xl p-4 space-y-3.5 bg-white">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-extrabold text-emerald-800">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Nhịp học tuần này</span>
                </div>
                <p className="text-[11px] font-semibold text-slate-500 mt-0.5 tabular-nums">
                  {studyRhythm.weekRangeLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowFull14Days((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{showFull14Days ? 'Thu gọn 7 ngày' : 'Xem 14 ngày'}</span>
                {showFull14Days ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* 3 Inline Rhythm Metrics */}
            <div className="grid grid-cols-3 divide-x divide-slate-200 rounded-xl bg-slate-50 border border-slate-200/80 py-2 text-center tabular-nums">
              <div className="px-1.5">
                <p className="text-[11px] font-semibold text-slate-600">Tuần này</p>
                <p className="text-base font-extrabold text-sky-800">
                  {studyRhythm.activeDaysThisWeek}/7
                </p>
              </div>
              <div className="px-1.5">
                <p className="text-[11px] font-semibold text-slate-600">Chuỗi đều</p>
                <p className="text-base font-extrabold text-amber-700">
                  {studyRhythm.currentGentleStreak} ngày
                </p>
              </div>
              <div className="px-1.5">
                <p className="text-[11px] font-semibold text-slate-600">Tổng ngày</p>
                <p className="text-base font-extrabold text-emerald-700">
                  {studyRhythm.totalStudyDays}
                </p>
              </div>
            </div>

            {/* 7-day (or expanded 14-day) Compact Calendar Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {visibleCalendarDays.map((day) => (
                <div
                  key={day.dateKey}
                  title={`Ngày ${day.dayNumber}/${day.monthNumber}: ${day.studied ? 'Đã học tập' : 'Ngày nghỉ ngơi'}`}
                  className={`rounded-lg py-1.5 px-0.5 text-center border transition-colors ${
                    day.studied
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : day.isToday
                        ? 'bg-sky-50 border-sky-400 text-sky-950'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <p className="text-[10px] font-extrabold leading-none">
                    {day.dayOfWeekLabel}
                  </p>
                  <p className="font-mono text-xs font-extrabold tabular-nums mt-1 leading-none">
                    {day.dayNumber}
                  </p>
                  <div className="mt-1 flex justify-center">
                    {day.studied ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-label="Đã học" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 text-slate-400" aria-label="Nghỉ ngơi" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Warm 1-line Encouragement */}
            <p className="text-xs font-semibold text-emerald-900 bg-emerald-50/75 border border-emerald-200/80 rounded-xl px-3 py-2 flex items-start gap-1.5 leading-relaxed">
              <Heart className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                {showFull14Days
                  ? studyRhythm.restReminderMessage
                  : studyRhythm.encouragementMessage}
              </span>
            </p>
          </section>

          {/* Card 2: Compact Personalized Next Steps */}
          {sidebarPersonalizedQuests.length > 0 && (
            <section className="game-surface rounded-2xl p-4 space-y-3 bg-white">
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-indigo-700 shrink-0" />
                <h2 className="font-display text-sm sm:text-base font-extrabold text-slate-950">
                  Gợi ý bước tiếp theo cho em
                </h2>
              </div>

              <div className="space-y-2.5">
                {sidebarPersonalizedQuests.map((q) => renderSidebarSuggestion(q))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
};
