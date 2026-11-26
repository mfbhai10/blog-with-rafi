"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";

type PostPreview = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
};

interface BlogFilterProps {
  posts: PostPreview[];
  categories: string[];
}

export default function BlogFilter({ posts, categories }: BlogFilterProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawTopic = searchParams.get("topic")?.trim() ?? "";

  const matchedCategory = useMemo(() => {
    if (!rawTopic) return "All";
    const found = categories.find(
      (cat) => cat.toLowerCase() === rawTopic.toLowerCase(),
    );
    return found ?? null;
  }, [rawTopic, categories]);

  const selectedCategory = matchedCategory ?? "All";
  const isTagFilter = Boolean(rawTopic) && matchedCategory === null;

  const filtered = useMemo(() => {
    if (!rawTopic) return posts;

    if (matchedCategory) {
      return posts.filter((p) => p.category === matchedCategory);
    }

    const lowerTopic = rawTopic.toLowerCase();
    return posts.filter(
      (p) =>
        p.category.toLowerCase() === lowerTopic ||
        p.tags.some((tag) => tag.toLowerCase() === lowerTopic),
    );
  }, [rawTopic, matchedCategory, posts]);

  function selectCategory(cat: string) {
    if (cat === "All") {
      router.replace(pathname, { scroll: false });
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("topic", cat);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="space-y-8">
      <div className="rounded-4xl border border-border bg-surface px-5 py-6 shadow-sm sm:px-6 sm:py-7">
        <SectionTitle
          title="ক্যাটাগরি"
          description="নীচ থেকে একটা ক্যাটাগরি সিলেক্ট করে পোস্ট ফিল্টার করুন।"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={!rawTopic || (selectedCategory === "All" && !isTagFilter)}
            onClick={() => selectCategory("All")}
            className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              !rawTopic
                ? "border border-accent bg-accent text-white"
                : "border border-border bg-surface-soft text-primary hover:bg-accent-soft hover:text-accent"
            }`}
          >
            সকল
          </button>

          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              aria-pressed={matchedCategory === cat}
              onClick={() => selectCategory(cat)}
              className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                matchedCategory === cat
                  ? "border border-accent bg-accent text-white"
                  : "border border-border bg-surface-soft text-primary hover:bg-accent-soft hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isTagFilter ? (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>
              টপিক ফিল্টার:{" "}
              <strong className="font-semibold text-primary">{rawTopic}</strong>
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
              />
            ))}
          </div>
        ) : (
          <div className="rounded-4xl border border-dashed border-border bg-surface-soft py-12 text-center">
            <p className="text-muted">এই ক্যাটাগরিতে কোনো পোস্ট পাওয়া যায়নি।</p>
          </div>
        )}
      </div>
    </div>
  );
}
