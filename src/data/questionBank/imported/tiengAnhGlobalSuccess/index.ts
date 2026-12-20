import { ExamMeta, LessonMeta, Question, SemesterId, TopicMeta } from '../../../../types/curriculum';
import { GS_BLOCK1_QUESTIONS } from './block1Units1to5';
import { GS_BLOCK2_QUESTIONS } from './block2Units6to10';
import { GS_BLOCK3_QUESTIONS } from './block3Units11to15';
import { GS_BLOCK4A_QUESTIONS } from './block4aUnits16to18';
import { GS_BLOCK4B_QUESTIONS } from './block4bUnits19to20';

interface UnitDef {
  id: string;
  code: string;
  title: string;
  description: string;
  kind: 'starter' | 'unit' | 'review';
  semester: SemesterId;
  examId: string;
  difficulty: 'co_ban' | 'nang_cao';
}

const UNIT_DEFS: UnitDef[] = [
  {
    id: 'ta_gs_starter',
    code: 'Starter',
    title: 'Global Success 4 — Starter',
    description: 'Ôn tập lời chào, giới thiệu bản thân, lớp học và điền chữ cái qua tranh màu sắc.',
    kind: 'starter',
    semester: 'hk1',
    examId: 'ta_gs_exam_starter',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u01',
    code: 'Unit 1',
    title: 'Unit 1: My Friends',
    description: 'Ngữ âm /ə/ – /ɪə/, từ vựng quốc gia – quốc tịch, mẫu câu Where are you from?, Đọc hiểu và Viết câu.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u01',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u02',
    code: 'Unit 2',
    title: 'Unit 2: Time and Daily Routines',
    description: 'Ngữ âm /t/ – /d/, từ vựng giờ giấc – sinh hoạt hằng ngày, mẫu câu What time is it?, What time do you...?',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u02',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u03',
    code: 'Unit 3',
    title: 'Unit 3: My Week',
    description: 'Ngữ âm /juː/ – /ʌ/, các thứ trong tuần, động từ thì hiện tại đơn và hoạt động theo ngày.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u03',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u04',
    code: 'Unit 4',
    title: 'Unit 4: My Birthday Party',
    description: 'Ngữ âm /dʒ/ – /w/, 12 tháng trong năm, đồ ăn – đồ uống, tính từ sở hữu và mẫu câu When\'s your birthday?.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u04',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u05',
    code: 'Unit 5',
    title: 'Unit 5: Things We Can Do',
    description: 'Ngữ âm /j/ – /n/, các hoạt động thể thao – nghệ thuật, mẫu câu can / can\'t hỏi và nói về khả năng.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u05',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_r1',
    code: 'Review 1',
    title: 'Review 1 (Units 1–5)',
    description: 'Tổng hợp kiến thức Units 1–5: quốc kì, từ để hỏi, nối tranh – từ, trắc nghiệm, nối hội thoại và điền từ tranh.',
    kind: 'review',
    semester: 'hk1',
    examId: 'ta_gs_exam_r1',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u06',
    code: 'Unit 6',
    title: 'Unit 6: Our School Facilities',
    description: 'Ngữ âm /z/ – /ɪz/, cơ sở vật chất trường học, cấu trúc There is / There are và How many...?.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u06',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u07',
    code: 'Unit 7',
    title: 'Unit 7: Our Timetables',
    description: 'Ngữ âm /z/ – /s/, tên các môn học, thời khóa biểu, mẫu câu What subjects do you have today? và When do you have...?.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u07',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u08',
    code: 'Unit 8',
    title: 'Unit 8: My Favourite Subjects',
    description: 'Ngữ âm /t/ – /k/, môn học yêu thích, nghề nghiệp mơ ước và mẫu câu hỏi lí do Why ...? – Because ....',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u08',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u09',
    code: 'Unit 9',
    title: 'Unit 9: Our Sports Day',
    description: 'Ngữ âm /ɪ/ – /aɪ/, ngày hội thể thao, các tháng trong năm và mẫu câu Is your sports day in ...? / When\'s your sports day?.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u09',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u10',
    code: 'Unit 10',
    title: 'Unit 10: Our Summer Holidays',
    description: 'Ngữ âm /ɜː/ – /eə/, địa điểm du lịch kì nghỉ hè và thì quá khứ đơn với was / were.',
    kind: 'unit',
    semester: 'hk1',
    examId: 'ta_gs_exam_u10',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_r2',
    code: 'Review 2',
    title: 'Review 2 (Units 6–10)',
    description: 'Tổng ôn Units 6–10: nối tranh, giới từ in/on/at, đặt câu hỏi, đọc hiểu True/False và nhìn tranh hoàn thành bài viết.',
    kind: 'review',
    semester: 'hk1',
    examId: 'ta_gs_exam_r2',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u11',
    code: 'Unit 11',
    title: 'Unit 11: My Home',
    description: 'Ngữ âm /ɪ/ – /iː/, địa chỉ nhà, miêu tả đường phố – làng quê và mẫu câu Where do you live? / What\'s the ... like?.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u11',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u12',
    code: 'Unit 12',
    title: 'Unit 12: Jobs',
    description: 'Ngữ âm /ɑː/ – /ɜː/, từ vựng nghề nghiệp – nơi làm việc và mẫu câu What does he/she do? / Where does he/she work?.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u12',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u13',
    code: 'Unit 13',
    title: 'Unit 13: Appearance',
    description: 'Ngữ âm /l/ – /r/, miêu tả ngoại hình (cao, thấp, gầy, khuôn mặt, mái tóc) và mẫu câu What does he/she look like?.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u13',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u14',
    code: 'Unit 14',
    title: 'Unit 14: Daily Activities',
    description: 'Ngữ âm /ʃ/ – /tʃ/, việc nhà và hoạt động theo các buổi trong ngày (morning, noon, afternoon, evening).',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u14',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u15',
    code: 'Unit 15',
    title: "Unit 15: My Family's Weekends",
    description: 'Ngữ âm /g/ – /ʒ/, hoạt động cuối tuần của gia đình và mẫu câu Where does ... go on Saturdays/Sundays?.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u15',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_r3',
    code: 'Review 3',
    title: 'Review 3 (Units 11–15)',
    description: 'Tổng ôn Units 11–15: nghề nghiệp, nơi làm việc, ngoại hình, hoạt động thường ngày và cuối tuần.',
    kind: 'review',
    semester: 'hk2',
    examId: 'ta_gs_exam_r3',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u16',
    code: 'Unit 16',
    title: 'Unit 16: Weather',
    description: 'Số âm tiết – trọng âm, từ vựng thời tiết – cửa hàng và mẫu câu hỏi thời tiết hiện tại/quá khứ, lời mời Do you want to...?.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u16',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u17',
    code: 'Unit 17',
    title: 'Unit 17: In the City',
    description: 'Số âm tiết – trọng âm, biển báo giao thông, hỏi và chỉ đường trong thành phố (How can I get to...?).',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u17',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u18',
    code: 'Unit 18',
    title: 'Unit 18: At the Shopping Centre',
    description: 'Giới từ chỉ vị trí (near, behind, between, opposite), hỏi giá tiền (How much is/are...?) và mua sắm.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u18',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u19',
    code: 'Unit 19',
    title: 'Unit 19: The Animal World',
    description: 'Thế giới động vật hoang dã, trạng từ chỉ thể cách (loudly, quickly, merrily, beautifully) và mẫu câu Why do you like...?.',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u19',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_u20',
    code: 'Unit 20',
    title: 'Unit 20: At Summer Camp',
    description: 'Hoạt động cắm trại mùa hè và thì Hiện tại tiếp diễn (Present Continuous: am/is/are + V-ing).',
    kind: 'unit',
    semester: 'hk2',
    examId: 'ta_gs_exam_u20',
    difficulty: 'co_ban',
  },
  {
    id: 'ta_gs_r4',
    code: 'Review 4',
    title: 'Review 4 (Units 16–20)',
    description: 'Tổng ôn Units 16–20: trọng âm, trang phục, loài vật, giới từ vị trí qua tranh, hoạt động và thì Hiện tại tiếp diễn.',
    kind: 'review',
    semester: 'hk2',
    examId: 'ta_gs_exam_r4',
    difficulty: 'nang_cao',
  },
];

export const TIENG_ANH_GS_TOPICS: TopicMeta[] = UNIT_DEFS.map((u, idx) => ({
  id: u.id,
  subjectId: 'tieng_anh',
  order: 10 + idx,
  title: u.title,
  description: u.description,
  semester: u.semester,
  topicCategory: 'unit',
}));

const buildLessons = (): LessonMeta[] => {
  const lessons: LessonMeta[] = [];
  let order = 30; // Continues cleanly after HK1 + HK2 skill lessons (1..29)
  for (const u of UNIT_DEFS) {
    if (u.kind === 'starter') {
      lessons.push({
        id: 'ta_gs_starter_l1',
        subjectId: 'tieng_anh',
        topicId: u.id,
        order: order++,
        title: 'Starter — Nhìn tranh điền chữ cái (10 câu)',
        summary: 'Luyện chính tả 10 từ vựng mở đầu kèm tranh minh họa màu sắc sinh động.',
        estimatedMinutes: 10,
        semester: u.semester,
      });
    } else if (u.kind === 'unit') {
      const parts: Array<{
        key: 'phonetics' | 'vocab' | 'grammar' | 'reading' | 'writing';
        label: string;
        summary: string;
        mins: number;
      }> = [
        {
          key: 'phonetics',
          label: `${u.code} · Phần 1: Phonetics (Ngữ âm)`,
          summary: 'Luyện phát âm, phân loại nhóm âm / số âm tiết và nhận diện trọng âm.',
          mins: 8,
        },
        {
          key: 'vocab',
          label: `${u.code} · Phần 2: Vocabulary (Từ vựng & Tranh ảnh)`,
          summary: 'Nhìn tranh màu sắc điền chữ cái, sắp xếp chữ cái và chọn từ khác loại.',
          mins: 10,
        },
        {
          key: 'grammar',
          label: `${u.code} · Phần 3: Grammar (Ngữ pháp)`,
          summary: 'Điền từ, chọn đáp án đúng, trắc nghiệm ngữ pháp và tìm sửa lỗi sai.',
          mins: 15,
        },
        {
          key: 'reading',
          label: `${u.code} · Phần 4: Reading (Đọc hiểu & Hội thoại)`,
          summary: 'Nối hỏi – đáp, điền từ vào đoạn văn/hội thoại và đọc hiểu True/False.',
          mins: 12,
        },
        {
          key: 'writing',
          label: `${u.code} · Phần 5: Writing (Viết & Sắp xếp câu)`,
          summary: 'Thực hành viết câu theo gợi ý và kéo ghép thẻ từ thành câu hoàn chỉnh.',
          mins: 15,
        },
      ];
      for (const p of parts) {
        lessons.push({
          id: `${u.id}_${p.key}`,
          subjectId: 'tieng_anh',
          topicId: u.id,
          order: order++,
          title: p.label,
          summary: p.summary,
          estimatedMinutes: p.mins,
          semester: u.semester,
        });
      }
    } else {
      lessons.push(
        {
          id: `${u.id}_part1`,
          subjectId: 'tieng_anh',
          topicId: u.id,
          order: order++,
          title: `${u.code} · Phần 1: Từ vựng, Tranh ảnh & Ngữ pháp cơ bản`,
          summary: 'Ôn tập từ vựng qua tranh màu sắc, nối cặp, giới từ và trắc nghiệm trọng tâm.',
          estimatedMinutes: 15,
          semester: u.semester,
        },
        {
          id: `${u.id}_part2`,
          subjectId: 'tieng_anh',
          topicId: u.id,
          order: order++,
          title: `${u.code} · Phần 2: Hội thoại, Đọc hiểu & Luyện tập tổng hợp`,
          summary: 'Luyện nối câu hỏi – trả lời, chia động từ, đọc hiểu và hoàn thành câu.',
          estimatedMinutes: 15,
          semester: u.semester,
        },
      );
    }
  }
  return lessons;
};

export const TIENG_ANH_GS_LESSONS: LessonMeta[] = buildLessons();

export const TIENG_ANH_GS_EXAMS: ExamMeta[] = UNIT_DEFS.map((u) => ({
  id: u.examId,
  subjectId: 'tieng_anh',
  code: `Global Success · ${u.code}`,
  title: u.kind === 'review' ? `Tổng ôn ${u.title}` : `Bài tập ${u.title}`,
  description: u.description,
  durationMinutes: u.kind === 'starter' ? 15 : u.kind === 'review' ? 35 : 45,
  difficulty: u.difficulty,
  semester: u.semester,
  examCategory: u.kind === 'review' ? 'review' : 'unit_practice',
}));

export const TIENG_ANH_GLOBAL_SUCCESS_QUESTIONS: Question[] = [
  ...GS_BLOCK1_QUESTIONS,
  ...GS_BLOCK2_QUESTIONS,
  ...GS_BLOCK3_QUESTIONS,
  ...GS_BLOCK4A_QUESTIONS,
  ...GS_BLOCK4B_QUESTIONS,
];
