import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  GripVertical,
  RotateCcw,
  Link2,
  Unlink,
  ZoomIn,
  EyeOff,
} from 'lucide-react';
import { ImageZoomModal } from './ImageZoomModal';
import {
  ConvenientCalcAnswer,
  ConvenientCalcStep,
  DragDropAnswer,
  EssayAnswer,
  GradedRubricItem,
  MatchingPairsAnswer,
  MultiPartChoiceAnswer,
  MultipleChoiceAnswer,
  Question,
  QuestionGradeResult,
  SentenceOrderAnswer,
  UserAnswer,
  VerticalMathAnswer,
  WordProblemAnswer,
} from '../../types/curriculum';
import {
  buildSentenceFromIndices,
  isFreeFormConvenientCalc,
} from '../../utils/gradingEngine';
import { VerticalMathDisplay } from './VerticalMathDisplay';
import { MultiPartEssayWorkspace } from './MultiPartEssayWorkspace';
import { VietnameseSentenceSplitWorkspace } from './VietnameseSentenceSplitWorkspace';
import { VietnameseTrangNguSelectWorkspace } from './VietnameseTrangNguSelectWorkspace';
import { VietnameseInlineBlankField } from './VietnameseInlineBlankField';
import { VietnameseInlinePassageMatch } from './VietnameseInlinePassageMatch';
import { extractEssaySubparts } from '../../utils/essaySubparts';
import {
  getVietnameseInlineBlankSpec,
  getVietnamesePassageMatchBlankSpec,
} from '../../utils/inlinePassageBlanks';
import {
  getVietnameseSentenceSplitSpec,
  getVietnameseTrangNguSelectSpec,
} from '../../utils/vietnameseEssayUX';
import {
  hasInlineLetterBlanks,
  hasInlineRichFormatting,
  isGenericImagePairLabel,
  normalizeInlineBlankExpression,
  parseWordBoxExpression,
} from '../../utils/questionDisplay';
import { MathText } from './MathText';
import { hasMathFraction, isMathSubject } from '../../utils/mathFormat';

/**
 * Splits multi-part expressions (e.g. "a) ... | b) ..." or "a) ...\nb) ...")
 * into separate lines so sub-questions a), b), c), d) never share the same row.
 * Leaves single-line "Word box: ... | ..." / "Word bank: ... | ..." intact.
 */
function splitSubPartLines(raw: string): string[] {
  if (parseWordBoxExpression(raw)) {
    return [raw.trim()];
  }
  const normalized = raw
    .replace(/\s*\|\s*/g, '\n')
    .replace(/\s+(?=[b-g]\)\s)/g, (match, offset, full) => {
      // Only break before b)/c)/d)/e)/g) when an earlier a) exists in the string
      return /\ba\)\s/.test(full.slice(0, offset)) ? '\n' : match;
    });
  return normalized
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

interface QuestionRendererProps {
  question: Question;
  answer?: UserAnswer;
  optionOrder?: string[];
  isChecked: boolean;
  gradeResult?: QuestionGradeResult;
  showPoints?: boolean;
  textScale?: 'normal' | 'large';
  eliminatedOptionIds?: string[];
  onToggleEliminateOption?: (optionId: string) => void;
  onChangeAnswer: (next: UserAnswer) => void;
  onZoomImage?: (imageUrl: string, caption?: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

const PAIR_BADGE_COLORS = [
  'bg-indigo-600 text-white border-indigo-700',
  'bg-emerald-600 text-white border-emerald-700',
  'bg-amber-500 text-white border-amber-600',
  'bg-rose-600 text-white border-rose-700',
  'bg-sky-600 text-white border-sky-700',
  'bg-violet-600 text-white border-violet-700',
];

function deterministicShuffleIds(ids: string[], seedStr: string): string[] {
  const arr = [...ids];
  let seed = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed ^= seedStr.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Avoid identical order when there are at least 2 items
  if (arr.length > 1 && arr.every((id, i) => id === ids[i])) {
    const first = arr.shift();
    if (first !== undefined) arr.push(first);
  }
  return arr;
}

interface InlineWordToken {
  kind: 'text' | 'blank';
  text?: string;
  blankIndex?: number;
}

function renderUnderlinedOptionText(
  text: string,
  inverted = false,
): React.ReactNode {
  if (!/<(?:u|b|strong)>/i.test(text)) return text;
  const segments = text.split(/(<(?:u|b|strong)>.*?<\/(?:u|b|strong)>)/gi);
  return segments.map((seg, idx) => {
    const match = seg.match(/^<(u|b|strong)>(.*?)<\/\1>$/i);
    if (match) {
      return (
        <span
          key={idx}
          className={
            inverted
              ? 'underline decoration-2 decoration-white underline-offset-4 font-extrabold text-white'
              : 'underline decoration-2 decoration-sky-700 underline-offset-4 font-extrabold text-sky-900'
          }
        >
          {match[2]}
        </span>
      );
    }
    return <React.Fragment key={idx}>{seg}</React.Fragment>;
  });
}

function parseInlineLetterWords(expression: string): {
  words: InlineWordToken[][];
  totalBlanks: number;
  isAllUppercase: boolean;
} {
  const rawWords = expression.trim().split(/\s+/).filter(Boolean);
  let blankCursor = 0;
  const words: InlineWordToken[][] = rawWords.map((word) => {
    const parts = word.split(/(__)/g);
    const tokens: InlineWordToken[] = [];
    for (const part of parts) {
      if (!part) continue;
      if (part === '__') {
        tokens.push({ kind: 'blank', blankIndex: blankCursor });
        blankCursor += 1;
      } else {
        tokens.push({ kind: 'text', text: part });
      }
    }
    return tokens;
  });
  const fixedLetters = expression.replace(/[^A-Za-z]/g, '');
  const isAllUppercase =
    fixedLetters.length > 0 && fixedLetters === fixedLetters.toUpperCase();
  return { words, totalBlanks: blankCursor, isAllUppercase };
}

function extractExpectedBlankLetters(
  expression: string,
  targetText: string,
): string[] {
  const normExpr = expression.replace(/\s+/g, '');
  const normTarget = targetText.replace(/\s+/g, '');
  const lowerTarget = normTarget.toLowerCase();
  const rawTokens = normExpr.split(/(__)/g);
  const blanks: string[] = [];
  let pos = 0;
  let i = 0;

  while (i < rawTokens.length) {
    const tok = rawTokens[i];
    if (tok === '__') {
      // Count consecutive blanks separated only by empty strings
      let count = 1;
      let j = i + 1;
      while (j < rawTokens.length) {
        if (rawTokens[j] === '') {
          j += 1;
        } else if (rawTokens[j] === '__') {
          count += 1;
          j += 1;
        } else {
          break;
        }
      }
      const nextLit = j < rawTokens.length ? rawTokens[j] : '';
      let endIdx = normTarget.length;
      if (nextLit) {
        const found = lowerTarget.indexOf(nextLit.toLowerCase(), pos + count);
        if (found !== -1) {
          endIdx = found;
        } else {
          const fallback = lowerTarget.indexOf(nextLit.toLowerCase(), pos);
          if (fallback !== -1) endIdx = fallback;
        }
      }
      const segment = normTarget.slice(pos, endIdx);
      for (let b = 0; b < count; b += 1) {
        if (b < count - 1) {
          blanks.push(segment[b] ?? '');
        } else {
          blanks.push(segment.slice(b) || '');
        }
      }
      pos = endIdx;
      i = j;
    } else if (tok.length > 0) {
      const idx = lowerTarget.indexOf(tok.toLowerCase(), pos);
      pos = idx !== -1 ? idx + tok.length : pos + tok.length;
      i += 1;
    } else {
      i += 1;
    }
  }
  return blanks;
}

interface InlineLetterBlankFieldProps {
  questionId: string;
  expression: string;
  step: {
    id: string;
    label: string;
    displayAnswer: string;
  };
  current: ConvenientCalcAnswer;
  isChecked: boolean;
  isEnglish?: boolean;
  gradeResult?: QuestionGradeResult;
  onChangeAnswer: (next: UserAnswer) => void;
}

interface MistakeCorrectionStepCardProps {
  step: ConvenientCalcStep;
  value: string;
  disabled: boolean;
  isChecked: boolean;
  isEnglish?: boolean;
  gradedItem?: GradedRubricItem;
  onChange: (nextVal: string) => void;
}

function cleanWordToken(tok: string): string {
  return tok.replace(/^[.,!?;:"'()[\]–—-]+|[.,!?;:"'()[\]–—-]+$/g, '');
}

const MistakeCorrectionStepCard: React.FC<MistakeCorrectionStepCardProps> = ({
  step,
  value,
  disabled,
  isChecked,
  isEnglish = false,
  gradedItem,
  onChange,
}) => {
  // Strip any legacy spoiler suffix like `→ Sửa "are" thành:` so students find the mistake themselves
  const { numberPrefix, tokens } = useMemo(() => {
    const cleanedLabel = step.label
      .replace(/\s*(?:→|->)\s*Sửa\s+["“']?[^"”']+["”']?\s*thành:?\s*$/i, '')
      .trim();
    const numMatch = cleanedLabel.match(/^(\d+\.)\s+(.*)$/);
    const prefix = numMatch ? numMatch[1] : '';
    const sentenceBody = numMatch ? numMatch[2] : cleanedLabel;
    return {
      numberPrefix: prefix,
      tokens: sentenceBody.split(/\s+/).filter(Boolean),
    };
  }, [step.label]);

  const supportsArrow = useMemo(
    () =>
      step.displayAnswer.includes('->') ||
      step.displayAnswer.includes('→') ||
      step.acceptedAnswers.some((a) => a.includes('->') || a.includes('→')),
    [step.acceptedAnswers, step.displayAnswer],
  );

  // Parse arrow value if already persisted (e.g. "wants -> want")
  const arrowParts = useMemo(() => {
    const match = value.match(/^(.*?)\s*(?:->|→)\s*(.*)$/);
    if (!match) return null;
    return { wrong: match[1].trim(), right: match[2] };
  }, [value]);

  const [pickedTokenIdx, setPickedTokenIdx] = useState<number | null>(() => {
    if (!arrowParts?.wrong) return null;
    const target = arrowParts.wrong.toLowerCase();
    const idx = tokens.findIndex((t) => cleanWordToken(t).toLowerCase() === target);
    return idx >= 0 ? idx : null;
  });

  const activeWrongWord =
    pickedTokenIdx !== null && tokens[pickedTokenIdx]
      ? cleanWordToken(tokens[pickedTokenIdx])
      : arrowParts?.wrong ?? '';

  const rightInputValue = arrowParts ? arrowParts.right : value;

  const commitChange = (nextWrong: string, nextRight: string) => {
    const trimmedRight = nextRight;
    if (supportsArrow && nextWrong && trimmedRight.trim()) {
      onChange(`${nextWrong} -> ${trimmedRight.trim()}`);
    } else {
      onChange(trimmedRight);
    }
  };

  const handleToggleToken = (idx: number, rawTok: string) => {
    if (disabled) return;
    const clean = cleanWordToken(rawTok);
    if (!clean) return;
    if (pickedTokenIdx === idx) {
      setPickedTokenIdx(null);
      commitChange('', rightInputValue);
    } else {
      setPickedTokenIdx(idx);
      commitChange(clean, rightInputValue);
    }
  };

  return (
    <div
      className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 transition-colors ${
        isChecked
          ? gradedItem?.isCorrect
            ? 'bg-emerald-50/80 border-emerald-400'
            : 'bg-rose-50/80 border-rose-400'
          : 'bg-white border-slate-300'
      }`}
    >
      {/* Clickable sentence words */}
      <div className="flex flex-wrap items-center gap-1.5">
        {numberPrefix && (
          <span className="font-mono text-sm font-extrabold text-slate-500 mr-1 tabular-nums">
            {numberPrefix}
          </span>
        )}
        {tokens.map((tok, idx) => {
          const clean = cleanWordToken(tok);
          const isPunctOnly = !clean;
          if (isPunctOnly) {
            return (
              <span key={idx} className="text-base font-bold text-slate-500 px-0.5">
                {tok}
              </span>
            );
          }
          const isSelected =
            pickedTokenIdx === idx ||
            (pickedTokenIdx === null &&
              Boolean(arrowParts?.wrong) &&
              clean.toLowerCase() === arrowParts!.wrong.toLowerCase());
          return (
            <button
              key={idx}
              type="button"
              disabled={disabled}
              onClick={() => handleToggleToken(idx, tok)}
              className={`px-2.5 py-1 rounded-lg border text-sm sm:text-base font-bold transition-all cursor-pointer disabled:cursor-default ${
                isSelected
                  ? 'bg-rose-100 border-rose-500 text-rose-800 underline decoration-rose-600 decoration-wavy decoration-2 underline-offset-4'
                  : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-rose-400 hover:bg-rose-50/60'
              }`}
            >
              {tok}
            </button>
          );
        })}
      </div>

      {/* Replacement input bar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 shrink-0">
          {activeWrongWord ? (
            <>
              <span className="text-rose-700 line-through decoration-rose-500 decoration-2">
                {activeWrongWord}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                →
              </span>
              <span>{isEnglish ? 'Correct to:' : 'Sửa thành:'}</span>
            </>
          ) : (
            <label htmlFor={`cc_${step.id}`}>
              {isEnglish ? 'Correct to:' : 'Sửa thành:'}
            </label>
          )}
        </div>
        <input
          id={`cc_${step.id}`}
          type="text"
          disabled={disabled}
          value={rightInputValue}
          onChange={(e) => commitChange(activeWrongWord, e.target.value)}
          placeholder={isEnglish ? 'Type the correct word...' : 'Nhập từ sửa đúng...'}
          className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border-2 border-slate-300 bg-white text-sm sm:text-base font-semibold text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 font-sans"
        />
      </div>

      {isChecked && gradedItem && (
        <p className="text-sm font-medium text-slate-800">
          {isEnglish ? 'Correct answer:' : 'Đáp án chuẩn:'}{' '}
          <span className="font-bold text-emerald-800 font-sans">
            {step.displayAnswer}
          </span>
        </p>
      )}
    </div>
  );
};

const InlineLetterBlankField: React.FC<InlineLetterBlankFieldProps> = ({
  questionId,
  expression,
  step,
  current,
  isChecked,
  isEnglish = false,
  gradeResult,
  onChangeAnswer,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { words, totalBlanks, isAllUppercase } = useMemo(
    () => parseInlineLetterWords(expression),
    [expression],
  );
  const expectedLetters = useMemo(
    () => extractExpectedBlankLetters(expression, step.displayAnswer),
    [expression, step.displayAnswer],
  );

  // Read current per-blank values (with graceful fallback for older saved drafts)
  const hasPerBlankKeys = useMemo(() => {
    for (let i = 0; i < totalBlanks; i += 1) {
      if (current.stepValues[`${step.id}__b${i}`] !== undefined) return true;
    }
    return false;
  }, [current.stepValues, step.id, totalBlanks]);

  const fallbackLetters = useMemo(() => {
    if (hasPerBlankKeys) return [];
    const saved = (current.stepValues[step.id] ?? '').trim();
    if (!saved) return [];
    return extractExpectedBlankLetters(expression, saved);
  }, [current.stepValues, expression, hasPerBlankKeys, step.id]);

  const blankValues = useMemo(() => {
    const arr: string[] = [];
    for (let i = 0; i < totalBlanks; i += 1) {
      const val = hasPerBlankKeys
        ? (current.stepValues[`${step.id}__b${i}`] ?? '')
        : (fallbackLetters[i] ?? '');
      arr.push(val);
    }
    return arr;
  }, [current.stepValues, fallbackLetters, hasPerBlankKeys, step.id, totalBlanks]);

  const commitBlanks = (nextBlanks: string[]) => {
    const nextStepValues: Record<string, string> = { ...current.stepValues };
    nextBlanks.forEach((ch, idx) => {
      nextStepValues[`${step.id}__b${idx}`] = ch;
    });
    const hasAnyChar = nextBlanks.some((ch) => ch.trim().length > 0);
    if (!hasAnyChar) {
      nextStepValues[step.id] = '';
    } else {
      const builtWords = words.map((tokens) =>
        tokens
          .map((tok) =>
            tok.kind === 'blank'
              ? (nextBlanks[tok.blankIndex!]?.trim() || '_')
              : (tok.text ?? ''),
          )
          .join(''),
      );
      nextStepValues[step.id] = builtWords.join(' ');
    }
    onChangeAnswer({
      kind: 'convenient_calc',
      stepValues: nextStepValues,
      freeText: current.freeText,
    });
  };

  const handleBlankChange = (blankIndex: number, rawVal: string) => {
    if (isChecked) return;
    const cleaned = rawVal.replace(/\s+/g, '');
    const normalized = isAllUppercase ? cleaned.toUpperCase() : cleaned;
    const next = [...blankValues];

    if (!normalized) {
      next[blankIndex] = '';
      commitBlanks(next);
      return;
    }

    if (normalized.length === 1) {
      next[blankIndex] = normalized;
      commitBlanks(next);
      if (blankIndex + 1 < totalBlanks) {
        inputRefs.current[blankIndex + 1]?.focus();
        inputRefs.current[blankIndex + 1]?.select();
      }
      return;
    }

    // If user typed a replacement char into an already-filled box (2 chars) -> keep the newest char
    const prevVal = blankValues[blankIndex];
    if (normalized.length === 2 && prevVal && normalized.startsWith(prevVal)) {
      next[blankIndex] = normalized[1];
      commitBlanks(next);
      if (blankIndex + 1 < totalBlanks) {
        inputRefs.current[blankIndex + 1]?.focus();
        inputRefs.current[blankIndex + 1]?.select();
      }
      return;
    }
    if (normalized.length === 2 && prevVal && normalized.endsWith(prevVal)) {
      next[blankIndex] = normalized[0];
      commitBlanks(next);
      if (blankIndex + 1 < totalBlanks) {
        inputRefs.current[blankIndex + 1]?.focus();
        inputRefs.current[blankIndex + 1]?.select();
      }
      return;
    }

    // Pasted multiple letters -> fill sequentially across remaining blanks
    let lastFilled = blankIndex;
    for (let k = 0; k < normalized.length && blankIndex + k < totalBlanks; k += 1) {
      next[blankIndex + k] = normalized[k];
      lastFilled = blankIndex + k;
    }
    commitBlanks(next);
    const focusIdx = Math.min(lastFilled + 1, totalBlanks - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleKeyDown = (
    blankIndex: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (isChecked) return;
    if (e.key === 'Backspace' && !blankValues[blankIndex] && blankIndex > 0) {
      e.preventDefault();
      const next = [...blankValues];
      next[blankIndex - 1] = '';
      commitBlanks(next);
      inputRefs.current[blankIndex - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && blankIndex > 0) {
      e.preventDefault();
      inputRefs.current[blankIndex - 1]?.focus();
      inputRefs.current[blankIndex - 1]?.select();
    } else if (e.key === 'ArrowRight' && blankIndex + 1 < totalBlanks) {
      e.preventDefault();
      inputRefs.current[blankIndex + 1]?.focus();
      inputRefs.current[blankIndex + 1]?.select();
    }
  };

  const hasAnyFilled = blankValues.some((v) => v.trim().length > 0);
  const gradedItem = gradeResult?.items.find((it) => it.id === step.id);

  return (
    <div className="space-y-4">
      <div
        className={`relative rounded-2xl border-2 px-4 py-5 sm:px-6 sm:py-6 space-y-4 transition-colors ${
          isChecked
            ? gradedItem?.isCorrect
              ? 'bg-emerald-50/75 border-emerald-400'
              : 'bg-rose-50/70 border-rose-300'
            : 'bg-sky-50/65 border-sky-300'
        }`}
      >
        {!isChecked && hasAnyFilled && (
          <div className="flex justify-end -mb-1">
            <button
              type="button"
              onClick={() => {
                commitBlanks(Array(totalBlanks).fill(''));
                inputRefs.current[0]?.focus();
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isEnglish ? 'Clear' : 'Xóa điền lại'}</span>
            </button>
          </div>
        )}

        {/* Inline Word + Missing Letter Input Boxes */}
        <div className="flex flex-wrap items-start justify-center gap-x-6 sm:gap-x-8 gap-y-5 py-2">
          {words.map((tokens, wordIdx) => (
            <div
              key={`${questionId}_w_${wordIdx}`}
              className="inline-flex items-start gap-1 flex-nowrap"
            >
              {tokens.map((tok, tokIdx) => {
                if (tok.kind === 'text') {
                  return (
                    <span
                      key={`${wordIdx}_t_${tokIdx}`}
                      className="inline-flex items-center h-12 sm:h-14 font-mono text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-wide select-none"
                    >
                      {tok.text}
                    </span>
                  );
                }

                const bIdx = tok.blankIndex!;
                const val = blankValues[bIdx] ?? '';
                const expectedChar = expectedLetters[bIdx] ?? '';
                const isBlankCorrect =
                  val.trim().length > 0 &&
                  expectedChar.length > 0 &&
                  val.trim().toLowerCase() === expectedChar.toLowerCase();

                return (
                  <span
                    key={`${wordIdx}_b_${bIdx}`}
                    className="inline-flex flex-col items-center"
                  >
                    <input
                      ref={(el) => {
                        inputRefs.current[bIdx] = el;
                      }}
                      type="text"
                      inputMode="text"
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize={isAllUppercase ? 'characters' : 'off'}
                      spellCheck={false}
                      disabled={isChecked}
                      aria-label={
                        isEnglish
                          ? `Missing letter ${bIdx + 1}`
                          : `Chữ cái còn thiếu số ${bIdx + 1}`
                      }
                      value={val}
                      placeholder="_"
                      onFocus={(e) => e.currentTarget.select()}
                      onChange={(e) => handleBlankChange(bIdx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(bIdx, e)}
                      className={`w-11 sm:w-14 h-12 sm:h-14 text-center font-mono text-2xl sm:text-3xl font-extrabold rounded-xl border-2 border-b-4 transition-all focus:outline-none ${
                        isChecked
                          ? isBlankCorrect
                            ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                            : 'bg-rose-100 border-rose-500 text-rose-900'
                          : 'bg-white border-sky-400 border-b-sky-600 text-sky-900 placeholder:text-sky-300 shadow-xs focus:border-indigo-600 focus:border-b-indigo-700 focus:ring-2 focus:ring-indigo-300'
                      }`}
                    />
                    {isChecked && !isBlankCorrect && expectedChar && (
                      <span className="mt-1.5 px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-400 font-mono text-xs sm:text-sm font-extrabold text-emerald-900">
                        {expectedChar}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        {isChecked && (
          <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-2 text-base sm:text-lg">
            <span className="font-semibold text-slate-700">
              {isEnglish ? 'Correct answer:' : 'Đáp án chuẩn:'}
            </span>
            <span className="font-mono font-extrabold text-emerald-800 bg-white px-3.5 py-1 rounded-xl border border-emerald-300">
              {step.displayAnswer}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const QuestionRenderer: React.FC<QuestionRendererProps> = ({
  question,
  answer,
  optionOrder,
  isChecked,
  gradeResult,
  showPoints = false,
  textScale = 'normal',
  eliminatedOptionIds,
  onToggleEliminateOption,
  onChangeAnswer,
  onZoomImage,
}) => {
  const [selectedDragItemId, setSelectedDragItemId] = useState<string | null>(null);
  const [selectedMatchLeftId, setSelectedMatchLeftId] = useState<string | null>(null);
  const [localZoom, setLocalZoom] = useState<{ url: string; caption?: string } | null>(null);

  const isMath = isMathSubject(question.subjectId);
  const isEnglish = question.subjectId === 'tieng_anh';
  const renderMath = (text: string, displaySize: 'inline' | 'display' = 'inline') =>
    isMath || hasInlineRichFormatting(text) ? (
      <MathText text={text} displaySize={displaySize} />
    ) : (
      text
    );

  const openZoom = (url: string, caption?: string) => {
    if (onZoomImage) {
      onZoomImage(url, caption);
    } else {
      setLocalZoom({ url, caption });
    }
  };

  const orderedRightPairIds = useMemo(() => {
    if (question.type !== 'matching_pairs') return [];
    if (optionOrder && optionOrder.length === question.pairs.length) {
      return optionOrder;
    }
    if (question.rightOrder && question.rightOrder.length === question.pairs.length) {
      return question.rightOrder;
    }
    return deterministicShuffleIds(
      question.pairs.map((p) => p.id),
      question.id,
    );
  }, [optionOrder, question]);

  // =========================================================================
  // 1. Multiple Choice (supports both text options and picture-choice grids)
  // =========================================================================
  if (question.type === 'multiple_choice') {
    const selectedId =
      answer?.kind === 'multiple_choice' ? answer.selectedOptionId : '';
    const orderedOptions = optionOrder
      ? optionOrder
          .map((id) => question.options.find((o) => o.id === id))
          .filter((o): o is NonNullable<typeof o> => Boolean(o))
      : question.options;
    const hasOptionImages = orderedOptions.some((o) => Boolean(o.imageUrl));

    const eliminatedSet = new Set(eliminatedOptionIds ?? []);
    const canEliminate = !isChecked && Boolean(onToggleEliminateOption);

    return (
      <div
        className={
          hasOptionImages
            ? 'grid grid-cols-1 sm:grid-cols-2 gap-4'
            : 'space-y-3.5'
        }
      >
        {orderedOptions.map((opt, idx) => {
          const isSelected = selectedId === opt.id;
          const isCorrectOption = opt.id === question.correctOptionId;
          const isEliminated = !isChecked && !isSelected && eliminatedSet.has(opt.id);

          let containerStyle =
            'bg-white border-slate-300 hover:border-sky-500 hover:bg-sky-50/60 text-slate-900';
          if (isChecked) {
            if (isCorrectOption) {
              containerStyle =
                'bg-emerald-50 border-emerald-600 text-emerald-950';
            } else if (isSelected && !isCorrectOption) {
              containerStyle = 'bg-rose-50 border-rose-500 text-rose-950';
            } else {
              containerStyle = 'bg-slate-50 border-slate-200 text-slate-600';
            }
          } else if (isSelected) {
            containerStyle = 'bg-sky-50 border-sky-600 text-sky-950 shadow-sm';
          } else if (isEliminated) {
            containerStyle = 'bg-slate-50/90 border-slate-200 text-slate-400 opacity-65 hover:opacity-90';
          }

          return (
            <div
              key={opt.id}
              className={`relative w-full rounded-2xl border-2 transition-all flex items-stretch ${containerStyle}`}
            >
              <button
                type="button"
                disabled={isChecked}
                onClick={() =>
                  onChangeAnswer({
                    kind: 'multiple_choice',
                    selectedOptionId: opt.id,
                  } as MultipleChoiceAnswer)
                }
                className={`flex-1 min-w-0 text-left cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-2xl ${
                  hasOptionImages
                    ? 'p-4 flex flex-col gap-3'
                    : 'min-h-[64px] px-4 sm:px-5 py-4 flex items-center gap-3.5 sm:gap-4'
                }`}
              >
                {opt.imageUrl && (
                  <div className="relative w-full h-44 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-2">
                    <img
                      src={opt.imageUrl}
                      alt={
                        opt.text ||
                        `${isEnglish ? 'Option' : 'Phương án'} ${OPTION_LETTERS[idx] ?? idx + 1}`
                      }
                      referrerPolicy="no-referrer"
                      className={`max-h-full max-w-full object-contain rounded-lg transition-opacity ${
                        isEliminated ? 'opacity-45 grayscale' : ''
                      }`}
                    />
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        openZoom(
                          opt.imageUrl!,
                          opt.text ||
                            `${isEnglish ? 'Option' : 'Phương án'} ${OPTION_LETTERS[idx] ?? idx + 1}`,
                        );
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          openZoom(
                            opt.imageUrl!,
                            opt.text ||
                              `${isEnglish ? 'Option' : 'Phương án'} ${OPTION_LETTERS[idx] ?? idx + 1}`,
                          );
                        }
                      }}
                      title="Phóng to hình"
                      aria-label="Phóng to hình"
                      className="absolute bottom-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-900/65 hover:bg-sky-600 text-white cursor-zoom-in transition-colors shadow-xs"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                )}
                <div className="w-full flex items-center gap-3.5">
                  <span
                    className={`w-11 h-11 rounded-xl font-mono text-base sm:text-lg font-extrabold flex items-center justify-center shrink-0 ${
                      isChecked && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : isChecked && isSelected && !isCorrectOption
                          ? 'bg-rose-600 text-white'
                          : isSelected
                            ? 'bg-sky-600 text-white'
                            : isEliminated
                              ? 'bg-slate-200/80 text-slate-400 border border-slate-300 line-through'
                              : 'bg-slate-100 text-slate-900 border border-slate-300'
                    }`}
                  >
                    {OPTION_LETTERS[idx] ?? idx + 1}
                  </span>
                  <span
                    className={`flex-1 font-semibold ${
                      textScale === 'large'
                        ? 'text-lg sm:text-[21px]'
                        : 'text-base sm:text-[19px]'
                    } ${
                      isMath && hasMathFraction(opt.text) ? 'leading-[1.95]' : 'leading-relaxed'
                    } ${isEliminated ? 'line-through decoration-2 decoration-slate-400' : ''}`}
                  >
                    {isMath ? (
                      <MathText text={opt.text} allowInlineHtml />
                    ) : (
                      renderUnderlinedOptionText(opt.text)
                    )}
                  </span>
                  {isChecked && isCorrectOption && (
                    <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-emerald-800 shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{isEnglish ? 'Correct' : 'Đúng'}</span>
                    </span>
                  )}
                  {isChecked && isSelected && !isCorrectOption && (
                    <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-rose-800 shrink-0">
                      <XCircle className="w-5 h-5" />
                      <span>{isEnglish ? 'Incorrect' : 'Chưa đúng'}</span>
                    </span>
                  )}
                </div>
              </button>

              {canEliminate && (
                <div
                  className={
                    hasOptionImages
                      ? 'absolute top-2.5 right-2.5 z-10'
                      : 'flex items-center pr-2.5 sm:pr-3 shrink-0'
                  }
                >
                  <button
                    type="button"
                    onClick={() => onToggleEliminateOption?.(opt.id)}
                    aria-pressed={isEliminated}
                    aria-label={
                      isEliminated
                        ? `Khôi phục phương án ${OPTION_LETTERS[idx] ?? idx + 1}`
                        : `Loại trừ phương án ${OPTION_LETTERS[idx] ?? idx + 1}`
                    }
                    title={
                      isEliminated
                        ? 'Bấm để bỏ gạch loại trừ'
                        : 'Gạch loại trừ đáp án chắc chắn sai'
                    }
                    className={`inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-xl border transition-colors cursor-pointer ${
                      isEliminated
                        ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                        : hasOptionImages
                          ? 'bg-white/90 border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300 shadow-xs'
                          : 'bg-transparent border-transparent text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {isEliminated ? (
                      <RotateCcw className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // 2. Multi-Part True/False Statements
  // =========================================================================
  if (question.type === 'multi_part_choice') {
    const selections =
      answer?.kind === 'multi_part_choice' ? answer.selections : {};
    const trueLabel =
      question.trueLabel ?? (question.subjectId === 'tieng_anh' ? 'True' : 'Đúng');
    const falseLabel =
      question.falseLabel ?? (question.subjectId === 'tieng_anh' ? 'False' : 'Sai');

    const handlePick = (stmtId: string, val: boolean) => {
      onChangeAnswer({
        kind: 'multi_part_choice',
        selections: { ...selections, [stmtId]: val },
      } as MultiPartChoiceAnswer);
    };

    const orderedStatements =
      optionOrder && optionOrder.length === question.statements.length
        ? optionOrder
            .map((id) => question.statements.find((s) => s.id === id))
            .filter((s): s is (typeof question.statements)[number] => Boolean(s))
        : question.statements;
    const isOrderShuffled =
      orderedStatements.length === question.statements.length &&
      orderedStatements.some((s, i) => s.id !== question.statements[i].id);

    return (
      <div className="space-y-3.5">
        {orderedStatements.map((stmt, idx) => {
          const picked = selections[stmt.id];
          const isCorrect = picked === stmt.isTrue;
          const displayLabel = isOrderShuffled
            ? String.fromCharCode(97 + idx)
            : stmt.label;
          return (
            <div
              key={stmt.id}
              className={`rounded-2xl border-2 p-4 sm:p-5 transition-colors ${
                isChecked
                  ? isCorrect
                    ? 'bg-emerald-50/80 border-emerald-400'
                    : 'bg-rose-50/80 border-rose-400'
                  : 'bg-white border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p
                  className={`text-base sm:text-[19px] text-slate-900 flex-1 font-semibold ${
                    isMath && hasMathFraction(stmt.text) ? 'leading-[1.95]' : 'leading-relaxed'
                  }`}
                >
                  <span className="font-mono font-extrabold text-sky-800 mr-2">
                    {displayLabel})
                  </span>
                  {renderMath(stmt.text)}
                </p>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={isChecked}
                    onClick={() => handlePick(stmt.id, true)}
                    className={`min-w-[96px] min-h-[46px] px-4 py-2.5 rounded-xl border-2 text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${
                      picked === true
                        ? 'bg-sky-600 border-sky-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900 hover:border-sky-500'
                    }`}
                  >
                    {trueLabel}
                  </button>
                  <button
                    type="button"
                    disabled={isChecked}
                    onClick={() => handlePick(stmt.id, false)}
                    className={`min-w-[96px] min-h-[46px] px-4 py-2.5 rounded-xl border-2 text-base font-bold transition-colors cursor-pointer disabled:cursor-default ${
                      picked === false
                        ? 'bg-sky-600 border-sky-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900 hover:border-sky-500'
                    }`}
                  >
                    {falseLabel}
                  </button>
                </div>
              </div>

              {isChecked && (
                <div className="mt-3.5 pt-3 border-t border-slate-200 flex items-start gap-2.5 text-sm sm:text-base">
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div
                    className={`text-slate-800 ${
                      isMath && hasMathFraction(stmt.explanation) ? 'leading-[1.95]' : 'leading-relaxed'
                    }`}
                  >
                    <span className="font-bold">
                      {isEnglish ? 'Answer:' : 'Đáp án:'}{' '}
                      {stmt.isTrue ? trueLabel : falseLabel}
                      {showPoints
                        ? ` (${isCorrect ? `+${stmt.points}` : '0'}/${stmt.points} ${isEnglish ? 'pts' : 'điểm'})`
                        : ''}
                    </span>{' '}
                    — {renderMath(stmt.explanation)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // 3. Vertical Math (Đặt tính rồi tính — chỉ hiển thị ô nhập nhanh kết quả)
  // =========================================================================
  if (question.type === 'vertical_math') {
    const current: VerticalMathAnswer =
      answer?.kind === 'vertical_math'
        ? answer
        : { kind: 'vertical_math', alignmentIndex: null, resultText: '' };

    return (
      <div className="space-y-5">
        <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-200 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
          <div className="bg-white border-2 border-slate-300 rounded-2xl px-7 py-5 min-w-[230px] flex items-center justify-center shadow-xs">
            <VerticalMathDisplay
              operandA={question.operandA}
              operandB={question.operandB}
              operator={question.operator}
              mode="preview"
              liveInput={current.resultText}
              theme="light"
            />
          </div>

          <div className="w-full sm:max-w-xs space-y-2.5">
            <label
              htmlFor={`vm_res_${question.id}`}
              className="block text-base sm:text-lg font-bold text-slate-900"
            >
              Nhập nhanh kết quả:
            </label>
            <input
              id={`vm_res_${question.id}`}
              type="text"
              inputMode="decimal"
              disabled={isChecked}
              value={current.resultText}
              onChange={(e) =>
                onChangeAnswer({
                  kind: 'vertical_math',
                  alignmentIndex: null,
                  resultText: e.target.value,
                })
              }
              placeholder="Nhập kết quả..."
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-400 bg-white font-mono text-xl sm:text-2xl font-bold text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100"
            />
          </div>
        </div>

        {/* Verified Vertical Working Steps after checking */}
        {isChecked && (
          <div className="rounded-2xl bg-slate-900 text-slate-50 p-5 sm:p-6 overflow-x-auto">
            <p className="text-sm font-sans font-bold text-sky-300 mb-3">
              Bài đặt tính mẫu:
            </p>
            <div className="pl-2">
              <VerticalMathDisplay
                operandA={question.operandA}
                operandB={question.operandB}
                operator={question.operator}
                mode="solution"
                theme="dark"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 4. Convenient Calculation / Unit Conversion & Sort-Round
  // =========================================================================
  if (question.type === 'convenient_calc') {
    const current: ConvenientCalcAnswer =
      answer?.kind === 'convenient_calc'
        ? answer
        : { kind: 'convenient_calc', stepValues: {}, freeText: '' };

    const isFreeForm = isFreeFormConvenientCalc(question);

    if (isFreeForm) {
      return (
        <div className="space-y-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 px-5 py-5 text-center">
            <p className="text-sm font-bold text-sky-800 mb-1.5">Biểu thức cần tính</p>
            <p
              className={`text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums ${
                isMath && hasMathFraction(question.expression)
                  ? 'font-sans leading-[1.8]'
                  : 'font-mono'
              }`}
            >
              {renderMath(question.expression, 'display')}
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor={`cc_free_${question.id}`}
              className="block text-base font-bold text-slate-900"
            >
              Khung làm bài của con:
            </label>
            <textarea
              id={`cc_free_${question.id}`}
              rows={5}
              disabled={isChecked}
              value={current.freeText ?? ''}
              onChange={(e) =>
                onChangeAnswer({
                  kind: 'convenient_calc',
                  stepValues: current.stepValues,
                  freeText: e.target.value,
                })
              }
              placeholder="Trình bày cách làm và kết quả vào đây..."
              className="w-full rounded-2xl border-2 border-slate-400 bg-white px-4 py-3.5 font-mono text-base sm:text-lg leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 resize-y"
            />
          </div>

          {isChecked && (
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 sm:p-5 space-y-2">
              <p className="text-sm sm:text-base font-bold text-emerald-900">
                Bài giải tham khảo:
              </p>
              <div className="font-mono text-base sm:text-lg font-semibold text-emerald-950 space-y-2 leading-relaxed">
                <div>{renderMath(question.expression)}</div>
                {question.steps.map((st) => (
                  <div key={st.id}>= {renderMath(st.displayAnswer)}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    // Direct inline missing-letter boxes (e.g., English Part 6/8 & Global Success HK1/HK2)
    if (
      question.inlineLetterBlanks &&
      question.steps.length === 1 &&
      hasInlineLetterBlanks(question.expression)
    ) {
      return (
        <InlineLetterBlankField
          questionId={question.id}
          expression={normalizeInlineBlankExpression(question.expression)}
          step={question.steps[0]}
          current={current}
          isChecked={isChecked}
          isEnglish={isEnglish}
          gradeResult={gradeResult}
          onChangeAnswer={onChangeAnswer}
        />
      );
    }

    // Direct inline fill-in-the-blank boxes inside passage/sentences for Tiếng Việt
    const vietnameseInlineSpec = getVietnameseInlineBlankSpec(question);
    if (vietnameseInlineSpec) {
      return (
        <VietnameseInlineBlankField
          question={question}
          spec={vietnameseInlineSpec}
          current={current}
          isChecked={isChecked}
          gradeResult={gradeResult}
          onChangeAnswer={onChangeAnswer}
        />
      );
    }

    // Multi-part fill-in items (Ý a / Ý b: đổi đơn vị đo, sắp xếp & làm tròn, hoặc Tiếng Anh tự luận điền từ / gạch chân lỗi sai)
    const updateStep = (stepId: string, val: string) => {
      onChangeAnswer({
        kind: 'convenient_calc',
        stepValues: { ...current.stepValues, [stepId]: val },
        freeText: current.freeText,
      });
    };

    const isEnglishFill = question.subjectId === 'tieng_anh';
    const hasExpression = question.expression.trim().length > 0;
    const expressionLines = hasExpression ? splitSubPartLines(question.expression) : [];
    const underlineTokens = question.underlineSentence
      ? question.underlineSentence.trim().split(/\s+/)
      : [];
    const mistakeStepId = question.steps[0]?.id;
    const currentMistakeVal = (mistakeStepId ? current.stepValues[mistakeStepId] : '') ?? '';
    const cleanTokenWord = (tok: string) => tok.replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, '');

    return (
      <div className="space-y-4">
        {question.underlineSentence && underlineTokens.length > 0 && (
          <div className="rounded-2xl bg-rose-50/70 border-2 border-rose-200 p-4 sm:p-5 space-y-3">
            <p className="text-sm font-bold text-rose-900">
              {isEnglish
                ? 'Tap the mistake in the sentence below to underline it:'
                : 'Bấm trực tiếp vào từ bị sai trong câu dưới đây để gạch chân (Underline the mistake):'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {underlineTokens.map((tok, idx) => {
                const bare = cleanTokenWord(tok);
                const isSelectedWord =
                  currentMistakeVal.trim().length > 0 &&
                  cleanTokenWord(currentMistakeVal.trim()).toLowerCase() === bare.toLowerCase();
                return (
                  <button
                    key={`${tok}_${idx}`}
                    type="button"
                    disabled={isChecked}
                    onClick={() => {
                      if (!mistakeStepId || isChecked) return;
                      updateStep(mistakeStepId, bare);
                    }}
                    className={`px-3 py-2 rounded-xl border-2 text-lg sm:text-xl font-bold transition-all cursor-pointer disabled:cursor-default ${
                      isSelectedWord
                        ? 'bg-rose-100 border-rose-500 text-rose-800 underline decoration-rose-600 decoration-wavy decoration-2 underline-offset-4 shadow-xs'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-rose-400 hover:bg-rose-50/60'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {hasExpression && !question.underlineSentence && (() => {
          const wordBox = parseWordBoxExpression(question.expression);
          if (wordBox) {
            return (
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-sky-800 mr-1">
                    {wordBox.label}:
                  </span>
                  {wordBox.words.map((word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-flex items-center px-3 py-1 rounded-xl bg-white border-2 border-sky-200 text-base sm:text-lg font-bold text-slate-900 shadow-2xs"
                    >
                      {renderMath(word)}
                    </span>
                  ))}
                </div>
              </div>
            );
          }

          return (
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 px-5 py-4">
              {expressionLines.length > 1 ? (
                <div
                  className={`flex flex-col items-start gap-2.5 w-fit mx-auto text-left text-lg sm:text-xl font-bold text-slate-900 ${
                    isMath && hasMathFraction(question.expression)
                      ? 'font-sans tabular-nums leading-[1.9]'
                      : isEnglishFill && !question.expression.includes('__')
                        ? 'font-sans leading-relaxed'
                        : 'font-mono tabular-nums tracking-wider leading-relaxed'
                  }`}
                >
                  {expressionLines.map((line, idx) => (
                    <p key={idx} className="m-0">
                      {renderMath(line, 'display')}
                    </p>
                  ))}
                </div>
              ) : (
                <p
                  className={`text-center text-xl sm:text-2xl font-bold text-slate-900 ${
                    isMath && hasMathFraction(question.expression)
                      ? 'font-sans tabular-nums leading-[1.85]'
                      : isEnglishFill && !question.expression.includes('__')
                        ? 'font-sans leading-relaxed'
                        : 'font-mono tabular-nums tracking-wider leading-relaxed'
                  }`}
                >
                  {renderMath(question.expression, 'display')}
                </p>
              )}
            </div>
          );
        })()}

        {(() => {
          const isEnglishMistakeSteps =
            isEnglishFill &&
            !question.underlineSentence &&
            /mistake|lỗi sai|sửa lỗi/i.test(question.prompt);

          if (isEnglishMistakeSteps) {
            return (
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  Tap the mistake in each sentence to underline it, then type the correction below.
                </p>
                {question.steps.map((step) => {
                  const val = current.stepValues[step.id] ?? '';
                  const gradedItem = gradeResult?.items.find((it) => it.id === step.id);
                  return (
                    <MistakeCorrectionStepCard
                      key={step.id}
                      step={step}
                      value={val}
                      disabled={isChecked}
                      isChecked={isChecked}
                      isEnglish={isEnglish}
                      gradedItem={gradedItem}
                      onChange={(nextVal) => updateStep(step.id, nextVal)}
                    />
                  );
                })}
              </div>
            );
          }

          const vietnameseTrangNguSpec = getVietnameseTrangNguSelectSpec(question);
          if (vietnameseTrangNguSpec) {
            return (
              <VietnameseTrangNguSelectWorkspace
                questionId={question.id}
                spec={vietnameseTrangNguSpec}
                stepValues={current.stepValues}
                isChecked={isChecked}
                gradedItems={gradeResult?.items}
                onChangeStep={updateStep}
              />
            );
          }

          const isVietnameseFill =
            !isEnglishFill &&
            question.subjectId !== 'toan' &&
            question.subjectId !== 'toan_violympic';
          const useSansFont = isEnglishFill || isVietnameseFill;

          const useTwoColEnglish =
            isEnglishFill &&
            !question.underlineSentence &&
            question.steps.length >= 4 &&
            question.steps.every(
              (st) => st.displayAnswer.trim().length <= 24 && st.label.length <= 105,
            );
          const isCompactMathGrid =
            !useSansFont &&
            !question.underlineSentence &&
            !question.imageUrl &&
            question.steps.length >= 2 &&
            question.steps.every(
              (st) => st.label.length <= 54 && st.displayAnswer.trim().length <= 28,
            );
          const useThreeColMath =
            isCompactMathGrid &&
            question.steps.length === 3 &&
            question.steps.every((st) => st.label.length <= 24);
          const useTwoColGrid = useTwoColEnglish || (isCompactMathGrid && !useThreeColMath);

          const renderLabelWithBlanks = (labelText: string) => {
            if (!isVietnameseFill || !/_{3,}/.test(labelText)) {
              return labelText;
            }
            const segments = labelText.split(/(_{3,})/);
            return segments.map((seg, segIdx) =>
              /^_{3,}$/.test(seg) ? (
                <span
                  key={segIdx}
                  aria-label="chỗ trống cần điền"
                  className="inline-block min-w-[78px] border-b-2 border-dashed border-sky-500 mx-1.5 align-baseline translate-y-[1px]"
                >
                  &nbsp;
                </span>
              ) : (
                <React.Fragment key={segIdx}>{seg}</React.Fragment>
              ),
            );
          };

          return (
            <div
              className={
                useThreeColMath
                  ? 'grid grid-cols-1 md:grid-cols-3 gap-3'
                  : useTwoColGrid
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-3'
                    : isVietnameseFill
                      ? 'space-y-3.5'
                      : 'space-y-3'
              }
            >
              {question.steps.map((step) => {
                const val = current.stepValues[step.id] ?? '';
                const gradedItem = gradeResult?.items.find((it) => it.id === step.id);
                const isInlineMathRow =
                  !useSansFont &&
                  !question.underlineSentence &&
                  step.label.length <= 32 &&
                  (step.label.trim().endsWith('=') ||
                    /\[[\s?]*\]|\.\.\.|…/.test(step.label));

                return (
                  <div
                    key={step.id}
                    className={`rounded-2xl border-2 transition-colors ${
                      useThreeColMath || useTwoColGrid ? 'p-3.5 sm:p-4' : 'p-4'
                    } ${
                      isChecked
                        ? gradedItem?.isCorrect
                          ? 'bg-emerald-50/80 border-emerald-400'
                          : 'bg-rose-50/80 border-rose-400'
                        : 'bg-white border-slate-200/90 hover:border-sky-300'
                    }`}
                  >
                    {isInlineMathRow ? (
                      <div className="flex items-center justify-between gap-3">
                        <label
                          htmlFor={`cc_${step.id}`}
                          className={`text-base sm:text-[17px] font-extrabold text-slate-900 shrink-0 ${
                            isMath && hasMathFraction(step.label)
                              ? 'font-sans tabular-nums leading-[1.85]'
                              : 'font-mono leading-snug'
                          }`}
                        >
                          {renderMath(step.label)}
                        </label>
                        <input
                          id={`cc_${step.id}`}
                          type="text"
                          disabled={isChecked}
                          value={val}
                          onChange={(e) => updateStep(step.id, e.target.value)}
                          placeholder={step.placeholder}
                          className="min-w-[100px] max-w-[190px] flex-1 px-3 py-2 rounded-xl border-2 border-slate-300 bg-slate-50/50 font-mono text-base sm:text-lg font-bold text-slate-900 placeholder:text-slate-400 placeholder:font-sans placeholder:text-sm placeholder:font-medium focus:bg-white focus:border-sky-600 focus:outline-none disabled:bg-slate-100"
                        />
                      </div>
                    ) : (
                      <>
                        <label
                          htmlFor={`cc_${step.id}`}
                          className={`block text-sm sm:text-base font-bold text-slate-900 mb-2.5 ${
                            isMath && hasMathFraction(step.label)
                              ? 'leading-[1.95]'
                              : isVietnameseFill
                                ? 'leading-relaxed'
                                : 'leading-snug'
                          }`}
                        >
                          {isMath ? renderMath(step.label) : renderLabelWithBlanks(step.label)}
                        </label>
                        <input
                          id={`cc_${step.id}`}
                          type="text"
                          disabled={isChecked}
                          value={val}
                          onChange={(e) => updateStep(step.id, e.target.value)}
                          placeholder={step.placeholder}
                          className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-300 bg-slate-50/40 text-base font-semibold text-slate-900 placeholder:text-slate-400 placeholder:font-sans placeholder:text-sm focus:bg-white focus:border-sky-600 focus:outline-none disabled:bg-slate-100 ${
                            useSansFont ? 'font-sans' : 'font-mono'
                          }`}
                        />
                      </>
                    )}
                    {isChecked && gradedItem && (
                      <p className="mt-2 text-sm font-medium text-slate-800 leading-relaxed">
                        {isEnglish ? 'Correct answer:' : 'Đáp án chuẩn:'}{' '}
                        <span
                          className={`font-bold text-emerald-800 ${
                            useSansFont || (isMath && hasMathFraction(step.displayAnswer))
                              ? 'font-sans tabular-nums'
                              : 'font-mono'
                          }`}
                        >
                          {renderMath(step.displayAnswer)}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>
    );
  }

  // =========================================================================
  // 5. Drag & Drop (Desktop Drag + Mobile/Tablet Tap-to-Place)
  // =========================================================================
  if (question.type === 'drag_drop') {
    const current: DragDropAnswer =
      answer?.kind === 'drag_drop'
        ? answer
        : { kind: 'drag_drop', placements: {} };

    const placeItemInZone = (itemId: string, zoneId: string) => {
      if (isChecked) return;
      onChangeAnswer({
        kind: 'drag_drop',
        placements: { ...current.placements, [itemId]: zoneId },
      });
      setSelectedDragItemId(null);
    };

    const removeItemFromZone = (itemId: string) => {
      if (isChecked) return;
      const next = { ...current.placements };
      delete next[itemId];
      onChangeAnswer({ kind: 'drag_drop', placements: next });
    };

    const unplacedItems = question.items.filter(
      (item) => !current.placements[item.id],
    );

    return (
      <div className="space-y-5">
        <p className="text-base text-slate-700 font-medium leading-relaxed">
          {renderMath(question.instruction)}
        </p>

        {/* Source Bank */}
        <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-slate-400 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold text-slate-800">
              {isEnglish
                ? `Word Bank (${unplacedItems.length}/${question.items.length})`
                : `Kho thẻ cần phân loại (${unplacedItems.length}/${question.items.length})`}
            </span>
            {!isChecked && Object.keys(current.placements).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onChangeAnswer({ kind: 'drag_drop', placements: {} });
                  setSelectedDragItemId(null);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isEnglish ? 'Reset' : 'Xếp lại'}</span>
              </button>
            )}
          </div>

          {unplacedItems.length === 0 ? (
            <p className="text-sm text-emerald-800 font-semibold py-2">
              {isEnglish
                ? 'All cards have been placed.'
                : 'Tất cả thẻ đã được xếp vào các nhóm bên dưới.'}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {unplacedItems.map((item) => {
                const isSelected = selectedDragItemId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable={!isChecked}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedDragItemId(item.id);
                    }}
                    onClick={() =>
                      setSelectedDragItemId(isSelected ? null : item.id)
                    }
                    className={`min-h-[46px] px-4 py-2.5 rounded-xl border-2 text-base font-semibold flex items-center gap-2 transition-all cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-sky-600 border-sky-700 text-white shadow-sm'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-sky-500'
                    }`}
                  >
                    <GripVertical className="w-4 h-4 opacity-60 shrink-0" />
                    <span className="text-left leading-relaxed">
                      {isMath ? (
                        <MathText text={item.label} allowInlineHtml />
                      ) : (
                        renderUnderlinedOptionText(item.label, isSelected)
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Target Drop Zones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {question.zones.map((zone) => {
            const placedHere = question.items.filter(
              (it) => current.placements[it.id] === zone.id,
            );
            return (
              <div
                key={zone.id}
                onDragOver={(e) => {
                  if (!isChecked) e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const itemId = e.dataTransfer.getData('text/plain');
                  if (itemId) placeItemInZone(itemId, zone.id);
                }}
                onClick={() => {
                  if (!isChecked && selectedDragItemId) {
                    placeItemInZone(selectedDragItemId, zone.id);
                  }
                }}
                className={`rounded-2xl border-2 p-4 sm:p-5 min-h-[164px] transition-colors ${
                  selectedDragItemId && !isChecked
                    ? 'border-sky-500 bg-sky-50/60 cursor-pointer'
                    : 'border-slate-300 bg-white'
                }`}
              >
                <div className="mb-3">
                  <h4 className="font-display font-bold text-slate-900 text-lg leading-snug">
                    {renderMath(zone.label)}
                  </h4>
                  {zone.description && (
                    <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {renderMath(zone.description)}
                    </p>
                  )}
                </div>

                {placedHere.length === 0 ? (
                  <div className="py-5 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-xl">
                    {selectedDragItemId
                      ? isEnglish
                        ? 'Tap here to place the selected card'
                        : 'Bấm vào đây để đặt thẻ đang chọn'
                      : isEnglish
                        ? 'Drag a card here or tap a card above'
                        : 'Kéo thẻ thả vào đây hoặc bấm chọn thẻ phía trên'}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {placedHere.map((item) => {
                      const isCorrectHere = zone.acceptedItemIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`px-3.5 py-2.5 rounded-xl border-2 text-base font-medium flex items-center justify-between gap-2 ${
                            isChecked
                              ? isCorrectHere
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                : 'bg-rose-50 border-rose-500 text-rose-950'
                              : 'bg-sky-50 border-sky-300 text-sky-950'
                          }`}
                        >
                          <span className="leading-relaxed">
                            {isMath ? (
                              <MathText text={item.label} allowInlineHtml />
                            ) : (
                              renderUnderlinedOptionText(item.label)
                            )}
                          </span>
                          {!isChecked ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeItemFromZone(item.id);
                              }}
                              className="text-sm font-bold text-slate-600 hover:text-rose-700 shrink-0 cursor-pointer"
                            >
                              {isEnglish ? 'Remove' : 'Bỏ ra'}
                            </button>
                          ) : isCorrectHere ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6. Word Problem (Toán có lời văn — khung trống để học sinh tự làm bài)
  // =========================================================================
  if (question.type === 'word_problem') {
    const current: WordProblemAnswer =
      answer?.kind === 'word_problem'
        ? answer
        : { kind: 'word_problem', steps: {}, finalAnswerText: '', freeText: '' };

    return (
      <div className="space-y-4">
        {question.problemText?.trim() &&
          question.problemText.trim() !== question.prompt.trim() && (
            <div
              className={`rounded-2xl bg-slate-50/90 border border-slate-200 px-5 py-4 text-base sm:text-[17px] text-slate-900 font-medium whitespace-pre-line tabular-nums ${
                isMath && hasMathFraction(question.problemText) ? 'leading-[2]' : 'leading-relaxed'
              }`}
            >
              {renderMath(question.problemText)}
            </div>
          )}

        <div className="rounded-2xl border border-slate-200/95 bg-slate-50/50 p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`wp_free_${question.id}`}
              className="text-sm sm:text-base font-bold text-slate-900"
            >
              Bài giải của con:
            </label>
            <span className="text-xs sm:text-sm font-medium text-slate-500">
              Viết đầy đủ lời giải, phép tính và đáp số
            </span>
          </div>
          <textarea
            id={`wp_free_${question.id}`}
            rows={7}
            disabled={isChecked}
            value={current.freeText ?? ''}
            onChange={(e) =>
              onChangeAnswer({
                kind: 'word_problem',
                steps: current.steps,
                finalAnswerText: current.finalAnswerText,
                freeText: e.target.value,
              })
            }
            placeholder="Bài giải:\n..."
            className="w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3.5 text-base sm:text-lg leading-relaxed text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 resize-y"
          />
        </div>

        {isChecked && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 space-y-2.5">
            <p className="text-base font-bold text-emerald-900">
              Bài giải tham khảo:
            </p>
            <div className="space-y-2.5 text-base text-emerald-950 leading-relaxed">
              {question.steps.map((step) => (
                <div key={step.id}>
                  <p className="font-semibold">
                    {renderMath(step.statementOptions[step.correctStatementIndex])}:
                  </p>
                  <p
                    className={`font-bold pl-4 ${
                      isMath &&
                      (hasMathFraction(step.displayExpression) ||
                        hasMathFraction(step.displayResult))
                        ? 'font-sans tabular-nums leading-[1.9]'
                        : 'font-mono'
                    }`}
                  >
                    {renderMath(step.displayExpression)} = {renderMath(step.displayResult)} ({renderMath(step.unit)})
                  </p>
                </div>
              ))}
              <p className="font-bold pt-1 leading-relaxed">
                Đáp số: {renderMath(question.displayFinalAnswer)} {renderMath(question.finalAnswerUnit)}.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 7. Sentence Order (Sắp xếp từ thành câu hoàn chỉnh — Tiếng Anh)
  // =========================================================================
  if (question.type === 'sentence_order') {
    const current: SentenceOrderAnswer =
      answer?.kind === 'sentence_order'
        ? answer
        : { kind: 'sentence_order', selectedIndices: [] };

    const usedIndexSet = new Set(current.selectedIndices);
    const builtSentence = buildSentenceFromIndices(
      question.words,
      current.selectedIndices,
    );
    const isOrderCorrect = gradeResult?.status === 'correct';

    const handleAddWord = (wordIdx: number) => {
      if (isChecked || usedIndexSet.has(wordIdx)) return;
      onChangeAnswer({
        kind: 'sentence_order',
        selectedIndices: [...current.selectedIndices, wordIdx],
      });
    };

    const handleRemoveAtPosition = (pos: number) => {
      if (isChecked) return;
      const next = current.selectedIndices.filter((_, i) => i !== pos);
      onChangeAnswer({ kind: 'sentence_order', selectedIndices: next });
    };

    return (
      <div className="space-y-5">
        <p className="text-base text-slate-700 font-medium">
          {question.instruction ||
            (isEnglish
              ? 'Tap the word cards below in order to build a complete sentence. Tap a placed word to remove it.'
              : 'Bấm lần lượt vào các thẻ từ bên dưới để ghép thành câu hoàn chỉnh. Bấm lại vào từ đã ghép để bỏ ra.')}
        </p>

        {/* Assembled Sentence Bar */}
        <div
          className={`rounded-2xl border-2 p-4 sm:p-5 min-h-[104px] space-y-3 transition-colors ${
            isChecked
              ? isOrderCorrect
                ? 'bg-emerald-50 border-emerald-500'
                : 'bg-rose-50 border-rose-500'
              : 'bg-indigo-50/60 border-indigo-300'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-800">
              {isEnglish
                ? `Your sentence (${current.selectedIndices.length}/${question.words.length} words):`
                : `Câu con đã ghép (${current.selectedIndices.length}/${question.words.length} từ):`}
            </span>
            {!isChecked && current.selectedIndices.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onChangeAnswer({ kind: 'sentence_order', selectedIndices: [] })
                }
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isEnglish ? 'Reset' : 'Xếp lại'}</span>
              </button>
            )}
          </div>

          {current.selectedIndices.length === 0 ? (
            <p className="text-sm sm:text-base text-slate-500 italic py-2">
              {isEnglish
                ? 'No words selected yet — tap the word cards below in order.'
                : 'Chưa chọn từ nào — hãy bấm vào các thẻ từ bên dưới theo đúng thứ tự.'}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {current.selectedIndices.map((wordIdx, pos) => (
                <button
                  key={`${wordIdx}_${pos}`}
                  type="button"
                  disabled={isChecked}
                  onClick={() => handleRemoveAtPosition(pos)}
                  className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-base sm:text-lg font-bold transition-all cursor-pointer disabled:cursor-default ${
                    isChecked
                      ? isOrderCorrect
                        ? 'bg-emerald-600 border-emerald-700 text-white'
                        : 'bg-rose-600 border-rose-700 text-white'
                      : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700 shadow-xs'
                  }`}
                >
                  {question.words[wordIdx]}
                </button>
              ))}
            </div>
          )}

          {builtSentence && (
            <p className="text-sm font-semibold text-slate-700 pt-1">
              {isEnglish ? 'Preview:' : 'Xem trước:'}{' '}
              <span className="text-slate-950 font-bold">{builtSentence}</span>
            </p>
          )}
        </div>

        {/* Available Word Bank */}
        <div className="rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 p-4 sm:p-5 space-y-3">
          <p className="text-sm font-bold text-slate-700">
            {isEnglish ? 'Word Bank:' : 'Kho từ gợi ý:'}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {(() => {
              const validOrderedIndices =
                optionOrder &&
                optionOrder.length === question.words.length &&
                optionOrder.every((raw) => {
                  const n = Number(raw);
                  return Number.isInteger(n) && n >= 0 && n < question.words.length;
                })
                  ? optionOrder.map((raw) => Number(raw))
                  : question.words.map((_, i) => i);
              return validOrderedIndices.map((wordIdx) => {
                const word = question.words[wordIdx];
                const isUsed = usedIndexSet.has(wordIdx);
                return (
                  <button
                    key={wordIdx}
                    type="button"
                    disabled={isChecked || isUsed}
                    onClick={() => handleAddWord(wordIdx)}
                    className={`min-h-[46px] px-4 py-2 rounded-xl border-2 text-base sm:text-lg font-bold transition-all ${
                      isUsed
                        ? 'bg-slate-200/70 border-slate-200 text-slate-400 cursor-default'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-indigo-500 hover:bg-indigo-50 cursor-pointer shadow-2xs'
                    }`}
                  >
                    {word}
                  </button>
                );
              });
            })()}
          </div>
        </div>

        {/* Canonical Answer Reveal After Checking */}
        {isChecked && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 sm:p-5 space-y-1.5">
            <p className="text-sm font-bold text-emerald-900">
              {isEnglish ? 'Correct answer:' : 'Đáp án chuẩn:'}
            </p>
            <p className="text-lg font-extrabold text-emerald-950">
              {question.correctSentence}
            </p>
            {question.translationHint && (
              <p className="text-sm sm:text-base font-medium text-emerald-800">
                Nghĩa tiếng Việt: {question.translationHint}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 8. Matching Pairs (Nối từ với nghĩa / Nối từ với tranh)
  // =========================================================================
  if (question.type === 'matching_pairs') {
    const current: MatchingPairsAnswer =
      answer?.kind === 'matching_pairs'
        ? answer
        : { kind: 'matching_pairs', matches: {} };

    const passageMatchSpec = getVietnamesePassageMatchBlankSpec(question);
    if (passageMatchSpec) {
      return (
        <VietnameseInlinePassageMatch
          question={question}
          spec={passageMatchSpec}
          current={current}
          orderedRightPairIds={orderedRightPairIds}
          isChecked={isChecked}
          onChangeAnswer={onChangeAnswer}
        />
      );
    }

    const rightPairs = orderedRightPairIds
      .map((id) => question.pairs.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    // Build reverse map rightId -> leftId for quick lookup & badge numbering
    const rightToLeft: Record<string, string> = {};
    Object.entries(current.matches).forEach(([lId, rId]) => {
      rightToLeft[rId] = lId;
    });

    const leftIndexById: Record<string, number> = {};
    question.pairs.forEach((p, idx) => {
      leftIndexById[p.id] = idx;
    });

    const handleSelectLeft = (leftId: string) => {
      if (isChecked) return;
      if (selectedMatchLeftId === leftId) {
        setSelectedMatchLeftId(null);
      } else {
        setSelectedMatchLeftId(leftId);
      }
    };

    const handleSelectRight = (rightId: string) => {
      if (isChecked) return;
      // If clicking an already matched right item with no active left selection, unlink it
      if (!selectedMatchLeftId) {
        const ownerLeft = rightToLeft[rightId];
        if (ownerLeft) {
          const next = { ...current.matches };
          delete next[ownerLeft];
          onChangeAnswer({ kind: 'matching_pairs', matches: next });
        }
        return;
      }

      const next = { ...current.matches };
      // Ensure 1-to-1 matching: clear any previous left paired to this rightId
      Object.keys(next).forEach((k) => {
        if (next[k] === rightId) {
          delete next[k];
        }
      });
      next[selectedMatchLeftId] = rightId;
      onChangeAnswer({ kind: 'matching_pairs', matches: next });
      setSelectedMatchLeftId(null);
    };

    const handleUnlinkLeft = (leftId: string) => {
      if (isChecked) return;
      const next = { ...current.matches };
      delete next[leftId];
      onChangeAnswer({ kind: 'matching_pairs', matches: next });
      if (selectedMatchLeftId === leftId) setSelectedMatchLeftId(null);
    };

    const matchedCount = Object.keys(current.matches).length;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-base text-slate-700 font-medium leading-relaxed">
            {question.instruction
              ? renderMath(question.instruction)
              : isEnglish
                ? 'Tap an item in Column A, then tap the matching item in Column B.'
                : 'Bấm chọn 1 ô ở Cột A, rồi bấm vào ô tương ứng ở Cột B để nối cặp.'}
          </p>
          {!isChecked && matchedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onChangeAnswer({ kind: 'matching_pairs', matches: {} });
                setSelectedMatchLeftId(null);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>
                {isEnglish ? 'Reset' : 'Nối lại'} ({matchedCount}/{question.pairs.length})
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Column A (Left) */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 px-1">
              {question.leftColumnTitle || (isEnglish ? 'Column A' : 'Cột A')}
            </p>
            {question.pairs.map((pair, idx) => {
              const chosenRightId = current.matches[pair.id];
              const isSelected = selectedMatchLeftId === pair.id;
              const badgeColor = PAIR_BADGE_COLORS[idx % PAIR_BADGE_COLORS.length];
              const isPairCorrect = chosenRightId === pair.id;

              let cardClass =
                'bg-white border-slate-300 hover:border-indigo-500 text-slate-900';
              if (isChecked) {
                cardClass = isPairCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'bg-rose-50 border-rose-500 text-rose-950';
              } else if (isSelected) {
                cardClass = 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-300';
              } else if (chosenRightId) {
                cardClass = 'bg-indigo-50/50 border-indigo-400 text-slate-950';
              }

              return (
                <div
                  key={pair.id}
                  className={`rounded-2xl border-2 p-3.5 sm:p-4 transition-all flex items-center gap-3 ${cardClass}`}
                >
                  <button
                    type="button"
                    disabled={isChecked}
                    onClick={() => handleSelectLeft(pair.id)}
                    className="flex-1 flex items-center gap-3 text-left cursor-pointer disabled:cursor-default"
                  >
                    <span
                      className={`w-8 h-8 rounded-lg border font-mono text-sm font-extrabold flex items-center justify-center shrink-0 ${
                        chosenRightId || isSelected
                          ? badgeColor
                          : 'bg-slate-100 border-slate-300 text-slate-800'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 space-y-2">
                      {pair.leftImageUrl && (
                        <div className="relative inline-block">
                          <img
                            src={pair.leftImageUrl}
                            alt={
                              isGenericImagePairLabel(pair.leftText)
                                ? `${isEnglish ? 'Picture' : 'Hình'} ${idx + 1}`
                                : pair.leftText
                            }
                            referrerPolicy="no-referrer"
                            className="h-32 sm:h-40 w-auto max-w-full rounded-xl object-contain border border-slate-200 bg-white"
                          />
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              openZoom(
                                pair.leftImageUrl!,
                                isGenericImagePairLabel(pair.leftText)
                                  ? `${isEnglish ? 'Picture' : 'Hình'} ${idx + 1}`
                                  : pair.leftText,
                              );
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                e.stopPropagation();
                                openZoom(
                                  pair.leftImageUrl!,
                                  isGenericImagePairLabel(pair.leftText)
                                    ? `${isEnglish ? 'Picture' : 'Hình'} ${idx + 1}`
                                    : pair.leftText,
                                );
                              }
                            }}
                            title="Bấm để phóng to hình"
                            aria-label="Phóng to hình"
                            className="absolute bottom-1.5 right-1.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900/65 hover:bg-sky-600 text-white cursor-zoom-in transition-colors shadow-xs"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      )}
                      {(!pair.leftImageUrl || !isGenericImagePairLabel(pair.leftText)) && (
                        <span
                          className={`block text-base sm:text-lg font-bold ${
                            isMath && hasMathFraction(pair.leftText) ? 'leading-[1.9]' : 'leading-snug'
                          }`}
                        >
                          {renderMath(pair.leftText)}
                        </span>
                      )}
                    </div>
                  </button>

                  {!isChecked && chosenRightId && (
                    <button
                      type="button"
                      onClick={() => handleUnlinkLeft(pair.id)}
                      title="Hủy nối cặp này"
                      className="p-2 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer shrink-0"
                    >
                      <Unlink className="w-4 h-4" />
                    </button>
                  )}

                  {isChecked && (
                    isPairCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )
                  )}
                </div>
              );
            })}
          </div>

          {/* Column B (Right — Shuffled) */}
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 px-1">
              {question.rightColumnTitle || (isEnglish ? 'Column B' : 'Cột B')}
            </p>
            {rightPairs.map((pair) => {
              const matchedLeftId = rightToLeft[pair.id];
              const matchedLeftIdx =
                matchedLeftId !== undefined ? leftIndexById[matchedLeftId] : undefined;
              const badgeColor =
                matchedLeftIdx !== undefined
                  ? PAIR_BADGE_COLORS[matchedLeftIdx % PAIR_BADGE_COLORS.length]
                  : '';
              const isMatchedCorrectly = matchedLeftId === pair.id;

              let cardClass = selectedMatchLeftId
                ? 'bg-white border-indigo-400 hover:bg-indigo-50 text-slate-900'
                : 'bg-white border-slate-300 hover:border-slate-400 text-slate-900';
              if (isChecked) {
                cardClass = isMatchedCorrectly
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : 'bg-slate-50 border-slate-300 text-slate-800';
              } else if (matchedLeftId) {
                cardClass = 'bg-indigo-50/50 border-indigo-400 text-slate-950';
              }

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isChecked}
                  onClick={() => handleSelectRight(pair.id)}
                  className={`w-full rounded-2xl border-2 p-3.5 sm:p-4 transition-all flex items-center gap-3 text-left cursor-pointer disabled:cursor-default ${cardClass}`}
                >
                  {matchedLeftIdx !== undefined ? (
                    <span
                      className={`w-8 h-8 rounded-lg border font-mono text-sm font-extrabold flex items-center justify-center shrink-0 ${badgeColor}`}
                    >
                      {matchedLeftIdx + 1}
                    </span>
                  ) : (
                    <span className="w-8 h-8 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-400 flex items-center justify-center shrink-0">
                      <Link2 className="w-4 h-4" />
                    </span>
                  )}

                  <div className="flex-1 space-y-2.5">
                    {pair.rightImageUrl && (
                      <div className="relative inline-block">
                        <img
                          src={pair.rightImageUrl}
                          alt={pair.rightText}
                          referrerPolicy="no-referrer"
                          className="h-28 sm:h-32 w-auto max-w-full rounded-xl object-contain border border-slate-200 bg-white p-1"
                        />
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            openZoom(pair.rightImageUrl!, pair.rightText);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              e.stopPropagation();
                              openZoom(pair.rightImageUrl!, pair.rightText);
                            }
                          }}
                          title="Bấm để phóng to hình"
                          aria-label="Phóng to hình"
                          className="absolute bottom-1.5 right-1.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-900/65 hover:bg-sky-600 text-white cursor-zoom-in transition-colors shadow-xs"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    )}
                    <span
                      className={`block text-base sm:text-lg font-semibold ${
                        isMath && hasMathFraction(pair.rightText) ? 'leading-[1.9]' : 'leading-snug'
                      }`}
                    >
                      {renderMath(pair.rightText)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Pair Key After Checking */}
        {isChecked && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 sm:p-5 space-y-2">
            <p className="text-sm font-bold text-emerald-900">
              {isEnglish ? 'Correct pairs:' : 'Các cặp nối đúng:'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base text-emerald-950">
              {question.pairs.map((p, idx) => (
                <div key={p.id} className="font-medium leading-relaxed">
                  <span className="font-mono font-bold mr-1.5">{idx + 1}.</span>
                  <span className="font-bold">{renderMath(p.leftText)}</span>
                  <span className="mx-1.5 text-emerald-700">→</span>
                  <span>{renderMath(p.rightText)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 9. Essay (Khung tự luận trống — chỉ hiện đáp án/hướng dẫn chấm sau khi kiểm tra)
  // =========================================================================
  const essayAns: EssayAnswer =
    answer?.kind === 'essay' ? answer : { kind: 'essay', text: '' };
  const essaySubparts = extractEssaySubparts(question.prompt);
  const sentenceSplitSpec = getVietnameseSentenceSplitSpec(question);
  const wordCount = essayAns.text.trim()
    ? essayAns.text.trim().split(/\s+/).length
    : 0;
  const isMathEssay =
    question.subjectId === 'toan' || question.subjectId === 'toan_violympic';

  return (
    <div className="space-y-4">
      {sentenceSplitSpec ? (
        <VietnameseSentenceSplitWorkspace
          questionId={question.id}
          spec={sentenceSplitSpec}
          subparts={essaySubparts}
          valueText={essayAns.text}
          isChecked={isChecked}
          onChangeText={(nextText) =>
            onChangeAnswer({ kind: 'essay', text: nextText })
          }
        />
      ) : essaySubparts.length >= 2 ? (
        <MultiPartEssayWorkspace
          question={question}
          subparts={essaySubparts}
          valueText={essayAns.text}
          minWords={isMathEssay && question.minWords <= 10 ? undefined : question.minWords}
          isChecked={isChecked}
          onChangeText={(nextText) =>
            onChangeAnswer({ kind: 'essay', text: nextText })
          }
        />
      ) : (
        <div className="rounded-2xl border border-slate-200/95 bg-slate-50/50 p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
            <label htmlFor={`essay_${question.id}`} className="font-bold text-slate-900">
              {isMathEssay
                ? 'Bài làm tự luận của con:'
                : isEnglish
                  ? 'Your answer:'
                  : 'Bài làm của con:'}
            </label>
            {isMathEssay && question.minWords <= 10 ? (
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                Trình bày rõ ràng từng bước hoặc câu trả lời
              </span>
            ) : (
              <span
                className={`tabular-nums text-sm font-semibold ${
                  wordCount >= question.minWords ? 'text-emerald-700' : 'text-slate-600'
                }`}
              >
                {wordCount} {isEnglish ? 'words' : 'từ'}
              </span>
            )}
          </div>
          <textarea
            id={`essay_${question.id}`}
            rows={isMathEssay ? 7 : 6}
            disabled={isChecked}
            value={essayAns.text}
            onChange={(e) =>
              onChangeAnswer({ kind: 'essay', text: e.target.value })
            }
            placeholder={question.placeholder}
            className="w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3.5 text-base sm:text-lg leading-relaxed text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:bg-slate-100 resize-y"
          />
        </div>
      )}

      {isChecked && (
        <div className="rounded-2xl bg-emerald-50/90 border border-emerald-300 p-5 space-y-2">
          <p className="text-base font-bold text-emerald-900">
            {isMathEssay
              ? 'Bài giải / Đáp án tham khảo:'
              : isEnglish
                ? 'Sample answer:'
                : 'Câu trả lời / Bài tham khảo:'}
          </p>
          <p
            className={`text-base text-emerald-950 whitespace-pre-line font-medium tabular-nums ${
              isMath && hasMathFraction(question.modelAnswer) ? 'leading-[2]' : 'leading-relaxed'
            }`}
          >
            {renderMath(question.modelAnswer)}
          </p>
        </div>
      )}

      {!onZoomImage && (
        <ImageZoomModal
          imageUrl={localZoom?.url ?? null}
          caption={localZoom?.caption}
          onClose={() => setLocalZoom(null)}
        />
      )}
    </div>
  );
};
