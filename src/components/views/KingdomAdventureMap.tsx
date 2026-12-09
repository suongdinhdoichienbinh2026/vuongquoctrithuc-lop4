import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Compass,
  Flag,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import {
  PracticeMode,
  StudyMode,
  SubjectMeta,
} from '../../types/curriculum';
import { audioManager } from '../../game/audioManager';
import { useGameSettings } from '../../game/gameSettingsContext';
import { getKingdomTheme } from '../../game/kingdomThemes';
import { AdventureMapNode, KingdomAdventureMapData } from '../../game/quests/questTypes';

interface KingdomAdventureMapProps {
  subject: SubjectMeta;
  mapData: KingdomAdventureMapData;
  studyMode: StudyMode;
  adminDurationOverride?: number;
  onLaunchNode: (node: AdventureMapNode, mode: PracticeMode, durationMinutes: number) => void;
  onResumeNodeDraft?: (node: AdventureMapNode) => void;
  onOpenQuestCenter: () => void;
}

type StageFilter = 'all' | 'todo' | 'completed';

export const KingdomAdventureMap: React.FC<KingdomAdventureMapProps> = ({
  subject,
  mapData,
  studyMode,
  adminDurationOverride,
  onLaunchNode,
  onResumeNodeDraft,
  onOpenQuestCenter,
}) => {
  const { settings } = useGameSettings();
  const theme = getKingdomTheme(subject.id);
  const isMockMode = studyMode === 'mock_exam';

  // Group nodes cleanly by topicId (each Topic + Summit Exams)
  const groupedZones = useMemo(() => {
    const zones: {
      topicId: string;
      topicTitle: string;
      nodes: AdventureMapNode[];
      doneCount: number;
      inProgressCount: number;
      starsEarned: number;
      maxStars: number;
    }[] = [];

    for (const node of mapData.nodes) {
      const last = zones[zones.length - 1];
      if (last && last.topicId === node.topicId) {
        last.nodes.push(node);
        if (node.status === 'completed') last.doneCount += 1;
        if (node.status === 'in_progress') last.inProgressCount += 1;
        last.starsEarned += node.starsEarned;
        last.maxStars += 3;
      } else {
        zones.push({
          topicId: node.topicId,
          topicTitle: node.topicTitle,
          nodes: [node],
          doneCount: node.status === 'completed' ? 1 : 0,
          inProgressCount: node.status === 'in_progress' ? 1 : 0,
          starsEarned: node.starsEarned,
          maxStars: 3,
        });
      }
    }
    // Prioritize Cổng Thử thách Bộ đề (summit_exams) at the very top for exam review
    zones.sort((a, b) => {
      if (a.topicId === 'summit_exams' && b.topicId !== 'summit_exams') return -1;
      if (b.topicId === 'summit_exams' && a.topicId !== 'summit_exams') return 1;
      return 0;
    });

    return zones;
  }, [mapData.nodes]);

  const summitZone = useMemo(
    () => groupedZones.find((z) => z.topicId === 'summit_exams') ?? null,
    [groupedZones],
  );

  // Smart next-step node: prioritize in-progress draft, then first uncompleted exam set, then first uncompleted stage
  const recommendedNode = useMemo<AdventureMapNode | null>(() => {
    if (mapData.nodes.length === 0) return null;
    return (
      mapData.nodes.find((n) => n.status === 'in_progress') ??
      summitZone?.nodes.find((n) => n.status !== 'completed') ??
      mapData.nodes.find((n) => n.status !== 'completed') ??
      summitZone?.nodes[0] ??
      mapData.nodes[0]
    );
  }, [mapData.nodes, summitZone]);

  const hasRelatedQuests = useMemo(
    () => mapData.nodes.some((n) => n.relatedQuestCount > 0),
    [mapData.nodes],
  );

  const defaultZoneId =
    recommendedNode?.status === 'in_progress'
      ? recommendedNode.topicId
      : summitZone?.topicId ?? recommendedNode?.topicId ?? groupedZones[0]?.topicId ?? '';
  const [selectedZoneId, setSelectedZoneId] = useState<string>(defaultZoneId);
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');

  // Reset selected zone and filter when switching subject
  useEffect(() => {
    setSelectedZoneId(defaultZoneId);
    setStageFilter('all');
  }, [subject.id, defaultZoneId]);

  const activeZone = useMemo(
    () =>
      groupedZones.find((z) => z.topicId === selectedZoneId) ??
      groupedZones[0] ??
      null,
    [groupedZones, selectedZoneId],
  );

  const visibleNodes = useMemo(() => {
    if (!activeZone) return [];
    if (stageFilter === 'todo') {
      return activeZone.nodes.filter((n) => n.status !== 'completed');
    }
    if (stageFilter === 'completed') {
      return activeZone.nodes.filter((n) => n.status === 'completed');
    }
    return activeZone.nodes;
  }, [activeZone, stageFilter]);

  if (mapData.nodes.length === 0 || !activeZone) {
    return null;
  }

  const handleLaunchRecommended = () => {
    if (!recommendedNode) return;
    if (recommendedNode.hasDraft && onResumeNodeDraft) {
      audioManager.play('click');
      onResumeNodeDraft(recommendedNode);
      return;
    }
    const effectiveDuration =
      adminDurationOverride ?? Math.max(5, recommendedNode.estimatedMinutes);
    audioManager.play('portal');
    onLaunchNode(recommendedNode, recommendedNode.nodeType, effectiveDuration);
  };

  const showFilterTabs = activeZone.nodes.length > 5;
  const todoCountInZone = activeZone.nodes.length - activeZone.doneCount;

  return (
    <section
      aria-label={`Bản đồ Hành trình ${theme.kingdomVietnamese}`}
      className="space-y-4"
    >
      {/* 1. Compact Overview & Quick-Start Strip (Replaces Tall Duplicate Banner) */}
      <div className="game-surface rounded-2xl px-4 py-3.5 sm:px-5 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className={`text-sm font-extrabold flex items-center gap-1.5 ${subject.accentTextClass}`}>
              <Compass className="w-4 h-4 shrink-0" />
              <span>Bản đồ Hành trình · {theme.kingdomVietnamese}</span>
            </p>
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">
              Mọi chặng luôn mở tự do để em ôn tập
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-2.5 flex-1 min-w-[180px] max-w-sm">
              <div className="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${subject.accentBgClass}`}
                  style={{ width: `${mapData.mapProgressPercent}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-slate-800 tabular-nums whitespace-nowrap">
                {mapData.mapProgressPercent}%
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-extrabold tabular-nums">
              <span className="inline-flex items-center gap-1 text-amber-700">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span>
                  {mapData.totalStarsEarned}/{mapData.maxStarsPossible} Sao
                </span>
              </span>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <span className="text-emerald-700">
                {mapData.completedNodesCount}/{mapData.totalNodesCount} chặng xong
              </span>
            </div>
          </div>
        </div>

        {/* Single Clear Quick-Action + Optional Quest Shortcut */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {recommendedNode && (
            <button
              type="button"
              disabled={recommendedNode.questionCount === 0}
              onClick={handleLaunchRecommended}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-sm font-extrabold whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                recommendedNode.hasDraft
                  ? 'bg-amber-500 hover:bg-amber-600 game-btn-amber'
                  : isMockMode
                    ? 'bg-amber-600 hover:bg-amber-700 game-btn-amber'
                    : 'bg-sky-600 hover:bg-sky-700 game-btn-primary'
              }`}
            >
              {recommendedNode.hasDraft ? (
                <RotateCcw className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
              <span>
                {recommendedNode.nodeType === 'exam'
                  ? recommendedNode.hasDraft
                    ? 'Tiếp tục Bộ đề đang làm'
                    : recommendedNode.status === 'completed'
                      ? 'Ôn lại Bộ đề ngay'
                      : 'Luyện Bộ đề ngay'
                  : recommendedNode.hasDraft
                    ? `Tiếp tục Chặng ${recommendedNode.orderIndex}`
                    : recommendedNode.status === 'completed'
                      ? `Ôn lại Chặng ${recommendedNode.orderIndex}`
                      : `Học Chặng ${recommendedNode.orderIndex} ngay`}
              </span>
            </button>
          )}

          {hasRelatedQuests && (
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                onOpenQuestCenter();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-800 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
            >
              <Target className="w-4 h-4 shrink-0" />
              <span>Nhiệm vụ</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Two-Column Scannable Adventure Layout: Left = Zone Selector, Right = Compact Stage Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN (4/12): Zone / Topic Selector */}
        <aside className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-20">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
              Khu vực chặng ({groupedZones.length})
            </h2>
            <span className="text-xs font-semibold text-slate-500">Chọn để xem</span>
          </div>

          <div
            role="tablist"
            aria-label="Chọn khu vực chặng hành trình"
            className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-1 lg:pb-0"
          >
            {groupedZones.map((zone) => {
              const isSelected = zone.topicId === activeZone.topicId;
              const isSummitZone = zone.topicId === 'summit_exams';
              const regularTopicIndex = isSummitZone
                ? 0
                : groupedZones
                    .filter((z) => z.topicId !== 'summit_exams')
                    .findIndex((z) => z.topicId === zone.topicId) + 1;
              const isZoneDone = zone.doneCount === zone.nodes.length && zone.nodes.length > 0;
              const containsRecommended =
                recommendedNode?.topicId === zone.topicId &&
                recommendedNode.status !== 'completed';

              return (
                <button
                  key={zone.topicId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    audioManager.play('click');
                    setSelectedZoneId(zone.topicId);
                    setStageFilter('all');
                  }}
                  className={`min-w-[215px] lg:min-w-0 lg:w-full text-left rounded-2xl border-2 px-3.5 py-3 flex items-center gap-3 transition-all shrink-0 cursor-pointer ${
                    isSelected
                      ? isSummitZone
                        ? 'border-amber-400 bg-amber-50/90 shadow-xs'
                        : 'border-sky-500 bg-sky-50/75 shadow-xs'
                      : isSummitZone
                        ? 'border-amber-200 bg-amber-50/40 hover:border-amber-300 hover:bg-amber-50/75'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-display text-sm font-extrabold text-white shrink-0 ${
                      isZoneDone
                        ? 'bg-emerald-600'
                        : isSummitZone
                          ? 'bg-amber-500'
                          : isSelected
                            ? subject.accentBgClass
                            : 'bg-slate-400'
                    }`}
                  >
                    {isZoneDone ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : isSummitZone ? (
                      <Trophy className="w-4 h-4" />
                    ) : (
                      regularTopicIndex
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-1">
                        {zone.topicTitle}
                      </p>
                      {isSummitZone ? (
                        <span className="px-1.5 py-0.5 rounded-md bg-amber-200/80 text-amber-950 text-[10px] font-extrabold shrink-0">
                          Ôn thi
                        </span>
                      ) : (
                        containsRecommended && (
                          <span
                            className="w-2 h-2 rounded-full bg-sky-500 shrink-0"
                            title="Khu vực chặng tiếp theo"
                          />
                        )
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-500 tabular-nums mt-0.5">
                      {zone.doneCount}/{zone.nodes.length}{' '}
                      {isSummitZone ? 'bộ đề' : 'chặng'}
                      {zone.starsEarned > 0 ? ` · ${zone.starsEarned}/${zone.maxStars} ★` : ''}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* RIGHT COLUMN (8/12): Active Zone Header + Compact Connected Stage Rows */}
        <div className="lg:col-span-8 space-y-3">
          {/* Active Zone Header & Conditional Status Filter */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2 border-b border-slate-200">
            <div className="min-w-0">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-snug">
                {activeZone.topicTitle}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums">
                {activeZone.doneCount}/{activeZone.nodes.length} chặng đã hoàn thành ·{' '}
                {activeZone.starsEarned}/{activeZone.maxStars} Sao
              </p>
            </div>

            {showFilterTabs && (
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl shrink-0">
                {(
                  [
                    { id: 'all' as const, label: `Tất cả (${activeZone.nodes.length})` },
                    { id: 'todo' as const, label: `Chưa xong (${todoCountInZone})` },
                    { id: 'completed' as const, label: `Đã xong (${activeZone.doneCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStageFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                      stageFilter === tab.id
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compact Connected Trail Rows */}
          {visibleNodes.length === 0 ? (
            <div className="game-surface rounded-2xl p-6 text-center space-y-1.5 bg-white">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="font-display text-base font-extrabold text-slate-900">
                {stageFilter === 'todo'
                  ? 'Em đã hoàn thành toàn bộ chặng trong khu vực này!'
                  : 'Chưa có chặng nào hoàn thành trong khu vực này.'}
              </p>
            </div>
          ) : (
            <div className="relative space-y-2.5">
              {/* Subtle vertical adventure trail line connecting stages */}
              {visibleNodes.length > 1 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute left-[29px] top-6 bottom-6 w-0.5 bg-slate-200 pointer-events-none"
                />
              )}

              {visibleNodes.map((node, nodeIdx) => {
                const effectiveDuration =
                  adminDurationOverride ?? Math.max(5, node.estimatedMinutes);
                const isCompleted = node.status === 'completed';
                const isInProgress = node.status === 'in_progress';
                const isRecommended =
                  recommendedNode?.id === node.id &&
                  recommendedNode.nodeType === node.nodeType &&
                  !isCompleted;

                return (
                  <motion.article
                    key={`${node.nodeType}_${node.id}`}
                    initial={settings.reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, delay: Math.min(nodeIdx * 0.025, 0.18) }}
                    className={`relative rounded-2xl border-2 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                      isCompleted
                        ? 'border-emerald-200 bg-emerald-50/35'
                        : isInProgress
                          ? 'border-amber-300 bg-amber-50/45'
                          : isRecommended
                            ? 'border-sky-400 bg-sky-50/40 ring-1 ring-sky-200'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {/* Left: Stage Emblem + Compact Title & Meta */}
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div
                        className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-display text-sm font-extrabold shadow-xs ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : node.nodeType === 'exam'
                              ? 'bg-amber-500 text-white'
                              : isRecommended || isInProgress
                                ? `${subject.accentBgClass} text-white`
                                : 'bg-slate-100 text-slate-700 border border-slate-300'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : node.nodeType === 'exam' ? (
                          <Flag className="w-4 h-4" />
                        ) : (
                          node.orderIndex
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-950 leading-snug">
                            {node.title}
                          </h4>
                          {isInProgress && (
                            <span className="text-[11px] font-extrabold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                              Đang làm dở
                            </span>
                          )}
                          {isRecommended && !isInProgress && (
                            <span className="text-[11px] font-extrabold text-sky-800 bg-sky-100 px-2 py-0.5 rounded-md">
                              Chặng tiếp theo
                            </span>
                          )}
                        </div>

                        <p className="text-xs font-semibold text-slate-600 tabular-nums">
                          {node.nodeType === 'exam'
                            ? `Bộ đề ${nodeIdx + 1}`
                            : `Chặng ${node.orderIndex}`}{' '}
                          · {node.questionCount} câu · {effectiveDuration} phút
                          {isCompleted && (
                            <span className="text-emerald-700 font-extrabold">
                              {' · '}Cao nhất {node.bestAccuracyPercent}%
                            </span>
                          )}
                          {isInProgress && (
                            <span className="text-amber-700 font-extrabold">
                              {' · '}Đã làm {node.progressPercent}%
                            </span>
                          )}
                        </p>

                        {/* Slim Progress Bar ONLY when In Progress */}
                        {isInProgress && (
                          <div className="h-1.5 max-w-xs rounded-full bg-amber-200/70 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-amber-500 transition-all duration-300"
                              style={{ width: `${Math.max(8, node.progressPercent)}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: 3-Star Rating + Single Action CTA */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Đạt ${node.starsEarned} trên 3 sao`}
                      >
                        {[1, 2, 3].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx <= node.starsEarned
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>

                      {node.hasDraft && onResumeNodeDraft ? (
                        <button
                          type="button"
                          onClick={() => {
                            audioManager.play('click');
                            onResumeNodeDraft(node);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold game-btn-amber whitespace-nowrap cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Tiếp tục</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={node.questionCount === 0}
                          onClick={() => {
                            audioManager.play('portal');
                            onLaunchNode(node, node.nodeType, effectiveDuration);
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                            isMockMode
                              ? 'bg-amber-600 hover:bg-amber-700 game-btn-amber'
                              : isCompleted
                                ? 'bg-emerald-600 hover:bg-emerald-700 game-btn-emerald'
                                : 'bg-sky-600 hover:bg-sky-700 game-btn-primary'
                          }`}
                        >
                          {isCompleted ? (
                            <Sparkles className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isMockMode
                              ? 'Thi thử'
                              : isCompleted
                                ? 'Luyện lại'
                                : 'Mở chặng'}
                          </span>
                        </button>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
