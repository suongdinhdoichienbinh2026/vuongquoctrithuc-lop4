import { SubjectMeta, SubjectId } from '../types/curriculum';

export const WORLD_MAP_BACKDROP_URL =
  '/src/assets/images/world_map_backdrop_1796552388194.jpg';

export const TRAINING_VALLEY_HERO_URL =
  '/src/assets/images/training_valley_hero_1796638808377.jpg';

export const MINI_GAME_WORLD_ISLAND_URL =
  '/src/assets/images/diorama_minigame_world_1798532699519.jpg';

export const MINI_GAME_WORLD_HERO_URL =
  '/src/assets/images/mini_game_world_hero_banner_1796719879294.jpg';

export const WARRIOR_BOY_AVATAR_URL =
  '/src/assets/images/warrior_boy_avatar_1796725631792.jpg';

export const WARRIOR_GIRL_AVATAR_URL =
  '/src/assets/images/warrior_girl_avatar_1796725634687.jpg';

export const WARRIOR_HERO_AVATAR_URL = WARRIOR_BOY_AVATAR_URL;

export const getWarriorAvatarUrl = (
  heroAvatar: 'warrior_boy' | 'warrior_girl',
): string =>
  heroAvatar === 'warrior_girl'
    ? WARRIOR_GIRL_AVATAR_URL
    : WARRIOR_BOY_AVATAR_URL;

export const ROBOT_HELPER_AVATAR_URL =
  '/src/assets/images/avatar_robot_helper_3d_1796720628620.jpg';

export const QUEST_CENTER_HERO_URL =
  '/src/assets/images/banner_quest_center_3d_1796720629052.jpg';

export const PROGRESS_HALL_HERO_URL =
  '/src/assets/images/banner_progress_hall_3d_1796720631233.jpg';

export const SUBJECT_BANNER_URLS: Partial<Record<SubjectId, string>> = {
  toan: '/src/assets/images/subject_banner_toan_1796784781095.jpg',
  tieng_viet: '/src/assets/images/subject_banner_tiengviet_1796784783557.jpg',
  tieng_anh: '/src/assets/images/subject_banner_tienganh_1796784785316.jpg',
  khoa_hoc: '/src/assets/images/subject_banner_khoahoc_1796784786676.jpg',
  lich_su_dia_li: '/src/assets/images/subject_banner_lichsu_1796784786484.jpg',
  cong_nghe: '/src/assets/images/subject_banner_congnghe_1796784788015.jpg',
  toan_violympic: '/src/assets/images/diorama_violympic_arena_1798532700313.jpg',
};

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'toan',
    name: 'Toán học',
    islandName: 'Đảo Đài Quan Sát Số Học',
    tagline: 'Số tự nhiên · Phân số · Hình học · Giải toán',
    description:
      'Rèn tính toán, phân số, đổi đơn vị, hình học và giải toán có lời văn lớp 4 trọn năm (HK1 & HK2).',
    imageUrl: '/src/assets/images/island_toan_hoc_1796552389153.jpg',
    accentHex: '#0284c7',
    accentBgClass: 'bg-sky-600',
    accentTextClass: 'text-sky-800',
    accentBorderClass: 'border-sky-300',
    accentSoftBgClass: 'bg-sky-50',
    shadowHex: '#0369a1',
  },
  {
    id: 'tieng_viet',
    name: 'Tiếng Việt',
    islandName: 'Đảo Đình Văn Chương',
    tagline: 'Đọc hiểu · Luyện từ và câu · Viết văn',
    description:
      'Rèn đọc hiểu văn bản, từ loại, ngữ pháp và luyện viết đoạn, bài văn lớp 4 trọn năm (HK1 & HK2).',
    imageUrl: '/src/assets/images/island_tiengviet_floating_1798533656274.jpg',
    accentHex: '#d97706',
    accentBgClass: 'bg-amber-600',
    accentTextClass: 'text-amber-800',
    accentBorderClass: 'border-amber-300',
    accentSoftBgClass: 'bg-amber-50',
    shadowHex: '#b45309',
  },
  {
    id: 'tieng_anh',
    name: 'Tiếng Anh',
    islandName: 'Đảo Tháp Đồng Hồ Ngôn Ngữ',
    tagline: 'Ngữ âm · Từ vựng · Ngữ pháp · Đọc hiểu · Nghe hiểu',
    description:
      'Luyện ngữ âm, từ vựng, ngữ pháp, sắp xếp câu, đọc hiểu và nghe hiểu tiếng Anh lớp 4 trọn năm (HK1 & HK2).',
    imageUrl: '/src/assets/images/island_tienganh_new_1798534171354.jpg',
    accentHex: '#4f46e5',
    accentBgClass: 'bg-indigo-600',
    accentTextClass: 'text-indigo-800',
    accentBorderClass: 'border-indigo-300',
    accentSoftBgClass: 'bg-indigo-50',
    shadowHex: '#3730a3',
  },
  {
    id: 'khoa_hoc',
    name: 'Khoa học',
    islandName: 'Đảo Nhà Kính Khám Phá',
    tagline: 'Chất · Năng lượng · Sinh vật · Sức khỏe',
    description:
      'Khám phá chất, năng lượng, thế giới sinh vật và bảo vệ sức khỏe lớp 4 trọn năm (HK1 & HK2).',
    imageUrl: '/src/assets/images/island_khoa_hoc_1796552389846.jpg',
    accentHex: '#059669',
    accentBgClass: 'bg-emerald-600',
    accentTextClass: 'text-emerald-800',
    accentBorderClass: 'border-emerald-300',
    accentSoftBgClass: 'bg-emerald-50',
    shadowHex: '#047857',
  },
  {
    id: 'lich_su_dia_li',
    name: 'Lịch sử & Địa lí',
    islandName: 'Đảo Cổ Thành Non Sông',
    tagline: 'Bản đồ · Vùng miền Việt Nam · Di tích lịch sử',
    description:
      'Tìm hiểu địa lí các vùng miền Việt Nam, nhân vật và di tích lịch sử lớp 4 trọn năm (HK1 & HK2).',
    imageUrl: '/src/assets/images/island_lich_su_dia_li_1796552390979.jpg',
    accentHex: '#c2410c',
    accentBgClass: 'bg-orange-600',
    accentTextClass: 'text-orange-800',
    accentBorderClass: 'border-orange-300',
    accentSoftBgClass: 'bg-orange-50',
    shadowHex: '#9a3412',
  },
  {
    id: 'cong_nghe',
    name: 'Công nghệ',
    islandName: 'Đảo Xưởng Sáng Tạo Công Nghệ',
    tagline: 'Hoa, cây cảnh · Lắp ghép mô hình · Thủ công',
    description:
      'Học trồng, chăm sóc hoa cây cảnh và thực hành lắp ghép mô hình, thủ công lớp 4 trọn năm (HK1 & HK2).',
    imageUrl: '/src/assets/images/island_cong_nghe_1796553448598.jpg',
    accentHex: '#0d9488',
    accentBgClass: 'bg-teal-600',
    accentTextClass: 'text-teal-800',
    accentBorderClass: 'border-teal-300',
    accentSoftBgClass: 'bg-teal-50',
    shadowHex: '#0f766e',
  },
  {
    id: 'toan_violympic',
    name: 'Toán Violympic',
    islandName: 'Đảo Đấu Trường Violympic',
    tagline: 'Cấp trường · Cấp Phường/xã · Chinh phục vòng thi',
    description:
      'Rèn tư duy toán nâng cao, giải nhanh quy luật, hình học và luyện các vòng thi theo Cấp trường, Cấp Phường/xã.',
    imageUrl: '/src/assets/images/diorama_violympic_arena_1798532700313.jpg',
    accentHex: '#e11d48',
    accentBgClass: 'bg-rose-600',
    accentTextClass: 'text-rose-800',
    accentBorderClass: 'border-rose-300',
    accentSoftBgClass: 'bg-rose-50',
    shadowHex: '#be123c',
  },
];

/**
 * Legacy seeded taglines/descriptions from earlier versions so Firestore docs
 * seeded previously automatically upgrade to the concise full-year copy while
 * still preserving any intentional custom edits made in Admin.
 */
const LEGACY_BUILT_IN_TAGLINES = new Set<string>([
  'Số có nhiều chữ số · Góc · Phép tính · Giải toán',
  'Đọc hiểu · Luyện từ và câu · Tập làm văn',
  'Đề cương HK1 · Từ vựng · Xem giờ · Sắp xếp câu · Nối tranh · Đọc hiểu',
  'Từ vựng · Ngữ pháp · Ghép câu · Đọc hiểu',
  'Chất · Năng lượng · Thực vật và động vật',
  'Địa phương em · Trung du miền núi · Đồng bằng Bắc Bộ',
  'Hoa, cây cảnh · Vật liệu · Gieo hạt · Chăm sóc',
]);

const LEGACY_BUILT_IN_DESCRIPTIONS = new Set<string>([
  'Luyện đặt tính rồi tính, đổi đơn vị đo, nhận biết góc, tính thuận tiện và giải bài toán có lời văn.',
  'Rèn kỹ năng tính toán, đổi đơn vị, nhận biết hình học và giải toán có lời văn lớp 4.',
  'Luyện đọc hiểu truyện kể, phân biệt từ loại, dấu câu, biện pháp nhân hóa và viết bài văn sinh động.',
  'Rèn đọc hiểu văn bản, nắm vững từ loại, ngữ pháp và luyện viết đoạn, bài văn sinh động.',
  'Ôn tập trọn bộ 25 phần Đề cương Học kì I (Units 1–10): từ vựng, xem đồng hồ, ngữ pháp, sắp xếp câu, chia từ, sửa lỗi, nối tranh và đọc hiểu.',
  'Luyện từ vựng, mẫu câu giao tiếp, ngữ pháp cơ bản, sắp xếp câu và đọc hiểu tiếng Anh lớp 4.',
  'Khám phá nước, không khí, ánh sáng, âm thanh, nhiệt độ và nhu cầu sống của thực vật, động vật.',
  'Khám phá hiện tượng tự nhiên, năng lượng, thế giới sinh vật và cách bảo vệ sức khỏe.',
  'Tìm hiểu phương tiện học tập, bản đồ Việt Nam, Đền Hùng, văn minh sông Hồng và Thăng Long – Hà Nội.',
  'Tìm hiểu địa lí các vùng miền Việt Nam, nhân vật, di tích lịch sử và văn hóa dân tộc.',
  'Tìm hiểu lợi ích và các loài hoa, cây cảnh phổ biến cùng quy trình gieo hạt, trồng và chăm sóc cây trong chậu.',
  'Học cách trồng, chăm sóc hoa cây cảnh và thực hành lắp ghép mô hình, làm đồ thủ công.',
  'Thử thách tư duy toán học nâng cao, giải nhanh các bài toán mẹo, dãy số quy luật, hình học và các vòng thi đấu trường Violympic.',
  'Rèn tư duy toán nâng cao, giải nhanh toán quy luật, hình học và luyện các vòng thi đấu trường.',
  'Rèn tư duy toán nâng cao, giải nhanh quy luật, hình học và luyện các vòng thi trọn năm (HK1 & HK2).',
]);

const HK1_PATTERN = /(học\s*k[ìỳ]\s*(1|i)\b|\bhk\s*1\b)/i;

export function resolveSubjectTagline(
  cloudTagline: string | undefined,
  fallbackTagline: string,
): string {
  const trimmed = cloudTagline?.trim();
  if (!trimmed || LEGACY_BUILT_IN_TAGLINES.has(trimmed) || HK1_PATTERN.test(trimmed)) {
    return fallbackTagline;
  }
  return trimmed;
}

export function resolveSubjectDescription(
  cloudDescription: string | undefined,
  fallbackDescription: string,
): string {
  const trimmed = cloudDescription?.trim();
  if (
    !trimmed ||
    LEGACY_BUILT_IN_DESCRIPTIONS.has(trimmed) ||
    HK1_PATTERN.test(trimmed)
  ) {
    return fallbackDescription;
  }
  return trimmed;
}

const LEGACY_BUILT_IN_IMAGE_URLS = new Set<string>([
  '/src/assets/images/island_tieng_viet_1796552389524.jpg',
  '/src/assets/images/island_tieng_anh_1796552392278.jpg',
  '/src/assets/images/island_tienganh_balanced_1798533902210.jpg',
  '/src/assets/images/island_toan_wide_1798533352199.jpg',
  '/src/assets/images/island_tiengviet_wide_1798533353863.jpg',
  '/src/assets/images/island_tienganh_wide_1798533355076.jpg',
  '/src/assets/images/island_khoahoc_wide_1798533356053.jpg',
  '/src/assets/images/island_toan_violympic_1796612065696.jpg',
]);

export function resolveSubjectImageUrl(
  cloudImageUrl: string | undefined,
  fallbackImageUrl: string,
): string {
  const trimmed = cloudImageUrl?.trim();
  if (!trimmed || LEGACY_BUILT_IN_IMAGE_URLS.has(trimmed)) {
    return fallbackImageUrl;
  }
  return trimmed;
}

export const SUBJECT_MAP: Partial<Record<SubjectId, SubjectMeta>> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Partial<Record<SubjectId, SubjectMeta>>,
);

export function getSubjectMeta(subjectId: SubjectId): SubjectMeta {
  return SUBJECT_MAP[subjectId] ?? SUBJECTS[0];
}
