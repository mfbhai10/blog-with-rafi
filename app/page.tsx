import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";
import TopicPill from "@/components/TopicPill";
import HomeVideoSection from "@/components/HomeVideoSection";
import { categoryToSlug } from "@/lib/categories";
import { getAllPosts, getOrderedCategories } from "@/lib/posts";
import { pinnedHomeVideos } from "@/lib/videos";

export default function HomePage() {
  const allPosts = getAllPosts();

  // Highlight starting posts of the Git & GitHub seminar series + latest non-series post
  const gitStarterPosts = allPosts
    .filter((post) => post.category === "Git & GitHub")
    .sort((a, b) => (a.part ?? 999) - (b.part ?? 999))
    .slice(0, 2);

  const otherRecentPosts = allPosts.filter(
    (post) => post.category !== "Git & GitHub",
  );

  const latestPosts = [...gitStarterPosts, ...otherRecentPosts].slice(0, 3);

  const categoryCounts = new Map<string, number>();
  for (const post of allPosts) {
    categoryCounts.set(
      post.category,
      (categoryCounts.get(post.category) ?? 0) + 1,
    );
  }
  const orderedCategories = getOrderedCategories(allPosts);
  const topics = orderedCategories.map((name) => ({
    name,
    count: categoryCounts.get(name) ?? 0,
    featured: name === "Git & GitHub",
  }));

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden px-6 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:gap-10">
          <div className="relative">
            <div className="mb-5 inline-flex items-center rounded-full border border-border bg-surface/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted shadow-sm backdrop-blur">
              Mutasim Fuad Rafi · UIU CSE
            </div>

            <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl xl:text-7xl">
              হাই, আমি রাফি। আমার dev log-এ স্বাগতম।
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:mt-8 sm:text-lg sm:leading-8 lg:text-xl">
              আমি মুতাসিম ফুয়াদ রাফি, UIU-এর CSE শিক্ষার্থী। Full-Stack Web,
              DevOps, এবং LLM token minimization রিসার্চ নিয়ে আমার শেখা ও কাজের
              অভিজ্ঞতা সহজ ভাষায় শেয়ার করি।
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-full border border-primary/30 bg-linear-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-surface shadow-lg shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-7 sm:text-base"
              >
                ব্লগ পড়ুন
              </Link>
              <Link
                href="/videos"
                className="inline-flex items-center justify-center rounded-full border border-border bg-surface/80 px-6 py-3.5 text-sm font-semibold text-primary shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface hover:shadow-md sm:px-7 sm:text-base"
              >
                ভিডিও দেখুন
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-6 py-3.5 text-sm font-semibold text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary sm:px-7 sm:text-base"
              >
                পোর্টফোলিও দেখুন
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[1.75rem] border border-border bg-surface/85 p-5 shadow-md backdrop-blur sm:p-6 lg:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="text-sm font-semibold text-primary">
                    শেখার সারাংশ
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    আমি যেসব জিনিসে সময় দিচ্ছি, তার ছোট্ট সারাংশ এখানে।
                  </p>
                </div>
                <div className="h-11 w-11 rounded-2xl bg-linear-to-br from-primary/20 to-accent/20" />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    label: "Full-Stack Web",
                    value: "MERN, TypeScript, Next.js",
                  },
                  {
                    label: "LLM Research",
                    value: "CoT, MoE, GRPO & evals",
                  },
                  {
                    label: "DevOps & Linux",
                    value: "OrbStack & containers",
                  },
                  {
                    label: "Python & Testing",
                    value: "NumPy, Selenium 4, DBMS",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-border bg-background/70 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <p className="text-sm font-semibold text-primary">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Seminar Series Banner */}
      <section className="px-4 pb-8 pt-2 sm:px-6 sm:pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-4xl border border-accent/40 bg-linear-to-br from-primary/10 via-surface to-accent/15 p-6 shadow-md sm:p-8 lg:p-10">
            <div className="max-w-4xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                <span aria-hidden="true">★</span>
                <span>UIU DEVELOPERS HUB-COMMUNITY SEMINAR SPECIAL</span>
              </div>

              <h2 className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl">
                Git &amp; GitHub A-Z: Basic to Advance (সম্পূর্ণ বাংলা গাইড ও
                ভিডিও সিরিজ)
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-text-primary/85 sm:text-base sm:leading-8">
                UIU Innovation Hub-এ অনুষ্ঠিত সেমিনারের অফিশিয়াল লার্নিং
                রিসোর্স — একদম শুরু থেকে প্রফেশনাল ভার্সন কন্ট্রোল, ব্রাঞ্চিং,
                পুল রিকোয়েস্ট এবং টিম কলাবোরেশন শিখুন ধাপে ধাপে।
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/blog?category=git-github"
                  className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span>সিরিজটি পড়ুন</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/videos?category=git-github"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  <span>ভিডিও প্লেলিস্ট দেখুন</span>
                  <span aria-hidden="true">▶</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Latest Dev Logs */}
      <section className="px-4 py-14 sm:px-6 sm:py-18">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-linear-to-br from-background via-surface-soft/60 to-background p-6 sm:p-8 lg:p-10">
            <SectionTitle
              title="সর্বশেষ Dev Log"
              description="Git & GitHub সেমিনার সিরিজ এবং আমার শেখার journey থেকে সাম্প্রতিক লেখা।"
            />

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {latestPosts.map((post) => (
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
                />
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-soft"
              >
                সব লেখা দেখুন
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Browse by Topic */}
      <section className="bg-surface px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start">
            <div className="rounded-4xl border border-border bg-surface-soft p-6 sm:p-8 lg:p-10">
              <SectionTitle
                title="বিষয় অনুযায়ী পড়ুন"
                description="যে বিষয়গুলো এখন সবচেয়ে কাজে লাগবে, সেগুলো বেছে নাও।"
              />
              <p className="max-w-xl text-sm leading-7 text-muted sm:text-base">
                প্রতিটি topic-এ ছোট, পরিষ্কার, আর practical লেখা গুছিয়ে রাখা
                আছে, যাতে তুমি নিজের শেখার গতি অনুযায়ী এগোতে পারো।
              </p>
            </div>

            <div className="rounded-4xl border border-border bg-background p-6 sm:p-8 lg:p-10">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {topics.map((topic) => (
                  <TopicPill
                    key={topic.name}
                    label={topic.name}
                    count={topic.count}
                    featured={topic.featured}
                    href={`/blog?category=${encodeURIComponent(categoryToSlug(topic.name))}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Video Learning Glimpse (Pinned first 3 Git & GitHub demo cards) */}
      <section className="bg-surface-soft px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-background/75 p-6 sm:p-8 lg:p-10">
            <SectionTitle
              title="ভিডিও শেখার ঝলক"
              description="Git & GitHub সেমিনার সিরিজের প্রথম ৩টি পর্ব — প্লে করুন অথবা সরাসরি নোট পড়ুন।"
            />

            <HomeVideoSection videos={pinnedHomeVideos} />

            <div className="mt-8 flex justify-center">
              <Link
                href="/videos"
                className="inline-flex items-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-soft"
              >
                সব ভিডিও দেখুন
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Portfolio Preview */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-linear-to-br from-primary/10 via-surface to-accent/10 p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-center">
              <div>
                <div className="mb-4 inline-flex items-center rounded-full border border-border bg-surface/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  Portfolio
                </div>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                  আমার কাজগুলো দেখে নাও
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                  আমি কী কী বানিয়েছি আর কোন project-এ কাজ করেছি, একবার দেখে নাও।
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-surface shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    প্রজেক্ট শোকেস দেখুন
                  </Link>
                  <a
                    href="https://mfr-portfolio.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-soft"
                  >
                    লাইভ পোর্টফোলিও ↗
                  </a>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  { label: "Frontend", value: "UI, layout, polish" },
                  { label: "Project work", value: "Build, ship, iterate" },
                  { label: "Case studies", value: "Clear process" },
                  { label: "Live demos", value: "Quick preview" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-border bg-surface p-4"
                  >
                    <p className="text-sm font-semibold text-primary">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. About Preview */}
      <section className="bg-background px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] lg:items-start">
            <div className="rounded-4xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
              <SectionTitle
                title="আমার সম্পর্কে"
                description="মুতাসিম ফুয়াদ রাফি কে, আর এই blog-এ কী পাওয়া যাবে।"
              />
              <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
                আমি মুতাসিম ফুয়াদ রাফি — বাংলাদেশের United International
                University (UIU)-এর CSE (১০ম ট্রাইমেস্টার) শিক্ষার্থী। বর্তমানে
                Final Year Design Project-এ LLM-এর input-output token
                minimization (CoT, MoE, GRPO) নিয়ে রিসার্চ করছি, পাশাপাশি
                MERN, Next.js, DevOps ও containerized workflow নিয়ে কাজ করছি।
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center rounded-full border border-border bg-surface-soft px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface"
              >
                আরও পড়ুন
              </Link>
            </div>

            <div className="rounded-4xl border border-border bg-surface-soft p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted">
                আমি যেগুলোতে ফোকাস করছি
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  "Generative AI & LLM Research",
                  "Full-Stack Web (MERN & Next.js)",
                  "DevOps, Linux & OrbStack",
                  "Python, Automation & DBMS",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-medium text-primary"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
