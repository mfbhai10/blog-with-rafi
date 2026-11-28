"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  computeXp,
  DEFAULT_GAMIFICATION_STATE,
  GAMIFICATION_STORAGE_KEY,
  GAMIFICATION_VERSION,
  getRankForXp,
  parseGamificationState,
  XP_PER_EPISODE,
  type GamificationState,
  type RankInfo,
  type SeriesEpisodeMeta,
} from "@/lib/gamification";

interface GamificationContextValue {
  isHydrated: boolean;
  seriesEpisodes: SeriesEpisodeMeta[];
  totalEpisodes: number;
  completedCount: number;
  percentComplete: number;
  xp: number;
  maxXp: number;
  rank: RankInfo;
  isAllComplete: boolean;
  nextEpisode: SeriesEpisodeMeta | null;
  completedEpisodes: string[];
  watchedVideos: string[];
  quizScores: Record<string, boolean>;
  lastVisitedSlug: string;
  studentName: string;
  isEpisodeCompleted: (slug: string) => boolean;
  isVideoWatched: (slug: string) => boolean;
  isQuizPassed: (slug: string) => boolean;
  completeEpisode: (slug: string) => void;
  markVideoWatched: (slug: string) => void;
  recordQuizResult: (slug: string, passed: boolean) => void;
  setLastVisitedSlug: (slug: string) => void;
  setStudentName: (name: string) => void;
}

// Module-level external store so React 19 hydration + multi-tab sync + blocked localStorage all work cleanly
let memoryState: GamificationState = DEFAULT_GAMIFICATION_STATE;
let hasLoadedInitial = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readFromStorage(): GamificationState {
  if (typeof window === "undefined") {
    return DEFAULT_GAMIFICATION_STATE;
  }

  try {
    const raw = window.localStorage.getItem(GAMIFICATION_STORAGE_KEY);
    return parseGamificationState(raw);
  } catch {
    return memoryState;
  }
}

function getClientSnapshot(): GamificationState {
  if (typeof window === "undefined") {
    return DEFAULT_GAMIFICATION_STATE;
  }

  if (!hasLoadedInitial) {
    memoryState = readFromStorage();
    hasLoadedInitial = true;
  }

  return memoryState;
}

function getServerSnapshot(): GamificationState {
  return DEFAULT_GAMIFICATION_STATE;
}

function subscribeStore(callback: () => void) {
  listeners.add(callback);

  const onStorage = (event: StorageEvent) => {
    if (event.key === GAMIFICATION_STORAGE_KEY || event.key === null) {
      memoryState = parseGamificationState(event.newValue ?? null);
      hasLoadedInitial = true;
      notifyListeners();
    }
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }

  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function writeStore(
  updater: (prev: GamificationState) => GamificationState,
  validSlugs: Set<string>,
) {
  const prev = getClientSnapshot();
  const nextRaw = updater(prev);
  const next: GamificationState = {
    ...nextRaw,
    version: GAMIFICATION_VERSION,
    xp: computeXp(nextRaw, validSlugs),
    updatedAt: new Date().toISOString(),
  };

  memoryState = next;
  hasLoadedInitial = true;

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        GAMIFICATION_STORAGE_KEY,
        JSON.stringify(next),
      );
    } catch {
      // Fallback to in-memory state when Private Browsing or Storage Quota blocks writes
    }
  }

  notifyListeners();
}

const emptySubscribe = () => () => {};

const GamificationContext = createContext<GamificationContextValue | null>(
  null,
);

export function GamificationProvider({
  children,
  seriesEpisodes,
}: {
  children: ReactNode;
  seriesEpisodes: SeriesEpisodeMeta[];
}) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const state = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot,
  );

  const validSlugs = useMemo(
    () => new Set(seriesEpisodes.map((ep) => ep.slug)),
    [seriesEpisodes],
  );

  const completeEpisode = useCallback(
    (slug: string) => {
      writeStore((prev) => {
        if (prev.completedEpisodes.includes(slug)) return prev;
        return {
          ...prev,
          completedEpisodes: [...prev.completedEpisodes, slug],
        };
      }, validSlugs);
    },
    [validSlugs],
  );

  const markVideoWatched = useCallback(
    (slug: string) => {
      if (!slug) return;
      writeStore((prev) => {
        if (prev.watchedVideos.includes(slug)) return prev;
        return {
          ...prev,
          watchedVideos: [...prev.watchedVideos, slug],
        };
      }, validSlugs);
    },
    [validSlugs],
  );

  const recordQuizResult = useCallback(
    (slug: string, passed: boolean) => {
      writeStore((prev) => {
        // Keep true once earned
        const alreadyPassed = prev.quizScores[slug] === true;
        if (alreadyPassed) return prev;
        if (prev.quizScores[slug] === passed) return prev;
        return {
          ...prev,
          quizScores: {
            ...prev.quizScores,
            [slug]: passed,
          },
        };
      }, validSlugs);
    },
    [validSlugs],
  );

  const setLastVisitedSlug = useCallback(
    (slug: string) => {
      const current = getClientSnapshot();
      if (current.lastVisitedSlug === slug) return;
      writeStore(
        (prev) => ({
          ...prev,
          lastVisitedSlug: slug,
        }),
        validSlugs,
      );
    },
    [validSlugs],
  );

  const setStudentName = useCallback(
    (name: string) => {
      writeStore(
        (prev) => ({
          ...prev,
          studentName: name,
        }),
        validSlugs,
      );
    },
    [validSlugs],
  );

  const value = useMemo<GamificationContextValue>(() => {
    const activeState = isHydrated ? state : DEFAULT_GAMIFICATION_STATE;
    const totalEpisodes = seriesEpisodes.length;
    const completedSet = new Set(
      activeState.completedEpisodes.filter((s) => validSlugs.has(s)),
    );
    const watchedSet = new Set(activeState.watchedVideos);
    const completedCount = completedSet.size;
    const percentComplete =
      totalEpisodes > 0
        ? Math.round((completedCount / totalEpisodes) * 100)
        : 0;
    const xp = computeXp(activeState, validSlugs);
    const maxXp = totalEpisodes * XP_PER_EPISODE;
    const isAllComplete = totalEpisodes > 0 && completedCount === totalEpisodes;
    const rank = getRankForXp(xp, maxXp, isAllComplete);

    // Edge case: Non-linear access — always point "Current / Next Up" to the FIRST incomplete episode
    const nextEpisode =
      seriesEpisodes.find((ep) => !completedSet.has(ep.slug)) ?? null;

    return {
      isHydrated,
      seriesEpisodes,
      totalEpisodes,
      completedCount,
      percentComplete,
      xp,
      maxXp,
      rank,
      isAllComplete,
      nextEpisode,
      completedEpisodes: Array.from(completedSet),
      watchedVideos: Array.from(watchedSet),
      quizScores: activeState.quizScores,
      lastVisitedSlug: activeState.lastVisitedSlug,
      studentName: activeState.studentName,
      isEpisodeCompleted: (slug: string) => completedSet.has(slug),
      isVideoWatched: (slug: string) => watchedSet.has(slug),
      isQuizPassed: (slug: string) => activeState.quizScores[slug] === true,
      completeEpisode,
      markVideoWatched,
      recordQuizResult,
      setLastVisitedSlug,
      setStudentName,
    };
  }, [
    isHydrated,
    state,
    seriesEpisodes,
    validSlugs,
    completeEpisode,
    markVideoWatched,
    recordQuizResult,
    setLastVisitedSlug,
    setStudentName,
  ]);

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification(): GamificationContextValue {
  const ctx = useContext(GamificationContext);
  if (!ctx) {
    throw new Error(
      "useGamification must be used within a GamificationProvider",
    );
  }
  return ctx;
}
