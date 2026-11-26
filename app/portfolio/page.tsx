import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "পোর্টফোলিও | Blog with Rafi",
  description:
    "মুতাসিম ফুয়াদ রাফির Web Development, DevOps, Automation, এবং LLM Research প্রজেক্ট শোকেস।",
};

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  internalRoute?: string;
}

const projects: ProjectItem[] = [
  {
    title: "Blog with Rafi — Open Learning Hub",
    category: "Full-Stack / Static Web",
    description:
      "UIU-এর শিক্ষার্থী ও নতুন ডেভেলপারদের জন্য বাংলায় গোছানো ওপেন লার্নিং হাব — MDX সিরিজ ব্লগ, সেমিনার গাইড, ইন্টারেক্টিভ ভিডিও লাইব্রেরি এবং ডার্ক-মোড সাপোর্টসহ।",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "MDX"],
    githubUrl: "https://github.com/mfbhai10/blog-with-rafi",
    liveUrl: "https://blog-with-rafi.vercel.app",
    internalRoute: "/blog?category=git-github",
  },
  {
    title: "LLM Token Minimization Research Pipeline",
    category: "Generative AI / FYDP-I",
    description:
      "Final Year Design Project-এর অংশ হিসেবে Qwen-2.5-3B open-weight model-এর ওপর CoT, MoE এবং GRPO-ভিত্তিক input-output token minimization ও GSM8K/HotpotQA ইভ্যালুয়েশন পাইপলাইন।",
    tags: ["Python", "Qwen-2.5-3B", "CoT", "MoE & GRPO", "RAG Evaluation"],
    githubUrl: "https://github.com/mfbhai10/",
  },
  {
    title: "UCAM Portal Automation & Testing Suite",
    category: "Automation & QA",
    description:
      "Selenium 4 এবং Python ব্যবহার করে ইউনিভার্সিটি পোর্টালের গুরুত্বপূর্ণ ইউজার ফ্লো ও ফর্ম ভ্যালিডেশনের জন্য অটোমেটেড ব্রাউজার টেস্টিং ও স্ক্রিপ্টিং।",
    tags: ["Python", "Selenium 4", "Automation", "Browser Testing"],
    githubUrl: "https://github.com/mfbhai10/",
  },
  {
    title: "Developer Portfolio & MERN Web Apps",
    category: "Full-Stack Web",
    description:
      "MERN স্ট্যাক, TypeScript, Tailwind CSS ও OrbStack/Linux কন্টেইনারাইজড ওয়ার্কফ্লোতে তৈরি ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন এবং ব্যক্তিগত পোর্টফোলিও।",
    tags: ["MERN Stack", "TypeScript", "Tailwind CSS", "OrbStack", "Linux"],
    githubUrl: "https://github.com/mfbhai10/",
    liveUrl: "https://mfr-portfolio.vercel.app/",
  },
];

export default function PortfolioPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-linear-to-br from-surface via-surface-soft/80 to-background p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center rounded-full border border-border bg-surface-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                Portfolio Showcase
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
                আমার তৈরি কাজ ও প্রজেক্ট
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Full-Stack Web Development, Automation, DevOps, এবং LLM
                রিসার্চ নিয়ে আমি যেসব প্রজেক্টে কাজ করছি, তার বাছাইকৃত সংগ্রহ।
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="https://mfr-portfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover"
                >
                  মূল পোর্টফোলিও সাইট দেখুন ↗
                </a>
                <a
                  href="https://github.com/mfbhai10/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-soft"
                >
                  GitHub প্রোফাইল ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="প্রজেক্ট শোকেস"
            description="প্রতিটি প্রজেক্টের বিবরণ, ব্যবহৃত প্রযুক্তি, GitHub কোড এবং লাইভ ডেমো।"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col rounded-4xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:p-8"
              >
                <div className="mb-3">
                  <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    {project.category}
                  </span>
                </div>

                <h2 className="font-heading text-xl font-bold tracking-tight text-primary sm:text-2xl">
                  {project.title}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted sm:text-base">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex rounded-full border border-border bg-surface-soft px-3 py-1 text-xs font-medium text-text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-border bg-surface-soft px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-accent-soft hover:text-accent sm:text-sm"
                  >
                    GitHub ↗
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-primary-hover sm:text-sm"
                    >
                      Live Demo ↗
                    </a>
                  ) : null}

                  {project.internalRoute ? (
                    <Link
                      href={project.internalRoute}
                      className="inline-flex items-center rounded-full border border-accent/30 bg-accent-soft px-4 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white sm:text-sm"
                    >
                      সিরিজ দেখুন →
                    </Link>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
