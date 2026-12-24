import { LessonMeta, TopicMeta } from '../../types/curriculum';

/**
 * Hệ thống Mục lục theo Tuần của SGK Tiếng Việt 4 – Tập 2 (Kết nối tri thức với cuộc sống)
 * Chủ điểm: SỐNG ĐỂ YÊU THƯƠNG
 * Phân loại từng Tuần và 5 ngày tương ứng Bộ Phiếu luyện tập mở rộng – nâng cao (Thứ Hai – Thứ Sáu)
 */

export const TIENG_VIET_TUAN_TOPICS: TopicMeta[] = [
  {
    id: 'tv_hk2_tuan19',
    subjectId: 'tieng_viet',
    order: 1,
    semester: 'hk2',
    title: 'Tuần 19 · Sống để yêu thương (Bài 1–2: Hải Thượng Lãn Ông · Vệt phấn trên mặt bàn)',
    description:
      'Mục lục SGK Tuần 19 (Đọc: Hải Thượng Lãn Ông, Vệt phấn trên mặt bàn · LTVC: Câu · Viết: Tìm hiểu & Tìm ý viết đoạn văn nêu tình cảm, cảm xúc · Nói và nghe: Giúp bạn) kèm 5 phiếu luyện tập nâng cao Thứ Hai – Thứ Sáu.',
  },
  {
    id: 'tv_hk2_tuan20',
    subjectId: 'tieng_viet',
    order: 2,
    semester: 'hk2',
    title: 'Tuần 20 · Sống để yêu thương (Bài 3–4: Ông Bụt đã đến · Quả ngọt cuối mùa)',
    description:
      'Mục lục SGK Tuần 20 (Đọc: Ông Bụt đã đến, Quả ngọt cuối mùa · LTVC: Hai thành phần chính của câu · Viết: Viết đoạn văn nêu tình cảm, cảm xúc về người gần gũi & Tìm ý về nhân vật văn học · Đọc mở rộng) kèm 5 phiếu luyện tập nâng cao Thứ Hai – Thứ Sáu.',
  },
];

export const TIENG_VIET_TUAN_LESSONS: LessonMeta[] = [
  // =========================================================================
  // TUẦN 19 — CHỦ ĐIỂM: SỐNG ĐỂ YÊU THƯƠNG (5 PHIẾU: THỨ HAI – THỨ SÁU)
  // =========================================================================
  {
    id: 'tv_hk2_t19_t2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    order: 1,
    semester: 'hk2',
    title: 'Thứ Hai — Đọc hiểu mở rộng & Nhận diện câu hoàn chỉnh',
    summary:
      'Phiếu luyện tập nâng cao Tuần 19 · Thứ Hai: Đọc hiểu ngữ liệu về mùa xuân Tây Bắc, phân biệt câu hoàn chỉnh với cụm từ và sắp xếp từ ngữ thành câu theo 4 kiểu câu (kể, hỏi, khiến, cảm).',
    estimatedMinutes: 15,
  },
  {
    id: 'tv_hk2_t19_t3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    order: 2,
    semester: 'hk2',
    title: 'Thứ Ba — Rèn kĩ năng ngắt câu & Đặt câu nâng cao với tính từ',
    summary:
      'Phiếu luyện tập nâng cao Tuần 19 · Thứ Ba: Tách đoạn văn viết liền thành 4 câu hoàn chỉnh, đặt cặp câu linh hoạt với vị trí cụm từ và phân biệt tính từ chỉ đặc điểm sự vật với đặc điểm hoạt động.',
    estimatedMinutes: 15,
  },
  {
    id: 'tv_hk2_t19_t4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    order: 3,
    semester: 'hk2',
    title: 'Thứ Tư — Đọc hiểu truyện ngoài SGK, Từ loại (DT – ĐT – TT) & Cảm thụ nhân vật',
    summary:
      'Phiếu luyện tập nâng cao Tuần 19 · Thứ Tư: Đọc hiểu câu chuyện về bé Mai và ông Tấn (Dương Hằng), phân loại Danh từ – Động từ – Tính từ theo ngữ cảnh, tìm câu hỏi – câu cảm và viết đoạn cảm nhận ngắn.',
    estimatedMinutes: 20,
  },
  {
    id: 'tv_hk2_t19_t5',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    order: 4,
    semester: 'hk2',
    title: 'Thứ Năm — Kho báu ngôn từ, Diễn đạt cảm xúc & Bố cục đoạn văn',
    summary:
      'Phiếu luyện tập nâng cao Tuần 19 · Thứ Năm: Phân loại từ ngữ tả người thân theo 4 nhóm, nâng cấp câu văn bằng từ ngữ gia tăng cảm xúc, điền từ hoàn thiện đoạn văn về mẹ và xác định bố cục 3 phần.',
    estimatedMinutes: 20,
  },
  {
    id: 'tv_hk2_t19_t6',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan19',
    order: 5,
    semester: 'hk2',
    title: 'Thứ Sáu — Tổng hợp: Đọc hiểu, Giúp bạn, Tìm ý & Thực hành viết đoạn văn',
    summary:
      'Phiếu luyện tập nâng cao Tuần 19 · Thứ Sáu: Đọc hiểu truyện ngụ ngôn “Sư tử và Chuột nhắt”, xử lí tình huống Nói – Viết (Giúp bạn), tìm ý nhanh 3 phần và thực hành viết đoạn văn 8–10 câu về người ông hoặc người bố.',
    estimatedMinutes: 25,
  },

  // =========================================================================
  // TUẦN 20 — CHỦ ĐIỂM: SỐNG ĐỂ YÊU THƯƠNG (5 PHIẾU: THỨ HAI – THỨ SÁU)
  // =========================================================================
  {
    id: 'tv_hk2_t20_t2',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    order: 1,
    semester: 'hk2',
    title: 'Thứ Hai — Hai thành phần chính của câu (Chủ ngữ & Vị ngữ)',
    summary:
      'Phiếu luyện tập nâng cao Tuần 20 · Thứ Hai: Tách Chủ ngữ – Vị ngữ, phân loại ý nghĩa Chủ ngữ và Vị ngữ, nối cặp tạo câu gợi tả và xác định CN – VN trong đoạn văn “Rừng hồi” (Tô Hoài).',
    estimatedMinutes: 15,
  },
  {
    id: 'tv_hk2_t20_t3',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    order: 2,
    semester: 'hk2',
    title: 'Thứ Ba — Xác định CN – VN nâng cao (Cấu trúc đặc biệt & Câu đảo ngữ)',
    summary:
      'Phiếu luyện tập nâng cao Tuần 20 · Thứ Ba: Tách CN – VN trong các câu cấu trúc mở rộng và câu đảo ngữ, biến đổi cụm danh từ theo 4 yêu cầu và đặt câu đảo ngữ, câu có vị ngữ giới thiệu – nhận xét.',
    estimatedMinutes: 18,
  },
  {
    id: 'tv_hk2_t20_t4',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    order: 3,
    semester: 'hk2',
    title: 'Thứ Tư — Đọc hiểu mở rộng ngoài SGK, Phiếu đọc sách & Từ loại',
    summary:
      'Phiếu luyện tập nâng cao Tuần 20 · Thứ Tư: Đọc hiểu trích đoạn “Sự tích hoa Tầm Xuân” (Hà Kim Chi), hoàn thành Phiếu đọc sách và luyện tập phân loại Danh từ – Động từ – Tính từ theo ngữ cảnh.',
    estimatedMinutes: 20,
  },
  {
    id: 'tv_hk2_t20_t5',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    order: 4,
    semester: 'hk2',
    title: 'Thứ Năm — Mở rộng vốn từ “trông” & Tìm ý đoạn văn cảm xúc về nhân vật văn học',
    summary:
      'Phiếu luyện tập nâng cao Tuần 20 · Thứ Năm: Phân biệt nghĩa tiếng “trông”, hoàn thiện đoạn văn cảm xúc về nhân vật Cóc (Cóc kiện trời), xác định bố cục 3 phần và tìm ý nhanh về nhân vật cô bé Hoa Tầm Xuân.',
    estimatedMinutes: 20,
  },
  {
    id: 'tv_hk2_t20_t6',
    subjectId: 'tieng_viet',
    topicId: 'tv_hk2_tuan20',
    order: 5,
    semester: 'hk2',
    title: 'Thứ Sáu — Tổng hợp Tuần 20 & Thực hành viết đoạn văn nêu tình cảm, cảm xúc',
    summary:
      'Phiếu luyện tập nâng cao Tuần 20 · Thứ Sáu: Hoàn thành câu văn giàu hình ảnh bằng Chủ ngữ/Vị ngữ thích hợp, luyện viết câu kết thúc giàu cảm xúc và viết đoạn văn 8–10 câu về người thân hoặc nhân vật cô bé Hoa Tầm Xuân.',
    estimatedMinutes: 25,
  },
];
