import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "আমার সম্পর্কে | Blog with Rafi",
  description:
    "মুতাসিম ফুয়াদ রাফি — UIU-এর CSE শিক্ষার্থী; Full-Stack Web Development, DevOps, এবং LLM / Generative AI Research নিয়ে কাজ ও লেখালেখি।",
};

const learningAreas = [
  "LLM Token Minimization",
  "Full-Stack Web (MERN & Next.js)",
  "DevOps, Linux & OrbStack",
  "Python, NumPy & Selenium 4",
  "Software Engineering & DBMS",
  "Algorithms & Problem Solving",
];

const activeResearch = [
  {
    badge: "Final Year Design Project - I (CSE 4000A)",
    title: "LLM Input-Output Token Minimization",
    description:
      "Large Language Models (LLMs)-এ token খরচ কমিয়ে দক্ষতা বাড়ানোর জন্য undergraduate research করছি — বিশেষভাবে Chain-of-Thought (CoT) reasoning, Mixture of Experts (MoE) architecture, এবং Group Relative Policy Optimization (GRPO) integration নিয়ে।",
  },
  {
    badge: "Evaluation & Benchmarking",
    title: "LLM Baseline & RAG Pipelines",
    description:
      "GPU environment-এ Qwen-2.5-3B-এর মতো open-weight model দিয়ে baseline test pipeline তৈরি করছি এবং GSM8K, HotpotQA ও 2WikiMultihopQA-এর মতো multi-hop reasoning ও RAG dataset-এ performance মূল্যায়ন করছি।",
  },
];

const techStack = [
  "TypeScript",
  "React & Next.js",
  "MERN Stack",
  "Tailwind CSS",
  "Python",
  "NumPy",
  "Selenium 4",
  "Java (OOP)",
  "PHP (XAMPP)",
  "DBMS",
  "OrbStack & Linux",
  "Qwen-2.5-3B / RAG",
];

const writingTopics = [
  "LLM ও GenAI Research Notes",
  "Full-Stack Web Tutorial",
  "DevOps & Container Workflow",
  "Python & Selenium Automation",
  "Software Engineering ও DBMS",
  "Learning Journey Update",
];

const trainings = [
  {
    area: "Generative AI",
    detail: "Live Classes · Inception BD",
  },
  {
    area: "Data Science",
    detail: "Intensive Bootcamp · Oct 2025",
  },
  {
    area: "DevOps & Cloud",
    detail: "Linux & AWS · TrainWithShubham",
  },
  {
    area: "Full-Stack Web",
    detail: "MERN, TypeScript & Tailwind · Ostad",
  },
  {
    area: "Algorithms & CP",
    detail: "Competitive Programming · CPS Academy",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-linear-to-br from-surface via-surface-soft/80 to-background p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center rounded-full border border-border bg-surface-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                আমার সম্পর্কে · বাংলাদেশ
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
                হাই, আমি মুতাসিম ফুয়াদ রাফি।
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                আমি United International University (UIU)-এর B.Sc. in CSE
                (১০ম ট্রাইমেস্টার)-এর শিক্ষার্থী। Software Engineering, DevOps,
                এবং Generative AI / LLM Research-এর মাঝে সেতুবন্ধন তৈরি করছি।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="rounded-4xl border border-border bg-surface p-6 shadow-sm sm:p-8 lg:p-10">
            <SectionTitle
              title="আমি কে"
              description="আমার অ্যাকাডেমিক পরিচয় এবং এই dev log-এর পেছনের গল্প।"
            />
            <div className="space-y-4 text-sm leading-7 text-muted sm:text-base">
              <p>
                আমি মুতাসিম ফুয়াদ রাফি, বাংলাদেশ থেকে বলছি। বর্তমানে United
                International University (UIU)-তে Computer Science and
                Engineering-এ ১০ম ট্রাইমেস্টারে পড়াশোনা করছি।
              </p>
              <p>
                আমার কাজের মূল ফোকাস হলো আধুনিক Full-Stack Web Development ও
                Cloud/DevOps প্র্যাকটিসকে applied Generative AI রিসার্চের সাথে
                যুক্ত করা — যেন দক্ষ ও production-ready LLM সিস্টেম তৈরি করা
                যায়।
              </p>
              <p>
                কোডিংয়ের বাইরে পশুপাখি ভালোবাসি, অনুপম রায়ের বাংলা গান
                (বিশেষ করে &ldquo;ব্যথা নেই&rdquo;) শুনতে ভালো লাগে, আর নতুন
                জায়গা ঘুরতে পছন্দ করি — দেশে চট্টগ্রামের পাশাপাশি কাতার ও
                সৌদি আরব ভ্রমণের অভিজ্ঞতা আছে।
              </p>
            </div>
          </div>

          <div className="rounded-4xl border border-border bg-surface-soft p-6 shadow-sm sm:p-8 lg:p-10">
            <SectionTitle
              title="আমি কী শিখছি ও করছি"
              description="দক্ষ developer ও researcher হিসেবে এগোতে যেগুলোতে focus করছি।"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {learningAreas.map((area) => (
                <div
                  key={area}
                  className="rounded-2xl border border-border bg-surface p-4"
                >
                  <p className="text-sm font-semibold text-primary">{area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="গবেষণা ও বর্তমান প্রজেক্ট"
            description="যে রিসার্চ ও ইঞ্জিনিয়ারিং পাইপলাইন নিয়ে এখন কাজ করছি।"
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {activeResearch.map((item) => (
              <div
                key={item.title}
                className="rounded-4xl border border-border bg-surface p-6 shadow-sm sm:p-8"
              >
                <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                  {item.badge}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-primary sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="আমি কী লিখি"
            description="যে বিষয়গুলোকে note, tutorial, আর learning log-এ বদলে দিই।"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {writingTopics.map((topic) => (
              <div
                key={topic}
                className="rounded-2xl border border-border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
              >
                <p className="text-sm font-semibold text-primary sm:text-base">
                  {topic}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="আমার tech stack"
            description="ওয়েব ডেভেলপমেন্ট, অটোমেশন, DevOps ও AI রিসার্চে যে tools ব্যবহার করি।"
          />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="rounded-full border border-border bg-surface px-4 py-3 text-center text-sm font-medium text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-soft"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="ট্রেনিং ও বুটক্যাম্প"
            description="দক্ষতা বাড়াতে ২০২৫ সালে যেসব bootcamps ও masterclasses করেছি।"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trainings.map((item) => (
              <div
                key={item.area}
                className="rounded-2xl border border-border bg-background p-5 shadow-sm"
              >
                <p className="text-base font-semibold text-primary">
                  {item.area}
                </p>
                <p className="mt-2 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-soft px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-surface p-6 shadow-sm sm:p-8 lg:p-10">
            <SectionTitle
              title="আমার লক্ষ্য"
              description="ক্যারিয়ার ও এই blog-কে সামনে যেভাবে এগিয়ে নিতে চাই।"
            />
            <p className="max-w-3xl text-sm leading-7 text-muted sm:text-base">
              আমার লক্ষ্য হলো আধুনিক software engineering, cloud/DevOps
              practice, এবং applied Generative AI research-কে একত্রিত করে
              দক্ষ ও production-ready LLM এবং web সিস্টেম তৈরি করা — আর সেই
              পুরো শেখার journey-টা এই blog-এ সবার সাথে শেয়ার করা।
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Efficient LLM Systems",
                "Cloud & DevOps Mastery",
                "Clean Full-Stack Engineering",
              ].map((goal) => (
                <div
                  key={goal}
                  className="rounded-2xl border border-border bg-background px-4 py-3 text-sm font-medium text-primary"
                >
                  {goal}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover"
              >
                Dev Log পড়ুন
              </Link>
              <Link
                href="/videos"
                className="inline-flex items-center rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-soft"
              >
                ভিডিও দেখুন
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-border bg-surface-soft px-5 py-3 text-sm font-semibold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-soft"
              >
                যোগাযোগ করুন →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
