"use client";

import Image from "next/image";
import Link from "next/link";
import { useGamification } from "@/components/GamificationProvider";
import { toBengaliNumber } from "@/lib/gamification";

export default function HomeSeminarBanner() {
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
  } = useGamification();

  const firstEpisode = seriesEpisodes[0];
  const continueHref = nextEpisode
    ? `/blog/${nextEpisode.slug}`
    : "/blog?category=git-github";
  const startHref = firstEpisode
    ? `/blog/${firstEpisode.slug}`
    : "/blog?category=git-github";

  const showInProgress =
    isHydrated && completedCount > 0 && completedCount < totalEpisodes;
  const showCompleted = isHydrated && isAllComplete;

  return (
    <section className="px-4 pb-8 pt-2 sm:px-6 sm:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-4xl border border-accent/40 bg-linear-to-br from-primary/10 via-surface to-accent/15 p-6 shadow-md backdrop-blur-md sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.9fr)]">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  <span aria-hidden="true">★</span>
                  <span>UIU DEVELOPERS HUB-COMMUNITY SEMINAR SPECIAL</span>
                </div>

                {isHydrated && (xp > 0 || completedCount > 0) ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold-soft px-3 py-1.5 text-xs font-semibold text-gold">
                    <span>⚡ {xp} XP</span>
                    <span aria-hidden="true">•</span>
                    <span>{rank.title}</span>
                  </span>
                ) : null}
              </div>

              <h2 className="font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl lg:text-4xl">
                Git &amp; GitHub A-Z: Basic to Advance (সম্পূর্ণ বাংলা গাইড ও
                ভিডিও সিরিজ)
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                UIU Innovation Hub-এ অনুষ্ঠিত সেমিনারের অফিশিয়াল লার্নিং রিসোর্স
                — একদম শুরু থেকে প্রফেশনাল ভার্সন কন্ট্রোল, ব্রাঞ্চিং, পুল
                রিকোয়েস্ট এবং টিম কলাবোরেশন শিখুন ধাপে ধাপে।
              </p>

              {/* Slim Progress Bar for active learners */}
              {showInProgress ? (
                <div className="mt-6 max-w-xl rounded-2xl border border-border bg-background/70 p-4">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold sm:text-sm">
                    <span className="text-text-primary">
                      লার্নিং প্রোগ্রেস: {toBengaliNumber(percentComplete)}%
                      সম্পন্ন ({toBengaliNumber(completedCount)}/
                      {toBengaliNumber(totalEpisodes)} পর্ব)
                    </span>
                    <span className="text-gold">
                      {xp}/{maxXp} XP
                    </span>
                  </div>
                  <progress
                    className="bwr-progress block h-2.5 w-full"
                    max={totalEpisodes}
                    value={completedCount}
                    aria-label="Git & GitHub সিরিজের অগ্রগতি"
                  />
                </div>
              ) : null}

              {/* Dynamic CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                {showCompleted ? (
                  <Link
                    href="/blog?category=git-github#completion-badge"
                    className="inline-flex items-center gap-2 rounded-full bg-success px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span aria-hidden="true">🏆</span>
                    <span>সিরিজ সম্পন্ন! সার্টিফিকেট/ব্যাজ দেখুন</span>
                  </Link>
                ) : showInProgress && nextEpisode ? (
                  <Link
                    href={continueHref}
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <span>
                      {nextEpisode.partLabel} থেকে চালিয়ে যান → (Continue
                      Learning)
                    </span>
                  </Link>
                ) : (
                  <Link
                    href={startHref}
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <span>সিরিজটি শুরু করুন (পর্ব ০১)</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}

                <Link
                  href="/blog?category=git-github"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-5 py-3 text-sm font-semibold text-accent transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-white"
                >
                  <span>লার্নিং পাথ দেখুন</span>
                </Link>

                <Link
                  href="/videos?category=git-github"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  <span>ভিডিও প্লেলিস্ট দেখুন</span>
                  <span aria-hidden="true">▶</span>
                </Link>
              </div>
            </div>

            {/* Series Hero Banner (Image 0) */}
            <figure className="overflow-hidden rounded-3xl border border-border bg-surface shadow-md">
              <Image
                src="/images/git-github-series/series-hero-git-github-bangla.webp"
                alt="সহজ বাংলায় গিট ও গিটহাব: রাহাদ ও সাইফুলের গল্পে গল্পে জিরো থেকে প্রো"
                width={1280}
                height={720}
                sizes="(max-width: 1024px) 100vw, 440px"
                priority
                className="block h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border bg-surface-soft/80 px-4 py-2.5 text-center text-xs font-medium text-muted">
                সহজ বাংলায় গিট ও গিটহাব: রাহাদ ও সাইফুলের গল্পে গল্পে জিরো থেকে
                প্রো — blog-with-rafi × UIU Developer Hub
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
