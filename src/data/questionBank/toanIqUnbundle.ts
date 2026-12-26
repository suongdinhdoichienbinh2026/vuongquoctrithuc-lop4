import { ConvenientCalcQuestion, Question } from '../../types/curriculum';

/**
 * Multi-step cards that represent ONE single problem with multiple sub-parts/answers
 * (must stay intact rather than being split into separate questions).
 */
const KEEP_MULTI_STEP_IDS = new Set<string>([
  'toan_iq_cd4_l1_vd',
  'toan_iq_cd6_d1_b14',
  'toan_iq_cd6_d1_b37',
  'toan_iq_cd6_d6_vd',
  'toan_iq_cd7_b33',
  'toan_iq_cd7_b36',
  'toan_iq_cd7_b43',
]);

function shouldKeepIntact(q: ConvenientCalcQuestion): boolean {
  if (q.steps.length <= 1) return true;
  if (KEEP_MULTI_STEP_IDS.has(q.id)) return true;
  // CD1 Bài 1: each card is 1 complete 20-cell table exercise
  if (q.lessonId === 'toan_iq_cd1_b1') return true;
  // CD2 Phần II (Bài 1 → Bài 28) & CD3 Phần B (Bài 1 → Bài 12): each card is 1 numbered Bài with sub-parts a, b, c...
  if (q.lessonId === 'toan_iq_cd2_p2' || q.lessonId === 'toan_iq_cd3_pb') return true;
  return false;
}

function splitCitation(text: string): { body: string; citation: string } {
  const idx = text.lastIndexOf('(Nguồn:');
  if (idx === -1) return { body: text.trim(), citation: '' };
  return {
    body: text.slice(0, idx).trim(),
    citation: text.slice(idx).trim(),
  };
}

function parseStepLabel(rawLabel: string): { tag: string; body: string } {
  const cleaned = rawLabel.trim();
  const match =
    /^((?:Loại\s+\d+\s*[–-]\s*)?(?:Dạng\s+\d+\s*[–-]\s*)?(?:Câu|Bài minh họa|Bài toán|Bài mẫu|Bài|Ví dụ phân tích|Ví dụ|VD)\s*[^:]*?)\s*:\s*(.+)$/i.exec(
      cleaned,
    );
  if (match) {
    return { tag: match[1].trim(), body: match[2].trim() };
  }
  return { tag: '', body: cleaned };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildTagCandidates(tag: string): string[] {
  const candidates = new Set<string>();
  const t = tag.trim();
  if (!t) return [];
  candidates.add(t);
  // Strip parenthetical annotations like "(mẫu)", "(Kiểu 1)", "(khác nhau, tích = 30)"
  const noParen = t.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  if (noParen) candidates.add(noParen);

  // Extract trailing number / shorthand e.g. "Bài 44" -> "B44", "Ví dụ 1" -> "VD1", "Dạng 1 – VD1" -> "VD1"
  const baiNum = /^Bài\s+(\d+[a-z]?)$/i.exec(noParen);
  if (baiNum) {
    candidates.add(`B${baiNum[1]}`);
  }
  const vdNum = /^Ví dụ\s+(\d+[a-z]?)$/i.exec(noParen);
  if (vdNum) {
    candidates.add(`VD${vdNum[1]}`);
  }
  const dangVd = /Dạng\s+\d+\s*[–-]\s*(VD\d*[a-z]?)/i.exec(noParen);
  if (dangVd) {
    candidates.add(dangVd[1]);
    const dangOnly = /^(Dạng\s+\d+)/i.exec(noParen);
    if (dangOnly) candidates.add(dangOnly[1]);
  }
  const loaiOnly = /^(Loại\s+\d+)/i.exec(noParen);
  if (loaiOnly) {
    candidates.add(loaiOnly[1]);
  }
  const vdPt = /^Ví dụ phân tích\s+(\d+)$/i.exec(noParen);
  if (vdPt) {
    candidates.add(`VD phân tích ${vdPt[1]}`);
  }
  return Array.from(candidates);
}

function extractItemExplanation(
  rubricBody: string,
  tag: string,
  displayAnswer: string,
): string {
  const candidates = buildTagCandidates(tag);
  if (candidates.length > 0) {
    // 1) Bullet-separated rubric (• Tag: ... • NextTag: ...)
    if (rubricBody.includes('•')) {
      const bullets = rubricBody
        .split(/\s*•\s*/)
        .map((s) => s.trim())
        .filter(Boolean);
      for (const cand of candidates) {
        const re = new RegExp(`^${escapeRegExp(cand)}\\s*:`, 'i');
        const hit = bullets.find((b) => re.test(b));
        if (hit) return hit;
      }
      // Fallback: looser match for Dạng 3 VD lines
      for (const cand of candidates) {
        const re = new RegExp(`^${escapeRegExp(cand)}\\b`, 'i');
        const hit = bullets.find((b) => re.test(b));
        if (hit) return hit;
      }
    }

    // 2) Sentence/period-separated rubric (e.g. "Bài 44: ... Bài 45: ..." or "B1: ... B2: ..." or "VD1: ... VD2: ...")
    const itemBoundary =
      '(?=(?:\\s+(?:Loại\\s+\\d+\\s*[–-]\\s*)?(?:Bài\\s+toán|Bài\\s+minh\\s+họa|Bài\\s+mẫu|Bài|Câu|Ví\\s+dụ\\s+phân\\s+tích|Ví\\s+dụ|VD\\s+phân\\s+tích|VD|B)\\s*\\d)|$)';
    for (const cand of candidates) {
      const re = new RegExp(
        `(?:^|[.\\n]\\s*)(${escapeRegExp(cand)}\\s*:[\\s\\S]*?)${itemBoundary}`,
        'i',
      );
      const m = re.exec(rubricBody);
      if (m && m[1].trim().length > 0) {
        return m[1].trim().replace(/\.$/, '') + '.';
      }
    }
  }

  return `${tag ? `${tag}: ` : ''}Đáp án đúng là ${displayAnswer}.`;
}

function cleanTrailingPunct(s: string): string {
  return s.replace(/\s*[:=]\s*$/, '').trim();
}

function buildStandalonePromptAndExpression(
  q: ConvenientCalcQuestion,
  tag: string,
  body: string,
): { prompt: string; expression: string; stepLabel: string } {
  const lid = q.lessonId;
  const cleanBody = cleanTrailingPunct(body);

  // CD2 Phần I – Bài 1, 2, 3: pure expressions
  if (lid === 'toan_iq_cd2_p1_b1') {
    return {
      prompt: `(${tag}) Tính giá trị của biểu thức sau:`,
      expression: body.replace(/\s*=\s*$/, '').trim(),
      stepLabel: 'Giá trị biểu thức',
    };
  }
  if (lid === 'toan_iq_cd2_p1_b2') {
    return {
      prompt: `(${tag}) Tính giá trị của biểu thức có chứa chữ sau:`,
      expression: cleanBody,
      stepLabel: 'Giá trị biểu thức',
    };
  }
  if (lid === 'toan_iq_cd2_p1_b3') {
    return {
      prompt: `(${tag}) Tính giá trị biểu thức bằng cách thuận tiện nhất:`,
      expression: body.replace(/\s*=\s*$/, '').trim(),
      stepLabel: 'Kết quả',
    };
  }

  // CD3 Phần A: Tìm X, Y, a
  if (lid === 'toan_iq_cd3_pa_1' || lid === 'toan_iq_cd3_pa_2') {
    const eqOnly = body.split('⇒')[0].trim();
    const varMatch = /⇒\s*([a-zA-Z]+)\s*=/.exec(body);
    const varName = varMatch ? varMatch[1] : 'X';
    return {
      prompt: `(${tag}) Tìm ${varName}, biết:`,
      expression: eqOnly,
      stepLabel: `Giá trị của ${varName}`,
    };
  }

  // CD6 Dạng 1 (Bài 44–81): pure average drills
  if (lid === 'toan_iq_cd6_d1b' && /^TBC của\s+/i.test(cleanBody)) {
    const nums = cleanBody.replace(/^TBC của\s+/i, '').trim();
    return {
      prompt: `${tag}: Tìm trung bình cộng của các số ${nums}.`,
      expression: `Trung bình cộng của ${nums}`,
      stepLabel: 'Trung bình cộng',
    };
  }

  // CD6 Dạng 3 (Bài 1–2)
  if (q.id === 'toan_iq_cd6_d3_b1_2') {
    return {
      prompt: `${tag}: Tìm ${cleanBody.replace(/^TBC\s+/i, 'trung bình cộng ')}.`,
      expression: cleanBody,
      stepLabel: 'Trung bình cộng',
    };
  }

  // CD6 Dạng 4 (Bài 6–8)
  if (q.id === 'toan_iq_cd6_d4_b6_8') {
    return {
      prompt: `${tag}: Tìm ${cleanBody.replace(/^TBC\s+/i, 'trung bình cộng ')}.`,
      expression: cleanBody,
      stepLabel: 'Trung bình cộng',
    };
  }

  // CD6 Dạng 6 (Bài toán mẫu 1–4): preserve shared 4A/4B/4C premise!
  if (q.id === 'toan_iq_cd6_d6_m1_4') {
    return {
      prompt: `${tag}: Lớp 4A trồng được 21 cây, lớp 4B trồng được 22 cây, lớp 4C trồng được 29 cây. Biết ${cleanBody.charAt(0).toLowerCase() + cleanBody.slice(1)}. Hỏi lớp 4D trồng được bao nhiêu cây?`,
      expression: `4A: 21 cây; 4B: 22 cây; 4C: 29 cây | ${cleanBody}`,
      stepLabel: 'Số cây lớp 4D trồng được (cây)',
    };
  }

  // CD6 Dạng 7 (Bài 1–13)
  if (lid === 'toan_iq_cd6_d6_7' && /^toan_iq_cd6_d7_/.test(q.id)) {
    return {
      prompt: `${tag}: Tìm ${cleanBody.charAt(0).toLowerCase() + cleanBody.slice(1)}.`,
      expression: cleanBody,
      stepLabel: /bé nhất/i.test(cleanBody) ? 'Số bé nhất' : 'Số lớn nhất',
    };
  }

  // CD7 4 Ví dụ mẫu
  if (q.id === 'toan_iq_cd7_vd1_4') {
    return {
      prompt: `${tag}: ${cleanBody}.`,
      expression: 'Áp dụng quy tắc rút về đơn vị (Kiểu 1: chia – nhân; Kiểu 2: chia – chia)',
      stepLabel: 'Đáp số',
    };
  }

  // CD4: prepend Loại prefix if not already present in tag
  if (q.id.startsWith('toan_iq_cd4_')) {
    const loaiMatch = /^(Loại\s+\d+)\s*[–-]/i.exec(q.prompt);
    const hasLoai = /^Loại\s+\d+/i.test(tag);
    const fullTag = loaiMatch && !hasLoai ? `${loaiMatch[1]} – ${tag}` : tag;
    const endPunct = /[?.!]$/.test(cleanBody) ? '' : '.';
    return {
      prompt: fullTag ? `${fullTag}: ${cleanBody}${endPunct}` : `${cleanBody}${endPunct}`,
      expression: q.expression,
      stepLabel: 'Đáp số',
    };
  }

  // CD5: word problems & calculation statements
  if (q.id.startsWith('toan_iq_cd5_')) {
    const endPunct = /[?.!]$/.test(cleanBody) ? '' : '.';
    return {
      prompt: tag ? `${tag}: ${cleanBody}${endPunct}` : `${cleanBody}${endPunct}`,
      expression: 'Đọc kỹ đề bài, phân tích quan hệ giữa các đại lượng và tính kết quả',
      stepLabel: 'Đáp số',
    };
  }

  // CD1 B3–B6 & CD2 P1 B4: statement/fill items
  const sectionMatch = /^\(([^)]+?)(?:\s*[–-]\s*Câu|\s*:\s*Câu)/.exec(q.prompt);
  const sectionPrefix = sectionMatch ? `${sectionMatch[1].trim()} – ` : '';
  const fullPrefix = tag ? `(${sectionPrefix}${tag}) ` : '';
  const isCompare = /Điền dấu\s*\(>, <, =\)/i.test(cleanBody);
  const endPunct = /[?.!]$/.test(cleanBody) || cleanBody.endsWith('…') ? '' : '.';
  return {
    prompt: `${fullPrefix}${cleanBody}${endPunct}`,
    expression: isCompare ? cleanBody.replace(/^Điền dấu\s*\(>, <, =\)\s*:\s*/i, '') : 'Điền kết quả đúng vào ô trống',
    stepLabel: isCompare ? 'Điền dấu (>, < hoặc =)' : 'Đáp án',
  };
}

function splitSpecialMultiSubpart(q: ConvenientCalcQuestion): ConvenientCalcQuestion[] | null {
  const { body: rubricBody, citation } = splitCitation(q.rubricGuide);
  const withCit = (s: string) => (citation ? `${s.trim()}\n${citation}` : s.trim());

  // CD4 Loại 1: Bài 1 (1 step) + Bài 2 (4 sub-parts a, b, c, d)
  if (q.id === 'toan_iq_cd4_l1_b1_2' && q.steps.length === 5) {
    const s1 = q.steps[0];
    const b1Text = cleanTrailingPunct(parseStepLabel(s1.label).body);
    const b1: ConvenientCalcQuestion = {
      ...q,
      id: 'toan_iq_cd4_l1_b1',
      points: 1,
      prompt: `Loại 1 – Bài 1: ${b1Text}`,
      expression: 'Lập số có 3 chữ số khác nhau từ {3; 5; 7}',
      steps: [{ ...s1, id: 's1', label: 'Số lượng số lập được', points: 1 }],
      hints: {
        step1: 'Chọn lần lượt chữ số hàng trăm, hàng chục và hàng đơn vị sao cho các chữ số khác nhau.',
        step2: 'Hàng trăm có 3 cách chọn, hàng chục có 2 cách chọn, hàng đơn vị có 1 cách chọn.',
        step3: withCit('Bài 1: 3 × 2 × 1 = 6 (số).'),
      },
      rubricGuide: withCit('Bài 1: 3 × 2 × 1 = 6 (số).'),
    };
    const b2: ConvenientCalcQuestion = {
      ...q,
      id: 'toan_iq_cd4_l1_b2',
      points: 4,
      prompt: 'Loại 1 – Bài 2: Từ ba chữ số 0; 8; 7, hãy thực hiện các yêu cầu sau:',
      expression: 'Lập số có 3 chữ số từ {0; 8; 7} (chữ số hàng trăm khác 0)',
      steps: q.steps.slice(1).map((st, idx) => ({ ...st, id: `s${idx + 1}`, points: 1 })),
      hints: {
        step1: 'Chữ số hàng trăm khác 0 nên chỉ có 2 cách chọn (7 hoặc 8).',
        step2: 'Nếu các chữ số được lặp lại: 2 × 3 × 3 = 18 số; nếu khác nhau: 2 × 2 × 1 = 4 số.',
        step3: withCit(
          'Bài 2: a) 18 số; b) 4 số (870; 780; 807; 708); c) Lớn nhất: 870, nhỏ nhất: 708; d) Lẻ lớn nhất: 807, chẵn lớn nhất: 870.',
        ),
      },
      rubricGuide: withCit(
        'Bài 2: a) 2 × 3 × 3 = 18 (số); b) 2 × 2 × 1 = 4 (số) gồm 870; 780; 807; 708; c) Lớn nhất: 870, nhỏ nhất: 708; d) Lẻ lớn nhất: 807, chẵn lớn nhất: 870.',
      ),
    };
    return [b1, b2];
  }

  // CD4 Loại 4: Ví dụ 1 (1 step) + Ví dụ 2 (2 sub-parts a, b)
  if (q.id === 'toan_iq_cd4_l4_vd' && q.steps.length === 3) {
    const s1 = q.steps[0];
    const vd1Text = cleanTrailingPunct(parseStepLabel(s1.label).body);
    const vd1Expl = extractItemExplanation(rubricBody, 'Ví dụ 1', s1.displayAnswer);
    const vd2Expl = extractItemExplanation(rubricBody, 'Ví dụ 2', '20; 0 và 6');
    const vd1: ConvenientCalcQuestion = {
      ...q,
      id: 'toan_iq_cd4_l4_vd1',
      points: 1,
      prompt: `Loại 4 – Ví dụ 1: ${vd1Text}.`,
      expression: 'ab5 = ab + 689',
      steps: [{ ...s1, id: 's1', label: 'Số có 2 chữ số cần tìm', points: 1 }],
      hints: {
        step1: 'Viết thêm chữ số 5 vào bên phải một số thì số đó gấp lên 10 lần và cộng thêm 5 đơn vị.',
        step2: '9 lần số cần tìm bằng 689 − 5 = 684.',
        step3: withCit(vd1Expl),
      },
      rubricGuide: withCit(vd1Expl),
    };
    const vd2: ConvenientCalcQuestion = {
      ...q,
      id: 'toan_iq_cd4_l4_vd2',
      points: 2,
      prompt:
        'Loại 4 – Ví dụ 2: Cho một số có 2 chữ số. Nếu viết thêm vào bên phải số đó hai chữ số nữa thì được số mới lớn hơn số cũ 1986 đơn vị. Tìm số đã cho và hai chữ số viết thêm.',
      expression: 'abcd = ab + 1986 ⇒ 99 × ab + cd = 1986',
      steps: q.steps.slice(1).map((st, idx) => ({ ...st, id: `s${idx + 1}`, points: 1 })),
      hints: {
        step1: 'Viết thêm 2 chữ số cd vào bên phải ab thì số mới là 100 × ab + cd.',
        step2: 'Thực hiện phép chia có dư 1986 : 99 để tìm thương (ab) và số dư (cd).',
        step3: withCit(vd2Expl),
      },
      rubricGuide: withCit(vd2Expl),
    };
    return [vd1, vd2];
  }

  return null;
}

function unbundleSingleQuestion(q: Question): Question[] {
  if (q.type !== 'convenient_calc' || shouldKeepIntact(q)) {
    return [q];
  }

  const special = splitSpecialMultiSubpart(q);
  if (special) return special;

  const { body: rubricBody, citation } = splitCitation(q.rubricGuide);
  const withCit = (s: string) => (citation ? `${s.trim()}\n${citation}` : s.trim());

  // CD6 Dạng 6 Bài toán mẫu 1–4: custom clean rubric per item
  const cd6D6Rubrics = [
    'Bài toán 1: Lớp 4D trồng được số cây bằng TBC của 3 lớp 4A, 4B, 4C là: (21 + 22 + 29) : 3 = 72 : 3 = 24 (cây).',
    'Bài toán 2: Tổng 3 lớp 4A, 4B, 4C là 21 + 22 + 29 = 72 (cây). Lớp 4D bằng TBC của cả 4 lớp nên cũng bằng TBC 3 lớp đầu: 72 : 3 = 24 (cây).',
    'Bài toán 3: Tổng 3 lớp đầu là 72 cây. Theo sơ đồ, TBC của cả 4 lớp là (72 + 3) : 3 = 25 (cây). Lớp 4D trồng được: 25 + 3 = 28 (cây).',
    'Bài toán 4: Tổng 3 lớp đầu là 72 cây. Theo sơ đồ, TBC của cả 4 lớp là (72 − 3) : 3 = 23 (cây). Lớp 4D trồng được: 23 − 3 = 20 (cây).',
  ];

  return q.steps.map((step, idx): ConvenientCalcQuestion => {
    const { tag, body } = parseStepLabel(step.label);
    const { prompt, expression, stepLabel } = buildStandalonePromptAndExpression(q, tag, body);

    const itemExpl =
      q.id === 'toan_iq_cd6_d6_m1_4' && cd6D6Rubrics[idx]
        ? cd6D6Rubrics[idx]
        : extractItemExplanation(rubricBody, tag, step.displayAnswer);

    // Keep hints clean and free of sibling spoilers
    const step2Raw = q.hints.step2.trim();
    const mentionsSiblingList =
      /(?:Bài|Câu|B|VD)\s*\d+\s*:.*;/.test(step2Raw) ||
      step2Raw.split(';').length >= 4;
    const cleanStep2 = mentionsSiblingList
      ? 'Đặt phép tính cẩn thận theo từng bước, chú ý thứ tự thực hiện phép tính và đổi cùng đơn vị đo (nếu có).'
      : step2Raw;

    return {
      ...q,
      id: `${q.id}_s${idx + 1}`,
      points: 1,
      prompt,
      expression,
      steps: [
        {
          ...step,
          id: 's1',
          label: stepLabel,
          points: 1,
        },
      ],
      hints: {
        step1: q.hints.step1,
        step2: cleanStep2,
        step3: withCit(itemExpl),
      },
      rubricGuide: withCit(itemExpl),
    };
  });
}

/**
 * Expands multi-exercise bundled ToánIQ cards into individual 1-to-1 standalone questions
 * so that every numbered exercise (Câu / Bài / Ví dụ) appears as its own distinct question.
 */
export function unbundleIqQuestions(questions: Question[]): Question[] {
  const result: Question[] = [];
  for (const q of questions) {
    result.push(...unbundleSingleQuestion(q));
  }
  return result;
}
