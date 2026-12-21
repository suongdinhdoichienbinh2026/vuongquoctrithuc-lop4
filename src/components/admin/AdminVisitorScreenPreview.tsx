import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  Gamepad2,
  Globe,
  Lock,
  LogIn,
  MonitorSmartphone,
  Mountain,
  ShieldCheck,
  Target,
  UserPlus,
  X,
} from 'lucide-react';
import {
  MINI_GAME_WORLD_ISLAND_URL,
  TRAINING_VALLEY_HERO_URL,
  WORLD_MAP_BACKDROP_URL,
} from '../../data/subjects';
import { SubjectMeta } from '../../types/curriculum';
import {
  AccessControlConfig,
  resolveCatalogEntryAccess,
  resolveFeatureAccess,
  resolveKingdomAccess,
} from '../../utils/accessControl';

const NEW_STUDENT_FORM_URL = 'https://forms.gle/cGSkbv6Z36Ld4MqU8';

type PreviewMode = 'guest_on' | 'guest_off';

interface AdminVisitorScreenPreviewProps {
  draft: AccessControlConfig;
  subjects: Array<SubjectMeta & { enabled?: boolean }>;
  onEnableShowLocked?: () => void;
}

export const AdminVisitorScreenPreview: React.FC<AdminVisitorScreenPreviewProps> = ({
  draft,
  subjects,
  onEnableShowLocked,
}) => {
  const [previewMode, setPreviewMode] = useState<PreviewMode>(
    draft.guestModeEnabled ? 'guest_on' : 'guest_off',
  );
  const [modalTarget, setModalTarget] = useState<string | null>(null);
  const [allowedToast, setAllowedToast] = useState<string | null>(null);

  // Build an effective preview config forcing guestModeEnabled = true when previewing Guest-ON
  const simulatedGuestConfig = useMemo<AccessControlConfig>(
    () => ({
      ...draft,
      guestModeEnabled: true,
    }),
    [draft],
  );

  const allSubjectIds = useMemo(() => subjects.map((s) => s.id), [subjects]);

  const visibleSubjects = useMemo(
    () =>
      subjects.filter(
        (s) => resolveKingdomAccess(simulatedGuestConfig, 'guest', s.id) !== 'hidden',
      ),
    [simulatedGuestConfig, subjects],
  );

  const arenaSubject = visibleSubjects.find((s) => s.id === 'toan_violympic') ?? null;
  const coreSubjects = arenaSubject
    ? visibleSubjects.filter((s) => s.id !== 'toan_violympic')
    : visibleSubjects;

  const catalogAccess = resolveCatalogEntryAccess(simulatedGuestConfig, 'guest', allSubjectIds);
  const questsAccess = resolveFeatureAccess(simulatedGuestConfig, 'guest', 'quests');
  const miniGamesAccess = resolveFeatureAccess(simulatedGuestConfig, 'guest', 'minigames');
  const valleyAccess = resolveFeatureAccess(simulatedGuestConfig, 'guest', 'valley');
  const progressAccess = resolveFeatureAccess(simulatedGuestConfig, 'guest', 'progress');

  const navItems = [
    { id: 'map', label: 'Bản đồ', access: 'allowed' as const },
    { id: 'catalog', label: 'Bài học', access: catalogAccess },
    { id: 'quests', label: 'Nhiệm vụ', access: questsAccess },
    { id: 'minigames', label: 'Mini Game', access: miniGamesAccess },
    { id: 'valley', label: 'Thung lũng', access: valleyAccess },
  ].filter((item) => item.access !== 'hidden');

  const guestUnlockedKingdomCount = visibleSubjects.filter(
    (s) => resolveKingdomAccess(simulatedGuestConfig, 'guest', s.id) === 'allowed',
  ).length;
  const guestLockedKingdomCount = visibleSubjects.filter(
    (s) => resolveKingdomAccess(simulatedGuestConfig, 'guest', s.id) === 'locked_member_only',
  ).length;

  const triggerPreviewClick = (label: string, isLocked: boolean) => {
    if (isLocked) {
      setAllowedToast(null);
      setModalTarget(label);
      return;
    }
    setModalTarget(null);
    setAllowedToast(`Khách được phép vào học "${label}" ngay lập tức.`);
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-950">
              Mô phỏng trực tiếp màn hình người mới vừa vào website
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Chuyển đổi giữa 2 trạng thái để xem chính xác học sinh/khách mới mở trang web sẽ nhìn
              thấy gì theo cấu hình phân quyền hiện tại. Trong chế độ{' '}
              <strong>BẬT Chế độ Khách</strong>, bạn có thể bấm trực tiếp vào bất kỳ thẻ bị khóa
              nào để thử hộp thoại mời đăng ký.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                setPreviewMode('guest_on');
                setModalTarget(null);
                setAllowedToast(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                previewMode === 'guest_on'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Khi BẬT Chế độ Khách</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreviewMode('guest_off');
                setModalTarget(null);
                setAllowedToast(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                previewMode === 'guest_off'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <Lock className="w-4 h-4 shrink-0" />
              <span>Khi TẮT Chế độ Khách</span>
            </button>
          </div>
        </div>

        {/* Clear Behavioral Comparison Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div
            className={`rounded-xl border p-3.5 text-xs leading-relaxed transition-colors ${
              previewMode === 'guest_on'
                ? 'border-sky-300 bg-sky-50/70 text-sky-950'
                : 'border-slate-200 bg-slate-50/60 text-slate-600'
            }`}
          >
            <p className="font-bold text-sm text-slate-950 mb-1">
              1. Khi BẬT Chế độ Khách {draft.guestModeEnabled ? '· Đang áp dụng thật' : ''}
            </p>
            <p>
              Người mới mở web sẽ <strong>vào thẳng Trang chủ học thử</strong> với đầy đủ bố cục như
              thành viên. Hiện đang mở{' '}
              <strong className="tabular-nums">{guestUnlockedKingdomCount}</strong> vương quốc cho
              Khách và khóa{' '}
              <strong className="tabular-nums">{guestLockedKingdomCount}</strong> vương quốc thành
              viên — bấm vào mục khóa sẽ hiện thông báo mời đăng ký qua Google Form.
            </p>
          </div>

          <div
            className={`rounded-xl border p-3.5 text-xs leading-relaxed transition-colors ${
              previewMode === 'guest_off'
                ? 'border-slate-400 bg-slate-100/80 text-slate-950'
                : 'border-slate-200 bg-slate-50/60 text-slate-600'
            }`}
          >
            <p className="font-bold text-sm text-slate-950 mb-1">
              2. Khi TẮT Chế độ Khách {!draft.guestModeEnabled ? '· Đang áp dụng thật' : ''}
            </p>
            <p>
              Người mới mở web sẽ dừng tại <strong>Cổng đăng nhập học sinh bắt buộc</strong>. Không
              vào được Trang chủ hay bài học khi chưa đăng nhập bằng tài khoản Google đã được Admin
              phê duyệt (có nút mở Form đăng ký mới và nút Đăng nhập Admin).
            </p>
          </div>
        </div>

        {previewMode === 'guest_on' && !draft.showLockedItemsToGuests && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
            <p className="leading-relaxed">
              <strong>Lưu ý:</strong> Bạn đang tắt tùy chọn{' '}
              <em>“Hiển thị thẻ khóa cho phần Thành viên”</em> nên các môn/chức năng chưa mở cho
              Khách đang bị ẩn thay vì hiện ổ khóa.
            </p>
            {onEnableShowLocked && (
              <button
                type="button"
                onClick={onEnableShowLocked}
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Bật hiện thẻ khóa như thành viên
              </button>
            )}
          </div>
        )}
      </div>

      {/* Browser Frame Mockup */}
      <div className="rounded-2xl border border-slate-300 bg-white overflow-hidden shadow-sm">
        {/* Browser Chrome Bar */}
        <div className="bg-slate-900 text-slate-200 px-4 py-2.5 flex items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            <Globe className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="font-mono text-xs text-slate-300 truncate">
              {previewMode === 'guest_on'
                ? 'https://vuongquoctrithuc.app/ — Vào thẳng Trang chủ (Khách)'
                : 'https://vuongquoctrithuc.app/ — Cổng đăng nhập bắt buộc'}
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-300 whitespace-nowrap shrink-0">
            {previewMode === 'guest_on' ? 'BẬT Chế độ Khách' : 'TẮT Chế độ Khách'}
          </span>
        </div>

        {/* ============================================================== */}
        {/* PREVIEW A: GUEST MODE ON -> DIRECT FULL HOME WITH LOCKED ITEMS */}
        {/* ============================================================== */}
        {previewMode === 'guest_on' && (
          <div className="relative bg-gradient-to-b from-[#E6F2FE] via-[#EEF4FA] to-[#F4F7FB] text-slate-900">
            {/* Simulated Student Header */}
            <div className="bg-white/95 border-b border-slate-200 px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
              <span className="font-display text-base sm:text-lg font-extrabold text-slate-950 whitespace-nowrap shrink-0">
                Vương Quốc Tri Thức
              </span>

              <div className="hidden md:flex items-center gap-5 text-xs sm:text-sm font-bold">
                {navItems.map((item) => {
                  const isLocked = item.access === 'locked_member_only';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => triggerPreviewClick(item.label, isLocked)}
                      className={`inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                        item.id === 'map'
                          ? 'text-sky-800 font-extrabold'
                          : isLocked
                            ? 'text-slate-500 hover:text-amber-700'
                            : 'text-slate-800 hover:text-sky-700'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isLocked && <Lock className="w-3 h-3 text-amber-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {progressAccess !== 'hidden' && (
                  <button
                    type="button"
                    onClick={() =>
                      triggerPreviewClick(
                        'Hồ sơ & Thành tích',
                        progressAccess === 'locked_member_only',
                      )
                    }
                    className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap ${
                      progressAccess === 'locked_member_only'
                        ? 'bg-slate-100 hover:bg-amber-50 text-slate-700 border border-slate-300'
                        : 'bg-sky-600 text-white'
                    }`}
                  >
                    {progressAccess === 'locked_member_only' ? (
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                    ) : (
                      <Award className="w-3.5 h-3.5" />
                    )}
                    <span>Thành tích</span>
                  </button>
                )}

                <div className="inline-flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-lg bg-amber-50 border border-amber-300">
                  <span className="text-[11px] font-extrabold text-amber-900">Khách</span>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('guest_off')}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold cursor-pointer whitespace-nowrap"
                  >
                    <LogIn className="w-3 h-3" />
                    <span>Đăng nhập</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Feedback Toast inside Preview */}
            {allowedToast && (
              <div className="mx-4 sm:mx-6 mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-emerald-900">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{allowedToast}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAllowedToast(null)}
                  className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
                  aria-label="Đóng thông báo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Simulated Main Home Content */}
            <div className="p-4 sm:p-6 space-y-6">
              {/* Top Hero + Command Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-slate-900 min-h-[176px] flex flex-col justify-end">
                  <img
                    src={WORLD_MAP_BACKDROP_URL}
                    alt="Bản đồ Vương Quốc Tri Thức"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/20" />
                  <div className="relative z-10 p-5 space-y-1.5 max-w-lg">
                    <p className="text-[11px] font-bold text-amber-200">
                      Vương Quốc Tri Thức Lớp 4 · Chế độ Khách học thử
                    </p>
                    <h4 className="font-display text-lg sm:text-xl font-extrabold text-white leading-snug">
                      ĐỘI CHIẾN BINH – ĐẠI CHIẾN TRI THỨC, CHINH PHỤC ĐIỂM 10!
                    </h4>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      Khách vào thẳng Trang chủ ngay khi mở website. Bấm vào các môn học mở để học
                      ngay hoặc bấm vào môn bị khóa để xem thông báo đăng ký.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold text-slate-500">Hành trang học thử (Khách)</p>
                    <p className="font-display text-base font-extrabold text-slate-950">
                      Chiến binh Học thử · Khám phá Vương Quốc
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Mở sẵn <strong className="text-slate-900 tabular-nums">{guestUnlockedKingdomCount}</strong>{' '}
                      vương quốc học thử ·{' '}
                      <strong className="text-amber-800 tabular-nums">{guestLockedKingdomCount}</strong>{' '}
                      vương quốc khóa cho thành viên.
                    </p>
                  </div>

                  {questsAccess !== 'hidden' && (
                    <button
                      type="button"
                      onClick={() =>
                        triggerPreviewClick(
                          'Trung tâm Nhiệm vụ',
                          questsAccess === 'locked_member_only',
                        )
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-between gap-2 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 truncate">
                        {questsAccess === 'locked_member_only' ? (
                          <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        ) : (
                          <Target className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                        <span className="truncate">Trung tâm Nhiệm vụ hằng ngày</span>
                      </span>
                      <span
                        className={
                          questsAccess === 'locked_member_only'
                            ? 'text-amber-700 shrink-0'
                            : 'text-sky-700 shrink-0'
                        }
                      >
                        {questsAccess === 'locked_member_only' ? 'Thành viên' : 'Mở →'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Core Kingdoms Grid */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-extrabold text-slate-950">
                    Vương quốc Kiến thức Lớp 4 ({coreSubjects.length} môn hiển thị)
                  </h4>
                  <span className="text-xs text-slate-500">
                    Bấm thử vào thẻ bất kỳ để kiểm tra phản hồi của Khách
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {coreSubjects.map((subj) => {
                    const res = resolveKingdomAccess(simulatedGuestConfig, 'guest', subj.id);
                    const isLocked = res === 'locked_member_only';
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() =>
                          triggerPreviewClick(`${subj.islandName} (${subj.name})`, isLocked)
                        }
                        className={`group text-left rounded-2xl overflow-hidden bg-white border transition-all cursor-pointer flex flex-col ${
                          isLocked
                            ? 'border-amber-300 hover:border-amber-400'
                            : 'border-slate-200 hover:border-sky-300'
                        }`}
                      >
                        <div className="relative h-28 w-full bg-slate-100 overflow-hidden">
                          <img
                            src={subj.imageUrl}
                            alt={subj.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${
                              isLocked ? 'brightness-75 saturate-75' : ''
                            }`}
                          />
                          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/85 to-transparent" />
                          {isLocked && (
                            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold shadow-xs">
                              <Lock className="w-3 h-3" />
                              <span>Thành viên</span>
                            </span>
                          )}
                          <span className="absolute bottom-2 left-3 right-3 font-display text-sm font-extrabold text-white truncate">
                            {subj.name}
                          </span>
                        </div>
                        <div className="p-3 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500 truncate">{subj.islandName}</span>
                          {isLocked ? (
                            <span className="inline-flex items-center gap-1 font-bold text-amber-800 whitespace-nowrap shrink-0">
                              <Lock className="w-3 h-3" />
                              <span>Khóa thành viên</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-bold text-sky-700 whitespace-nowrap shrink-0">
                              <span>Vào học</span>
                              <ArrowRight className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Adventure Hubs Row (Violympic / Mini Games / Training Valley) */}
              {(arenaSubject || miniGamesAccess !== 'hidden' || valleyAccess !== 'hidden') && (
                <div className="space-y-3">
                  <h4 className="font-display text-base font-extrabold text-slate-950">
                    Đấu trường, Trò chơi trí tuệ &amp; Thung lũng Rèn luyện
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {arenaSubject && (() => {
                      const isLocked =
                        resolveKingdomAccess(simulatedGuestConfig, 'guest', arenaSubject.id) ===
                        'locked_member_only';
                      return (
                        <button
                          type="button"
                          onClick={() =>
                            triggerPreviewClick(
                              `${arenaSubject.islandName} (${arenaSubject.name})`,
                              isLocked,
                            )
                          }
                          className={`text-left rounded-2xl overflow-hidden bg-white border cursor-pointer flex flex-col ${
                            isLocked ? 'border-amber-300' : 'border-rose-200'
                          }`}
                        >
                          <div className="relative h-24 w-full bg-slate-100 overflow-hidden">
                            <img
                              src={arenaSubject.imageUrl}
                              alt={arenaSubject.name}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover ${
                                isLocked ? 'brightness-75 saturate-75' : ''
                              }`}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/85 to-transparent" />
                            {isLocked && (
                              <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                                <Lock className="w-3 h-3" />
                                <span>Thành viên</span>
                              </span>
                            )}
                            <span className="absolute bottom-2 left-3 font-display text-sm font-extrabold text-white">
                              {arenaSubject.name}
                            </span>
                          </div>
                          <div className="p-3 flex items-center justify-between text-xs">
                            <span className="text-slate-500">Đấu trường Toán</span>
                            <span
                              className={`font-bold ${isLocked ? 'text-amber-800' : 'text-rose-700'}`}
                            >
                              {isLocked ? 'Khóa thành viên' : 'Vào thi →'}
                            </span>
                          </div>
                        </button>
                      );
                    })()}

                    {miniGamesAccess !== 'hidden' && (() => {
                      const isLocked = miniGamesAccess === 'locked_member_only';
                      return (
                        <button
                          type="button"
                          onClick={() => triggerPreviewClick('Thế giới Mini Game', isLocked)}
                          className={`text-left rounded-2xl overflow-hidden bg-white border cursor-pointer flex flex-col ${
                            isLocked ? 'border-amber-300' : 'border-indigo-200'
                          }`}
                        >
                          <div className="relative h-24 w-full bg-indigo-950 overflow-hidden">
                            <img
                              src={MINI_GAME_WORLD_ISLAND_URL}
                              alt="Thế giới Mini Game"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover ${
                                isLocked ? 'brightness-75 saturate-75' : ''
                              }`}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/85 to-transparent" />
                            {isLocked && (
                              <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                                <Lock className="w-3 h-3" />
                                <span>Thành viên</span>
                              </span>
                            )}
                            <span className="absolute bottom-2 left-3 font-display text-sm font-extrabold text-white inline-flex items-center gap-1.5">
                              <Gamepad2 className="w-4 h-4" />
                              <span>Thế giới Mini Game</span>
                            </span>
                          </div>
                          <div className="p-3 flex items-center justify-between text-xs">
                            <span className="text-slate-500">
                              {draft.guestAllowedMiniGames.length} trò chơi mở
                            </span>
                            <span
                              className={`font-bold ${
                                isLocked ? 'text-amber-800' : 'text-indigo-700'
                              }`}
                            >
                              {isLocked ? 'Khóa thành viên' : 'Vào chơi →'}
                            </span>
                          </div>
                        </button>
                      );
                    })()}

                    {valleyAccess !== 'hidden' && (() => {
                      const isLocked = valleyAccess === 'locked_member_only';
                      return (
                        <button
                          type="button"
                          onClick={() => triggerPreviewClick('Thung lũng Rèn luyện', isLocked)}
                          className={`text-left rounded-2xl overflow-hidden bg-white border cursor-pointer flex flex-col ${
                            isLocked ? 'border-amber-300' : 'border-emerald-200'
                          }`}
                        >
                          <div className="relative h-24 w-full bg-emerald-950 overflow-hidden">
                            <img
                              src={TRAINING_VALLEY_HERO_URL}
                              alt="Thung lũng Rèn luyện"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover ${
                                isLocked ? 'brightness-75 saturate-75' : ''
                              }`}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/85 to-transparent" />
                            {isLocked && (
                              <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-extrabold">
                                <Lock className="w-3 h-3" />
                                <span>Thành viên</span>
                              </span>
                            )}
                            <span className="absolute bottom-2 left-3 font-display text-sm font-extrabold text-white inline-flex items-center gap-1.5">
                              <Mountain className="w-4 h-4" />
                              <span>Thung lũng Rèn luyện</span>
                            </span>
                          </div>
                          <div className="p-3 flex items-center justify-between text-xs">
                            <span className="text-slate-500">Sổ ôn lại câu sai</span>
                            <span
                              className={`font-bold ${
                                isLocked ? 'text-amber-800' : 'text-emerald-700'
                              }`}
                            >
                              {isLocked ? 'Khóa thành viên' : 'Mở ngay →'}
                            </span>
                          </div>
                        </button>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Member-Only Registration Modal inside Preview */}
            {modalTarget && (
              <div
                role="dialog"
                aria-modal="true"
                className="absolute inset-0 z-20 bg-slate-950/55 backdrop-blur-[2px] flex items-center justify-center p-4"
                onClick={() => setModalTarget(null)}
              >
                <div
                  className="max-w-md w-full rounded-3xl bg-white border-2 border-amber-200 shadow-2xl p-6 space-y-5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-xs font-extrabold text-amber-800">
                        Khu vực dành riêng cho Thành viên
                      </p>
                      <h5 className="font-display text-lg font-extrabold text-slate-950 leading-snug">
                        {modalTarget}
                      </h5>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Đây là khu vực dành cho <strong>thành viên đã đăng ký</strong>. Bạn có muốn
                        điền phiếu đăng ký thành viên để mở khóa đầy đủ toàn bộ vương quốc, học
                        liệu, trò chơi và lưu tiến độ học tập không?
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-1">
                    <a
                      href={NEW_STUDENT_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setModalTarget(null)}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
                    >
                      <UserPlus className="w-4 h-4 shrink-0" />
                      <span>Đồng ý — Mở Form đăng ký thành viên</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setModalTarget(null)}
                      className="w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                    >
                      Không, tiếp tục học các khu vực được phép
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setModalTarget(null);
                        setPreviewMode('guest_off');
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                    >
                      <LogIn className="w-3.5 h-3.5 shrink-0" />
                      <span>Đã có tài khoản thành viên? Đăng nhập bằng Google</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* PREVIEW B: GUEST MODE OFF -> MANDATORY LOGIN GATE              */}
        {/* ============================================================== */}
        {previewMode === 'guest_off' && (
          <div className="bg-[#F6F8FB] text-slate-900">
            {/* Simulated Gate Header */}
            <div className="bg-white border-b border-slate-200 px-5 h-14 flex items-center justify-between gap-4">
              <span className="font-display text-base sm:text-lg font-extrabold text-slate-950 whitespace-nowrap">
                Vương Quốc Tri Thức
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-700" />
                <span>Admin quản lý</span>
              </span>
            </div>

            {/* Simulated Split Gate Card */}
            <div className="p-4 sm:p-8 flex items-center justify-center">
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden max-w-4xl w-full shadow-xs grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Visual Column */}
                <div className="lg:col-span-5 relative bg-slate-900 text-white flex flex-col justify-between p-6 min-h-[240px]">
                  <img
                    src={WORLD_MAP_BACKDROP_URL}
                    alt="Vương Quốc Tri Thức Lớp 4"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-900/75 to-slate-900/50" />

                  <div className="relative z-10 space-y-2.5">
                    <p className="text-xs font-semibold text-sky-200">
                      Vương Quốc Tri Thức · Lớp 4
                    </p>
                    <h4 className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-white">
                      Khu vực học tập dành riêng cho học sinh đã đăng ký
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      Đăng nhập bằng tài khoản Google để vào lớp và đồng bộ tiến độ ôn thi.
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 pt-4 border-t border-white/15 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white/12 border border-white/15 flex items-center justify-center shrink-0 text-sky-200">
                        <MonitorSmartphone className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-white">Tối đa 3 thiết bị</p>
                        <p className="text-[11px] text-slate-200 leading-relaxed">
                          Mỗi học sinh học trên 1–3 máy (tùy giáo viên phân quyền), 1 máy tại một thời điểm.
                        </p>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300">Created by Fb Sương Bạch</p>
                  </div>
                </div>

                {/* Right Action Column */}
                <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-center space-y-5">
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <h5 className="font-display text-lg sm:text-xl font-extrabold text-slate-950">
                        Đăng nhập vào lớp học
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Dành cho học sinh đã có Gmail được Admin Đội chiến binh duyệt. Đăng nhập
                        bằng tài khoản Google để bắt đầu ôn luyện.
                      </p>
                    </div>

                    <div className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-bold">
                      <LogIn className="w-4 h-4 shrink-0" />
                      <span>Đăng nhập bằng Google để vào học</span>
                    </div>

                    <div className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-slate-500 text-xs font-medium">
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>Đăng nhập chuyển hướng (nếu trình duyệt chặn cửa sổ bật lên)</span>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="font-display text-sm font-bold text-slate-900">
                        Học sinh đăng ký mới
                      </p>
                      <p className="text-xs text-slate-600">
                        Chưa có tài khoản? Điền phiếu đăng ký để Admin duyệt Gmail.
                      </p>
                    </div>
                    <a
                      href={NEW_STUDENT_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0"
                    >
                      <UserPlus className="w-4 h-4 shrink-0" />
                      <span>Đăng ký mới</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>

                  <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <p className="font-display text-sm font-bold text-slate-900">
                        Khu vực Admin quản lý
                      </p>
                      <p className="text-xs text-slate-600">
                        Đăng nhập trang quản trị để duyệt học sinh, quản lý thiết bị và nội dung.
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0">
                      <ShieldCheck className="w-4 h-4 text-sky-700 shrink-0" />
                      <span>Đăng nhập Admin</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 pt-1">
                    Chế độ Khách đang TẮT — người chưa đăng nhập không thể vào Trang chủ hay xem
                    bài học.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
