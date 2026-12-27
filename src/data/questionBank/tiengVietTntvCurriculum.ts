import { ExamMeta, LessonMeta, TopicMeta } from '../../types/curriculum';

export const TV_TNTV_XA_TOPIC_ID = 'tv_hk2_cd_tntv_xa';

export const TIENG_VIET_TNTV_TOPICS: TopicMeta[] = [
  {
    id: TV_TNTV_XA_TOPIC_ID,
    subjectId: 'tieng_viet',
    title: 'Trạng Nguyên Tiếng Việt — Vòng Phường/xã (12 đề)',
    description:
      'Trọn bộ 12 đề ôn luyện Trạng Nguyên Tiếng Việt lớp 4 cấp Phường/xã (361 câu hỏi): giải câu đố, chính tả, từ loại, thành ngữ – tục ngữ, biện pháp tu từ, đọc hiểu tranh ảnh, ghép cặp và sắp xếp câu – đoạn văn.',
    order: 13,
    semester: 'hk2',
    topicCategory: 'skill',
  },
];

const EXAM_SUMMARIES: { num: number; subtitle: string; summary: string; difficulty: 'co_ban' | 'nang_cao' }[] = [
  {
    num: 1,
    subtitle: 'Câu đố, Chính tả, So sánh – Nhân hoá & Sắp xếp đoạn văn',
    summary:
      '32 câu hỏi: giải câu đố đố chữ, điền s/x, ch/tr, l/n, r/d/gi, phát hiện lỗi chính tả, nhận diện so sánh – nhân hoá qua tranh và sắp xếp câu thành đoạn văn.',
    difficulty: 'co_ban',
  },
  {
    num: 2,
    subtitle: 'Từ loại, Thành ngữ, Dấu câu, Ô chữ & Phân loại từ',
    summary:
      '30 câu hỏi: giải nghĩa tiếng "kết", tìm tính từ trong thơ, thành ngữ trái nghĩa, dấu hai chấm, điền dấu câu hội thoại, ô chữ "trung thực", nối cặp và phân loại từ.',
    difficulty: 'co_ban',
  },
  {
    num: 3,
    subtitle: 'Mở rộng vốn từ, Từ miêu tả & Biện pháp tu từ',
    summary:
      '30 câu hỏi: ghép tiếng tạo từ, thành ngữ – tục ngữ, từ miêu tả vóc dáng – âm thanh – ánh mắt, từ đồng nghĩa, so sánh và nhân hoá trong thơ văn.',
    difficulty: 'co_ban',
  },
  {
    num: 4,
    subtitle: 'Đọc hiểu tranh ảnh, Nhân hoá – So sánh & Ô chữ tự trọng',
    summary:
      '30 câu hỏi: minh hoạ thơ bằng tranh, tình huống giao tiếp, câu nêu đặc điểm, điền từ đã/sẽ/đang, dấu câu hội thoại, ô chữ "tự trọng", nối cặp và xếp nhóm cặp từ.',
    difficulty: 'nang_cao',
  },
  {
    num: 5,
    subtitle: 'Từ loại, Kể chuyện sắp xếp, Chính tả vần & Câu đố địa danh',
    summary:
      '30 câu hỏi: từ chứa tiếng "tài", tính từ – động từ – danh từ, sắp xếp câu chuyện, câu đố tỉnh Cao Bằng, điền l/n, r/d/gi, ai/ay, oai/oay và câu nêu hoạt động.',
    difficulty: 'co_ban',
  },
  {
    num: 6,
    subtitle: 'Tục ngữ biết ơn thầy cô, Chọn nhiều đáp án & Ô chữ tôn trọng',
    summary:
      '30 câu hỏi: nhận diện lỗi chính tả, câu nêu đặc điểm, tục ngữ về thầy cô và tình yêu thương, câu hỏi nhiều đáp án đúng, ô chữ "tôn trọng", nối vế bài hoa sen và tả Hồ Ba Bể.',
    difficulty: 'nang_cao',
  },
  {
    num: 7,
    subtitle: 'Cảm thụ thơ qua tranh, Dấu câu hội thoại & Ô chữ môi trường',
    summary:
      '30 câu hỏi: chính tả, nhân hoá, chọn tranh minh hoạ khổ thơ đêm đom đóm, thành ngữ – tục ngữ, câu hỏi nhiều đáp án đúng về Hoa sầu riêng, ô chữ "môi trường" và nối cặp tả cơn giông.',
    difficulty: 'nang_cao',
  },
  {
    num: 8,
    subtitle: 'Tranh phong cảnh quê hương, Đọc hiểu & Ô chữ dịu dàng',
    summary:
      '30 câu hỏi: từ đồng nghĩa, chọn tranh bóng đa – bầy trâu, vịnh Hạ Long, đàn cò bắt tép, chọn nhiều đáp án đúng, hội thoại, ô chữ "dịu dàng" và tả cảnh gặt lúa.',
    difficulty: 'nang_cao',
  },
  {
    num: 9,
    subtitle: 'Tổng ôn Đọc hiểu tranh, So sánh – Nhân hoá & Từ vựng',
    summary:
      '29 câu hỏi: luyện tập sâu dạng đề chọn tranh minh hoạ khổ thơ sen hồng, tình huống giao tiếp, câu nêu đặc điểm, điền từ đã/sẽ/đang, dấu câu hội thoại, ô chữ và tả bình minh cánh đồng lúa.',
    difficulty: 'co_ban',
  },
  {
    num: 10,
    subtitle: 'Chuyên sâu Chính tả, Câu đố địa danh – lịch sử & Thành ngữ',
    summary:
      '30 câu hỏi: điền l/n, r/d/gi, bắt lỗi chính tả, giải câu đố đố chữ và địa danh – nhân vật lịch sử Việt Nam (Thái Nguyên, Cao Bằng, Đồng Tháp, hồ Ba Bể, Yết Kiêu, sông Nhà Bè, núi Tản Viên) cùng thành ngữ – tục ngữ.',
    difficulty: 'nang_cao',
  },
  {
    num: 11,
    subtitle: 'Cảnh đẹp thiên nhiên, Thành ngữ & Phân loại cặp từ nâng cao',
    summary:
      '30 câu hỏi: chọn tranh cánh chim mùa xuân, nhân hoá trong thơ, so sánh – nhân hoá qua ảnh dòng sông – chú nai – đám mây, đọc hiểu Chiếc chuông gió, ô chữ "trung thực" và xếp nhóm cặp từ.',
    difficulty: 'nang_cao',
  },
  {
    num: 12,
    subtitle: 'Tổng hợp Chính tả, Biện pháp tu từ, Dấu câu & Nối cặp nâng cao',
    summary:
      '30 câu hỏi: chính tả, so sánh – nhân hoá qua tranh thả diều – cây dừa đàn cò – giọt sương – mây ôm núi, điền dấu câu, hoàn thiện đoạn văn tả chuồn chuồn và 5 bài nối cặp từ – câu hoàn chỉnh.',
    difficulty: 'nang_cao',
  },
];

// Normalize difficulty strictly to 'co_ban' | 'nang_cao'
const CLEAN_SUMMARIES = EXAM_SUMMARIES.map((item) => ({
  ...item,
  difficulty: (item.num <= 3 || item.num === 5 || item.num === 9 ? 'co_ban' : 'nang_cao') as
    | 'co_ban'
    | 'nang_cao',
}));

export interface TntvExamDisplayMeta {
  num: number;
  shortTitle: string;
  subtitle: string;
  roundLabel: string;
  difficulty: 'co_ban' | 'nang_cao';
}

export function isTntvExamId(examId: string): boolean {
  return examId.startsWith('tv_tntv_');
}

export const TNTV_EXAM_DISPLAY_META: Record<string, TntvExamDisplayMeta> = Object.fromEntries(
  CLEAN_SUMMARIES.map((item) => {
    const padded = String(item.num).padStart(2, '0');
    return [
      `tv_tntv_xa_de${padded}`,
      {
        num: item.num,
        shortTitle: `Đề số ${item.num} — ${item.subtitle}`,
        subtitle: item.subtitle,
        roundLabel: 'Vòng Phường/xã',
        difficulty: item.difficulty,
      },
    ];
  }),
);

export const TIENG_VIET_TNTV_LESSONS: LessonMeta[] = CLEAN_SUMMARIES.map((item) => {
  const padded = String(item.num).padStart(2, '0');
  return {
    id: `tv_tntv_xa_l${padded}`,
    topicId: TV_TNTV_XA_TOPIC_ID,
    subjectId: 'tieng_viet',
    order: item.num,
    title: `Đề số ${item.num}: ${item.subtitle}`,
    summary: item.summary,
    estimatedMinutes: 30,
    semester: 'hk2',
  };
});

export const TIENG_VIET_TNTV_EXAMS: ExamMeta[] = CLEAN_SUMMARIES.map((item) => {
  const padded = String(item.num).padStart(2, '0');
  return {
    id: `tv_tntv_xa_de${padded}`,
    subjectId: 'tieng_viet',
    code: `TNTV Phường/xã · Đề ${padded}`,
    title: `Trạng Nguyên Tiếng Việt Vòng Phường/xã — Đề số ${item.num}`,
    description: item.summary,
    durationMinutes: 30,
    difficulty: item.difficulty,
    semester: 'hk2',
    examCategory: 'mock_exam',
  };
});
