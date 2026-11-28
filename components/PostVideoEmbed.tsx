"use client";

import { useState } from "react";
import { useGamification } from "@/components/GamificationProvider";
import { XP_VIDEO_WATCHED, toBengaliNumber } from "@/lib/gamification";
import {
  getYoutubeEmbedUrl,
  getYoutubeWatchUrl,
  resolveYoutubeId,
} from "@/lib/videos";

interface PostVideoEmbedProps {
  slug: string;
  title: string;
  youtubeId?: string;
  partLabel?: string;
}

export default function PostVideoEmbed({
  slug,
  title,
  youtubeId,
  partLabel,
}: PostVideoEmbedProps) {
  const { isHydrated, isVideoWatched, markVideoWatched } = useGamification();
  const [hasInteracted, setHasInteracted] = useState(false);

  const { isDemo } = resolveYoutubeId(youtubeId);
  const watched = isHydrated && isVideoWatched(slug);

  function handleMarkWatched() {
    setHasInteracted(true);
    markVideoWatched(slug);
  }

  return (
    <section
      aria-label="ভিডিও টিউটোরিয়াল"
      className="mt-8 rounded-4xl border border-border bg-surface p-5 shadow-sm sm:p-7"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            ভিডিও গাইড
          </span>
          {isDemo ? (
            <span className="inline-flex rounded-full border border-border bg-surface-soft px-2.5 py-0.5 text-[11px] font-medium text-muted">
              Demo Embed Placeholder
            </span>
          ) : null}
          {watched ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success">
              ✓ ভিডিও দেখা হয়েছে (+{toBengaliNumber(XP_VIDEO_WATCHED)} XP)
            </span>
          ) : null}
        </div>
        {partLabel ? (
          <span className="text-xs font-semibold text-muted">{partLabel}</span>
        ) : null}
      </div>

      <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-slate-950">
        {hasInteracted ? (
          <iframe
            src={getYoutubeEmbedUrl(youtubeId, true)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={handleMarkWatched}
            aria-label={`ভিডিও চালান: ${title}`}
            className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-4 bg-linear-to-br from-slate-900 via-slate-950 to-indigo-950 p-6 text-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
          >
            <span
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-xl transition-transform duration-200 group-hover:scale-110"
            >
              <svg
                className="ml-1 h-7 w-7"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <div>
              <p className="font-heading text-base font-bold sm:text-lg">
                {title}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                ভিডিও প্লে করতে ক্লিক করুন (+{toBengaliNumber(XP_VIDEO_WATCHED)}{" "}
                XP)
              </p>
            </div>
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted sm:text-sm">
          এই পর্বের প্র্যাকটিক্যাল ডেমো ওয়েবসাইটের ভেতরেই দেখতে পারো।
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          {!watched ? (
            <button
              type="button"
              onClick={handleMarkWatched}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-soft px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-success/50 hover:bg-success-soft hover:text-success sm:text-sm"
            >
              <span>✓ ভিডিও দেখা সম্পন্ন (+{toBengaliNumber(XP_VIDEO_WATCHED)} XP)</span>
            </button>
          ) : null}
          <a
            href={getYoutubeWatchUrl(youtubeId)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleMarkWatched}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-primary-hover sm:text-sm"
          >
            <span>YouTube-এ সরাসরি দেখুন</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
