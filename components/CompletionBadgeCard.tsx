"use client";

import { useState } from "react";
import { useGamification } from "@/components/GamificationProvider";
import { toBengaliNumber } from "@/lib/gamification";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function CompletionBadgeCard() {
  const {
    isHydrated,
    isAllComplete,
    completedCount,
    totalEpisodes,
    xp,
    maxXp,
    rank,
    studentName,
    setStudentName,
  } = useGamification();

  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string>("");

  async function handleDownloadBadge() {
    if (!isAllComplete || isGenerating) return;
    setIsGenerating(true);
    setDownloadStatus("");

    try {
      // Edge Case #7: Wait for custom Google Fonts before drawing Canvas text
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready;
      }

      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 630;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        throw new Error("Canvas context unavailable");
      }

      // 1. Deep Midnight Navy Background
      const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
      bgGrad.addColorStop(0, "#060913");
      bgGrad.addColorStop(0.55, "#0B101E");
      bgGrad.addColorStop(1, "#131B31");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1200, 630);

      // 2. Ambient Indigo / Purple / Emerald Radial Glows
      const purpleGlow = ctx.createRadialGradient(180, 90, 20, 180, 90, 420);
      purpleGlow.addColorStop(0, "rgba(139, 92, 246, 0.24)");
      purpleGlow.addColorStop(1, "rgba(139, 92, 246, 0)");
      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, 1200, 630);

      const emeraldGlow = ctx.createRadialGradient(
        1020,
        540,
        20,
        1020,
        540,
        420,
      );
      emeraldGlow.addColorStop(0, "rgba(16, 185, 129, 0.22)");
      emeraldGlow.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = emeraldGlow;
      ctx.fillRect(0, 0, 1200, 630);

      // 3. Outer Card Frame
      drawRoundedRect(ctx, 42, 42, 1116, 546, 32);
      ctx.fillStyle = "rgba(15, 22, 41, 0.85)";
      ctx.fill();

      const borderGrad = ctx.createLinearGradient(42, 42, 1158, 588);
      borderGrad.addColorStop(0, "#8B5CF6");
      borderGrad.addColorStop(0.5, "#38BDF8");
      borderGrad.addColorStop(1, "#10B981");
      ctx.lineWidth = 3;
      ctx.strokeStyle = borderGrad;
      ctx.stroke();

      // 4. Top Pill Badge
      drawRoundedRect(ctx, 84, 84, 460, 42, 21);
      ctx.fillStyle = "rgba(139, 92, 246, 0.18)";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(167, 139, 250, 0.5)";
      ctx.stroke();

      ctx.fillStyle = "#C4B5FD";
      ctx.font = '600 15px "Inter", system-ui, sans-serif';
      ctx.fillText(
        "BLOG WITH RAFI  •  UIU INNOVATION HUB SEMINAR",
        108,
        111,
      );

      // 5. Verified Seal on Top-Right
      ctx.beginPath();
      ctx.arc(1055, 155, 62, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#10B981";
      ctx.stroke();

      ctx.fillStyle = "#34D399";
      ctx.font = '700 34px "Inter", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("✓", 1055, 156);
      ctx.font = '700 12px "Inter", system-ui, sans-serif';
      ctx.fillText("VERIFIED", 1055, 182);
      ctx.textAlign = "left";

      // 6. Main Certificate Title & Recipient Name
      ctx.fillStyle = "#94A3B8";
      ctx.font = '600 20px "Inter", "Hind Siliguri", sans-serif';
      ctx.fillText("CERTIFICATE OF COMPLETION", 84, 184);

      const displayName = studentName.trim() || "UIU Developer Learner";
      ctx.fillStyle = "#F8FAFC";
      ctx.font = '700 50px "Space Grotesk", "Hind Siliguri", sans-serif';
      ctx.fillText(displayName, 84, 248, 860);

      // Divider line under name
      ctx.beginPath();
      ctx.moveTo(84, 274);
      ctx.lineTo(740, 274);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.stroke();

      // 7. Course Title
      ctx.fillStyle = "#A78BFA";
      ctx.font = '700 30px "Space Grotesk", "Hind Siliguri", sans-serif';
      ctx.fillText("Git & GitHub: Basic to Advance (A-Z)", 84, 330);

      ctx.fillStyle = "#94A3B8";
      ctx.font = '400 20px "Inter", "Hind Siliguri", sans-serif';
      ctx.fillText(
        "Completed all modules, command checkpoints, and interactive video sessions.",
        84,
        368,
      );

      // 8. Stats Pills Row (Rank, XP, Episodes)
      const stats = [
        { label: "RANK", value: "Git & GitHub Master", color: "#10B981" },
        { label: "TOTAL XP", value: `${xp} / ${maxXp} XP`, color: "#F59E0B" },
        {
          label: "MODULES",
          value: `${totalEpisodes} / ${totalEpisodes} Completed`,
          color: "#38BDF8",
        },
      ];

      stats.forEach((stat, idx) => {
        const boxX = 84 + idx * 336;
        const boxY = 414;
        drawRoundedRect(ctx, boxX, boxY, 312, 92, 18);
        ctx.fillStyle = "rgba(19, 27, 49, 0.9)";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
        ctx.stroke();

        ctx.fillStyle = "#94A3B8";
        ctx.font = '600 13px "Inter", sans-serif';
        ctx.fillText(stat.label, boxX + 22, boxY + 32);

        ctx.fillStyle = stat.color;
        ctx.font = '700 22px "Space Grotesk", "Inter", sans-serif';
        ctx.fillText(stat.value, boxX + 22, boxY + 66);
      });

      // 9. Footer Sign-off
      const dateStr = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date());

      ctx.fillStyle = "#64748B";
      ctx.font = '500 15px "Inter", sans-serif';
      ctx.fillText(
        `Issued on ${dateStr}  •  Verified by Blog with Rafi (Mutasim Fuad Rafi, UIU CSE)`,
        84,
        552,
      );

      // 10. Download PNG
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      const safeFileName = (studentName.trim() || "git-github-master")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      link.download = `blog-with-rafi-${safeFileName || "badge"}.png`;
      link.href = dataUrl;
      link.click();

      setDownloadStatus("ব্যাজ PNG ডাউনলোড হয়েছে!");
    } catch {
      setDownloadStatus("দুঃখিত, ব্যাজ তৈরি করতে সমস্যা হয়েছে।");
    } finally {
      setIsGenerating(false);
    }
  }

  if (!isHydrated) {
    return (
      <div
        id="completion-badge"
        className="rounded-4xl border border-border bg-surface p-6 shadow-sm sm:p-8"
      >
        <div className="h-24 animate-pulse rounded-2xl bg-surface-soft" />
      </div>
    );
  }

  const remaining = Math.max(0, totalEpisodes - completedCount);

  return (
    <div
      id="completion-badge"
      className={`rounded-4xl border p-6 shadow-sm backdrop-blur-md transition-all sm:p-8 ${
        isAllComplete
          ? "border-success/50 bg-linear-to-br from-success-soft via-surface to-accent-soft/50"
          : "border-border bg-surface/90"
      }`}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3.5 py-1 text-xs font-semibold">
            <span aria-hidden="true">{isAllComplete ? "🏆" : "🔒"}</span>
            <span className={isAllComplete ? "text-success" : "text-muted"}>
              {isAllComplete
                ? "১০০% সম্পন্ন · ট্রফি আনলকড!"
                : `ট্রফি ব্যাজ (আরও ${toBengaliNumber(remaining)}টি পর্ব বাকি)`}
            </span>
          </div>

          <h3 className="font-heading text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
            {isAllComplete
              ? `অভিনন্দন! তুমি এখন ${rank.title}`
              : "Git & GitHub Master ভেরিফাইড ব্যাজ"}
          </h3>

          <p className="mt-2 text-sm leading-7 text-muted sm:text-base">
            {isAllComplete
              ? "তুমি সিরিজের সবগুলো পর্ব সফলভাবে সম্পন্ন করেছ! নিচে তোমার নাম লিখে LinkedIn বা Facebook-এ শেয়ার করার জন্য ডার্ক-মোড ব্র্যান্ডেড PNG ব্যাজটি ডাউনলোড করো।"
              : "সিরিজের সবগুলো পর্ব সম্পন্ন করলে তোমার নামসহ একটি ভেরিফাইড ডার্ক-মোড PNG কমপ্লিশন ব্যাজ জেনারেটর আনলক হবে।"}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold sm:text-sm">
            <span className="rounded-full border border-gold/40 bg-gold-soft px-3 py-1 text-gold">
              ⚡ {xp} / {maxXp} XP
            </span>
            <span className="rounded-full border border-border bg-surface-soft px-3 py-1 text-text-primary">
              র‍্যাংক: {rank.title}
            </span>
          </div>
        </div>

        {isAllComplete ? (
          <div className="w-full max-w-sm space-y-3 rounded-3xl border border-border bg-background/80 p-5">
            <div>
              <label
                htmlFor="bwr-student-name"
                className="block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                ব্যাজে আপনার নাম লিখুন
              </label>
              <input
                id="bwr-student-name"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="যেমন: Mutasim Fuad Rafi"
                maxLength={60}
                className="mt-2 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-text-primary placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadBadge}
              disabled={isGenerating}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-success px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:brightness-105 disabled:opacity-60"
            >
              <span aria-hidden="true">🏅</span>
              <span>
                {isGenerating
                  ? "ব্যাজ তৈরি হচ্ছে..."
                  : "কমপ্লিশন কার্ড ডাউনলোড করুন (PNG)"}
              </span>
            </button>

            {downloadStatus ? (
              <p role="status" className="text-center text-xs text-success">
                {downloadStatus}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
