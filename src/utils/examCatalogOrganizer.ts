import { ExamMeta, SubjectId } from '../types/curriculum';
import { isLichSuKnttB15B17ExamId } from '../data/questionBank/lichSuDiaLiKnttB15B17Helpers';
import { isCongNgheKnttB7B12ExamId } from '../data/questionBank/congNgheKnttHelpers';
import {
  isTntvExamId,
  TNTV_EXAM_DISPLAY_META,
} from '../data/questionBank/tiengVietTntvCurriculum';
import {
  getAvailableViolympicLevels,
  resolveViolympicExamLevel,
} from './violympicLevelUtils';

export interface ExamDisplayCardInfo {
  /** Concise primary heading inside the exam tile (de-duplicated from its parent group) */
  shortTitle: string;
  /** Optional single-line focus subtitle when it adds distinct pedagogical meaning */
  subtitle?: string;
  /** Optional compact index/code kicker (e.g. 'Đề 11') */
  codeLabel?: string;
  /** Plain-text difficulty label (rendered unboxed, never as a pill) */
  difficultyLabel?: 'Cơ bản' | 'Nâng cao';
}

export interface ExamCatalogGroup {
  id: string;
  /** Compact button label for the 1-tap quick-jump filter bar */
  jumpLabel: string;
  /** Optional quiet theme header shown above the first lesson of a new textbook theme */
  themeKicker?: string;
  /** Clear human-readable group title */
  title: string;
  /** Optional short descriptor under or beside the group header */
  subtitle?: string;
  /** Responsive desktop grid column count (2 for descriptive cards, 3 for compact numbered packs) */
  gridCols: 2 | 3;
  /** Subtle semantic accent for group divider/text */
  accentTone?: 'default' | 'amber' | 'rose' | 'indigo';
  /** Whether this section can start collapsed when shown alongside other sections */
  collapsibleByDefault?: boolean;
  exams: ExamMeta[];
}

interface LsdlLessonMeta {
  num: number;
  title: string;
  themeKicker: string;
}

export const LSDL_HK2_LESSON_CATALOG: Record<number, LsdlLessonMeta> = {
  15: {
    num: 15,
    title: 'Bài 15 · Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  16: {
    num: 16,
    title: 'Bài 16 · Dân cư và hoạt động sản xuất ở vùng Bắc Trung Bộ và Nam Trung Bộ',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  17: {
    num: 17,
    title: 'Bài 17 · Một số nét văn hoá ở vùng Bắc Trung Bộ và Nam Trung Bộ',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  18: {
    num: 18,
    title: 'Bài 18 · Truyền thống yêu nước, cách mạng của đồng bào Bắc Trung Bộ và Nam Trung Bộ',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  19: {
    num: 19,
    title: 'Bài 19 · Cố đô Huế',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  20: {
    num: 20,
    title: 'Bài 20 · Phố cổ Hội An',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  21: {
    num: 21,
    title: 'Bài 21 · Lễ hội Cồng chiêng Tây Nguyên',
    themeKicker: 'Chủ đề 4 · Bắc Trung Bộ và Nam Trung Bộ',
  },
  22: {
    num: 22,
    title: 'Bài 22 · Thiên nhiên vùng Nam Bộ',
    themeKicker: 'Chủ đề 5 · Nam Bộ',
  },
  23: {
    num: 23,
    title: 'Bài 23 · Dân cư và hoạt động sản xuất ở vùng Nam Bộ',
    themeKicker: 'Chủ đề 5 · Nam Bộ',
  },
  24: {
    num: 24,
    title: 'Bài 24 · Một số nét văn hoá và truyền thống yêu nước, cách mạng của đồng bào Nam Bộ',
    themeKicker: 'Chủ đề 5 · Nam Bộ',
  },
  25: {
    num: 25,
    title: 'Bài 25 · Thành phố Hồ Chí Minh',
    themeKicker: 'Chủ đề 5 · Nam Bộ',
  },
  26: {
    num: 26,
    title: 'Bài 26 · Địa đạo Củ Chi',
    themeKicker: 'Chủ đề 5 · Nam Bộ',
  },
};

const LSDL_KNTT_EXAM_RE = /^lsdl_b(\d+)_(m10[123]|de0[123])$/;

export function parseLsdlKnttLessonNumber(examId: string): number | null {
  const match = LSDL_KNTT_EXAM_RE.exec(examId);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) ? num : null;
}

export const CN_HK2_LESSON_CATALOG: Record<number, LsdlLessonMeta> = {
  7: {
    num: 7,
    title: 'Bài 7 · Giới thiệu bộ lắp ghép mô hình kĩ thuật',
    themeKicker: 'Phần Hai · Thủ công kĩ thuật (HK2)',
  },
  8: {
    num: 8,
    title: 'Bài 8 · Lắp ghép mô hình bập bênh',
    themeKicker: 'Phần Hai · Thủ công kĩ thuật (HK2)',
  },
  9: {
    num: 9,
    title: 'Bài 9 · Lắp ghép mô hình rô-bốt',
    themeKicker: 'Phần Hai · Thủ công kĩ thuật (HK2)',
  },
  10: {
    num: 10,
    title: 'Bài 10 · Đồ chơi dân gian',
    themeKicker: 'Phần Hai · Thủ công kĩ thuật (HK2)',
  },
  11: {
    num: 11,
    title: 'Bài 11 · Làm đèn lồng',
    themeKicker: 'Phần Hai · Thủ công kĩ thuật (HK2)',
  },
  12: {
    num: 12,
    title: 'Bài 12 · Làm chuồn chuồn thăng bằng',
    themeKicker: 'Phần Hai · Thủ công kĩ thuật (HK2)',
  },
};

const CN_KNTT_EXAM_RE = /^cn_b(\d+)_(m10[123]|de0[123])$/;

export function parseCnKnttLessonNumber(examId: string): number | null {
  const match = CN_KNTT_EXAM_RE.exec(examId);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) ? num : null;
}

/**
 * Produces a concise, non-repetitive card title and optional focus subtitle
 * tailored to the group context so students scan exams in <1 second without reading
 * repeated prefixes like "Bài kiểm tra Bài 15 — (Thiên nhiên vùng Bắc Trung Bộ...)".
 */
export function getExamCardDisplayInfo(
  exam: ExamMeta,
  groupId?: string,
): ExamDisplayCardInfo {
  // 1. Trạng Nguyên Tiếng Việt
  const tntvMeta = TNTV_EXAM_DISPLAY_META[exam.id];
  if (tntvMeta) {
    const parts = tntvMeta.shortTitle.split(/\s+[—–-]\s+/);
    const shortTitle = parts[0]?.trim() || `Đề số ${tntvMeta.num}`;
    const subtitle = parts.slice(1).join(' — ').trim() || undefined;
    return {
      shortTitle,
      subtitle,
      difficultyLabel: tntvMeta.difficulty === 'nang_cao' ? 'Nâng cao' : 'Cơ bản',
    };
  }

  // 2. Lịch sử & Địa lí HK2 KNTT Bài 15–23 grouped under its Lesson heading
  const lsdlMatch = LSDL_KNTT_EXAM_RE.exec(exam.id);
  if (lsdlMatch && groupId?.startsWith('lsdl_lesson_')) {
    const variant = lsdlMatch[2];
    const examNumMap: Record<string, number> = {
      m101: 1,
      m102: 2,
      m103: 3,
      de01: 4,
      de02: 5,
      de03: 6,
    };
    const num = examNumMap[variant] ?? 1;
    const isStandardSheet = variant.startsWith('m10');

    // For Đề 4–6 (de01..03), extract the distinct focus topic inside parentheses
    let subtitle: string | undefined;
    if (isStandardSheet) {
      subtitle = 'Phiếu kiểm tra chuẩn';
    } else {
      const parenMatch = /\(([^)]+)\)\s*$/.exec(exam.title.trim());
      subtitle = parenMatch ? parenMatch[1].trim() : 'Ôn tập trọng tâm';
    }

    return {
      shortTitle: `Đề số ${num}`,
      subtitle,
      difficultyLabel: exam.difficulty === 'nang_cao' ? 'Nâng cao' : 'Cơ bản',
    };
  }

  // 2b. Công nghệ 4 HK2 KNTT Bài 7–12 grouped under its Lesson heading (synced with Lịch sử & Địa lí 4)
  const cnKnttMatch = CN_KNTT_EXAM_RE.exec(exam.id);
  if (cnKnttMatch && groupId?.startsWith('cn_lesson_')) {
    const variant = cnKnttMatch[2];
    const examNumMap: Record<string, number> = {
      m101: 1,
      m102: 2,
      m103: 3,
      de01: 4,
      de02: 5,
      de03: 6,
    };
    const num = examNumMap[variant] ?? 1;
    const isStandardSheet = variant.startsWith('m10');

    let subtitle: string | undefined;
    if (isStandardSheet) {
      subtitle = 'Phiếu kiểm tra chuẩn';
    } else {
      const parenMatch = /\(([^)]+)\)\s*$/.exec(exam.title.trim());
      subtitle = parenMatch ? parenMatch[1].trim() : 'Ôn tập trọng tâm';
    }

    return {
      shortTitle: `Đề số ${num}`,
      subtitle,
      difficultyLabel: exam.difficulty === 'nang_cao' ? 'Nâng cao' : 'Cơ bản',
    };
  }

  // 3. Lesson-based tests in Lịch sử HK1 (`lsdl_nh_b*`) & Khoa học HK2 (`kh_nh_b*`)
  if (/^(lsdl_nh_b|kh_nh_b)/.test(exam.id)) {
    const stripped = exam.title.replace(/^Đề kiểm tra\s+/i, '').trim();
    const parts = stripped.split(/\s+[—–]\s+/);
    if (parts.length >= 2) {
      return {
        shortTitle: parts[0].trim(),
        subtitle: parts.slice(1).join(' — ').trim(),
      };
    }
    return { shortTitle: stripped };
  }

  // 4. Công nghệ lesson-based tests (`cn_nh_de*`): "Đề ôn tập số 11 — Bài 1. Lợi ích..."
  if (exam.id.startsWith('cn_nh_de')) {
    const parts = exam.title.split(/\s+[—–]\s+/);
    if (parts.length >= 2) {
      const lessonPart = parts.slice(1).join(' — ').trim();
      const dotMatch = /^(Bài\s+\d+)\.\s*(.+)$/i.exec(lessonPart);
      if (dotMatch) {
        return {
          shortTitle: `${dotMatch[1]} · ${dotMatch[2]}`,
          codeLabel: parts[0].trim(),
        };
      }
      return {
        shortTitle: lessonPart,
        codeLabel: parts[0].trim(),
      };
    }
  }

  // 5. English Mock Exams: "Đề thi thử HK1 số 01 — Tiếng Anh 4" -> concise "Đề thi thử HK1 · Số 01"
  if (exam.subjectId === 'tieng_anh' && exam.examCategory === 'mock_exam') {
    const cleaned = exam.title.replace(/\s+[—–-]\s+Tiếng Anh 4$/i, '').trim();
    return {
      shortTitle: cleaned,
      subtitle: 'Đề chuẩn 40 phút · Đầy đủ 4 kĩ năng',
    };
  }

  // 6. Violympic: strip redundant level prefix when already inside its level section
  if (exam.subjectId === 'toan_violympic' && groupId?.startsWith('vio_level_')) {
    const parts = exam.title.split(/\s+[—–]\s+/);
    if (parts.length >= 2) {
      return {
        shortTitle: parts[0].trim(),
        subtitle: parts.slice(1).join(' — ').trim(),
      };
    }
  }

  // 7. General exams with "Title — Subtitle" structure (Toán HK2, Tiếng Việt HK2, Khoa học HK2, Tiếng Anh Review)
  const dashParts = exam.title.split(/\s+[—–]\s+/);
  if (dashParts.length >= 2) {
    return {
      shortTitle: dashParts[0].trim(),
      subtitle: dashParts.slice(1).join(' — ').trim(),
      difficultyLabel:
        exam.difficulty === 'nang_cao'
          ? 'Nâng cao'
          : exam.difficulty === 'co_ban' && exam.semester === 'hk2' && exam.subjectId === 'toan'
            ? 'Cơ bản'
            : undefined,
    };
  }

  return {
    shortTitle: exam.title,
  };
}

/**
 * Organizes filtered exams into clear, student-friendly, curriculum-aligned sections
 * with compact Quick-Jump labels so students never have to scroll through flat 50+ row lists.
 */
export function organizeExamsForCatalog(params: {
  subjectId: SubjectId;
  exams: ExamMeta[];
  selectedSemester: 'all' | 'hk1' | 'hk2';
  selectedViolympicLevel?: string;
  isVietnameseTntvExamScope?: boolean;
  hasSearchQuery?: boolean;
}): ExamCatalogGroup[] {
  const {
    subjectId,
    exams,
    selectedSemester,
    selectedViolympicLevel = 'all',
    isVietnameseTntvExamScope = false,
    hasSearchQuery = false,
  } = params;

  if (exams.length === 0) return [];

  // 1. LỊCH SỬ & ĐỊA LÍ: Group HK2 KNTT exams cleanly by Bài 15 → Bài 23 (6 exams/bài in 3-col grid!)
  if (subjectId === 'lich_su_dia_li') {
    const groups: ExamCatalogGroup[] = [];
    const knttExams = exams.filter((e) => isLichSuKnttB15B17ExamId(e.id));
    const hk2OtherReview = exams.filter(
      (e) =>
        !isLichSuKnttB15B17ExamId(e.id) &&
        !e.id.startsWith('lsdl_nh_') &&
        e.semester === 'hk2',
    );
    const hk1Review = exams.filter(
      (e) =>
        !isLichSuKnttB15B17ExamId(e.id) &&
        !e.id.startsWith('lsdl_nh_') &&
        (e.semester ?? 'hk1') === 'hk1',
    );
    const hk1LessonTests = exams.filter(
      (e) => e.id.startsWith('lsdl_nh_') && (e.semester ?? 'hk1') === 'hk1',
    );

    if (knttExams.length > 0) {
      const byLessonNum = new Map<number, ExamMeta[]>();
      for (const ex of knttExams) {
        const lessonNum = parseLsdlKnttLessonNumber(ex.id) ?? 0;
        const bucket = byLessonNum.get(lessonNum) ?? [];
        bucket.push(ex);
        byLessonNum.set(lessonNum, bucket);
      }

      const sortedNums = Array.from(byLessonNum.keys()).sort((a, b) => a - b);
      let prevThemeKicker = '';
      for (const lessonNum of sortedNums) {
        const lessonExams = byLessonNum.get(lessonNum) ?? [];
        if (lessonExams.length === 0) continue;
        const meta = LSDL_HK2_LESSON_CATALOG[lessonNum];
        const themeKicker = meta?.themeKicker ?? 'Học kì 2 · Lịch sử & Địa lí 4';
        const showThemeKicker = themeKicker !== prevThemeKicker;
        prevThemeKicker = themeKicker;

        groups.push({
          id: `lsdl_lesson_${lessonNum}`,
          jumpLabel: `Bài ${lessonNum}`,
          themeKicker: showThemeKicker ? themeKicker : undefined,
          title: meta?.title ?? `Bài ${lessonNum}`,
          gridCols: 3,
          accentTone: 'amber',
          exams: lessonExams,
        });
      }
    }

    if (hk2OtherReview.length > 0) {
      groups.push({
        id: 'lsdl_hk2_other_review',
        jumpLabel: 'Tổng hợp HK2',
        title: 'Đề ôn tập tổng hợp — Học kì 2',
        gridCols: 2,
        exams: hk2OtherReview,
      });
    }

    if (hk1Review.length > 0) {
      groups.push({
        id: 'lsdl_hk1_review',
        jumpLabel: 'Tổng hợp HK1',
        themeKicker: knttExams.length > 0 ? 'Học kì 1 · Lịch sử & Địa lí 4' : undefined,
        title: 'Đề ôn tập tổng hợp — Học kì 1',
        gridCols: 3,
        exams: hk1Review,
      });
    }

    if (hk1LessonTests.length > 0) {
      groups.push({
        id: 'lsdl_hk1_lesson_tests',
        jumpLabel: 'Theo bài HK1',
        title: 'Đề kiểm tra theo bài học — Học kì 1',
        gridCols: 2,
        exams: hk1LessonTests,
      });
    }

    return groups;
  }

  // 2. TIẾNG ANH
  if (subjectId === 'tieng_anh') {
    const groups: ExamCatalogGroup[] = [];
    const mockExams = exams.filter((e) => e.examCategory === 'mock_exam');
    const reviewExams = exams.filter((e) => e.examCategory !== 'mock_exam');
    if (mockExams.length > 0) {
      groups.push({
        id: 'ta_mock',
        jumpLabel: 'Thi thử 40p',
        title: 'Đề thi thử chuẩn 40 phút (Có bài nghe)',
        gridCols: 2,
        accentTone: 'indigo',
        exams: mockExams,
      });
    }
    if (reviewExams.length > 0) {
      groups.push({
        id: 'ta_review',
        jumpLabel: 'Tổng ôn & Đề cương',
        title: 'Bộ đề Tổng ôn Review & Đề cương',
        gridCols: 2,
        exams: reviewExams,
      });
    }
    return groups;
  }

  // 3. TIẾNG VIỆT
  if (subjectId === 'tieng_viet') {
    const groups: ExamCatalogGroup[] = [];
    const hk2Regular = exams.filter((e) => !isTntvExamId(e.id) && e.semester === 'hk2');
    const hk1Regular = exams.filter((e) => !isTntvExamId(e.id) && (e.semester ?? 'hk1') === 'hk1');
    const tntvXa = exams.filter((e) => isTntvExamId(e.id));

    if (hk2Regular.length > 0) {
      groups.push({
        id: 'tv_hk2_regular',
        jumpLabel: 'Định kì HK2',
        title: 'Học kì 2 — Đề ôn tập & Kiểm tra định kì',
        gridCols: 2,
        exams: hk2Regular,
      });
    }
    if (hk1Regular.length > 0) {
      groups.push({
        id: 'tv_hk1_regular',
        jumpLabel: 'Định kì HK1',
        title: 'Học kì 1 — Đề ôn tập tổng hợp',
        gridCols: 3,
        exams: hk1Regular,
      });
    }
    if (tntvXa.length > 0) {
      groups.push({
        id: 'tv_tntv_xa',
        jumpLabel: 'Trạng Nguyên TV',
        title: 'Trạng Nguyên Tiếng Việt — Vòng Phường/xã',
        gridCols: 2,
        accentTone: 'rose',
        collapsibleByDefault:
          groups.length > 0 && !hasSearchQuery && !isVietnameseTntvExamScope,
        exams: tntvXa,
      });
    }
    return groups;
  }

  // 4. KHOA HỌC
  if (subjectId === 'khoa_hoc') {
    const groups: ExamCatalogGroup[] = [];
    const hk2Review = exams.filter((e) => e.id.startsWith('kh_hk2_'));
    const hk2Lesson = exams.filter((e) => e.id.startsWith('kh_nh_b'));
    const hk1Review = exams.filter(
      (e) => !e.id.startsWith('kh_hk2_') && !e.id.startsWith('kh_nh_b'),
    );

    if (hk2Review.length > 0) {
      groups.push({
        id: 'kh_hk2_review',
        jumpLabel: 'Tổng hợp HK2',
        title: 'Đề ôn tập tổng hợp — Học kì 2',
        gridCols: 2,
        exams: hk2Review,
      });
    }
    if (hk2Lesson.length > 0) {
      groups.push({
        id: 'kh_hk2_lesson',
        jumpLabel: 'Theo bài HK2',
        title: 'Đề kiểm tra theo bài học — Học kì 2',
        gridCols: 2,
        exams: hk2Lesson,
      });
    }
    if (hk1Review.length > 0) {
      groups.push({
        id: 'kh_hk1_review',
        jumpLabel: 'Tổng hợp HK1',
        title: 'Đề ôn tập tổng hợp — Học kì 1',
        gridCols: 3,
        exams: hk1Review,
      });
    }
    return groups;
  }

  // 5. CÔNG NGHỆ: Group HK2 KNTT exams cleanly by Bài 7 → Bài 12 (6 exams/bài in 3-col grid, synced with Lịch sử & Địa lí 4)
  if (subjectId === 'cong_nghe') {
    const groups: ExamCatalogGroup[] = [];
    const knttExams = exams.filter((e) => isCongNgheKnttB7B12ExamId(e.id));
    const generalExams = exams.filter(
      (e) => !isCongNgheKnttB7B12ExamId(e.id) && !e.id.startsWith('cn_nh_de'),
    );
    const lessonExams = exams.filter(
      (e) => !isCongNgheKnttB7B12ExamId(e.id) && e.id.startsWith('cn_nh_de'),
    );

    if (knttExams.length > 0) {
      const byLessonNum = new Map<number, ExamMeta[]>();
      for (const ex of knttExams) {
        const lessonNum = parseCnKnttLessonNumber(ex.id) ?? 0;
        const bucket = byLessonNum.get(lessonNum) ?? [];
        bucket.push(ex);
        byLessonNum.set(lessonNum, bucket);
      }

      const sortedNums = Array.from(byLessonNum.keys()).sort((a, b) => a - b);
      let prevThemeKicker = '';
      for (const lessonNum of sortedNums) {
        const lessonExamsForNum = byLessonNum.get(lessonNum) ?? [];
        if (lessonExamsForNum.length === 0) continue;
        const meta = CN_HK2_LESSON_CATALOG[lessonNum];
        const themeKicker = meta?.themeKicker ?? 'Phần Hai · Thủ công kĩ thuật (HK2)';
        const showThemeKicker = themeKicker !== prevThemeKicker;
        prevThemeKicker = themeKicker;

        groups.push({
          id: `cn_lesson_${lessonNum}`,
          jumpLabel: `Bài ${lessonNum}`,
          themeKicker: showThemeKicker ? themeKicker : undefined,
          title: meta?.title ?? `Bài ${lessonNum}`,
          gridCols: 3,
          accentTone: 'amber',
          exams: lessonExamsForNum,
        });
      }
    }

    if (generalExams.length > 0) {
      groups.push({
        id: 'cn_general',
        jumpLabel: 'Đề tổng hợp',
        themeKicker: knttExams.length > 0 ? 'Bộ đề tổng hợp Công nghệ 4' : undefined,
        title: 'Đề ôn tập tổng hợp Công nghệ 4',
        gridCols: 3,
        exams: generalExams,
      });
    }
    if (lessonExams.length > 0) {
      groups.push({
        id: 'cn_lesson',
        jumpLabel: 'Theo bài học',
        title: 'Đề kiểm tra theo bài học Công nghệ 4',
        gridCols: 2,
        exams: lessonExams,
      });
    }
    return groups;
  }

  // 6. TOÁN VIOLYMPIC
  if (subjectId === 'toan_violympic') {
    const levels = getAvailableViolympicLevels(exams);
    if (selectedViolympicLevel === 'all' && levels.length > 1) {
      return levels
        .map((def) => ({
          id: `vio_level_${def.id}`,
          jumpLabel: def.shortLabel,
          title: def.sectionTitle,
          gridCols: 2 as const,
          accentTone: 'rose' as const,
          exams: exams.filter((e) => resolveViolympicExamLevel(e) === def.id),
        }))
        .filter((g) => g.exams.length > 0);
    }
    return [
      {
        id: 'vio_all',
        jumpLabel: 'Tất cả',
        title: 'Bộ đề Toán Violympic 4',
        gridCols: 2,
        accentTone: 'rose',
        exams,
      },
    ];
  }

  // 7. TOÁN & DEFAULT FALLBACK
  const hk2Exams = exams.filter((e) => e.semester === 'hk2');
  const hk1Exams = exams.filter((e) => (e.semester ?? 'hk1') === 'hk1');

  if (selectedSemester === 'all' && hk1Exams.length > 0 && hk2Exams.length > 0) {
    return [
      {
        id: `${subjectId}_hk2`,
        jumpLabel: 'Học kì 2',
        title: 'Học kì 2 — Đề ôn tập & Kiểm tra định kì',
        gridCols: 2,
        exams: hk2Exams,
      },
      {
        id: `${subjectId}_hk1`,
        jumpLabel: 'Học kì 1',
        title: 'Học kì 1 — Đề ôn tập tổng hợp',
        gridCols: 3,
        exams: hk1Exams,
      },
    ];
  }

  const isCompactNumbered = exams.every((e) => /^Đề ôn tập số \d+$/i.test(e.title.trim()));
  return [
    {
      id: `${subjectId}_single`,
      jumpLabel: 'Tất cả',
      title:
        selectedSemester === 'hk2'
          ? 'Học kì 2 — Đề ôn tập & Kiểm tra định kì'
          : selectedSemester === 'hk1'
            ? 'Học kì 1 — Đề ôn tập tổng hợp'
            : 'Danh sách Bộ đề',
      gridCols: isCompactNumbered ? 3 : 2,
      exams,
    },
  ];
}
