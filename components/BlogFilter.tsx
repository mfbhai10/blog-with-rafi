"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";
import LearningPathRoadmap from "@/components/LearningPathRoadmap";
import { useGamification } from "@/components/GamificationProvider";
import { categoryToSlug, resolveCategoryParam } from "@/lib/categories";
import { toBengaliNumber } from "@/lib/gamification";

type PostPreview = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
  series?: string;
  part?: number;
  partLabel?: string;
};

interface BlogFilterProps {
  posts: PostPreview[];
  categories: string[];
}

export default function BlogFilter({ posts, categories }: BlogFilterProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { isHydrated, isEpisodeCompleted, totalEpisodes } = useGamification();

  const [gitViewMode, setGitViewMode] = useState<"path" | "grid">("path");

  // Support both ?category=git-github (preferred) and legacy ?topic=...
  const rawQuery =
    searchParams.get("category")?.trim() ??
    searchParams.get("topic")?.trim() ??
    "";

  const matchedCategory = useMemo(() => {
    if (!rawQuery) return null;
    return resolveCategoryParam(rawQuery, categories);
  }, [rawQuery, categories]);

  const isTagFilter = Boolean(rawQuery) && matchedCategory === null;
  const isGitCategory = matchedCategory === "Git & GitHub";

  const filtered = useMemo(() => {
    if (!rawQuery) {
      // Show non-series newest posts + Git & GitHub posts in ascending part order (part 1 -> 7)
      const gitPosts = posts
        .filter((p) => p.category === "Git & GitHub")
        .sort((a, b) => (a.part ?? 999) - (b.part ?? 999));
      const otherPosts = posts.filter((p) => p.category !== "Git & GitHub");
      return [...gitPosts, ...otherPosts];
    }

    if (matchedCategory) {
      const catPosts = posts.filter((p) => p.category === matchedCategory);

      // Ascending Part Order (পর্ব ০১ → পর্ব ০৭) for Git & GitHub series
      if (matchedCategory === "Git & GitHub") {
        return [...catPosts].sort((a, b) => (a.part ?? 999) - (b.part ?? 999));
      }

      return catPosts;
    }

    const lowerQuery = rawQuery.toLowerCase();
    return posts.filter(
      (p) =>
        p.category.toLowerCase() === lowerQuery ||
        p.tags.some((tag) => tag.toLowerCase() === lowerQuery),
    );
  }, [rawQuery, matchedCategory, posts]);

  function selectCategory(cat: string) {
    if (cat === "All") {
      router.replace(pathname, { scroll: false });
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete("topic");
    params.set("category", categoryToSlug(cat));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="space-y-8">
      <div className="rounded-4xl border border-border bg-surface px-5 py-6 shadow-sm sm:px-6 sm:py-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <SectionTitle
            title="ক্যাটাগরি"
            description="নীচ থেকে একটা ক্যাটাগরি সিলেক্ট করে পোস্ট ফিল্টার করুন।"
          />

          {/* View Switcher (পাথ / গ্রিড) for Git & GitHub Learning Path */}
          {isGitCategory ? (
            <div
              role="group"
              aria-label="ভিউ মোড পরিবর্তন করুন"
              className="inline-flex self-start rounded-full border border-border bg-surface-soft p-1"
            >
              <button
                type="button"
                aria-pressed={gitViewMode === "path"}
                onClick={() => setGitViewMode("path")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  gitViewMode === "path"
                    ? "bg-accent text-white shadow-sm"
                    : "text-muted hover:text-text-primary"
                }`}
              >
                🧭 পাথ ভিউ
              </button>
              <button
                type="button"
                aria-pressed={gitViewMode === "grid"}
                onClick={() => setGitViewMode("grid")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  gitViewMode === "grid"
                    ? "bg-accent text-white shadow-sm"
                    : "text-muted hover:text-text-primary"
                }`}
              >
                ⊞ গ্রিড ভিউ
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={!rawQuery}
            onClick={() => selectCategory("All")}
            className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              !rawQuery
                ? "border border-accent bg-accent text-white"
                : "border border-border bg-surface-soft text-primary hover:bg-accent-soft hover:text-accent"
            }`}
          >
            সকল
          </button>

          {categories.map((cat) => {
            const isGitSeries = cat === "Git & GitHub";
            const isSelected = matchedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isSelected
                    ? "border border-accent bg-accent text-white shadow-sm"
                    : isGitSeries
                      ? "border border-accent/40 bg-accent-soft text-accent hover:bg-accent hover:text-white"
                      : "border border-border bg-surface-soft text-primary hover:bg-accent-soft hover:text-accent"
                }`}
              >
                {isGitSeries ? <span aria-hidden="true">★</span> : null}
                <span>{cat}</span>
                {isGitSeries ? (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-accent text-white"
                    }`}
                  >
                    Seminar
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {isGitCategory ? (
          <p className="mt-4 text-sm text-muted">
            UIU Developer Hub সেমিনার সিরিজ: পোস্টগুলো{" "}
            <strong className="font-semibold text-text-primary">
              পর্ব ০১ থেকে পর্ব {toBengaliNumber(totalEpisodes)}
            </strong>{" "}
            ক্রমানুসারে (Ascending Part Order) সাজানো হয়েছে।
          </p>
        ) : null}

        {isTagFilter ? (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>
              টপিক ফিল্টার:{" "}
              <strong className="font-semibold text-primary">{rawQuery}</strong>
            </span>
            <button
              type="button"
              onClick={() => selectCategory("All")}
              className="rounded-full border border-border bg-surface-soft px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-accent-soft hover:text-accent"
            >
              ফিল্টার মুছুন
            </button>
          </div>
        ) : null}
      </div>

      {/* Duolingo Learning Path View vs Standard Card Grid */}
      {isGitCategory && gitViewMode === "path" ? (
        <LearningPathRoadmap />
      ) : (
        <div>
          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((post) => (
                <BlogCard
                  key={post.slug}
                  title={post.title}
                  description={post.description}
                  category={post.category}
                  date={post.date}
                  readingTime={post.readingTime}
                  href={`/blog/${post.slug}`}
                  tags={post.tags}
                  partLabel={post.partLabel}
                  featured={post.category === "Git & GitHub"}
                  completed={isHydrated && isEpisodeCompleted(post.slug)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-4xl border border-dashed border-border bg-surface-soft py-12 text-center">
              <p className="text-muted">
                এই ক্যাটাগরিতে কোনো পোস্ট পাওয়া যায়নি।
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
