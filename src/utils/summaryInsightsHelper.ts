import { Question, QuestionGradeResult, SavedSession } from '../types/curriculum';

export interface PersonalComparisonInsight {
  previousAttemptCount: number;
  bestPreviousAccuracy: number | null;
  lastPreviousAccuracy: number | null;
  deltaFromLast: number | null;
  isNewPersonalBest: boolean;
  label: string | null;
  tone: 'celebrate' | 'improved' | 'steady' | 'neutral';
}

export interface SummaryStarTier {
  stars: 0 | 1 | 2 | 3;
  tierLabel: string;
  encouragement: string;
}

export interface WeakFormatHighlight {
  type: Question['type'];
  label: string;
  count: number;
}

/**
 * Computes personal progress delta compared against previous sessions of the same target
 * using already-loaded client sessions (0 extra server reads/writes).
 */
export function computePersonalComparison(
  session: SavedSession,
  allSessions?: SavedSession[],
): PersonalComparisonInsight {
  if (!allSessions || allSessions.length === 0) {
    return {
      previousAttemptCount: 0,
      bestPreviousAccuracy: null,
      lastPreviousAccuracy: null,
      deltaFromLast: null,
      isNewPersonalBest: false,
      label: null,
      tone: 'neutral',
    };
  }

  const currentTs = Date.parse(session.updatedAtIso || session.createdAtIso || '') || 0;

  const priorSameTarget = allSessions
    .filter((s) => {
      if (s.sessionId === session.sessionId) return false;
      if (s.status !== 'completed') return false;
      if (s.subjectId !== session.subjectId) return false;
      if (s.targetId !== session.targetId) return false;
      if (s.mode !== session.mode) return false;
      const ts = Date.parse(s.updatedAtIso || s.createdAtIso || '') || 0;
      // Include completed sessions before or at the same instant (excluding current sessionId)
      return currentTs === 0 || ts <= currentTs;
    })
    .sort(
      (a, b) =>
        (Date.parse(b.updatedAtIso || b.createdAtIso || '') || 0) -
        (Date.parse(a.updatedAtIso || a.createdAtIso || '') || 0),
    );

  if (priorSameTarget.length === 0) {
    return {
      previousAttemptCount: 0,
      bestPreviousAccuracy: null,
      lastPreviousAccuracy: null,
      deltaFromLast: null,
      isNewPersonalBest: false,
      label: null,
      tone: 'neutral',
    };
  }

  const lastPreviousAccuracy = priorSameTarget[0].accuracyPercent;
  const bestPreviousAccuracy = priorSameTarget.reduce(
    (max, item) => (item.accuracyPercent > max ? item.accuracyPercent : max),
    0,
  );
  const deltaFromLast = session.accuracyPercent - lastPreviousAccuracy;
  const isNewPersonalBest = session.accuracyPercent > bestPreviousAccuracy;

  if (isNewPersonalBest) {
    const boost = session.accuracyPercent - bestPreviousAccuracy;
    return {
      previousAttemptCount: priorSameTarget.length,
      bestPreviousAccuracy,
      lastPreviousAccuracy,
      deltaFromLast,
      isNewPersonalBest: true,
      label: `Kỷ lục mới! +${boost}% so với mức cao nhất trước đó (${bestPreviousAccuracy}%)`,
      tone: 'celebrate',
    };
  }

  if (deltaFromLast > 0) {
    return {
      previousAttemptCount: priorSameTarget.length,
      bestPreviousAccuracy,
      lastPreviousAccuracy,
      deltaFromLast,
      isNewPersonalBest: false,
      label: `Tiến bộ +${deltaFromLast}% so với lần gần nhất (${lastPreviousAccuracy}%)`,
      tone: 'improved',
    };
  }

  if (deltaFromLast === 0 && session.accuracyPercent === 100) {
    return {
      previousAttemptCount: priorSameTarget.length,
      bestPreviousAccuracy,
      lastPreviousAccuracy,
      deltaFromLast: 0,
      isNewPersonalBest: false,
      label: `Giữ vững phong độ 100% qua ${priorSameTarget.length + 1} lượt làm bài`,
      tone: 'steady',
    };
  }

  return {
    previousAttemptCount: priorSameTarget.length,
    bestPreviousAccuracy,
    lastPreviousAccuracy,
    deltaFromLast,
    isNewPersonalBest: false,
    label:
      bestPreviousAccuracy > session.accuracyPercent
        ? `Kỷ lục cá nhân bài này: ${bestPreviousAccuracy}%`
        : null,
    tone: 'neutral',
  };
}

/**
 * Computes visual star tier (0-3 stars) and student-friendly tier label based on accuracy.
 */
export function computeSummaryStarTier(
  accuracyPercent: number,
  isPerfect: boolean,
): SummaryStarTier {
  if (isPerfect) {
    return {
      stars: 3,
      tierLabel: 'Xuất sắc tuyệt đối',
      encouragement: 'Con làm chủ toàn bộ kiến thức bài này!',
    };
  }
  if (accuracyPercent >= 80) {
    return {
      stars: 3,
      tierLabel: 'Rất xuất sắc',
      encouragement: 'Chỉ còn vài chi tiết nhỏ nữa là đạt 100%.',
    };
  }
  if (accuracyPercent >= 60) {
    return {
      stars: 2,
      tierLabel: 'Đang tiến bộ tốt',
      encouragement: 'Ôn nhanh các câu chưa đúng để nâng độ chính xác nhé.',
    };
  }
  if (accuracyPercent > 0) {
    return {
      stars: 1,
      tierLabel: 'Cố gắng thêm chút nữa',
      encouragement: 'Xem hướng dẫn từng bước bên dưới rồi làm lại sẽ chắc bài ngay.',
    };
  }
  return {
    stars: 0,
    tierLabel: 'Khởi đầu rèn luyện',
    encouragement: 'Không sao cả, đọc kỹ lời giải bên dưới rồi thử lại con nhé!',
  };
}

/**
 * Groups wrong/partial questions by question format to highlight top 1-2 focus areas.
 */
export function computeWeakFormatHighlights(
  gradedRows: Array<{ question: Question; grade: QuestionGradeResult }>,
  getTypeLabel: (type: Question['type'], subjectId: Question['subjectId']) => string,
): WeakFormatHighlight[] {
  const counts = new Map<Question['type'], { label: string; count: number }>();

  for (const row of gradedRows) {
    if (row.grade.status === 'correct') continue;
    const prev = counts.get(row.question.type);
    if (prev) {
      prev.count += 1;
    } else {
      counts.set(row.question.type, {
        label: getTypeLabel(row.question.type, row.question.subjectId),
        count: 1,
      });
    }
  }

  return Array.from(counts.entries())
    .map(([type, info]) => ({ type, label: info.label, count: info.count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 2);
}

export function formatSummaryDuration(seconds: number, compact = false): string {
  const safe = Math.max(0, Math.round(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  if (compact) {
    return m > 0 ? `${m}p ${s}g` : `${s} giây`;
  }
  return m > 0 ? `${m} phút ${s} giây` : `${s} giây`;
}
