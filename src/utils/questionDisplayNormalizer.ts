import {
  ConvenientCalcQuestion,
  ConvenientCalcStep,
  DragDropItem,
  DragDropQuestion,
  DragDropZone,
  EssayQuestion,
  MatchingPairItem,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultiPartStatement,
  MultipleChoiceOption,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
} from '../types/curriculum';

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function distributePoints(total: number, count: number): number[] {
  if (count <= 0) return [];
  const base = round2(total / count);
  const arr = Array.from({ length: count }, () => base);
  const sumExceptLast = round2(base * (count - 1));
  arr[count - 1] = Math.max(0.05, round2(total - sumExceptLast));
  return arr;
}

function stripLeadingNumber(text: string): string {
  return text.trim().replace(/^\d+\.\s*/, '').trim();
}

function splitSlashAlternatives(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const variants = new Set<string>([trimmed]);

  // Handle inline slash alternatives like "Yes, I / we do." or "cannot / can't"
  if (/^\s*[^/]+\s*\/\s*[^/]+\s*$/.test(trimmed) && !trimmed.includes('?') && trimmed.split(' ').length <= 4) {
    trimmed.split('/').forEach((part) => {
      const p = part.trim();
      if (p) variants.add(p);
    });
  } else if (/\b([A-Za-z']+)\s*\/\s*([A-Za-z']+)\b/.test(trimmed)) {
    const first = trimmed.replace(/\b([A-Za-z']+)\s*\/\s*([A-Za-z']+)\b/g, '$1');
    const second = trimmed.replace(/\b([A-Za-z']+)\s*\/\s*([A-Za-z']+)\b/g, '$2');
    variants.add(first);
    variants.add(second);
  }

  return Array.from(variants);
}

/**
 * Generates clean list-order permutations for English "A, B and C" sentences
 * (e.g., "I have science, maths and art on Thursday.") so students aren't penalized
 * for putting subjects in an equivalent order.
 */
function buildListPermutations(sentence: string): string[] {
  const match = sentence.match(/^(.*?\b)([A-Za-z]+),\s*([A-Za-z]+)\s+and\s+([A-Za-z]+)(\b.*)$/);
  if (!match) return [];
  const [, prefix, a, b, c, suffix] = match;
  const perms: [string, string, string][] = [
    [a, b, c],
    [a, c, b],
    [b, a, c],
    [b, c, a],
    [c, a, b],
    [c, b, a],
  ];
  return perms
    .map(([x, y, z]) => `${prefix}${x}, ${y} and ${z}${suffix}`)
    .filter((s) => s !== sentence);
}

/**
 * Safely wraps a target letter/ending in <u>...</u> for English pronunciation questions
 * whose source options lost underline formatting during import.
 */
function inferPronunciationUnderlines(
  options: MultipleChoiceOption[],
  explanation: string,
): MultipleChoiceOption[] {
  if (options.length < 2) return options;
  if (options.some((o) => /<u>/i.test(o.text))) return options;

  const texts = options.map((o) => o.text.trim());
  const lowerTexts = texts.map((t) => t.toLowerCase());
  const expLower = explanation.toLowerCase();

  // Case 1: Plural / 3rd-person -s / -es ending
  if (
    (/đuôi\s*-?e?s\b|\/ɪz\/|\/iz\//.test(expLower) ||
      (/\/s\//.test(expLower) && /\/z\//.test(expLower))) &&
    lowerTexts.every((t) => t.endsWith('s'))
  ) {
    return options.map((opt) => {
      const t = opt.text.trim();
      if (/(?:ch|sh|x|z|s)es$/i.test(t)) {
        return { ...opt, text: `${t.slice(0, -2)}<u>${t.slice(-2)}</u>` };
      }
      return { ...opt, text: `${t.slice(0, -1)}<u>${t.slice(-1)}</u>` };
    });
  }

  // Case 2: Determine target phoneme/letter from explanation cues
  const candidateLetters: string[] = [];
  if (/\/j\//.test(expLower)) candidateLetters.push('y');
  if (/\/w\//.test(expLower)) candidateLetters.push('w');
  if (/\/aɪ\/|\/ɪ\//.test(expLower)) candidateLetters.push('i');
  if (/\/eɪ\/|\/ɑː\/|\/æ\//.test(expLower)) candidateLetters.push('a');
  if (/\/s\/|\/z\//.test(expLower)) candidateLetters.push('s');
  if (/\/iː\/|\/e\//.test(expLower)) candidateLetters.push('e');
  if (/\/uː\/|\/ʌ\/|\/ʊ\//.test(expLower)) candidateLetters.push('u');
  if (/\/əʊ\/|\/ɒ\/|\/ɔː\//.test(expLower)) candidateLetters.push('o');
  if (/\/tʃ\/|\/ʃ\/|\/k\//.test(expLower)) candidateLetters.push('ch', 'sh', 'c');
  if (/\/θ\/|\/ð\//.test(expLower)) candidateLetters.push('th');

  // Fallback: check common single letters present in every option
  for (const ch of ['y', 'w', 'i', 'a', 'e', 'o', 'u', 's', 'c', 'g', 'h']) {
    if (!candidateLetters.includes(ch)) candidateLetters.push(ch);
  }

  for (const target of candidateLetters) {
    if (lowerTexts.every((t) => t.includes(target))) {
      const re = new RegExp(target, 'i');
      return options.map((opt) => {
        const t = opt.text.trim();
        // For "w" in words like "swim / draw / want / wow", underline the target letter
        const m = t.match(re);
        if (!m || m.index === undefined) return opt;
        const start = m.index;
        const end = start + m[0].length;
        return {
          ...opt,
          text: `${t.slice(0, start)}<u>${t.slice(start, end)}</u>${t.slice(end)}`,
        };
      });
    }
  }

  return options;
}

/**
 * Extracts a quoted reading passage ("Read the passage: '...' <rest>") into contextPassage.
 */
function extractQuotedReadingPassage(prompt: string): {
  passage: string;
  remainder: string;
} | null {
  // Match opening quote (' or " or “) through sentence-ending punctuation + matching closing quote
  // so internal English apostrophes (I'm, He's, Sarah's, don't) never terminate the passage early.
  const closingFor = (open: string) => (open === '“' ? '”' : open);
  const openMatch = prompt.match(/^Read the passage\s*:\s*(['"“])/i);
  if (!openMatch) return null;
  const openQuote = openMatch[1];
  const closeQuote = closingFor(openQuote);
  const afterOpen = prompt.slice(openMatch[0].length);

  // Prefer a closing quote right after sentence punctuation (. ! ?) followed by whitespace or end
  const punctuatedRe = new RegExp(
    `^([\\s\\S]+?[.!?])\\${closeQuote}(?:\\s+([\\s\\S]*))?$`,
  );
  const pm = afterOpen.match(punctuatedRe);
  if (pm && pm[1].trim().length >= 25) {
    return {
      passage: pm[1].trim(),
      remainder: (pm[2] ?? '').trim(),
    };
  }

  // Fallback: closing quote followed by whitespace + numbered question / instruction
  const fallbackRe = new RegExp(
    `^([\\s\\S]+?)\\${closeQuote}(?:\\s+((?:\\d+\\.|Read|Complete|Fill|Choose|Answer|What|Where|When|Who|Why|How|Does|Do|Is|Are|Can)[\\s\\S]*))?$`,
    'i',
  );
  const fm = afterOpen.match(fallbackRe);
  if (fm && fm[1].trim().length >= 25) {
    return {
      passage: fm[1].trim(),
      remainder: (fm[2] ?? '').trim(),
    };
  }

  return null;
}

/**
 * Rule 1: Normalize multi_part_choice questions — extract reading passage and
 * rescue any statements (e.g. e), f), ... [Đúng]/[Sai]) that were truncated into prompt.
 */
function normalizeMultiPartChoice(q: MultiPartChoiceQuestion): MultiPartChoiceQuestion {
  let prompt = q.prompt;
  let contextPassage = q.contextPassage;
  const statements: MultiPartStatement[] = [...(q.statements ?? [])];

  // Rescue leaked statements like "e) Students have classes... [Đúng]" from prompt.
  // Require start/whitespace/punctuation before "a)" so words like "(Đúng)" never match "g)".
  const leakedRegex = /(?:^|[\s:;])([a-z]\))\s+([^[\n]+?)\s*\[(Đúng|Sai|True|False)\]/gi;
  const leakedMatches = Array.from(prompt.matchAll(leakedRegex));

  if (leakedMatches.length > 0) {
    const existingTexts = new Set(statements.map((s) => s.text.trim().toLowerCase()));
    leakedMatches.forEach((m, idx) => {
      const label = m[1].replace(/\)$/, '').trim().toLowerCase();
      const text = m[2].trim();
      const truthWord = m[3].trim().toLowerCase();
      const isTrue = truthWord === 'đúng' || truthWord === 'true';
      if (!existingTexts.has(text.toLowerCase())) {
        existingTexts.add(text.toLowerCase());
        statements.push({
          id: `${q.id}_rescued_${label}_${idx + 1}`,
          label,
          text,
          isTrue,
          points: 0.25,
          explanation: isTrue
            ? 'Phát biểu này đúng theo nội dung bài đọc.'
            : 'Phát biểu này chưa chính xác theo nội dung bài đọc.',
        });
      }
    });

    // Remove leaked statements and trailing colon from prompt
    prompt = prompt
      .replace(leakedRegex, '')
      .replace(/:\s*$/, '.')
      .replace(/\s{2,}/g, ' ')
      .trim();

    // Rebalance points across all statements so total matches q.points
    const perStmtPoints = distributePoints(q.points, statements.length);
    statements.forEach((st, idx) => {
      st.points = perStmtPoints[idx] ?? 0.25;
      // Clean duplicate ")" in label (QuestionRenderer appends ")")
      st.label = st.label.replace(/\)+$/, '');
    });
  } else {
    // Still clean duplicate ")" in labels like "a)" -> "a" so renderer doesn't show "a))"
    statements.forEach((st) => {
      st.label = st.label.replace(/\)+$/, '');
    });
  }

  // Extract reading passage into warm reading-paper box
  if (!contextPassage) {
    const quoted = extractQuotedReadingPassage(prompt);
    if (quoted) {
      contextPassage = quoted.passage;
      prompt =
        quoted.remainder ||
        'Read the passage and decide if each statement is True or False.';
    } else {
      const summaryMatch = prompt.match(
        /^(Read the passage about .+?)\.\s*(Read and decide.*)$/i,
      );
      if (summaryMatch) {
        contextPassage = `${summaryMatch[1].trim()}.`;
        prompt = summaryMatch[2].trim();
      }
    }
  }

  // Clean prompt wording for English True/False
  prompt = prompt.replace(/True\s*\(Đúng\)\s*or\s*False\s*\(Sai\)/i, 'True or False');

  return {
    ...q,
    prompt,
    contextPassage,
    statements,
    trueLabel: q.trueLabel ?? (q.subjectId === 'tieng_anh' ? 'True' : 'Đúng'),
    falseLabel: q.falseLabel ?? (q.subjectId === 'tieng_anh' ? 'False' : 'Sai'),
  };
}

/**
 * Rule 2: Normalize multiple_choice questions (extract reading passages + restore pronunciation underlines).
 */
function normalizeMultipleChoice(q: MultipleChoiceQuestion): MultipleChoiceQuestion {
  let prompt = q.prompt;
  let contextPassage = q.contextPassage;
  let options = q.options ?? [];

  if (!contextPassage) {
    const quoted = extractQuotedReadingPassage(prompt);
    if (quoted && quoted.remainder) {
      contextPassage = quoted.passage;
      prompt = stripLeadingNumber(quoted.remainder);
    }
  }

  if (/underlined part.*pronunciation|phát âm.*gạch chân/i.test(prompt)) {
    options = inferPronunciationUnderlines(options, q.explanation || q.hints?.step3 || '');
  }

  return {
    ...q,
    prompt,
    contextPassage,
    options,
  };
}

/**
 * Rules 3–8: Convert misclassified `essay` questions (typically imported from PDFs/DOCX)
 * into their exact interactive Question types (drag_drop, matching_pairs, sentence_order,
 * multiple_choice, or convenient_calc fill-in-the-blank / inline letters / short answer).
 */
function normalizeMisclassifiedEssay(q: EssayQuestion): Question {
  const prompt = (q.prompt || '').trim();
  const modelAnswer = (q.modelAnswer || '').trim();
  if (!prompt || !modelAnswer) return q;

  const sharedBase = {
    id: q.id,
    subjectId: q.subjectId,
    topicId: q.topicId,
    lessonId: q.lessonId,
    examIds: q.examIds,
    difficulty: q.difficulty,
    contextPassage: q.contextPassage,
    imageUrl: q.imageUrl,
    imageCaption: q.imageCaption,
    audioUrl: q.audioUrl,
    audioScript: q.audioScript,
    audioLang: q.audioLang,
    audioTranscriptCaption: q.audioTranscriptCaption,
    angleDiagram: q.angleDiagram,
    points: q.points,
    hints: q.hints,
    rubricGuide: q.rubricGuide,
  };

  // -------------------------------------------------------------------------
  // Rule 3: Categorization -> drag_drop
  // "Put the following words into the correct columns (/j/ and /n/): yes, not, ..."
  // -------------------------------------------------------------------------
  const colMatch = prompt.match(
    /^Put the following words into the correct columns\s*\(([^)]+)\)\s*:\s*(.+)$/i,
  );
  if (colMatch && modelAnswer.includes('|') && modelAnswer.includes(':')) {
    const rawWords = colMatch[2]
      .replace(/\.$/, '')
      .split(/,|;/)
      .map((w) => w.trim())
      .filter(Boolean);
    const zoneSegments = modelAnswer
      .split('|')
      .map((seg) => seg.trim())
      .filter(Boolean);

    const parsedZones: { label: string; words: string[] }[] = [];
    for (const seg of zoneSegments) {
      const colonIdx = seg.indexOf(':');
      if (colonIdx === -1) continue;
      const zLabel = seg.slice(0, colonIdx).trim();
      const zWords = seg
        .slice(colonIdx + 1)
        .split(/,|;/)
        .map((w) => w.trim().replace(/\.$/, ''))
        .filter(Boolean);
      if (zLabel && zWords.length > 0) {
        parsedZones.push({ label: zLabel, words: zWords });
      }
    }

    if (parsedZones.length >= 2 && rawWords.length >= 2) {
      const items: DragDropItem[] = rawWords.map((word, idx) => ({
        id: `${q.id}_item_${idx + 1}`,
        label: word,
      }));
      const itemIdByLower = new Map(items.map((it) => [it.label.toLowerCase(), it.id]));
      const totalAssigned = parsedZones.reduce((sum, z) => sum + z.words.length, 0);
      const ptsPerItem = round2(q.points / Math.max(1, totalAssigned));

      const zones: DragDropZone[] = parsedZones.map((z, idx) => ({
        id: `${q.id}_zone_${idx + 1}`,
        label: `Nhóm ${z.label}`,
        description: `Thả các từ phát âm ${z.label} vào đây`,
        acceptedItemIds: z.words
          .map((w) => itemIdByLower.get(w.toLowerCase()))
          .filter((id): id is string => Boolean(id)),
        pointsPerItem: ptsPerItem,
      }));

      if (zones.every((z) => z.acceptedItemIds.length > 0)) {
        const dragQ: DragDropQuestion = {
          ...sharedBase,
          type: 'drag_drop',
          prompt: `Put the following words into the correct columns (${colMatch[1].trim()}):`,
          instruction:
            'Kéo thả (hoặc bấm chọn từng thẻ từ rồi bấm vào cột tương ứng) để xếp đúng nhóm phát âm:',
          items,
          zones,
        };
        return dragQ;
      }
    }
  }

  // -------------------------------------------------------------------------
  // Rule 4: Matching -> matching_pairs
  // "Match the words on the left (1-10) with their meaning on the right (A-J): 1. Survey | ... (A: ...; B: ...)."
  // "Match the questions (1-10) with the answers (a-k): 1. Where ... | ... (a. ...; b. ...)"
  // -------------------------------------------------------------------------
  const matchHeader = prompt.match(/^(Match the (?:words|questions)[^:]*):\s*([\s\S]+)$/i);
  if (matchHeader) {
    const body = matchHeader[2].trim();
    const parenStart = body.lastIndexOf('(');
    const parenEnd = body.lastIndexOf(')');
    if (parenStart > 0 && parenEnd > parenStart) {
      const leftRaw = body.slice(0, parenStart).trim().replace(/\.$/, '');
      const rightRaw = body.slice(parenStart + 1, parenEnd).trim();

      const leftMap = new Map<string, string>();
      leftRaw.split('|').forEach((chunk) => {
        const m = chunk.trim().match(/^(\d+)\.\s*(.+)$/);
        if (m) leftMap.set(m[1], m[2].trim());
      });

      const rightMap = new Map<string, string>();
      rightRaw.split(';').forEach((chunk) => {
        const m = chunk.trim().match(/^([A-Za-z])[.:]\s*(.+)$/);
        if (m) rightMap.set(m[1].toUpperCase(), m[2].trim().replace(/\.$/, ''));
      });

      const pairEntries = Array.from(modelAnswer.matchAll(/(\d+)\s*[-–—]\s*([A-Za-z])/g));
      if (pairEntries.length >= 2 && leftMap.size >= 2 && rightMap.size >= 2) {
        const pairs: MatchingPairItem[] = [];
        for (const [, numKey, letterKey] of pairEntries) {
          const leftText = leftMap.get(numKey);
          const rightText = rightMap.get(letterKey.toUpperCase());
          if (leftText && rightText) {
            pairs.push({
              id: `${q.id}_pair_${numKey}`,
              leftText,
              rightText,
            });
          }
        }
        if (pairs.length >= 2) {
          const isQuestionMatch = /questions/i.test(matchHeader[1]);
          const matchQ: MatchingPairsQuestion = {
            ...sharedBase,
            type: 'matching_pairs',
            prompt: `${matchHeader[1].trim()}:`,
            instruction:
              'Bấm chọn 1 mục ở Cột A, sau đó bấm vào mục tương ứng ở Cột B để nối cặp đúng.',
            leftColumnTitle: isQuestionMatch ? 'Cột A — Câu hỏi' : 'Cột A — Từ vựng',
            rightColumnTitle: isQuestionMatch ? 'Cột B — Câu trả lời' : 'Cột B — Nghĩa tiếng Anh',
            pairs,
          };
          return matchQ;
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // Rule 5: Word Reordering -> sentence_order
  // "Reorder the words to make a complete sentence: 1. a / you / ride / or / horse / a / Can / camel?"
  // -------------------------------------------------------------------------
  const reorderMatch = prompt.match(
    /^Reorder the words to make a complete sentence\s*:\s*(?:\d+\.\s*)?(.+)$/i,
  );
  if (reorderMatch && reorderMatch[1].includes('/')) {
    const modelLower = modelAnswer.toLowerCase();
    const words = reorderMatch[1]
      .split('/')
      .map((w) => {
        const trimmed = w.trim();
        // Strip stray trailing comma from a word chip (e.g. "maths,") if the canonical
        // sentence doesn't actually contain that word with a comma (Oxford comma mismatch).
        if (trimmed.endsWith(',') && !modelLower.includes(trimmed.toLowerCase())) {
          return trimmed.slice(0, -1).trim();
        }
        return trimmed;
      })
      .filter(Boolean);
    if (words.length >= 3) {
      const altSet = new Set<string>(buildListPermutations(modelAnswer));
      // Also accept Oxford-comma variant if list has "A, B and C"
      const oxfordVariant = modelAnswer.replace(/,\s+([A-Za-z]+)\s+and\s+/i, ', $1, and ');
      if (oxfordVariant !== modelAnswer) altSet.add(oxfordVariant);
      const altSentences = Array.from(altSet);
      const orderQ: SentenceOrderQuestion = {
        ...sharedBase,
        type: 'sentence_order',
        prompt: 'Reorder the words to make a complete sentence:',
        instruction:
          'Bấm lần lượt vào từng thẻ từ bên dưới để ghép thành câu hoàn chỉnh. Bấm lại từ đã chọn để bỏ ra.',
        words,
        correctSentence: modelAnswer,
        acceptedSentences: altSentences.length > 0 ? altSentences : undefined,
      };
      return orderQ;
    }
  }

  // -------------------------------------------------------------------------
  // Rule 6A: Choose the best answer with inline "(opt1 / opt2)" -> multiple_choice
  // "Choose the best answer: 1. She ____ English today. (have / has)"
  // -------------------------------------------------------------------------
  const inlineChoiceMatch = prompt.match(
    /^Choose the best answer\s*:\s*(?:\d+\.\s*)?(.+?)\s*\(([^()]+?\/[^()]+?)\)\s*$/i,
  );
  if (inlineChoiceMatch) {
    const sentence = inlineChoiceMatch[1].trim();
    const rawOpts = inlineChoiceMatch[2]
      .split('/')
      .map((o) => o.trim())
      .filter(Boolean);
    const matchIdx = rawOpts.findIndex(
      (o) => o.toLowerCase() === modelAnswer.toLowerCase(),
    );
    if (rawOpts.length >= 2 && matchIdx !== -1) {
      const letters = ['a', 'b', 'c', 'd', 'e', 'f'];
      const options: MultipleChoiceOption[] = rawOpts.map((text, idx) => ({
        id: letters[idx] ?? `opt_${idx + 1}`,
        text,
      }));
      const mcQ: MultipleChoiceQuestion = {
        ...sharedBase,
        type: 'multiple_choice',
        prompt: `Choose the best answer: ${sentence}`,
        options,
        correctOptionId: options[matchIdx].id,
        explanation: q.hints?.step3 || `Đáp án đúng là "${rawOpts[matchIdx]}".`,
      };
      return mcQ;
    }
  }

  // -------------------------------------------------------------------------
  // Rule 6B: Fill in the blank with given word bank -> multiple_choice
  // "Fill in the blank with 'ride, play, draw, fly, cook': 1. _____ dinner"
  // "Fill in the blank with 'There is, There are, Is there, Are there': 1. _____ a big garden..."
  // -------------------------------------------------------------------------
  const wordBankMatch = prompt.match(
    /^Fill in the blank with ['"]([^'"]+)['"]\s*:\s*(?:\d+\.\s*)?(.+)$/i,
  );
  if (wordBankMatch) {
    const bankWords = wordBankMatch[1]
      .split(',')
      .map((w) => w.trim())
      .filter(Boolean);
    const sentence = wordBankMatch[2].trim();
    const matchIdx = bankWords.findIndex(
      (w) => w.toLowerCase() === modelAnswer.toLowerCase(),
    );
    if (bankWords.length >= 2 && bankWords.length <= 6 && matchIdx !== -1) {
      const letters = ['a', 'b', 'c', 'd', 'e', 'f'];
      const options: MultipleChoiceOption[] = bankWords.map((text, idx) => ({
        id: letters[idx] ?? `opt_${idx + 1}`,
        text,
      }));
      const mcQ: MultipleChoiceQuestion = {
        ...sharedBase,
        type: 'multiple_choice',
        prompt: `Choose the correct word to fill in the blank:\n${sentence}`,
        options,
        correctOptionId: options[matchIdx].id,
        explanation: q.hints?.step3 || `Từ cần điền vào chỗ trống là "${bankWords[matchIdx]}".`,
      };
      return mcQ;
    }
  }

  // -------------------------------------------------------------------------
  // Rule 7: Look at the picture and fill in missing letters -> inlineLetterBlanks
  // "Look at the picture and fill in the blanks: B_K_" -> "BIKE"
  // -------------------------------------------------------------------------
  const picBlankMatch = prompt.match(/^Look at the picture and fill in the blanks?\s*:\s*(.+)$/i);
  if (picBlankMatch && picBlankMatch[1].includes('_')) {
    const cleanedMask = stripLeadingNumber(picBlankMatch[1].trim());
    // First convert single "_" blanks to "__" expected by InlineLetterBlankField
    const doubledMask = cleanedMask.includes('__')
      ? cleanedMask
      : cleanedMask.replace(/_/g, '__');
    // Then collapse stray intra-word spaces between adjacent blanks (e.g. "FO__ __B__L__" -> "FO____B__L__")
    const normalizedMask = !modelAnswer.includes(' ')
      ? doubledMask.replace(/\s+/g, '')
      : doubledMask;
    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: 'Look at the picture and fill in the missing letters:',
      expression: normalizedMask,
      inlineLetterBlanks: true,
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Điền chữ cái còn thiếu',
          placeholder: 'Nhập chữ cái...',
          acceptedAnswers: [modelAnswer, modelAnswer.toLowerCase()],
          displayAnswer: modelAnswer,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  // -------------------------------------------------------------------------
  // Rule 8A: Phonetic transcription -> single fill-in-the-blank
  // "Write the word next to its phonetic transcription (1/10): /jes/" -> "yes"
  // -------------------------------------------------------------------------
  const phoneticMatch = prompt.match(
    /^Write the word next to its phonetic transcription[^:]*:\s*(.+)$/i,
  );
  if (phoneticMatch) {
    const ipa = phoneticMatch[1].trim();
    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: 'Write the English word matching the phonetic transcription:',
      expression: ipa,
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Nhập từ tiếng Anh tương ứng:',
          placeholder: 'Ví dụ: yes',
          acceptedAnswers: splitSlashAlternatives(modelAnswer),
          displayAnswer: modelAnswer,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  // -------------------------------------------------------------------------
  // Rule 8B: Dual blank "Write the missing words: Today I have _____ and _____."
  // -------------------------------------------------------------------------
  const dualBlankMatch = prompt.match(/^Write the missing words?\s*:\s*(?:\d+\.\s*)?(.+)$/i);
  if (dualBlankMatch) {
    const sentence = dualBlankMatch[1].trim();
    const blankCount = (sentence.match(/_{2,}/g) || []).length;
    const andParts = modelAnswer.split(/\s+and\s+/i).map((p) => p.trim()).filter(Boolean);
    if (blankCount === 2 && andParts.length === 2) {
      const pts = distributePoints(q.points, 2);
      const steps: ConvenientCalcStep[] = [
        {
          id: `${q.id}_s1`,
          label: 'Ô trống thứ nhất:',
          placeholder: 'Nhập môn học thứ 1...',
          acceptedAnswers: [andParts[0]],
          displayAnswer: andParts[0],
          points: pts[0],
        },
        {
          id: `${q.id}_s2`,
          label: 'Ô trống thứ hai:',
          placeholder: 'Nhập môn học thứ 2...',
          acceptedAnswers: [andParts[1]],
          displayAnswer: andParts[1],
          points: pts[1],
        },
      ];
      const calcQ: ConvenientCalcQuestion = {
        ...sharedBase,
        type: 'convenient_calc',
        prompt: 'Look at the picture and fill in the two missing words:',
        expression: sentence,
        steps,
      };
      return calcQ;
    }
  }

  // -------------------------------------------------------------------------
  // Rule 8C: "Write the missing word(s) and answer about yourself: 1. Can you _____? ..."
  // -------------------------------------------------------------------------
  const selfAnswerMatch = prompt.match(
    /^Write the missing word\(s\) and answer about yourself\s*:\s*(?:\d+\.\s*)?(Can you _{2,}\?)/i,
  );
  if (selfAnswerMatch) {
    const verbAnswer = modelAnswer.replace(/\s*\([^)]*\)\s*$/, '').trim();
    const pts = distributePoints(q.points, 2);
    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: 'Write the missing word(s) and answer about yourself:',
      expression: selfAnswerMatch[1].trim(),
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Điền từ/cụm từ còn thiếu vào câu hỏi (Can you _____?):',
          placeholder: 'Ví dụ: swim, play football...',
          acceptedAnswers: [verbAnswer, `Can you ${verbAnswer}?`],
          displayAnswer: verbAnswer,
          points: pts[0],
        },
        {
          id: `${q.id}_s2`,
          label: 'Trả lời về bản thân em (Yes, I can. hoặc No, I can\'t.):',
          placeholder: "Yes, I can. / No, I can't.",
          acceptedAnswers: [
            'Yes, I can.',
            'Yes, I can',
            "No, I can't.",
            "No, I can't",
            'No, I cannot.',
            'No, I cannot',
          ],
          displayAnswer: "Yes, I can. / No, I can't.",
          points: pts[1],
        },
      ],
    };
    return calcQ;
  }

  // -------------------------------------------------------------------------
  // Rule 8D: "Underline and correct the mistake in the sentence: 1. ..."
  // -------------------------------------------------------------------------
  const mistakeMatch = prompt.match(
    /^Underline and correct the mistake in the sentence\s*:\s*(?:\d+\.\s*)?(.+)$/i,
  );
  if (mistakeMatch) {
    const sentence = mistakeMatch[1].trim();
    const accepted = new Set<string>();

    // Put clean correction first (strip explanatory parentheses like "(theo đáp án gốc: can do)")
    const mainPart = modelAnswer.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    if (mainPart) {
      splitSlashAlternatives(mainPart).forEach((v) => accepted.add(v));
    }
    accepted.add(modelAnswer);

    // Extract alternatives inside parentheses like "(play the piano)" or "(or Friday)" or "(theo đáp án gốc: can do)"
    const parenMatch = modelAnswer.match(/\(([^)]+)\)/);
    if (parenMatch) {
      const inner = parenMatch[1].trim();
      const orMatch = inner.match(/^or\s+(.+)$/i);
      if (orMatch) {
        accepted.add(orMatch[1].trim());
      } else if (/^theo đáp án gốc\s*:\s*(.+)$/i.test(inner)) {
        accepted.add(inner.replace(/^theo đáp án gốc\s*:\s*/i, '').trim());
      } else if (inner.split(/\s+/).length <= 5) {
        accepted.add(inner);
      }
    }

    // Specific safe equivalents for common grammar fixes
    if (/\bcan't\b|\bcannot\b/i.test(modelAnswer)) {
      accepted.add('cannot');
      accepted.add("can't");
      accepted.add('can not');
    }

    const cleanDisplay =
      parenMatch && /^theo đáp án gốc\s*:/i.test(parenMatch[1].trim()) && mainPart
        ? mainPart
        : modelAnswer;

    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: 'Find and write the correction for the mistake in the sentence:',
      expression: sentence,
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Nhập từ / cụm từ sửa lại cho đúng:',
          placeholder: 'Nhập phần sửa lỗi...',
          acceptedAnswers: Array.from(accepted),
          displayAnswer: cleanDisplay,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  // -------------------------------------------------------------------------
  // Rule 8E: Reading Passage comprehension ("Read the passage: '...' <question>")
  // -------------------------------------------------------------------------
  const readingQuoted = extractQuotedReadingPassage(prompt);
  if (readingQuoted && readingQuoted.remainder) {
    const qLine = stripLeadingNumber(readingQuoted.remainder);
    const hasBlank = /_{2,}/.test(qLine);
    const accepted = new Set<string>([modelAnswer]);
    const mainPart = modelAnswer.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    if (mainPart) {
      splitSlashAlternatives(mainPart).forEach((v) => accepted.add(v));
    }
    const parenRemovedMerged = modelAnswer.replace(/[()]/g, '').replace(/\s+/g, ' ').trim();
    if (parenRemovedMerged) accepted.add(parenRemovedMerged);

    // Accept short answers for Yes/No or "It's in ..." questions
    if (/^Yes,\s+/i.test(modelAnswer)) accepted.add('Yes');
    if (/^No,\s+/i.test(modelAnswer)) accepted.add('No');

    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      contextPassage: readingQuoted.passage,
      prompt: hasBlank ? 'Read the passage and fill in the blank:' : 'Read the passage and answer the question:',
      expression: qLine,
      steps: [
        {
          id: `${q.id}_s1`,
          label: hasBlank ? 'Điền từ / cụm từ vào chỗ trống:' : 'Viết câu trả lời của em:',
          placeholder: hasBlank ? 'Nhập từ cần điền...' : 'Nhập câu trả lời...',
          acceptedAnswers: Array.from(accepted),
          displayAnswer: modelAnswer,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  // -------------------------------------------------------------------------
  // Rule 8F: Single fill-in-the-blank ("Fill in the blank...", "Fill in each blank...", or short "_____")
  // -------------------------------------------------------------------------
  const fillMatch = prompt.match(
    /^Fill in (?:the|each) blank[^:]*:\s*(?:\d+\.\s*)?(.+)$/i,
  );
  if (fillMatch || (prompt.includes('_____') && modelAnswer.split(/\s+/).length <= 5)) {
    const sentence = fillMatch ? fillMatch[1].trim() : stripLeadingNumber(prompt);
    const accepted = new Set<string>();
    let displayAns = modelAnswer;

    // Handle "Can your brother fly a kite? — No, _____." where modelAnswer is "No, he can't."
    // Prefer the exact blank completion ("he can't.") first while still accepting the full response.
    const yesNoPrefix = modelAnswer.match(/^(?:Yes|No),\s*(.+)$/i);
    if (yesNoPrefix && /(?:Yes|No),\s*_{2,}/i.test(sentence)) {
      const blankPart = yesNoPrefix[1].trim();
      accepted.add(blankPart);
      displayAns = blankPart;
    }
    splitSlashAlternatives(modelAnswer).forEach((v) => accepted.add(v));

    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: 'Fill in the blank with the correct word:',
      expression: sentence,
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Nhập từ / cụm từ điền vào chỗ trống:',
          placeholder: 'Nhập đáp án...',
          acceptedAnswers: Array.from(accepted),
          displayAnswer: displayAns,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  // -------------------------------------------------------------------------
  // Rule 8G: Complete sentence(s) based on given words / Write sentence from survey table
  // -------------------------------------------------------------------------
  const givenWordsMatch = prompt.match(
    /^Complete the sentences? based on given words\s*:\s*(?:\d+\.\s*)?(.+)$/i,
  );
  if (givenWordsMatch) {
    const cue = givenWordsMatch[1].trim();
    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: 'Complete the sentence based on the given words:',
      expression: cue,
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Viết câu hoàn chỉnh của em:',
          placeholder: 'Nhập câu hoàn chỉnh...',
          acceptedAnswers: splitSlashAlternatives(modelAnswer),
          displayAnswer: modelAnswer,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  const surveyMatch = prompt.match(
    /^(Write a sentence based on the survey table[^:]*):\s*(?:\d+\.\s*)?(.+)$/i,
  );
  if (surveyMatch) {
    const calcQ: ConvenientCalcQuestion = {
      ...sharedBase,
      type: 'convenient_calc',
      prompt: `${surveyMatch[1].trim()}:`,
      expression: surveyMatch[2].trim(),
      steps: [
        {
          id: `${q.id}_s1`,
          label: 'Viết câu hoàn chỉnh dựa theo bảng khảo sát:',
          placeholder: "Ví dụ: Linh can draw, but she can't skate.",
          acceptedAnswers: splitSlashAlternatives(modelAnswer),
          displayAnswer: modelAnswer,
          points: q.points,
        },
      ],
    };
    return calcQ;
  }

  return q;
}

/**
 * Normalizes any hydrated Question so misclassified imported items render and grade
 * in their true interactive format (drag_drop, matching_pairs, sentence_order,
 * multiple_choice, multi_part_choice, or convenient_calc fill-in-the-blank).
 */
export function normalizeQuestionForDisplay(question: Question): Question {
  if (question.type === 'multi_part_choice') {
    return normalizeMultiPartChoice(question);
  }
  if (question.type === 'multiple_choice') {
    return normalizeMultipleChoice(question);
  }
  if (question.type === 'essay') {
    return normalizeMisclassifiedEssay(question);
  }
  return question;
}

/**
 * Natural numeric comparator for question IDs ending with "_<number>"
 * so imported banks display in order (#1, #2, ..., #359) instead of lexicographical order.
 */
export function compareQuestionIdsNaturally(aId: string, bId: string): number {
  const ma = aId.match(/^(.*_)(\d+)$/);
  const mb = bId.match(/^(.*_)(\d+)$/);
  if (ma && mb && ma[1] === mb[1]) {
    return Number(ma[2]) - Number(mb[2]);
  }
  return 0;
}
