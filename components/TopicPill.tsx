import Link from "next/link";

interface TopicPillProps {
  label: string;
  count?: number;
  href?: string;
  featured?: boolean;
}

export default function TopicPill({
  label,
  count,
  href = "#",
  featured = false,
}: TopicPillProps) {
  return (
    <Link
      href={href}
      className={`group flex items-center justify-between gap-2 rounded-full border px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 ${
        featured
          ? "border-accent/50 bg-accent-soft/70 shadow-sm hover:border-accent hover:bg-accent-soft"
          : "border-border bg-surface hover:border-primary/40 hover:bg-surface-soft"
      }`}
    >
      <span
        className={`flex items-center gap-1.5 font-medium transition-colors duration-300 ${
          featured
            ? "font-semibold text-accent"
            : "text-primary group-hover:text-accent"
        }`}
      >
        {featured ? (
          <span aria-hidden="true" className="text-accent">
            ★
          </span>
        ) : null}
        <span>{label}</span>
      </span>
      {count !== undefined && (
        <span
          className={`rounded-full px-2.5 py-1 text-sm font-medium transition-colors duration-300 ${
            featured
              ? "bg-accent text-white"
              : "bg-accent-soft text-accent group-hover:bg-primary/10"
          }`}
        >
          {count}
        </span>
      )}
    </Link>
  );
}
