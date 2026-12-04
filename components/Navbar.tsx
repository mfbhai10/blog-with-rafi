"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { useGamification } from "@/components/GamificationProvider";
import { toBengaliNumber } from "@/lib/gamification";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { isHydrated, xp, completedCount, totalEpisodes, isAllComplete } =
    useGamification();

  const navLinks = [
    { label: "হোম", href: "/" },
    { label: "ব্লগ", href: "/blog" },
    { label: "ভিডিও", href: "/videos" },
    { label: "পোর্টফোলিও", href: "/portfolio" },
    { label: "আমার সম্পর্কে", href: "/about" },
  ];

  const hasStarted = isHydrated && (xp > 0 || completedCount > 0);
  const progressLabel = !isHydrated
    ? `🎯 0/${totalEpisodes} • শুরু করুন`
    : isAllComplete
      ? `🏆 ${xp} XP • ${toBengaliNumber(completedCount)}/${toBengaliNumber(totalEpisodes)}`
      : hasStarted
        ? `⚡ ${xp} XP • ${toBengaliNumber(completedCount)}/${toBengaliNumber(totalEpisodes)}`
        : `🎯 0/${toBengaliNumber(totalEpisodes)} • শুরু করুন`;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/80">
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Image
              src="/images/brand/logo.webp"
              alt=""
              width={32}
              height={32}
              priority
              className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
            />
            <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text font-heading text-lg font-bold tracking-tight text-transparent sm:text-xl">
              Blog with Rafi
            </span>
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-5 md:flex lg:gap-6">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "border-b-2 border-primary pb-0.5 text-primary"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/blog?category=git-github"
              className="hidden items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white xl:inline-flex"
            >
              <span aria-hidden="true">★</span>
              <span>Git &amp; GitHub সিরিজ</span>
            </Link>

            {/* Compact XP & Progress Pill */}
            <Link
              href="/blog?category=git-github"
              aria-label="Git & GitHub লার্নিং প্রোগ্রেস"
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 sm:inline-flex ${
                isAllComplete
                  ? "border-success/50 bg-success-soft text-success hover:border-success"
                  : hasStarted
                    ? "border-gold/40 bg-gold-soft text-gold hover:border-gold"
                    : "border-border bg-surface text-text-primary hover:border-accent/50 hover:text-accent"
              }`}
            >
              <span>{progressLabel}</span>
            </Link>

            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface/80 p-2 text-primary transition-colors hover:bg-surface"
                aria-label="Toggle menu"
              >
                <span
                  className={`block h-0.5 w-5 bg-primary transition-transform ${
                    isOpen ? "translate-y-2 rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-primary transition-opacity ${
                    isOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-primary transition-transform ${
                    isOpen ? "-translate-y-2 -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4 md:hidden">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <Link
                href="/blog?category=git-github"
                onClick={() => setIsOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3 py-2 text-xs font-semibold text-accent"
              >
                <span aria-hidden="true">★</span>
                <span>Git &amp; GitHub সিরিজ</span>
              </Link>

              <Link
                href="/blog?category=git-github"
                onClick={() => setIsOpen(false)}
                className={`inline-flex items-center justify-center rounded-full border px-3 py-2 text-xs font-semibold ${
                  isAllComplete
                    ? "border-success/50 bg-success-soft text-success"
                    : hasStarted
                      ? "border-gold/40 bg-gold-soft text-gold"
                      : "border-border bg-surface text-text-primary"
                }`}
              >
                {progressLabel}
              </Link>
            </div>

            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:bg-surface hover:text-primary"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
