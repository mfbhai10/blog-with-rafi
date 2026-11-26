/**
 * Central video configuration for Blog with Rafi.
 *
 * When your unlisted YouTube videos are ready, replace `DEMO_YOUTUBE_VIDEO_ID`
 * (or each item's `youtubeId`) with the real 11-character YouTube video ID.
 */
export const DEMO_YOUTUBE_VIDEO_ID = "M7lc1UVf-VE";

export type VideoCategory =
  | "Git & GitHub"
  | "Web Development"
  | "DSA & AI Lab";

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: VideoCategory;
  categorySlug: string;
  youtubeId: string;
  part?: number;
  partLabel?: string;
  blogSlug: string;
  isFeatured?: boolean;
}

export const VIDEO_CATEGORIES: Array<{
  label: string;
  value: VideoCategory | "All";
  slug: string;
  featured?: boolean;
}> = [
  { label: "সকল ভিডিও", value: "All", slug: "all" },
  {
    label: "Git & GitHub সিরিজ",
    value: "Git & GitHub",
    slug: "git-github",
    featured: true,
  },
  {
    label: "Web Development",
    value: "Web Development",
    slug: "web-development",
  },
  { label: "DSA & AI Lab", value: "DSA & AI Lab", slug: "dsa-ai-lab" },
];

/**
 * Resolve placeholder IDs like "DEMO_VIDEO_ID" to a working embeddable YouTube ID.
 */
export function resolveYoutubeId(youtubeId?: string): {
  resolvedId: string;
  isDemo: boolean;
} {
  const trimmed = youtubeId?.trim() ?? "";
  if (!trimmed || trimmed === "DEMO_VIDEO_ID") {
    return { resolvedId: DEMO_YOUTUBE_VIDEO_ID, isDemo: true };
  }
  return { resolvedId: trimmed, isDemo: false };
}

export function getYoutubeEmbedUrl(youtubeId?: string, autoplay = true): string {
  const { resolvedId } = resolveYoutubeId(youtubeId);
  const params = new URLSearchParams({
    rel: "0",
    ...(autoplay ? { autoplay: "1" } : {}),
  });
  return `https://www.youtube-nocookie.com/embed/${resolvedId}?${params.toString()}`;
}

export function getYoutubeWatchUrl(youtubeId?: string): string {
  const { resolvedId } = resolveYoutubeId(youtubeId);
  return `https://www.youtube.com/watch?v=${resolvedId}`;
}

export const videos: VideoItem[] = [
  {
    id: "git-github-01",
    part: 1,
    partLabel: "পর্ব ০১",
    title: "Git ও GitHub কী? কেন প্রতিটি ডেভেলপারের জন্য এটি অপরিহার্য",
    description:
      "ভার্শন কন্ট্রোলের মূল ধারণা, Local বনাম Remote রিপোজিটরি এবং আধুনিক টিমওয়ার্কের ভিত্তি সহজভাবে বুঝে নিন।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-01-intro",
    isFeatured: true,
  },
  {
    id: "git-github-02",
    part: 2,
    partLabel: "পর্ব ০২",
    title:
      "Git ইনস্টলেশন, কনফিগারেশন এবং প্রথম রিপোজিটরি (init, status, add, commit)",
    description:
      "শূন্য থেকে Git সেটআপ, user.name/email কনফিগারেশন এবং প্রথম commit করার স্টেপ-বাই-স্টেপ প্র্যাকটিক্যাল গাইড।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-02-install-first-repo",
    isFeatured: true,
  },
  {
    id: "git-github-03",
    part: 3,
    partLabel: "পর্ব ০৩",
    title:
      "GitHub অ্যাকাউন্ট সেটআপ, SSH Key এবং Remote Repository (push, pull, clone)",
    description:
      "নিরাপদ SSH Key তৈরি করে GitHub-এ যুক্ত করা এবং কোড push, pull ও clone করার বাস্তব অনুশীলন।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-03-github-ssh-remote",
    isFeatured: true,
  },
  {
    id: "git-github-04",
    part: 4,
    partLabel: "পর্ব ০৪",
    title: "Branching এবং Merging — টিমওয়ার্কের মূল ভিত্তি",
    description:
      "ফিচার ব্রাঞ্চ তৈরি করা, ব্রাঞ্চ সুইচ করা এবং মূল কোডবেইসে নিরাপদে merge করার workflow।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-04-branching-merging",
    isFeatured: true,
  },
  {
    id: "git-github-05",
    part: 5,
    partLabel: "পর্ব ০৫",
    title: "Merge Conflict সমাধান এবং Git History (log, diff, reset, revert)",
    description:
      "কনফ্লিক্ট দেখে ভয় না পেয়ে সঠিকভাবে সমাধান করা এবং ভুল commit undo করার নিরাপদ উপায়।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-05-merge-conflict-history",
    isFeatured: true,
  },
  {
    id: "git-github-06",
    part: 6,
    partLabel: "পর্ব ০৬",
    title:
      "Open Source ও টিম কলাবোরেশন — Fork, Pull Request (PR) এবং Code Review",
    description:
      "অন্যের প্রজেক্ট Fork করে Pull Request পাঠানো এবং প্রফেশনাল Code Review প্রক্রিয়া শেখা।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-06-open-source-pr-review",
    isFeatured: true,
  },
  {
    id: "git-github-07",
    part: 7,
    partLabel: "পর্ব ০৭",
    title:
      ".gitignore, README.md প্রফেশনাল ডকুমেন্টেশন এবং GitHub Pages ডিপ্লয়মেন্ট",
    description:
      "অপ্রয়োজনীয় ফাইল বাদ দেওয়া, সুন্দর README লেখা এবং ফ্রিতে প্রজেক্ট GitHub Pages-এ লাইভ করা।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "git-github-part-07-gitignore-readme-pages",
    isFeatured: true,
  },
  {
    id: "web-html-css",
    title: "HTML & CSS Layouts যা সত্যিই কাজ করে",
    description:
      "Responsive layout, spacing system, আর ছোট ছোট CSS decision দিয়ে page কেমন polished হয়, সেটা দেখো।",
    category: "Web Development",
    categorySlug: "web-development",
    youtubeId: "G3e-cpL7ofc",
    blogSlug: "how-i-started-web-development",
  },
  {
    id: "web-react-state",
    title: "React Component আর State সহজভাবে",
    description:
      "Component thinking, props, state, আর React code maintain করার সহজ pattern।",
    category: "Web Development",
    categorySlug: "web-development",
    youtubeId: "ysz5S6PUM-U",
    blogSlug: "reactjs-ki",
  },
  {
    id: "web-nextjs-router",
    title: "Beginners-এর জন্য Next.js App Router Basics",
    description:
      "Page, layout, আর server component নিয়ে focused guide, যাতে modern Next.js app confidently বানাতে পারো।",
    category: "Web Development",
    categorySlug: "web-development",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "why-i-built-blog-with-rafi",
  },
  {
    id: "dsa-ai-lab",
    title: "AI Lab Notes & Search Algorithms",
    description:
      "AI side-এর ছোট experiment, workflow, আর A* search-এর মতো core algorithm সহজ ভাষায়।",
    category: "DSA & AI Lab",
    categorySlug: "dsa-ai-lab",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "a-star-search-explained-simply",
  },
  {
    id: "dsa-patterns",
    title: "Interview আর Practice-এর জন্য DSA Pattern",
    description:
      "Array, recursion, আর problem-solving pattern-এর beginner-friendly overview, যা interview-এ বারবার আসে।",
    category: "DSA & AI Lab",
    categorySlug: "dsa-ai-lab",
    youtubeId: "8hly31xKli0",
    blogSlug: "a-star-search-explained-simply",
  },
];

export const pinnedHomeVideos = videos
  .filter((v) => v.category === "Git & GitHub")
  .sort((a, b) => (a.part ?? 99) - (b.part ?? 99))
  .slice(0, 3);
