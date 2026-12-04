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
    title:
      "পর্ব ১: ভার্সন কন্ট্রোল কী? গিট এবং গিটহাবের গল্প — রাহাদ আর সাইফুলের ফাইনাল প্রোজেক্ট বিপর্যয়!",
    description:
      "রাহাদ ও সাইফুলের গল্পের মাধ্যমে ভার্সন কন্ট্রোলের মূল ধারণা, Git বনাম GitHub এবং কেন ফ্রেশারদের প্রথম দিন থেকেই এটি শেখা উচিত।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-01-what-is-version-control-git-vs-github",
    isFeatured: true,
  },
  {
    id: "git-github-02",
    part: 2,
    partLabel: "পর্ব ০২",
    title:
      "পর্ব ২: শুরু করার প্রস্তুতি — গিট ইনস্টলেশন, গিটহাব অ্যাকাউন্ট এবং টার্মিনালের জাদু",
    description:
      "টার্মিনালের ভয় কাটিয়ে Windows/macOS/Linux-এ Git ইনস্টল, বেসিক CLI কমান্ড ও গ্লোবাল পরিচয় কনফিগারেশন।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-02-git-installation-terminal-and-config",
    isFeatured: true,
  },
  {
    id: "git-github-03",
    part: 3,
    partLabel: "পর্ব ০৩",
    title:
      "পর্ব ৩: গিটের ভেতরের কারখানা — আর্কিটেকচার, ইনিশিয়ালাইজ, স্টেজিং ও প্রথম কমিট",
    description:
      "Working Directory, Staging Area (`git add`), Local Repository (`git commit`) এবং প্রফেশনাল কমিট মেসেজ লেখার কৌশল।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-03-git-architecture-staging-and-commit",
    isFeatured: true,
  },
  {
    id: "git-github-04",
    part: 4,
    partLabel: "পর্ব ০৪",
    title:
      "পর্ব ৪: টাইম মেশিনের চাবি — গিট হিস্ট্রি, হেড (HEAD) এবং ভুল শুধরে নেওয়ার (Undo) উপায়",
    description:
      "`git log`, `git diff`, `HEAD` পয়েন্টার এবং `restore`, `amend`, `reset` বনাম `revert` ব্যবহার করে নিরাপদে আনডু করার উপায়।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-04-git-head-history-and-undo",
    isFeatured: true,
  },
  {
    id: "git-github-05",
    part: 5,
    partLabel: "পর্ব ০৫",
    title:
      "পর্ব ৫: লোকাল থেকে ক্লাউডে — রিমোট রিপোজিটরি কানেক্ট, এসএসএইচ কী (SSH Key), পুশ, পুল ও ক্লোন",
    description:
      "SSH Key তৈরি করে গিটহাবে যুক্ত করা, রিমোট `origin` কানেক্ট করা এবং `push`, `pull`, `fetch`, `clone` ও VS Code-এ কাজ করা।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-05-remote-ssh-push-pull-clone-vscode",
    isFeatured: true,
  },
  {
    id: "git-github-06",
    part: 6,
    partLabel: "পর্ব ০৬",
    title:
      "পর্ব ৬: স্মার্ট ডেভেলপারের শর্টকাট — গিটইগনোর (.gitignore), মার্কডাউন (README.md) ও গিট অ্যালিয়াস",
    description:
      "সিক্রেট `.env` ও `node_modules` বাদ দেওয়া, মার্কডাউনে প্রফেশনাল README লেখা এবং Git Aliases দিয়ে দ্রুত কাজ করার কৌশল।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-06-gitignore-markdown-and-git-aliases",
    isFeatured: true,
  },
  {
    id: "git-github-07",
    part: 7,
    partLabel: "পর্ব ০৭",
    title:
      "পর্ব ৭: সমান্তরাল মহাবিশ্ব — ব্রাঞ্চিং এবং মার্জিং (Branching, Merging, ২-ওয়ে ও ৩-ওয়ে মার্জ)",
    description:
      "মূল `main` ব্রাঞ্চ নিরাপদ রেখে ফিচার ব্রাঞ্চে কাজ করা এবং ২-ওয়ে Fast-Forward বনাম ৩-ওয়ে Merge বোঝার সহজ গাইড।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-07-branching-merging-2way-3way",
    isFeatured: true,
  },
  {
    id: "git-github-08",
    part: 8,
    partLabel: "পর্ব ০৮",
    title:
      "পর্ব ৮: যখন দুজন একসাথে একই লাইন বদলায় — মার্জ কনফ্লিক্ট (Merge Conflict) ও এর সমাধান",
    description:
      "কনফ্লিক্ট মার্কার বোঝা এবং লোকালি টার্মিনাল, VS Code ও সরাসরি গিটহাব ওয়েবসাইটে সহজভাবে Merge Conflict সমাধান করা।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-08-merge-conflict-resolution",
    isFeatured: true,
  },
  {
    id: "git-github-09",
    part: 9,
    partLabel: "পর্ব ০৯",
    title:
      "পর্ব ৯: টিমওয়ার্কের আসল মজা — কোলাবোরেশন, গিটহাব ইস্যু (Issues) এবং পুল রিকোয়েস্ট (Pull Request)",
    description:
      "টিমমেটদের কোলাবোরেটর হিসেবে যুক্ত করা, GitHub Issues দিয়ে টাস্ক সাজানো এবং Pull Request ও Code Review ওয়ার্কফ্লো।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-09-collaboration-pull-requests-and-issues",
    isFeatured: true,
  },
  {
    id: "git-github-10",
    part: 10,
    partLabel: "পর্ব ১০",
    title:
      "পর্ব ১০: ওপেন সোর্স দুনিয়ায় প্রবেশ — ফর্ক (Fork), ক্লোন এবং অন্যের প্রোজেক্টে কন্ট্রিবিউশন",
    description:
      "Fork বনাম Clone-এর পার্থক্য, `upstream` সিংক এবং Hacktoberfest বা GSoC-র মতো ওপেন সোর্স প্রোজেক্টে প্রথম PR পাঠানো।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-10-open-source-fork-clone-and-contribution",
    isFeatured: true,
  },
  {
    id: "git-github-11",
    part: 11,
    partLabel: "পর্ব ১১",
    title:
      "পর্ব ১১: বিনামূল্যে নিজের ওয়েবসাইট লাইভ করুন — গিটহাব পেজেস (GitHub Pages) এবং ফুল ওয়েবসাইট আপলোড",
    description:
      "কোনো টাকা খরচ না করেই মাত্র ৫ ধাপে HTML, CSS ও JavaScript ওয়েবসাইট GitHub Pages-এ পাবলিশ ও অটো-আপডেট করা।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-11-github-pages-free-website-hosting",
    isFeatured: true,
  },
  {
    id: "git-github-12",
    part: 12,
    partLabel: "পর্ব ১২",
    title:
      "পর্ব ১২: ফ্রেশারদের সম্পূর্ণ গিট ও গিটহাব চিটশিট এবং ইউআইইউ ডেভেলপার হাব প্র্যাকটিস গাইড",
    description:
      "সব দরকারি কমান্ডের চিটশিট, গিটহাব প্রোফাইল README সাজানোর টিপস এবং ১৫ মিনিটের হ্যান্ডস-অন সেমিনার মিনি ল্যাব।",
    category: "Git & GitHub",
    categorySlug: "git-github",
    youtubeId: "DEMO_VIDEO_ID",
    blogSlug: "blog-12-complete-cheatsheet-and-uiu-seminar-lab",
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
