"use client";

import Link from "next/link";
import { useState } from "react";
import { useGamification } from "@/components/GamificationProvider";
import {
  getYoutubeEmbedUrl,
  getYoutubeWatchUrl,
  resolveYoutubeId,
  type VideoItem,
} from "@/lib/videos";

interface VideoCardProps {
  video: VideoItem;
  onPlay?: (video: VideoItem) => void;
}

export default function VideoCard({ video, onPlay }: VideoCardProps) {
  const [inlinePlaying, setInlinePlaying] = useState(false);
  const { isHydrated, isVideoWatched, markVideoWatched } = useGamification();
  const { isDemo } = resolveYoutubeId(video.youtubeId);
  const isGitSeries = video.category === "Git & GitHub";
  const watched = isHydrated && isVideoWatched(video.blogSlug);

  function handlePlay() {
    markVideoWatched(video.blogSlug);
    if (onPlay) {
      onPlay(video);
      return;
    }
    setInlinePlaying(true);
  }

  function handleExternalWatch() {
    markVideoWatched(video.blogSlug);
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
        watched
          ? "border-success/50 hover:border-success"
          : "border-border hover:border-primary/40"
      }`}
    >
      {/* Branded SVG/CSS Thumbnail Card or Inline iFrame fallback */}
      <div className="relative aspect-video overflow-hidden border-b border-border bg-surface-soft">
        {inlinePlaying && !onPlay ? (
          <iframe
            src={getYoutubeEmbedUrl(video.youtubeId, true)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`ভিডিও চালান: ${video.title}`}
            className="relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden bg-linear-to-br from-slate-900 via-slate-950 to-indigo-950 p-4 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset sm:p-5"
          >
            {/* Subtle tech grid & decorative SVG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.35)_1px,transparent_0)] bg-[length:20px_20px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.35)_0%,transparent_70%)]"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute bottom-2 right-3 h-20 w-20 text-white/10 transition-transform duration-300 group-hover:scale-105"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              {isGitSeries ? (
                <>
                  <circle cx="32" cy="28" r="9" />
                  <circle cx="32" cy="92" r="9" />
                  <circle cx="84" cy="58" r="9" />
                  <path d="M32 37v46" />
                  <path d="M32 48c0 14 52 0 52 1" />
                </>
              ) : (
                <>
                  <path d="M40 36 18 60l22 24" />
                  <path d="M80 36l22 24-22 24" />
                  <path d="M68 28 52 92" />
                </>
              )}
            </svg>

            {/* Top badges + Watched Status Badge */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {video.partLabel ? (
                  <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white shadow-sm">
                    {video.partLabel}
                  </span>
                ) : null}
                <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 backdrop-blur-sm">
                  {video.category}
                </span>
              </div>

              {watched ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                  ✓ সম্পন্ন
                </span>
              ) : isDemo ? (
                <span className="inline-flex rounded-full border border-white/15 bg-slate-900/70 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                  Demo
                </span>
              ) : null}
            </div>

            {/* Center Play Button */}
            <span
              aria-hidden="true"
              className="relative z-10 my-auto flex items-center gap-3 self-start rounded-full border border-white/20 bg-white/10 px-3.5 py-2 backdrop-blur-sm transition-all duration-200 group-hover:border-primary/60 group-hover:bg-primary group-hover:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-md">
                <svg
                  className="ml-0.5 h-3.5 w-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="text-xs font-semibold text-white">
                {watched ? "আবার দেখুন" : "প্লে করতে ক্লিক করুন"}
              </span>
            </span>

            {/* Bottom Title inside Branded Card */}
            <p className="relative z-10 font-heading text-sm font-semibold leading-snug text-slate-100 line-clamp-2 sm:text-[15px]">
              {video.title}
            </p>
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {video.partLabel ? (
            <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
              {video.partLabel}
            </span>
          ) : null}
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-0.5 text-[11px] font-medium text-accent sm:text-xs">
            {video.category}
          </span>
          {watched ? (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
              ✓ সম্পন্ন
            </span>
          ) : null}
        </div>

        <h3 className="mb-2 text-base font-semibold tracking-tight text-primary line-clamp-2 transition-colors duration-300 group-hover:text-accent sm:text-lg">
          {video.title}
        </h3>

        <p className="mb-5 flex-1 text-sm leading-6 text-muted line-clamp-3">
          {video.description}
        </p>

        {/* 3 Clear Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={handlePlay}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-surface transition-colors hover:bg-primary-hover"
          >
            <svg
              className="h-3 w-3"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>প্লে করুন</span>
          </button>

          <a
            href={getYoutubeWatchUrl(video.youtubeId)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleExternalWatch}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-soft px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-accent-soft hover:text-accent"
          >
            <span>YouTube-এ দেখুন</span>
            <span aria-hidden="true">↗</span>
          </a>

          <Link
            href={`/blog/${video.blogSlug}`}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent/40 hover:bg-accent-soft"
          >
            <span>ব্লগ নোট পড়ুন</span>
            <span aria-hidden="true">📄</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
