import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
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

interface IndexedZoneNode {
  node: AdventureMapNode;
  zoneNumber: number;
}

interface AdventureZoneGroup {
  topicId: string;
  topicTitle: string;
  isSummit: boolean;
  items: IndexedZoneNode[];
  doneCount: number;
  inProgressCount: number;
  starsEarned: number;
  maxStars: number;
}

const PROGRESS_WIDTH_CLASSES = [
  'w-[8%]',
  'w-[15%]',
  'w-[20%]',
  'w-[30%]',
  'w-[40%]',
  'w-[50%]',
  'w-[60%]',
  'w-[70%]',
  'w-[80%]',
  'w-[90%]',
  'w-full',
] as const;

function getProgressWidthClass(percent: number): string {
  const clamped = Math.max(0, Math.min(100, percent));
  const idx = Math.min(
    PROGRESS_WIDTH_CLASSES.length - 1,
    Math.max(0, Math.round(clamped / 10)),
  );
  return PROGRESS_WIDTH_CLASSES[idx];
}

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

  // Group nodes cleanly by topicId (regular curriculum topics + Summit Exams)
  // Each node stores its true 1-based zoneNumber BEFORE any filter/search is applied.
  const groupedZones = useMemo<AdventureZoneGroup[]>(() => {
    const zones: AdventureZoneGroup[] = [];

    for (const node of mapData.nodes) {
      const isSummit = node.topicId === 'summit_exams';
      const last = zones[zones.length - 1];
      if (last && last.topicId === node.topicId) {
        last.items.push({ node, zoneNumber: last.items.length + 1 });
        if (node.status === 'completed') last.doneCount += 1;
        if (node.status === 'in_progress') last.inProgressCount += 1;
        last.starsEarned += node.starsEarned;
        last.maxStars += 3;
      } else {
        zones.push({
          topicId: node.topicId,
          topicTitle: isSummit ? 'Bộ đề tổng hợp' : node.topicTitle,
          isSummit,
          items: [{ node, zoneNumber: 1 }],
          doneCount: node.status === 'completed' ? 1 : 0,
          inProgressCount: node.status === 'in_progress' ? 1 : 0,
          starsEarned: node.starsEarned,
          maxStars: 3,
        });
      }
    }

    zones.sort((a, b) => {
      if (a.isSummit && !b.isSummit) return -1;
      if (b.isSummit && !a.isSummit) return 1;
      return 0;
    });

    return zones;
  }, [mapData.nodes]);

  const summitZone = useMemo(
    () => groupedZones.find((z) => z.isSummit) ?? null,
    [groupedZones],
  );

  const topicZones = useMemo(
    () => groupedZones.filter((z) => !z.isSummit),
    [groupedZones],
  );

  const hasRelatedQuests = useMemo(
    () => mapData.nodes.some((n) => n.relatedQuestCount > 0),
    [mapData.nodes],
  );

  // Default zone: resume active draft's zone first, else Summit Exams, else first topic
  const defaultZoneId = useMemo(() => {
    const draftNode = mapData.nodes.find((n) => n.status === 'in_progress');
    if (draftNode) return draftNode.topicId;
    return summitZone?.topicId ?? topicZones[0]?.topicId ?? '';
  }, [mapData.nodes, summitZone, topicZones]);

  const [selectedZoneId, setSelectedZoneId] = useState<string>(defaultZoneId);
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Reset zone, filter, and search when switching subject
  useEffect(() => {
    setSelectedZoneId(defaultZoneId);
    setStageFilter('all');
    setSearchQuery('');
  }, [subject.id, defaultZoneId]);

  const activeZone = useMemo(
    () =>
      groupedZones.find((z) => z.topicId === selectedZoneId) ??
      groupedZones[0] ??
      null,
    [groupedZones, selectedZoneId],
  );

  // Contextual next item inside the CURRENTLY SELECTED zone (always matches what the student is viewing)
  const activeZoneRecommended = useMemo<IndexedZoneNode | null>(() => {
    if (!activeZone || activeZone.items.length === 0) return null;
    return (
      activeZone.items.find((item) => item.node.status === 'in_progress') ??
      activeZone.items.find((item) => item.node.status !== 'completed') ??
      activeZone.items[0]
    );
  }, [activeZone]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    if (!activeZone) return [];
    let list = activeZone.items;
    if (stageFilter === 'todo') {
      list = list.filter((item) => item.node.status !== 'completed');
    } else if (stageFilter === 'completed') {
      list = list.filter((item) => item.node.status === 'completed');
    }
    if (normalizedQuery) {
      list = list.filter(
        (item) =>
          item.node.title.toLowerCase().includes(normalizedQuery) ||
          String(item.zoneNumber).includes(normalizedQuery),
      );
    }
    return list;
  }, [activeZone, normalizedQuery, stageFilter]);

  if (mapData.nodes.length === 0 || !activeZone) {
    return null;
  }

  const handleSelectZone = (topicId: string) => {
    audioManager.play('click');
    setSelectedZoneId(topicId);
    setStageFilter('all');
    setSearchQuery('');
  };

  const handleLaunchNodeItem = (node: AdventureMapNode) => {
    if (node.hasDraft && onResumeNodeDraft) {
      audioManager.play('click');
      onResumeNodeDraft(node);
      return;
    }
    const effectiveDuration =
      adminDurationOverride ?? Math.max(5, node.estimatedMinutes);
    audioManager.play('portal');
    onLaunchNode(node, node.nodeType, effectiveDuration);
  };

  const isSummitActive = activeZone.isSummit;
  const unitNoun = isSummitActive ? 'đề' : 'bài';
  const showFilterTabs = activeZone.items.length > 5;
  const showSearchInput = activeZone.items.length > 10;
  const todoCountInZone = activeZone.items.length - activeZone.doneCount;
  const useTwoColumnGrid = isSummitActive && activeZone.items.length >= 4;

  const quickActionLabel = (() => {
    if (!activeZoneRecommended) return null;
    const { node, zoneNumber } = activeZoneRecommended;
    const paddedNum = String(zoneNumber).padStart(2, '0');
    if (isSummitActive) {
      if (node.hasDraft) return `Tiếp tục Đề ${paddedNum}`;
      if (node.status === 'completed') return 'Ôn lại Bộ đề';
      return isMockMode ? `Thi thử Đề ${paddedNum}` : `Làm Đề ${paddedNum} ngay`;
    }
    if (node.hasDraft) return `Tiếp tục Bài ${zoneNumber}`;
    if (node.status === 'completed') return 'Ôn lại chủ đề này';
    return `Học Bài ${zoneNumber} ngay`;
  })();

  return (
    <section
      aria-label={`Bản đồ Hành trình ${theme.kingdomVietnamese}`}
      className="space-y-4"
    >
      {/* 1. Compact Single-Row Summary & Contextual Quick Action (No Duplicate Progress Bar) */}
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:px-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
          <p
            className={`text-sm sm:text-[15px] font-extrabold flex items-center gap-1.5 whitespace-nowrap ${subject.accentTextClass}`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>Bản đồ Hành trình · {theme.kingdomVietnamese}</span>
          </p>

          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            |
          </span>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold text-slate-600 tabular-nums">
            <span className="text-emerald-700">
              {mapData.completedNodesCount}/{mapData.totalNodesCount} mục xong
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-amber-700">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
              <span>
                {mapData.totalStarsEarned}/{mapData.maxStarsPossible} Sao
              </span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {activeZoneRecommended && quickActionLabel && (
            <button
              type="button"
              disabled={activeZoneRecommended.node.questionCount === 0}
              onClick={() => handleLaunchNodeItem(activeZoneRecommended.node)}
              className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                activeZoneRecommended.node.hasDraft
                  ? 'bg-amber-500 hover:bg-amber-600 focus-visible:outline-amber-500'
                  : isMockMode
                    ? 'bg-amber-600 hover:bg-amber-700 focus-visible:outline-amber-600'
                    : 'bg-sky-600 hover:bg-sky-500 focus-visible:outline-sky-600'
              }`}
            >
              {activeZoneRecommended.node.hasDraft ? (
                <RotateCcw className="w-4 h-4 shrink-0" />
              ) : (
                <Play className="w-4 h-4 shrink-0" />
              )}
              <span>{quickActionLabel}</span>
            </button>
          )}

          {hasRelatedQuests && (
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                onOpenQuestCenter();
              }}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
            >
              <Target className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Nhiệm vụ</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Clean 2-Column Workspace: Left = Grouped Selector (Exams vs SGK Topics), Right = Scannable Items */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN (4/12): Clearly Separated Groups */}
        <aside
          aria-label="Danh mục khu vực học tập"
          className="lg:col-span-4 space-y-4 lg:sticky lg:top-20"
        >
          {/* Group 1: Exam Sets (Ôn tập & Thi thử) */}
          {summitZone && (() => {
            const isSelected = summitZone.topicId === activeZone.topicId;
            const isZoneDone =
              summitZone.doneCount === summitZone.items.length &&
              summitZone.items.length > 0;
            return (
              <div className="space-y-2">
                <p className="px-1 text-xs font-bold text-slate-500 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Ôn tập &amp; Thi thử</span>
                </p>

                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectZone(summitZone.topicId)}
                  className={`w-full text-left rounded-2xl border px-3.5 py-3 flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                    isSelected
                      ? 'border-amber-400 bg-amber-50/90 ring-1 ring-amber-300'
                      : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/40'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 ${
                      isZoneDone ? 'bg-emerald-600' : 'bg-amber-500'
                    }`}
                  >
                    {isZoneDone ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Trophy className="w-4 h-4" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-extrabold text-slate-950 leading-snug">
                      {summitZone.topicTitle}
                    </p>
                    <p className="text-xs font-semibold text-slate-600 tabular-nums mt-0.5">
                      {summitZone.doneCount}/{summitZone.items.length} bộ đề
                      {summitZone.starsEarned > 0
                        ? ` · ${summitZone.starsEarned}/${summitZone.maxStars} ★`
                        : ''}
                    </p>
                  </div>
                </button>
              </div>
            );
          })()}

          {/* Group 2: Textbook Topics (Chủ đề theo SGK) */}
          {topicZones.length > 0 && (
            <div className="space-y-2">
              <p className="px-1 text-xs font-bold text-slate-500 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                <span>Chủ đề theo SGK ({topicZones.length})</span>
              </p>

              <div
                role="tablist"
                aria-label="Chọn chủ đề theo sách giáo khoa"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
              >
                {topicZones.map((zone, idx) => {
                  const isSelected = zone.topicId === activeZone.topicId;
                  const isZoneDone =
                    zone.doneCount === zone.items.length && zone.items.length > 0;
                  const hasDraft = zone.inProgressCount > 0;

                  return (
                    <button
                      key={zone.topicId}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectZone(zone.topicId)}
                      className={`w-full text-left rounded-xl border px-3 py-2.5 flex items-start gap-3 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                        isSelected
                          ? 'border-sky-500 bg-sky-50/80 ring-1 ring-sky-200'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-display text-xs font-extrabold shrink-0 mt-0.5 tabular-nums ${
                          isZoneDone
                            ? 'bg-emerald-600 text-white'
                            : isSelected
                              ? `${subject.accentBgClass} text-white`
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isZoneDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                          {zone.topicTitle}
                        </p>
                        <p className="text-xs font-medium text-slate-500 tabular-nums mt-0.5">
                          {zone.doneCount}/{zone.items.length} bài
                          {hasDraft ? (
                            <span className="text-amber-700 font-semibold"> · Đang làm</span>
                          ) : zone.starsEarned > 0 ? (
                            ` · ${zone.starsEarned}/${zone.maxStars} ★`
                          ) : null}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </aside>

        {/* RIGHT COLUMN (8/12): Active Zone Header + Search/Filter + Clean List or 2-Col Exam Grid */}
        <div className="lg:col-span-8 space-y-3.5">
          {/* Active Zone Header & Controls */}
          <div className="pb-3 border-b border-slate-200 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-snug text-balance">
                  {activeZone.topicTitle}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                  {activeZone.doneCount}/{activeZone.items.length} {unitNoun} đã hoàn thành ·{' '}
                  {activeZone.starsEarned}/{activeZone.maxStars} Sao
                </p>
              </div>

              {showFilterTabs && (
                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl shrink-0">
                  {(
                    [
                      { id: 'all' as const, label: `Tất cả (${activeZone.items.length})` },
                      {
                        id: 'todo' as const,
                        label: `${isSummitActive ? 'Chưa làm' : 'Chưa học'} (${todoCountInZone})`,
                      },
                      { id: 'completed' as const, label: `Đã xong (${activeZone.doneCount})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStageFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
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

            {showSearchInput && (
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isSummitActive
                      ? 'Tìm nhanh theo số đề hoặc tên đề (ví dụ: 05, 15, HK1)...'
                      : 'Tìm nhanh bài học trong chủ đề này...'
                  }
                  aria-label="Tìm nhanh trong danh sách"
                  className="w-full pl-10 pr-9 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Empty State */}
          {visibleItems.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="font-display text-base font-extrabold text-slate-900">
                {normalizedQuery
                  ? `Không tìm thấy ${unitNoun} nào khớp với "${searchQuery.trim()}".`
                  : stageFilter === 'todo'
                    ? `Em đã hoàn thành toàn bộ ${unitNoun} trong mục này!`
                    : `Chưa có ${unitNoun} nào hoàn thành trong mục này.`}
              </p>
              {normalizedQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  Xóa bộ lọc tìm kiếm
                </button>
              )}
            </div>
          ) : (
            <div
              className={
                useTwoColumnGrid
                  ? 'grid grid-cols-1 md:grid-cols-2 gap-3'
                  : 'space-y-2.5'
              }
            >
              {visibleItems.map(({ node, zoneNumber }, renderIdx) => {
                const effectiveDuration =
                  adminDurationOverride ?? Math.max(5, node.estimatedMinutes);
                const isCompleted = node.status === 'completed';
                const isInProgress = node.status === 'in_progress';
                const isNextRecommended =
                  activeZoneRecommended?.node.id === node.id &&
                  activeZoneRecommended.node.nodeType === node.nodeType &&
                  !isCompleted &&
                  !isInProgress;

                const numberLabel = isSummitActive
                  ? String(zoneNumber).padStart(2, '0')
                  : String(zoneNumber);

                const primaryCtaLabel = isMockMode
                  ? 'Thi thử'
                  : isCompleted
                    ? isSummitActive
                      ? 'Làm lại'
                      : 'Ôn lại'
                    : isSummitActive
                      ? 'Làm đề'
                      : 'Vào học';

                return (
                  <motion.article
                    key={`${node.nodeType}_${node.id}`}
                    initial={settings.reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.16,
                      delay: Math.min(renderIdx * 0.015, 0.12),
                    }}
                    className={`rounded-2xl border px-4 py-3.5 flex flex-col justify-between gap-3 transition-colors ${
                      isCompleted
                        ? 'border-emerald-200 bg-emerald-50/35'
                        : isInProgress
                          ? 'border-amber-300 bg-amber-50/45'
                          : isNextRecommended
                            ? 'border-sky-400 bg-sky-50/35 ring-1 ring-sky-200'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                    } ${!useTwoColumnGrid ? 'sm:flex-row sm:items-center' : ''}`}
                  >
                    {/* Top / Left: Clean Numeric Emblem + Title + Concise Metadata */}
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-display text-xs sm:text-sm font-extrabold tabular-nums ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : isSummitActive
                              ? isNextRecommended || isInProgress
                                ? 'bg-amber-500 text-white'
                                : 'bg-amber-100 text-amber-900'
                              : isNextRecommended || isInProgress
                                ? `${subject.accentBgClass} text-white`
                                : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          numberLabel
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <h3 className="font-display text-sm sm:text-[15px] font-extrabold text-slate-950 leading-snug line-clamp-2">
                          {node.title}
                        </h3>

                        <p className="text-xs font-medium text-slate-600 tabular-nums flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                          <span>{node.questionCount} câu</span>
                          {isMockMode && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{effectiveDuration} phút</span>
                            </>
                          )}
                          {isNextRecommended && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-bold text-sky-700">Tiếp theo</span>
                            </>
                          )}
                          {isInProgress && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-bold text-amber-700">
                                Đang làm {node.progressPercent}%
                              </span>
                            </>
                          )}
                          {isCompleted && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-bold text-emerald-700">
                                Cao nhất {node.bestAccuracyPercent}%
                              </span>
                            </>
                          )}
                        </p>

                        {isInProgress && (
                          <div className="h-1.5 max-w-[200px] rounded-full bg-amber-200/80 overflow-hidden pt-0">
                            <div
                              className={`h-full rounded-full bg-amber-500 transition-all duration-300 ${getProgressWidthClass(
                                node.progressPercent,
                              )}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom / Right: Earned Stars (only when earned) + Clear Single CTA */}
                    <div
                      className={`flex items-center gap-3 shrink-0 ${
                        useTwoColumnGrid
                          ? 'justify-between pt-2.5 border-t border-slate-100'
                          : 'justify-between sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100'
                      }`}
                    >
                      {node.starsEarned > 0 ? (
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
                      ) : useTwoColumnGrid ? (
                        <span className="text-xs font-medium text-slate-400">
                          {isInProgress ? 'Chưa nộp' : 'Chưa làm'}
                        </span>
                      ) : null}

                      {node.hasDraft && onResumeNodeDraft ? (
                        <button
                          type="button"
                          onClick={() => handleLaunchNodeItem(node)}
                          className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                        >
                          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                          <span>Tiếp tục</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={node.questionCount === 0}
                          onClick={() => handleLaunchNodeItem(node)}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                            isMockMode
                              ? 'bg-amber-600 hover:bg-amber-700 focus-visible:outline-amber-600'
                              : isCompleted
                                ? 'bg-emerald-600 hover:bg-emerald-700 focus-visible:outline-emerald-600'
                                : 'bg-sky-600 hover:bg-sky-500 focus-visible:outline-sky-600'
                          }`}
                        >
                          {isCompleted ? (
                            <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Play className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>{primaryCtaLabel}</span>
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
