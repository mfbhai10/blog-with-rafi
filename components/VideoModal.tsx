"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { useGamification } from "@/components/GamificationProvider";
import {
  getYoutubeEmbedUrl,
  getYoutubeWatchUrl,
  resolveYoutubeId,
  type VideoItem,
} from "@/lib/videos";

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { markVideoWatched } = useGamification();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (video) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [video]);

  // Mandatory light-dismiss fallback for browsers without native `closedBy`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const { isDemo } = resolveYoutubeId(video?.youtubeId);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(92vw,56rem)] rounded-4xl border border-border bg-surface p-0 text-text-primary shadow-2xl"
    >
      {video ? (
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {video.partLabel ? (
                  <span className="inline-flex rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-white">
                    {video.partLabel}
                  </span>
                ) : null}
                <span className="inline-flex rounded-full bg-accent-soft px-3 py-0.5 text-xs font-medium text-accent">
                  {video.category}
                </span>
                {isDemo ? (
                  <span className="inline-flex rounded-full border border-border bg-surface-soft px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    Demo Preview
                  </span>
                ) : null}
              </div>
              <h1
                id={titleId}
                className="font-heading text-lg font-bold tracking-tight text-primary sm:text-xl"
              >
                {video.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="ভিডিও প্লেয়ার বন্ধ করুন"
              className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-soft text-primary transition-colors hover:border-primary/40 hover:bg-accent-soft hover:text-accent"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-5 aspect-video overflow-hidden rounded-2xl border border-border bg-slate-950">
            <iframe
              src={getYoutubeEmbedUrl(video.youtubeId, true)}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block h-full w-full border-0"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted line-clamp-2">
              {video.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/blog/${video.blogSlug}`}
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-soft px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-accent-soft hover:text-accent sm:text-sm"
              >
                <span aria-hidden="true">📄</span>
                <span>ব্লগ নোট পড়ুন</span>
              </Link>
              <a
                href={getYoutubeWatchUrl(video.youtubeId)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => markVideoWatched(video.blogSlug)}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-primary-hover sm:text-sm"
              >
                <span>YouTube-এ দেখুন</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
