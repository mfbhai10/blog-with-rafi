"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

type CodeBlockProps = ComponentPropsWithoutRef<"pre">;

export default function CodeBlock({
  children,
  className = "",
  ...props
}: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const codeText = preRef.current?.innerText?.trim() ?? "";
    if (!codeText) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    try {
      await navigator.clipboard.writeText(codeText);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    timerRef.current = setTimeout(() => {
      setCopyState("idle");
    }, 2000);
  }

  return (
    <div className="group relative my-6">
      <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
        <span
          role="status"
          className={`pointer-events-none rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-primary shadow-sm transition-opacity duration-150 ${
            copyState === "idle" ? "opacity-0" : "opacity-100"
          }`}
        >
          {copyState === "copied"
            ? "কপি হয়েছে"
            : copyState === "failed"
              ? "কপি ব্যর্থ"
              : ""}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="কোড কপি করুন"
          className="inline-flex min-h-8 min-w-8 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface/95 px-2.5 py-1 text-xs font-medium text-primary shadow-sm transition-colors hover:border-primary/40 hover:bg-accent-soft hover:text-accent"
        >
          {copyState === "copied" ? (
            <>
              <svg
                className="h-3.5 w-3.5 text-accent"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>Copied</span>
            </>
          ) : (
            <>
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre
        ref={preRef}
        className={`overflow-x-auto rounded-3xl border border-border bg-code-bg p-0 ${className}`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
