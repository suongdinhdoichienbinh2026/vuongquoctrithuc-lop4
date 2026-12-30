import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  Bookmark,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eraser,
  KeyRound,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Star,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { LearningResourceRecord } from '../../firebase/learningResourceService';
import { audioManager } from '../../game/audioManager';
import { useGamification } from '../../game/gamification/gamificationContext';
import { SavedSession } from '../../types/curriculum';
import {
  cleanCrosswordDisplayTitle,
  computeCrosswordGrid,
  extractCrosswordLetters,
  isCellLetterMatch,
  isRowSolved,
  normalizeSingleCellInput,
  stripVietnameseAccents,
} from '../../utils/crosswordEngine';
import {
  applyWordStringToCrosswordRow,
  buildCrosswordRowSignature,
  clearCrosswordDraft,
  formatDurationMMSS,
  getCrosswordBestTime,
  isLearningResourceBookmarked,
  loadCrosswordDraft,
  recordCrosswordBestTime,
  recordRecentLearningResource,
  saveCrosswordDraft,
  toggleBookmarkedLearningResource,
} from '../../utils/resourceLibraryHelper';
import { WrongQuestionBankMap } from '../../utils/wrongQuestionBank';
import { LinkedResourcePractice } from './HeyzineLessonViewer';

interface CrosswordGameViewerProps {
  resource: LearningResourceRecord;
  allResources?: LearningResourceRecord[];
  isAdminPreview?: boolean;
  backLabel?: string;
  sessions?: SavedSession[];
  wrongBank?: WrongQuestionBankMap;
  linkedPractice?: LinkedResourcePractice | null;
  onLaunchLinkedPractice?: (lessonId: string) => void;
  onSelectResource?: (nextRes: LearningResourceRecord) => void;
  onClose: () => void;
}

type RowFeedbackStatus = 'idle' | 'solved' | 'wrong';

interface CrosswordBoardSizeTier {
  badgePx: number;
  cellPx: number;
  gapPx: number;
  cellClass: string;
  spacerClass: string;
  headerCellClass: string;
  badgeClass: string;
  rowGapClass: string;
  stackGapClass: string;
  starWrapClass: string;
  starIconClass: string;
  checkIconClass: string;
}

const BOARD_SIZE_TIERS: CrosswordBoardSizeTier[] = [
  {
    badgePx: 40,
    cellPx: 44,
    gapPx: 6,
    cellClass: 'w-11 h-11 rounded-lg border-2 text-lg',
    spacerClass: 'w-11 h-11',
    headerCellClass: 'w-11',
    badgeClass: 'w-10 h-10 rounded-xl text-sm',
    rowGapClass: 'gap-1.5',
    stackGapClass: 'gap-2',
    starWrapClass: 'w-6 h-6 rounded-md',
    starIconClass: 'w-3.5 h-3.5',
    checkIconClass: 'w-4 h-4',
  },
  {
    badgePx: 36,
    cellPx: 40,
    gapPx: 6,
    cellClass: 'w-10 h-10 rounded-lg border-2 text-base',
    spacerClass: 'w-10 h-10',
    headerCellClass: 'w-10',
    badgeClass: 'w-9 h-9 rounded-xl text-sm',
    rowGapClass: 'gap-1.5',
    stackGapClass: 'gap-1.5',
    starWrapClass: 'w-6 h-6 rounded-md',
    starIconClass: 'w-3.5 h-3.5',
    checkIconClass: 'w-4 h-4',
  },
  {
    badgePx: 32,
    cellPx: 36,
    gapPx: 4,
    cellClass: 'w-9 h-9 rounded-lg border-2 text-base',
    spacerClass: 'w-9 h-9',
    headerCellClass: 'w-9',
    badgeClass: 'w-8 h-8 rounded-lg text-xs',
    rowGapClass: 'gap-1',
    stackGapClass: 'gap-1.5',
    starWrapClass: 'w-5 h-5 rounded-md',
    starIconClass: 'w-3 h-3',
    checkIconClass: 'w-3.5 h-3.5',
  },
  {
    badgePx: 28,
    cellPx: 32,
    gapPx: 4,
    cellClass: 'w-8 h-8 rounded-md border-2 text-sm',
    spacerClass: 'w-8 h-8',
    headerCellClass: 'w-8',
    badgeClass: 'w-7 h-7 rounded-lg text-xs',
    rowGapClass: 'gap-1',
    stackGapClass: 'gap-1.5',
    starWrapClass: 'w-5 h-5 rounded-md',
    starIconClass: 'w-3 h-3',
    checkIconClass: 'w-3.5 h-3.5',
  },
  {
    badgePx: 28,
    cellPx: 28,
    gapPx: 4,
    cellClass: 'w-7 h-7 rounded-md border-[1.5px] text-xs',
    spacerClass: 'w-7 h-7',
    headerCellClass: 'w-7',
    badgeClass: 'w-7 h-7 rounded-md text-[11px]',
    rowGapClass: 'gap-1',
    stackGapClass: 'gap-1',
    starWrapClass: 'w-4 h-4 rounded',
    starIconClass: 'w-2.5 h-2.5',
    checkIconClass: 'w-3 h-3',
  },
  {
    badgePx: 24,
    cellPx: 24,
    gapPx: 2,
    cellClass: 'w-6 h-6 rounded border-[1.5px] text-xs',
    spacerClass: 'w-6 h-6',
    headerCellClass: 'w-6',
    badgeClass: 'w-6 h-6 rounded-md text-[11px]',
    rowGapClass: 'gap-0.5',
    stackGapClass: 'gap-1',
    starWrapClass: 'w-4 h-4 rounded',
    starIconClass: 'w-2.5 h-2.5',
    checkIconClass: 'w-3 h-3',
  },
  {
    badgePx: 20,
    cellPx: 20,
    gapPx: 2,
    cellClass: 'w-5 h-5 rounded border text-[11px]',
    spacerClass: 'w-5 h-5',
    headerCellClass: 'w-5',
    badgeClass: 'w-5 h-5 rounded text-[10px]',
    rowGapClass: 'gap-0.5',
    stackGapClass: 'gap-1',
    starWrapClass: 'w-3.5 h-3.5 rounded',
    starIconClass: 'w-2.5 h-2.5',
    checkIconClass: 'w-2.5 h-2.5',
  },
];

function pickBestBoardSizeTier(containerWidth: number, totalCols: number): CrosswordBoardSizeTier {
  const cols = Math.max(1, totalCols);
  const safeWidth = Math.max(240, containerWidth - 8);
  for (const tier of BOARD_SIZE_TIERS) {
    const requiredWidth = tier.badgePx + cols * tier.cellPx + cols * tier.gapPx;
    if (requiredWidth <= safeWidth) {
      return tier;
    }
  }
  return BOARD_SIZE_TIERS[BOARD_SIZE_TIERS.length - 1];
}

export const CrosswordGameViewer: React.FC<CrosswordGameViewerProps> = ({
  resource,
  allResources = [],
  isAdminPreview = false,
  backLabel = 'Quay lại',
  sessions = [],
  wrongBank = {},
  linkedPractice = null,
  onLaunchLinkedPractice,
  onSelectResource,
  onClose,
}) => {
  const { awardLearningResourceCompleted, hasCompletedLearningResource } = useGamification();

  const payload = resource.crosswordData;
  const strictAccents = Boolean(payload?.strictAccents);

  const grid = useMemo(
    () =>
      payload
        ? computeCrosswordGrid(payload)
        : {
            rows: [],
            totalCols: 0,
            keywordCol: -1,
            extractedKeywordDisplay: '',
            extractedKeywordBase: '',
          },
    [payload],
  );

  // Per-row typed letter arrays (indexed by [rowIndex][letterIndex])
  const [answers, setAnswers] = useState<string[][]>([]);
  const [rowStatus, setRowStatus] = useState<RowFeedbackStatus[]>([]);
  const [activeRowIdx, setActiveRowIdx] = useState<number>(0);
  const [activeCellIdx, setActiveCellIdx] = useState<number>(0);
  const [quickWordInput, setQuickWordInput] = useState<string>('');
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [bestTimeResult, setBestTimeResult] = useState<{
    bestSeconds: number;
    isNewBest: boolean;
  } | null>(null);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(() =>
    isLearningResourceBookmarked(resource.id),
  );
  const [keywordGuess, setKeywordGuess] = useState<string>('');
  const [keywordStatus, setKeywordStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [victory, setVictory] = useState<boolean>(false);
  const [justAwarded, setJustAwarded] = useState<{ xp: number; stars: number } | null>(null);

  const rowSignature = useMemo(
    () => buildCrosswordRowSignature(grid.rows.map((r) => r.displayLetters.length)),
    [grid.rows],
  );

  const boardContainerRef = useRef<HTMLDivElement | null>(null);
  const quickInputRef = useRef<HTMLInputElement | null>(null);
  const draftHydratedKeyRef = useRef<string | null>(null);
  const elapsedSecondsRef = useRef<number>(0);
  elapsedSecondsRef.current = elapsedSeconds;
  const [boardContainerWidth, setBoardContainerWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return 820;
    return window.innerWidth >= 1024
      ? Math.min(920, Math.round(window.innerWidth * 0.6))
      : Math.max(300, window.innerWidth - 56);
  });

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const isComposingRef = useRef<boolean>(false);
  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;
  const wrongBankRef = useRef(wrongBank);
  wrongBankRef.current = wrongBank;

  useEffect(() => {
    const el = boardContainerRef.current;
    if (!el) return;
    const measure = () => {
      const nextWidth = Math.floor(el.clientWidth);
      if (nextWidth > 0) {
        setBoardContainerWidth(nextWidth);
      }
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [resource.id, grid.rows.length]);

  const boardSizeTier = useMemo(
    () => pickBestBoardSizeTier(boardContainerWidth, grid.totalCols),
    [boardContainerWidth, grid.totalCols],
  );

  const needsHorizontalFallback = useMemo(() => {
    const smallest = BOARD_SIZE_TIERS[BOARD_SIZE_TIERS.length - 1];
    const cols = Math.max(1, grid.totalCols);
    return smallest.badgePx + cols * (smallest.cellPx + smallest.gapPx) > boardContainerWidth;
  }, [boardContainerWidth, grid.totalCols]);

  const resetBoard = (shouldClearSavedDraft = true) => {
    if (shouldClearSavedDraft && !isAdminPreview) {
      clearCrosswordDraft(resource.id);
    }
    setAnswers(grid.rows.map((r) => Array(r.displayLetters.length).fill('')));
    setRowStatus(grid.rows.map(() => 'idle'));
    setActiveRowIdx(0);
    setActiveCellIdx(0);
    setQuickWordInput('');
    setHintsUsed(0);
    setElapsedSeconds(0);
    setBestTimeResult(null);
    setKeywordGuess('');
    setKeywordStatus('idle');
    setFeedbackMessage(null);
    setVictory(false);
    setJustAwarded(null);
  };

  // Record recent open, sync bookmark, and restore local auto-saved crossword draft (0 Firestore R/W)
  useEffect(() => {
    const hydrationKey = `${resource.id}:${rowSignature}`;
    draftHydratedKeyRef.current = null;
    setIsBookmarked(isLearningResourceBookmarked(resource.id));
    if (!isAdminPreview) {
      recordRecentLearningResource(resource.subjectId, resource.id);
    }

    if (!isAdminPreview && rowSignature && grid.rows.length > 0) {
      const savedDraft = loadCrosswordDraft(resource.id, rowSignature);
      if (savedDraft) {
        const restoredAnswers = grid.rows.map((row, rIdx) => {
          const savedRow = savedDraft.answers[rIdx] ?? [];
          return row.displayLetters.map((_, cIdx) =>
            typeof savedRow[cIdx] === 'string' ? savedRow[cIdx] : '',
          );
        });
        const restoredStatuses: RowFeedbackStatus[] = grid.rows.map((_, rIdx) =>
          savedDraft.solvedRows[rIdx] ? 'solved' : 'idle',
        );
        const restoredSolvedCount = restoredStatuses.filter((st) => st === 'solved').length;
        const hasFilledCell = restoredAnswers.some((row) => row.some((ch) => ch.trim().length > 0));

        if ((restoredSolvedCount > 0 || hasFilledCell) && restoredSolvedCount < grid.rows.length) {
          const firstUnsolved = restoredStatuses.findIndex((st) => st !== 'solved');
          const nextRowIdx = firstUnsolved >= 0 ? firstUnsolved : 0;
          setAnswers(restoredAnswers);
          setRowStatus(restoredStatuses);
          setActiveRowIdx(nextRowIdx);
          setActiveCellIdx(0);
          setQuickWordInput((restoredAnswers[nextRowIdx] ?? []).join(''));
          setHintsUsed(Math.max(0, Math.round(savedDraft.hintsUsed || 0)));
          setElapsedSeconds(Math.max(0, Math.round(savedDraft.elapsedSeconds || 0)));
          setBestTimeResult(null);
          setKeywordGuess('');
          setKeywordStatus('idle');
          setVictory(false);
          setJustAwarded(null);
          setFeedbackMessage(
            restoredSolvedCount > 0
              ? `Đã khôi phục tiến độ đang giải dở (${restoredSolvedCount}/${grid.rows.length} hàng). Em giải tiếp nhé!`
              : 'Đã khôi phục các chữ cái em đang điền dở. Em giải tiếp nhé!',
          );
          draftHydratedKeyRef.current = hydrationKey;
          return;
        }
      }
    }

    resetBoard(false);
    draftHydratedKeyRef.current = hydrationKey;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource.id, resource.subjectId, rowSignature, isAdminPreview]);

  // Active-tab play timer (pauses when tab is hidden or puzzle is solved)
  useEffect(() => {
    if (victory || grid.rows.length === 0) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setElapsedSeconds((prev) => prev + 1);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [victory, grid.rows.length, resource.id]);

  // Auto-save in-progress answers locally whenever student edits cells, solves rows, or uses hints
  useEffect(() => {
    if (isAdminPreview || victory || !rowSignature || grid.rows.length === 0) return;
    if (draftHydratedKeyRef.current !== `${resource.id}:${rowSignature}`) return;
    if (answers.length !== grid.rows.length || rowStatus.length !== grid.rows.length) return;

    const solvedRows = rowStatus.map((st) => st === 'solved');
    const solvedTotal = solvedRows.filter(Boolean).length;
    const hasAnyCell = answers.some((row) => row.some((ch) => ch.trim().length > 0));

    if (!hasAnyCell && solvedTotal === 0) {
      clearCrosswordDraft(resource.id);
      return;
    }
    if (solvedTotal < grid.rows.length) {
      saveCrosswordDraft(resource.id, {
        rowSignature,
        answers,
        solvedRows,
        hintsUsed,
        elapsedSeconds: elapsedSecondsRef.current,
        updatedAtMs: Date.now(),
      });
    }
  }, [answers, rowStatus, hintsUsed, victory, isAdminPreview, resource.id, rowSignature, grid.rows.length]);

  // Keep mobile quick-word input synced when switching rows or receiving hints/cell edits outside quick input
  useEffect(() => {
    if (document.activeElement === quickInputRef.current) return;
    const currentLetters = answers[activeRowIdx] ?? [];
    setQuickWordInput(currentLetters.join(''));
  }, [activeRowIdx, answers, rowStatus]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const focusCell = (rIdx: number, cIdx: number) => {
    setActiveRowIdx(rIdx);
    setActiveCellIdx(cIdx);
    window.requestAnimationFrame(() => {
      const el = inputRefs.current[`${rIdx}_${cIdx}`];
      if (el) {
        el.focus();
        el.select();
      }
    });
  };

  const selectActiveRow = (rIdx: number) => {
    if (rIdx < 0 || rIdx >= grid.rows.length) return;
    audioManager.play('click');
    setActiveRowIdx(rIdx);
    setActiveCellIdx(0);
    setQuickWordInput((answers[rIdx] ?? []).join(''));
  };

  const handleClearActiveRow = () => {
    const row = grid.rows[activeRowIdx];
    if (!row || rowStatus[activeRowIdx] === 'solved') return;
    audioManager.play('click');
    setAnswers((prev) =>
      prev.map((arr, idx) => (idx === activeRowIdx ? Array(row.displayLetters.length).fill('') : arr)),
    );
    setRowStatus((prev) =>
      prev.map((st, idx) => (idx === activeRowIdx ? 'idle' : st)),
    );
    setQuickWordInput('');
    setActiveCellIdx(0);
    setFeedbackMessage(`Đã xóa các chữ ở hàng ${activeRowIdx + 1}. Em nhập lại nhé!`);
  };

  const handleQuickWordChange = (rawValue: string) => {
    const row = grid.rows[activeRowIdx];
    if (!row || rowStatus[activeRowIdx] === 'solved') return;
    setQuickWordInput(rawValue);
    const mappedLetters = applyWordStringToCrosswordRow(
      rawValue,
      row.displayLetters.length,
      !strictAccents,
    );
    const nextAnswers = answers.map((arr, idx) => (idx === activeRowIdx ? mappedLetters : arr));
    setAnswers(nextAnswers);
    if (rowStatus[activeRowIdx] === 'wrong') {
      setRowStatus((prev) => prev.map((st, idx) => (idx === activeRowIdx ? 'idle' : st)));
    }
  };

  const handleQuickWordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const row = grid.rows[activeRowIdx];
    if (!row || rowStatus[activeRowIdx] === 'solved') return;
    const mappedLetters = applyWordStringToCrosswordRow(
      quickWordInput,
      row.displayLetters.length,
      !strictAccents,
    );
    const nextAnswers = answers.map((arr, idx) => (idx === activeRowIdx ? mappedLetters : arr));
    setAnswers(nextAnswers);
    checkSingleRow(activeRowIdx, nextAnswers);
  };

  const triggerVictory = () => {
    if (victory) return;
    setVictory(true);
    audioManager.play('star', true);

    if (!isAdminPreview) {
      clearCrosswordDraft(resource.id);
      const timeRec = recordCrosswordBestTime(
        resource.id,
        Math.max(1, elapsedSecondsRef.current),
        hintsUsed,
      );
      setBestTimeResult(timeRec);

      const res = awardLearningResourceCompleted({
        resourceId: resource.id,
        category: 'crossword',
        title: resource.title,
        xpAmount: resource.xpReward,
        starAmount: resource.starReward,
        subjectId: resource.subjectId,
        allSessions: sessionsRef.current,
        wrongBank: wrongBankRef.current,
        isAdminPreview: false,
      });
      if (res.granted) {
        setJustAwarded({ xp: res.xpAwarded, stars: res.starsAwarded });
      }
    }
  };

  const checkSingleRow = (rIdx: number, currentAnswers = answers) => {
    const row = grid.rows[rIdx];
    if (!row) return false;
    const rowLetters = currentAnswers[rIdx] ?? [];
    const solved = isRowSolved(rowLetters, row, strictAccents);

    if (solved) {
      audioManager.play('correct');
      const nextAnswers = currentAnswers.map((arr, idx) =>
        idx === rIdx ? [...row.displayLetters] : arr,
      );
      const nextStatuses: RowFeedbackStatus[] = rowStatus.map((st, idx) =>
        idx === rIdx ? 'solved' : st,
      );
      setAnswers(nextAnswers);
      setRowStatus(nextStatuses);
      setFeedbackMessage(`Chính xác! Hàng ${rIdx + 1}: ${row.displayAnswer}`);

      // Check if all rows are now solved
      if (nextStatuses.every((st) => st === 'solved')) {
        if (payload?.hasVerticalKeyword) {
          setKeywordStatus('correct');
        }
        triggerVictory();
      } else {
        // Jump to next unsolved row automatically
        const nextUnsolved = nextStatuses.findIndex((st, idx) => idx > rIdx && st !== 'solved');
        const fallbackUnsolved = nextStatuses.findIndex((st) => st !== 'solved');
        const target = nextUnsolved >= 0 ? nextUnsolved : fallbackUnsolved;
        if (target >= 0) {
          const nextRowText = (nextAnswers[target] ?? []).join('');
          setQuickWordInput(nextRowText);
          if (document.activeElement === quickInputRef.current) {
            setActiveRowIdx(target);
            setActiveCellIdx(0);
          } else {
            focusCell(target, 0);
          }
        }
      }
      return true;
    } else {
      audioManager.play('incorrect');
      setRowStatus((prev) => prev.map((st, idx) => (idx === rIdx ? 'wrong' : st)));
      setFeedbackMessage(
        `Hàng ${rIdx + 1} chưa khớp hoàn toàn. Em kiểm tra lại các ô viền đỏ hoặc bấm "Gợi ý 1 chữ" nhé!`,
      );
      return false;
    }
  };

  const handleCheckAll = () => {
    if (grid.rows.length === 0) return;
    let newlySolvedCount = 0;
    const nextAnswers = answers.map((arr, rIdx) => {
      const row = grid.rows[rIdx];
      if (!row) return arr;
      if (isRowSolved(arr, row, strictAccents)) {
        newlySolvedCount += 1;
        return [...row.displayLetters];
      }
      return arr;
    });

    const nextStatuses: RowFeedbackStatus[] = grid.rows.map((row, rIdx) => {
      const solved = isRowSolved(nextAnswers[rIdx] ?? [], row, strictAccents);
      if (solved) return 'solved';
      const hasAnyInput = (nextAnswers[rIdx] ?? []).some((c) => c.trim().length > 0);
      return hasAnyInput ? 'wrong' : 'idle';
    });

    setAnswers(nextAnswers);
    setRowStatus(nextStatuses);

    if (nextStatuses.every((st) => st === 'solved')) {
      if (payload?.hasVerticalKeyword) setKeywordStatus('correct');
      setFeedbackMessage('Xuất sắc! Em đã giải đúng toàn bộ bảng ô chữ!');
      triggerVictory();
    } else {
      audioManager.play(newlySolvedCount > 0 ? 'click' : 'incorrect');
      setFeedbackMessage(
        `Đã đúng ${nextStatuses.filter((s) => s === 'solved').length}/${grid.rows.length} hàng ngang. Em tiếp tục giải các hàng còn lại nhé!`,
      );
    }
  };

  const handleRevealHint = () => {
    const row = grid.rows[activeRowIdx];
    if (!row || rowStatus[activeRowIdx] === 'solved') return;

    const currentRowLetters = answers[activeRowIdx] ?? [];
    const unsolvedIndices: number[] = [];
    for (let i = 0; i < row.displayLetters.length; i++) {
      if (!isCellLetterMatch(currentRowLetters[i] ?? '', row.displayLetters[i], strictAccents)) {
        unsolvedIndices.push(i);
      }
    }
    if (unsolvedIndices.length === 0) {
      checkSingleRow(activeRowIdx);
      return;
    }

    // Prefer revealing the currently focused cell if it's unsolved, else first unsolved cell
    const targetCellIdx = unsolvedIndices.includes(activeCellIdx)
      ? activeCellIdx
      : unsolvedIndices[0];

    const nextAnswers = answers.map((arr, rIdx) => {
      if (rIdx !== activeRowIdx) return arr;
      const copy = [...arr];
      copy[targetCellIdx] = row.displayLetters[targetCellIdx];
      return copy;
    });

    audioManager.play('click');
    setAnswers(nextAnswers);
    setHintsUsed((h) => h + 1);
    setRowStatus((prev) =>
      prev.map((st, idx) => (idx === activeRowIdx && st === 'wrong' ? 'idle' : st)),
    );
    setFeedbackMessage(
      `Đã mở gợi ý ô số ${targetCellIdx + 1} của hàng ${activeRowIdx + 1}: "${row.displayLetters[targetCellIdx]}"`,
    );

    // Auto-complete row if that was the final missing letter
    if (isRowSolved(nextAnswers[activeRowIdx], row, strictAccents)) {
      checkSingleRow(activeRowIdx, nextAnswers);
    } else if (targetCellIdx + 1 < row.displayLetters.length) {
      focusCell(activeRowIdx, targetCellIdx + 1);
    }
  };

  const handleCheckVerticalKeyword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payload?.hasVerticalKeyword || !keywordGuess.trim()) return;
    const expectedBase = extractCrosswordLetters(
      payload.verticalKeyword || grid.extractedKeywordDisplay,
    )
      .map(stripVietnameseAccents)
      .join('');
    const guessBase = extractCrosswordLetters(keywordGuess)
      .map(stripVietnameseAccents)
      .join('');

    const displayKw = payload.verticalKeyword
      ? strictAccents
        ? payload.verticalKeyword.trim().toUpperCase()
        : stripVietnameseAccents(payload.verticalKeyword.trim())
      : grid.extractedKeywordDisplay;

    if (guessBase && guessBase === expectedBase) {
      setKeywordStatus('correct');
      // Reveal entire grid cleanly as reward for cracking the vertical keyword!
      setAnswers(grid.rows.map((r) => [...r.displayLetters]));
      setRowStatus(grid.rows.map(() => 'solved'));
      setFeedbackMessage(
        `Tuyệt vời! Em đã tìm ra từ khóa bí mật: ${displayKw}!`,
      );
      triggerVictory();
    } else {
      audioManager.play('incorrect');
      setKeywordStatus('wrong');
      setFeedbackMessage('Từ khóa hàng dọc chưa chính xác. Em giải thêm vài hàng ngang để thấy rõ chữ cái nhé!');
    }
  };

  const applyCellLetter = (rIdx: number, cIdx: number, rawVal: string, shouldAdvance: boolean) => {
    const row = grid.rows[rIdx];
    if (!row || rowStatus[rIdx] === 'solved') return;

    const nextChar = rawVal === '' ? '' : normalizeSingleCellInput(rawVal, !strictAccents);
    const nextAnswers = answers.map((arr, idx) => {
      if (idx !== rIdx) return arr;
      const copy = [...arr];
      copy[cIdx] = nextChar;
      return copy;
    });

    setAnswers(nextAnswers);
    if (rowStatus[rIdx] === 'wrong') {
      setRowStatus((prev) => prev.map((st, idx) => (idx === rIdx ? 'idle' : st)));
    }

    if (shouldAdvance && nextChar) {
      if (cIdx + 1 < row.displayLetters.length) {
        focusCell(rIdx, cIdx + 1);
      } else if (isRowSolved(nextAnswers[rIdx], row, strictAccents)) {
        // Instant satisfying auto-confirm when student finishes typing a completely correct row!
        checkSingleRow(rIdx, nextAnswers);
      }
    }
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    rIdx: number,
    cIdx: number,
  ) => {
    const row = grid.rows[rIdx];
    if (!row) return;

    if (e.key === 'Enter') {
      e.preventDefault();
      checkSingleRow(rIdx);
      return;
    }

    if (e.key === 'Backspace') {
      if (rowStatus[rIdx] === 'solved') return;
      const currentVal = answers[rIdx]?.[cIdx] ?? '';
      if (currentVal) {
        e.preventDefault();
        applyCellLetter(rIdx, cIdx, '', false);
      } else if (cIdx > 0) {
        e.preventDefault();
        applyCellLetter(rIdx, cIdx - 1, '', false);
        focusCell(rIdx, cIdx - 1);
      }
      return;
    }

    if (e.key === 'ArrowRight' && cIdx + 1 < row.displayLetters.length) {
      e.preventDefault();
      focusCell(rIdx, cIdx + 1);
    } else if (e.key === 'ArrowLeft' && cIdx > 0) {
      e.preventDefault();
      focusCell(rIdx, cIdx - 1);
    } else if (e.key === 'ArrowDown' && rIdx + 1 < grid.rows.length) {
      e.preventDefault();
      const targetCol = Math.min(cIdx, grid.rows[rIdx + 1].displayLetters.length - 1);
      focusCell(rIdx + 1, targetCol);
    } else if (e.key === 'ArrowUp' && rIdx > 0) {
      e.preventDefault();
      const targetCol = Math.min(cIdx, grid.rows[rIdx - 1].displayLetters.length - 1);
      focusCell(rIdx - 1, targetCol);
    }
  };

  const solvedCount = rowStatus.filter((s) => s === 'solved').length;
  const activeRow = grid.rows[activeRowIdx] ?? null;
  const alreadyCompleted = hasCompletedLearningResource(resource.id);

  const currentIndex = allResources.findIndex((r) => r.id === resource.id);
  const prevRes = currentIndex > 0 ? allResources[currentIndex - 1] : null;
  const nextRes =
    currentIndex >= 0 && currentIndex < allResources.length - 1
      ? allResources[currentIndex + 1]
      : null;

  const canLaunchLinkedPractice =
    !isAdminPreview &&
    Boolean(linkedPractice) &&
    (linkedPractice?.questionCount ?? 0) > 0 &&
    Boolean(onLaunchLinkedPractice);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Game Ô chữ: ${resource.title}`}
      className="fixed inset-0 z-[60] h-[100dvh] bg-[#F8FAFC] flex flex-col"
    >
      {/* Compact Single-Row Dark Top HUD Toolbar */}
      <header className="shrink-0 bg-slate-900 border-b border-slate-800 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              onClose();
            }}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{backLabel}</span>
          </button>

          <h2 className="font-display text-xs sm:text-sm md:text-base font-extrabold text-white truncate">
            {cleanCrosswordDisplayTitle(resource.title)}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Compact mobile + desktop progress & active timer */}
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 tabular-nums whitespace-nowrap">
            <span>
              <span className="hidden sm:inline">Đã giải </span>
              {solvedCount}/{grid.rows.length}
              <span className="hidden sm:inline"> hàng</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300" title="Thời gian giải">
              <Timer className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {formatDurationMMSS(elapsedSeconds)}
            </span>
            <span className="hidden md:inline text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline text-amber-300">
              +{resource.xpReward} XP{resource.starReward > 0 ? ` / +${resource.starReward} Sao` : ''}
            </span>
          </span>

          {alreadyCompleted && !justAwarded && !isAdminPreview && (
            <span className="hidden xl:inline-flex items-center gap-1 text-xs font-bold text-emerald-300 whitespace-nowrap">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Đã nhận thưởng</span>
            </span>
          )}

          {isAdminPreview && (
            <span className="text-xs font-semibold text-amber-300 whitespace-nowrap">
              Chơi thử (Admin)
            </span>
          )}

          {!isAdminPreview && (
            <button
              type="button"
              onClick={() => {
                audioManager.play('click');
                const nextSaved = toggleBookmarkedLearningResource(resource.id);
                setIsBookmarked(nextSaved);
              }}
              aria-label={isBookmarked ? 'Bỏ lưu ô chữ' : 'Lưu ô chữ để chơi lại'}
              aria-pressed={isBookmarked}
              title={isBookmarked ? 'Đã lưu — bấm để bỏ lưu' : 'Lưu vào danh sách xem nhanh'}
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                isBookmarked
                  ? 'bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 border border-amber-400/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}

          {onSelectResource && (prevRes || nextRes) && (
            <div className="flex items-center gap-1 border-l border-slate-700 pl-1.5 sm:pl-2">
              <button
                type="button"
                disabled={!prevRes}
                onClick={() => {
                  if (!prevRes) return;
                  audioManager.play('click');
                  onSelectResource(prevRes);
                }}
                aria-label="Mục trước"
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={!nextRes}
                onClick={() => {
                  if (!nextRes) return;
                  audioManager.play('click');
                  onSelectResource(nextRes);
                }}
                aria-label="Mục tiếp theo"
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed text-slate-100 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              audioManager.play('click');
              resetBoard(true);
            }}
            title="Chơi lại từ đầu"
            className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Chơi lại</span>
          </button>
        </div>
      </header>

      {/* Main Two-Zone Interactive Crossword Workspace */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-4 lg:py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Stage (8 cols on desktop): Full-Fit Interactive Crossword Grid */}
          <div className="lg:col-span-8 space-y-4">
            {/* Victory Celebration Banner */}
            {victory && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-extrabold text-emerald-950">
                      Chúc mừng! Em đã hoàn thành bảng Ô chữ!
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold text-emerald-900 tabular-nums">
                      {payload?.hasVerticalKeyword && (
                        <span>
                          Từ khóa:{' '}
                          <strong className="font-extrabold">
                            {payload.verticalKeyword
                              ? strictAccents
                                ? payload.verticalKeyword.trim().toUpperCase()
                                : stripVietnameseAccents(payload.verticalKeyword.trim())
                              : grid.extractedKeywordDisplay}
                          </strong>
                        </span>
                      )}
                      {payload?.hasVerticalKeyword && <span aria-hidden="true">·</span>}
                      <span>
                        Đúng {grid.rows.length}/{grid.rows.length} hàng
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Timer className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        {formatDurationMMSS(elapsedSeconds)}
                        {bestTimeResult?.isNewBest && (
                          <strong className="text-amber-800 font-extrabold ml-0.5">
                            (Kỷ lục mới!)
                          </strong>
                        )}
                      </span>
                      {!bestTimeResult?.isNewBest && getCrosswordBestTime(resource.id) !== null && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            Kỷ lục: {formatDurationMMSS(getCrosswordBestTime(resource.id) ?? elapsedSeconds)}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>
                        {hintsUsed === 0 ? 'Tự giải không cần gợi ý' : `Đã dùng ${hintsUsed} gợi ý`}
                      </span>
                      {justAwarded && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-extrabold text-amber-800">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />+{justAwarded.xp} XP
                            {justAwarded.stars > 0 ? ` +${justAwarded.stars} Sao` : ''}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {canLaunchLinkedPractice && linkedPractice && onLaunchLinkedPractice && (
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.play('portal');
                        onLaunchLinkedPractice(linkedPractice.lessonId);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer"
                    >
                      <BookOpenCheck className="w-4 h-4 shrink-0" />
                      <span>Làm bài tập SGK</span>
                    </button>
                  )}
                  {nextRes && onSelectResource && (
                    <button
                      type="button"
                      onClick={() => {
                        audioManager.play('portal');
                        onSelectResource(nextRes);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer"
                    >
                      <span>Ô chữ tiếp theo</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      audioManager.play('click');
                      resetBoard(true);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-emerald-400 bg-white hover:bg-emerald-100 text-emerald-900 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>Chơi lại</span>
                  </button>
                </div>
              </div>
            )}

            {/* Mobile & Tablet Active Clue + Quick Full-Word Input Deck (< lg) */}
            {activeRow && !victory && (
              <div className="lg:hidden rounded-2xl bg-white border border-sky-200 p-3.5 sm:p-4 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={activeRowIdx <= 0}
                    onClick={() => selectActiveRow(activeRowIdx - 1)}
                    aria-label="Hàng trước"
                    className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed text-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="min-w-0 text-center tabular-nums">
                    <p className="text-xs font-extrabold text-sky-700 leading-tight">
                      Hàng {activeRowIdx + 1}/{grid.rows.length} · {activeRow.displayLetters.length} chữ cái
                    </p>
                    {rowStatus[activeRowIdx] === 'solved' && (
                      <p className="text-[11px] font-bold text-emerald-700">
                        Đã giải: {activeRow.displayAnswer}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={activeRowIdx >= grid.rows.length - 1}
                    onClick={() => selectActiveRow(activeRowIdx + 1)}
                    aria-label="Hàng tiếp theo"
                    className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed text-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm font-bold text-slate-950 leading-snug">
                  {activeRow.clue}
                </p>

                {rowStatus[activeRowIdx] === 'solved' ? (
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Hàng này đã hoàn thành</span>
                    </span>
                    {(() => {
                      const nextUnsolved = rowStatus.findIndex(
                        (st, idx) => idx > activeRowIdx && st !== 'solved',
                      );
                      const fallbackUnsolved = rowStatus.findIndex((st) => st !== 'solved');
                      const target = nextUnsolved >= 0 ? nextUnsolved : fallbackUnsolved;
                      if (target < 0) return null;
                      return (
                        <button
                          type="button"
                          onClick={() => selectActiveRow(target)}
                          className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer"
                        >
                          <span>Sang hàng {target + 1}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <form onSubmit={handleQuickWordSubmit} className="flex items-center gap-2">
                      <div className="relative flex-1 min-w-0">
                        <input
                          ref={quickInputRef}
                          type="text"
                          autoComplete="off"
                          autoCorrect="off"
                          spellCheck={false}
                          value={quickWordInput}
                          onChange={(e) => handleQuickWordChange(e.target.value)}
                          placeholder={
                            strictAccents
                              ? `Gõ cả từ hàng ${activeRowIdx + 1} (có dấu)...`
                              : `Gõ cả từ hàng ${activeRowIdx + 1}...`
                          }
                          aria-label={`Nhập nhanh đáp án hàng ${activeRowIdx + 1}`}
                          className="w-full min-h-[44px] pl-3 pr-12 py-2 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-sm font-extrabold uppercase tracking-wide text-slate-950 placeholder:normal-case placeholder:tracking-normal placeholder:font-normal focus:outline-none focus:border-sky-600"
                        />
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400 tabular-nums pointer-events-none">
                          {extractCrosswordLetters(quickWordInput).length}/
                          {activeRow.displayLetters.length}
                        </span>
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-1 min-h-[44px] px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Check className="w-4 h-4 shrink-0" />
                        <span>Kiểm tra</span>
                      </button>
                    </form>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRevealHint}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-extrabold whitespace-nowrap cursor-pointer"
                      >
                        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>Gợi ý 1 chữ</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleClearActiveRow}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold whitespace-nowrap cursor-pointer"
                      >
                        <Eraser className="w-3.5 h-3.5 shrink-0" />
                        <span>Xóa hàng</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Crossword Board Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="space-y-0.5">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-950">
                    Bảng Ô chữ tương tác
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {strictAccents
                      ? 'Bấm vào một ô để gõ chữ cái có dấu chính xác · Bấm Enter để kiểm tra hàng.'
                      : 'Bấm vào một ô để gõ chữ cái viết hoa không dấu · Bấm Enter để kiểm tra hàng.'}
                  </p>
                </div>

                {payload?.hasVerticalKeyword && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 whitespace-nowrap">
                    <KeyRound className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Cột màu vàng là Từ khóa hàng dọc</span>
                  </div>
                )}
              </div>

              {grid.rows.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  Bảng ô chữ này chưa có dữ liệu hàng ngang.
                </div>
              ) : (
                <div
                  ref={boardContainerRef}
                  className={`w-full pb-1 ${needsHorizontalFallback ? 'overflow-x-auto' : 'overflow-x-hidden'}`}
                >
                  <div className={`flex flex-col ${boardSizeTier.stackGapClass} w-fit mx-auto`}>
                    {/* Optional Golden Column Header Indicator */}
                    {grid.keywordCol >= 0 && (
                      <div className={`flex items-center ${boardSizeTier.rowGapClass}`}>
                        <div className={`${boardSizeTier.badgeClass} shrink-0`} aria-hidden="true" />
                        {Array.from({ length: grid.totalCols }).map((_, colIdx) => (
                          <div
                            key={`hdr_${colIdx}`}
                            className={`${boardSizeTier.headerCellClass} flex items-center justify-center shrink-0`}
                          >
                            {colIdx === grid.keywordCol ? (
                              <span
                                title="Cột Từ khóa hàng dọc"
                                className={`inline-flex items-center justify-center ${boardSizeTier.starWrapClass} bg-amber-400 text-slate-950`}
                              >
                                <Star className={`${boardSizeTier.starIconClass} fill-slate-950`} />
                              </span>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Crossword Rows */}
                    {grid.rows.map((row, rIdx) => {
                      const status = rowStatus[rIdx] ?? 'idle';
                      const isRowActive = activeRowIdx === rIdx;
                      const rowLetters = answers[rIdx] ?? [];

                      return (
                        <div key={row.id} className={`flex items-center ${boardSizeTier.rowGapClass}`}>
                          {/* Row Number Selector */}
                          <button
                            type="button"
                            onClick={() => focusCell(rIdx, 0)}
                            aria-label={`Chọn hàng số ${rIdx + 1}`}
                            className={`${boardSizeTier.badgeClass} font-mono font-extrabold flex items-center justify-center shrink-0 tabular-nums cursor-pointer transition-colors ${
                              status === 'solved'
                                ? 'bg-emerald-600 text-white'
                                : isRowActive
                                  ? 'bg-sky-600 text-white'
                                  : status === 'wrong'
                                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {status === 'solved' ? (
                              <Check className={boardSizeTier.checkIconClass} />
                            ) : (
                              rIdx + 1
                            )}
                          </button>

                          {/* Leading Empty Spacer Cells */}
                          {Array.from({ length: row.startCol }).map((_, spacerIdx) => (
                            <div
                              key={`sp_${rIdx}_${spacerIdx}`}
                              className={`${boardSizeTier.spacerClass} shrink-0`}
                              aria-hidden="true"
                            />
                          ))}

                          {/* Interactive Letter Cells */}
                          {row.displayLetters.map((expectedChar, cIdx) => {
                            const isKeywordCell =
                              payload?.hasVerticalKeyword && cIdx === row.keywordIndex;
                            const val = rowLetters[cIdx] ?? '';
                            const isSolved = status === 'solved';
                            const isCellWrong =
                              status === 'wrong' &&
                              (!val || !isCellLetterMatch(val, expectedChar, strictAccents));
                            const isFocused = isRowActive && activeCellIdx === cIdx;

                            let cellClass =
                              'bg-white border-slate-300 text-slate-950 focus:border-sky-600 focus:ring-2 focus:ring-sky-200';
                            if (isSolved) {
                              cellClass = isKeywordCell
                                ? 'bg-amber-300 border-amber-500 text-slate-950'
                                : 'bg-emerald-50 border-emerald-400 text-emerald-950';
                            } else if (isCellWrong) {
                              cellClass =
                                'bg-rose-50 border-rose-400 text-rose-900 focus:border-rose-600 focus:ring-2 focus:ring-rose-200';
                            } else if (isKeywordCell) {
                              cellClass = isFocused
                                ? 'bg-amber-100 border-amber-600 text-slate-950 ring-2 ring-amber-300'
                                : 'bg-amber-50 border-amber-400 text-slate-950';
                            } else if (isRowActive) {
                              cellClass = isFocused
                                ? 'bg-sky-50 border-sky-600 text-slate-950 ring-2 ring-sky-200'
                                : 'bg-sky-50/40 border-sky-300 text-slate-950';
                            }

                            return (
                              <input
                                key={`${rIdx}_${cIdx}`}
                                ref={(el) => {
                                  inputRefs.current[`${rIdx}_${cIdx}`] = el;
                                }}
                                type="text"
                                inputMode="text"
                                autoComplete="off"
                                autoCorrect="off"
                                spellCheck={false}
                                aria-label={`Hàng ${rIdx + 1}, ô số ${cIdx + 1}${isKeywordCell ? ' (chữ cái từ khóa hàng dọc)' : ''}`}
                                value={val}
                                readOnly={isSolved}
                                onFocus={() => {
                                  setActiveRowIdx(rIdx);
                                  setActiveCellIdx(cIdx);
                                }}
                                onCompositionStart={() => {
                                  isComposingRef.current = true;
                                }}
                                onCompositionEnd={(e) => {
                                  isComposingRef.current = false;
                                  applyCellLetter(rIdx, cIdx, e.currentTarget.value, true);
                                }}
                                onChange={(e) => {
                                  const raw = e.target.value;
                                  if (isComposingRef.current) {
                                    // Preserve IME composition in cell until user finishes diacritic key
                                    setAnswers((prev) =>
                                      prev.map((arr, idx) => {
                                        if (idx !== rIdx) return arr;
                                        const copy = [...arr];
                                        copy[cIdx] = raw.slice(-2).toUpperCase();
                                        return copy;
                                      }),
                                    );
                                    return;
                                  }
                                  applyCellLetter(rIdx, cIdx, raw, true);
                                }}
                                onKeyDown={(e) => handleCellKeyDown(e, rIdx, cIdx)}
                                className={`${boardSizeTier.cellClass} text-center font-display font-extrabold uppercase shrink-0 outline-none transition-colors ${cellClass}`}
                              />
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Inline Feedback Line + Check All Button */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  {feedbackMessage ? (
                    <p
                      role="status"
                      className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug"
                    >
                      {feedbackMessage}
                    </p>
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-500">
                      Mẹo: Hoàn thành toàn bộ hàng ngang hoặc giải đúng Từ khóa hàng dọc để nhận thưởng XP.
                    </p>
                  )}
                </div>

                {!victory && (
                  <button
                    type="button"
                    onClick={handleCheckAll}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors shrink-0"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Kiểm tra toàn bộ</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Deck (4 cols on desktop): Active Clue Spotlight + Keyword Guess + Clues List */}
          <div className="lg:col-span-4 space-y-4">
            {/* Active Row Spotlight Card (Desktop lg+; mobile uses the compact Quick-Type deck above the grid) */}
            {activeRow && (
              <div className="hidden lg:block rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-600 tabular-nums">
                  <span className="text-sky-700 font-extrabold">
                    Đang chọn Hàng ngang số {activeRowIdx + 1}
                  </span>
                  <span>{activeRow.displayLetters.length} chữ cái</span>
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-950 leading-relaxed">
                  {activeRow.clue}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={rowStatus[activeRowIdx] === 'solved'}
                    onClick={() => checkSingleRow(activeRowIdx)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Kiểm tra hàng {activeRowIdx + 1}</span>
                  </button>

                  <button
                    type="button"
                    disabled={rowStatus[activeRowIdx] === 'solved'}
                    onClick={handleRevealHint}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed text-amber-900 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Gợi ý 1 chữ</span>
                  </button>

                  <button
                    type="button"
                    disabled={rowStatus[activeRowIdx] === 'solved'}
                    onClick={handleClearActiveRow}
                    title="Xóa toàn bộ chữ đã nhập ở hàng hiện tại"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Eraser className="w-3.5 h-3.5 shrink-0" />
                    <span>Xóa hàng</span>
                  </button>
                </div>
              </div>
            )}

            {/* Optional Vertical Keyword Quick-Solve Box */}
            {payload?.hasVerticalKeyword && !victory && (
              <form
                onSubmit={handleCheckVerticalKeyword}
                className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-amber-950">
                  <KeyRound className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Đoán nhanh Từ khóa hàng dọc</span>
                </div>
                {payload.keywordHint && (
                  <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
                    Gợi ý: {payload.keywordHint}
                  </p>
                )}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={keywordGuess}
                    onChange={(e) => {
                      setKeywordGuess(e.target.value);
                      if (keywordStatus === 'wrong') setKeywordStatus('idle');
                    }}
                    placeholder="Gõ từ khóa hàng dọc..."
                    className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-amber-300 bg-white text-sm font-bold text-slate-900 uppercase placeholder:normal-case placeholder:font-normal focus:outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold whitespace-nowrap cursor-pointer transition-colors shrink-0"
                  >
                    Trả lời
                  </button>
                </div>
                {keywordStatus === 'wrong' && (
                  <p className="text-xs font-semibold text-rose-700 flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Chưa đúng rồi, em giải thêm hàng ngang nhé!</span>
                  </p>
                )}
              </form>
            )}

            {/* Complete Clues List */}
            <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-950">
                  Danh sách câu hỏi hàng ngang
                </h3>
                <span className="text-xs font-bold text-slate-500 tabular-nums">
                  {solvedCount}/{grid.rows.length} xong
                </span>
              </div>

              <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
                {grid.rows.map((row, rIdx) => {
                  const st = rowStatus[rIdx] ?? 'idle';
                  const isActive = activeRowIdx === rIdx;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => focusCell(rIdx, 0)}
                      className={`w-full text-left rounded-xl px-3 py-2.5 border transition-colors flex items-start gap-2.5 cursor-pointer ${
                        st === 'solved'
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                          : isActive
                            ? 'bg-sky-50 border-sky-300 text-slate-950'
                            : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                          st === 'solved'
                            ? 'bg-emerald-600 text-white'
                            : isActive
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {st === 'solved' ? <Check className="w-3.5 h-3.5" /> : rIdx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-semibold leading-snug">{row.clue}</p>
                        <div className="flex items-center gap-2 text-[11px] font-semibold mt-0.5 tabular-nums text-slate-500">
                          <span>{row.displayLetters.length} chữ cái</span>
                          <span aria-hidden="true">·</span>
                          {st === 'solved' ? (
                            <span className="text-emerald-700 font-bold">
                              Đã giải: {row.displayAnswer}
                            </span>
                          ) : st === 'wrong' ? (
                            <span className="text-rose-700 font-bold">Cần kiểm tra lại</span>
                          ) : (
                            <span>Chưa giải</span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
