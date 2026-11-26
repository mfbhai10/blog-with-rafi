import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";

type ContactItem = {
  label: string;
  description: string;
  href: string;
};

export const metadata: Metadata = {
  title: "যোগাযোগ | Blog with Rafi",
  description:
    "মুতাসিম ফুয়াদ রাফি-র সাথে Full-Stack Web, DevOps, LLM Research, এবং collaboration-এর জন্য যোগাযোগ করুন।",
};

const contactItems: ContactItem[] = [
  {
    label: "ইমেইল",
    description: "coding, project, বা collaboration নিয়ে সরাসরি message পাঠাও।",
    href: "mailto:mutasimfuadrafi10@gmail.com",
  },
  {
    label: "GitHub",
    description: "আমি যে code, project, আর repository বানাচ্ছি, সেগুলো দেখো।",
    href: "https://github.com/mfbhai10/",
  },
  {
    label: "LinkedIn",
    description:
      "পেশাদার আপডেট, collaboration, আর networking-এর জন্য যোগাযোগ করো।",
    href: "https://www.linkedin.com/in/mutasim-fuad-rafi-32b67828a/?skipRedirect=true",
  },
  {
    label: "পোর্টফোলিও",
    description: "selected project আর work sample এক জায়গায় দেখো।",
    href: "https://mfr-portfolio.vercel.app",
  },
];

export default function ContactPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-linear-to-br from-surface via-surface-soft/80 to-background p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center rounded-full border border-border bg-surface-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                যোগাযোগ
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
                যোগাযোগ
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Full-Stack Web, DevOps, LLM রিসার্চ, প্রজেক্ট, বা
                collaboration নিয়ে কথা বলতে চাইলে নির্দ্বিধায় যোগাযোগ করতে পারো।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            title="কীভাবে যোগাযোগ করবে"
            description="অনলাইনে আমাকে খুঁজে পাওয়ার কয়েকটা জায়গা।"
          />

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {contactItems.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-4xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                    {item.label}
                  </p>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-primary transition-colors duration-300 group-hover:text-accent">
                    {item.label}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                  <span className="mt-6 text-sm font-medium text-accent transition-colors duration-300 group-hover:text-primary">
                    {isExternal ? "লিংক খুলুন →" : "ইমেইল পাঠান →"}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-surface-soft p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              নোট
            </p>
            <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
              আপাতত email বা LinkedIn দিয়েই আমাকে সবচেয়ে ভালোভাবে পাওয়া যাবে।
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
