import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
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
import { GameProgressBar } from '../../game/ui/GameDesignSystem';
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

export const QuestCenterView: React.FC<QuestCenterViewProps> = ({
  sessions,
  wrongBank,
  onExecuteQuestAction,
  onBackToMap,
}) => {
  const { subjects } = useSharedCurriculum();
  const { settings } = useGameSettings();
  const { state: gState } = useGamification();
  const { evaluateQuests, getStudyRhythm, claimQuest } = useQuests();

  const [activeTab, setActiveTab] = useState<QuestCenterTab>('today');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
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

  const displayedQuests = useMemo(() => {
    if (activeTab === 'today') return tabBuckets.today;
    if (activeTab === 'weekly') return tabBuckets.weekly;
    if (activeTab === 'special') return tabBuckets.special;
    if (activeTab === 'completed') return tabBuckets.completed;
    // subject tab
    if (subjectFilter === 'all') return tabBuckets.bySubject;
    return tabBuckets.bySubject.filter(
      (q) =>
        q.definition.subjectId === subjectFilter || q.definition.subjectId === 'all',
    );
  }, [activeTab, subjectFilter, tabBuckets]);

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

  const renderQuestCard = (quest: EvaluatedQuest) => {
    const def = quest.definition;
    const typeMeta = QUEST_TYPE_LABELS[def.type];
    const subjectLabel =
      def.subjectId === 'all'
        ? 'Tất cả môn học'
        : subjectNameMap.get(def.subjectId) ?? def.subjectId;
    const cosmeticDef = def.cosmeticRewardId
      ? COSMETIC_CATALOG.find((c) => c.id === def.cosmeticRewardId)
      : undefined;

    return (
      <article
        key={`${quest.claimEventId}_${quest.isPersonalized ? 'p' : 's'}`}
        className={`game-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all ${
          quest.canClaimNow
            ? 'border-amber-400 bg-amber-50/40'
            : quest.isClaimed
              ? 'border-emerald-200 bg-emerald-50/30'
              : ''
        }`}
      >
        <div className="space-y-3">
          {/* Clean Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-700">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={typeMeta.accentClass}>{typeMeta.shortLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{subjectLabel}</span>
              {quest.windowLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-700">{quest.windowLabel}</span>
                </>
              )}
            </div>
            <span className="font-mono text-slate-900 tabular-nums">
              {quest.progressText} ({quest.progressPercent}%)
            </span>
          </div>

          {quest.personalizedReason && (
            <p className="text-sm font-bold text-indigo-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{quest.personalizedReason}</span>
            </p>
          )}

          <div className="space-y-1.5">
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
              {def.title}
            </h3>
            <p className="text-[15px] text-slate-800 leading-relaxed">{def.description}</p>
          </div>

          {quest.secondaryNote && (
            <p className="text-sm font-semibold text-indigo-950 bg-indigo-50/85 border border-indigo-200 rounded-xl px-3.5 py-2.5 tabular-nums">
              {quest.secondaryNote}
            </p>
          )}

          <GameProgressBar
            percent={quest.progressPercent}
            barClassName={
              quest.isClaimed
                ? 'bg-emerald-600'
                : quest.canClaimNow
                  ? 'bg-amber-500'
                  : 'bg-sky-600'
            }
            label="Tiến độ thực tế"
            valueText={`${quest.progressText} · ${quest.progressPercent}%`}
          />
        </div>

        {/* Rewards & Single-Click Safe Action Footer */}
        <div className="pt-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-extrabold tabular-nums">
            <span className="inline-flex items-center gap-1 text-sky-800">
              <Zap className="w-4 h-4 text-sky-600" />
              <span>+{def.xpReward} XP</span>
            </span>
            <span className="inline-flex items-center gap-1 text-amber-700">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>+{def.starReward} Sao</span>
            </span>
            {def.badgeLabel && (
              <span className="inline-flex items-center gap-1 text-emerald-800">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>{def.badgeLabel}</span>
              </span>
            )}
            {cosmeticDef && (
              <span className="inline-flex items-center gap-1 text-indigo-800">
                <Gift className="w-4 h-4 text-indigo-600" />
                <span>{cosmeticDef.title}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {quest.canClaimNow ? (
              <button
                type="button"
                onClick={() => handleClaim(quest)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-extrabold game-btn-amber whitespace-nowrap cursor-pointer"
              >
                <Gift className="w-4 h-4" />
                <span>Nhận thưởng</span>
              </button>
            ) : quest.isClaimed ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-900 text-sm font-bold whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Đã nhận thưởng</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  audioManager.play('click');
                  onExecuteQuestAction(quest.action);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold game-btn-primary whitespace-nowrap cursor-pointer"
              >
                <span>{quest.action.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  const tabs: { id: QuestCenterTab; label: string; count: number }[] = [
    { id: 'today', label: 'Nhiệm vụ hôm nay', count: tabBuckets.today.length },
    { id: 'weekly', label: 'Nhiệm vụ tuần', count: tabBuckets.weekly.length },
    { id: 'subject', label: 'Nhiệm vụ theo môn', count: tabBuckets.bySubject.length },
    { id: 'special', label: 'Nhiệm vụ đặc biệt', count: tabBuckets.special.length },
    { id: 'completed', label: 'Đã hoàn thành', count: tabBuckets.completed.length },
  ];

  return (
    <div className="space-y-8 animate-page-reveal">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.play('click');
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 text-base font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Quay lại Bản đồ Vương quốc</span>
        </button>

        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 tabular-nums">
          <Clock className="w-4 h-4 text-sky-700" />
          <span>Tuần học (Giờ Việt Nam): {studyRhythm.weekRangeLabel}</span>
        </div>
      </div>

      {/* Hero Banner: Cohesive 3D Quest Island Overview */}
      <section className="relative rounded-3xl overflow-hidden game-hero-frame bg-slate-900 text-white">
        <div className="relative min-h-[220px] sm:min-h-[250px] flex items-end">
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
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/62 to-sky-950/20" />

          <div className="relative z-10 w-full p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs sm:text-sm font-bold text-amber-200 flex items-center gap-1.5">
                <Target className="w-4 h-4 shrink-0" />
                <span>Trung tâm Nhiệm vụ học tập · Vương Quốc Tri Thức</span>
              </p>
              <h1
                className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Chinh phục mục tiêu mỗi ngày, gom XP và Sao thưởng
              </h1>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
                Mọi nhiệm vụ đều gắn trực tiếp với bài học, chuyên đề, bộ đề, Math Lab và Thung lũng Rèn luyện thực tế, giúp con ôn đều mà không ảnh hưởng thang điểm kiểm tra.
              </p>
            </div>

            <div className="flex items-center gap-3.5 shrink-0">
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white px-4 py-3 shadow-md">
                  <p className="text-xs font-bold text-slate-600">Chờ nhận thưởng</p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-amber-700 tabular-nums">
                    {claimableCount}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white px-4 py-3 shadow-md">
                  <p className="text-xs font-bold text-slate-600">Đã hoàn thành</p>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-700 tabular-nums">
                    {tabBuckets.completed.length}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center justify-center rounded-2xl bg-white/94 backdrop-blur-xs border-2 border-white p-2 shadow-md">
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
          className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3.5 text-sm font-bold text-amber-950 flex items-center justify-between gap-3"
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

      {/* 1. Primary Action Zone: 5-Tab Quest Center (Immediately reachable below Hero!) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Danh mục Trung tâm Nhiệm vụ"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-2xl"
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
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Subject Filter Strip when on "Nhiệm vụ theo môn" tab */}
        {activeTab === 'subject' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer border-2 ${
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
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer border-2 ${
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

        {/* Quest Grid */}
        {displayedQuests.length === 0 ? (
          <div className="game-surface rounded-3xl p-8 text-center space-y-3">
            <Trophy className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="font-display text-xl font-extrabold text-slate-950">
              {activeTab === 'completed'
                ? 'Chưa có nhiệm vụ nào hoàn thành ở mục này'
                : 'Chưa có nhiệm vụ đang mở ở mục này'}
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {activeTab === 'completed'
                ? 'Hãy chọn một nhiệm vụ hôm nay hoặc nhiệm vụ tuần và hoàn thành để nhận thưởng XP & Sao đầu tiên nhé!'
                : 'Thử chuyển sang tab khác hoặc chọn một vương quốc trên bản đồ để bắt đầu học ngay.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {displayedQuests.map((q) => renderQuestCard(q))}
          </div>
        )}
      </section>

      {/* 2. Personalized Rule-Based Mission Suggestions */}
      {personalizedQuests.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-indigo-800 flex items-center gap-1.5">
                <Compass className="w-4 h-4" />
                <span>Đề xuất dành riêng cho con</span>
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 mt-0.5">
                Gợi ý bước tiếp theo phù hợp nhất lúc này
              </h2>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              Dựa trên bài chưa học, câu từng sai &amp; cân bằng các môn
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {personalizedQuests.map((q) => renderQuestCard(q))}
          </div>
        </section>
      )}

      {/* 3. Positive Study Rhythm Calendar (Zero-Penalty, Encouraging Rest) */}
      <section className="game-surface rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
              <Calendar className="w-4 h-4" />
              <span>Lịch học &amp; Sự đều đặn (14 ngày gần nhất · Giờ Việt Nam)</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
              {studyRhythm.encouragementMessage}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-bold tabular-nums shrink-0">
            <div className="text-left sm:text-right">
              <p className="text-sm text-slate-700">Tuần này</p>
              <p className="text-xl font-extrabold text-sky-800">
                {studyRhythm.activeDaysThisWeek}/7 ngày
              </p>
            </div>
            <div className="h-9 w-px bg-slate-200" aria-hidden="true" />
            <div className="text-left sm:text-right">
              <p className="text-sm text-slate-700">Tổng ngày học</p>
              <p className="text-xl font-extrabold text-emerald-800">
                {studyRhythm.totalStudyDays} ngày
              </p>
            </div>
            <div className="h-9 w-px bg-slate-200" aria-hidden="true" />
            <div className="text-left sm:text-right">
              <p className="text-sm text-slate-700">Chuỗi đều đặn</p>
              <p className="text-xl font-extrabold text-amber-800">
                {studyRhythm.currentGentleStreak} ngày
              </p>
            </div>
          </div>
        </div>

        {/* 14-day Vietnam Timezone Visual Strip */}
        <div className="grid grid-cols-7 sm:grid-cols-14 gap-2">
          {studyRhythm.calendarDays.map((day) => (
            <div
              key={day.dateKey}
              title={`Ngày ${day.dayNumber}/${day.monthNumber}: ${day.studied ? 'Đã học tập' : 'Ngày nghỉ ngơi'}`}
              className={`rounded-xl p-2 text-center border-2 transition-colors ${
                day.studied
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : day.isToday
                    ? 'bg-sky-50 border-sky-400 text-sky-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <p className="text-xs font-extrabold">{day.dayOfWeekLabel}</p>
              <p className="font-mono text-sm sm:text-base font-extrabold tabular-nums mt-0.5">
                {day.dayNumber}
              </p>
              <div className="mt-1 flex justify-center">
                {day.studied ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-label="Đã học" />
                ) : (
                  <Sun className="w-4 h-4 text-slate-500" aria-label="Nghỉ ngơi" />
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs sm:text-sm font-semibold text-emerald-900 bg-emerald-50/70 border border-emerald-200 rounded-xl px-4 py-2.5 flex items-center gap-2">
          <Heart className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{studyRhythm.restReminderMessage}</span>
        </p>
      </section>
    </div>
  );
};
