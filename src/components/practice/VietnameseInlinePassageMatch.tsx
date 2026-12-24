import React, { useEffect, useState } from 'react';
import { Check, GripVertical, RotateCcw, X } from 'lucide-react';
import {
  MatchingPairsAnswer,
  MatchingPairsQuestion,
} from '../../types/curriculum';
import {
  InlineMatchToken,
  splitLeadingChoiceLabel,
  VietnamesePassageMatchBlankSpec,
} from '../../utils/inlinePassageBlanks';

interface VietnameseInlinePassageMatchProps {
  question: MatchingPairsQuestion;
  spec: VietnamesePassageMatchBlankSpec;
  current: MatchingPairsAnswer;
  orderedRightPairIds: string[];
  isChecked: boolean;
  onChangeAnswer: (answer: MatchingPairsAnswer) => void;
}

interface DragPayload {
  rightId: string;
  sourceSlotId?: string;
}

const DRAG_MIME = 'application/x-tv-passage-match';

export const VietnameseInlinePassageMatch: React.FC<
  VietnameseInlinePassageMatchProps
> = ({
  question,
  spec,
  current,
  orderedRightPairIds,
  isChecked,
  onChangeAnswer,
}) => {
  const [activeSlotId, setActiveSlotId] = useState<string | null>(
    question.pairs[0]?.id ?? null,
  );
  const [pickedCardId, setPickedCardId] = useState<string | null>(null);
  const [draggedPayload, setDraggedPayload] = useState<DragPayload | null>(null);
  const [dragOverSlotId, setDragOverSlotId] = useState<string | null>(null);
  const [dragOverBank, setDragOverBank] = useState(false);

  // Reset local interaction state when switching questions
  useEffect(() => {
    const firstEmpty = question.pairs.find((p) => !current.matches[p.id]);
    setActiveSlotId(firstEmpty?.id ?? null);
    setPickedCardId(null);
    setDraggedPayload(null);
    setDragOverSlotId(null);
    setDragOverBank(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  const rightPairs = orderedRightPairIds
    .map((id) => question.pairs.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const pairById = new Map(question.pairs.map((p) => [p.id, p]));
  const slotLabelByPairId = new Map<string, string>();
  for (const para of spec.paragraphs) {
    for (const tok of para.tokens) {
      if (tok.type === 'slot') {
        slotLabelByPairId.set(tok.pairId, tok.slotLabel);
      }
    }
  }

  // Reverse lookup: rightId -> slotPairId where it is currently placed
  const rightToSlot: Record<string, string> = {};
  Object.entries(current.matches).forEach(([slotId, rightId]) => {
    if (rightId) rightToSlot[rightId] = slotId;
  });

  const findNextEmptySlot = (
    afterSlotId: string | null,
    nextMatches: Record<string, string>,
  ): string | null => {
    const startIdx = afterSlotId
      ? question.pairs.findIndex((p) => p.id === afterSlotId)
      : -1;
    for (let i = startIdx + 1; i < question.pairs.length; i += 1) {
      if (!nextMatches[question.pairs[i].id]) return question.pairs[i].id;
    }
    for (let i = 0; i <= startIdx; i += 1) {
      if (!nextMatches[question.pairs[i].id]) return question.pairs[i].id;
    }
    return null;
  };

  const placeRightIntoSlot = (
    targetSlotId: string,
    rightId: string,
    sourceSlotId?: string,
  ) => {
    if (isChecked) return;
    if (sourceSlotId === targetSlotId) return;

    const next = { ...current.matches };
    const displacedRightId = next[targetSlotId];

    // Enforce 1-to-1 placement: clear previous slot holding rightId
    Object.keys(next).forEach((k) => {
      if (next[k] === rightId) {
        delete next[k];
      }
    });

    next[targetSlotId] = rightId;

    // When dragging from one filled slot onto another filled slot, swap them cleanly
    if (sourceSlotId && displacedRightId && displacedRightId !== rightId) {
      next[sourceSlotId] = displacedRightId;
    }

    onChangeAnswer({ kind: 'matching_pairs', matches: next });
    setPickedCardId(null);
    setActiveSlotId(findNextEmptySlot(targetSlotId, next));
  };

  const clearSlot = (slotId: string) => {
    if (isChecked) return;
    if (!current.matches[slotId]) return;
    const next = { ...current.matches };
    delete next[slotId];
    onChangeAnswer({ kind: 'matching_pairs', matches: next });
    setActiveSlotId(slotId);
    setPickedCardId(null);
  };

  const clearAll = () => {
    if (isChecked) return;
    onChangeAnswer({ kind: 'matching_pairs', matches: {} });
    setActiveSlotId(question.pairs[0]?.id ?? null);
    setPickedCardId(null);
  };

  const handleBankCardClick = (rightId: string) => {
    if (isChecked) return;

    // If the student clicked the already-picked card, toggle pick off
    if (pickedCardId === rightId) {
      setPickedCardId(null);
      return;
    }

    // If an active slot is selected (default: first empty blank), drop directly into it!
    const validActiveSlot =
      activeSlotId && question.pairs.some((p) => p.id === activeSlotId)
        ? activeSlotId
        : findNextEmptySlot(null, current.matches);

    if (validActiveSlot) {
      placeRightIntoSlot(validActiveSlot, rightId, rightToSlot[rightId]);
      return;
    }

    // Otherwise (all slots filled, none targeted), pick up this card to tap any slot to replace
    setPickedCardId(rightId);
  };

  const handleSlotClick = (slotId: string) => {
    if (isChecked) return;

    // If a bank card is currently picked up, place it directly here
    if (pickedCardId) {
      placeRightIntoSlot(slotId, pickedCardId, rightToSlot[pickedCardId]);
      return;
    }

    // Toggle active slot target so clicking any bank card fills this exact slot
    setActiveSlotId((prev) => (prev === slotId ? null : slotId));
  };

  const readDragPayload = (e: React.DragEvent): DragPayload | null => {
    try {
      const raw = e.dataTransfer.getData(DRAG_MIME);
      if (raw) {
        const parsed = JSON.parse(raw) as DragPayload;
        if (parsed?.rightId) return parsed;
      }
    } catch {
      // Fallback to state payload
    }
    const plain = e.dataTransfer.getData('text/plain');
    if (plain && pairById.has(plain)) {
      return { rightId: plain, sourceSlotId: rightToSlot[plain] };
    }
    return draggedPayload;
  };

  const startDrag = (e: React.DragEvent, payload: DragPayload) => {
    if (isChecked) return;
    setDraggedPayload(payload);
    setPickedCardId(null);
    e.dataTransfer.effectAllowed = 'move';
    try {
      e.dataTransfer.setData(DRAG_MIME, JSON.stringify(payload));
      e.dataTransfer.setData('text/plain', payload.rightId);
    } catch {
      // Some restricted environments block custom MIME types; draggedPayload state covers it
    }
  };

  const endDrag = () => {
    setDraggedPayload(null);
    setDragOverSlotId(null);
    setDragOverBank(false);
  };

  const filledCount = Object.keys(current.matches).filter((k) =>
    Boolean(current.matches[k]),
  ).length;
  const activeSlotLabel = activeSlotId ? slotLabelByPairId.get(activeSlotId) : null;

  const renderSlot = (
    token: Extract<InlineMatchToken, { type: 'slot' }>,
    key: string,
  ) => {
    const placedRightId = current.matches[token.pairId];
    const placedPair = placedRightId ? pairById.get(placedRightId) : undefined;
    const correctPair = pairById.get(token.pairId);
    const placedParts = placedPair
      ? splitLeadingChoiceLabel(placedPair.rightText)
      : null;
    const correctParts = correctPair
      ? splitLeadingChoiceLabel(correctPair.rightText)
      : null;

    const isCorrect = Boolean(isChecked && placedRightId === token.pairId);
    const isWrong = Boolean(isChecked && placedRightId !== token.pairId);
    const isActive = !isChecked && activeSlotId === token.pairId;
    const isDragTarget = !isChecked && dragOverSlotId === token.pairId;

    const handleDragOver = (e: React.DragEvent) => {
      if (isChecked) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (dragOverSlotId !== token.pairId) {
        setDragOverSlotId(token.pairId);
      }
    };

    const handleDragLeave = (e: React.DragEvent) => {
      if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
      if (dragOverSlotId === token.pairId) {
        setDragOverSlotId(null);
      }
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      setDragOverSlotId(null);
      if (isChecked) return;
      const payload = readDragPayload(e);
      if (payload?.rightId) {
        placeRightIntoSlot(token.pairId, payload.rightId, payload.sourceSlotId);
      }
      setDraggedPayload(null);
    };

    // Checked State: Dual-coded inline result + inline correction when wrong
    if (isChecked) {
      return (
        <span
          key={key}
          className="inline-flex flex-wrap items-baseline gap-1.5 mx-1 my-0.5 align-baseline"
        >
          <span
            className={`inline-flex items-baseline gap-1.5 rounded-lg border-2 px-2.5 py-0.5 text-base sm:text-[17px] font-bold leading-snug ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                : 'bg-rose-50 border-rose-500 text-rose-950'
            }`}
          >
            <span
              className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-white shrink-0 translate-y-[2px] ${
                isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
              aria-label={isCorrect ? 'Đúng' : 'Chưa đúng'}
            >
              {isCorrect ? (
                <Check className="w-3 h-3" strokeWidth={3} />
              ) : (
                <X className="w-3 h-3" strokeWidth={3} />
              )}
            </span>
            <span>
              {placedParts ? placedParts.body : `${token.slotLabel} (Chưa điền)`}
            </span>
          </span>

          {isWrong && correctParts && (
            <span className="inline-flex items-baseline gap-1 rounded-lg bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-sm sm:text-[15px] font-bold text-emerald-950 leading-snug">
              <span aria-hidden="true">→</span>
              <span>{correctParts.body}</span>
            </span>
          )}
        </span>
      );
    }

    // Active / Interactive Filled Slot (draggable to move/swap, click × to remove)
    if (placedPair && placedParts) {
      return (
        <span
          key={key}
          draggable
          onDragStart={(e) =>
            startDrag(e, {
              rightId: placedPair.id,
              sourceSlotId: token.pairId,
            })
          }
          onDragEnd={endDrag}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => handleSlotClick(token.pairId)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleSlotClick(token.pairId);
            } else if (e.key === 'Backspace' || e.key === 'Delete') {
              e.preventDefault();
              clearSlot(token.pairId);
            }
          }}
          title="Kéo sang ô khác để đổi vị trí, hoặc bấm × để gỡ ra"
          className={`inline-flex items-baseline gap-1.5 rounded-xl border-2 px-2.5 py-1 mx-1 my-0.5 align-baseline font-bold text-base sm:text-[17px] leading-snug transition-all cursor-grab active:cursor-grabbing ${
            isDragTarget
              ? 'bg-sky-100 border-sky-600 text-sky-950 ring-2 ring-sky-300'
              : isActive
                ? 'bg-sky-100/80 border-sky-600 text-slate-950 ring-2 ring-sky-200'
                : 'bg-sky-50 border-sky-400 text-slate-950 hover:border-sky-600'
          }`}
        >
          <span className="text-xs font-extrabold text-sky-700 shrink-0 select-none">
            {token.slotLabel}
          </span>
          <span className="text-slate-950">{placedParts.body}</span>
          <button
            type="button"
            aria-label={`Gỡ đáp án ở ${token.slotLabel}`}
            onClick={(e) => {
              e.stopPropagation();
              clearSlot(token.pairId);
            }}
            className="ml-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md text-slate-500 hover:text-rose-700 hover:bg-rose-100 transition-colors shrink-0 translate-y-[2px] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" strokeWidth={2.5} />
          </button>
        </span>
      );
    }

    // Empty Inline Drop/Click Slot
    return (
      <button
        key={key}
        type="button"
        onClick={() => handleSlotClick(token.pairId)}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-label={`Ô trống ${token.slotLabel}${token.hintText ? ` (${token.hintText})` : ''}`}
        className={`inline-flex items-center justify-center gap-1.5 align-baseline rounded-xl border-2 border-dashed px-3 py-1 mx-1 my-0.5 min-h-[38px] text-sm sm:text-[15px] font-bold transition-all cursor-pointer ${
          isDragTarget
            ? 'bg-sky-100 border-sky-600 text-sky-900 ring-2 ring-sky-300 scale-[1.02]'
            : isActive
              ? 'bg-sky-50/90 border-sky-600 text-sky-800 ring-2 ring-sky-200'
              : pickedCardId
                ? 'bg-white border-sky-400 text-sky-800 hover:bg-sky-50'
                : 'bg-white/95 border-slate-400 text-slate-600 hover:border-sky-500 hover:text-sky-800'
        }`}
      >
        <span className="font-extrabold">{token.slotLabel}</span>
        <span className="text-xs sm:text-[13px] font-semibold opacity-80">
          {isDragTarget
            ? 'Thả vào đây'
            : pickedCardId
              ? 'Bấm để đặt vào đây'
              : isActive
                ? 'Thả hoặc bấm thẻ'
                : '………'}
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Interactive Choice Bank — Drag directly into blanks OR tap to place */}
      <div
        onDragOver={(e) => {
          if (isChecked || !draggedPayload?.sourceSlotId) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          setDragOverBank(true);
        }}
        onDragLeave={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
          setDragOverBank(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOverBank(false);
          const payload = readDragPayload(e);
          if (payload?.sourceSlotId) {
            clearSlot(payload.sourceSlotId);
          }
          setDraggedPayload(null);
        }}
        className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition-colors ${
          dragOverBank
            ? 'bg-rose-50/70 border-rose-300 border-dashed'
            : 'bg-slate-50 border-slate-200/95'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-slate-800">
              {spec.bankTitle}:{' '}
              <span className="font-medium text-slate-600">
                {pickedCardId
                  ? 'Bấm vào một ô trống trong đoạn văn bên dưới để đặt thẻ đang chọn.'
                  : activeSlotLabel
                    ? `Kéo thả trực tiếp vào đoạn văn hoặc bấm thẻ để điền vào ${activeSlotLabel}.`
                    : 'Kéo thả trực tiếp vào ô trống hoặc bấm chọn ô trống trước khi bấm thẻ.'}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs sm:text-sm font-bold text-slate-600 shrink-0">
            <span className="tabular-nums">
              Đã điền {filledCount}/{question.pairs.length} ô
            </span>
            {!isChecked && filledCount > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-rose-700 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại</span>
              </button>
            )}
          </div>
        </div>

        <div
          className={
            spec.isSentenceLevel
              ? 'grid grid-cols-1 gap-2.5'
              : 'flex flex-wrap gap-2.5'
          }
        >
          {rightPairs.map((pair) => {
            const placedInSlotId = rightToSlot[pair.id];
            const placedInLabel = placedInSlotId
              ? slotLabelByPairId.get(placedInSlotId)
              : null;
            const isPicked = !isChecked && pickedCardId === pair.id;
            const isDragging = draggedPayload?.rightId === pair.id;
            const { badge, body } = splitLeadingChoiceLabel(pair.rightText);

            return (
              <button
                key={pair.id}
                type="button"
                disabled={isChecked}
                draggable={!isChecked}
                onDragStart={(e) =>
                  startDrag(e, {
                    rightId: pair.id,
                    sourceSlotId: placedInSlotId,
                  })
                }
                onDragEnd={endDrag}
                onClick={() => handleBankCardClick(pair.id)}
                className={`min-h-[44px] rounded-xl border-2 px-3.5 py-2.5 text-left transition-all flex items-start gap-2.5 disabled:cursor-default ${
                  isDragging
                    ? 'opacity-45 bg-sky-50 border-sky-400 cursor-grabbing'
                    : isPicked
                      ? 'bg-sky-50 border-sky-600 text-sky-950 ring-2 ring-sky-200 cursor-pointer'
                      : placedInSlotId
                        ? 'bg-slate-100/90 border-slate-200 text-slate-500 hover:border-sky-400 hover:text-slate-800 cursor-pointer'
                        : 'bg-white border-slate-300 text-slate-900 hover:border-sky-600 hover:bg-sky-50/70 shadow-2xs cursor-grab active:cursor-grabbing'
                }`}
              >
                {!isChecked && (
                  <GripVertical
                    className={`w-4 h-4 mt-1 shrink-0 ${
                      placedInSlotId ? 'text-slate-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span className="flex-1 text-sm sm:text-base font-semibold leading-snug">
                  {badge && (
                    <span
                      className={`font-extrabold mr-1.5 ${
                        placedInSlotId ? 'text-slate-500' : 'text-sky-800'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                  <span className={placedInSlotId ? 'line-through decoration-slate-400/80' : ''}>
                    {body}
                  </span>
                </span>
                {placedInLabel && (
                  <span className="text-xs font-bold text-slate-500 shrink-0 mt-0.5 tabular-nums">
                    → {placedInLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width Interactive Passage with Direct Drop/Click Blank Slots */}
      <div className="reading-paper-surface rounded-2xl p-5 sm:p-6 space-y-3.5">
        {spec.headingLines.length > 0 && (
          <div className="pb-2.5 border-b border-amber-200/80 space-y-1">
            {spec.headingLines.map((heading, idx) => (
              <p
                key={idx}
                className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-amber-950/85"
              >
                {heading}
              </p>
            ))}
          </div>
        )}

        <div
          className={`space-y-3.5 text-base sm:text-[18px] text-slate-900 font-medium ${
            spec.isSentenceLevel
              ? 'leading-[2.15] sm:leading-[2.25]'
              : 'leading-[2.35] sm:leading-[2.45]'
          }`}
        >
          {spec.paragraphs.map((para, pIdx) => (
            <p key={pIdx} className="m-0">
              {para.tokens.map((token, tIdx) =>
                token.type === 'text' ? (
                  <React.Fragment key={`p${pIdx}_t${tIdx}`}>
                    {token.text}
                  </React.Fragment>
                ) : (
                  renderSlot(token, `p${pIdx}_s${token.pairId}_${tIdx}`)
                ),
              )}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
