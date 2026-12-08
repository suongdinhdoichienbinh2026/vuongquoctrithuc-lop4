import React, { Suspense, lazy } from 'react';
import { Loader2 } from 'lucide-react';
import { Question, QuestionGradeResult } from '../../../types/curriculum';
import { MiniGameRunSnapshot } from '../miniGameTypes';
import { MiniGameArenaShell } from './MiniGameArenaShell';

// Section 19: Lazy Loading per independent mini game component
const LazyKnowledgeRacingGame = lazy(() => import('../games/KnowledgeRacingGame'));
const LazyGoldenBellGame = lazy(() => import('../games/GoldenBellGame'));
const LazyJuniorMillionaireGame = lazy(() => import('../games/JuniorMillionaireGame'));
const LazyCarrotRabbitGame = lazy(() => import('../games/CarrotRabbitGame'));

interface LazyMiniGameRunnerProps {
  initialRun: MiniGameRunSnapshot;
  questionMap: Record<string, Question>;
  onPersistRun: (snapshot: MiniGameRunSnapshot) => void;
  onQuestionGraded?: (question: Question, grade: QuestionGradeResult) => void;
  onCompleteRun: (completedRun: MiniGameRunSnapshot) => void;
  onExitArena: () => void;
}

export const LazyMiniGameRunner: React.FC<LazyMiniGameRunnerProps> = ({
  initialRun,
  questionMap,
  onPersistRun,
  onQuestionGraded,
  onCompleteRun,
  onExitArena,
}) => {
  return (
    <MiniGameArenaShell
      initialRun={initialRun}
      questionMap={questionMap}
      onPersistRun={onPersistRun}
      onQuestionGraded={onQuestionGraded}
      onCompleteRun={onCompleteRun}
      onExitArena={onExitArena}
    >
      {(stage) => (
        <Suspense
          fallback={
            <div className="rounded-3xl bg-white border-2 border-slate-200 p-10 flex flex-col items-center justify-center gap-3 text-slate-700">
              <Loader2 className="w-8 h-8 animate-spin text-sky-600" />
              <p className="font-display font-bold text-base">
                Đang tải sân khấu trò chơi...
              </p>
            </div>
          }
        >
          {stage.run.setup.gameTemplateId === 'racing_knowledge' && (
            <LazyKnowledgeRacingGame stage={stage} />
          )}
          {stage.run.setup.gameTemplateId === 'golden_bell' && (
            <LazyGoldenBellGame stage={stage} />
          )}
          {stage.run.setup.gameTemplateId === 'junior_millionaire' && (
            <LazyJuniorMillionaireGame stage={stage} />
          )}
          {stage.run.setup.gameTemplateId === 'carrot_rabbit' && (
            <LazyCarrotRabbitGame stage={stage} />
          )}
        </Suspense>
      )}
    </MiniGameArenaShell>
  );
};
