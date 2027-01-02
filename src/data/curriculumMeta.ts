import { ExamMeta, LessonMeta, SemesterId, TopicMeta } from '../types/curriculum';
import { IMPORTED_EXAMS, IMPORTED_LESSONS, IMPORTED_TOPICS } from './importedCurriculumMeta';
import {
  GRADE4_HK2_EXAMS,
  GRADE4_HK2_LESSONS,
  GRADE4_HK2_TOPICS,
} from './questionBank/grade4Hk2Expansion';
import { TOAN_HK2_INTENSIVE_EXAMS } from './questionBank/toanHk2Intensive';
import {
  TOAN_HK2_SGK_LESSONS,
  TOAN_HK2_SGK_TOPICS,
  TOAN_PTNL_TAP2_EXAMS,
} from './questionBank/toanHk2Curriculum';
import {
  TOAN_CHON_LOC_LESSONS,
  TOAN_CHON_LOC_TOPICS,
} from './questionBank/toanChonLocCurriculum';
import {
  TOAN_IQ_LESSONS,
  TOAN_IQ_TOPICS,
} from './questionBank/toanIqCurriculum';
import {
  TIENG_VIET_HK2_INTENSIVE_EXAMS,
  TIENG_VIET_HK2_INTENSIVE_LESSONS,
  TIENG_VIET_HK2_INTENSIVE_TOPICS,
} from './questionBank/tiengVietHk2Intensive';
import {
  TIENG_VIET_TUAN_LESSONS,
  TIENG_VIET_TUAN_TOPICS,
} from './questionBank/tiengVietTuanCurriculum';
import {
  TIENG_VIET_CHUYEN_DE_LESSONS,
  TIENG_VIET_CHUYEN_DE_TOPICS,
} from './questionBank/tiengVietChuyenDeCurriculum';
import {
  TIENG_VIET_TNTV_EXAMS,
  TIENG_VIET_TNTV_LESSONS,
  TIENG_VIET_TNTV_TOPICS,
  TV_TNTV_XA_TOPIC_ID,
} from './questionBank/tiengVietTntvCurriculum';
import { KHOA_HOC_HK2_BANK_EXAMS } from './questionBank/khoaHocHk2BankExams';
import {
  TIENG_ANH_CS2_EXAMS,
  TIENG_ANH_CS2_LESSONS,
} from './questionBank/tiengAnhChuyenSauTap2/curriculum';
import { LICH_SU_KNTT_B15_B17_EXAMS } from './questionBank/lichSuDiaLiKnttB15B17Helpers';
import { CONG_NGHE_KNTT_B7_B12_EXAMS } from './questionBank/congNgheKnttHelpers';

const HK2_TOPIC_IDS = new Set<string>([
  'toan_hk2_cd8',
  'toan_hk2_cd9',
  'toan_hk2_cd10',
  'toan_hk2_cd11',
  'toan_hk2_cd12',
  'toan_hk2_cd13',
  'toan_hk2_cd_chon_loc',
  'toan_hk2_cd_iq01',
  'toan_hk2_cd_iq02',
  'toan_hk2_cd_iq03',
  'toan_hk2_cd_iq04',
  'toan_hk2_cd_iq05',
  'toan_hk2_cd_iq06',
  'toan_hk2_cd_iq07',
  'toan_hk2_cd_iq08',
  'toan_hk2_cd_iq09',
  'toan_hk2_cd_iq10',
  'tv_hk2_tuan19',
  'tv_hk2_tuan20',
  'tv_hk2_tuan21',
  'tv_hk2_tuan22',
  'tv_hk2_tuan23',
  'tv_hk2_tuan24',
  'tv_hk2_tuan25',
  'tv_hk2_tuan26',
  'tv_hk2_tuan27',
  'tv_hk2_tuan28',
  'tv_hk2_tuan29',
  'tv_hk2_tuan30',
  'tv_hk2_tuan31',
  'tv_hk2_tuan32',
  'tv_hk2_tuan33',
  'tv_hk2_tuan34',
  'tv_hk2_tuan35',
  'tv_hk2_cd_ngon_tu',
  'tv_hk2_cd_doc_hieu',
  'tv_hk2_cd_ltvc',
  TV_TNTV_XA_TOPIC_ID,
  'kh_sgk_cd4',
  'kh_sgk_cd5',
  'kh_sgk_cd6',
  'lsdl_sgk_cd4',
  'lsdl_sgk_cd5',
  'cn_sgk_p2',
]);

function resolveTopicSemester(topic: TopicMeta): SemesterId | undefined {
  if (topic.subjectId === 'toan_violympic') return undefined;
  if (topic.semester) return topic.semester;
  return HK2_TOPIC_IDS.has(topic.id) ? 'hk2' : 'hk1';
}

function resolveExamSemester(exam: ExamMeta): SemesterId | undefined {
  if (exam.subjectId === 'toan_violympic') return undefined;
  if (exam.semester) return exam.semester;
  if (exam.id.includes('_hk2_')) return 'hk2';
  // Lịch sử & Địa lí: Bài 15–27 belong to HK2 (Miền Trung, Tây Nguyên, Nam Bộ)
  const lsdlLessonMatch = /^lsdl_nh_b(\d+)$/.exec(exam.id);
  if (lsdlLessonMatch) {
    return Number(lsdlLessonMatch[1]) >= 15 ? 'hk2' : 'hk1';
  }
  // Công nghệ: Đề 06–10 & Bài 7–12 (Phần Hai: Thủ công kĩ thuật) belong to HK2
  const cnPdfMatch = /^cn_pdf_de(\d+)$/.exec(exam.id);
  if (cnPdfMatch) {
    return Number(cnPdfMatch[1]) >= 6 ? 'hk2' : 'hk1';
  }
  const cnNhMatch = /^cn_nh_de(\d+)$/.exec(exam.id);
  if (cnNhMatch) {
    return Number(cnNhMatch[1]) >= 7 ? 'hk2' : 'hk1';
  }
  return 'hk1';
}

const RAW_TOPICS: TopicMeta[] = [
  ...IMPORTED_TOPICS,
  ...TOAN_HK2_SGK_TOPICS,
  ...TOAN_CHON_LOC_TOPICS,
  ...TOAN_IQ_TOPICS,
  ...TIENG_VIET_TUAN_TOPICS,
  ...TIENG_VIET_CHUYEN_DE_TOPICS,
  ...TIENG_VIET_TNTV_TOPICS,
  ...GRADE4_HK2_TOPICS,
  ...TIENG_VIET_HK2_INTENSIVE_TOPICS,
];

export const TOPICS: TopicMeta[] = RAW_TOPICS.map((topic) => {
  const semester = resolveTopicSemester(topic);
  return semester ? { ...topic, semester } : topic;
});

const TOPIC_SEMESTER_BY_ID: Record<string, SemesterId> = TOPICS.reduce(
  (acc, topic) => {
    if (topic.semester) acc[topic.id] = topic.semester;
    return acc;
  },
  {} as Record<string, SemesterId>,
);

export const LESSONS: LessonMeta[] = [
  ...IMPORTED_LESSONS,
  ...TOAN_HK2_SGK_LESSONS,
  ...TOAN_CHON_LOC_LESSONS,
  ...TOAN_IQ_LESSONS,
  ...GRADE4_HK2_LESSONS,
  ...TIENG_VIET_TUAN_LESSONS,
  ...TIENG_VIET_CHUYEN_DE_LESSONS,
  ...TIENG_VIET_TNTV_LESSONS,
  ...TIENG_VIET_HK2_INTENSIVE_LESSONS,
  ...TIENG_ANH_CS2_LESSONS,
].map((lesson) => {
  if (lesson.subjectId === 'toan_violympic') return lesson;
  return {
    ...lesson,
    semester: lesson.semester ?? TOPIC_SEMESTER_BY_ID[lesson.topicId] ?? 'hk1',
  };
});

export const EXAMS: ExamMeta[] = [
  ...IMPORTED_EXAMS,
  ...KHOA_HOC_HK2_BANK_EXAMS,
  ...TOAN_PTNL_TAP2_EXAMS,
  ...GRADE4_HK2_EXAMS,
  ...TOAN_HK2_INTENSIVE_EXAMS,
  ...TIENG_VIET_HK2_INTENSIVE_EXAMS,
  ...TIENG_VIET_TNTV_EXAMS,
  ...TIENG_ANH_CS2_EXAMS,
  ...LICH_SU_KNTT_B15_B17_EXAMS,
  ...CONG_NGHE_KNTT_B7_B12_EXAMS,
].map((exam) => {
  const semester = resolveExamSemester(exam);
  return semester ? { ...exam, semester } : exam;
});
