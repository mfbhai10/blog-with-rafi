"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import CompletionBadgeCard from "@/components/CompletionBadgeCard";
import { useGamification } from "@/components/GamificationProvider";
import SectionTitle from "@/components/SectionTitle";
import VideoCard from "@/components/VideoCard";
import VideoModal from "@/components/VideoModal";
import { toBengaliNumber } from "@/lib/gamification";
import {
  VIDEO_CATEGORIES,
  type VideoCategory,
  type VideoItem,
} from "@/lib/videos";

interface VideoFilterProps {
  videos: VideoItem[];
}

export default function VideoFilter({ videos }: VideoFilterProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const {
    isHydrated,
    xp,
    maxXp,
    rank,
    totalEpisodes,
    completedCount,
    watchedVideos,
    seriesEpisodes,
  } = useGamification();

  const rawCategory = searchParams.get("category")?.trim().toLowerCase() ?? "";

  const selectedTab = useMemo(() => {
    if (!rawCategory) return VIDEO_CATEGORIES[0];
    return (
      VIDEO_CATEGORIES.find(
        (c) =>
          c.slug.toLowerCase() === rawCategory ||
          c.value.toLowerCase() === rawCategory,
      ) ?? VIDEO_CATEGORIES[0]
    );
  }, [rawCategory]);

  const filteredVideos = useMemo(() => {
    if (selectedTab.value === "All") return videos;
    return videos.filter((v) => v.category === selectedTab.value);
  }, [selectedTab, videos]);

  const seriesSlugs = useMemo(
    () => new Set(seriesEpisodes.map((ep) => ep.slug)),
    [seriesEpisodes],
  );
  const seriesVideosWatchedCount = useMemo(
    () => watchedVideos.filter((slug) => seriesSlugs.has(slug)).length,
    [watchedVideos, seriesSlugs],
  );

  function handleSelectCategory(slug: string, value: VideoCategory | "All") {
    if (value === "All") {
      router.replace(pathname, { scroll: false });
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", slug);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="space-y-8">
      {/* Synced Video & Blog Gamification Summary */}
      <div className="rounded-4xl border border-accent/30 bg-linear-to-br from-surface via-surface-soft/80 to-accent-soft/20 p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              প্রোগ্রেস সিঙ্ক · সেমিনার সিরিজ
            </p>
            <p className="mt-1 text-sm font-semibold text-text-primary sm:text-base">
              ভিডিও দেখলেই স্বয়ংক্রিয়ভাবে +১০ XP যুক্ত হয় এবং ব্লগ রোডম্যাপের
              সাথে সিঙ্ক থাকে।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="rounded-full border border-gold/40 bg-gold-soft px-3 py-1.5 text-gold">
              ⚡ {isHydrated ? xp : 0} / {maxXp} XP
            </span>
            <span className="rounded-full border border-success/40 bg-success-soft px-3 py-1.5 text-success">
              ▶ {toBengaliNumber(isHydrated ? seriesVideosWatchedCount : 0)}/
              {toBengaliNumber(totalEpisodes)} ভিডিও দেখা হয়েছে
            </span>
            <span className="rounded-full border border-border bg-surface px-3 py-1.5 text-text-primary">
              {rank.title} ({toBengaliNumber(completedCount)}/
              {toBengaliNumber(totalEpisodes)} পর্ব)
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-4xl border border-border bg-surface px-5 py-6 shadow-sm sm:px-6 sm:py-7">
        <SectionTitle
          title="ভিডিও ক্যাটাগরি"
          description="সেমিনার সিরিজ বা পছন্দের বিষয় অনুযায়ী ভিডিও ফিল্টার করুন।"
        />

        <div className="flex flex-wrap items-center gap-3">
          {VIDEO_CATEGORIES.map((cat) => {
            const isSelected = selectedTab.slug === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectCategory(cat.slug, cat.value)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isSelected
                    ? "border border-accent bg-accent text-white shadow-sm"
                    : cat.featured
                      ? "border border-accent/40 bg-accent-soft text-accent hover:bg-accent hover:text-white"
                      : "border border-border bg-surface-soft text-primary hover:bg-accent-soft hover:text-accent"
                }`}
              >
                {cat.featured ? <span aria-hidden="true">★</span> : null}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredVideos.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={(selected) => setActiveVideo(selected)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-4xl border border-dashed border-border bg-surface-soft py-12 text-center">
          <p className="text-muted">এই ক্যাটাগরিতে কোনো ভিডিও পাওয়া যায়নি।</p>
        </div>
      )}

      {/* Completion Badge Card synced with Blog & Video progress */}
      <CompletionBadgeCard />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
