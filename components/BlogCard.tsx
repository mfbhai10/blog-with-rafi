import Link from "next/link";
import { formatDate } from "@/lib/date";

interface BlogCardProps {
  title: string;
  description: string;
  category: string;
  date: string;
  readingTime: string;
  href?: string;
  tags?: string[];
  partLabel?: string;
  featured?: boolean;
  completed?: boolean;
}

export default function BlogCard({
  title,
  description,
  category,
  date,
  readingTime,
  href = "#",
  tags = [],
  partLabel,
  featured = false,
  completed = false,
}: BlogCardProps) {
  const hasTags = tags.length > 0;

  return (
    <Link href={href} className="group block h-full">
      <article
        className={`flex h-full flex-col rounded-3xl border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6 ${
          completed
            ? "border-success/50 hover:border-success"
            : featured
              ? "border-accent/40 hover:border-accent"
              : "border-border hover:border-primary/40"
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {partLabel ? (
            <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
              {partLabel}
            </span>
          ) : null}
          <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent sm:text-sm">
            {category}
          </span>
          {completed ? (
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">
              ✓ সম্পন্ন
            </span>
          ) : null}
        </div>
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-primary line-clamp-2 transition-colors duration-300 group-hover:text-accent sm:text-xl">
          {title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-6 text-muted line-clamp-3">
          {description}
        </p>
        {hasTags ? (
          <div className="mb-5 flex flex-wrap gap-2">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="inline-flex rounded-full bg-surface-soft px-2.5 py-1 text-[11px] font-medium text-muted sm:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted sm:text-sm">
          <span>{formatDate(date)}</span>
          <span>{readingTime}</span>
        </div>
      </article>
    </Link>
  );
}
