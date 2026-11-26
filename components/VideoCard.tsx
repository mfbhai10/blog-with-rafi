"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface VideoCardProps {
  title: string;
  description: string;
  category: string;
  youtubeId: string;
}

export default function VideoCard({
  title,
  description,
  category,
  youtubeId,
}: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      <div className="relative aspect-video overflow-hidden border-b border-border bg-surface-soft">
        {isPlaying ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`ভিডিও চালান: ${title}`}
            className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
          >
            <Image
              src={thumbnailUrl}
              alt={`${title} ভিডিও থাম্বনেইল`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-slate-950/25 transition-colors duration-200 group-hover:bg-slate-950/15"
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform duration-200 group-hover:scale-110"
            >
              <svg
                className="ml-0.5 h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[11px] font-medium text-accent sm:text-xs">
            {category}
          </span>
        </div>

        <h3 className="mb-2 text-base font-semibold tracking-tight text-primary line-clamp-2 transition-colors duration-300 group-hover:text-accent sm:text-lg">
          {title}
        </h3>

        <p className="mb-4 flex-1 text-sm leading-6 text-muted line-clamp-3">
          {description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <Link
            href={`https://youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent transition-colors duration-300 hover:text-primary"
          >
            YouTube-এ দেখুন
          </Link>
          <span className="text-xs text-muted">
            {isPlaying ? "চলছে" : "প্লে করতে ক্লিক করুন"}
          </span>
        </div>
      </div>
    </article>
  );
}
