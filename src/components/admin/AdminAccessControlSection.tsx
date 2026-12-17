import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Gamepad2,
  Globe,
  Grid3X3,
  Image as ImageIcon,
  KeyRound,
  Lock,
  Monitor,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  LearningResourceCategory,
  LearningResourceRecord,
  subscribeAllLearningResourcesForAdmin,
} from '../../firebase/learningResourceService';
import { LIVE_MINI_GAME_TEMPLATES } from '../../game/minigames/miniGameRegistry';
import {
  AccessControlConfig,
  ALL_FEATURE_KEYS,
  ALL_LIVE_MINI_GAME_IDS,
  ALL_RESOURCE_CATEGORY_KEYS,
  APP_FEATURE_DEFINITIONS,
  AppFeatureKey,
  DEFAULT_GUEST_STARTER_FEATURES,
  DEFAULT_GUEST_STARTER_KINGDOMS,
  isResourceCategoryHiddenForSubject,
  LEARNING_RESOURCE_CATEGORY_DEFS,
  normalizeAccessControl,
} from '../../utils/accessControl';
import { cleanCrosswordDisplayTitle } from '../../utils/crosswordEngine';
import { AdminSectionCommonProps } from './AdminCoreSections';
import { AdminVisitorScreenPreview } from './AdminVisitorScreenPreview';

type AccessSubTab = 'overview' | 'learning_resources' | 'minigames' | 'visitor_preview';

interface TogglePillProps {
  checked: boolean;
  disabled?: boolean;
  label: string;
  activeColor?: 'sky' | 'emerald' | 'amber';
  onChange: (next: boolean) => void;
}

const ToggleSwitch: React.FC<TogglePillProps> = ({
  checked,
  disabled = false,
  label,
  activeColor = 'emerald',
  onChange,
}) => {
  const activeBg =
    activeColor === 'sky'
      ? 'bg-sky-600'
      : activeColor === 'amber'
        ? 'bg-amber-500'
        : 'bg-emerald-600';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-1 ${
        disabled
          ? 'bg-slate-200 cursor-not-allowed opacity-50'
          : checked
            ? `${activeBg} cursor-pointer`
            : 'bg-slate-300 hover:bg-slate-400 cursor-pointer'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};

const CATEGORY_BADGE_STYLE: Record<
  LearningResourceCategory,
  { label: string; badgeClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  heyzine_lesson: {
    label: 'Bài học lý thuyết',
    badgeClass: 'bg-sky-100 text-sky-800',
    Icon: BookOpen,
  },
  heyzine_comic: {
    label: 'Truyện tranh',
    badgeClass: 'bg-rose-100 text-rose-800',
    Icon: ImageIcon,
  },
  video_lesson: {
    label: 'Video bài giảng',
    badgeClass: 'bg-violet-100 text-violet-800',
    Icon: Video,
  },
  crossword: {
    label: 'Game Ô chữ',
    badgeClass: 'bg-amber-100 text-amber-900',
    Icon: Grid3X3,
  },
};

export const AdminAccessControlSection: React.FC<AdminSectionCommonProps> = ({
  cms,
  data,
  onUpdateCms,
}) => {
  const initialConfig = useMemo<AccessControlConfig>(
    () =>
      normalizeAccessControl(
        cms.systemSettings.accessControl,
        data.subjects.filter((s) => !s.enabled).map((s) => s.id),
      ),
    [cms.systemSettings.accessControl, data.subjects],
  );

  const [draft, setDraft] = useState<AccessControlConfig>(initialConfig);
  const [activeTab, setActiveTab] = useState<AccessSubTab>('overview');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Granular Learning Resources state (lazy-loaded once when user opens the tab or cached in-memory)
  const [allResources, setAllResources] = useState<LearningResourceRecord[]>([]);
  const [resourcesLoaded, setResourcesLoaded] = useState(false);
  const [resSubjectFilter, setResSubjectFilter] = useState<string>('all');
  const [resCategoryFilter, setResCategoryFilter] = useState<'all' | LearningResourceCategory>('all');
  const [resSearch, setResSearch] = useState('');

  // Sync draft when cloud settings arrive/update externally
  useEffect(() => {
    setDraft(initialConfig);
  }, [initialConfig]);

  // Load learning resources list only when Admin visits the Learning Resources sub-tab (quota-safe 10-min cache)
  useEffect(() => {
    if (activeTab !== 'learning_resources') return;
    const unsub = subscribeAllLearningResourcesForAdmin(
      (items) => {
        setAllResources(items.filter((r) => r.status !== 'archived'));
        setResourcesLoaded(true);
      },
      () => {
        setResourcesLoaded(true);
      },
    );
    return unsub;
  }, [activeTab]);

  const isDirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(initialConfig),
    [draft, initialConfig],
  );

  const allSubjectIds = useMemo(() => data.subjects.map((s) => s.id), [data.subjects]);
  const subjectNameById = useMemo(
    () => Object.fromEntries(data.subjects.map((s) => [s.id, s.name])),
    [data.subjects],
  );

  const kingdomFeatures = useMemo(
    () => APP_FEATURE_DEFINITIONS.filter((f) => f.group === 'kingdom_learning'),
    [],
  );
  const worldHubFeatures = useMemo(
    () => APP_FEATURE_DEFINITIONS.filter((f) => f.group === 'world_hubs'),
    [],
  );

  const stats = useMemo(() => {
    const hiddenKingdomSet = new Set(draft.hiddenKingdoms);
    const hiddenFeatureSet = new Set(draft.hiddenFeatures);

    const visibleKingdomIds = allSubjectIds.filter((id) => !hiddenKingdomSet.has(id));
    const visibleFeatureKeys = ALL_FEATURE_KEYS.filter((k) => !hiddenFeatureSet.has(k));

    const guestKingdoms = visibleKingdomIds.filter((id) =>
      draft.guestAllowedKingdoms.includes(id),
    ).length;
    const memberKingdoms = visibleKingdomIds.filter(
      (id) => !draft.memberDisabledKingdoms.includes(id),
    ).length;

    const guestFeatures = visibleFeatureKeys.filter((k) =>
      draft.guestAllowedFeatures.includes(k),
    ).length;
    const memberFeatures = visibleFeatureKeys.filter(
      (k) => !draft.memberDisabledFeatures.includes(k),
    ).length;

    const visibleMiniGames = ALL_LIVE_MINI_GAME_IDS.filter(
      (id) => !draft.hiddenMiniGames.includes(id),
    );
    const guestMiniGames = visibleMiniGames.filter((id) =>
      draft.guestAllowedMiniGames.includes(id),
    ).length;

    const visibleResCats = ALL_RESOURCE_CATEGORY_KEYS.filter(
      (c) => !draft.hiddenResourceCategories.includes(c),
    );
    const guestResCats = visibleResCats.filter((c) =>
      draft.guestAllowedResourceCategories.includes(c),
    ).length;

    return {
      totalKingdoms: allSubjectIds.length,
      totalFeatures: ALL_FEATURE_KEYS.length,
      guestKingdoms,
      memberKingdoms,
      hiddenKingdoms: allSubjectIds.filter((id) => hiddenKingdomSet.has(id)).length,
      guestFeatures,
      memberFeatures,
      hiddenFeatures: ALL_FEATURE_KEYS.filter((k) => hiddenFeatureSet.has(k)).length,
      guestMiniGames,
      totalMiniGames: ALL_LIVE_MINI_GAME_IDS.length,
      hiddenMiniGames: draft.hiddenMiniGames.length,
      guestResCats,
      totalResCats: ALL_RESOURCE_CATEGORY_KEYS.length,
      hiddenResItems: draft.hiddenResourceIds.length,
    };
  }, [allSubjectIds, draft]);

  const filteredResources = useMemo(() => {
    const q = resSearch.trim().toLowerCase();
    return allResources.filter((r) => {
      if (resSubjectFilter !== 'all' && r.subjectId !== resSubjectFilter) return false;
      if (resCategoryFilter !== 'all' && r.category !== resCategoryFilter) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.topicTitle.toLowerCase().includes(q) ||
        (r.lessonNumber > 0 && `bài ${r.lessonNumber}`.includes(q))
      );
    });
  }, [allResources, resCategoryFilter, resSearch, resSubjectFilter]);

  const updateDraft = (updater: (prev: AccessControlConfig) => AccessControlConfig) => {
    setSavedNotice(null);
    setDraft((prev) => updater(prev));
  };

  // --- Kingdoms & Features handlers ---
  const toggleGuestKingdom = (subjectId: string, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.guestAllowedKingdoms);
      if (allow) set.add(subjectId);
      else set.delete(subjectId);
      return { ...prev, guestAllowedKingdoms: Array.from(set) };
    });
  };

  const toggleMemberKingdom = (subjectId: string, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.memberDisabledKingdoms);
      if (allow) set.delete(subjectId);
      else set.add(subjectId);
      return { ...prev, memberDisabledKingdoms: Array.from(set) };
    });
  };

  const toggleHiddenKingdom = (subjectId: string) => {
    updateDraft((prev) => {
      const set = new Set(prev.hiddenKingdoms);
      if (set.has(subjectId)) set.delete(subjectId);
      else set.add(subjectId);
      return { ...prev, hiddenKingdoms: Array.from(set) };
    });
  };

  const toggleGuestFeature = (key: AppFeatureKey, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.guestAllowedFeatures);
      if (allow) set.add(key);
      else set.delete(key);
      return { ...prev, guestAllowedFeatures: Array.from(set) };
    });
  };

  const toggleMemberFeature = (key: AppFeatureKey, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.memberDisabledFeatures);
      if (allow) set.delete(key);
      else set.add(key);
      return { ...prev, memberDisabledFeatures: Array.from(set) };
    });
  };

  const toggleHiddenFeature = (key: AppFeatureKey) => {
    updateDraft((prev) => {
      const set = new Set(prev.hiddenFeatures);
      if (set.has(key)) set.delete(key);
      else set.add(key);
      return { ...prev, hiddenFeatures: Array.from(set) };
    });
  };

  // --- Learning Resource Categories handlers ---
  const toggleGuestResCat = (cat: LearningResourceCategory, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.guestAllowedResourceCategories);
      if (allow) set.add(cat);
      else set.delete(cat);
      return { ...prev, guestAllowedResourceCategories: Array.from(set) };
    });
  };

  const toggleMemberResCat = (cat: LearningResourceCategory, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.memberDisabledResourceCategories);
      if (allow) set.delete(cat);
      else set.add(cat);
      return { ...prev, memberDisabledResourceCategories: Array.from(set) };
    });
  };

  const toggleHiddenResCat = (cat: LearningResourceCategory) => {
    updateDraft((prev) => {
      const set = new Set(prev.hiddenResourceCategories);
      if (set.has(cat)) set.delete(cat);
      else set.add(cat);
      return { ...prev, hiddenResourceCategories: Array.from(set) };
    });
  };

  // --- Per-Subject Learning Resource Category Visibility handlers ---
  const toggleSubjectResCatVisible = (
    subjectId: string,
    cat: LearningResourceCategory,
    visible: boolean,
  ) => {
    updateDraft((prev) => {
      const nextMap = { ...prev.hiddenResourceCategoriesBySubject };
      const hiddenSet = new Set<LearningResourceCategory>(nextMap[subjectId] ?? []);
      if (visible) {
        hiddenSet.delete(cat);
      } else {
        hiddenSet.add(cat);
      }
      if (hiddenSet.size === 0) {
        delete nextMap[subjectId];
      } else {
        nextMap[subjectId] = Array.from(hiddenSet);
      }
      return { ...prev, hiddenResourceCategoriesBySubject: nextMap };
    });
  };

  const setSubjectAllResCatsVisible = (subjectId: string, visible: boolean) => {
    updateDraft((prev) => {
      const nextMap = { ...prev.hiddenResourceCategoriesBySubject };
      if (visible) {
        delete nextMap[subjectId];
      } else {
        nextMap[subjectId] = [...ALL_RESOURCE_CATEGORY_KEYS];
      }
      return { ...prev, hiddenResourceCategoriesBySubject: nextMap };
    });
  };

  const resetAllSubjectResCatsVisible = () => {
    updateDraft((prev) => ({
      ...prev,
      hiddenResourceCategoriesBySubject: {},
    }));
  };

  // --- Individual Learning Resource Item handlers ---
  const getCurrentGuestEligibleResourceIds = (cfg: AccessControlConfig): string[] => {
    return allResources
      .filter(
        (r) =>
          !cfg.hiddenResourceIds.includes(r.id) &&
          !isResourceCategoryHiddenForSubject(cfg, r.category, r.subjectId) &&
          cfg.guestAllowedResourceCategories.includes(r.category),
      )
      .map((r) => r.id);
  };

  const toggleGuestResourceItem = (resourceId: string, allow: boolean) => {
    updateDraft((prev) => {
      // Smart 1-click transition from 'all_in_allowed_categories' -> 'selected_only'
      const baseIds =
        prev.guestResourceAccessMode === 'all_in_allowed_categories'
          ? getCurrentGuestEligibleResourceIds(prev)
          : prev.guestAllowedResourceIds;
      const set = new Set(baseIds);
      if (allow) set.add(resourceId);
      else set.delete(resourceId);
      return {
        ...prev,
        guestResourceAccessMode: 'selected_only',
        guestAllowedResourceIds: Array.from(set).slice(0, 300),
      };
    });
  };

  const toggleMemberResourceItem = (resourceId: string, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.memberDisabledResourceIds);
      if (allow) set.delete(resourceId);
      else set.add(resourceId);
      return { ...prev, memberDisabledResourceIds: Array.from(set).slice(0, 300) };
    });
  };

  const toggleHiddenResourceItem = (resourceId: string) => {
    updateDraft((prev) => {
      const set = new Set(prev.hiddenResourceIds);
      if (set.has(resourceId)) set.delete(resourceId);
      else set.add(resourceId);
      return { ...prev, hiddenResourceIds: Array.from(set).slice(0, 300) };
    });
  };

  const bulkSetGuestFilteredResources = (allow: boolean) => {
    const filteredIds = filteredResources.map((r) => r.id);
    if (filteredIds.length === 0) return;
    updateDraft((prev) => {
      const baseIds =
        prev.guestResourceAccessMode === 'all_in_allowed_categories'
          ? getCurrentGuestEligibleResourceIds(prev)
          : prev.guestAllowedResourceIds;
      const set = new Set(baseIds);
      for (const id of filteredIds) {
        if (allow) set.add(id);
        else set.delete(id);
      }
      return {
        ...prev,
        guestResourceAccessMode: 'selected_only',
        guestAllowedResourceIds: Array.from(set).slice(0, 300),
      };
    });
  };

  const applyFirstTwoPerSubjectForGuests = () => {
    const grouped = new Map<string, LearningResourceRecord[]>();
    for (const r of allResources) {
      if (r.status !== 'published') continue;
      if (!draft.guestAllowedResourceCategories.includes(r.category)) continue;
      const key = `${r.subjectId}__${r.category}`;
      const list = grouped.get(key) ?? [];
      list.push(r);
      grouped.set(key, list);
    }
    const picked: string[] = [];
    for (const list of grouped.values()) {
      const sorted = [...list].sort(
        (a, b) => (a.lessonNumber || 0) - (b.lessonNumber || 0) || a.order - b.order,
      );
      for (const item of sorted.slice(0, 2)) {
        picked.push(item.id);
      }
    }
    updateDraft((prev) => ({
      ...prev,
      guestResourceAccessMode: 'selected_only',
      guestAllowedResourceIds: picked.slice(0, 300),
    }));
  };

  // --- Mini Games handlers ---
  const toggleGuestMiniGame = (templateId: string, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.guestAllowedMiniGames);
      if (allow) set.add(templateId);
      else set.delete(templateId);
      return { ...prev, guestAllowedMiniGames: Array.from(set) };
    });
  };

  const toggleMemberMiniGame = (templateId: string, allow: boolean) => {
    updateDraft((prev) => {
      const set = new Set(prev.memberDisabledMiniGames);
      if (allow) set.delete(templateId);
      else set.add(templateId);
      return { ...prev, memberDisabledMiniGames: Array.from(set) };
    });
  };

  const toggleHiddenMiniGame = (templateId: string) => {
    updateDraft((prev) => {
      const set = new Set(prev.hiddenMiniGames);
      if (set.has(templateId)) set.delete(templateId);
      else set.add(templateId);
      return { ...prev, hiddenMiniGames: Array.from(set) };
    });
  };

  const handleSave = () => {
    onUpdateCms(
      (prev) => ({
        ...prev,
        systemSettings: {
          ...prev.systemSettings,
          allowGuestPractice: draft.guestModeEnabled,
          accessControl: draft,
        },
      }),
      'Phân quyền & Ẩn/Hiện',
      'Cập nhật phân quyền chi tiết Khách / Thành viên và ẩn/hiện nội dung',
      `Khách: ${draft.guestModeEnabled ? 'Bật' : 'Tắt'} (${stats.guestKingdoms} môn, ${stats.guestFeatures} chức năng, ${stats.guestResCats}/3 loại học liệu, ${stats.guestMiniGames}/${stats.totalMiniGames} Mini Game) · Ẩn toàn hệ thống: ${stats.hiddenKingdoms} môn, ${stats.hiddenFeatures} chức năng`,
    );
    setSavedNotice(
      'Đã lưu phân quyền chi tiết & trạng thái ẩn/hiện lên Cloud Firestore. Mọi thiết bị học sinh và Khách sẽ áp dụng ngay.',
    );
  };

  const renderFeatureRows = (items: typeof APP_FEATURE_DEFINITIONS) =>
    items.map((feat) => {
      const isHidden = draft.hiddenFeatures.includes(feat.key);
      const guestAllowed = !isHidden && draft.guestAllowedFeatures.includes(feat.key);
      const memberAllowed = !isHidden && !draft.memberDisabledFeatures.includes(feat.key);
      const deepTab: AccessSubTab | null =
        feat.key === 'learning_resources'
          ? 'learning_resources'
          : feat.key === 'minigames'
            ? 'minigames'
            : null;

      return (
        <tr
          key={feat.key}
          className={`transition-colors ${
            isHidden ? 'bg-slate-50/90 opacity-75' : 'hover:bg-slate-50/70'
          }`}
        >
          <td className="py-3.5 px-4 align-middle">
            <div className="flex items-start gap-2.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={`text-sm font-semibold ${
                      isHidden ? 'text-slate-500 line-through' : 'text-slate-900'
                    }`}
                  >
                    {feat.label}
                  </p>
                  {isHidden && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[11px] font-bold">
                      <EyeOff className="w-3 h-3" />
                      Đang ẩn
                    </span>
                  )}
                  {deepTab && !isHidden && (
                    <button
                      type="button"
                      onClick={() => setActiveTab(deepTab)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 text-[11px] font-bold cursor-pointer transition-colors"
                    >
                      <span>Chọn chi tiết</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          </td>
          <td className="py-3.5 px-4 text-center align-middle">
            <div className="inline-flex flex-col items-center gap-1">
              <ToggleSwitch
                checked={guestAllowed}
                disabled={isHidden || !draft.guestModeEnabled}
                activeColor="sky"
                label={`Cho phép Khách dùng ${feat.label}`}
                onChange={(next) => toggleGuestFeature(feat.key, next)}
              />
              <span className="text-[11px] font-medium text-slate-500">
                {isHidden
                  ? 'Đang ẩn'
                  : !draft.guestModeEnabled
                    ? 'Khách đang tắt'
                    : guestAllowed
                      ? 'Được học'
                      : draft.showLockedItemsToGuests && memberAllowed
                        ? 'Hiện khóa'
                        : 'Ẩn với Khách'}
              </span>
            </div>
          </td>
          <td className="py-3.5 px-4 text-center align-middle">
            <div className="inline-flex flex-col items-center gap-1">
              <ToggleSwitch
                checked={memberAllowed}
                disabled={isHidden}
                activeColor="emerald"
                label={`Cho phép Thành viên dùng ${feat.label}`}
                onChange={(next) => toggleMemberFeature(feat.key, next)}
              />
              <span className="text-[11px] font-medium text-slate-500">
                {isHidden ? 'Đang ẩn' : memberAllowed ? 'Được học' : 'Đang khóa'}
              </span>
            </div>
          </td>
          <td className="py-3.5 px-4 text-right align-middle">
            <button
              type="button"
              onClick={() => toggleHiddenFeature(feat.key)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                isHidden
                  ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                  : 'border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-700'
              }`}
            >
              {isHidden ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Hiện lại</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Ẩn chức năng</span>
                </>
              )}
            </button>
          </td>
        </tr>
      );
    });

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-sky-600" />
            <h2 className="font-display text-lg font-bold text-slate-950">
              Phân quyền chi tiết (Khách / Thành viên) & Ẩn/Hiện nội dung
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Chọn quyền truy cập theo từng vương quốc, chức năng, từng loại và từng bài trong{' '}
            <strong>Học liệu trực quan</strong> (Bài học / Truyện tranh / Ô chữ) cũng như từng trò chơi trong{' '}
            <strong>Khu Trò chơi trí tuệ (Mini Games)</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('visitor_preview')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
              activeTab === 'visitor_preview'
                ? 'border-sky-600 bg-sky-50 text-sky-900'
                : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700'
            }`}
          >
            <Monitor className="w-4 h-4 text-sky-600" />
            <span>Xem màn hình vào web</span>
          </button>
          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setDraft(initialConfig);
                setSavedNotice(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Hoàn tác</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
              isDirty
                ? 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            <Save className="w-4 h-4" />
            <span>{isDirty ? 'Lưu thay đổi phân quyền' : 'Lưu cấu hình phân quyền'}</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-900 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* KPI Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Chế độ Khách (Học thử)</span>
            <Globe className="w-4 h-4 text-sky-600" />
          </div>
          <p
            className={`font-display text-xl font-bold mt-1.5 ${
              draft.guestModeEnabled ? 'text-sky-700' : 'text-slate-500'
            }`}
          >
            {draft.guestModeEnabled ? 'Đang mở cho Khách' : 'Đang tắt'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {draft.guestModeEnabled
              ? draft.showLockedItemsToGuests
                ? 'Hiển thị thẻ khóa cho phần thành viên'
                : 'Chỉ hiện các phần Khách được học'
              : 'Bắt buộc đăng nhập & được duyệt'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Vương quốc & Chức năng (Khách)</span>
            <Users className="w-4 h-4 text-sky-600" />
          </div>
          <p className="font-mono text-xl font-bold text-slate-950 tabular-nums mt-1.5">
            {stats.guestKingdoms}/{stats.totalKingdoms} môn · {stats.guestFeatures}/{stats.totalFeatures} phần
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Thành viên: {stats.memberKingdoms}/{stats.totalKingdoms} môn · {stats.memberFeatures}/{stats.totalFeatures} phần
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Học liệu trực quan (Khách)</span>
            <BookMarked className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="font-mono text-xl font-bold text-indigo-700 tabular-nums mt-1.5">
            {stats.guestResCats}/{stats.totalResCats} loại ·{' '}
            {draft.guestResourceAccessMode === 'selected_only'
              ? `${draft.guestAllowedResourceIds.length} bài`
              : 'Tất cả bài'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {draft.guestResourceAccessMode === 'selected_only'
              ? 'Đang giới hạn theo danh sách bài đã chọn'
              : 'Mở toàn bộ bài thuộc loại cho phép'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Mini Games & Ẩn toàn hệ thống</span>
            <Gamepad2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="font-mono text-xl font-bold text-emerald-700 tabular-nums mt-1.5">
            {stats.guestMiniGames}/{stats.totalMiniGames} game (Khách)
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Đang ẩn: {stats.hiddenKingdoms} môn · {stats.hiddenFeatures} chức năng · {stats.hiddenMiniGames} game
          </p>
        </div>
      </div>

      {/* Sub-Section Navigation Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-1.5 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            activeTab === 'overview'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>1. Vương quốc & Chức năng</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('learning_resources')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            activeTab === 'learning_resources'
              ? 'bg-sky-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>2. Chi tiết Học liệu trực quan (Bài học / Truyện / Ô chữ)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('minigames')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            activeTab === 'minigames'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          <span>3. Chi tiết Khu Trò chơi trí tuệ ({LIVE_MINI_GAME_TEMPLATES.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('visitor_preview')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            activeTab === 'visitor_preview'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Monitor className="w-4 h-4" />
          <span>4. Xem trước màn hình vào web (Bật / Tắt Khách)</span>
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: OVERVIEW (GUEST MODE + KINGDOMS + 11 FEATURES)             */}
      {/* ================================================================= */}
      {activeTab === 'overview' && (
        <>
          {/* Card 1: Guest Mode Global Controls */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-sky-600" />
              <h3 className="font-display text-base font-bold text-slate-900">
                1. Thiết lập chế độ Khách (Chưa đăng ký tài khoản)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    Cho phép Khách vào thẳng Trang chủ học thử
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Khi <strong>BẬT</strong>, người mới mở website sẽ vào thẳng Trang chủ học thử với
                    đầy đủ chức năng như thành viên; các phần chưa mở cho Khách sẽ bị khóa và gợi ý
                    đăng ký khi bấm vào. Khi <strong>TẮT</strong>, người mới mở website phải đăng
                    nhập tài khoản đã được duyệt.
                  </p>
                </div>
                <ToggleSwitch
                  checked={draft.guestModeEnabled}
                  activeColor="sky"
                  label="Bật chế độ Khách vào học thử"
                  onChange={(next) =>
                    updateDraft((prev) => ({ ...prev, guestModeEnabled: next }))
                  }
                />
              </div>

              <div
                className={`rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex items-center justify-between gap-4 transition-opacity ${
                  draft.guestModeEnabled ? '' : 'opacity-60'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-600" />
                    <span>Hiển thị thẻ khóa cho phần Thành viên</span>
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Khi bật, Khách thấy đầy đủ các chức năng/vương quốc như thành viên, những phần
                    chưa được phép học sẽ có biểu tượng khóa — bấm vào sẽ thông báo dành cho thành
                    viên và mở Form đăng ký nếu đồng ý.
                  </p>
                </div>
                <ToggleSwitch
                  checked={draft.showLockedItemsToGuests}
                  disabled={!draft.guestModeEnabled}
                  activeColor="amber"
                  label="Hiển thị thẻ khóa cho Khách"
                  onChange={(next) =>
                    updateDraft((prev) => ({ ...prev, showLockedItemsToGuests: next }))
                  }
                />
              </div>
            </div>
          </div>

          {/* Card 2: Kingdoms (Subjects) Matrix */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  2. Vương quốc học (Môn học) — Phân quyền & Ẩn/Hiện ({data.subjects.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Chọn từng vương quốc Khách hoặc Thành viên được phép vào học, hoặc nhấn{' '}
                  <strong>Ẩn vương quốc</strong> để ẩn hoàn toàn khỏi Bản đồ Thế giới và Kho môn học.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedKingdoms: DEFAULT_GUEST_STARTER_KINGDOMS.filter((id) =>
                        allSubjectIds.includes(id),
                      ),
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                >
                  Khách: Gợi ý (Toán & TV)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedKingdoms: [...allSubjectIds],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Khách: Mở hết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedKingdoms: [],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Khách: Tắt hết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      memberDisabledKingdoms: [],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer"
                >
                  Thành viên: Mở hết
                </button>
                {draft.hiddenKingdoms.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        hiddenKingdoms: [],
                      }))
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
                  >
                    Hiện lại tất cả ({draft.hiddenKingdoms.length})
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Vương quốc / Môn học</th>
                    <th className="py-3 px-4 text-center w-36">Khách (Học thử)</th>
                    <th className="py-3 px-4 text-center w-44">Thành viên đã đăng ký</th>
                    <th className="py-3 px-4 text-right w-40">Ẩn / Hiện hệ thống</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {data.subjects.map((subj) => {
                    const isHidden = draft.hiddenKingdoms.includes(subj.id);
                    const guestAllowed = !isHidden && draft.guestAllowedKingdoms.includes(subj.id);
                    const memberAllowed =
                      !isHidden && !draft.memberDisabledKingdoms.includes(subj.id);

                    return (
                      <tr
                        key={subj.id}
                        className={`transition-colors ${
                          isHidden ? 'bg-slate-50/90 opacity-75' : 'hover:bg-slate-50/70'
                        }`}
                      >
                        <td className="py-3.5 px-4 align-middle">
                          <div className="flex items-center gap-3">
                            <span
                              className="w-3 h-3 rounded-full shrink-0"
                              style={{ backgroundColor: subj.accentHex }}
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p
                                  className={`text-sm font-bold ${
                                    isHidden ? 'text-slate-500 line-through' : 'text-slate-900'
                                  }`}
                                >
                                  {subj.islandName}
                                </p>
                                <span className="text-xs font-medium text-slate-500">
                                  ({subj.name})
                                </span>
                                {isHidden && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[11px] font-bold">
                                    <EyeOff className="w-3 h-3" />
                                    Đang ẩn
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 truncate max-w-md mt-0.5">
                                {subj.tagline}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-center align-middle">
                          <div className="inline-flex flex-col items-center gap-1">
                            <ToggleSwitch
                              checked={guestAllowed}
                              disabled={isHidden || !draft.guestModeEnabled}
                              activeColor="sky"
                              label={`Cho phép Khách học ${subj.name}`}
                              onChange={(next) => toggleGuestKingdom(subj.id, next)}
                            />
                            <span className="text-[11px] font-medium text-slate-500">
                              {isHidden
                                ? 'Đang ẩn'
                                : !draft.guestModeEnabled
                                  ? 'Khách đang tắt'
                                  : guestAllowed
                                    ? 'Được học'
                                    : draft.showLockedItemsToGuests && memberAllowed
                                      ? 'Hiện khóa'
                                      : 'Ẩn với Khách'}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-center align-middle">
                          <div className="inline-flex flex-col items-center gap-1">
                            <ToggleSwitch
                              checked={memberAllowed}
                              disabled={isHidden}
                              activeColor="emerald"
                              label={`Cho phép Thành viên học ${subj.name}`}
                              onChange={(next) => toggleMemberKingdom(subj.id, next)}
                            />
                            <span className="text-[11px] font-medium text-slate-500">
                              {isHidden ? 'Đang ẩn' : memberAllowed ? 'Được học' : 'Đang khóa'}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right align-middle">
                          <button
                            type="button"
                            onClick={() => toggleHiddenKingdom(subj.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                              isHidden
                                ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                                : 'border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-700'
                            }`}
                          >
                            {isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Hiện lại</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Ẩn vương quốc</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card 3: Features Matrix */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  3. Chức năng & Phần học — Phân quyền & Ẩn/Hiện ({APP_FEATURE_DEFINITIONS.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bật/tắt quyền truy cập từng phần học riêng cho <strong>Khách</strong> và{' '}
                  <strong>Thành viên đã đăng ký</strong>, hoặc bấm <strong>Chọn chi tiết</strong> ở Học liệu trực quan / Mini Games.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedFeatures: [...DEFAULT_GUEST_STARTER_FEATURES],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Khách: Gợi ý học thử</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedFeatures: [...ALL_FEATURE_KEYS],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Khách: Mở hết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedFeatures: [],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Khách: Tắt hết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      memberDisabledFeatures: [],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer"
                >
                  Thành viên: Mở hết
                </button>
                {draft.hiddenFeatures.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        hiddenFeatures: [],
                      }))
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
                  >
                    Hiện lại tất cả ({draft.hiddenFeatures.length})
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Chức năng & Phần học</th>
                    <th className="py-3 px-4 text-center w-36">Khách (Học thử)</th>
                    <th className="py-3 px-4 text-center w-44">Thành viên đã đăng ký</th>
                    <th className="py-3 px-4 text-right w-40">Ẩn / Hiện hệ thống</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="bg-slate-100/80">
                    <td
                      colSpan={4}
                      className="py-2 px-4 text-xs font-bold text-slate-700 uppercase tracking-wide"
                    >
                      Lộ trình học trong từng Vương quốc ({kingdomFeatures.length})
                    </td>
                  </tr>
                  {renderFeatureRows(kingdomFeatures)}

                  <tr className="bg-slate-100/80">
                    <td
                      colSpan={4}
                      className="py-2 px-4 text-xs font-bold text-slate-700 uppercase tracking-wide"
                    >
                      Khu vực chung trên Bản đồ Thế giới ({worldHubFeatures.length})
                    </td>
                  </tr>
                  {renderFeatureRows(worldHubFeatures)}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ================================================================= */}
      {/* TAB 2: GRANULAR LEARNING RESOURCES (CATEGORIES + PER-ITEM LIST)   */}
      {/* ================================================================= */}
      {activeTab === 'learning_resources' && (
        <div className="space-y-6">
          {draft.hiddenFeatures.includes('learning_resources') && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-900 flex flex-wrap items-center justify-between gap-2">
              <span>
                Lưu ý: Chức năng <strong>Học liệu trực quan</strong> hiện đang bị <strong>Ẩn toàn hệ thống</strong> ở Tab 1. Bật hiện lại để áp dụng phân quyền chi tiết bên dưới.
              </span>
              <button
                type="button"
                onClick={() => toggleHiddenFeature('learning_resources')}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                Hiện lại Học liệu trực quan
              </button>
            </div>
          )}

          {/* Part A: 4 Categories (Bài học lý thuyết / Truyện tranh / Video bài giảng / Game Ô chữ) */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  A. Phân quyền theo 4 loại Học liệu trực quan
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Ví dụ: Cho Khách chỉ xem <strong>Bài học lý thuyết</strong>, <strong>Video bài giảng</strong>,{' '}
                  <strong>Truyện tranh</strong> hoặc chỉ chơi <strong>Game Ô chữ</strong>, trong khi Thành viên xem đủ cả 4.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedResourceCategories: ['heyzine_lesson'],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                >
                  Khách: Chỉ Bài học
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedResourceCategories: ['video_lesson'],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-violet-200 bg-violet-50 hover:bg-violet-100 text-violet-800 text-xs font-semibold cursor-pointer"
                >
                  Khách: Chỉ Video
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedResourceCategories: ['heyzine_comic'],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-semibold cursor-pointer"
                >
                  Khách: Chỉ Truyện tranh
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedResourceCategories: ['crossword'],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold cursor-pointer"
                >
                  Khách: Chỉ Ô chữ
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedResourceCategories: [...ALL_RESOURCE_CATEGORY_KEYS],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Khách: Mở cả 4
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Loại học liệu</th>
                    <th className="py-3 px-4 text-center w-36">Khách (Học thử)</th>
                    <th className="py-3 px-4 text-center w-44">Thành viên đã đăng ký</th>
                    <th className="py-3 px-4 text-right w-40">Ẩn / Hiện hệ thống</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {LEARNING_RESOURCE_CATEGORY_DEFS.map((cat) => {
                    const meta = CATEGORY_BADGE_STYLE[cat.key];
                    const Icon = meta.Icon;
                    const isHidden = draft.hiddenResourceCategories.includes(cat.key);
                    const parentGuestOn =
                      draft.guestModeEnabled &&
                      draft.guestAllowedFeatures.includes('learning_resources');
                    const guestAllowed =
                      !isHidden && draft.guestAllowedResourceCategories.includes(cat.key);
                    const memberAllowed =
                      !isHidden && !draft.memberDisabledResourceCategories.includes(cat.key);

                    return (
                      <tr
                        key={cat.key}
                        className={isHidden ? 'bg-slate-50/90 opacity-75' : 'hover:bg-slate-50/70'}
                      >
                        <td className="py-3.5 px-4 align-middle">
                          <div className="flex items-start gap-3">
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${meta.badgeClass}`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <p
                                  className={`text-sm font-bold ${
                                    isHidden ? 'text-slate-500 line-through' : 'text-slate-900'
                                  }`}
                                >
                                  {cat.label}
                                </p>
                                {isHidden && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[11px] font-bold">
                                    <EyeOff className="w-3 h-3" />
                                    Đang ẩn
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">{cat.description}</p>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-center align-middle">
                          <div className="inline-flex flex-col items-center gap-1">
                            <ToggleSwitch
                              checked={guestAllowed}
                              disabled={isHidden || !parentGuestOn}
                              activeColor="sky"
                              label={`Cho phép Khách xem ${cat.label}`}
                              onChange={(next) => toggleGuestResCat(cat.key, next)}
                            />
                            <span className="text-[11px] font-medium text-slate-500">
                              {isHidden
                                ? 'Đang ẩn'
                                : !parentGuestOn
                                  ? 'Học liệu Khách tắt'
                                  : guestAllowed
                                    ? 'Được xem'
                                    : draft.showLockedItemsToGuests && memberAllowed
                                      ? 'Hiện khóa'
                                      : 'Ẩn với Khách'}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-center align-middle">
                          <div className="inline-flex flex-col items-center gap-1">
                            <ToggleSwitch
                              checked={memberAllowed}
                              disabled={isHidden}
                              activeColor="emerald"
                              label={`Cho phép Thành viên xem ${cat.label}`}
                              onChange={(next) => toggleMemberResCat(cat.key, next)}
                            />
                            <span className="text-[11px] font-medium text-slate-500">
                              {isHidden ? 'Đang ẩn' : memberAllowed ? 'Được xem' : 'Đang khóa'}
                            </span>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-right align-middle">
                          <button
                            type="button"
                            onClick={() => toggleHiddenResCat(cat.key)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                              isHidden
                                ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                                : 'border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-700'
                            }`}
                          >
                            {isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Hiện lại</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Ẩn loại này</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Part B: Per-Subject visibility of categories inside Học liệu trực quan */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  B. Chọn nội dung hiển thị trong khu Học liệu trực quan theo từng Môn học
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tùy chỉnh riêng cho từng môn (ví dụ: Toán Violympic chỉ bật{' '}
                  <strong>Video bài giảng</strong> và <strong>Bài học lý thuyết</strong>, ẩn{' '}
                  <strong>Truyện tranh</strong> / <strong>Ô chữ</strong>). Nếu tắt cả 4 mục của 1 môn, thẻ Học liệu trực quan sẽ tự động ẩn ở môn đó.
                </p>
              </div>

              {Object.keys(draft.hiddenResourceCategoriesBySubject).length > 0 && (
                <button
                  type="button"
                  onClick={resetAllSubjectResCatsVisible}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer self-start lg:self-auto whitespace-nowrap"
                >
                  Hiện đủ 4 loại cho mọi môn
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4 min-w-[190px]">Môn học / Vương quốc</th>
                    {LEARNING_RESOURCE_CATEGORY_DEFS.map((cat) => {
                      const meta = CATEGORY_BADGE_STYLE[cat.key];
                      const Icon = meta.Icon;
                      return (
                        <th key={cat.key} className="py-3 px-3 text-center whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className={`w-5 h-5 rounded-md inline-flex items-center justify-center ${meta.badgeClass}`}
                            >
                              <Icon className="w-3 h-3" />
                            </span>
                            <span>{meta.label}</span>
                          </span>
                        </th>
                      );
                    })}
                    <th className="py-3 px-4 text-right whitespace-nowrap w-36">Thao tác nhanh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {data.subjects.map((subj) => {
                    const isKingdomHidden = draft.hiddenKingdoms.includes(subj.id);
                    const subjectHiddenCats =
                      draft.hiddenResourceCategoriesBySubject[subj.id] ?? [];
                    const visibleCount = LEARNING_RESOURCE_CATEGORY_DEFS.filter(
                      (cat) =>
                        !draft.hiddenResourceCategories.includes(cat.key) &&
                        !subjectHiddenCats.includes(cat.key),
                    ).length;
                    const allEnabledForSubj = subjectHiddenCats.length === 0;

                    return (
                      <tr
                        key={subj.id}
                        className={
                          isKingdomHidden
                            ? 'bg-slate-50/80 opacity-65'
                            : 'hover:bg-slate-50/70'
                        }
                      >
                        <td className="py-3 px-4 align-middle">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-slate-900">{subj.name}</span>
                              {isKingdomHidden && (
                                <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-bold">
                                  Môn đang ẩn
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] font-medium text-slate-500 tabular-nums">
                              {visibleCount === 0
                                ? 'Đang ẩn khu Học liệu ở môn này'
                                : `Đang hiện ${visibleCount}/${LEARNING_RESOURCE_CATEGORY_DEFS.length} loại`}
                            </p>
                          </div>
                        </td>

                        {LEARNING_RESOURCE_CATEGORY_DEFS.map((cat) => {
                          const globallyHidden = draft.hiddenResourceCategories.includes(cat.key);
                          const isChecked =
                            !globallyHidden && !subjectHiddenCats.includes(cat.key);
                          return (
                            <td key={cat.key} className="py-3 px-3 text-center align-middle">
                              <div className="inline-flex flex-col items-center gap-0.5">
                                <ToggleSwitch
                                  checked={isChecked}
                                  disabled={globallyHidden}
                                  activeColor="emerald"
                                  label={`Hiển thị ${cat.label} trong môn ${subj.name}`}
                                  onChange={(next) =>
                                    toggleSubjectResCatVisible(subj.id, cat.key, next)
                                  }
                                />
                                {globallyHidden && (
                                  <span className="text-[10px] text-rose-600 font-medium">
                                    Ẩn chung
                                  </span>
                                )}
                              </div>
                            </td>
                          );
                        })}

                        <td className="py-3 px-4 text-right align-middle">
                          <button
                            type="button"
                            onClick={() =>
                              setSubjectAllResCatsVisible(subj.id, !allEnabledForSubj)
                            }
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                              allEnabledForSubj
                                ? 'border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-700'
                                : 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {allEnabledForSubj ? 'Tắt tất cả' : 'Bật tất cả'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Part C: Granular per-item permissions for individual lessons / videos / comics / crosswords */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    C. Phân quyền chi tiết từng Bài học / Video / Truyện tranh / Ô chữ ({allResources.length})
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Chọn chính xác từng mục cụ thể Khách được học thử, khóa riêng với Thành viên, hoặc ẩn khỏi cả hai nhóm.
                  </p>
                </div>

                {/* Guest Resource Access Mode Switcher */}
                <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 self-start">
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        guestResourceAccessMode: 'all_in_allowed_categories',
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      draft.guestResourceAccessMode === 'all_in_allowed_categories'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Khách: Tất cả bài theo loại
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        guestResourceAccessMode: 'selected_only',
                      }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      draft.guestResourceAccessMode === 'selected_only'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Khách: Chỉ bài được chọn ({draft.guestAllowedResourceIds.length})
                  </button>
                </div>
              </div>

              {/* Filter & Bulk Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[260px]">
                  <div className="relative flex-1 min-w-[180px] max-w-xs">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={resSearch}
                      onChange={(e) => setResSearch(e.target.value)}
                      placeholder="Tìm tên bài học, truyện, ô chữ..."
                      className="w-full pl-8 pr-7 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-500"
                    />
                    {resSearch && (
                      <button
                        type="button"
                        onClick={() => setResSearch('')}
                        aria-label="Xóa tìm kiếm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <select
                    value={resSubjectFilter}
                    onChange={(e) => setResSubjectFilter(e.target.value)}
                    aria-label="Lọc theo môn học"
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700"
                  >
                    <option value="all">Tất cả môn học</option>
                    {data.subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={resCategoryFilter}
                    onChange={(e) =>
                      setResCategoryFilter(e.target.value as 'all' | LearningResourceCategory)
                    }
                    aria-label="Lọc theo loại học liệu"
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700"
                  >
                    <option value="all">Mọi loại học liệu</option>
                    {LEARNING_RESOURCE_CATEGORY_DEFS.map((c) => (
                      <option key={c.key} value={c.key}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={applyFirstTwoPerSubjectForGuests}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Khách: 2 bài đầu mỗi môn</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => bulkSetGuestFilteredResources(true)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Khách: Bật ({filteredResources.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => bulkSetGuestFilteredResources(false)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Khách: Tắt ({filteredResources.length})
                  </button>
                  {draft.memberDisabledResourceIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((prev) => ({ ...prev, memberDisabledResourceIds: [] }))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer"
                    >
                      Thành viên: Mở hết
                    </button>
                  )}
                </div>
              </div>
            </div>

            {!resourcesLoaded ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Đang tải danh sách Học liệu trực quan từ Cloud...
              </div>
            ) : filteredResources.length === 0 ? (
              <div className="p-8 text-center space-y-1.5">
                <p className="text-sm font-bold text-slate-800">
                  {allResources.length === 0
                    ? 'Chưa có bài học trực quan, truyện tranh hay game ô chữ nào trong kho.'
                    : 'Không tìm thấy bài học phù hợp với bộ lọc hiện tại.'}
                </p>
                <p className="text-xs text-slate-500">
                  {allResources.length === 0
                    ? 'Hãy thêm học liệu ở mục Học liệu & Game Ô chữ trong thanh bên quản trị.'
                    : 'Thử xóa từ khóa tìm kiếm hoặc chọn "Tất cả môn học".'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">Bài học / Video / Truyện tranh / Ô chữ</th>
                      <th className="py-3 px-4 text-center w-36">Khách (Học thử)</th>
                      <th className="py-3 px-4 text-center w-44">Thành viên đã đăng ký</th>
                      <th className="py-3 px-4 text-right w-36">Ẩn / Hiện</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredResources.map((res) => {
                      const catMeta = CATEGORY_BADGE_STYLE[res.category];
                      const CatIcon = catMeta.Icon;
                      const displayTitle =
                        res.category === 'crossword'
                          ? cleanCrosswordDisplayTitle(res.title)
                          : res.title;
                      const isItemHidden = draft.hiddenResourceIds.includes(res.id);
                      const isCatHidden = isResourceCategoryHiddenForSubject(
                        draft,
                        res.category,
                        res.subjectId,
                      );
                      const isHidden = isItemHidden || isCatHidden;

                      const parentGuestAllowed =
                        draft.guestModeEnabled &&
                        draft.guestAllowedFeatures.includes('learning_resources') &&
                        draft.guestAllowedResourceCategories.includes(res.category) &&
                        !isHidden;

                      const guestChecked =
                        !isHidden &&
                        (draft.guestResourceAccessMode === 'all_in_allowed_categories'
                          ? draft.guestAllowedResourceCategories.includes(res.category)
                          : draft.guestAllowedResourceIds.includes(res.id));

                      const memberAllowed =
                        !isHidden &&
                        !draft.memberDisabledResourceCategories.includes(res.category) &&
                        !draft.memberDisabledResourceIds.includes(res.id);

                      return (
                        <tr
                          key={res.id}
                          className={`transition-colors ${
                            isHidden ? 'bg-slate-50/90 opacity-75' : 'hover:bg-slate-50/70'
                          }`}
                        >
                          <td className="py-3 px-4 align-middle">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold ${catMeta.badgeClass}`}
                                >
                                  <CatIcon className="w-3 h-3" />
                                  {catMeta.label}
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                                  {subjectNameById[res.subjectId] ?? res.subjectId}
                                </span>
                                {res.status === 'draft' && (
                                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[11px] font-bold">
                                    Nháp
                                  </span>
                                )}
                                {isHidden && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[11px] font-bold">
                                    <EyeOff className="w-3 h-3" />
                                    {isCatHidden ? 'Loại đang ẩn' : 'Đang ẩn'}
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-sm font-semibold ${
                                  isHidden ? 'text-slate-500 line-through' : 'text-slate-900'
                                }`}
                              >
                                {displayTitle}
                              </p>
                              <p className="text-xs text-slate-500">
                                {res.lessonNumber > 0 ? `Bài ${res.lessonNumber} · ` : ''}
                                {res.topicTitle}
                              </p>
                            </div>
                          </td>

                          <td className="py-3 px-4 text-center align-middle">
                            <div className="inline-flex flex-col items-center gap-1">
                              <ToggleSwitch
                                checked={guestChecked && parentGuestAllowed}
                                disabled={!parentGuestAllowed}
                                activeColor="sky"
                                label={`Cho phép Khách học ${displayTitle}`}
                                onChange={(next) => toggleGuestResourceItem(res.id, next)}
                              />
                              <span className="text-[11px] font-medium text-slate-500">
                                {isHidden
                                  ? 'Đang ẩn'
                                  : !parentGuestAllowed
                                    ? 'Loại/Khách tắt'
                                    : guestChecked
                                      ? 'Được học'
                                      : draft.showLockedItemsToGuests && memberAllowed
                                        ? 'Hiện khóa'
                                        : 'Ẩn với Khách'}
                              </span>
                            </div>
                          </td>

                          <td className="py-3 px-4 text-center align-middle">
                            <div className="inline-flex flex-col items-center gap-1">
                              <ToggleSwitch
                                checked={memberAllowed}
                                disabled={
                                  isHidden ||
                                  draft.memberDisabledResourceCategories.includes(res.category)
                                }
                                activeColor="emerald"
                                label={`Cho phép Thành viên học ${displayTitle}`}
                                onChange={(next) => toggleMemberResourceItem(res.id, next)}
                              />
                              <span className="text-[11px] font-medium text-slate-500">
                                {isHidden ? 'Đang ẩn' : memberAllowed ? 'Được học' : 'Đang khóa'}
                              </span>
                            </div>
                          </td>

                          <td className="py-3 px-4 text-right align-middle">
                            <button
                              type="button"
                              onClick={() => toggleHiddenResourceItem(res.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                                isItemHidden
                                  ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                                  : 'border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-700'
                              }`}
                            >
                              {isItemHidden ? (
                                <>
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Hiện lại</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>Ẩn bài</span>
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: GRANULAR MINI GAMES PER-GAME PERMISSIONS                   */}
      {/* ================================================================= */}
      {activeTab === 'minigames' && (
        <div className="space-y-4">
          {draft.hiddenFeatures.includes('minigames') && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-900 flex flex-wrap items-center justify-between gap-2">
              <span>
                Lưu ý: <strong>Khu Trò chơi trí tuệ (Mini Games)</strong> hiện đang bị <strong>Ẩn toàn hệ thống</strong> ở Tab 1. Bật hiện lại để áp dụng phân quyền từng trò chơi.
              </span>
              <button
                type="button"
                onClick={() => toggleHiddenFeature('minigames')}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                Hiện lại Mini Games
              </button>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Phân quyền chi tiết từng Trò chơi trong Khu Trò chơi trí tuệ ({LIVE_MINI_GAME_TEMPLATES.length})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Chọn trò chơi cụ thể nào <strong>Khách</strong> được chơi thử, trò chơi nào dành riêng cho{' '}
                  <strong>Thành viên đã đăng ký</strong>, hoặc <strong>ẩn trò chơi</strong> khỏi toàn bộ ứng dụng.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedMiniGames: [...ALL_LIVE_MINI_GAME_IDS],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                >
                  Khách: Mở hết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      guestAllowedMiniGames: [],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Khách: Tắt hết
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((prev) => ({
                      ...prev,
                      memberDisabledMiniGames: [],
                    }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer"
                >
                  Thành viên: Mở hết
                </button>
                {draft.hiddenMiniGames.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((prev) => ({
                        ...prev,
                        hiddenMiniGames: [],
                      }))
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
                  >
                    Hiện lại tất cả ({draft.hiddenMiniGames.length})
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Trò chơi trí tuệ</th>
                    <th className="py-3 px-4 text-center w-36">Khách (Học thử)</th>
                    <th className="py-3 px-4 text-center w-44">Thành viên đã đăng ký</th>
                    <th className="py-3 px-4 text-right w-40">Ẩn / Hiện hệ thống</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {LIVE_MINI_GAME_TEMPLATES.map((tpl) => {
                    const isHidden = draft.hiddenMiniGames.includes(tpl.gameTemplateId);
                    const parentGuestOn =
                      draft.guestModeEnabled && draft.guestAllowedFeatures.includes('minigames');
                    const guestAllowed =
                      !isHidden && draft.guestAllowedMiniGames.includes(tpl.gameTemplateId);
                    const memberAllowed =
                      !isHidden && !draft.memberDisabledMiniGames.includes(tpl.gameTemplateId);

                    return (
                      <tr
                        key={tpl.gameTemplateId}
                        className={`transition-colors ${
                          isHidden ? 'bg-slate-50/90 opacity-75' : 'hover:bg-slate-50/70'
                        }`}
                      >
                        <td className="py-4 px-4 align-middle">
                          <div className="flex items-center gap-3">
                            <span
                              className="w-9 h-9 rounded-xl text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0 shadow-xs"
                              style={{ backgroundColor: tpl.visualTheme.accentColor }}
                            >
                              0{tpl.orderNumber}
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p
                                  className={`text-sm font-bold ${
                                    isHidden ? 'text-slate-500 line-through' : 'text-slate-900'
                                  }`}
                                >
                                  {tpl.name}
                                </p>
                                {isHidden && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[11px] font-bold">
                                    <EyeOff className="w-3 h-3" />
                                    Đang ẩn
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                                {tpl.tagline}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-4 text-center align-middle">
                          <div className="inline-flex flex-col items-center gap-1">
                            <ToggleSwitch
                              checked={guestAllowed}
                              disabled={isHidden || !parentGuestOn}
                              activeColor="sky"
                              label={`Cho phép Khách chơi ${tpl.name}`}
                              onChange={(next) => toggleGuestMiniGame(tpl.gameTemplateId, next)}
                            />
                            <span className="text-[11px] font-medium text-slate-500">
                              {isHidden
                                ? 'Đang ẩn'
                                : !parentGuestOn
                                  ? 'Mini Game Khách tắt'
                                  : guestAllowed
                                    ? 'Được chơi'
                                    : draft.showLockedItemsToGuests && memberAllowed
                                      ? 'Hiện khóa'
                                      : 'Ẩn với Khách'}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-4 text-center align-middle">
                          <div className="inline-flex flex-col items-center gap-1">
                            <ToggleSwitch
                              checked={memberAllowed}
                              disabled={isHidden}
                              activeColor="emerald"
                              label={`Cho phép Thành viên chơi ${tpl.name}`}
                              onChange={(next) => toggleMemberMiniGame(tpl.gameTemplateId, next)}
                            />
                            <span className="text-[11px] font-medium text-slate-500">
                              {isHidden ? 'Đang ẩn' : memberAllowed ? 'Được chơi' : 'Đang khóa'}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-4 text-right align-middle">
                          <button
                            type="button"
                            onClick={() => toggleHiddenMiniGame(tpl.gameTemplateId)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                              isHidden
                                ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800'
                                : 'border-slate-300 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-slate-700'
                            }`}
                          >
                            {isHidden ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Hiện lại</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Ẩn trò chơi</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-sky-600 shrink-0" />
            <span>
              <strong>Gợi ý:</strong> Bạn cũng có thể phân quyền riêng <strong>Game Ô chữ</strong> theo từng bài học ở tab{' '}
              <button
                type="button"
                onClick={() => setActiveTab('learning_resources')}
                className="font-bold text-sky-700 hover:underline cursor-pointer"
              >
                2. Chi tiết Học liệu trực quan
              </button>
              .
            </span>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: LIVE INTERACTIVE ENTRY SCREEN PREVIEW (GUEST ON / GUEST OFF)   */}
      {/* ===================================================================== */}
      {activeTab === 'visitor_preview' && (
        <AdminVisitorScreenPreview
          draft={draft}
          subjects={data.subjects}
          onEnableShowLocked={() =>
            setDraft((prev) => ({ ...prev, showLockedItemsToGuests: true }))
          }
        />
      )}

      {/* Bottom Save Bar when unsaved changes exist */}
      {isDirty && (
        <div className="sticky bottom-4 z-20 rounded-xl bg-slate-900 text-white px-5 py-3.5 shadow-lg flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium">
            Bạn có thay đổi phân quyền chi tiết & ẩn/hiện chưa lưu lên Cloud Firestore.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDraft(initialConfig)}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
            >
              Hủy thay đổi
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Lưu ngay</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
