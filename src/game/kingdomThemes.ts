import { SubjectId } from '../types/curriculum';
import { CharacterId } from './svg/CharacterAvatar';

export interface KingdomTheme {
  subjectId: SubjectId;
  kingdomEnglish: string;
  kingdomVietnamese: string;
  landmarkLabel: string;
  guideCharacter: CharacterId;
  guideGreeting: string;
  crystalColor: 'sky' | 'violet' | 'emerald' | 'amber' | 'rose';
  heroGradientClass: string;
  badgeTextClass: string;
  portalPrimaryHex: string;
  portalSecondaryHex: string;
}

export const KINGDOM_THEMES: Record<string, KingdomTheme> = {
  toan: {
    subjectId: 'toan',
    kingdomEnglish: 'Math Kingdom',
    kingdomVietnamese: 'Vương quốc Toán học',
    landmarkLabel: 'Lâu đài Số Học · Cầu Pha Lê · Math Lab',
    guideCharacter: 'math_wizard',
    guideGreeting: 'Chào Chiến binh! Cùng chinh phục Lâu đài Số Học và các khối hình kỳ diệu nhé!',
    crystalColor: 'sky',
    heroGradientClass: 'from-sky-600 via-indigo-600 to-amber-500',
    badgeTextClass: 'text-sky-800',
    portalPrimaryHex: '#38BDF8',
    portalSecondaryHex: '#6366F1',
  },
  tieng_viet: {
    subjectId: 'tieng_viet',
    kingdomEnglish: 'Language Kingdom',
    kingdomVietnamese: 'Vương quốc Ngôn từ',
    landmarkLabel: 'Thư viện Kỳ Diệu · Sách Biết Bay · Cây Tri Thức',
    guideCharacter: 'knowledge_librarian',
    guideGreeting: 'Chào mừng đến Thư viện Kỳ Diệu! Mỗi trang sách mở ra một phép màu ngôn từ.',
    crystalColor: 'violet',
    heroGradientClass: 'from-purple-600 via-fuchsia-600 to-amber-400',
    badgeTextClass: 'text-purple-800',
    portalPrimaryHex: '#C084FC',
    portalSecondaryHex: '#EC4899',
  },
  khoa_hoc: {
    subjectId: 'khoa_hoc',
    kingdomEnglish: 'Science Sky Lab',
    kingdomVietnamese: 'Vương quốc Khoa học',
    landmarkLabel: 'Phòng Thí Nghiệm Trên Mây · Hành Tinh · Năng Lượng',
    guideCharacter: 'young_scientist',
    guideGreeting: 'Phòng thí nghiệm trên mây đã sẵn sàng! Cùng khám phá bí mật của tự nhiên nào!',
    crystalColor: 'emerald',
    heroGradientClass: 'from-emerald-600 via-cyan-600 to-indigo-600',
    badgeTextClass: 'text-emerald-800',
    portalPrimaryHex: '#34D399',
    portalSecondaryHex: '#0284C7',
  },
  lich_su_dia_li: {
    subjectId: 'lich_su_dia_li',
    kingdomEnglish: 'Discovery Kingdom',
    kingdomVietnamese: 'Vương quốc Khám phá',
    landmarkLabel: 'La Bàn Cổ · Cỗ Máy Thời Gian · Non Sông Di Tích',
    guideCharacter: 'explorer',
    guideGreeting: 'Cầm la bàn lên nào! Cỗ máy thời gian sẽ đưa chúng ta du hành khắp non sông!',
    crystalColor: 'amber',
    heroGradientClass: 'from-amber-600 via-orange-600 to-emerald-600',
    badgeTextClass: 'text-amber-800',
    portalPrimaryHex: '#F59E0B',
    portalSecondaryHex: '#16A34A',
  },
  cong_nghe: {
    subjectId: 'cong_nghe',
    kingdomEnglish: 'Technology Kingdom',
    kingdomVietnamese: 'Vương quốc Sáng tạo',
    landmarkLabel: 'Xưởng Chế Tạo · Bánh Răng · Khu Vườn Công Nghệ',
    guideCharacter: 'creative_engineer',
    guideGreeting: 'Chào mừng tới Xưởng Sáng Tạo! Hãy cùng chăm sóc khu vườn công nghệ thông minh nhé!',
    crystalColor: 'amber',
    heroGradientClass: 'from-orange-500 via-amber-500 to-sky-600',
    badgeTextClass: 'text-orange-800',
    portalPrimaryHex: '#FB923C',
    portalSecondaryHex: '#0284C7',
  },
  tieng_anh: {
    subjectId: 'tieng_anh',
    kingdomEnglish: 'English Clocktower Isle',
    kingdomVietnamese: 'Đảo Ngôn Ngữ Tiếng Anh',
    landmarkLabel: 'Tháp Đồng Hồ Âm Thanh · Luyện Nghe · Sắp Xếp Câu',
    guideCharacter: 'knowledge_librarian',
    guideGreeting: 'Hello Warrior! Hãy cùng luyện nghe, ghép câu và nối từ cực vui nhé!',
    crystalColor: 'violet',
    heroGradientClass: 'from-indigo-600 via-violet-600 to-sky-500',
    badgeTextClass: 'text-indigo-800',
    portalPrimaryHex: '#818CF8',
    portalSecondaryHex: '#38BDF8',
  },
  toan_violympic: {
    subjectId: 'toan_violympic',
    kingdomEnglish: 'Violympic Arena Isle',
    kingdomVietnamese: 'Đảo Đấu Trường Violympic',
    landmarkLabel: 'Đấu Trường Tư Duy · Tính Nhanh · Chinh Phục Vòng Thi',
    guideCharacter: 'math_wizard',
    guideGreeting: 'Đấu trường Violympic đã mở cổng! Giữ bình tĩnh và tỏa sáng tư duy logic nhé!',
    crystalColor: 'rose',
    heroGradientClass: 'from-rose-600 via-amber-500 to-indigo-600',
    badgeTextClass: 'text-rose-800',
    portalPrimaryHex: '#FB7185',
    portalSecondaryHex: '#F59E0B',
  },
};

export function getKingdomTheme(subjectId: SubjectId): KingdomTheme {
  return (
    KINGDOM_THEMES[subjectId] ?? {
      subjectId,
      kingdomEnglish: 'Knowledge Island',
      kingdomVietnamese: 'Đảo Tri Thức',
      landmarkLabel: 'Khám phá kiến thức · Luyện tập tương tác',
      guideCharacter: 'robot_helper',
      guideGreeting: 'Chào Chiến binh! Cùng khám phá bài học mới ngay nhé!',
      crystalColor: 'sky',
      heroGradientClass: 'from-sky-600 via-indigo-600 to-emerald-500',
      badgeTextClass: 'text-sky-800',
      portalPrimaryHex: '#38BDF8',
      portalSecondaryHex: '#6366F1',
    }
  );
}
