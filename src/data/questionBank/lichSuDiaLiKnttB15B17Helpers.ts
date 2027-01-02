import {
  ConvenientCalcQuestion,
  ConvenientCalcStep,
  DragDropItem,
  DragDropQuestion,
  DragDropZone,
  EssayCriterion,
  EssayQuestion,
  ExamMeta,
  MatchingPairItem,
  MatchingPairsQuestion,
  MultiPartChoiceQuestion,
  MultipleChoiceQuestion,
  Question,
  SentenceOrderQuestion,
} from '../../types/curriculum';

export const LSDL_KNTT_TOPIC_ID = 'lsdl_sgk_cd4';
export const LSDL_KNTT_CD5_TOPIC_ID = 'lsdl_sgk_cd5';
export const LSDL_B15_LESSON_ID = 'lsdl_sgk_b15';
export const LSDL_B16_LESSON_ID = 'lsdl_sgk_b16';
export const LSDL_B17_LESSON_ID = 'lsdl_sgk_b17';
export const LSDL_B18_LESSON_ID = 'lsdl_sgk_b18';
export const LSDL_B19_LESSON_ID = 'lsdl_sgk_b19';
export const LSDL_B20_LESSON_ID = 'lsdl_sgk_b20';
export const LSDL_B21_LESSON_ID = 'lsdl_sgk_b21';
export const LSDL_B22_LESSON_ID = 'lsdl_sgk_b22';
export const LSDL_B23_LESSON_ID = 'lsdl_sgk_b23';
export const LSDL_B24_LESSON_ID = 'lsdl_sgk_b24';
export const LSDL_B25_LESSON_ID = 'lsdl_sgk_b25';
export const LSDL_B26_LESSON_ID = 'lsdl_sgk_b26';

function resolveTopicIdForLesson(lessonId: string): string {
  if (
    lessonId === LSDL_B22_LESSON_ID ||
    lessonId === LSDL_B23_LESSON_ID ||
    lessonId === LSDL_B24_LESSON_ID ||
    lessonId === LSDL_B25_LESSON_ID ||
    lessonId === LSDL_B26_LESSON_ID
  ) {
    return LSDL_KNTT_CD5_TOPIC_ID;
  }
  return LSDL_KNTT_TOPIC_ID;
}

export const IMG_VN_MAP_2025 = '/assets/imported/ban_do_viet_nam_2025.jpg';
export const IMG_B15_NATURE = '/src/assets/images/lsdl_b15_terrain_nature_1798794200796.jpg';
export const IMG_B16_SEA = '/src/assets/images/lsdl_b16_sea_economy_1798794201774.jpg';
export const IMG_B16_HIGHLAND = '/src/assets/images/lsdl_b16_highland_farms_1798794202664.jpg';
export const IMG_B17_CULTURE = '/src/assets/images/lsdl_b17_heritage_culture_1798794203420.jpg';
export const IMG_B18_PATRIOTIC = '/src/assets/images/lsdl_b18_patriotic_tradition_1798817213140.jpg';
export const IMG_B19_HUE = '/src/assets/images/lsdl_b19_co_do_hue_1798817214043.jpg';
export const IMG_B20_HOI_AN = '/src/assets/images/lsdl_b20_pho_co_hoi_an_1798817214329.jpg';
export const IMG_B21_CONG_CHIENG = '/src/assets/images/lsdl_b21_cong_chieng_tay_nguyen_1798851149894.jpg';
export const IMG_B22_THIEN_NHIEN = '/src/assets/images/lsdl_b22_thien_nhien_nam_bo_1798851150172.jpg';
export const IMG_B23_SAN_XUAT = '/src/assets/images/lsdl_b23_san_xuat_nam_bo_1798851151302.jpg';
export const IMG_B24_VAN_HOA = '/src/assets/images/lsdl_b24_van_hoa_nam_bo_1798875076569.jpg';
export const IMG_B25_TPHCM = '/src/assets/images/lsdl_b25_tp_ho_chi_minh_1798875078375.jpg';
export const IMG_B26_DIA_DAO = '/src/assets/images/lsdl_b26_dia_dao_cu_chi_1798875085562.jpg';

export const SVG_B15_CLIMATE_A = '/assets/lich_su_dia_li/lsdl_b15_c6_climate_a.svg';
export const SVG_B15_CLIMATE_B = '/assets/lich_su_dia_li/lsdl_b15_c6_climate_b.svg';
export const SVG_B15_CLIMATE_C = '/assets/lich_su_dia_li/lsdl_b15_c6_climate_c.svg';

export const SVG_B16_TABLE_101 = '/assets/lich_su_dia_li/lsdl_b16_c6_table_101.svg';
export const SVG_B16_TABLE_102 = '/assets/lich_su_dia_li/lsdl_b16_c6_table_102.svg';
export const SVG_B16_TABLE_103 = '/assets/lich_su_dia_li/lsdl_b16_c6_table_103.svg';

export const SVG_B17_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b17_c6_cards_101.svg';
export const SVG_B17_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b17_c6_cards_102.svg';
export const SVG_B17_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b17_c6_cards_103.svg';

export const SVG_B18_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b18_c6_cards_101.svg';
export const SVG_B18_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b18_c6_cards_102.svg';
export const SVG_B18_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b18_c6_cards_103.svg';

export const SVG_B19_MAP = '/assets/lich_su_dia_li/lsdl_b19_luoc_do_hue.svg';
export const SVG_B19_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b19_c6_cards_101.svg';
export const SVG_B19_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b19_c6_cards_102.svg';
export const SVG_B19_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b19_c6_cards_103.svg';

export const SVG_B20_MAP = '/assets/lich_su_dia_li/lsdl_b20_luoc_do_hoi_an.svg';
export const SVG_B20_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b20_c6_cards_101.svg';
export const SVG_B20_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b20_c6_cards_102.svg';
export const SVG_B20_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b20_c6_cards_103.svg';

export const SVG_B21_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b21_c6_cards_101.svg';
export const SVG_B21_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b21_c6_cards_102.svg';
export const SVG_B21_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b21_c6_cards_103.svg';

export const SVG_B22_SODO_101 = '/assets/lich_su_dia_li/lsdl_b22_so_do_101.svg';
export const SVG_B22_SODO_102 = '/assets/lich_su_dia_li/lsdl_b22_so_do_102.svg';
export const SVG_B22_SODO_103 = '/assets/lich_su_dia_li/lsdl_b22_so_do_103.svg';
export const SVG_B22_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b22_c6_cards_101.svg';
export const SVG_B22_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b22_c6_cards_102.svg';
export const SVG_B22_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b22_c6_cards_103.svg';

export const SVG_B23_SODO_101 = '/assets/lich_su_dia_li/lsdl_b23_so_do_101.svg';
export const SVG_B23_SODO_102 = '/assets/lich_su_dia_li/lsdl_b23_so_do_102.svg';
export const SVG_B23_SODO_103 = '/assets/lich_su_dia_li/lsdl_b23_so_do_103.svg';
export const SVG_B23_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b23_c6_cards_101.svg';
export const SVG_B23_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b23_c6_cards_102.svg';
export const SVG_B23_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b23_c6_cards_103.svg';

export const SVG_B24_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b24_c6_cards_101.svg';
export const SVG_B24_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b24_c6_cards_102.svg';
export const SVG_B24_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b24_c6_cards_103.svg';

export const SVG_B25_SODO = '/assets/lich_su_dia_li/lsdl_b25_so_do_tiep_giap.svg';
export const SVG_B25_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b25_c6_cards_101.svg';
export const SVG_B25_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b25_c6_cards_102.svg';
export const SVG_B25_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b25_c6_cards_103.svg';

export const SVG_B26_SODO = '/assets/lich_su_dia_li/lsdl_b26_so_do_vi_tri.svg';
export const SVG_B26_CARDS_101 = '/assets/lich_su_dia_li/lsdl_b26_c6_cards_101.svg';
export const SVG_B26_CARDS_102 = '/assets/lich_su_dia_li/lsdl_b26_c6_cards_102.svg';
export const SVG_B26_CARDS_103 = '/assets/lich_su_dia_li/lsdl_b26_c6_cards_103.svg';

const LESSON_STEP1_HINT: Record<string, string> = {
  [LSDL_B15_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 15: Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ (vị trí địa lí, địa hình, khí hậu, sông ngòi, thiên tai).',
  [LSDL_B16_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 16: Dân cư và hoạt động sản xuất ở vùng Bắc Trung Bộ và Nam Trung Bộ (dân tộc, kinh tế biển, cây công nghiệp, chăn nuôi, năng lượng).',
  [LSDL_B17_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 17: Một số nét văn hoá ở vùng Bắc Trung Bộ và Nam Trung Bộ (di sản thế giới, lễ hội truyền thống, nhà ở và nhà sinh hoạt cộng đồng).',
  [LSDL_B18_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 18: Truyền thống yêu nước, cách mạng của đồng bào Bắc Trung Bộ và Nam Trung Bộ (các phong trào yêu nước, Huỳnh Thúc Kháng, Hồ Chí Minh, Đinh Núp, N\'Trang Lơng).',
  [LSDL_B19_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 19: Cố đô Huế (vị trí, sông Hương – núi Ngự Bình, Kinh thành Huế – Ngọ Môn – Chùa Thiên Mụ – lăng tẩm, sự kiện 1885 và 1945, bảo tồn di sản).',
  [LSDL_B20_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 20: Phố cổ Hội An (vị trí hạ lưu sông Thu Bồn, nhà cổ Tấn Ký, hội quán người Hoa, Chùa Cầu, Đêm phố cổ, lễ hội đèn lồng, bảo tồn phố cổ).',
  [LSDL_B21_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 21: Lễ hội Cồng chiêng Tây Nguyên (chủ nhân các dân tộc Tây Nguyên, không gian văn hoá, vai trò tinh thần và các hoạt động lễ hội).',
  [LSDL_B22_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 22: Thiên nhiên vùng Nam Bộ (vị trí tiếp giáp, Đông Nam Bộ và Tây Nam Bộ, địa hình, khí hậu hai mùa mưa – khô, đất phù sa – đất badan – đất xám, sông Đồng Nai – sông Tiền – sông Hậu).',
  [LSDL_B23_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 23: Dân cư và hoạt động sản xuất ở vùng Nam Bộ (các dân tộc Kinh, Khơ-me, Hoa, Chăm, Xtiêng, Chơ-ro; sản xuất nông nghiệp, nuôi trồng thuỷ sản và công nghiệp trọng điểm).',
  [LSDL_B24_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 24: Một số nét văn hoá và truyền thống yêu nước, cách mạng của đồng bào Nam Bộ (nhà sàn, nhà nổi, nhà lợp lá, chợ nổi, ghe xuồng, áo bà ba – khăn rằn, Trương Định, Nguyễn Trung Trực, Nguyễn Thị Định, Thành đồng Tổ quốc).',
  [LSDL_B25_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 25: Thành phố Hồ Chí Minh (vị trí tiếp giáp Đông Nam Bộ và Biển Đông, tên gọi Gia Định – Sài Gòn – TP. Hồ Chí Minh, sự kiện 1911 – 1945 – 1975 – 1976, vai trò trung tâm kinh tế, văn hoá, giáo dục).',
  [LSDL_B26_LESSON_ID]:
    'Đọc kĩ câu hỏi và liên hệ kiến thức Bài 26: Địa đạo Củ Chi (vị trí tây bắc TP. Hồ Chí Minh, Bến Dược – Bến Đình, 3 tầng dài khoảng 250 km, Bếp Hoàng Cầm, câu chuyện “Cuộc chiến trong lòng đất” và danh hiệu “Đất thép thành đồng”).',
};

export const LICH_SU_KNTT_B15_B17_EXAMS: ExamMeta[] = [
  // =========================================================================
  // BÀI 15 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b15_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 15 • Đề 1',
    title: 'Bài kiểm tra Bài 15 — Đề số 1 (Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ)',
    description:
      'Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ: nối cặp, trắc nghiệm, đúng/sai, bảng khí hậu điểm A và tự luận vận dụng.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b15_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 15 • Đề 2',
    title: 'Bài kiểm tra Bài 15 — Đề số 2 (Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ)',
    description:
      'Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ: dãy Bạch Mã, Hoàng Sa, đất phe-ra-lít, bảng khí hậu điểm B và phòng tránh sạt lở.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b15_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 15 • Đề 3',
    title: 'Bài kiểm tra Bài 15 — Đề số 3 (Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ)',
    description:
      'Thiên nhiên vùng Bắc Trung Bộ và Nam Trung Bộ: đèo Hải Vân, Tam Giang – Cầu Hai, bảng khí hậu điểm C và ứng phó ngập lụt, hạn hán.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b15_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 15 • Đề 4',
    title: 'Bài kiểm tra Bài 15 — Đề số 4 (Vị trí, địa hình, khí hậu, sông ngòi)',
    description:
      'Trọng tâm vị trí địa lí, sự khác biệt khí hậu hai phía dãy Bạch Mã, sông ngòi và biện pháp phòng chống thiên tai (thang điểm 10).',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b15_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 15 • Đề 5',
    title: 'Bài kiểm tra Bài 15 — Đề số 5 (Thiên nhiên, thế mạnh & thiên tai)',
    description:
      'Trọng tâm khai thác thế mạnh tự nhiên (biển, đồng bằng, đồi núi, năng lượng sạch), sông ngòi và vai trò rừng đầu nguồn.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b15_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 15 • Đề 6',
    title: 'Bài kiểm tra Bài 15 — Đề số 6 (Tổng hợp, so sánh & vận dụng)',
    description:
      'Trọng tâm tổng hợp kiến thức thiên nhiên miền Trung, so sánh đồng bằng và vận dụng chọn thời điểm du lịch biển an toàn.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 16 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b16_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 16 • Đề 1',
    title: 'Bài kiểm tra Bài 16 — Đề số 1 (Dân cư và hoạt động sản xuất)',
    description:
      'Dân cư và hoạt động sản xuất: dân số 2024, người Ê Đê, cây công nghiệp, bảng điều kiện địa điểm A–B–C và bảo vệ môi trường biển.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b16_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 16 • Đề 2',
    title: 'Bài kiểm tra Bài 16 — Đề số 2 (Dân cư và hoạt động sản xuất)',
    description:
      'Dân cư và hoạt động sản xuất: địa danh biển, nghề thủ công, chăn nuôi bò, bảng nguồn điện M–N–P và thẻ giới thiệu sản vật.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b16_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 16 • Đề 3',
    title: 'Bài kiểm tra Bài 16 — Đề số 3 (Dân cư và hoạt động sản xuất)',
    description:
      'Dân cư và hoạt động sản xuất: Cù lao Chàm, Chân Mây, Lý Sơn, Ialy, bảng vùng sản xuất X–Y–Z và tiềm năng kinh tế biển.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b16_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 16 • Đề 4',
    title: 'Bài kiểm tra Bài 16 — Đề số 4 (Dân cư & hoạt động kinh tế biển)',
    description:
      'Trọng tâm các dân tộc trong vùng, 4 hoạt động kinh tế biển tiêu biểu, cảng biển, bãi tắm và giữ sạch môi trường biển.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b16_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 16 • Đề 5',
    title: 'Bài kiểm tra Bài 16 — Đề số 5 (Cây công nghiệp, chăn nuôi & năng lượng)',
    description:
      'Trọng tâm cây công nghiệp lâu năm – hằng năm, chăn nuôi lợn – bò, thuỷ điện và năng lượng tái tạo điện gió, điện mặt trời.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b16_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 16 • Đề 6',
    title: 'Bài kiểm tra Bài 16 — Đề số 6 (Tổng hợp, so sánh & vận dụng)',
    description:
      'Trọng tâm tổng hợp sản xuất miền Trung – Tây Nguyên, so sánh các nguồn điện và đóng vai hướng dẫn viên giới thiệu nghề truyền thống.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 17 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b17_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 17 • Đề 1',
    title: 'Bài kiểm tra Bài 17 — Đề số 1 (Một số nét văn hoá)',
    description:
      'Một số nét văn hoá: di sản thế giới, lễ Rước cá Ông, Ka-tê, nhà rông, thẻ triển lãm A–B–C và ứng xử bảo vệ di tích.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b17_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 17 • Đề 2',
    title: 'Bài kiểm tra Bài 17 — Đề số 2 (Một số nét văn hoá)',
    description:
      'Một số nét văn hoá: Thánh địa Mỹ Sơn, Mộc bản Triều Nguyễn, nhà dài Ê Đê, nhà thấp mái dốc, thẻ di sản M–N–P và tôn trọng văn hoá.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b17_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 17 • Đề 3',
    title: 'Bài kiểm tra Bài 17 — Đề số 3 (Một số nét văn hoá)',
    description:
      'Một số nét văn hoá: lễ Khao lề thế lính Hoàng Sa, nhà sàn, nhà rông, thẻ trưng bày X–Y–Z và gìn giữ hiện vật, bản sắc dân tộc.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b17_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 17 • Đề 4',
    title: 'Bài kiểm tra Bài 17 — Đề số 4 (Di sản thế giới ở vùng)',
    description:
      'Trọng tâm 4 loại hình di sản thế giới (thiên nhiên, văn hoá vật thể, phi vật thể, tư liệu), giá trị và cách bảo tồn di sản.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b17_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 17 • Đề 5',
    title: 'Bài kiểm tra Bài 17 — Đề số 5 (Lễ hội tiêu biểu & nhà ở cộng đồng)',
    description:
      'Trọng tâm Lễ rước cá Ông, Lễ hội Ka-tê, Lễ khao lề thế lính Hoàng Sa, nhà ven biển mái dốc và nhà rông, nhà dài cao nguyên.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b17_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 17 • Đề 6',
    title: 'Bài kiểm tra Bài 17 — Đề số 6 (Tổng hợp, phân loại & bảo tồn văn hoá)',
    description:
      'Trọng tâm phân loại 6 di sản vào 3 nhóm, củng cố kiến thức lễ hội – kiến trúc nhà ở và thực hành giới thiệu nét đẹp văn hoá.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 18 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b18_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 18 • Đề 1',
    title: 'Bài kiểm tra Bài 18 — Đề số 1 (Truyền thống yêu nước, cách mạng)',
    description:
      'Truyền thống yêu nước, cách mạng: phong trào Duy tân, Huỳnh Thúc Kháng, Nguyễn Tất Thành, Đinh Núp, thẻ tư liệu A–B–C và vận dụng.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b18_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 18 • Đề 2',
    title: 'Bài kiểm tra Bài 18 — Đề số 2 (Truyền thống yêu nước, cách mạng)',
    description:
      'Truyền thống yêu nước, cách mạng: Xô viết Nghệ – Tĩnh, Huỳnh Thúc Kháng, Hồ Chí Minh, N\'Trang Lơng, thẻ tư liệu M–N–P và tự luận.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b18_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 18 • Đề 3',
    title: 'Bài kiểm tra Bài 18 — Đề số 3 (Truyền thống yêu nước, cách mạng)',
    description:
      'Truyền thống yêu nước, cách mạng: Khởi nghĩa Hương Khê, Hồ Kan Lịch, Anh hùng Núp, thẻ nhân vật X–Y–Z và tinh thần đoàn kết dân tộc.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b18_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 18 • Đề 4',
    title: 'Bài kiểm tra Bài 18 — Đề số 4 (Chủ tịch Hồ Chí Minh & các mốc lịch sử)',
    description:
      'Trọng tâm hành trình cứu nước của Nguyễn Ái Quốc – Hồ Chí Minh (1911, 1920, 1930, 2/9/1945) và bài học noi gương Bác.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b18_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 18 • Đề 5',
    title: 'Bài kiểm tra Bài 18 — Đề số 5 (Huỳnh Thúc Kháng, Đinh Núp & phong trào yêu nước)',
    description:
      'Trọng tâm phong trào Duy tân, Đông Du, đóng góp của cụ Huỳnh Thúc Kháng và tinh thần kiên cường của Anh hùng Đinh Núp.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b18_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 18 • Đề 6',
    title: 'Bài kiểm tra Bài 18 — Đề số 6 (Tổng hợp, so sánh nhân vật & vận dụng)',
    description:
      'Trọng tâm tổng hợp các phong trào yêu nước, tóm tắt 3 nhân vật lịch sử tiêu biểu và đề xuất việc làm tiếp nối truyền thống.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 19 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b19_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 19 • Đề 1',
    title: 'Bài kiểm tra Bài 19 — Đề số 1 (Cố đô Huế)',
    description:
      'Cố đô Huế: lược đồ điểm Vinh – Đồng Hới – Huế – Đà Nẵng, sông Hương – núi Ngự Bình, kiến trúc cung đình, thẻ A–B–C và ứng xử bảo vệ di tích.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b19_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 19 • Đề 2',
    title: 'Bài kiểm tra Bài 19 — Đề số 2 (Cố đô Huế)',
    description:
      'Cố đô Huế: lược đồ xác định phương hướng, Ngọ Môn, Tử Cấm thành, sự kiện 1885 & 1945, thẻ tư liệu M–N–P và áp phích bảo vệ di sản.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b19_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 19 • Đề 3',
    title: 'Bài kiểm tra Bài 19 — Đề số 3 (Cố đô Huế)',
    description:
      'Cố đô Huế: lược đồ hướng từ Đồng Hới đến Huế, Kinh thành Huế – Chùa Thiên Mụ, thẻ thông tin X–Y–Z và giới thiệu di sản trên bảng tin.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b19_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 19 • Đề 4',
    title: 'Bài kiểm tra Bài 19 — Đề số 4 (Vị trí, cảnh quan & kiến trúc Cố đô Huế)',
    description:
      'Trọng tâm vị trí, Di sản văn hoá thế giới UNESCO đầu tiên của Việt Nam, ba vòng thành Kinh thành Huế và vẻ đẹp sông Hương – núi Ngự Bình.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b19_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 19 • Đề 5',
    title: 'Bài kiểm tra Bài 19 — Đề số 5 (Câu chuyện lịch sử 1885 & 1945 ở Huế)',
    description:
      'Trọng tâm cuộc phản công Kinh thành Huế năm 1885 (Tôn Thất Thuyết) và Cách mạng tháng Tám 1945 tại Huế (23/8 và chiều 30/8/1945).',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b19_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 19 • Đề 6',
    title: 'Bài kiểm tra Bài 19 — Đề số 6 (Tổng hợp, bảo tồn & quảng bá Cố đô Huế)',
    description:
      'Trọng tâm tổng hợp kiến thức Bài 19, điền khuyết đoạn thông tin Cố đô Huế, việc nên/không nên làm và đóng vai hướng dẫn viên nhí.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 20 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b20_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 20 • Đề 1',
    title: 'Bài kiểm tra Bài 20 — Đề số 1 (Phố cổ Hội An)',
    description:
      'Phố cổ Hội An: lược đồ điểm Đà Nẵng – Hội An – Tam Kỳ – Quảng Ngãi, nhà cổ Tấn Ký, Hội quán Phúc Kiến, Chùa Cầu và thẻ thông tin A–B–C.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b20_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 20 • Đề 2',
    title: 'Bài kiểm tra Bài 20 — Đề số 2 (Phố cổ Hội An)',
    description:
      'Phố cổ Hội An: lược đồ phương hướng từ Tam Kỳ, hạ lưu sông Thu Bồn, nhà cổ thế kỉ XVII–XIX, thẻ tư liệu M–N–P và bảo vệ phố cổ.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b20_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 20 • Đề 3',
    title: 'Bài kiểm tra Bài 20 — Đề số 3 (Phố cổ Hội An)',
    description:
      'Phố cổ Hội An: lược đồ hướng từ trung tâm Đà Nẵng, Hội quán Hải Nam, mái Chùa Cầu ngói âm dương, thẻ X–Y–Z và lập kế hoạch giới thiệu di sản.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b20_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 20 • Đề 4',
    title: 'Bài kiểm tra Bài 20 — Đề số 4 (Vị trí & công trình kiến trúc Hội An)',
    description:
      'Trọng tâm vị trí hạ lưu sông Thu Bồn, cấu trúc 3 phần nhà cổ Hội An, hội quán người Hoa hướng nam và kiến trúc Chùa Cầu.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b20_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 20 • Đề 5',
    title: 'Bài kiểm tra Bài 20 — Đề số 5 (Truyền thuyết Chùa Cầu, du lịch & văn hoá)',
    description:
      'Trọng tâm truyền thuyết Chùa Cầu, Lễ hội Đêm phố cổ – đèn lồng đêm 14 âm lịch, ẩm thực cao lầu – mì Quảng và trải nghiệm Hội An.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b20_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 20 • Đề 6',
    title: 'Bài kiểm tra Bài 20 — Đề số 6 (Tổng hợp, so sánh & bảo tồn Phố cổ Hội An)',
    description:
      'Trọng tâm 4 biện pháp bảo tồn Phố cổ Hội An, so sánh Cố đô Huế và Phố cổ Hội An và đóng vai hướng dẫn viên du lịch.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 21 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b21_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 21 • Đề 1',
    title: 'Bài kiểm tra Bài 21 — Đề số 1 (Lễ hội Cồng chiêng Tây Nguyên)',
    description:
      'Lễ hội Cồng chiêng Tây Nguyên: lễ Mừng lúa mới, lễ Thổi tai, tạc tượng gỗ, diễn xướng sử thi, bảng thẻ A–B–C và tự luận.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b21_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 21 • Đề 2',
    title: 'Bài kiểm tra Bài 21 — Đề số 2 (Lễ hội Cồng chiêng Tây Nguyên)',
    description:
      'Lễ hội Cồng chiêng Tây Nguyên: lễ Trưởng thành, lễ Ăn cơm mới, dệt thổ cẩm, bảng thẻ M–N–P và tôn trọng cộng đồng chủ nhân.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b21_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 21 • Đề 3',
    title: 'Bài kiểm tra Bài 21 — Đề số 3 (Lễ hội Cồng chiêng Tây Nguyên)',
    description:
      'Lễ hội Cồng chiêng Tây Nguyên: lễ Cầu an, lễ Sạ lúa Chu Ru, bảng thẻ X–Y–Z, thiết kế điểm dừng tham quan và gìn giữ di sản.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b21_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 21 • Đề 4',
    title: 'Bài kiểm tra Bài 21 — Đề số 4 (Không gian văn hoá & vai trò của cồng chiêng)',
    description:
      'Trọng tâm các dân tộc chủ nhân Không gian văn hoá Cồng chiêng Tây Nguyên, các dịp sử dụng và vai trò gắn kết cộng đồng.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b21_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 21 • Đề 5',
    title: 'Bài kiểm tra Bài 21 — Đề số 5 (Tổ chức & các hoạt động chính của Lễ hội)',
    description:
      'Trọng tâm hình thức tổ chức luân phiên hằng năm, trình diễn cồng chiêng, phục dựng lễ hội dân gian và các cuộc thi đặc sắc.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b21_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 21 • Đề 6',
    title: 'Bài kiểm tra Bài 21 — Đề số 6 (Tổng hợp, mở rộng & lan toả giá trị văn hoá)',
    description:
      'Trọng tâm tổng hợp Bài 21, điền từ vào đoạn văn về Lễ hội Cồng chiêng Tây Nguyên, việc làm bảo tồn và giới thiệu di sản.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 22 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b22_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 22 • Đề 1',
    title: 'Bài kiểm tra Bài 22 — Đề số 1 (Thiên nhiên vùng Nam Bộ)',
    description:
      'Thiên nhiên vùng Nam Bộ: sơ đồ vị trí và sông ngòi (①–③), núi Bà Đen, đất badan, bảng thẻ A–B–C và làm sa bàn địa hình.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b22_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 22 • Đề 2',
    title: 'Bài kiểm tra Bài 22 — Đề số 2 (Thiên nhiên vùng Nam Bộ)',
    description:
      'Thiên nhiên vùng Nam Bộ: sơ đồ vịnh Thái Lan – sông Đồng Nai, mùa khô, đất xám, đất phù sa, bảng thẻ M–N–P và an toàn mùa ngập.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b22_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 22 • Đề 3',
    title: 'Bài kiểm tra Bài 22 — Đề số 3 (Thiên nhiên vùng Nam Bộ)',
    description:
      'Thiên nhiên vùng Nam Bộ: sơ đồ Biển Đông – sông Hậu, nhiệt độ trung bình trên 27°C, bảng thẻ X–Y–Z và ứng phó sạt lở bờ sông.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b22_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 22 • Đề 4',
    title: 'Bài kiểm tra Bài 22 — Đề số 4 (Vị trí địa lí, địa hình & khí hậu Nam Bộ)',
    description:
      'Trọng tâm vị trí tiếp giáp Cam-pu-chia, Biển Đông, vịnh Thái Lan; hai tiểu vùng Đông Nam Bộ – Tây Nam Bộ, núi Bà Đen và khí hậu nóng quanh năm hai mùa mưa – khô.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b22_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 22 • Đề 5',
    title: 'Bài kiểm tra Bài 22 — Đề số 5 (Sông ngòi, các loại đất & cây trồng)',
    description:
      'Trọng tâm mạng lưới sông ngòi kênh rạch dày đặc (sông Tiền, sông Hậu, sông Đồng Nai), đất phù sa – đất badan – đất xám và cây trồng phù hợp.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b22_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 22 • Đề 6',
    title: 'Bài kiểm tra Bài 22 — Đề số 6 (Ảnh hưởng thiên nhiên & biện pháp khắc phục)',
    description:
      'Trọng tâm thuận lợi – khó khăn của thiên nhiên vùng Nam Bộ đối với đời sống, sản xuất và các biện pháp khắc phục lũ lụt, khô hạn, xâm nhập mặn.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 23 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b23_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 23 • Đề 1',
    title: 'Bài kiểm tra Bài 23 — Đề số 1 (Dân cư và hoạt động sản xuất ở Nam Bộ)',
    description:
      'Dân cư & sản xuất vùng Nam Bộ: sơ đồ phân bố lúa – cây ăn quả – điện tử, các dân tộc, bảng thẻ A–B–C và bảo vệ môi trường.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b23_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 23 • Đề 2',
    title: 'Bài kiểm tra Bài 23 — Đề số 2 (Dân cư và hoạt động sản xuất ở Nam Bộ)',
    description:
      'Dân cư & sản xuất vùng Nam Bộ: sơ đồ cây ăn quả – lúa – dệt may, người Hoa, cá ba sa, bảng thẻ M–N–P và giữ sạch kênh rạch.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b23_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 23 • Đề 3',
    title: 'Bài kiểm tra Bài 23 — Đề số 3 (Dân cư và hoạt động sản xuất ở Nam Bộ)',
    description:
      'Dân cư & sản xuất vùng Nam Bộ: sơ đồ chăn nuôi vịt – cây ăn quả – dầu khí, bảng thẻ X–Y–Z và lập sổ tay sản phẩm tiêu biểu.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b23_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 23 • Đề 4',
    title: 'Bài kiểm tra Bài 23 — Đề số 4 (Dân cư & các hoạt động sản xuất chính)',
    description:
      'Trọng tâm các dân tộc sinh sống ở Nam Bộ (Kinh, Khmer, Hoa, Chăm, Xtiêng, Mạ...) và bức tranh chung các hoạt động sản xuất của vùng.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b23_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 23 • Đề 5',
    title: 'Bài kiểm tra Bài 23 — Đề số 5 (Cây trồng, vật nuôi, thuỷ sản & phân bố)',
    description:
      'Trọng tâm vựa lúa, vùng cây ăn quả, cây công nghiệp lâu năm, chăn nuôi gia súc gia cầm và nuôi trồng – đánh bắt thuỷ sản ở Nam Bộ.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b23_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 23 • Đề 6',
    title: 'Bài kiểm tra Bài 23 — Đề số 6 (Sản xuất công nghiệp & sự phân bố ở Nam Bộ)',
    description:
      'Trọng tâm vùng công nghiệp phát triển mạnh nhất cả nước, các ngành dệt may, cơ khí, điện tử, dầu khí, chế biến lương thực và sự phân bố.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 24 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b24_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 24 • Đề 1',
    title: 'Bài kiểm tra Bài 24 — Đề số 1 (Văn hoá và truyền thống yêu nước Nam Bộ)',
    description:
      'Văn hoá & truyền thống yêu nước Nam Bộ: nhà lợp lá, ghe xuồng, khăn rằn, Thành đồng Tổ quốc, thẻ tư liệu A–B và vận dụng.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b24_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 24 • Đề 2',
    title: 'Bài kiểm tra Bài 24 — Đề số 2 (Văn hoá và truyền thống yêu nước Nam Bộ)',
    description:
      'Văn hoá & truyền thống yêu nước Nam Bộ: nhà nổi, chợ nổi, áo bà ba, Trương Định, Nguyễn Thị Định, thẻ tư liệu A–B và tự luận.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b24_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 24 • Đề 3',
    title: 'Bài kiểm tra Bài 24 — Đề số 3 (Văn hoá và truyền thống yêu nước Nam Bộ)',
    description:
      'Văn hoá & truyền thống yêu nước Nam Bộ: nhà sàn, vận tải đường sông, Nguyễn Trung Trực, thẻ tư liệu A–B và góc “Nhớ ơn người có công”.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b24_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 24 • Đề 4',
    title: 'Bài kiểm tra Bài 24 — Đề số 4 (Nhà ở, chợ nổi, vận tải đường sông & trang phục)',
    description:
      'Trọng tâm 4 nét văn hoá tiêu biểu của đồng bào Nam Bộ: nhà sàn – nhà nổi – nhà lợp lá, chợ nổi Cái Răng, ghe xuồng và áo bà ba – khăn rằn.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b24_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 24 • Đề 5',
    title: 'Bài kiểm tra Bài 24 — Đề số 5 (Chung sống hài hoà với thiên nhiên & nét riêng vùng miền)',
    description:
      'Trọng tâm dẫn chứng thích nghi với thiên nhiên sông nước, so sánh văn hoá Nam Bộ với Tây Nguyên và trải nghiệm chợ nổi Cái Răng.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b24_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 24 • Đề 6',
    title: 'Bài kiểm tra Bài 24 — Đề số 6 (Truyền thống yêu nước & danh hiệu “Thành đồng Tổ quốc”)',
    description:
      'Trọng tâm danh hiệu “Thành đồng Tổ quốc”, khí phách anh hùng Bình Tây Đại Nguyên soái Trương Định, Nguyễn Trung Trực, Nguyễn Thị Định.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 25 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b25_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 25 • Đề 1',
    title: 'Bài kiểm tra Bài 25 — Đề số 1 (Thành phố Hồ Chí Minh)',
    description:
      'Thành phố Hồ Chí Minh: sơ đồ tiếp giáp, Sài Gòn, Cảng Tân Cảng - Cái Mép, Đại học Quốc gia, thẻ A–B và Bến Nhà Rồng.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b25_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 25 • Đề 2',
    title: 'Bài kiểm tra Bài 25 — Đề số 2 (Thành phố Hồ Chí Minh)',
    description:
      'Thành phố Hồ Chí Minh: sơ đồ tiếp giáp Biển Đông, Gia Định, Khu công nghệ cao, Suối Tiên, thẻ A–B và thắng lợi năm 1975.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b25_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 25 • Đề 3',
    title: 'Bài kiểm tra Bài 25 — Đề số 3 (Thành phố Hồ Chí Minh)',
    description:
      'Thành phố Hồ Chí Minh: sơ đồ tiếp giáp Đồng Nai – Lâm Đồng, mốc 1911 – 1945 – 1975 – 1976, thẻ A–B và tờ gấp giới thiệu thành phố.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b25_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 25 • Đề 4',
    title: 'Bài kiểm tra Bài 25 — Đề số 4 (Vị trí địa lí & các tên gọi của thành phố)',
    description:
      'Trọng tâm vị trí Đông Nam Bộ giáp Biển Đông, các tỉnh thành tiếp giáp và các tên gọi Gia Định, Sài Gòn, Thành phố Hồ Chí Minh (1976).',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b25_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 25 • Đề 5',
    title: 'Bài kiểm tra Bài 25 — Đề số 5 (Những sự kiện lịch sử tiêu biểu ở thành phố)',
    description:
      'Trọng tâm hành trình tìm đường cứu nước từ Bến Nhà Rồng (5/6/1911), Cách mạng tháng Tám 1945 và Chiến dịch Hồ Chí Minh 30/4/1975.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b25_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 25 • Đề 6',
    title: 'Bài kiểm tra Bài 25 — Đề số 6 (Trung tâm kinh tế, văn hoá & giáo dục quan trọng)',
    description:
      'Trọng tâm vai trò đầu tàu kinh tế (công nghiệp, cảng biển, thương mại) và trung tâm văn hoá, giáo dục, khoa học lớn của cả nước.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },

  // =========================================================================
  // BÀI 26 — 6 BÀI KIỂM TRA (ĐỀ SỐ 1 → ĐỀ SỐ 6)
  // =========================================================================
  {
    id: 'lsdl_b26_m101',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 26 • Đề 1',
    title: 'Bài kiểm tra Bài 26 — Đề số 1 (Địa đạo Củ Chi)',
    description:
      'Địa đạo Củ Chi: sơ đồ vị trí tây bắc TP. Hồ Chí Minh, Bến Dược (An Nhơn Tây), 3 tầng hầm, thẻ A–B và giữ gìn hiện vật di tích.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b26_m102',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 26 • Đề 2',
    title: 'Bài kiểm tra Bài 26 — Đề số 2 (Địa đạo Củ Chi)',
    description:
      'Địa đạo Củ Chi: Bến Đình (Nhuận Đức), tổng chiều dài khoảng 250 km, Bếp Hoàng Cầm, Đất thép thành đồng, thẻ A–B và tuyên truyền bảo tồn.',
    durationMinutes: 40,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b26_m103',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 26 • Đề 3',
    title: 'Bài kiểm tra Bài 26 — Đề số 3 (Địa đạo Củ Chi)',
    description:
      'Địa đạo Củ Chi: sơ đồ hướng đông nam – tây bắc, Bến Dược và Bến Đình, Cuộc chiến trong lòng đất, thẻ A–B và làm tờ gấp trung thực.',
    durationMinutes: 40,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b26_de01',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 26 • Đề 4',
    title: 'Bài kiểm tra Bài 26 — Đề số 4 (Vị trí địa lí, quy mô & mục đích xây dựng)',
    description:
      'Trọng tâm vị trí thuộc TP. Hồ Chí Minh, tổng chiều dài khoảng 250 km, Bến Dược – Bến Đình và mục đích sử dụng trong chống Pháp – chống Mỹ.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b26_de02',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 26 • Đề 5',
    title: 'Bài kiểm tra Bài 26 — Đề số 5 (Các công trình tiêu biểu & Bếp Hoàng Cầm)',
    description:
      'Trọng tâm hầm chỉ huy, hầm cứu thương, giếng nước, xưởng chế tạo vũ khí và cấu tạo – tác dụng tản khói của Bếp Hoàng Cầm.',
    durationMinutes: 30,
    difficulty: 'co_ban',
    semester: 'hk2',
    examCategory: 'review',
  },
  {
    id: 'lsdl_b26_de03',
    subjectId: 'lich_su_dia_li',
    code: 'Bài 26 • Đề 6',
    title: 'Bài kiểm tra Bài 26 — Đề số 6 (“Cuộc chiến trong lòng đất” & “Đất thép thành đồng”)',
    description:
      'Trọng tâm khẩu hiệu “Một tấc không đi, một li không rời”, cách tiếp tế – nguỵ trang mưu trí và danh hiệu “Đất thép thành đồng”.',
    durationMinutes: 30,
    difficulty: 'nang_cao',
    semester: 'hk2',
    examCategory: 'review',
  },
];

export const LICH_SU_KNTT_B15_B17_EXAM_ID_SET: ReadonlySet<string> = new Set(
  LICH_SU_KNTT_B15_B17_EXAMS.map((exam) => exam.id),
);

export function isLichSuKnttB15B17ExamId(examId: string): boolean {
  return LICH_SU_KNTT_B15_B17_EXAM_ID_SET.has(examId);
}

/**
 * The 18 newly imported Bài 15–17 KNTT review exams (207 questions) belong exclusively
 * in the "Bộ đề ôn tập" area and must not pollute Lesson or Topic practice lists.
 */
export function isLichSuKnttB15B17ExamOnlyQuestion(question: Question): boolean {
  return (
    question.subjectId === 'lich_su_dia_li' &&
    question.examIds.length > 0 &&
    question.examIds.every((examId) => LICH_SU_KNTT_B15_B17_EXAM_ID_SET.has(examId))
  );
}

export function mkMatch(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt: string;
  points: number;
  leftColumnTitle?: string;
  rightColumnTitle?: string;
  pairs: MatchingPairItem[];
  rightOrder?: string[];
  imageUrl?: string;
  imageCaption?: string;
  step2Hint?: string;
}): MatchingPairsQuestion {
  const perPair = Number((params.points / params.pairs.length).toFixed(2));
  const summary = params.pairs
    .map((p, i) => `${i + 1}) ${p.leftText} → ${p.rightText}`)
    .join('; ');
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'matching_pairs',
    difficulty: params.difficulty ?? 'co_ban',
    prompt: params.prompt,
    points: params.points,
    instruction: 'Chọn một mục ở Cột A rồi chọn nội dung tương ứng ở Cột B để ghép cặp đúng.',
    leftColumnTitle: params.leftColumnTitle ?? 'Cột A',
    rightColumnTitle: params.rightColumnTitle ?? 'Cột B',
    pairs: params.pairs,
    rightOrder: params.rightOrder,
    imageUrl: params.imageUrl,
    imageCaption: params.imageCaption,
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ thông tin hai cột A và B.',
      step2:
        params.step2Hint ??
        'Ghép trước các địa danh/khái niệm con nhớ chắc nhất, sau đó đối chiếu loại trừ để hoàn thành các cặp còn lại.',
      step3: `Các cặp nối đúng: ${summary}.`,
    },
    rubricGuide: `Mỗi cặp nối đúng đạt ${perPair} điểm (tổng ${params.points} điểm). Đáp án: ${summary}.`,
  };
}

export function mkMc(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt: string;
  options: [string, string, string, string];
  correct: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  points?: number;
  imageUrl?: string;
  imageCaption?: string;
  step2Hint?: string;
}): MultipleChoiceQuestion {
  const pts = params.points ?? 0.5;
  const optionObjs = (['a', 'b', 'c', 'd'] as const).map((id, idx) => ({
    id,
    text: params.options[idx],
  }));
  const correctText = optionObjs.find((o) => o.id === params.correct)?.text ?? '';
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'multiple_choice',
    difficulty: params.difficulty ?? 'co_ban',
    prompt: params.prompt,
    points: pts,
    options: optionObjs,
    correctOptionId: params.correct,
    explanation: params.explanation,
    imageUrl: params.imageUrl,
    imageCaption: params.imageCaption,
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ câu hỏi và xác định từ khóa chính.',
      step2:
        params.step2Hint ??
        'So sánh bốn phương án A, B, C, D với kiến thức SGK Lịch sử và Địa lí 4 (KNTT) để loại trừ các phương án sai.',
      step3: `Đáp án đúng là ${params.correct.toUpperCase()} ("${correctText}"). Giải thích: ${params.explanation}`,
    },
    rubricGuide: `Chọn đúng đáp án ${params.correct.toUpperCase()} ("${correctText}"): ${pts} điểm. ${params.explanation}`,
  };
}

export function mkTf(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt?: string;
  statements: Array<{
    label: 'a' | 'b' | 'c' | 'd';
    text: string;
    isTrue: boolean;
    explanation: string;
  }>;
  points?: number;
}): MultiPartChoiceQuestion {
  const totalPts = params.points ?? 1;
  const perStmt = Number((totalPts / params.statements.length).toFixed(2));
  const summary = params.statements
    .map((s) => `${s.label}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
    .join('; ');
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'multi_part_choice',
    difficulty: params.difficulty ?? 'van_dung',
    prompt: params.prompt ?? 'Ghi Đ nếu nhận định đúng, S nếu nhận định sai vào ô trống.',
    points: totalPts,
    trueLabel: 'Đúng',
    falseLabel: 'Sai',
    statements: params.statements.map((s) => ({
      id: s.label,
      label: s.label,
      text: s.text,
      isTrue: s.isTrue,
      points: perStmt,
      explanation: s.explanation,
    })),
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ từng nhận định a, b, c, d.',
      step2:
        'Kiểm tra tính chính xác của từng địa danh, điều kiện tự nhiên, sản xuất hoặc văn hoá; chú ý các cụm từ khẳng định tuyệt đối hoặc đảo ngược nguyên nhân – kết quả.',
      step3: `Đáp án từng ý: ${summary}.`,
    },
    rubricGuide: `Mỗi nhận định xác định đúng đạt ${perStmt} điểm (tổng ${totalPts} điểm): ${summary}.`,
  };
}

export function mkEssay(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt: string;
  contextPassage?: string;
  imageUrl?: string;
  imageCaption?: string;
  points: number;
  minWords?: number;
  placeholder?: string;
  criteria: EssayCriterion[];
  modelAnswer: string;
  step2Hint: string;
}): EssayQuestion {
  const criteriaSummary = params.criteria
    .map((c) => `${c.label} (${c.points} đ): ${c.sampleDetail}`)
    .join(' | ');
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'essay',
    difficulty: params.difficulty ?? 'van_dung',
    prompt: params.prompt,
    contextPassage: params.contextPassage,
    imageUrl: params.imageUrl,
    imageCaption: params.imageCaption,
    points: params.points,
    minWords: params.minWords ?? 8,
    placeholder:
      params.placeholder ?? 'Trình bày câu trả lời rõ ràng từng ý, nêu kèm lí do hoặc ví dụ cụ thể...',
    criteria: params.criteria,
    modelAnswer: params.modelAnswer,
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ yêu cầu đề bài và xác định đủ các ý cần trả lời.',
      step2: params.step2Hint,
      step3: `Gợi ý trả lời chuẩn: ${params.modelAnswer}`,
    },
    rubricGuide: `Tổng ${params.points} điểm — ${criteriaSummary}. Chấp nhận các cách diễn đạt đúng, phù hợp và an toàn tương đương.`,
  };
}

export function mkDragDrop(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt: string;
  instruction: string;
  points: number;
  items: DragDropItem[];
  zones: DragDropZone[];
  step2Hint: string;
  answerSummary: string;
}): DragDropQuestion {
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'drag_drop',
    difficulty: params.difficulty ?? 'van_dung',
    prompt: params.prompt,
    instruction: params.instruction,
    points: params.points,
    items: params.items,
    zones: params.zones,
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ tên từng mục và các nhóm phân loại.',
      step2: params.step2Hint,
      step3: `Phân loại đúng: ${params.answerSummary}`,
    },
    rubricGuide: `Phân loại đúng mỗi mục đạt 0,25 điểm (tổng ${params.points} điểm). ${params.answerSummary}`,
  };
}

export function mkFillBlank(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt: string;
  expression: string;
  points: number;
  steps: ConvenientCalcStep[];
  step2Hint: string;
  answerSummary: string;
  imageUrl?: string;
  imageCaption?: string;
}): ConvenientCalcQuestion {
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'convenient_calc',
    difficulty: params.difficulty ?? 'van_dung',
    prompt: params.prompt,
    expression: params.expression,
    points: params.points,
    steps: params.steps,
    imageUrl: params.imageUrl,
    imageCaption: params.imageCaption,
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ đoạn thông tin và các từ gợi ý để điền vào từng chỗ trống.',
      step2: params.step2Hint,
      step3: `Đáp án đúng: ${params.answerSummary}`,
    },
    rubricGuide: `Tổng ${params.points} điểm. ${params.answerSummary}`,
  };
}

export function mkSentenceOrder(params: {
  id: string;
  lessonId: string;
  examId: string;
  difficulty?: Question['difficulty'];
  prompt: string;
  instruction?: string;
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
  translationHint?: string;
  points: number;
  step2Hint: string;
  imageUrl?: string;
  imageCaption?: string;
}): SentenceOrderQuestion {
  return {
    id: params.id,
    subjectId: 'lich_su_dia_li',
    topicId: resolveTopicIdForLesson(params.lessonId),
    lessonId: params.lessonId,
    examIds: [params.examId],
    type: 'sentence_order',
    difficulty: params.difficulty ?? 'van_dung',
    prompt: params.prompt,
    instruction:
      params.instruction ??
      'Bấm chọn lần lượt các thẻ sự kiện theo đúng trình tự thời gian từ sớm nhất đến muộn nhất.',
    words: params.words,
    correctSentence: params.correctSentence,
    acceptedSentences: params.acceptedSentences,
    translationHint: params.translationHint,
    points: params.points,
    imageUrl: params.imageUrl,
    imageCaption: params.imageCaption,
    hints: {
      step1: LESSON_STEP1_HINT[params.lessonId] ?? 'Đọc kĩ mốc thời gian và nội dung từng sự kiện.',
      step2: params.step2Hint,
      step3: `Thứ tự đúng: ${params.translationHint ?? params.correctSentence}`,
    },
    rubricGuide: `Sắp xếp đúng trình tự thời gian đạt ${params.points} điểm: ${params.translationHint ?? params.correctSentence}.`,
  };
}

