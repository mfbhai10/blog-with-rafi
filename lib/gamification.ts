import { EPISODE_QUIZZES, type EpisodeQuiz } from "@/lib/quizzes";

export const GAMIFICATION_STORAGE_KEY = "bwr_gamification_v1";
export const GAMIFICATION_VERSION = 1;

export const XP_EPISODE_COMPLETE = 50;
export const XP_QUIZ_CORRECT = 20;
export const XP_VIDEO_WATCHED = 10;
export const XP_PER_EPISODE =
  XP_EPISODE_COMPLETE + XP_QUIZ_CORRECT + XP_VIDEO_WATCHED;

export interface SeriesEpisodeMeta {
  slug: string;
  title: string;
  description: string;
  part: number;
  partLabel: string;
  readingTime: string;
  youtubeId: string;
}

export interface GamificationState {
  version: number;
  xp: number;
  completedEpisodes: string[];
  watchedVideos: string[];
  quizScores: Record<string, boolean>;
  lastVisitedSlug: string;
  studentName: string;
  updatedAt: string;
}

export interface RankInfo {
  title: string;
  subtitle: string;
  isMaster: boolean;
}

export const DEFAULT_GAMIFICATION_STATE: GamificationState = {
  version: GAMIFICATION_VERSION,
  xp: 0,
  completedEpisodes: [],
  watchedVideos: [],
  quizScores: {},
  lastVisitedSlug: "",
  studentName: "",
  updatedAt: "",
};

/**
 * Validate parsed JSON strictly so corrupted or old-version data resets safely.
 */
export function parseGamificationState(raw: string | null): GamificationState {
  if (!raw) return DEFAULT_GAMIFICATION_STATE;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return DEFAULT_GAMIFICATION_STATE;
    }

    const obj = parsed as Record<string, unknown>;
    if (obj.version !== GAMIFICATION_VERSION) {
      return DEFAULT_GAMIFICATION_STATE;
    }

    if (
      !Array.isArray(obj.completedEpisodes) ||
      !Array.isArray(obj.watchedVideos) ||
      typeof obj.quizScores !== "object" ||
      obj.quizScores === null ||
      Array.isArray(obj.quizScores)
    ) {
      return DEFAULT_GAMIFICATION_STATE;
    }

    const completedEpisodes = Array.from(
      new Set(
        obj.completedEpisodes.filter(
          (item): item is string => typeof item === "string" && item.length > 0,
        ),
      ),
    );

    const watchedVideos = Array.from(
      new Set(
        obj.watchedVideos.filter(
          (item): item is string => typeof item === "string" && item.length > 0,
        ),
      ),
    );

    const quizScores: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(
      obj.quizScores as Record<string, unknown>,
    )) {
      if (typeof v === "boolean") {
        quizScores[k] = v;
      }
    }

    return {
      version: GAMIFICATION_VERSION,
      xp: typeof obj.xp === "number" && Number.isFinite(obj.xp) ? obj.xp : 0,
      completedEpisodes,
      watchedVideos,
      quizScores,
      lastVisitedSlug:
        typeof obj.lastVisitedSlug === "string" ? obj.lastVisitedSlug : "",
      studentName: typeof obj.studentName === "string" ? obj.studentName : "",
      updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : "",
    };
  } catch {
    return DEFAULT_GAMIFICATION_STATE;
  }
}

/**
 * Compute XP deterministically from unique completed episodes, quizzes, and watched videos.
 */
export function computeXp(
  state: GamificationState,
  validSlugs: Set<string>,
): number {
  const completedCount = state.completedEpisodes.filter((slug) =>
    validSlugs.has(slug),
  ).length;
  const quizCount = Object.entries(state.quizScores).filter(
    ([slug, passed]) => passed && validSlugs.has(slug),
  ).length;
  const watchedCount = state.watchedVideos.filter((slug) =>
    validSlugs.has(slug),
  ).length;

  return (
    completedCount * XP_EPISODE_COMPLETE +
    quizCount * XP_QUIZ_CORRECT +
    watchedCount * XP_VIDEO_WATCHED
  );
}

/**
 * Compute developer rank progression from current XP and max possible XP.
 */
export function getRankForXp(
  xp: number,
  maxXp: number,
  allCompleted: boolean,
): RankInfo {
  if (allCompleted) {
    return {
      title: "Git & GitHub Master 🏆",
      subtitle: "১০০% সম্পন্ন · ফুল স্ট্যাক সেমিনার চ্যাম্পিয়ন",
      isMaster: true,
    };
  }

  if (xp <= 0) {
    return {
      title: "Git Novice",
      subtitle: "নতুন শিক্ষার্থী",
      isMaster: false,
    };
  }

  const ratio = maxXp > 0 ? xp / maxXp : 0;

  if (ratio <= 0.25) {
    return {
      title: "Repo Explorer",
      subtitle: "কমিট ও ব্রাঞ্চ শিক্ষানবিশ",
      isMaster: false,
    };
  }

  if (ratio <= 0.6) {
    return {
      title: "Branch Tactician",
      subtitle: "মার্জ ও কনফ্লিক্ট সমাধানকারী",
      isMaster: false,
    };
  }

  return {
    title: "PR Contributor",
    subtitle: "ওপেন সোর্স কলাবোরেটর",
    isMaster: false,
  };
}

export function getQuizForEpisode(slug: string): EpisodeQuiz | null {
  return EPISODE_QUIZZES[slug] ?? null;
}

export function toBengaliNumber(num: number): string {
  return new Intl.NumberFormat("bn-BD").format(num);
}
