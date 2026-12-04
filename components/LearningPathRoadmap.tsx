"use client";

import Image from "next/image";
import Link from "next/link";
import CharacterIntroCard from "@/components/CharacterIntroCard";
import { useGamification } from "@/components/GamificationProvider";
import CompletionBadgeCard from "@/components/CompletionBadgeCard";
import { toBengaliNumber, XP_EPISODE_COMPLETE } from "@/lib/gamification";

// Desktop smooth S-curve horizontal offsets (8-step continuous wave)
const ZIGZAG_OFFSETS = [
  "md:translate-x-0",
  "md:-translate-x-12",
  "md:-translate-x-20",
  "md:-translate-x-12",
  "md:translate-x-0",
  "md:translate-x-12",
  "md:translate-x-20",
  "md:translate-x-12",
];

export default function LearningPathRoadmap() {
  const {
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
    isEpisodeCompleted,
    isVideoWatched,
    isQuizPassed,
  } = useGamification();

  return (
    <div className="space-y-8">
      {/* Progress & Rank Header Card */}
      <div className="rounded-4xl border border-accent/30 bg-linear-to-br from-surface via-surface-soft to-accent-soft/30 p-6 shadow-sm backdrop-blur-md sm:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
              <span aria-hidden="true">★</span>
              <span>UIU Seminar Interactive Learning Path</span>
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              Git &amp; GitHub A-Z রোডম্যাপ
            </h2>
            <p className="mt-1 text-sm text-muted">
              ধাপে ধাপে প্রতিটি পর্ব পড়ে সম্পন্ন করুন — কোনো লগইন ছাড়াই আপনার
              XP ও প্রোগ্রেস ব্রাউজারে সেভ থাকবে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-gold/40 bg-gold-soft px-4 py-2.5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                অর্জিত XP
              </p>
              <p className="font-heading text-xl font-bold text-gold">
                ⚡ {isHydrated ? xp : 0} / {maxXp}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface px-4 py-2.5 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                বর্তমান র‍্যাংক
              </p>
              <p className="font-heading text-base font-bold text-text-primary">
                {rank.title}
              </p>
              <p className="text-[11px] text-muted">{rank.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold sm:text-sm">
            <span className="text-text-primary">
              অগ্রগতি: {toBengaliNumber(completedCount)}/
              {toBengaliNumber(totalEpisodes)} পর্ব (
              {toBengaliNumber(percentComplete)}%)
            </span>
            {nextEpisode ? (
              <Link
                href={`/blog/${nextEpisode.slug}`}
                className="text-accent transition-colors hover:underline"
              >
                পরবর্তী: {nextEpisode.partLabel} →
              </Link>
            ) : (
              <span className="text-success">সব পর্ব সম্পন্ন! 🏆</span>
            )}
          </div>
          <progress
            className="bwr-progress block h-3 w-full"
            max={Math.max(1, totalEpisodes)}
            value={completedCount}
            aria-label="Git & GitHub রোডম্যাপ অগ্রগতি"
          />
        </div>
      </div>

      {/* Series Hero Banner & Character Intro Card */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
        <figure className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
          <Image
            src="/images/git-github-series/series-hero-git-github-bangla.webp"
            alt="সহজ বাংলায় গিট ও গিটহাব: রাহাদ ও সাইফুলের গল্পে গল্পে জিরো থেকে প্রো"
            width={1280}
            height={720}
            sizes="(max-width: 1024px) 100vw, 540px"
            className="block h-auto w-full object-cover"
          />
          <figcaption className="border-t border-border bg-surface-soft/80 px-4 py-2.5 text-center text-xs font-medium text-muted">
            সহজ বাংলায় গিট ও গিটহাব: রাহাদ ও সাইফুলের গল্পে গল্পে জিরো থেকে প্রো
          </figcaption>
        </figure>
        <CharacterIntroCard />
      </div>

      {/* Duolingo-style S-Curve / Zigzag (Desktop) & Vertical Timeline (Mobile) */}
      <div className="relative rounded-4xl border border-border bg-surface/90 px-4 py-10 shadow-sm backdrop-blur-md sm:px-8 sm:py-12">
        <ol className="relative mx-auto flex max-w-3xl flex-col gap-8 md:items-center md:gap-10">
          {seriesEpisodes.map((ep, idx) => {
            const completed = isHydrated && isEpisodeCompleted(ep.slug);
            const isCurrent =
              isHydrated && !completed && nextEpisode?.slug === ep.slug;
            const watched = isHydrated && isVideoWatched(ep.slug);
            const quizPassed = isHydrated && isQuizPassed(ep.slug);

            const offsetClass =
              ZIGZAG_OFFSETS[idx % ZIGZAG_OFFSETS.length] ?? "";
            const hasNext = idx < seriesEpisodes.length - 1;

            return (
              <li
                key={ep.slug}
                className={`relative flex w-full items-start gap-4 pl-2 md:w-auto md:flex-col md:items-center md:pl-0 ${offsetClass}`}
              >
                {/* Connecting Path Line to Next Node */}
                {hasNext ? (
                  <span
                    aria-hidden="true"
                    className={`absolute left-8 top-14 h-[calc(100%+1.5rem)] w-1 -translate-x-1/2 rounded-full md:left-1/2 md:top-16 md:h-12 ${
                      completed ? "bg-success" : "bg-border"
                    }`}
                  />
                ) : null}

                {/* Node Circle */}
                <div className="relative z-10 flex shrink-0 flex-col items-center">
                  {/* Floating Tooltip Badge for Current / Next Up */}
                  {isCurrent ? (
                    <span className="mb-2 hidden whitespace-nowrap rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-white shadow-md md:inline-flex">
                      এখন শিখুন
                    </span>
                  ) : null}

                  <Link
                    href={`/blog/${ep.slug}`}
                    aria-label={`${ep.partLabel}: ${ep.title}`}
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 font-heading text-base font-bold transition-transform duration-200 hover:scale-105 md:h-16 md:w-16 md:text-lg ${
                      completed
                        ? "border-success bg-success text-white shadow-[0_0_24px_rgba(16,185,129,0.28)]"
                        : isCurrent
                          ? "border-accent bg-accent text-white shadow-[0_0_24px_rgba(139,92,246,0.35)]"
                          : "border-border bg-surface-soft text-muted hover:border-accent/50 hover:text-text-primary"
                    }`}
                  >
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="animate-pulse-ring pointer-events-none absolute -inset-1.5 rounded-full border-2 border-accent"
                      />
                    ) : null}

                    {completed ? (
                      <svg
                        className="h-6 w-6 md:h-7 md:w-7"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    ) : isCurrent ? (
                      <svg
                        className="ml-0.5 h-5 w-5 md:h-6 md:w-6"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    ) : (
                      <span>{toBengaliNumber(ep.part)}</span>
                    )}

                    {/* Gold XP Star Badge on Active Node */}
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-gold text-[11px] font-bold text-slate-950 shadow-sm"
                        title={`+${XP_EPISODE_COMPLETE} XP`}
                      >
                        ★
                      </span>
                    ) : null}
                  </Link>
                </div>

                {/* Accessible Step Card */}
                <Link
                  href={`/blog/${ep.slug}`}
                  className={`group relative z-10 flex-1 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 md:mt-3 md:w-[26rem] md:text-center ${
                    completed
                      ? "border-success/40 bg-success-soft/40 hover:border-success"
                      : isCurrent
                        ? "border-accent/60 bg-accent-soft/50 shadow-sm hover:border-accent"
                        : "border-border bg-surface-soft/70 opacity-85 hover:border-primary/40 hover:opacity-100"
                  }`}
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 md:justify-center">
                    {isCurrent ? (
                      <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white md:hidden">
                        এখন শিখুন
                      </span>
                    ) : null}

                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        completed
                          ? "bg-success text-white"
                          : isCurrent
                            ? "bg-accent text-white"
                            : "bg-surface text-muted border border-border"
                      }`}
                    >
                      {ep.partLabel}
                    </span>

                    <span className="text-[11px] font-medium text-muted">
                      {ep.readingTime}
                    </span>

                    {completed ? (
                      <span className="text-[11px] font-semibold text-success">
                        +{XP_EPISODE_COMPLETE} XP
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-gold">
                        +{XP_EPISODE_COMPLETE} XP
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading text-base font-bold leading-snug text-text-primary transition-colors group-hover:text-accent sm:text-lg">
                    {ep.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-6 text-muted line-clamp-2 sm:text-sm">
                    {ep.description}
                  </p>

                  {(watched || quizPassed) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium md:justify-center">
                      {quizPassed ? (
                        <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-gold">
                          ★ কুইজ সম্পন্ন (+২০ XP)
                        </span>
                      ) : null}
                      {watched ? (
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-primary">
                          ▶ ভিডিও দেখা হয়েছে (+১০ XP)
                        </span>
                      ) : null}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}

          {/* Final Trophy Node */}
          <li className="relative flex w-full items-center gap-4 pl-2 md:w-auto md:flex-col md:pl-0">
            <a
              href="#completion-badge"
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-xl transition-transform duration-200 hover:scale-105 md:h-16 md:w-16 md:text-2xl ${
                isAllComplete
                  ? "border-gold bg-gold text-slate-950 shadow-[0_0_28px_rgba(245,158,11,0.4)]"
                  : "border-border bg-surface-soft text-muted"
              }`}
              aria-label="কমপ্লিশন ট্রফি ব্যাজ"
            >
              🏆
            </a>
            <span className="text-xs font-semibold text-muted md:mt-2">
              {isAllComplete
                ? "Git & GitHub Master আনলক হয়েছে!"
                : "সব পর্ব শেষে ট্রফি ব্যাজ আনলক হবে"}
            </span>
          </li>
        </ol>
      </div>

      {/* Trophy Reward & PNG Badge Generator */}
      <CompletionBadgeCard />
    </div>
  );
}
