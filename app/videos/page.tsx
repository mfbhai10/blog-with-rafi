import { Suspense } from "react";
import type { Metadata } from "next";
import VideoFilter from "@/components/VideoFilter";
import { videos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "ভিডিও থেকে শেখা | Blog with Rafi",
  description:
    "Git & GitHub সেমিনার সিরিজ, Web Development, এবং DSA & AI Lab শেখার জন্য বাংলা ভিডিও লাইব্রেরি ও রিসোর্স।",
};

export default function VideosPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-4xl border border-border bg-linear-to-br from-surface via-surface-soft/80 to-background p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center rounded-full border border-border bg-surface-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
                ভিডিও লাইব্রেরি · Interactive Player
              </div>

              <h1 className="font-heading text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
                ভিডিও থেকে শেখা
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                UIU সেমিনার সিরিজ, Web Development, এবং DSA &amp; AI Lab শেখার
                জন্য প্র্যাকটিক্যাল ভিডিও রিসোর্স — সরাসরি ওয়েবসাইটে দেখুন অথবা
                YouTube ও ব্লগ নোটে যান।
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base">
                প্রতিটি ভিডিও কার্ড থেকে সরাসরি{" "}
                <strong className="font-semibold text-primary">প্লে করুন</strong>
                ,{" "}
                <strong className="font-semibold text-primary">
                  YouTube-এ দেখুন
                </strong>
                , অথবা সংশ্লিষ্ট{" "}
                <strong className="font-semibold text-primary">
                  ব্লগ নোট পড়ুন
                </strong>{" "}
                বাটনে ক্লিক করতে পারেন।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Suspense
            fallback={
              <div className="rounded-4xl border border-border bg-surface p-8 text-sm text-muted">
                ভিডিও লাইব্রেরি লোড হচ্ছে...
              </div>
            }
          >
            <VideoFilter videos={videos} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
