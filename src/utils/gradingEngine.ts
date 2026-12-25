import {
  ConvenientCalcQuestion,
  Question,
  QuestionGradeResult,
  GradedRubricItem,
  UserAnswer,
} from '../types/curriculum';

/**
 * Normalize Vietnamese math expressions and decimal numbers:
 * - Removes spaces
 * - Unifies decimal comma/dot (',' -> '.')
 * - Unifies multiplication/division operators ('x', 'X', '*' -> '×'; '/', '÷' -> ':')
 * - Lowercases text
 */
export function normalizeMathText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/[x*·]/g, '×')
    .replace(/[÷/]/g, ':')
    .replace(/[–—−]/g, '-');
}

export function normalizeVietnameseText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .replace(/[.,!?;:"'()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ');
}

export function stripVietnameseTones(input: string): string {
  return normalizeVietnameseText(input)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function roundPoints(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Determines whether a convenient_calc question should render as a single
 * free-form blank essay workspace (e.g., "Tính bằng cách thuận tiện nhất",
 * "Tính giá trị biểu thức") versus independent sub-items ("Ý a)", "Ý b)").
 */
export function isFreeFormConvenientCalc(question: ConvenientCalcQuestion): boolean {
  if (question.subjectId !== 'toan' && question.subjectId !== 'toan_violympic') {
    return false;
  }
  return (
    question.steps.some((s) => /^Bước\s*\d+/i.test(s.label)) ||
    (/thuận tiện/i.test(question.prompt) && question.steps.length <= 3) ||
    (/giá trị của biểu thức/i.test(question.prompt) && question.steps.length <= 2)
  );
}

/**
 * Fisher-Yates shuffle returning a new array of IDs.
 * When ensureDifferent is true and there are at least 2 distinct items,
 * guarantees the returned order differs from the input order.
 */
export function shuffleIds(ids: string[], ensureDifferent = false): string[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (
    ensureDifferent &&
    copy.length > 1 &&
    copy.every((id, idx) => id === ids[idx])
  ) {
    const first = copy.shift();
    if (first !== undefined) copy.push(first);
  }
  return copy;
}

/**
 * Extracts the Part number (e.g., "Part 1", "Part 25", or ID pattern "_p03_")
 * when a question belongs to a numbered multi-Part review pack.
 */
export function extractPartNumber(question?: Question): number | null {
  if (!question) return null;
  const promptMatch = question.prompt.match(/^\s*Part\s+(\d+)\b/i);
  if (promptMatch) {
    const num = Number(promptMatch[1]);
    if (Number.isFinite(num)) return num;
  }
  const idMatch = question.id.match(/_p(\d+)_/i);
  if (idMatch) {
    const num = Number(idMatch[1]);
    if (Number.isFinite(num)) return num;
  }
  return null;
}

/**
 * Shuffles question order on retry/restart:
 * - For multi-Part exams/packs (such as Đảo Tiếng Anh Parts 1–25), preserves the
 *   strict ascending order of Parts (Part 1 → Part 2 → ... → Part 25) while
 *   randomizing the question order inside every Part.
 * - For non-Part question lists, shuffles the entire list with ensureDifferent=true.
 */
export function shuffleQuestionIdsPreservingParts(
  questionIds: string[],
  questionMap: Record<string, Question>,
): string[] {
  if (questionIds.length <= 1) return [...questionIds];

  // Keep listening questions (tied to an audio recording track) in strict original order
  // so Questions 1..5 always match the exact sequence spoken in the audio file.
  const listeningIds: string[] = [];
  const otherIds: string[] = [];
  for (const id of questionIds) {
    if (questionMap[id]?.audioUrl || questionMap[id]?.audioScript) {
      listeningIds.push(id);
    } else {
      otherIds.push(id);
    }
  }

  const partBuckets = new Map<number, string[]>();
  const nonPartIds: string[] = [];

  for (const id of otherIds) {
    const partNum = extractPartNumber(questionMap[id]);
    if (partNum !== null) {
      const bucket = partBuckets.get(partNum);
      if (bucket) {
        bucket.push(id);
      } else {
        partBuckets.set(partNum, [id]);
      }
    } else {
      nonPartIds.push(id);
    }
  }

  // No Part markers detected -> keep listening intact, shuffle remaining questions
  if (partBuckets.size === 0) {
    const shuffledRest = otherIds.length > 1 ? shuffleIds(otherIds, true) : otherIds;
    return [...listeningIds, ...shuffledRest];
  }

  const sortedPartNumbers = Array.from(partBuckets.keys()).sort((a, b) => a - b);
  const result: string[] = [...listeningIds];

  for (const partNum of sortedPartNumbers) {
    const bucket = partBuckets.get(partNum)!;
    if (bucket.length > 1) {
      result.push(...shuffleIds(bucket, true));
    } else {
      result.push(...bucket);
    }
  }

  if (nonPartIds.length > 1) {
    result.push(...shuffleIds(nonPartIds, true));
  } else if (nonPartIds.length === 1) {
    result.push(...nonPartIds);
  }

  return result;
}

/**
 * Determines whether the learner has meaningfully attempted a question
 * (Used to unlock the 3-step hint mechanism!)
 */
export function hasAttemptedQuestion(question: Question, answer?: UserAnswer): boolean {
  if (!answer) return false;
  switch (question.type) {
    case 'multiple_choice':
      return answer.kind === 'multiple_choice' && answer.selectedOptionId.length > 0;
    case 'multi_part_choice':
      return (
        answer.kind === 'multi_part_choice' &&
        Object.keys(answer.selections).length > 0
      );
    case 'vertical_math':
      return answer.kind === 'vertical_math' && answer.resultText.trim().length > 0;
    case 'convenient_calc':
      return (
        answer.kind === 'convenient_calc' &&
        ((answer.freeText?.trim().length ?? 0) > 0 ||
          Object.values(answer.stepValues).some((v) => v.trim().length > 0))
      );
    case 'drag_drop':
      return (
        answer.kind === 'drag_drop' && Object.keys(answer.placements).length > 0
      );
    case 'word_problem':
      return (
        answer.kind === 'word_problem' &&
        ((answer.freeText?.trim().length ?? 0) > 0 ||
          answer.finalAnswerText.trim().length > 0 ||
          Object.values(answer.steps).some(
            (s) =>
              s.statementIndex !== null ||
              s.expressionText.trim().length > 0 ||
              s.resultText.trim().length > 0,
          ))
      );
    case 'essay':
      return answer.kind === 'essay' && answer.text.trim().length >= 8;
    case 'sentence_order':
      return answer.kind === 'sentence_order' && answer.selectedIndices.length > 0;
    case 'matching_pairs':
      return (
        answer.kind === 'matching_pairs' &&
        Object.keys(answer.matches).length > 0
      );
  }
}

/**
 * Joins ordered word chips into a natural sentence, collapsing stray spaces
 * before punctuation like '.', '?', '!', ',', ';', ':'.
 */
export function buildSentenceFromIndices(words: string[], indices: number[]): string {
  return indices
    .map((idx) => words[idx])
    .filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
    .join(' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeEnglishSentence(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeEnglishFlexible(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[–—-]/g, ' ')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\bhe's\b/g, 'he is')
    .replace(/\bshe's\b/g, 'she is')
    .replace(/\bit's\b/g, 'it is')
    .replace(/\bwhat's\b/g, 'what is')
    .replace(/\bwhen's\b/g, 'when is')
    .replace(/\bwhere's\b/g, 'where is')
    .replace(/\bthey're\b/g, 'they are')
    .replace(/\bwe're\b/g, 'we are')
    .replace(/\byou're\b/g, 'you are')
    .replace(/\bdon't\b/g, 'do not')
    .replace(/\bdoesn't\b/g, 'does not')
    .replace(/\bisn't\b/g, 'is not')
    .replace(/\baren't\b/g, 'are not')
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bcan not\b/g, 'cannot')
    .replace(/\bthere's\b/g, 'there is')
    .replace(/\bthat's\b/g, 'that is')
    .replace(/\bviet nam\b/g, 'vietnam')
    .replace(/[.,!?;:"()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesEnglishFillAnswer(
  userValue: string,
  accepted: string[],
): boolean {
  const normUser = normalizeEnglishFlexible(userValue);
  if (!normUser) return false;
  const compactUser = normUser.replace(/\s+/g, '');
  return accepted.some((acc) => {
    const normAcc = normalizeEnglishFlexible(acc);
    if (!normAcc) return false;
    if (normAcc === normUser) return true;
    // Allow missing-letter answers typed with or without spaces/commas (e.g., "g u" or "gu")
    if (compactUser.length > 0 && compactUser === normAcc.replace(/\s+/g, '')) {
      return true;
    }
    return false;
  });
}

function normalizePunctuationFillToken(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, '')
    .replace(/：/g, ':')
    .replace(/？/g, '?')
    .replace(/！/g, '!')
    .replace(/，/g, ',')
    .replace(/；/g, ';')
    .replace(/。/g, '.')
    .replace(/[‘’]/g, "'");
}

function normalizeVietnameseFillPhrase(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize('NFC')
    .replace(/[–—\-/]/g, ' ')
    .replace(/[.,!?;:"'()[\]{}“”‘’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesVietnameseFillAnswer(
  userValue: string,
  accepted: string[],
): boolean {
  const punctUser = normalizePunctuationFillToken(userValue);
  if (!punctUser) return false;

  // Handle pure punctuation fill-in-the-blank answers (e.g., ":", "?", "“", "”", '"', ",", ".")
  const hasPurePunctuationAccepted = accepted.some(
    (acc) =>
      normalizePunctuationFillToken(acc).length > 0 &&
      normalizeVietnameseFillPhrase(acc).length === 0,
  );
  if (hasPurePunctuationAccepted) {
    const straightQuoteUser = punctUser.replace(/[“”«»]/g, '"');
    const punctMatched = accepted.some((acc) => {
      const punctAcc = normalizePunctuationFillToken(acc);
      if (!punctAcc || normalizeVietnameseFillPhrase(acc).length > 0) {
        return false;
      }
      if (punctUser === punctAcc) return true;
      // Allow straight keyboard quote `"` or OS smart-quotes whenever `"` is accepted
      if (punctAcc === '"' && straightQuoteUser === '"') return true;
      return false;
    });
    if (punctMatched) return true;
  }

  const normUser = normalizeVietnameseFillPhrase(userValue);
  if (!normUser) return false;
  const plainUser = stripVietnameseTones(normUser);
  const compactUser = plainUser.replace(/\s+/g, '');

  return accepted.some((acc) => {
    const normAcc = normalizeVietnameseFillPhrase(acc);
    if (!normAcc) return false;
    if (normAcc === normUser) return true;
    const plainAcc = stripVietnameseTones(normAcc);
    if (plainAcc === plainUser) return true;
    // Accept hyphenated/spaced scientific terms such as "ô-xi" / "oxi", "các-bô-níc" / "cacbonic", "vắc-xin" / "vacxin"
    if (compactUser.length >= 2 && compactUser === plainAcc.replace(/\s+/g, '')) {
      return true;
    }
    return false;
  });
}

function stripIntegerThousandsSeparators(input: string): string {
  const compact = input.trim().replace(/\s+/g, '');
  if (/^\d{1,3}([.,]\d{3})+$/.test(compact)) {
    return compact.replace(/[.,]/g, '');
  }
  return compact;
}

export function matchesMathAnswer(userValue: string, accepted: string[]): boolean {
  const normalizedUser = normalizeMathText(userValue);
  if (!normalizedUser) return false;
  const userIntCandidate = stripIntegerThousandsSeparators(userValue);
  return accepted.some((acc) => {
    const normAcc = normalizeMathText(acc);
    if (normAcc === normalizedUser) return true;
    // Also accept 387.789 or 387,789 when expected answer is pure integer 387789
    if (/^\d{4,}$/.test(normAcc) && userIntCandidate === normAcc) {
      return true;
    }
    return false;
  });
}

/**
 * Extracts normalized numeric strings from a free-form solution text
 * (supporting thousands separators like "1 250", "1.250", "1,250" as well as plain numbers).
 */
function extractNumbersFromFreeText(text: string): Set<string> {
  const found = new Set<string>();
  // Match formatted thousands integers like 1 250 or 378.881 or 1,250
  const groupedMatches = text.match(/\b\d{1,3}(?:[\s.,]\d{3})+\b/g) ?? [];
  for (const m of groupedMatches) {
    found.add(m.replace(/[\s.,]/g, ''));
  }
  // Match plain integers & decimals
  const plainMatches = text.match(/\b\d+(?:[.,]\d+)?\b/g) ?? [];
  for (const m of plainMatches) {
    found.add(m.replace(',', '.'));
  }
  return found;
}

/**
 * Checks whether a free-form math workspace text contains any of the accepted
 * expressions or numeric answers.
 */
function freeTextContainsMath(freeText: string, accepted: string[]): boolean {
  const trimmed = freeText.trim();
  if (!trimmed) return false;

  const compactText = normalizeMathText(trimmed);
  const compactNoThousands = compactText.replace(
    /(^|[^0-9])(\d{1,3}(?:\.\d{3})+)(?=[^0-9]|$)/g,
    (_full, prefix: string, num: string) => prefix + num.replace(/\./g, ''),
  );
  const numbersInText = extractNumbersFromFreeText(trimmed);

  // Also check each line / '=' segment individually
  const segments = trimmed
    .split(/[\n;=]+/)
    .map((seg) => seg.trim())
    .filter(Boolean);

  for (const acc of accepted) {
    const normAcc = normalizeMathText(acc);
    if (!normAcc) continue;

    // Pure number match: check standalone extracted number tokens so "4" doesn't match "24"
    if (/^\d+(?:\.\d+)?$/.test(normAcc)) {
      if (numbersInText.has(normAcc)) return true;
      continue;
    }

    // Expression match (e.g., "125×(7+3)", "6×4", "24-4")
    if (compactText.includes(normAcc) || compactNoThousands.includes(normAcc)) {
      return true;
    }

    // Segment exact match
    if (segments.some((seg) => matchesMathAnswer(seg, [acc]))) {
      return true;
    }
  }

  return false;
}

/**
 * Grade any interactive question with full per-item rubric breakdown
 */
export function gradeQuestion(
  question: Question,
  answer?: UserAnswer,
): QuestionGradeResult {
  const items: GradedRubricItem[] = [];

  switch (question.type) {
    case 'multiple_choice': {
      const selectedId =
        answer?.kind === 'multiple_choice' ? answer.selectedOptionId : '';
      const selectedOpt = question.options.find((o) => o.id === selectedId);
      const correctOpt = question.options.find(
        (o) => o.id === question.correctOptionId,
      );
      const isCorrect = selectedId === question.correctOptionId;
      const stripUnderlineTags = (s: string) => s.replace(/<\/?u>/gi, '');
      items.push({
        id: 'mc_choice',
        label: 'Chọn đáp án đúng',
        earned: isCorrect ? question.points : 0,
        max: question.points,
        isCorrect,
        userDisplay: selectedOpt
          ? stripUnderlineTags(selectedOpt.text)
          : 'Chưa chọn đáp án',
        expectedDisplay: correctOpt ? stripUnderlineTags(correctOpt.text) : '',
        note: question.explanation,
      });
      break;
    }

    case 'multi_part_choice': {
      const selections =
        answer?.kind === 'multi_part_choice' ? answer.selections : {};
      const trueLabel =
        question.trueLabel ?? (question.subjectId === 'tieng_anh' ? 'True' : 'Đúng');
      const falseLabel =
        question.falseLabel ?? (question.subjectId === 'tieng_anh' ? 'False' : 'Sai');
      for (const stmt of question.statements) {
        const picked = selections[stmt.id];
        const isCorrect = picked === stmt.isTrue;
        items.push({
          id: stmt.id,
          label: `Ý ${stmt.label}: ${stmt.text}`,
          earned: isCorrect ? stmt.points : 0,
          max: stmt.points,
          isCorrect,
          userDisplay:
            picked === undefined ? 'Chưa chọn' : picked ? trueLabel : falseLabel,
          expectedDisplay: stmt.isTrue ? trueLabel : falseLabel,
          note: stmt.explanation,
        });
      }
      break;
    }

    case 'vertical_math': {
      const ans = answer?.kind === 'vertical_math' ? answer : undefined;
      const resultCorrect = matchesMathAnswer(
        ans?.resultText ?? '',
        question.finalResult.acceptedAnswers,
      );
      items.push({
        id: 'result',
        label: `Kết quả phép tính ${question.operandA} ${question.operator} ${question.operandB}`,
        earned: resultCorrect ? question.points : 0,
        max: question.points,
        isCorrect: resultCorrect,
        userDisplay: ans?.resultText.trim()
          ? ans.resultText.trim()
          : 'Chưa nhập kết quả',
        expectedDisplay: question.finalResult.displayAnswer,
      });
      break;
    }

    case 'convenient_calc': {
      const ans = answer?.kind === 'convenient_calc' ? answer : undefined;
      const useFreeForm =
        isFreeFormConvenientCalc(question) &&
        (ans?.freeText !== undefined ||
          !ans ||
          Object.values(ans.stepValues).every((v) => !v.trim()));

      if (useFreeForm) {
        const rawText = ans?.freeText?.trim() ?? '';
        const stepMatches = question.steps.map((step) =>
          freeTextContainsMath(rawText, step.acceptedAnswers),
        );

        // Also accept valid equivalent intermediate grouping when final answer is right
        // e.g., "(7 + 3) × 125" or "125 × 10 = 1 250"
        const hasAnyEquation = /=/.test(rawText) && rawText.length >= 6;
        const finalStepIdx = question.steps.length - 1;
        const finalMatched = finalStepIdx >= 0 ? stepMatches[finalStepIdx] : false;

        question.steps.forEach((step, idx) => {
          const isMatched =
            stepMatches[idx] ||
            (idx < finalStepIdx && finalMatched && hasAnyEquation && /[×x*+()\-:]/.test(rawText));

          items.push({
            id: step.id,
            label: step.label,
            earned: isMatched ? step.points : 0,
            max: step.points,
            isCorrect: isMatched,
            userDisplay: rawText
              ? isMatched
                ? 'Đã trình bày đúng trong bài làm'
                : 'Chưa thấy bước / kết quả khớp đáp án chuẩn'
              : 'Chưa làm bài',
            expectedDisplay: step.displayAnswer,
          });
        });
      } else {
        const stepValues = ans?.stepValues ?? {};
        const isEnglishFill = question.subjectId === 'tieng_anh';
        const isMathFill =
          question.subjectId === 'toan' || question.subjectId === 'toan_violympic';
        for (const step of question.steps) {
          const userVal = stepValues[step.id] ?? '';
          const isCorrect = isEnglishFill
            ? matchesEnglishFillAnswer(userVal, step.acceptedAnswers)
            : isMathFill
              ? matchesMathAnswer(userVal, step.acceptedAnswers)
              : matchesVietnameseFillAnswer(userVal, step.acceptedAnswers);
          items.push({
            id: step.id,
            label: step.label,
            earned: isCorrect ? step.points : 0,
            max: step.points,
            isCorrect,
            userDisplay: userVal.trim() || 'Chưa điền ý này',
            expectedDisplay: step.displayAnswer,
          });
        }
      }
      break;
    }

    case 'drag_drop': {
      const placements =
        answer?.kind === 'drag_drop' ? answer.placements : {};
      for (const zone of question.zones) {
        for (const expectedItemId of zone.acceptedItemIds) {
          const itemObj = question.items.find((it) => it.id === expectedItemId);
          const placedZoneId = placements[expectedItemId];
          const placedZone = question.zones.find((z) => z.id === placedZoneId);
          const isCorrect = placedZoneId === zone.id;
          items.push({
            id: `${zone.id}_${expectedItemId}`,
            label: `Thẻ "${itemObj?.label ?? expectedItemId}"`,
            earned: isCorrect ? zone.pointsPerItem : 0,
            max: zone.pointsPerItem,
            isCorrect,
            userDisplay: placedZone ? placedZone.label : 'Chưa đặt vào nhóm',
            expectedDisplay: zone.label,
          });
        }
      }
      break;
    }

    case 'word_problem': {
      const ans = answer?.kind === 'word_problem' ? answer : undefined;
      const hasLegacyStructured =
        ans &&
        !ans.freeText?.trim() &&
        (ans.finalAnswerText.trim().length > 0 ||
          Object.values(ans.steps).some(
            (s) =>
              s.statementIndex !== null ||
              s.expressionText.trim().length > 0 ||
              s.resultText.trim().length > 0,
          ));

      if (!hasLegacyStructured) {
        const rawText = ans?.freeText?.trim() ?? '';
        for (const step of question.steps) {
          const stepMax = roundPoints(step.statementPoints + step.calculationPoints);
          const exprOk = freeTextContainsMath(rawText, step.acceptedExpressions);
          const resOk = freeTextContainsMath(rawText, step.acceptedResults);
          const bothOk = exprOk && resOk;
          const partialOk = !bothOk && (exprOk || resOk);
          const earned = bothOk
            ? stepMax
            : partialOk
              ? roundPoints(stepMax / 2)
              : 0;

          items.push({
            id: `${step.id}_free`,
            label: `${step.stepTitle}: ${step.statementOptions[step.correctStatementIndex]}`,
            earned,
            max: stepMax,
            isCorrect: bothOk,
            userDisplay: rawText
              ? bothOk
                ? 'Đã nêu đúng phép tính và kết quả'
                : partialOk
                  ? exprOk
                    ? 'Đúng phép tính, cần kiểm tra lại kết quả'
                    : 'Đúng kết quả, cần ghi rõ phép tính'
                  : 'Chưa có phép tính / kết quả của bước này'
              : 'Chưa làm bài',
            expectedDisplay: `${step.displayExpression} = ${step.displayResult} (${step.unit})`,
          });
        }

        const finalOk = freeTextContainsMath(rawText, question.acceptedFinalAnswers);
        items.push({
          id: 'final_answer',
          label: question.finalAnswerLabel,
          earned: finalOk ? question.finalAnswerPoints : 0,
          max: question.finalAnswerPoints,
          isCorrect: finalOk,
          userDisplay: rawText
            ? finalOk
              ? 'Đã ghi đúng đáp số'
              : 'Chưa thấy đáp số chính xác trong bài làm'
            : 'Chưa ghi đáp số',
          expectedDisplay: `${question.displayFinalAnswer} ${question.finalAnswerUnit}`,
        });
      } else {
        for (const step of question.steps) {
          const stepAns = ans?.steps[step.id];
          const stmtCorrect =
            stepAns?.statementIndex === step.correctStatementIndex;
          items.push({
            id: `${step.id}_stmt`,
            label: `${step.stepTitle} — Lời giải`,
            earned: stmtCorrect ? step.statementPoints : 0,
            max: step.statementPoints,
            isCorrect: stmtCorrect,
            userDisplay:
              stepAns && stepAns.statementIndex !== null
                ? step.statementOptions[stepAns.statementIndex] ?? 'Chưa chọn'
                : 'Chưa chọn lời giải',
            expectedDisplay: step.statementOptions[step.correctStatementIndex],
          });

          const exprOk = matchesMathAnswer(
            stepAns?.expressionText ?? '',
            step.acceptedExpressions,
          );
          const resOk = matchesMathAnswer(
            stepAns?.resultText ?? '',
            step.acceptedResults,
          );
          const bothOk = exprOk && resOk;
          const partialOk = !bothOk && (exprOk || resOk);
          const calcEarned = bothOk
            ? step.calculationPoints
            : partialOk
              ? roundPoints(step.calculationPoints / 2)
              : 0;

          items.push({
            id: `${step.id}_calc`,
            label: `${step.stepTitle} — Phép tính và kết quả`,
            earned: calcEarned,
            max: step.calculationPoints,
            isCorrect: bothOk,
            userDisplay:
              stepAns?.expressionText.trim() || stepAns?.resultText.trim()
                ? `${stepAns?.expressionText.trim() || '?'} = ${stepAns?.resultText.trim() || '?'} (${step.unit})`
                : 'Chưa nhập phép tính',
            expectedDisplay: `${step.displayExpression} = ${step.displayResult} (${step.unit})`,
          });
        }

        const finalOk = matchesMathAnswer(
          ans?.finalAnswerText ?? '',
          question.acceptedFinalAnswers,
        );
        items.push({
          id: 'final_answer',
          label: question.finalAnswerLabel,
          earned: finalOk ? question.finalAnswerPoints : 0,
          max: question.finalAnswerPoints,
          isCorrect: finalOk,
          userDisplay: ans?.finalAnswerText.trim()
            ? `${ans.finalAnswerText.trim()} ${question.finalAnswerUnit}`
            : 'Chưa ghi đáp số',
          expectedDisplay: `${question.displayFinalAnswer} ${question.finalAnswerUnit}`,
        });
      }
      break;
    }

    case 'essay': {
      const rawText = answer?.kind === 'essay' ? answer.text : '';
      const normWithTones = normalizeVietnameseText(rawText);
      const normNoTones = stripVietnameseTones(rawText);
      const compactMath = normalizeMathText(rawText);
      const compactNoSep = compactMath.replace(/[.,]/g, '');

      for (const crit of question.criteria) {
        let matchedCount = 0;
        for (const kw of crit.keywords) {
          const kwWithTones = normalizeVietnameseText(kw);
          const kwNoTones = stripVietnameseTones(kw);
          const hasDigit = /\d/.test(kw);
          const kwCompactMath = hasDigit ? normalizeMathText(kw) : '';
          const kwCompactNoSep = hasDigit ? kwCompactMath.replace(/[.,]/g, '') : '';
          if (
            normWithTones.includes(kwWithTones) ||
            normNoTones.includes(kwNoTones) ||
            (hasDigit &&
              kwCompactMath.length >= 2 &&
              (compactMath.includes(kwCompactMath) ||
                compactNoSep.includes(kwCompactNoSep)))
          ) {
            matchedCount += 1;
          }
        }
        const requiredMatches = Math.max(1, crit.minMatches ?? 1);
        const isCorrect = matchedCount >= requiredMatches;
        items.push({
          id: crit.id,
          label: crit.label,
          earned: isCorrect ? crit.points : 0,
          max: crit.points,
          isCorrect,
          userDisplay: rawText.trim()
            ? isCorrect
              ? 'Đã nêu đúng ý trọng tâm'
              : 'Chưa đủ từ khóa / ý chính của tiêu chí này'
            : 'Chưa viết câu trả lời',
          expectedDisplay: crit.sampleDetail || crit.label,
        });
      }
      break;
    }

    case 'sentence_order': {
      const selectedIndices =
        answer?.kind === 'sentence_order' ? answer.selectedIndices : [];
      const userSentence = buildSentenceFromIndices(question.words, selectedIndices);
      const normUser = normalizeEnglishSentence(userSentence);
      const acceptedList = [
        question.correctSentence,
        ...(question.acceptedSentences ?? []),
      ];
      const isCorrect =
        normUser.length > 0 &&
        acceptedList.some((acc) => normalizeEnglishSentence(acc) === normUser);

      items.push({
        id: 'sentence_order_main',
        label: 'Sắp xếp thành câu hoàn chỉnh',
        earned: isCorrect ? question.points : 0,
        max: question.points,
        isCorrect,
        userDisplay: userSentence || 'Chưa sắp xếp câu',
        expectedDisplay: question.correctSentence,
        note: question.translationHint,
      });
      break;
    }

    case 'matching_pairs': {
      const matches = answer?.kind === 'matching_pairs' ? answer.matches : {};
      const pairCount = Math.max(1, question.pairs.length);
      const basePerPair = roundPoints(question.points / pairCount);

      question.pairs.forEach((pair, idx) => {
        const isLast = idx === question.pairs.length - 1;
        const pairPoints = isLast
          ? roundPoints(question.points - basePerPair * (pairCount - 1))
          : basePerPair;
        const chosenRightId = matches[pair.id];
        const chosenPair = question.pairs.find((p) => p.id === chosenRightId);
        const isCorrect = chosenRightId === pair.id;

        items.push({
          id: `match_${pair.id}`,
          label: `Nối "${pair.leftText}"`,
          earned: isCorrect ? pairPoints : 0,
          max: pairPoints,
          isCorrect,
          userDisplay: chosenPair ? chosenPair.rightText : 'Chưa nối',
          expectedDisplay: pair.rightText,
        });
      });
      break;
    }
  }

  const earnedPoints = roundPoints(
    items.reduce((sum, item) => sum + item.earned, 0),
  );
  const maxPoints = roundPoints(
    items.reduce((sum, item) => sum + item.max, 0) || question.points,
  );

  let status: 'correct' | 'partial' | 'wrong' = 'wrong';
  if (earnedPoints >= maxPoints && maxPoints > 0) {
    status = 'correct';
  } else if (earnedPoints > 0) {
    status = 'partial';
  }

  const summaryFeedback =
    status === 'correct'
      ? 'Xuất sắc! Con đã đạt điểm tối đa cho câu hỏi này.'
      : status === 'partial'
        ? `Rất cố gắng! Con đạt ${earnedPoints}/${maxPoints} điểm. Hãy xem hướng dẫn chấm điểm chi tiết nhé.`
        : 'Chưa chính xác. Con hãy xem hướng dẫn chấm điểm và lời giải 3 bước nhé.';

  return {
    questionId: question.id,
    earnedPoints,
    maxPoints,
    status,
    items,
    summaryFeedback,
  };
}

/**
 * Only Exam Set ("Bộ đề") sessions display point scoring.
 * Regular lesson, topic, and wrong-question practice sessions across all subjects
 * only show correct/incorrect feedback and total correct question count.
 */
export function shouldShowPointsForMode(mode?: string | null): boolean {
  return mode === 'exam';
}

export function getGradeSummaryFeedback(
  grade: Pick<QuestionGradeResult, 'status' | 'earnedPoints' | 'maxPoints' | 'summaryFeedback'>,
  showPoints: boolean,
): string {
  if (showPoints) {
    return grade.summaryFeedback;
  }
  if (grade.status === 'correct') {
    return 'Xuất sắc! Con đã trả lời chính xác câu hỏi này.';
  }
  if (grade.status === 'partial') {
    return 'Rất cố gắng! Con đã làm đúng một phần. Hãy xem chi tiết đáp án để bổ sung các ý còn thiếu nhé.';
  }
  return 'Chưa chính xác. Con hãy xem đáp án chuẩn và lời giải 3 bước nhé.';
}

