import fs from "fs";
import path from "path";
import { cache } from "react";
import matter from "gray-matter";
import readingTime from "reading-time";
import {
  CATEGORY_ORDER,
  CATEGORY_SLUG_MAP,
  categoryToSlug,
} from "@/lib/categories";

export { CATEGORY_ORDER, CATEGORY_SLUG_MAP, categoryToSlug };

// TypeScript interfaces
export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  series?: string;
  part?: number;
  partLabel?: string;
  youtubeId?: string;
  coverImage?: string;
}

export interface Post extends PostFrontmatter {
  slug: string;
  content: string;
  readingTime: string;
}

export interface PostPreview extends PostFrontmatter {
  slug: string;
  readingTime: string;
}

// Path to blog content directory
const postsDirectory = path.join(process.cwd(), "content", "blog");

/**
 * Get all blog post slugs
 */
export const getAllPostSlugs = cache((): string[] => {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const files = fs.readdirSync(postsDirectory);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
});

/**
 * Parse a single MDX file and return post data
 */
function parsePost(filePath: string, slug: string): Post {
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  const frontmatter = data as PostFrontmatter;
  const readTime = readingTime(content);

  return {
    slug,
    content,
    readingTime: `${new Intl.NumberFormat("bn-BD").format(
      Math.max(1, Math.round(readTime.minutes)),
    )} মিনিট পড়া`,
    ...frontmatter,
  };
}

/**
 * Get a single post by slug
 */
export const getPostBySlug = cache((slug: string): Post | null => {
  try {
    const filePath = path.join(postsDirectory, `${slug}.mdx`);

    if (!fs.existsSync(filePath)) {
      return null;
    }

    return parsePost(filePath, slug);
  } catch (error) {
    console.error(`Error reading post: ${slug}`, error);
    return null;
  }
});

/**
 * Get all posts with previews (frontmatter + reading time)
 * Sorted by date (newest first)
 */
export const getAllPosts = cache((): PostPreview[] => {
  const slugs = getAllPostSlugs();

  const posts = slugs
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) return null;

      const preview: PostPreview = {
        slug: post.slug,
        title: post.title,
        description: post.description,
        date: post.date,
        category: post.category,
        tags: post.tags ?? [],
        readingTime: post.readingTime,
        series: post.series,
        part: post.part,
        partLabel: post.partLabel,
        youtubeId: post.youtubeId,
        coverImage: post.coverImage,
      };

      return preview;
    })
    .filter((post): post is PostPreview => post !== null);

  // Sort by date (newest first), tie-break by part ascending
  return posts.sort((a, b) => {
    const dateDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (dateDiff !== 0) return dateDiff;
    return (a.part ?? 999) - (b.part ?? 999);
  });
});

/**
 * Order categories with Git & GitHub featured first, then standard order.
 */
export function getOrderedCategories(posts: PostPreview[]): string[] {
  const present = new Set(posts.map((p) => p.category));
  const ordered: string[] = [];

  for (const cat of CATEGORY_ORDER) {
    if (present.has(cat)) {
      ordered.push(cat);
      present.delete(cat);
    }
  }

  for (const remaining of Array.from(present).sort()) {
    ordered.push(remaining);
  }

  return ordered;
}

/**
 * Get ordered series episodes for the Git & GitHub learning path.
 */
export const getSeriesEpisodes = cache(() => {
  return getAllPosts()
    .filter((post) => post.category === "Git & GitHub")
    .sort((a, b) => (a.part ?? 999) - (b.part ?? 999))
    .map((post, index) => ({
      slug: post.slug,
      title: post.title,
      description: post.description,
      part: post.part ?? index + 1,
      partLabel:
        post.partLabel ??
        `পর্ব ${new Intl.NumberFormat("bn-BD", { minimumIntegerDigits: 2 }).format(post.part ?? index + 1)}`,
      readingTime: post.readingTime,
      youtubeId: post.youtubeId ?? "DEMO_VIDEO_ID",
    }));
});

/**
 * Get previous and next posts in the same series (ordered by ascending part).
 */
export function getAdjacentSeriesPosts(currentPost: Post): {
  prev: PostPreview | null;
  next: PostPreview | null;
} {
  if (!currentPost.series && currentPost.part === undefined) {
    return { prev: null, next: null };
  }

  const seriesPosts = getAllPosts()
    .filter((p) =>
      currentPost.series
        ? p.series === currentPost.series
        : p.category === currentPost.category && p.part !== undefined,
    )
    .sort((a, b) => (a.part ?? 999) - (b.part ?? 999));

  const index = seriesPosts.findIndex((p) => p.slug === currentPost.slug);
  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: index > 0 ? seriesPosts[index - 1] : null,
    next: index < seriesPosts.length - 1 ? seriesPosts[index + 1] : null,
  };
}

/**
 * Get posts by category
 */
export function getPostsByCategory(category: string): PostPreview[] {
  return getAllPosts().filter((post) => post.category === category);
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  return getOrderedCategories(getAllPosts());
}

/**
 * Search posts by title or description
 */
export function searchPosts(query: string): PostPreview[] {
  const lowerQuery = query.toLowerCase();
  return getAllPosts().filter(
    (post) =>
      post.title.toLowerCase().includes(lowerQuery) ||
      post.description.toLowerCase().includes(lowerQuery),
  );
}
