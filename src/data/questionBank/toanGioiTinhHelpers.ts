import {
  BaseQuestion,
  ConvenientCalcQuestion,
  HintSteps,
  MatchingPairsQuestion,
  MultipleChoiceQuestion,
  VerticalMathQuestion,
} from '../../types/curriculum';
import {
  buildVerticalStepsText,
  formatViInt,
  VerticalOperator,
} from '../../utils/verticalMathFormat';

/** Format integer with dot grouping (e.g. 478055 -> "478.055") */
function formatDotInt(n: number): string {
  const s = Math.trunc(Math.abs(n)).toString();
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Generate standard accepted answer variants for a non-negative integer */
export function intAccepted(n: number): string[] {
  const safe = Math.trunc(n);
  if (safe < 0 || !Number.isSafeInteger(safe)) {
    throw new Error(`Invalid non-negative integer: ${n}`);
  }
  const plain = String(safe);
  const spaced = formatViInt(safe);
  const dotted = formatDotInt(safe);
  return Array.from(new Set([plain, spaced, dotted]));
}

function splitPoints(total: number, count: number): number[] {
  if (count <= 0) return [];
  const base = Number((total / count).toFixed(2));
  const arr = Array.from({ length: count }, () => base);
  const sumExceptLast = Number((base * (count - 1)).toFixed(2));
  arr[count - 1] = Number((total - sumExceptLast).toFixed(2));
  return arr;
}

// ============================================================================
// 1. VERTICAL MATH BUILDER (Đặt tính rồi tính)
// ============================================================================

export interface GtVerticalSpec {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt?: string;
  a: number;
  b: number;
  operator: VerticalOperator;
  points?: number;
}

export function gtVerticalMath(spec: GtVerticalSpec): VerticalMathQuestion {
  const { a, b, operator } = spec;
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 0 || b < 0) {
    throw new Error(`Invalid vertical_math operands for ${spec.id}: ${a} ${operator} ${b}`);
  }

  let result = 0;
  let opName = '';
  let step1 = '';
  let step2 = '';

  if (operator === '+') {
    result = a + b;
    opName = 'phép cộng';
    step1 = `Đặt tính sao cho các chữ số ở cùng một hàng thẳng cột với nhau (hàng đơn vị thẳng hàng đơn vị).`;
    step2 = `Cộng lần lượt từ phải sang trái, chú ý cộng thêm phần nhớ sang hàng liền kề bên trái.`;
  } else if (operator === '-') {
    if (a < b) {
      throw new Error(`Negative subtraction in ${spec.id}: ${a} - ${b}`);
    }
    result = a - b;
    opName = 'phép trừ';
    step1 = `Đặt tính thẳng cột theo từng hàng (số bị trừ ${formatViInt(a)} ở trên, số trừ ${formatViInt(b)} ở dưới).`;
    step2 = `Trừ lần lượt từ phải sang trái; nếu chữ số ở số bị trừ nhỏ hơn thì mượn 1 chục ở hàng kế tiếp rồi trả 1 vào hàng tiếp theo của số trừ.`;
  } else if (operator === '×') {
    result = a * b;
    opName = 'phép nhân';
    step1 = `Đặt thừa số ${formatViInt(a)} ở trên, thừa số ${formatViInt(b)} ở dưới thẳng cột hàng đơn vị.`;
    step2 =
      b >= 10
        ? `Tính lần lượt hai tích riêng (tích riêng thứ hai viết lùi sang trái một cột so với tích riêng thứ nhất) rồi cộng hai tích riêng lại.`
        : `Nhân lần lượt thừa số ${b} với từng chữ số của ${formatViInt(a)} từ phải sang trái và nhớ sang hàng liền kề.`;
  } else {
    if (b === 0 || a % b !== 0) {
      throw new Error(`Non-exact vertical_math division in ${spec.id}: ${a} : ${b}`);
    }
    result = a / b;
    opName = 'phép chia';
    step1 = `Đặt tính chia theo cột dọc: số bị chia ${formatViInt(a)} ở bên trái, số chia ${formatViInt(b)} ở bên phải.`;
    step2 = `Chia lần lượt từ trái sang phải, chọn nhóm chữ số đầu tiên lớn hơn hoặc bằng ${formatViInt(b)} rồi hạ tiếp từng chữ số tiếp theo.`;
  }

  const fmtA = formatViInt(a);
  const fmtB = formatViInt(b);
  const fmtRes = formatViInt(result);
  const displayOp = operator === '-' ? '−' : operator;
  const points = spec.points ?? 1;
  const lastDigitA = String(a).slice(-1);
  const lastDigitB = String(b).slice(-1);

  const alignmentQuestion =
    operator === ':'
      ? {
          prompt: `Khi thực hiện phép chia ${fmtA} : ${fmtB}, ta chia lần lượt theo thứ tự nào?`,
          options: [
            'Từ trái sang phải (từ hàng lớn nhất đến hàng đơn vị)',
            'Từ phải sang trái (từ hàng đơn vị đến hàng lớn nhất)',
            'Chia hai chữ số ở giữa trước',
          ],
          correctIndex: 0,
          points: 0.25,
        }
      : {
          prompt: `Khi đặt tính ${fmtA} ${displayOp} ${fmtB}, chữ số hàng đơn vị (${lastDigitB}) đặt thẳng cột với chữ số nào của ${fmtA}?`,
          options: [
            `Chữ số ${lastDigitA} (hàng đơn vị)`,
            `Chữ số đầu tiên bên trái của ${fmtA}`,
            'Đặt lệch sang trái một cột',
          ],
          correctIndex: 0,
          points: 0.25,
        };

  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'vertical_math',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt ?? `Đặt tính rồi tính ${opName} sau:`,
    operandA: fmtA,
    operandB: fmtB,
    operator,
    points,
    alignmentQuestion,
    finalResult: {
      acceptedAnswers: intAccepted(result),
      displayAnswer: fmtRes,
      points: Number((points - 0.25).toFixed(2)),
    },
    verticalStepsDisplay: buildVerticalStepsText(fmtA, fmtB, operator),
    hints: {
      step1,
      step2,
      step3: `Kết quả chính xác: ${fmtA} ${displayOp} ${fmtB} = ${fmtRes}.`,
    },
    rubricGuide: `Tính đúng kết quả ${fmtRes} đạt trọn ${points} điểm.`,
  };
}

// ============================================================================
// 2. NATURAL NUMBER HORIZONTAL / EXPRESSION GRID BUILDER
// ============================================================================

export interface GtIntCalcItem {
  label: string;
  value: number;
  hintDetail?: string;
}

export function gtIntCalcGrid(spec: {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt: string;
  items: GtIntCalcItem[];
  points?: number;
  hints?: [string, string, string];
}): ConvenientCalcQuestion {
  const totalPoints = spec.points ?? Number((spec.items.length * 0.5).toFixed(2));
  const pts = splitPoints(totalPoints, spec.items.length);

  const summaryResults = spec.items
    .map((it) => `${it.label} ${formatViInt(it.value)}`)
    .join('; ');

  const defaultHints: HintSteps = spec.hints
    ? { step1: spec.hints[0], step2: spec.hints[1], step3: spec.hints[2] }
    : {
        step1: 'Đặt tính ra nháp hoặc áp dụng quy tắc thứ tự thực hiện phép tính (nhân, chia trước; cộng, trừ sau).',
        step2:
          spec.items
            .map((it) => it.hintDetail)
            .filter(Boolean)
            .join(' | ') ||
          'Thực hiện cẩn thận từng phép tính và kiểm tra lại chữ số ở từng hàng.',
        step3: `Kết quả đúng lần lượt là: ${summaryResults}.`,
      };

  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    expression: '',
    points: totalPoints,
    steps: spec.items.map((it, idx) => ({
      id: `st${idx + 1}`,
      label: it.label,
      placeholder: 'Nhập kết quả...',
      acceptedAnswers: intAccepted(it.value),
      displayAnswer: formatViInt(it.value),
      points: pts[idx],
    })),
    hints: defaultHints,
    rubricGuide: `Mỗi phép tính đúng đạt ${pts[0]} điểm (tổng ${totalPoints} điểm).`,
  };
}

// ============================================================================
// 3. DIVISION WITH REMAINDER BUILDER (Thương & Số dư)
// ============================================================================

export function gtRemainderDivisionGroup(spec: {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt: string;
  divisions: [number, number][];
  points?: number;
}): ConvenientCalcQuestion {
  const steps: ConvenientCalcQuestion['steps'] = [];
  const totalStepCount = spec.divisions.length * 2;
  const totalPoints = spec.points ?? Number((spec.divisions.length * 1).toFixed(2));
  const pts = splitPoints(totalPoints, totalStepCount);

  const detailList: string[] = [];

  spec.divisions.forEach(([a, b], idx) => {
    if (b <= 0 || a < 0) {
      throw new Error(`Invalid division in ${spec.id}: ${a} : ${b}`);
    }
    const q = Math.floor(a / b);
    const r = a % b;
    const fmtA = formatViInt(a);
    const fmtB = formatViInt(b);
    const fmtQ = formatViInt(q);
    const fmtR = formatViInt(r);

    detailList.push(`${fmtA} : ${fmtB} = ${fmtQ} (dư ${fmtR})`);

    steps.push({
      id: `st${idx * 2 + 1}`,
      label: `Thương (${fmtA} : ${fmtB}) =`,
      placeholder: 'Nhập thương...',
      acceptedAnswers: intAccepted(q),
      displayAnswer: fmtQ,
      points: pts[idx * 2],
    });
    steps.push({
      id: `st${idx * 2 + 2}`,
      label: `Số dư (${fmtA} : ${fmtB}) =`,
      placeholder: 'Nhập số dư...',
      acceptedAnswers: intAccepted(r),
      displayAnswer: fmtR,
      points: pts[idx * 2 + 1],
    });
  });

  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt,
    expression: '',
    points: totalPoints,
    steps,
    hints: {
      step1: 'Đặt tính chia ra giấy nháp, thực hiện chia lần lượt từ trái sang phải.',
      step2: 'Kiểm tra lại bằng công thức: Số bị chia = Thương × Số chia + Số dư (với Số dư < Số chia).',
      step3: `Kết quả: ${detailList.join('; ')}.`,
    },
    rubricGuide: `Mỗi ô thương hoặc số dư đúng đạt ${pts[0]} điểm.`,
  };
}

// ============================================================================
// 4. FREE-FORM CONVENIENT CALCULATION (Tính bằng cách thuận tiện)
// ============================================================================

export function gtConvenientDistributive(spec: {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt?: string;
  expression: string;
  step1Accepted: string[];
  step1Display: string;
  finalValue: number;
  hints: [string, string, string];
  points?: number;
}): ConvenientCalcQuestion {
  const totalPoints = spec.points ?? 1.5;
  const fmtFinal = formatViInt(spec.finalValue);
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: spec.difficulty ?? 'van_dung',
    prompt: spec.prompt ?? 'Tính giá trị của biểu thức sau bằng cách thuận tiện nhất:',
    expression: spec.expression,
    points: totalPoints,
    steps: [
      {
        id: 'st1',
        label: 'Bước 1: Áp dụng tính chất phân phối để nhóm các số tròn chục, tròn trăm, tròn nghìn',
        placeholder: 'Ví dụ: 18 × (125 000 + 875 000)',
        acceptedAnswers: spec.step1Accepted,
        displayAnswer: spec.step1Display,
        points: 0.75,
      },
      {
        id: 'st2',
        label: 'Bước 2: Tính kết quả cuối cùng',
        placeholder: 'Nhập kết quả...',
        acceptedAnswers: intAccepted(spec.finalValue),
        displayAnswer: fmtFinal,
        points: Number((totalPoints - 0.75).toFixed(2)),
      },
    ],
    hints: {
      step1: spec.hints[0],
      step2: spec.hints[1],
      step3: spec.hints[2],
    },
    rubricGuide: `Nhóm thừa số chung đúng đạt 0,75 điểm; tính đúng kết quả ${fmtFinal} đạt ${Number((totalPoints - 0.75).toFixed(2))} điểm.`,
  };
}

// ============================================================================
// 5. EXACT RATIONAL / FRACTION ENGINE & BUILDER
// ============================================================================

export interface Frac {
  n: number;
  d: number;
}

export type FracOp = '+' | '-' | '×' | ':';

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

export function frac(n: number, d = 1): Frac {
  if (d <= 0) throw new Error(`Invalid fraction denominator: ${n}/${d}`);
  if (n < 0) throw new Error(`Negative fraction result not allowed in Grade 4: ${n}/${d}`);
  if (n === 0) return { n: 0, d: 1 };
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export function fAdd(a: Frac, b: Frac): Frac {
  return frac(a.n * b.d + b.n * a.d, a.d * b.d);
}

export function fSub(a: Frac, b: Frac): Frac {
  const num = a.n * b.d - b.n * a.d;
  if (num < 0) {
    throw new Error(`Negative fraction subtraction: ${a.n}/${a.d} - ${b.n}/${b.d}`);
  }
  return frac(num, a.d * b.d);
}

export function fMul(a: Frac, b: Frac): Frac {
  return frac(a.n * b.n, a.d * b.d);
}

export function fDiv(a: Frac, b: Frac): Frac {
  if (b.n === 0) throw new Error('Division by zero fraction');
  return frac(a.n * b.d, a.d * b.n);
}

function applyFracOp(a: Frac, op: FracOp, b: Frac): Frac {
  switch (op) {
    case '+':
      return fAdd(a, b);
    case '-':
      return fSub(a, b);
    case '×':
      return fMul(a, b);
    case ':':
      return fDiv(a, b);
  }
}

export function formatFrac(f: Frac): string {
  return f.d === 1 ? String(f.n) : `${f.n}/${f.d}`;
}

export function fracAccepted(f: Frac): string[] {
  if (f.d === 1) {
    return Array.from(new Set([...intAccepted(f.n), `${f.n}/1`]));
  }
  return [`${f.n}/${f.d}`];
}

function formatRawTerm([n, d]: [number, number]): string {
  return d === 1 ? formatViInt(n) : `${n}/${d}`;
}

function formatOpSymbol(op: FracOp): string {
  return op === '-' ? '−' : op;
}

export type FracExprSpec =
  | {
      kind: 'bin';
      a: [number, number];
      op: FracOp;
      b: [number, number];
    }
  | {
      kind: 'tri';
      a: [number, number];
      op1: FracOp;
      b: [number, number];
      op2: FracOp;
      c: [number, number];
    };

export function evalFracExpr(expr: FracExprSpec): {
  label: string;
  result: Frac;
  display: string;
} {
  if (expr.kind === 'bin') {
    const res = applyFracOp(frac(expr.a[0], expr.a[1]), expr.op, frac(expr.b[0], expr.b[1]));
    const label = `${formatRawTerm(expr.a)} ${formatOpSymbol(expr.op)} ${formatRawTerm(expr.b)} =`;
    return { label, result: res, display: formatFrac(res) };
  }

  const fa = frac(expr.a[0], expr.a[1]);
  const fb = frac(expr.b[0], expr.b[1]);
  const fc = frac(expr.c[0], expr.c[1]);
  const isHigh = (op: FracOp) => op === '×' || op === ':';

  let res: Frac;
  if (!isHigh(expr.op1) && isHigh(expr.op2)) {
    const right = applyFracOp(fb, expr.op2, fc);
    res = applyFracOp(fa, expr.op1, right);
  } else {
    const left = applyFracOp(fa, expr.op1, fb);
    res = applyFracOp(left, expr.op2, fc);
  }

  const label = `${formatRawTerm(expr.a)} ${formatOpSymbol(expr.op1)} ${formatRawTerm(expr.b)} ${formatOpSymbol(expr.op2)} ${formatRawTerm(expr.c)} =`;
  return { label, result: res, display: formatFrac(res) };
}

export function gtFracCalcGrid(spec: {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt: string;
  expressions: FracExprSpec[];
  points?: number;
  hintStep1: string;
  hintStep2: string;
}): ConvenientCalcQuestion {
  const evaluated = spec.expressions.map(evalFracExpr);
  const totalPoints = spec.points ?? Number((evaluated.length * 0.5).toFixed(2));
  const pts = splitPoints(totalPoints, evaluated.length);

  const summary = evaluated.map((ev) => `${ev.label} ${ev.display}`).join('; ');

  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'convenient_calc',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    expression: '',
    points: totalPoints,
    steps: evaluated.map((ev, idx) => ({
      id: `st${idx + 1}`,
      label: ev.label,
      placeholder: 'Nhập phân số (vd: 3/4)...',
      acceptedAnswers: fracAccepted(ev.result),
      displayAnswer: ev.display,
      points: pts[idx],
    })),
    hints: {
      step1: spec.hintStep1,
      step2: spec.hintStep2,
      step3: `Kết quả rút gọn lần lượt là: ${summary}.`,
    },
    rubricGuide: `Mỗi phép tính đúng (rút gọn về phân số tối giản hoặc số tự nhiên) đạt ${pts[0]} điểm.`,
  };
}

// ============================================================================
// 6. MATCHING PAIRS & MULTIPLE CHOICE BUILDERS
// ============================================================================

export function gtMatch(spec: {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt: string;
  pairs: [string, string][];
  points?: number;
  hints: [string, string, string];
}): MatchingPairsQuestion {
  const points = spec.points ?? 2;
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'matching_pairs',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    instruction: 'Bấm chọn từng phép tính ở Cột A rồi nối với kết quả đúng tương ứng ở Cột B.',
    leftColumnTitle: 'Phép tính',
    rightColumnTitle: 'Kết quả đúng',
    points,
    pairs: spec.pairs.map(([leftText, rightText], idx) => ({
      id: `p${idx + 1}`,
      leftText,
      rightText,
    })),
    hints: {
      step1: spec.hints[0],
      step2: spec.hints[1],
      step3: spec.hints[2],
    },
    rubricGuide: `Nối đúng mỗi cặp đạt ${Number((points / spec.pairs.length).toFixed(2))} điểm (tổng ${points} điểm).`,
  };
}

export function gtMc(spec: {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty?: BaseQuestion['difficulty'];
  prompt: string;
  options: [string, string, string, string];
  correct: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  hints: [string, string, string];
  points?: number;
}): MultipleChoiceQuestion {
  const letters: ('a' | 'b' | 'c' | 'd')[] = ['a', 'b', 'c', 'd'];
  const points = spec.points ?? 1;
  return {
    id: spec.id,
    subjectId: 'toan',
    topicId: spec.topicId,
    lessonId: spec.lessonId,
    examIds: [],
    type: 'multiple_choice',
    difficulty: spec.difficulty ?? 'co_ban',
    prompt: spec.prompt,
    points,
    options: spec.options.map((text, idx) => ({ id: letters[idx], text })),
    correctOptionId: spec.correct,
    explanation: spec.explanation,
    hints: {
      step1: spec.hints[0],
      step2: spec.hints[1],
      step3: spec.hints[2],
    },
    rubricGuide: `Chọn đúng đáp án ${spec.correct.toUpperCase()} đạt trọn ${points} điểm.`,
  };
}
