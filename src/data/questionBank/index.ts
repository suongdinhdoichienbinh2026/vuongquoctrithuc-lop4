import { ExamMeta, LessonMeta, Question, SubjectId, TopicMeta } from '../../types/curriculum';
import { EXAMS, LESSONS, TOPICS } from '../curriculumMeta';
import { TOAN_PDF_QUESTIONS } from './imported/toanPdfBank';
import { TIENG_VIET_PDF_QUESTIONS } from './imported/tiengVietPdfBank';
import { KHOA_HOC_PDF_QUESTIONS } from './imported/khoaHocPdfBank';
import { KHOA_HOC_BANK_378_QUESTIONS } from './imported/khoaHocBank378Bank';
import { LICH_SU_PDF_QUESTIONS } from './imported/lichSuPdfBank';
import { LICH_SU_BANK_483_QUESTIONS } from './imported/lichSuBank483Bank';
import { LICH_SU_KNTT_BAI15_QUESTIONS } from './lichSuDiaLiKnttBai15';
import { LICH_SU_KNTT_BAI16_QUESTIONS } from './lichSuDiaLiKnttBai16';
import { LICH_SU_KNTT_BAI17_QUESTIONS } from './lichSuDiaLiKnttBai17';
import { LICH_SU_KNTT_BAI18_QUESTIONS } from './lichSuDiaLiKnttBai18';
import { LICH_SU_KNTT_BAI19_QUESTIONS } from './lichSuDiaLiKnttBai19';
import { LICH_SU_KNTT_BAI20_QUESTIONS } from './lichSuDiaLiKnttBai20';
import { LICH_SU_KNTT_BAI21_QUESTIONS } from './lichSuDiaLiKnttBai21';
import { LICH_SU_KNTT_BAI22_QUESTIONS } from './lichSuDiaLiKnttBai22';
import { LICH_SU_KNTT_BAI23_QUESTIONS } from './lichSuDiaLiKnttBai23';
import { LICH_SU_KNTT_BAI24_QUESTIONS } from './lichSuDiaLiKnttBai24';
import { LICH_SU_KNTT_BAI25_QUESTIONS } from './lichSuDiaLiKnttBai25';
import { LICH_SU_KNTT_BAI26_QUESTIONS } from './lichSuDiaLiKnttBai26';
import { isLichSuKnttB15B17ExamOnlyQuestion } from './lichSuDiaLiKnttB15B17Helpers';
import { CONG_NGHE_PDF_QUESTIONS } from './imported/congNghePdfBank';
import { CONG_NGHE_BANK_108_QUESTIONS } from './imported/congNgheBank108Bank';
import { CONG_NGHE_KNTT_BAI7_QUESTIONS } from './congNgheKnttBai7';
import { CONG_NGHE_KNTT_BAI8_QUESTIONS } from './congNgheKnttBai8';
import { CONG_NGHE_KNTT_BAI9_QUESTIONS } from './congNgheKnttBai9';
import { CONG_NGHE_KNTT_BAI10_QUESTIONS } from './congNgheKnttBai10';
import { CONG_NGHE_KNTT_BAI11_QUESTIONS } from './congNgheKnttBai11';
import { CONG_NGHE_KNTT_BAI12_QUESTIONS } from './congNgheKnttBai12';
import { isCongNgheKnttB7B12ExamOnlyQuestion } from './congNgheKnttHelpers';
import { TOAN_VIOLYMPIC_QUESTIONS } from './imported/toanViolympicBank';
import { TOAN_VIOLYMPIC_V7_QUESTIONS } from './imported/toanViolympicV7Bank';
import { TOAN_VIOLYMPIC_V8_QUESTIONS } from './imported/toanViolympicV8Bank';
import { TIENG_ANH_HK1_QUESTIONS } from './imported/tiengAnhHk1Bank';
import { TIENG_ANH_HK2_MOCK_EXAM_QUESTIONS } from './imported/tiengAnhHk2MockExams';
import { TIENG_ANH_GLOBAL_SUCCESS_QUESTIONS } from './imported/tiengAnhGlobalSuccess';
import { TIENG_ANH_CS2_QUESTIONS } from './tiengAnhChuyenSauTap2';
import { GRADE4_HK2_QUESTIONS } from './grade4Hk2Expansion';
import { TOAN_HK2_INTENSIVE_QUESTIONS } from './toanHk2Intensive';
import { TOAN_PTNL_TAP2_PART1_QUESTIONS } from './toanPtnlTap2Part1';
import { TOAN_PTNL_TAP2_PART2_QUESTIONS } from './toanPtnlTap2Part2';
import { TOAN_VBT_NC_TAP2_PART1_QUESTIONS } from './toanVbtNcTap2Part1';
import { TOAN_VBT_NC_TAP2_PART2_QUESTIONS } from './toanVbtNcTap2Part2';
import { TOAN_VBT_NC_TAP2_PART3_QUESTIONS } from './toanVbtNcTap2Part3';
import { TOAN_VBT_NC_TAP2_PART4_QUESTIONS } from './toanVbtNcTap2Part4';
import { TOAN_GIOI_TINH_PART1_QUESTIONS } from './toanGioiTinhPart1';
import { TOAN_GIOI_TINH_PART2_QUESTIONS } from './toanGioiTinhPart2';
import { TOAN_SGK_VBT_HK1_QUESTIONS } from './toanSgkVbtHk1';
import { TOAN_SGK_VBT_HK2_PART1_QUESTIONS } from './toanSgkVbtHk2Part1';
import { TOAN_SGK_VBT_HK2_PART2_QUESTIONS } from './toanSgkVbtHk2Part2';
import { TOAN_BOI_DUONG_PART1_QUESTIONS } from './toanBoiDuongPart1';
import { TOAN_BOI_DUONG_PART2_QUESTIONS } from './toanBoiDuongPart2';
import { TOAN_BOI_DUONG_PART3_QUESTIONS } from './toanBoiDuongPart3';
import { TOAN_BOI_DUONG_PART4_QUESTIONS } from './toanBoiDuongPart4';
import { TOAN_CHON_LOC_PART1_QUESTIONS } from './toanChonLocPart1';
import { TOAN_CHON_LOC_PART2_QUESTIONS } from './toanChonLocPart2';
import { TOAN_CHON_LOC_PART3_QUESTIONS } from './toanChonLocPart3';
import { TOAN_CHON_LOC_PART4_QUESTIONS } from './toanChonLocPart4';
import { TOAN_CHON_LOC_PART5_QUESTIONS } from './toanChonLocPart5';
import { TOAN_CHON_LOC_PART6_QUESTIONS } from './toanChonLocPart6';
import { TOAN_CHON_LOC_PART7_QUESTIONS } from './toanChonLocPart7';
import { TOAN_IQ_CD1_PART1_QUESTIONS } from './toanIqCd1Part1';
import { TOAN_IQ_CD1_PART2_QUESTIONS } from './toanIqCd1Part2';
import { TOAN_IQ_CD2_PART1_QUESTIONS } from './toanIqCd2Part1';
import { TOAN_IQ_CD2_PART2_QUESTIONS } from './toanIqCd2Part2';
import { TOAN_IQ_CD2_PART3_QUESTIONS } from './toanIqCd2Part3';
import { TOAN_IQ_CD2_PART4_QUESTIONS } from './toanIqCd2Part4';
import { TOAN_IQ_CD3_PART1_QUESTIONS } from './toanIqCd3Part1';
import { TOAN_IQ_CD3_PART2_QUESTIONS } from './toanIqCd3Part2';
import { TOAN_IQ_CD3_PART3_QUESTIONS } from './toanIqCd3Part3';
import { TOAN_IQ_CD4_PART1_QUESTIONS } from './toanIqCd4Part1';
import { TOAN_IQ_CD4_PART2_QUESTIONS } from './toanIqCd4Part2';
import { TOAN_IQ_CD4_PART3_QUESTIONS } from './toanIqCd4Part3';
import { TOAN_IQ_CD5_PART1_QUESTIONS } from './toanIqCd5Part1';
import { TOAN_IQ_CD5_PART2_QUESTIONS } from './toanIqCd5Part2';
import { TOAN_IQ_CD5_PART3_QUESTIONS } from './toanIqCd5Part3';
import { TOAN_IQ_CD6_PART1_QUESTIONS } from './toanIqCd6Part1';
import { TOAN_IQ_CD6_PART2_QUESTIONS } from './toanIqCd6Part2';
import { TOAN_IQ_CD6_PART3_QUESTIONS } from './toanIqCd6Part3';
import { TOAN_IQ_CD7_PART1_QUESTIONS } from './toanIqCd7Part1';
import { TOAN_IQ_CD7_PART2_QUESTIONS } from './toanIqCd7Part2';
import { TOAN_IQ_CD8_PART1_QUESTIONS } from './toanIqCd8Part1';
import { TOAN_IQ_CD8_PART2_QUESTIONS } from './toanIqCd8Part2';
import { TOAN_IQ_CD8_PART3_QUESTIONS } from './toanIqCd8Part3';
import { TOAN_IQ_CD8_PART4_QUESTIONS } from './toanIqCd8Part4';
import { TOAN_IQ_CD8_PART5_QUESTIONS } from './toanIqCd8Part5';
import { TOAN_IQ_CD9_PART1_QUESTIONS } from './toanIqCd9Part1';
import { TOAN_IQ_CD9_PART2_QUESTIONS } from './toanIqCd9Part2';
import { TOAN_IQ_CD9_PART3_QUESTIONS } from './toanIqCd9Part3';
import { TOAN_IQ_CD10_QUESTIONS } from './toanIqCd10';
import { TOAN_IQ_CD11_PART1_QUESTIONS } from './toanIqCd11Part1';
import { TOAN_IQ_CD11_PART2_QUESTIONS } from './toanIqCd11Part2';
import { TOAN_IQ_CD11_PART3_QUESTIONS } from './toanIqCd11Part3';
import { TOAN_IQ_CD11_PART4_QUESTIONS } from './toanIqCd11Part4';
import { TOAN_IQ_CD12_PART1_QUESTIONS } from './toanIqCd12Part1';
import { TOAN_IQ_CD12_PART2_QUESTIONS } from './toanIqCd12Part2';
import { TOAN_IQ_CD12_PART3_QUESTIONS } from './toanIqCd12Part3';
import { TOAN_IQ_CD13_PART1_QUESTIONS } from './toanIqCd13Part1';
import { TOAN_IQ_CD13_PART2_QUESTIONS } from './toanIqCd13Part2';
import { TOAN_IQ_CD13_PART3_QUESTIONS } from './toanIqCd13Part3';
import { TOAN_IQ_CD13_PART4_QUESTIONS } from './toanIqCd13Part4';
import { TOAN_IQ_CD13_PART5_QUESTIONS } from './toanIqCd13Part5';
import { TOAN_IQ_CD14_PART1_QUESTIONS } from './toanIqCd14Part1';
import { TOAN_IQ_CD14_PART2_QUESTIONS } from './toanIqCd14Part2';
import { TOAN_IQ_CD14_PART3_QUESTIONS } from './toanIqCd14Part3';
import { unbundleIqQuestions } from './toanIqUnbundle';
import { TIENG_VIET_HK2_INTENSIVE_QUESTIONS } from './tiengVietHk2Intensive';
import { TIENG_VIET_TUAN19_PHIEU_QUESTIONS } from './tiengVietTuan19Phieu';
import { TIENG_VIET_TUAN20_PHIEU_QUESTIONS } from './tiengVietTuan20Phieu';
import { TIENG_VIET_TUAN21_PHIEU_QUESTIONS } from './tiengVietTuan21Phieu';
import { TIENG_VIET_TUAN22_PHIEU_QUESTIONS } from './tiengVietTuan22Phieu';
import { TIENG_VIET_TUAN23_PHIEU_QUESTIONS } from './tiengVietTuan23Phieu';
import { TIENG_VIET_TUAN24_PHIEU_QUESTIONS } from './tiengVietTuan24Phieu';
import { TIENG_VIET_TUAN25_PHIEU_QUESTIONS } from './tiengVietTuan25Phieu';
import { TIENG_VIET_TUAN26_PHIEU_QUESTIONS } from './tiengVietTuan26Phieu';
import { TIENG_VIET_TUAN27_PHIEU_QUESTIONS } from './tiengVietTuan27Phieu';
import { TIENG_VIET_TUAN28_PHIEU_QUESTIONS } from './tiengVietTuan28Phieu';
import { TIENG_VIET_TUAN29_PHIEU_QUESTIONS } from './tiengVietTuan29Phieu';
import { TIENG_VIET_TUAN30_PHIEU_QUESTIONS } from './tiengVietTuan30Phieu';
import { TIENG_VIET_TUAN31_PHIEU_QUESTIONS } from './tiengVietTuan31Phieu';
import { TIENG_VIET_TUAN32_PHIEU_QUESTIONS } from './tiengVietTuan32Phieu';
import { TIENG_VIET_TUAN33_PHIEU_QUESTIONS } from './tiengVietTuan33Phieu';
import { TIENG_VIET_TUAN34_PHIEU_QUESTIONS } from './tiengVietTuan34Phieu';
import { TIENG_VIET_TUAN35_PHIEU_QUESTIONS } from './tiengVietTuan35Phieu';
import { TIENG_VIET_CD_NGON_TU_QUESTIONS } from './tiengVietCdChinhPhucNgonTu';
import { TIENG_VIET_CD_DOC_HIEU_QUESTIONS } from './tiengVietCdDocHieuCamNhan';
import { TIENG_VIET_CD_LTVC_QUESTIONS } from './tiengVietCdLuyenTuVaCau';
import { TIENG_VIET_TNTV_DE0102_QUESTIONS } from './tiengVietTntvDe0102';
import { TIENG_VIET_TNTV_DE0304_QUESTIONS } from './tiengVietTntvDe0304';
import { TIENG_VIET_TNTV_DE0506_QUESTIONS } from './tiengVietTntvDe0506';
import { TIENG_VIET_TNTV_DE0708_QUESTIONS } from './tiengVietTntvDe0708';
import { TIENG_VIET_TNTV_DE0910_QUESTIONS } from './tiengVietTntvDe0910';
import { TIENG_VIET_TNTV_DE1112_QUESTIONS } from './tiengVietTntvDe1112';
import { KHOA_HOC_PHIEU_CD1_QUESTIONS } from './khoaHocPhieuCd1';
import { KHOA_HOC_PHIEU_CD2_QUESTIONS } from './khoaHocPhieuCd2';
import { KHOA_HOC_PHIEU_CD34_QUESTIONS } from './khoaHocPhieuCd34';
import { KHOA_HOC_PHIEU_CD56_QUESTIONS } from './khoaHocPhieuCd56';
import { KHOA_HOC_HK2_BANK_PART1 } from './khoaHocHk2BankPart1';
import { KHOA_HOC_HK2_BANK_PART2 } from './khoaHocHk2BankPart2';
import { KHOA_HOC_HK2_BANK_PART3 } from './khoaHocHk2BankPart3';
import { KHOA_HOC_HK2_BANK_PART4 } from './khoaHocHk2BankPart4';

export const ALL_QUESTIONS: Question[] = [
  ...TOAN_PDF_QUESTIONS,
  ...TIENG_VIET_PDF_QUESTIONS,
  ...TIENG_ANH_HK1_QUESTIONS,
  ...TIENG_ANH_HK2_MOCK_EXAM_QUESTIONS,
  ...TIENG_ANH_GLOBAL_SUCCESS_QUESTIONS,
  ...TIENG_ANH_CS2_QUESTIONS,
  ...KHOA_HOC_PDF_QUESTIONS,
  ...KHOA_HOC_BANK_378_QUESTIONS,
  ...KHOA_HOC_HK2_BANK_PART1,
  ...KHOA_HOC_HK2_BANK_PART2,
  ...KHOA_HOC_HK2_BANK_PART3,
  ...KHOA_HOC_HK2_BANK_PART4,
  ...KHOA_HOC_PHIEU_CD1_QUESTIONS,
  ...KHOA_HOC_PHIEU_CD2_QUESTIONS,
  ...KHOA_HOC_PHIEU_CD34_QUESTIONS,
  ...KHOA_HOC_PHIEU_CD56_QUESTIONS,
  ...LICH_SU_PDF_QUESTIONS,
  ...LICH_SU_BANK_483_QUESTIONS,
  ...LICH_SU_KNTT_BAI15_QUESTIONS,
  ...LICH_SU_KNTT_BAI16_QUESTIONS,
  ...LICH_SU_KNTT_BAI17_QUESTIONS,
  ...LICH_SU_KNTT_BAI18_QUESTIONS,
  ...LICH_SU_KNTT_BAI19_QUESTIONS,
  ...LICH_SU_KNTT_BAI20_QUESTIONS,
  ...LICH_SU_KNTT_BAI21_QUESTIONS,
  ...LICH_SU_KNTT_BAI22_QUESTIONS,
  ...LICH_SU_KNTT_BAI23_QUESTIONS,
  ...LICH_SU_KNTT_BAI24_QUESTIONS,
  ...LICH_SU_KNTT_BAI25_QUESTIONS,
  ...LICH_SU_KNTT_BAI26_QUESTIONS,
  ...CONG_NGHE_PDF_QUESTIONS,
  ...CONG_NGHE_BANK_108_QUESTIONS,
  ...CONG_NGHE_KNTT_BAI7_QUESTIONS,
  ...CONG_NGHE_KNTT_BAI8_QUESTIONS,
  ...CONG_NGHE_KNTT_BAI9_QUESTIONS,
  ...CONG_NGHE_KNTT_BAI10_QUESTIONS,
  ...CONG_NGHE_KNTT_BAI11_QUESTIONS,
  ...CONG_NGHE_KNTT_BAI12_QUESTIONS,
  ...TOAN_VIOLYMPIC_QUESTIONS,
  ...TOAN_VIOLYMPIC_V7_QUESTIONS,
  ...TOAN_VIOLYMPIC_V8_QUESTIONS,
  ...GRADE4_HK2_QUESTIONS,
  ...TOAN_HK2_INTENSIVE_QUESTIONS,
  ...TOAN_PTNL_TAP2_PART1_QUESTIONS,
  ...TOAN_PTNL_TAP2_PART2_QUESTIONS,
  ...TOAN_VBT_NC_TAP2_PART1_QUESTIONS,
  ...TOAN_VBT_NC_TAP2_PART2_QUESTIONS,
  ...TOAN_VBT_NC_TAP2_PART3_QUESTIONS,
  ...TOAN_VBT_NC_TAP2_PART4_QUESTIONS,
  ...TOAN_GIOI_TINH_PART1_QUESTIONS,
  ...TOAN_GIOI_TINH_PART2_QUESTIONS,
  ...TOAN_SGK_VBT_HK1_QUESTIONS,
  ...TOAN_SGK_VBT_HK2_PART1_QUESTIONS,
  ...TOAN_SGK_VBT_HK2_PART2_QUESTIONS,
  ...TOAN_BOI_DUONG_PART1_QUESTIONS,
  ...TOAN_BOI_DUONG_PART2_QUESTIONS,
  ...TOAN_BOI_DUONG_PART3_QUESTIONS,
  ...TOAN_BOI_DUONG_PART4_QUESTIONS,
  ...TOAN_CHON_LOC_PART1_QUESTIONS,
  ...TOAN_CHON_LOC_PART2_QUESTIONS,
  ...TOAN_CHON_LOC_PART3_QUESTIONS,
  ...TOAN_CHON_LOC_PART4_QUESTIONS,
  ...TOAN_CHON_LOC_PART5_QUESTIONS,
  ...TOAN_CHON_LOC_PART6_QUESTIONS,
  ...TOAN_CHON_LOC_PART7_QUESTIONS,
  ...unbundleIqQuestions([
    ...TOAN_IQ_CD1_PART1_QUESTIONS,
    ...TOAN_IQ_CD1_PART2_QUESTIONS,
    ...TOAN_IQ_CD2_PART1_QUESTIONS,
    ...TOAN_IQ_CD2_PART2_QUESTIONS,
    ...TOAN_IQ_CD2_PART3_QUESTIONS,
    ...TOAN_IQ_CD2_PART4_QUESTIONS,
    ...TOAN_IQ_CD3_PART1_QUESTIONS,
    ...TOAN_IQ_CD3_PART2_QUESTIONS,
    ...TOAN_IQ_CD3_PART3_QUESTIONS,
    ...TOAN_IQ_CD4_PART1_QUESTIONS,
    ...TOAN_IQ_CD4_PART2_QUESTIONS,
    ...TOAN_IQ_CD4_PART3_QUESTIONS,
    ...TOAN_IQ_CD5_PART1_QUESTIONS,
    ...TOAN_IQ_CD5_PART2_QUESTIONS,
    ...TOAN_IQ_CD5_PART3_QUESTIONS,
    ...TOAN_IQ_CD6_PART1_QUESTIONS,
    ...TOAN_IQ_CD6_PART2_QUESTIONS,
    ...TOAN_IQ_CD6_PART3_QUESTIONS,
    ...TOAN_IQ_CD7_PART1_QUESTIONS,
    ...TOAN_IQ_CD7_PART2_QUESTIONS,
  ]),
  ...TOAN_IQ_CD8_PART1_QUESTIONS,
  ...TOAN_IQ_CD8_PART2_QUESTIONS,
  ...TOAN_IQ_CD8_PART3_QUESTIONS,
  ...TOAN_IQ_CD8_PART4_QUESTIONS,
  ...TOAN_IQ_CD8_PART5_QUESTIONS,
  ...TOAN_IQ_CD9_PART1_QUESTIONS,
  ...TOAN_IQ_CD9_PART2_QUESTIONS,
  ...TOAN_IQ_CD9_PART3_QUESTIONS,
  ...TOAN_IQ_CD10_QUESTIONS,
  ...TOAN_IQ_CD11_PART1_QUESTIONS,
  ...TOAN_IQ_CD11_PART2_QUESTIONS,
  ...TOAN_IQ_CD11_PART3_QUESTIONS,
  ...TOAN_IQ_CD11_PART4_QUESTIONS,
  ...TOAN_IQ_CD12_PART1_QUESTIONS,
  ...TOAN_IQ_CD12_PART2_QUESTIONS,
  ...TOAN_IQ_CD12_PART3_QUESTIONS,
  ...TOAN_IQ_CD13_PART1_QUESTIONS,
  ...TOAN_IQ_CD13_PART2_QUESTIONS,
  ...TOAN_IQ_CD13_PART3_QUESTIONS,
  ...TOAN_IQ_CD13_PART4_QUESTIONS,
  ...TOAN_IQ_CD13_PART5_QUESTIONS,
  ...TOAN_IQ_CD14_PART1_QUESTIONS,
  ...TOAN_IQ_CD14_PART2_QUESTIONS,
  ...TOAN_IQ_CD14_PART3_QUESTIONS,
  ...TIENG_VIET_TUAN19_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN20_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN21_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN22_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN23_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN24_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN25_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN26_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN27_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN28_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN29_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN30_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN31_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN32_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN33_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN34_PHIEU_QUESTIONS,
  ...TIENG_VIET_TUAN35_PHIEU_QUESTIONS,
  ...TIENG_VIET_CD_NGON_TU_QUESTIONS,
  ...TIENG_VIET_CD_DOC_HIEU_QUESTIONS,
  ...TIENG_VIET_CD_LTVC_QUESTIONS,
  ...TIENG_VIET_HK2_INTENSIVE_QUESTIONS,
  ...TIENG_VIET_TNTV_DE0102_QUESTIONS,
  ...TIENG_VIET_TNTV_DE0304_QUESTIONS,
  ...TIENG_VIET_TNTV_DE0506_QUESTIONS,
  ...TIENG_VIET_TNTV_DE0708_QUESTIONS,
  ...TIENG_VIET_TNTV_DE0910_QUESTIONS,
  ...TIENG_VIET_TNTV_DE1112_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>,
);

export function getQuestionsBySubject(subjectId: SubjectId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.subjectId === subjectId);
}

export function getQuestionsByExam(examId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.examIds.includes(examId));
}

export function getQuestionsByTopic(topicId: string): Question[] {
  return ALL_QUESTIONS.filter(
    (q) =>
      q.topicId === topicId &&
      !isLichSuKnttB15B17ExamOnlyQuestion(q) &&
      !isCongNgheKnttB7B12ExamOnlyQuestion(q),
  );
}

export function getQuestionsByLesson(lessonId: string): Question[] {
  return ALL_QUESTIONS.filter(
    (q) =>
      q.lessonId === lessonId &&
      !isLichSuKnttB15B17ExamOnlyQuestion(q) &&
      !isCongNgheKnttB7B12ExamOnlyQuestion(q),
  );
}

export function getTopicsBySubject(subjectId: SubjectId): TopicMeta[] {
  return TOPICS.filter((t) => t.subjectId === subjectId).sort((a, b) => a.order - b.order);
}

export function getLessonsByTopic(topicId: string): LessonMeta[] {
  return LESSONS.filter((l) => l.topicId === topicId).sort((a, b) => a.order - b.order);
}

export function getLessonsBySubject(subjectId: SubjectId): LessonMeta[] {
  return LESSONS.filter((l) => l.subjectId === subjectId).sort((a, b) => a.order - b.order);
}

export function getExamsBySubject(subjectId: SubjectId): ExamMeta[] {
  return EXAMS.filter((e) => e.subjectId === subjectId);
}

export function getQuestionTypeLabel(
  type: Question['type'],
  subjectId?: SubjectId,
  question?: Question,
): string {
  switch (type) {
    case 'multiple_choice':
      return 'Trắc nghiệm';
    case 'multi_part_choice':
      return subjectId === 'tieng_anh' ? 'Đọc hiểu True / False' : 'Đúng / Sai từng ý';
    case 'vertical_math':
      return 'Đặt tính rồi tính';
    case 'convenient_calc': {
      if (question?.type === 'convenient_calc') {
        if (question.inlineLetterBlanks) return 'Điền chữ cái';
        if (
          question.underlineSentence ||
          (subjectId === 'tieng_anh' && /mistake|lỗi sai|sửa lỗi/i.test(question.prompt))
        ) {
          return 'Tìm & sửa lỗi sai';
        }
        if (subjectId === 'tieng_anh') {
          const isSentenceWriting = question.steps.some(
            (st) => st.displayAnswer.trim().split(/\s+/).length >= 4,
          );
          return isSentenceWriting ? 'Viết câu tiếng Anh' : 'Điền từ vào chỗ trống';
        }
      }
      if (subjectId === 'tieng_anh') return 'Điền từ / Viết câu';
      if (subjectId === 'toan' || subjectId === 'toan_violympic' || !subjectId) {
        return 'Tự luận toán';
      }
      return 'Điền khuyết';
    }
    case 'drag_drop':
      return 'Kéo thả phân loại';
    case 'word_problem':
      return 'Toán có lời văn';
    case 'essay':
      return 'Tự luận';
    case 'sentence_order':
      return 'Sắp xếp câu';
    case 'matching_pairs':
      return 'Nối cặp';
  }
}

export function getDifficultyLabel(diff: Question['difficulty']): string {
  switch (diff) {
    case 'co_ban':
      return 'Cơ bản';
    case 'van_dung':
      return 'Vận dụng';
    case 'nang_cao':
      return 'Nâng cao';
  }
}
