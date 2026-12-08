import React from 'react';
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
  Unlock,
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
import { GameProgressBar } from '../../game/ui/GameDesignSystem';

interface KingdomAdventureMapProps {
  subject: SubjectMeta;
  mapData: KingdomAdventureMapData;
  studyMode: StudyMode;
  adminDurationOverride?: number;
  onLaunchNode: (node: AdventureMapNode, mode: PracticeMode, durationMinutes: number) => void;
  onResumeNodeDraft?: (node: AdventureMapNode) => void;
  onOpenQuestCenter: () => void;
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

  // Group nodes cleanly by topicTitle so each stage cluster feels like a floating sky zone
  const groupedZones = React.useMemo(() => {
    const zones: { topicId: string; topicTitle: string; nodes: AdventureMapNode[] }[] = [];
    for (const node of mapData.nodes) {
      const last = zones[zones.length - 1];
      if (last && last.topicId === node.topicId) {
        last.nodes.push(node);
      } else {
        zones.push({
          topicId: node.topicId,
          topicTitle: node.topicTitle,
          nodes: [node],
        });
      }
    }
    return zones;
  }, [mapData.nodes]);

  if (mapData.nodes.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={`Bản đồ Hành trình ${theme.kingdomVietnamese}`}
      className="space-y-6"
    >
      {/* Top Adventure Map Journey Banner */}
      <div className="game-surface rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-sky-50/90 via-white to-amber-50/50 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className={`text-sm font-extrabold flex items-center gap-1.5 ${subject.accentTextClass}`}>
              <Compass className="w-4 h-4" />
              <span>Bản đồ Hành trình · {theme.kingdomVietnamese}</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
              Chinh phục từng chặng kiến thức môn {subject.name}
            </h2>
            <p className="text-sm text-slate-700 flex items-center gap-1.5">
              <Unlock className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Hiệu ứng cổng sáng dần theo tiến độ, đồng thời mọi bài học và bộ đề luôn mở tự do để con ôn tập bất cứ lúc nào.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0 tabular-nums">
            <div className="rounded-2xl bg-white border-2 border-amber-200 px-4 py-2.5 text-center">
              <p className="text-xs font-bold text-slate-500">Sao thu thập</p>
              <p className="font-display text-xl font-extrabold text-amber-700 flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span>
                  {mapData.totalStarsEarned}/{mapData.maxStarsPossible}
                </span>
              </p>
            </div>
            <div className="rounded-2xl bg-white border-2 border-emerald-200 px-4 py-2.5 text-center">
              <p className="text-xs font-bold text-slate-500">Chặng hoàn thành</p>
              <p className="font-display text-xl font-extrabold text-emerald-700">
                {mapData.completedNodesCount}/{mapData.totalNodesCount}
              </p>
            </div>
          </div>
        </div>

        <GameProgressBar
          percent={mapData.mapProgressPercent}
          barClassName={subject.accentBgClass}
          label={`Hành trình ${theme.kingdomEnglish}`}
          valueText={`${mapData.mapProgressPercent}% (${mapData.completedNodesCount}/${mapData.totalNodesCount} chặng)`}
        />
      </div>

      {/* Connected Zone-by-Zone Adventure Trail */}
      <div className="space-y-8">
        {groupedZones.map((zone, zoneIdx) => {
          const isSummitZone = zone.topicId === 'summit_exams';
          const zoneDone = zone.nodes.filter((n) => n.status === 'completed').length;

          return (
            <div key={zone.topicId} className="space-y-4">
              {/* Zone Portal Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-slate-200">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-display text-base font-extrabold text-white shadow-xs ${
                      isSummitZone ? 'bg-amber-500' : subject.accentBgClass
                    }`}
                  >
                    {isSummitZone ? <Trophy className="w-5 h-5" /> : zoneIdx + 1}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      {isSummitZone ? 'Đỉnh thử thách tổng hợp' : `Khu vực chặng ${zoneIdx + 1}`}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                      {zone.topicTitle}
                    </h3>
                  </div>
                </div>
                <span className="text-sm font-bold text-slate-600 tabular-nums">
                  {zoneDone}/{zone.nodes.length} chặng đã chinh phục
                </span>
              </div>

              {/* Winding Adventure Nodes Grid with Visual Connectors */}
              <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {zone.nodes.map((node, nodeIdx) => {
                  const effectiveDuration =
                    adminDurationOverride ?? Math.max(5, node.estimatedMinutes);
                  const isCompleted = node.status === 'completed';
                  const isInProgress = node.status === 'in_progress';

                  return (
                    <motion.article
                      key={`${node.nodeType}_${node.id}`}
                      initial={settings.reduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: Math.min(nodeIdx * 0.03, 0.24) }}
                      className={`relative game-surface-interactive rounded-2xl p-5 flex flex-col justify-between gap-4 border-2 ${
                        isCompleted
                          ? 'border-emerald-300 bg-gradient-to-br from-emerald-50/50 to-white'
                          : node.portalLit
                            ? 'border-sky-300 bg-white'
                            : 'border-slate-200 bg-white'
                      }`}
                    >
                      {/* Stage Header Row: Portal Emblem + 3 Stars */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`relative w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-display text-base font-extrabold shadow-sm ${
                              isCompleted
                                ? 'bg-emerald-600 text-white'
                                : node.nodeType === 'exam'
                                  ? 'bg-amber-500 text-white'
                                  : node.portalLit
                                    ? `${subject.accentBgClass} text-white`
                                    : 'bg-slate-200 text-slate-800'
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-6 h-6" />
                            ) : node.nodeType === 'exam' ? (
                              <Flag className="w-5 h-5" />
                            ) : (
                              node.orderIndex
                            )}
                          </div>

                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-500 truncate tabular-nums">
                              Chặng {node.orderIndex} ·{' '}
                              {node.nodeType === 'exam'
                                ? 'Bộ đề'
                                : node.nodeType === 'topic'
                                  ? 'Chuyên đề'
                                  : 'Bài học'}{' '}
                              · {node.questionCount} câu
                            </p>
                            <h4 className="font-display text-base sm:text-lg font-extrabold text-slate-950 leading-snug line-clamp-2">
                              {node.title}
                            </h4>
                          </div>
                        </div>

                        {/* Collected Stars (0–3) */}
                        <div
                          className="flex items-center gap-0.5 shrink-0 pt-1"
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
                      </div>

                      {/* Stage Status, Achievement & Related Quests */}
                      <div className="space-y-2.5">
                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {node.subtitle}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold tabular-nums">
                          <span
                            className={
                              isCompleted
                                ? 'text-emerald-700'
                                : isInProgress
                                  ? 'text-amber-700'
                                  : 'text-sky-700'
                            }
                          >
                            {isCompleted
                              ? `Đã hoàn thành · Cao nhất ${node.bestAccuracyPercent}%`
                              : isInProgress
                                ? `Đang làm dở (${node.progressPercent}%)`
                                : node.portalLit
                                  ? 'Cổng sáng · Sẵn sàng chinh phục'
                                  : 'Mở tự do · Có thể học ngay'}
                          </span>

                          {node.relatedQuestCount > 0 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                audioManager.play('click');
                                onOpenQuestCenter();
                              }}
                              className="inline-flex items-center gap-1 text-indigo-700 hover:text-indigo-900 underline decoration-indigo-300 underline-offset-2 cursor-pointer"
                            >
                              <Target className="w-3.5 h-3.5" />
                              <span>{node.relatedQuestCount} nhiệm vụ</span>
                            </button>
                          )}
                        </div>

                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isCompleted
                                ? 'bg-emerald-500'
                                : isInProgress
                                  ? 'bg-amber-500'
                                  : 'bg-sky-400'
                            }`}
                            style={{ width: `${Math.max(node.progressPercent, isCompleted ? 100 : 0)}%` }}
                          />
                        </div>
                      </div>

                      {/* Stage Action Row */}
                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-500 tabular-nums">
                          {node.totalPoints} điểm · {effectiveDuration} phút
                        </span>

                        <div className="flex items-center gap-2">
                          {node.hasDraft && onResumeNodeDraft && (
                            <button
                              type="button"
                              onClick={() => {
                                audioManager.play('click');
                                onResumeNodeDraft(node);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Tiếp tục</span>
                            </button>
                          )}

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
                                ? `Thi thử (${effectiveDuration}p)`
                                : isCompleted
                                  ? 'Luyện lại'
                                  : 'Mở chặng'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
