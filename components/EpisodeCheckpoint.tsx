"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import ConfettiBurst from "@/components/ConfettiBurst";
import { useGamification } from "@/components/GamificationProvider";
import {
  getQuizForEpisode,
  XP_EPISODE_COMPLETE,
  XP_QUIZ_CORRECT,
  toBengaliNumber,
} from "@/lib/gamification";

interface EpisodeCheckpointProps {
  slug: string;
  partLabel?: string;
}

export default function EpisodeCheckpoint({
  slug,
  partLabel,
}: EpisodeCheckpointProps) {
  const {
    isHydrated,
    isEpisodeCompleted,
    isQuizPassed,
    completeEpisode,
    recordQuizResult,
    setLastVisitedSlug,
    xp,
    maxXp,
    completedCount,
    totalEpisodes,
    isAllComplete,
  } = useGamification();

  const quiz = getQuizForEpisode(slug);
  const quizName = useId();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<"idle" | "correct" | "wrong">(
    "idle",
  );
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setLastVisitedSlug(slug);
  }, [slug, setLastVisitedSlug]);

  const completed = isHydrated && isEpisodeCompleted(slug);
  const quizAlreadyPassed = isHydrated && isQuizPassed(slug);

  function handleCheckQuiz(e: React.FormEvent) {
    e.preventDefault();
    if (!quiz || selectedOption === null) return;

    if (selectedOption === quiz.correctIndex) {
      setQuizFeedback("correct");
      recordQuizResult(slug, true);
    } else {
      setQuizFeedback("wrong");
    }
  }

  function handleCompleteEpisode() {
    if (completed) return;
    completeEpisode(slug);
    setShowConfetti(true);
  }

  return (
    <>
      <ConfettiBurst
        active={showConfetti}
        onComplete={() => setShowConfetti(false)}
      />

      <section
        aria-label="পর্বের চেকপয়েন্ট ও কুইজ"
        className="mt-8 rounded-4xl border border-accent/30 bg-linear-to-br from-surface via-surface-soft/80 to-accent-soft/25 p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
              <span aria-hidden="true">🎯</span>
              <span>
                {partLabel ? `${partLabel} চেকপয়েন্ট` : "পর্ব চেকপয়েন্ট"}
              </span>
            </span>
            <h2 className="mt-2 font-heading text-xl font-bold text-text-primary sm:text-2xl">
              শেখা যাচাই ও XP সংগ্রহ করুন
            </h2>
          </div>

          <div className="rounded-2xl border border-gold/40 bg-gold-soft px-3.5 py-2 text-xs font-semibold text-gold sm:text-sm">
            ⚡ {isHydrated ? xp : 0} / {maxXp} XP •{" "}
            {toBengaliNumber(completedCount)}/{toBengaliNumber(totalEpisodes)} পর্ব
          </div>
        </div>

        {/* 1. Optional 1-Question Mini Quiz */}
        {quiz ? (
          <form onSubmit={handleCheckQuiz} className="mt-6 space-y-4">
            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold text-text-primary sm:text-base">
                মিনি কুইজ (ঐচ্ছিক • সঠিক উত্তরে +{toBengaliNumber(XP_QUIZ_CORRECT)} XP):{" "}
                <span className="font-normal text-text-primary">
                  {quiz.question}
                </span>
              </legend>

              <div className="grid gap-2.5">
                {quiz.options.map((option, idx) => {
                  const optionId = `${quizName}-opt-${idx}`;
                  const isChosen = selectedOption === idx;
                  const isCorrectOption =
                    (quizAlreadyPassed || quizFeedback === "correct") &&
                    idx === quiz.correctIndex;

                  return (
                    <label
                      key={optionId}
                      htmlFor={optionId}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-sm transition-colors ${
                        isCorrectOption
                          ? "border-success/60 bg-success-soft text-text-primary"
                          : isChosen
                            ? "border-accent bg-accent-soft/60 text-text-primary"
                            : "border-border bg-surface hover:border-primary/40"
                      }`}
                    >
                      <input
                        id={optionId}
                        type="radio"
                        name={quizName}
                        value={idx}
                        checked={
                          quizAlreadyPassed
                            ? idx === quiz.correctIndex
                            : isChosen
                        }
                        disabled={quizAlreadyPassed}
                        onChange={() => {
                          setSelectedOption(idx);
                          if (quizFeedback === "wrong") {
                            setQuizFeedback("idle");
                          }
                        }}
                        className="mt-1 h-4 w-4 shrink-0 accent-accent"
                      />
                      <span className="leading-6 text-text-primary">
                        {option}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-wrap items-center gap-3">
              {!quizAlreadyPassed ? (
                <button
                  type="submit"
                  disabled={selectedOption === null}
                  className="inline-flex items-center rounded-full border border-accent/50 bg-accent-soft px-5 py-2 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                >
                  উত্তর যাচাই করুন (+{toBengaliNumber(XP_QUIZ_CORRECT)} XP)
                </button>
              ) : null}

              {quizAlreadyPassed || quizFeedback === "correct" ? (
                <p role="status" className="text-sm font-semibold text-success">
                  ✓ সঠিক উত্তর! +{toBengaliNumber(XP_QUIZ_CORRECT)} XP বোনাস
                  অর্জিত হয়েছে। {quiz.explanation}
                </p>
              ) : quizFeedback === "wrong" ? (
                <p role="status" className="text-sm font-medium text-gold">
                  উত্তরটি সঠিক হয়নি — আবার চেষ্টা করে দেখুন!
                </p>
              ) : null}
            </div>
          </form>
        ) : null}

        {/* 2. Episode Completion Button */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <button
            type="button"
            onClick={handleCompleteEpisode}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 sm:text-base ${
              completed
                ? "border border-success/50 bg-success-soft text-success shadow-sm"
                : "bg-linear-to-r from-primary to-accent text-white shadow-md shadow-primary/20 hover:-translate-y-0.5 hover:shadow-lg"
            }`}
          >
            {completed ? (
              <span>
                🎉 সম্পন্ন হয়েছে! (+{toBengaliNumber(XP_EPISODE_COMPLETE)} XP
                অর্জিত)
              </span>
            ) : (
              <span>
                ✓ পর্বটি সম্পন্ন হিসেবে চিহ্নিত করুন (+
                {toBengaliNumber(XP_EPISODE_COMPLETE)} XP)
              </span>
            )}
          </button>

          {isAllComplete ? (
            <Link
              href="/blog?category=git-github#completion-badge"
              className="inline-flex items-center gap-1.5 rounded-full bg-success px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-105 sm:text-sm"
            >
              <span>🏆 সার্টিফিকেট/ব্যাজ ডাউনলোড করুন</span>
            </Link>
          ) : (
            <Link
              href="/blog?category=git-github"
              className="text-sm font-medium text-accent transition-colors hover:underline"
            >
              রোডম্যাপে ফিরে যান →
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
