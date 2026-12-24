import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, Keyboard, MousePointerClick, RotateCcw } from 'lucide-react';
import {
  SentenceUnitSelection,
  SentenceUnitSpec,
  VietnameseSentenceSplitSpec,
  extractTnPhrases,
  getSelectedTnTokenIndices,
  normalizeUnitSelection,
  parseSentenceSplitState,
  parseSentenceSplitTextValues,
  serializeSentenceSplitState,
  toggleTnTokenIndex,
} from '../../utils/vietnameseEssayUX';
import {
  EssaySubpart,
  parseEssaySubparts,
  serializeEssaySubparts,
} from '../../utils/essaySubparts';

interface VietnameseSentenceSplitWorkspaceProps {
  questionId: string;
  spec: VietnameseSentenceSplitSpec;
  subparts: EssaySubpart[];
  valueText: string;
  isChecked: boolean;
  onChangeText: (nextText: string) => void;
}

function getSegmentTexts(
  unit: SentenceUnitSpec,
  sel: SentenceUnitSelection,
): { tnPhrases: string[]; cn: string; vn: string } | null {
  const tnPhrases = extractTnPhrases(unit, sel);
  const hasSlash =
    sel.slashAfterIndex !== null &&
    sel.slashAfterIndex >= 0 &&
    sel.slashAfterIndex < unit.tokens.length - 1;

  if (!hasSlash && tnPhrases.length === 0) {
    return null;
  }

  if (!hasSlash) {
    return { tnPhrases, cn: '', vn: '' };
  }

  const tnSet = new Set(getSelectedTnTokenIndices(unit, sel));
  const slashIdx = sel.slashAfterIndex!;
  const leftTokens: string[] = [];
  const rightTokens: string[] = [];

  for (let i = 0; i < unit.tokens.length; i += 1) {
    if (tnSet.has(i)) continue;
    if (i <= slashIdx) {
      leftTokens.push(unit.tokens[i]);
    } else {
      rightTokens.push(unit.tokens[i]);
    }
  }

  const left = leftTokens.join(' ').trim();
  const right = rightTokens.join(' ').trim();

  if (sel.isInverted) {
    return { tnPhrases, cn: right, vn: left };
  }
  return { tnPhrases, cn: left, vn: right };
}

/**
 * Full-width interactive workspace for Vietnamese Trạng ngữ / Chủ ngữ / Vị ngữ
 * (and Câu đảo ngữ) sentence analysis questions.
 *
 * - On Trạng ngữ questions (`supportsTrangNgu`), clicking any word directly toggles
 *   its dashed amber Trạng ngữ underline, while tapping the gap between two words
 *   places `/` to separate Chủ ngữ (1 solid sky line) and Vị ngữ (2 double emerald lines).
 * - On pure CN / VN questions, tapping either a word or the gap between words places `/`.
 * - Serializes 100% compatibly to `EssayAnswer.text` and supports toggling to manual typing.
 */
export const VietnameseSentenceSplitWorkspace: React.FC<
  VietnameseSentenceSplitWorkspaceProps
> = ({ questionId, spec, subparts, valueText, isChecked, onChangeText }) => {
  const [selections, setSelections] = useState<Record<string, SentenceUnitSelection[]>>(
    () => parseSentenceSplitState(spec, valueText),
  );
  const [textValues, setTextValues] = useState<Record<string, string>>(() =>
    parseSentenceSplitTextValues(spec, valueText),
  );
  const [manualMode, setManualMode] = useState(false);
  const [manualValues, setManualValues] = useState<Record<string, string>>(() =>
    spec.isSingleSentence ? {} : parseEssaySubparts(valueText, subparts),
  );
  const [singleManualText, setSingleManualText] = useState<string>(() =>
    spec.isSingleSentence ? valueText : '',
  );

  const lastSerializedRef = useRef<string>(valueText);
  const lastQuestionIdRef = useRef<string>(questionId);

  useEffect(() => {
    const questionChanged = lastQuestionIdRef.current !== questionId;
    const externalTextChange = valueText !== lastSerializedRef.current;
    if (questionChanged || externalTextChange) {
      lastQuestionIdRef.current = questionId;
      lastSerializedRef.current = valueText;
      setSelections(parseSentenceSplitState(spec, valueText));
      setTextValues(parseSentenceSplitTextValues(spec, valueText));
      if (spec.isSingleSentence) {
        setSingleManualText(valueText);
      } else {
        setManualValues(parseEssaySubparts(valueText, subparts));
      }
      if (questionChanged) {
        setManualMode(false);
      }
    }
  }, [questionId, spec, subparts, valueText]);

  const commitInteractiveState = (
    nextSelections: Record<string, SentenceUnitSelection[]>,
    nextTextValues: Record<string, string>,
  ) => {
    setSelections(nextSelections);
    setTextValues(nextTextValues);
    const serialized = serializeSentenceSplitState(spec, nextSelections, nextTextValues);
    lastSerializedRef.current = serialized;
    if (spec.isSingleSentence) {
      setSingleManualText(serialized);
    } else {
      setManualValues(parseEssaySubparts(serialized, subparts));
    }
    onChangeText(serialized);
  };

  const updateUnitSelection = (
    partKey: string,
    unitIdx: number,
    updater: (prev: SentenceUnitSelection) => SentenceUnitSelection,
  ) => {
    if (isChecked) return;
    const currentList = selections[partKey] ?? [];
    const partSpec = spec.subparts.find((p) => p.key === partKey);
    const unitCount = partSpec?.units.length ?? 1;
    const nextList: SentenceUnitSelection[] = Array.from({ length: unitCount }, (_, idx) => {
      const existing = currentList[idx] ?? {
        slashAfterIndex: null,
        tnEndIndex: null,
        isInverted: false,
      };
      return idx === unitIdx ? updater(existing) : existing;
    });
    commitInteractiveState({ ...selections, [partKey]: nextList }, textValues);
  };

  const handleHybridTextChange = (partKey: string, nextVal: string) => {
    if (isChecked) return;
    commitInteractiveState(selections, { ...textValues, [partKey]: nextVal });
  };

  const handleManualPartChange = (partKey: string, nextVal: string) => {
    if (isChecked) return;
    const nextManual = { ...manualValues, [partKey]: nextVal };
    setManualValues(nextManual);
    const serialized = serializeEssaySubparts(subparts, nextManual);
    lastSerializedRef.current = serialized;
    setSelections(parseSentenceSplitState(spec, serialized));
    setTextValues(parseSentenceSplitTextValues(spec, serialized));
    onChangeText(serialized);
  };

  const handleSingleManualChange = (nextVal: string) => {
    if (isChecked) return;
    setSingleManualText(nextVal);
    lastSerializedRef.current = nextVal;
    setSelections(parseSentenceSplitState(spec, nextVal));
    onChangeText(nextVal);
  };

  const hasTextSubparts = useMemo(
    () => spec.subparts.some((p) => p.kind === 'text'),
    [spec],
  );

  const totalItems = useMemo(() => {
    if (manualMode) {
      return spec.isSingleSentence ? 1 : subparts.length;
    }
    return spec.subparts.reduce(
      (acc, part) => acc + (part.kind === 'text' ? 1 : part.units.length),
      0,
    );
  }, [manualMode, spec, subparts.length]);

  const completedItems = useMemo(() => {
    if (manualMode) {
      if (spec.isSingleSentence) {
        return singleManualText.trim().length > 0 ? 1 : 0;
      }
      return subparts.filter((p) => (manualValues[p.key] ?? '').trim().length > 0).length;
    }
    let count = 0;
    for (const part of spec.subparts) {
      if (part.kind === 'text') {
        if ((textValues[part.key] ?? '').trim().length > 0) {
          count += 1;
        }
        continue;
      }
      const unitSels = selections[part.key] ?? [];
      for (let i = 0; i < part.units.length; i += 1) {
        if (unitSels[i]?.slashAfterIndex !== null && unitSels[i]?.slashAfterIndex !== undefined) {
          count += 1;
        }
      }
    }
    return count;
  }, [manualMode, manualValues, selections, singleManualText, spec, subparts, textValues]);

  const instructionText =
    spec.focus === 'tn_cn_vn'
      ? 'Bấm chọn trực tiếp từng từ để gạch chân Trạng ngữ, và chạm khoảng trống giữa hai từ để đặt dấu / tách Chủ ngữ – Vị ngữ.'
      : spec.focus === 'vi_ngu'
        ? 'Chạm vào khoảng trống giữa hai từ để đặt dấu / tách Chủ ngữ và Vị ngữ.'
        : 'Chạm trực tiếp vào khoảng trống giữa hai từ để đặt dấu / tách Chủ ngữ – Vị ngữ.';

  return (
    <div className="space-y-3.5">
      {/* Calm instruction & progress bar + mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <p className="text-sm font-semibold text-slate-700 leading-snug">
          {manualMode
            ? 'Nhập trực tiếp câu đã tách bằng dấu gạch chéo (/) vào ô dưới đây:'
            : instructionText}
        </p>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs sm:text-sm font-semibold text-slate-600 tabular-nums whitespace-nowrap">
            {manualMode || hasTextSubparts ? (
              <>
                Đã làm{' '}
                <strong className="text-slate-900">
                  {completedItems}/{totalItems}
                </strong>{' '}
                {spec.isSingleSentence ? 'câu' : 'mục'}
              </>
            ) : (
              <>
                Đã tách{' '}
                <strong className="text-slate-900">
                  {completedItems}/{totalItems}
                </strong>{' '}
                câu
              </>
            )}
          </span>

          {!isChecked && (
            <button
              type="button"
              onClick={() => setManualMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:border-sky-500 hover:text-sky-800 text-xs sm:text-sm font-bold text-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {manualMode ? (
                <>
                  <MousePointerClick className="w-3.5 h-3.5" />
                  <span>Chạm chọn trực tiếp</span>
                </>
              ) : (
                <>
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Tự gõ tay</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Dual-coded underline legend matching classroom convention (zero static pills) */}
      {!manualMode && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm font-semibold text-slate-600">
          {spec.supportsTrangNgu && (
            <span className="text-amber-950 underline decoration-amber-600 decoration-dashed decoration-2 underline-offset-[5px]">
              Trạng ngữ (bấm từ để gạch nét đứt)
            </span>
          )}
          <span className="text-sky-950 underline decoration-sky-600 decoration-solid decoration-2 underline-offset-[5px]">
            Chủ ngữ (1 gạch liền)
          </span>
          <span className="inline-flex items-center gap-1 text-slate-700">
            <span className="font-mono font-extrabold text-sky-700">/</span>
            <span>Chạm giữa hai từ</span>
          </span>
          <span className="text-emerald-950 underline decoration-emerald-600 decoration-double decoration-2 underline-offset-[5px]">
            Vị ngữ (2 gạch liền)
          </span>
        </div>
      )}

      {/* Manual Keyboard Mode */}
      {manualMode ? (
        spec.isSingleSentence ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
            <label
              htmlFor={`essay_${questionId}_single`}
              className="block text-base font-bold text-slate-900"
            >
              {spec.subparts[0]?.units[0]?.sentence}
            </label>
            <textarea
              id={`essay_${questionId}_single`}
              rows={2}
              disabled={isChecked}
              value={singleManualText}
              onChange={(e) => handleSingleManualChange(e.target.value)}
              placeholder="Ví dụ: Trạng ngữ (TN), Chủ ngữ / Vị ngữ..."
              className="w-full min-h-[72px] rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2.5 text-base leading-relaxed text-slate-950 placeholder:text-slate-400 focus-visible:outline-none focus-visible:bg-white focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-200 disabled:bg-slate-100 resize-y"
            />
          </div>
        ) : (
          <div className="space-y-3">
            {subparts.map((part) => {
              const inputId = `essay_${questionId}_${part.key}`;
              return (
                <div
                  key={part.key}
                  className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2"
                >
                  <label
                    htmlFor={inputId}
                    className="flex items-baseline gap-2 text-base font-bold text-slate-900 cursor-pointer"
                  >
                    <span className="font-display font-extrabold text-sky-700 shrink-0">
                      {part.label}
                    </span>
                    <span>{part.text}</span>
                  </label>
                  <textarea
                    id={inputId}
                    rows={2}
                    disabled={isChecked}
                    value={manualValues[part.key] ?? ''}
                    onChange={(e) => handleManualPartChange(part.key, e.target.value)}
                    placeholder={`Nhập câu trả lời ý ${part.label} (dùng / để tách CN – VN)...`}
                    className="w-full min-h-[64px] rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2 text-base leading-relaxed text-slate-950 placeholder:text-slate-400 focus-visible:outline-none focus-visible:bg-white focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-200 disabled:bg-slate-100 resize-y"
                  />
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Interactive Full-Width Click-Word (TN) & Click-Gap (/) Cards */
        <div className="space-y-3">
          {spec.subparts.map((part) => {
            if (part.kind === 'text') {
              const inputId = `essay_hybrid_${questionId}_${part.key}`;
              const val = textValues[part.key] ?? '';
              return (
                <div
                  key={part.key}
                  className={`rounded-2xl border bg-white px-4 py-3.5 sm:px-5 sm:py-4 space-y-2.5 transition-colors ${
                    val.trim().length > 0 ? 'border-sky-300/95 shadow-2xs' : 'border-slate-200'
                  }`}
                >
                  <label
                    htmlFor={inputId}
                    className="flex items-baseline gap-2.5 text-base font-bold text-slate-900 cursor-pointer"
                  >
                    <span className="font-display font-extrabold text-sky-700 shrink-0 min-w-[24px]">
                      {part.label}
                    </span>
                    <span className="leading-snug">{part.rawText}</span>
                  </label>
                  <textarea
                    id={inputId}
                    rows={2}
                    disabled={isChecked}
                    value={val}
                    onChange={(e) => handleHybridTextChange(part.key, e.target.value)}
                    placeholder={`Viết câu trả lời ý ${part.label}...`}
                    className="w-full min-h-[68px] rounded-xl border border-slate-300 bg-slate-50/40 px-3.5 py-2 text-base leading-relaxed text-slate-950 placeholder:text-slate-400 focus-visible:outline-none focus-visible:bg-white focus-visible:border-sky-600 focus-visible:ring-2 focus-visible:ring-sky-200 disabled:bg-slate-100 resize-y"
                  />
                </div>
              );
            }

            const partSels = selections[part.key] ?? [];
            const allPartDone = part.units.every(
              (u, idx) =>
                (partSels[idx]?.slashAfterIndex !== null &&
                  partSels[idx]?.slashAfterIndex !== undefined) ||
                getSelectedTnTokenIndices(u, partSels[idx] ?? {
                  slashAfterIndex: null,
                  tnEndIndex: null,
                  isInverted: false,
                }).length > 0,
            );

            return (
              <div
                key={part.key}
                className={`rounded-2xl border bg-white px-4 py-3.5 sm:px-5 sm:py-4 transition-colors ${
                  allPartDone ? 'border-sky-300/95 shadow-2xs' : 'border-slate-200'
                }`}
              >
                {part.heading && (
                  <div className="flex items-baseline gap-2.5 mb-2">
                    {!spec.isSingleSentence && (
                      <span className="font-display font-extrabold text-base sm:text-[17px] text-sky-700 shrink-0 min-w-[24px]">
                        {part.label}
                      </span>
                    )}
                    <p className="text-sm sm:text-[15px] font-bold text-slate-800 leading-snug">
                      {part.heading}
                    </p>
                  </div>
                )}

                {part.units.map((unit, uIdx) => {
                  const sel: SentenceUnitSelection = partSels[uIdx] ?? {
                    slashAfterIndex: null,
                    tnEndIndex: null,
                    isInverted: false,
                  };
                  const isSplit = sel.slashAfterIndex !== null;
                  const tnIndices = getSelectedTnTokenIndices(unit, sel);
                  const tnSet = new Set(tnIndices);
                  const segments = getSegmentTexts(unit, sel);
                  const allowDirectWordTn = part.supportsTrangNgu;

                  const handleToggleTnWord = (tokIdx: number) => {
                    if (isChecked || !allowDirectWordTn) return;
                    updateUnitSelection(part.key, uIdx, (prev) =>
                      toggleTnTokenIndex(unit, prev, tokIdx),
                    );
                  };

                  const handlePlaceSlashAfter = (tokIdx: number) => {
                    if (isChecked) return;
                    if (tokIdx < 0 || tokIdx >= unit.tokens.length - 1) return;

                    updateUnitSelection(part.key, uIdx, (prev) => {
                      const preservedTn = getSelectedTnTokenIndices(unit, prev);
                      // Clicking the already-active slash gap removes only the slash (keeps student's TN underlines)
                      if (prev.slashAfterIndex === tokIdx) {
                        return normalizeUnitSelection(unit, {
                          slashAfterIndex: null,
                          tnEndIndex: null,
                          tnTokenIndices: preservedTn,
                          isInverted: false,
                        });
                      }

                      const nextInverted =
                        prev.slashAfterIndex === null && unit.defaultInverted
                          ? true
                          : prev.isInverted;

                      return normalizeUnitSelection(unit, {
                        slashAfterIndex: tokIdx,
                        tnEndIndex: null,
                        tnTokenIndices: preservedTn,
                        isInverted: nextInverted,
                      });
                    });
                  };

                  const handleClearTn = () => {
                    if (isChecked) return;
                    updateUnitSelection(part.key, uIdx, (prev) =>
                      normalizeUnitSelection(unit, {
                        ...prev,
                        tnEndIndex: null,
                        tnTokenIndices: [],
                      }),
                    );
                  };

                  const handleToggleInverted = () => {
                    if (isChecked) return;
                    updateUnitSelection(part.key, uIdx, (prev) => ({
                      ...prev,
                      isInverted: !prev.isInverted,
                    }));
                  };

                  const handleClearSlash = () => {
                    if (isChecked) return;
                    updateUnitSelection(part.key, uIdx, (prev) =>
                      normalizeUnitSelection(unit, {
                        slashAfterIndex: null,
                        tnEndIndex: null,
                        tnTokenIndices: getSelectedTnTokenIndices(unit, prev),
                        isInverted: false,
                      }),
                    );
                  };

                  const showInlineLabel = !spec.isSingleSentence && !part.heading;

                  return (
                    <div
                      key={`${part.key}_${uIdx}`}
                      className={uIdx > 0 ? 'mt-3.5 pt-3.5 border-t border-slate-100' : ''}
                    >
                      <div className="flex items-start gap-2.5 sm:gap-3">
                        {showInlineLabel && (
                          <span className="font-display font-extrabold text-base sm:text-[17px] text-sky-700 pt-1.5 shrink-0 min-w-[24px]">
                            {uIdx === 0 ? part.label : ''}
                          </span>
                        )}

                        <div className="flex-1 min-w-0 space-y-2">
                          {part.units.length > 1 && (
                            <p className="text-xs font-bold text-slate-500">
                              Câu {uIdx + 1}:
                            </p>
                          )}

                          {/* Flowing Natural-Prose Word Stream: Direct Word Click (TN) + Between-Word Gap Click (/) */}
                          <div
                            className="flex flex-wrap items-center gap-y-2 text-[17px] sm:text-[19px] leading-snug font-medium text-slate-900"
                            role="group"
                            aria-label={`Phân tích câu ${part.label || '1'}${part.units.length > 1 ? ` câu ${uIdx + 1}` : ''}`}
                          >
                            {unit.tokens.map((tok, tokIdx) => {
                              const isLast = tokIdx === unit.tokens.length - 1;
                              const isSlashHere = sel.slashAfterIndex === tokIdx;
                              const isTnWord = tnSet.has(tokIdx);

                              let roleStyle = 'text-slate-900';
                              if (isTnWord) {
                                roleStyle =
                                  'bg-amber-50/95 text-amber-950 underline decoration-amber-600 decoration-dashed decoration-2 underline-offset-[5px]';
                              } else if (isSplit) {
                                if (tokIdx <= sel.slashAfterIndex!) {
                                  roleStyle = sel.isInverted
                                    ? 'bg-emerald-50/90 text-emerald-950 underline decoration-emerald-600 decoration-double decoration-2 underline-offset-[5px]'
                                    : 'bg-sky-50/90 text-sky-950 underline decoration-sky-600 decoration-solid decoration-2 underline-offset-[5px]';
                                } else {
                                  roleStyle = sel.isInverted
                                    ? 'bg-sky-50/90 text-sky-950 underline decoration-sky-600 decoration-solid decoration-2 underline-offset-[5px]'
                                    : 'bg-emerald-50/90 text-emerald-950 underline decoration-emerald-600 decoration-double decoration-2 underline-offset-[5px]';
                                }
                              }

                              const wordHoverStyle = allowDirectWordTn
                                ? isTnWord
                                  ? 'hover:bg-amber-100/90'
                                  : 'hover:bg-amber-50/80 hover:underline hover:decoration-amber-400 hover:decoration-dashed hover:decoration-2 hover:underline-offset-[5px]'
                                : 'hover:bg-sky-50/80';

                              return (
                                <React.Fragment key={`${part.key}_${uIdx}_t_${tokIdx}`}>
                                  {allowDirectWordTn ? (
                                    <button
                                      type="button"
                                      disabled={isChecked}
                                      aria-pressed={isTnWord}
                                      onClick={() => handleToggleTnWord(tokIdx)}
                                      title={
                                        isTnWord
                                          ? `Bỏ gạch chân Trạng ngữ cho từ "${tok}"`
                                          : `Bấm để gạch chân Trạng ngữ cho từ "${tok}"`
                                      }
                                      className={`inline-flex items-center min-h-[38px] px-1.5 rounded-md transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${wordHoverStyle} ${roleStyle}`}
                                    >
                                      {tok}
                                    </button>
                                  ) : isLast ? (
                                    <span
                                      className={`inline-flex items-center min-h-[38px] px-1 rounded-md transition-colors ${roleStyle}`}
                                    >
                                      {tok}
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      disabled={isChecked}
                                      onClick={() => handlePlaceSlashAfter(tokIdx)}
                                      title={`Đặt dấu / ngay sau từ "${tok}"`}
                                      className={`inline-flex items-center min-h-[38px] px-1 rounded-md transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${wordHoverStyle} ${roleStyle}`}
                                    >
                                      {tok}
                                    </button>
                                  )}

                                  {/* Explicit clickable gap directly BETWEEN adjacent words */}
                                  {!isLast && (
                                    <button
                                      type="button"
                                      disabled={isChecked}
                                      onClick={() => handlePlaceSlashAfter(tokIdx)}
                                      aria-label={
                                        isSlashHere
                                          ? `Xóa dấu / giữa "${tok}" và "${unit.tokens[tokIdx + 1]}"`
                                          : `Đặt dấu / giữa "${tok}" và "${unit.tokens[tokIdx + 1]}"`
                                      }
                                      title={
                                        isSlashHere
                                          ? 'Chạm để xóa dấu /'
                                          : `Chạm khoảng trống để đặt dấu / giữa "${tok}" và "${unit.tokens[tokIdx + 1]}"`
                                      }
                                      className={`group inline-flex items-center justify-center transition-all cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 select-none ${
                                        isSlashHere
                                          ? 'mx-1.5 min-w-[28px] h-8 px-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-mono text-base font-extrabold shadow-xs'
                                          : allowDirectWordTn
                                            ? 'mx-0.5 min-w-[18px] sm:min-w-[20px] h-9 rounded-md hover:bg-sky-100/90 hover:border hover:border-dashed hover:border-sky-400 focus-visible:bg-sky-100'
                                            : 'mx-0.5 min-w-[14px] sm:min-w-[16px] h-9 rounded-md hover:min-w-[22px] hover:bg-sky-100/90 hover:border hover:border-dashed hover:border-sky-400 focus-visible:min-w-[22px] focus-visible:bg-sky-100'
                                      }`}
                                    >
                                      {isSlashHere ? (
                                        '/'
                                      ) : (
                                        <span
                                          aria-hidden="true"
                                          className={`font-mono text-sm font-extrabold transition-opacity ${
                                            allowDirectWordTn
                                              ? 'text-slate-300 opacity-50 group-hover:text-sky-600 group-hover:opacity-100 group-focus-visible:text-sky-600 group-focus-visible:opacity-100'
                                              : 'text-sky-600 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                                          }`}
                                        >
                                          /
                                        </span>
                                      )}
                                    </button>
                                  )}
                                </React.Fragment>
                              );
                            })}
                          </div>

                          {/* Optional instructional note from the prompt (e.g., inverted sentence reminder) */}
                          {uIdx === 0 && part.note && (
                            <p className="text-xs sm:text-sm font-medium text-amber-900">
                              Lưu ý: {part.note}
                            </p>
                          )}

                          {/* Dual-coded Live Readout & Quick Controls */}
                          {segments ? (
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs sm:text-sm">
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-800 leading-relaxed">
                                {segments.tnPhrases.length > 0 && (
                                  <span>
                                    <strong className="text-amber-800">Trạng ngữ:</strong>{' '}
                                    <span>{segments.tnPhrases.join(' ; ')}</span>
                                  </span>
                                )}
                                {isSplit ? (
                                  sel.isInverted ? (
                                    <>
                                      <span>
                                        <strong className="text-emerald-800">
                                          Vị ngữ (đứng trước):
                                        </strong>{' '}
                                        <span>{segments.vn || '—'}</span>
                                      </span>
                                      <span aria-hidden="true" className="text-slate-300">
                                        /
                                      </span>
                                      <span>
                                        <strong className="text-sky-800">
                                          Chủ ngữ (đứng sau):
                                        </strong>{' '}
                                        <span>{segments.cn || '—'}</span>
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <span>
                                        <strong className="text-sky-800">Chủ ngữ:</strong>{' '}
                                        <span>{segments.cn || '—'}</span>
                                      </span>
                                      <span aria-hidden="true" className="text-slate-300">
                                        /
                                      </span>
                                      <span>
                                        <strong className="text-emerald-800">Vị ngữ:</strong>{' '}
                                        <span>{segments.vn || '—'}</span>
                                      </span>
                                    </>
                                  )
                                ) : (
                                  <span className="text-slate-500">
                                    · Chạm khoảng trống giữa hai từ để đặt dấu{' '}
                                    <span className="font-mono font-bold text-sky-700">/</span> tách CN – VN
                                  </span>
                                )}
                              </div>

                              {!isChecked && (
                                <div className="flex flex-wrap items-center gap-2 shrink-0">
                                  {allowDirectWordTn && tnIndices.length > 0 && (
                                    <button
                                      type="button"
                                      onClick={handleClearTn}
                                      className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50/80 hover:bg-amber-100 text-xs font-bold text-amber-900 transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      Bỏ gạch TN
                                    </button>
                                  )}

                                  {isSplit && unit.allowInvertedToggle && (
                                    <button
                                      type="button"
                                      onClick={handleToggleInverted}
                                      className={`inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-lg border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                                        sel.isInverted
                                          ? 'bg-indigo-600 border-indigo-700 text-white'
                                          : 'bg-white border-slate-300 text-slate-700 hover:border-indigo-400 hover:text-indigo-800'
                                      }`}
                                    >
                                      <ArrowLeftRight className="w-3.5 h-3.5" />
                                      <span>
                                        {sel.isInverted ? 'Câu đảo ngữ (VN / CN)' : 'Đánh dấu đảo ngữ'}
                                      </span>
                                    </button>
                                  )}

                                  {isSplit && (
                                    <button
                                      type="button"
                                      onClick={handleClearSlash}
                                      className="inline-flex items-center gap-1 min-h-[34px] px-2 py-1 rounded-lg text-xs font-bold text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      <RotateCcw className="w-3.5 h-3.5" />
                                      <span>Xóa dấu /</span>
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          ) : (
                            !isChecked && (
                              <p className="text-xs text-slate-500">
                                {allowDirectWordTn ? (
                                  <>
                                    Bấm trực tiếp vào từng từ để gạch chân{' '}
                                    <span className="font-bold text-amber-800">Trạng ngữ</span>, chạm dấu{' '}
                                    <span className="font-mono font-bold text-sky-700">/</span> giữa hai từ để tách CN – VN
                                  </>
                                ) : (
                                  <>
                                    Chạm vào khoảng trống giữa hai từ để đặt dấu{' '}
                                    <span className="font-mono font-bold text-sky-700">/</span>
                                  </>
                                )}
                              </p>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
