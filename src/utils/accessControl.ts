import { SubjectId } from '../types/curriculum';
import { LearningResourceCategory } from '../firebase/learningResourceService';

export type ViewerRole = 'guest' | 'member';

export type AccessResolution = 'allowed' | 'locked_member_only' | 'hidden';

export type GuestResourceAccessMode = 'all_in_allowed_categories' | 'selected_only';

export type AppFeatureKey =
  | 'learning_resources'
  | 'catalog_lessons'
  | 'catalog_topics'
  | 'simulations'
  | 'catalog_exams'
  | 'mock_exam'
  | 'adventure_map'
  | 'quests'
  | 'minigames'
  | 'valley'
  | 'progress';

export interface AppFeatureDefinition {
  key: AppFeatureKey;
  label: string;
  description: string;
  group: 'kingdom_learning' | 'world_hubs';
}

export const APP_FEATURE_DEFINITIONS: AppFeatureDefinition[] = [
  {
    key: 'learning_resources',
    label: 'Học liệu trực quan (Bài học / Truyện tranh / Ô chữ)',
    description: 'Kho bài học lý thuyết trực quan, truyện tranh kiến thức và game ô chữ trong từng vương quốc.',
    group: 'kingdom_learning',
  },
  {
    key: 'catalog_lessons',
    label: 'Luyện theo Bài học',
    description: 'Ôn tập bài tập bám sát từng bài học trong sách giáo khoa.',
    group: 'kingdom_learning',
  },
  {
    key: 'catalog_topics',
    label: 'Luyện theo Chuyên đề',
    description: 'Ôn luyện nâng cao theo từng chuyên đề kiến thức trọng tâm.',
    group: 'kingdom_learning',
  },
  {
    key: 'simulations',
    label: 'Xưởng Mô phỏng tương tác HTML',
    description: 'Thí nghiệm, mô hình trực quan và trò chơi tương tác từng môn.',
    group: 'kingdom_learning',
  },
  {
    key: 'catalog_exams',
    label: 'Bộ Đề Luyện tập (Có gợi ý)',
    description: 'Làm bộ đề tổng hợp có hướng dẫn và gợi ý từng bước.',
    group: 'kingdom_learning',
  },
  {
    key: 'mock_exam',
    label: 'Thi thử tính giờ',
    description: 'Chế độ thi thử bấm giờ như thi thật, chấm điểm tự động khi nộp bài.',
    group: 'kingdom_learning',
  },
  {
    key: 'adventure_map',
    label: 'Bản đồ Hành trình Vương quốc',
    description: 'Hành trình chinh phục các chặng học tập theo lộ trình từng môn.',
    group: 'kingdom_learning',
  },
  {
    key: 'quests',
    label: 'Trung tâm Nhiệm vụ',
    description: 'Nhiệm vụ ngày, tuần, chuỗi học tập và nhận thưởng Sao / XP.',
    group: 'world_hubs',
  },
  {
    key: 'minigames',
    label: 'Khu Trò chơi trí tuệ (Mini Games)',
    description: 'Các trò chơi đua xe, rung chuông vàng, triệu phú nhí, thỏ đào cà rốt.',
    group: 'world_hubs',
  },
  {
    key: 'valley',
    label: 'Thung lũng Rèn luyện (Sổ lỗi sai)',
    description: 'Kho tổng hợp các câu làm sai để học sinh ôn tập và sửa lỗi.',
    group: 'world_hubs',
  },
  {
    key: 'progress',
    label: 'Hồ sơ & Thành tích học tập',
    description: 'Bảng thống kê tiến độ, huy hiệu, XP và lịch sử bài đã làm.',
    group: 'world_hubs',
  },
];

export const ALL_FEATURE_KEYS: AppFeatureKey[] = APP_FEATURE_DEFINITIONS.map((f) => f.key);

export interface LearningResourceCategoryDef {
  key: LearningResourceCategory;
  label: string;
  description: string;
}

export const LEARNING_RESOURCE_CATEGORY_DEFS: LearningResourceCategoryDef[] = [
  {
    key: 'heyzine_lesson',
    label: 'Bài học lý thuyết',
    description: 'Sách lật / PDF tóm tắt kiến thức trọng tâm trực quan theo từng bài học.',
  },
  {
    key: 'heyzine_comic',
    label: 'Truyện tranh kiến thức',
    description: 'Truyện tranh minh họa sinh động giúp học sinh dễ nhớ bài.',
  },
  {
    key: 'video_lesson',
    label: 'Video bài giảng',
    description: 'Video bài giảng trực quan nhúng từ YouTube giúp học sinh tự học dễ hiểu.',
  },
  {
    key: 'crossword',
    label: 'Game Ô chữ',
    description: 'Trò chơi giải ô chữ tương tác ôn từ khóa theo từng bài học.',
  },
];

export const ALL_RESOURCE_CATEGORY_KEYS: LearningResourceCategory[] =
  LEARNING_RESOURCE_CATEGORY_DEFS.map((c) => c.key);

export const ALL_LIVE_MINI_GAME_IDS: string[] = [
  'racing_knowledge',
  'golden_bell',
  'junior_millionaire',
  'carrot_rabbit',
];

export const CATALOG_SUB_FEATURES: AppFeatureKey[] = [
  'learning_resources',
  'catalog_lessons',
  'catalog_topics',
  'simulations',
  'catalog_exams',
  'mock_exam',
  'adventure_map',
];

export const DEFAULT_GUEST_STARTER_KINGDOMS: string[] = ['toan', 'tieng_viet'];

export const DEFAULT_GUEST_STARTER_FEATURES: AppFeatureKey[] = [
  'learning_resources',
  'catalog_lessons',
  'simulations',
  'minigames',
];

export interface AccessControlConfig {
  /** Whether unauthenticated visitors can enter Guest Mode to preview allowed content */
  guestModeEnabled: boolean;
  /** When true, Guest sees locked Member-only items with a lock badge instead of hiding them */
  showLockedItemsToGuests: boolean;
  /** Kingdoms (subject IDs) accessible in Guest Mode */
  guestAllowedKingdoms: string[];
  /** Features accessible in Guest Mode */
  guestAllowedFeatures: AppFeatureKey[];
  /** Kingdoms explicitly disabled for Registered Members (default empty = all visible kingdoms allowed) */
  memberDisabledKingdoms: string[];
  /** Features explicitly disabled for Registered Members (default empty = all visible features allowed) */
  memberDisabledFeatures: AppFeatureKey[];
  /** Kingdoms globally hidden from BOTH Guests and Registered Members */
  hiddenKingdoms: string[];
  /** Features globally hidden from BOTH Guests and Registered Members */
  hiddenFeatures: AppFeatureKey[];

  // --- Granular Learning Resources (Bài học lý thuyết / Video bài giảng / Truyện tranh / Game Ô chữ) ---
  /** Categories accessible in Guest Mode when learning_resources feature is allowed */
  guestAllowedResourceCategories: LearningResourceCategory[];
  /** Categories explicitly disabled for Registered Members */
  memberDisabledResourceCategories: LearningResourceCategory[];
  /** Categories globally hidden from BOTH Guests and Registered Members across all subjects */
  hiddenResourceCategories: LearningResourceCategory[];
  /** Per-subject hidden categories inside Học liệu trực quan: map of subjectId -> hidden categories */
  hiddenResourceCategoriesBySubject: Record<string, LearningResourceCategory[]>;
  /** Whether Guests see all items in allowed categories or only explicitly selected resource IDs */
  guestResourceAccessMode: GuestResourceAccessMode;
  /** Specific LearningResourceRecord IDs allowed for Guests when guestResourceAccessMode === 'selected_only' */
  guestAllowedResourceIds: string[];
  /** Specific LearningResourceRecord IDs disabled for Registered Members */
  memberDisabledResourceIds: string[];
  /** Specific LearningResourceRecord IDs globally hidden from BOTH Guests and Registered Members */
  hiddenResourceIds: string[];

  // --- Granular Mini Games (Đua xe Tri thức / Rung chuông vàng / Triệu phú nhí / Thỏ đào cà rốt) ---
  /** Specific live mini-game template IDs accessible in Guest Mode */
  guestAllowedMiniGames: string[];
  /** Specific live mini-game template IDs disabled for Registered Members */
  memberDisabledMiniGames: string[];
  /** Specific live mini-game template IDs globally hidden from BOTH Guests and Registered Members */
  hiddenMiniGames: string[];
}

export const DEFAULT_ACCESS_CONTROL: AccessControlConfig = {
  guestModeEnabled: false,
  showLockedItemsToGuests: true,
  guestAllowedKingdoms: [...DEFAULT_GUEST_STARTER_KINGDOMS],
  guestAllowedFeatures: [...DEFAULT_GUEST_STARTER_FEATURES],
  memberDisabledKingdoms: [],
  memberDisabledFeatures: [],
  hiddenKingdoms: [],
  hiddenFeatures: [],
  guestAllowedResourceCategories: [...ALL_RESOURCE_CATEGORY_KEYS],
  memberDisabledResourceCategories: [],
  hiddenResourceCategories: [],
  hiddenResourceCategoriesBySubject: {},
  guestResourceAccessMode: 'all_in_allowed_categories',
  guestAllowedResourceIds: [],
  memberDisabledResourceIds: [],
  hiddenResourceIds: [],
  guestAllowedMiniGames: [...ALL_LIVE_MINI_GAME_IDS],
  memberDisabledMiniGames: [],
  hiddenMiniGames: [],
};

const VALID_FEATURE_SET = new Set<string>(ALL_FEATURE_KEYS);
const VALID_RESOURCE_CATEGORY_SET = new Set<string>(ALL_RESOURCE_CATEGORY_KEYS);

function sanitizeIdArray(raw: unknown, maxLen: number, maxStrLen = 128): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim().slice(0, maxStrLen);
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
    if (out.length >= maxLen) break;
  }
  return out;
}

function sanitizeFeatureArray(raw: unknown): AppFeatureKey[] {
  return sanitizeIdArray(raw, 30, 64).filter((k): k is AppFeatureKey => VALID_FEATURE_SET.has(k));
}

function sanitizeResourceCategoryArray(raw: unknown): LearningResourceCategory[] {
  return sanitizeIdArray(raw, 10, 64).filter((k): k is LearningResourceCategory =>
    VALID_RESOURCE_CATEGORY_SET.has(k),
  );
}

function sanitizeHiddenResourceCategoriesBySubject(
  raw: unknown,
): Record<string, LearningResourceCategory[]> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<string, LearningResourceCategory[]> = {};
  let count = 0;
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    const safeKey = key.trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 64);
    if (!safeKey) continue;
    const cats = sanitizeResourceCategoryArray(val);
    if (cats.length === 0) continue;
    out[safeKey] = cats;
    count += 1;
    if (count >= 30) break;
  }
  return out;
}

/**
 * Normalizes a potentially partial or legacy AccessControlConfig from Firestore
 * and merges legacy `hiddenBaselineIds.subjects` into `hiddenKingdoms`.
 */
export function normalizeAccessControl(
  raw?: Partial<AccessControlConfig> | null,
  legacyHiddenSubjectIds?: string[] | null,
): AccessControlConfig {
  const mergedHiddenKingdoms = Array.from(
    new Set([
      ...sanitizeIdArray(raw?.hiddenKingdoms, 100, 64),
      ...sanitizeIdArray(legacyHiddenSubjectIds, 100, 64),
    ]),
  ).slice(0, 100);

  return {
    guestModeEnabled:
      typeof raw?.guestModeEnabled === 'boolean'
        ? raw.guestModeEnabled
        : DEFAULT_ACCESS_CONTROL.guestModeEnabled,
    showLockedItemsToGuests:
      typeof raw?.showLockedItemsToGuests === 'boolean'
        ? raw.showLockedItemsToGuests
        : DEFAULT_ACCESS_CONTROL.showLockedItemsToGuests,
    guestAllowedKingdoms: Array.isArray(raw?.guestAllowedKingdoms)
      ? sanitizeIdArray(raw.guestAllowedKingdoms, 100, 64)
      : [...DEFAULT_ACCESS_CONTROL.guestAllowedKingdoms],
    guestAllowedFeatures: Array.isArray(raw?.guestAllowedFeatures)
      ? sanitizeFeatureArray(raw.guestAllowedFeatures)
      : [...DEFAULT_ACCESS_CONTROL.guestAllowedFeatures],
    memberDisabledKingdoms: Array.isArray(raw?.memberDisabledKingdoms)
      ? sanitizeIdArray(raw.memberDisabledKingdoms, 100, 64)
      : [],
    memberDisabledFeatures: Array.isArray(raw?.memberDisabledFeatures)
      ? sanitizeFeatureArray(raw.memberDisabledFeatures)
      : [],
    hiddenKingdoms: mergedHiddenKingdoms,
    hiddenFeatures: Array.isArray(raw?.hiddenFeatures)
      ? sanitizeFeatureArray(raw.hiddenFeatures)
      : [],

    guestAllowedResourceCategories: Array.isArray(raw?.guestAllowedResourceCategories)
      ? sanitizeResourceCategoryArray(raw.guestAllowedResourceCategories)
      : [...DEFAULT_ACCESS_CONTROL.guestAllowedResourceCategories],
    memberDisabledResourceCategories: Array.isArray(raw?.memberDisabledResourceCategories)
      ? sanitizeResourceCategoryArray(raw.memberDisabledResourceCategories)
      : [],
    hiddenResourceCategories: Array.isArray(raw?.hiddenResourceCategories)
      ? sanitizeResourceCategoryArray(raw.hiddenResourceCategories)
      : [],
    hiddenResourceCategoriesBySubject: sanitizeHiddenResourceCategoriesBySubject(
      raw?.hiddenResourceCategoriesBySubject,
    ),
    guestResourceAccessMode:
      raw?.guestResourceAccessMode === 'selected_only'
        ? 'selected_only'
        : 'all_in_allowed_categories',
    guestAllowedResourceIds: Array.isArray(raw?.guestAllowedResourceIds)
      ? sanitizeIdArray(raw.guestAllowedResourceIds, 300, 128)
      : [],
    memberDisabledResourceIds: Array.isArray(raw?.memberDisabledResourceIds)
      ? sanitizeIdArray(raw.memberDisabledResourceIds, 300, 128)
      : [],
    hiddenResourceIds: Array.isArray(raw?.hiddenResourceIds)
      ? sanitizeIdArray(raw.hiddenResourceIds, 300, 128)
      : [],

    guestAllowedMiniGames: Array.isArray(raw?.guestAllowedMiniGames)
      ? sanitizeIdArray(raw.guestAllowedMiniGames, 30, 64)
      : [...DEFAULT_ACCESS_CONTROL.guestAllowedMiniGames],
    memberDisabledMiniGames: Array.isArray(raw?.memberDisabledMiniGames)
      ? sanitizeIdArray(raw.memberDisabledMiniGames, 30, 64)
      : [],
    hiddenMiniGames: Array.isArray(raw?.hiddenMiniGames)
      ? sanitizeIdArray(raw.hiddenMiniGames, 30, 64)
      : [],
  };
}

/**
 * Sanitizes AccessControlConfig before saving to Firestore so it always satisfies
 * `isValidAccessControl` in `firestore.rules`.
 */
export function sanitizeAccessControlForCloud(
  raw?: Partial<AccessControlConfig> | null,
  legacyHiddenSubjectIds?: string[] | null,
): AccessControlConfig {
  const norm = normalizeAccessControl(raw, legacyHiddenSubjectIds);
  return {
    guestModeEnabled: Boolean(norm.guestModeEnabled),
    showLockedItemsToGuests: Boolean(norm.showLockedItemsToGuests),
    guestAllowedKingdoms: norm.guestAllowedKingdoms.slice(0, 100),
    guestAllowedFeatures: norm.guestAllowedFeatures.slice(0, 30),
    memberDisabledKingdoms: norm.memberDisabledKingdoms.slice(0, 100),
    memberDisabledFeatures: norm.memberDisabledFeatures.slice(0, 30),
    hiddenKingdoms: norm.hiddenKingdoms.slice(0, 100),
    hiddenFeatures: norm.hiddenFeatures.slice(0, 30),
    guestAllowedResourceCategories: norm.guestAllowedResourceCategories.slice(0, 10),
    memberDisabledResourceCategories: norm.memberDisabledResourceCategories.slice(0, 10),
    hiddenResourceCategories: norm.hiddenResourceCategories.slice(0, 10),
    hiddenResourceCategoriesBySubject: sanitizeHiddenResourceCategoriesBySubject(
      norm.hiddenResourceCategoriesBySubject,
    ),
    guestResourceAccessMode: norm.guestResourceAccessMode,
    guestAllowedResourceIds: norm.guestAllowedResourceIds.slice(0, 300),
    memberDisabledResourceIds: norm.memberDisabledResourceIds.slice(0, 300),
    hiddenResourceIds: norm.hiddenResourceIds.slice(0, 300),
    guestAllowedMiniGames: norm.guestAllowedMiniGames.slice(0, 30),
    memberDisabledMiniGames: norm.memberDisabledMiniGames.slice(0, 30),
    hiddenMiniGames: norm.hiddenMiniGames.slice(0, 30),
  };
}

export function resolveFeatureAccess(
  config: AccessControlConfig,
  role: ViewerRole,
  featureKey: AppFeatureKey,
): AccessResolution {
  if (config.hiddenFeatures.includes(featureKey)) {
    return 'hidden';
  }
  const memberAllowed = !config.memberDisabledFeatures.includes(featureKey);
  if (role === 'member') {
    return memberAllowed ? 'allowed' : 'hidden';
  }
  // Guest viewer
  if (!config.guestModeEnabled) {
    return 'hidden';
  }
  if (config.guestAllowedFeatures.includes(featureKey)) {
    return 'allowed';
  }
  if (config.showLockedItemsToGuests && memberAllowed) {
    return 'locked_member_only';
  }
  return 'hidden';
}

export function resolveKingdomAccess(
  config: AccessControlConfig,
  role: ViewerRole,
  subjectId: SubjectId | string,
): AccessResolution {
  if (config.hiddenKingdoms.includes(subjectId)) {
    return 'hidden';
  }
  const memberAllowed = !config.memberDisabledKingdoms.includes(subjectId);
  if (role === 'member') {
    return memberAllowed ? 'allowed' : 'hidden';
  }
  // Guest viewer
  if (!config.guestModeEnabled) {
    return 'hidden';
  }
  if (config.guestAllowedKingdoms.includes(subjectId)) {
    return 'allowed';
  }
  if (config.showLockedItemsToGuests && memberAllowed) {
    return 'locked_member_only';
  }
  return 'hidden';
}

/**
 * Checks whether a Learning Resource category is globally hidden or hidden specifically for a subject.
 */
export function isResourceCategoryHiddenForSubject(
  config: AccessControlConfig,
  category: LearningResourceCategory,
  subjectId?: SubjectId | string,
): boolean {
  if (config.hiddenResourceCategories.includes(category)) return true;
  if (!subjectId) return false;
  const perSubjectHidden = config.hiddenResourceCategoriesBySubject?.[subjectId];
  return Array.isArray(perSubjectHidden) && perSubjectHidden.includes(category);
}

/**
 * Resolves access to one of the 4 Learning Resource categories
 * ('heyzine_lesson' | 'heyzine_comic' | 'video_lesson' | 'crossword'),
 * optionally scoped to a specific subject.
 */
export function resolveResourceCategoryAccess(
  config: AccessControlConfig,
  role: ViewerRole,
  category: LearningResourceCategory,
  subjectId?: SubjectId | string,
): AccessResolution {
  const parentAccess = resolveFeatureAccess(config, role, 'learning_resources');
  if (parentAccess === 'hidden') return 'hidden';
  if (isResourceCategoryHiddenForSubject(config, category, subjectId)) return 'hidden';

  const memberAllowed =
    !config.memberDisabledFeatures.includes('learning_resources') &&
    !config.memberDisabledResourceCategories.includes(category);

  if (role === 'member') {
    return memberAllowed ? 'allowed' : 'hidden';
  }

  // Guest viewer
  if (!config.guestModeEnabled) return 'hidden';
  if (
    parentAccess === 'allowed' &&
    config.guestAllowedResourceCategories.includes(category)
  ) {
    return 'allowed';
  }
  if (config.showLockedItemsToGuests && memberAllowed) {
    return 'locked_member_only';
  }
  return 'hidden';
}

/**
 * Resolves access to an individual LearningResourceRecord (Bài học / Video / Truyện tranh / Ô chữ).
 */
export function resolveLearningResourceItemAccess(
  config: AccessControlConfig,
  role: ViewerRole,
  item: { id: string; category: LearningResourceCategory; subjectId?: string },
): AccessResolution {
  if (config.hiddenResourceIds.includes(item.id)) return 'hidden';

  const catAccess = resolveResourceCategoryAccess(config, role, item.category, item.subjectId);
  if (catAccess === 'hidden') return 'hidden';

  if (item.subjectId) {
    const kingdomAccess = resolveKingdomAccess(config, role, item.subjectId);
    if (kingdomAccess === 'hidden') return 'hidden';
    if (kingdomAccess === 'locked_member_only' && role === 'guest') {
      const memberItemAllowed = !config.memberDisabledResourceIds.includes(item.id);
      return config.showLockedItemsToGuests && memberItemAllowed
        ? 'locked_member_only'
        : 'hidden';
    }
  }

  const memberAllowed =
    !config.memberDisabledFeatures.includes('learning_resources') &&
    !config.memberDisabledResourceCategories.includes(item.category) &&
    !config.memberDisabledResourceIds.includes(item.id);

  if (role === 'member') {
    return memberAllowed ? 'allowed' : 'hidden';
  }

  // Guest viewer
  if (!config.guestModeEnabled) return 'hidden';

  if (catAccess === 'allowed') {
    if (config.guestResourceAccessMode === 'all_in_allowed_categories') {
      return 'allowed';
    }
    if (config.guestAllowedResourceIds.includes(item.id)) {
      return 'allowed';
    }
  }

  if (config.showLockedItemsToGuests && memberAllowed) {
    return 'locked_member_only';
  }
  return 'hidden';
}

/**
 * Resolves access to an individual Mini Game template inside Khu Trò chơi trí tuệ.
 */
export function resolveMiniGameAccess(
  config: AccessControlConfig,
  role: ViewerRole,
  templateId: string,
): AccessResolution {
  const parentAccess = resolveFeatureAccess(config, role, 'minigames');
  if (parentAccess === 'hidden') return 'hidden';
  if (config.hiddenMiniGames.includes(templateId)) return 'hidden';

  const memberAllowed =
    !config.memberDisabledFeatures.includes('minigames') &&
    !config.memberDisabledMiniGames.includes(templateId);

  if (role === 'member') {
    return memberAllowed ? 'allowed' : 'hidden';
  }

  // Guest viewer
  if (!config.guestModeEnabled) return 'hidden';
  if (parentAccess === 'allowed' && config.guestAllowedMiniGames.includes(templateId)) {
    return 'allowed';
  }
  if (config.showLockedItemsToGuests && memberAllowed) {
    return 'locked_member_only';
  }
  return 'hidden';
}

/**
 * Resolves access to the top-level "Bài học" (Catalog) entry based on whether
 * the viewer has at least one accessible kingdom AND at least one accessible catalog sub-feature.
 */
export function resolveCatalogEntryAccess(
  config: AccessControlConfig,
  role: ViewerRole,
  allSubjectIds: string[],
): AccessResolution {
  const kingdomResolutions = allSubjectIds.map((id) => resolveKingdomAccess(config, role, id));
  const featureResolutions = CATALOG_SUB_FEATURES.map((f) => resolveFeatureAccess(config, role, f));

  const hasAllowedKingdom = kingdomResolutions.includes('allowed');
  const hasAllowedFeature = featureResolutions.includes('allowed');

  if (hasAllowedKingdom && hasAllowedFeature) {
    return 'allowed';
  }

  const hasVisibleKingdom =
    hasAllowedKingdom || kingdomResolutions.includes('locked_member_only');
  const hasVisibleFeature =
    hasAllowedFeature || featureResolutions.includes('locked_member_only');

  if (role === 'guest' && config.showLockedItemsToGuests && hasVisibleKingdom && hasVisibleFeature) {
    return 'locked_member_only';
  }

  return 'hidden';
}

export function getFeatureLabel(featureKey: AppFeatureKey): string {
  return APP_FEATURE_DEFINITIONS.find((f) => f.key === featureKey)?.label ?? featureKey;
}

export function getResourceCategoryLabel(category: LearningResourceCategory): string {
  return LEARNING_RESOURCE_CATEGORY_DEFS.find((c) => c.key === category)?.label ?? category;
}
