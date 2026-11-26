import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "@/components/CodeBlock";
import { formatDate } from "@/lib/date";
import {
  getAdjacentSeriesPosts,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/posts";
import {
  getYoutubeEmbedUrl,
  getYoutubeWatchUrl,
  resolveYoutubeId,
} from "@/lib/videos";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type MarkdownHeadingProps = ComponentPropsWithoutRef<"h1">;
type MarkdownParagraphProps = ComponentPropsWithoutRef<"p">;
type MarkdownListProps = ComponentPropsWithoutRef<"ul">;
type MarkdownOrderedListProps = ComponentPropsWithoutRef<"ol">;
type MarkdownListItemProps = ComponentPropsWithoutRef<"li">;
type MarkdownBlockquoteProps = ComponentPropsWithoutRef<"blockquote">;
type MarkdownCodeProps = ComponentPropsWithoutRef<"code">;
type MarkdownAnchorProps = ComponentPropsWithoutRef<"a">;
type MarkdownImageProps = ComponentPropsWithoutRef<"img">;

function getPostOrNotFound(slug: string) {
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return post;
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostOrNotFound(slug);

  return {
    title: `${post.title} | Blog with Rafi`,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostOrNotFound(slug);
  const hasTags = post.tags.length > 0;
  const { prev, next } = getAdjacentSeriesPosts(post);
  const hasVideo = Boolean(post.youtubeId);
  const { isDemo } = resolveYoutubeId(post.youtubeId);

  return (
    <div className="px-4 py-16 sm:px-6 sm:py-20">
      <article className="mx-auto max-w-3xl">
        <div className="relative overflow-hidden rounded-4xl border border-border bg-linear-to-br from-surface via-surface-soft/80 to-background p-6 shadow-sm sm:p-8 lg:p-10">
          <Link
            href={
              post.category === "Git & GitHub"
                ? "/blog?category=git-github"
                : "/blog"
            }
            className="inline-flex items-center text-sm font-medium text-accent transition-colors duration-300 hover:text-primary"
          >
            ← সব পোস্টে ফিরে যান
          </Link>

          <header className="mt-6">
            {post.series || post.partLabel ? (
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent">
                <span aria-hidden="true">★</span>
                <span>
                  {[post.series, post.partLabel].filter(Boolean).join(" • ")}
                </span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 font-medium text-accent">
                {post.category}
              </span>
              <span>{formatDate(post.date, "long")}</span>
              <span>{post.readingTime}</span>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <p className="mt-5 max-w-2xl text-[17px] leading-8 text-muted sm:text-lg">
              {post.description}
            </p>

            {hasTags ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium text-primary transition-colors duration-300 hover:border-primary/40 hover:bg-accent-soft hover:text-accent"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </header>
        </div>

        {/* Embedded YouTube Video Section */}
        {hasVideo ? (
          <section
            aria-label="ভিডিও টিউটোরিয়াল"
            className="mt-8 rounded-4xl border border-border bg-surface p-5 shadow-sm sm:p-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                  ভিডিও গাইড
                </span>
                {isDemo ? (
                  <span className="inline-flex rounded-full border border-border bg-surface-soft px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    Demo Embed Placeholder
                  </span>
                ) : null}
              </div>
              {post.partLabel ? (
                <span className="text-xs font-semibold text-muted">
                  {post.partLabel}
                </span>
              ) : null}
            </div>

            <div className="aspect-video overflow-hidden rounded-2xl border border-border bg-slate-950">
              <iframe
                src={getYoutubeEmbedUrl(post.youtubeId, false)}
                title={post.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-full w-full border-0"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted sm:text-sm">
                এই পর্বের প্র্যাকটিক্যাল ডেমো ওয়েবসাইটের ভেতরেই দেখতে পারো।
              </p>
              <a
                href={getYoutubeWatchUrl(post.youtubeId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-primary-hover sm:text-sm"
              >
                <span>YouTube-এ সরাসরি দেখুন</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </section>
        ) : null}

        <div className="mx-auto mt-8 max-w-3xl rounded-4xl border border-border bg-surface p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="blog-article text-[17px] leading-8 text-text-primary sm:text-lg sm:leading-9">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children, ...props }: MarkdownHeadingProps) => (
                  <h2
                    className="mt-12 mb-5 font-heading text-3xl font-bold tracking-tight text-primary"
                    {...props}
                  >
                    {children}
                  </h2>
                ),
                h2: ({ children, ...props }: MarkdownHeadingProps) => (
                  <h2
                    className="mt-12 mb-5 font-heading text-3xl font-bold tracking-tight text-primary"
                    {...props}
                  >
                    {children}
                  </h2>
                ),
                h3: ({ children, ...props }: MarkdownHeadingProps) => (
                  <h3
                    className="mt-10 mb-4 font-heading text-2xl font-semibold tracking-tight text-primary"
                    {...props}
                  >
                    {children}
                  </h3>
                ),
                p: ({ children, ...props }: MarkdownParagraphProps) => (
                  <p
                    className="mb-6 text-[17px] leading-8 text-text-primary/90 sm:text-lg"
                    {...props}
                  >
                    {children}
                  </p>
                ),
                ul: ({ children, ...props }: MarkdownListProps) => (
                  <ul
                    className="mb-6 ml-6 list-disc space-y-2 text-[17px] leading-8 text-text-primary/90 sm:text-lg"
                    {...props}
                  >
                    {children}
                  </ul>
                ),
                ol: ({ children, ...props }: MarkdownOrderedListProps) => (
                  <ol
                    className="mb-6 ml-6 list-decimal space-y-2 text-[17px] leading-8 text-text-primary/90 sm:text-lg"
                    {...props}
                  >
                    {children}
                  </ol>
                ),
                li: ({ children, ...props }: MarkdownListItemProps) => (
                  <li className="pl-1" {...props}>
                    {children}
                  </li>
                ),
                blockquote: ({
                  children,
                  ...props
                }: MarkdownBlockquoteProps) => (
                  <blockquote
                    className="my-8 rounded-3xl border border-border bg-surface-soft px-5 py-5 text-text-primary/90 shadow-sm sm:px-6"
                    {...props}
                  >
                    <div className="border-l-4 border-accent pl-4 italic text-[17px] leading-8 text-text-primary/90 sm:text-lg">
                      {children}
                    </div>
                  </blockquote>
                ),
                a: ({ children, href, ...props }: MarkdownAnchorProps) => (
                  <a
                    className="font-medium text-primary underline decoration-accent/30 decoration-2 underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
                    href={href}
                    {...props}
                  >
                    {children}
                  </a>
                ),
                code: ({
                  children,
                  className,
                  ...props
                }: MarkdownCodeProps) => {
                  const isInline = !className;

                  if (isInline) {
                    return (
                      <code
                        className="rounded-md border border-border bg-code-bg px-1.5 py-0.5 font-mono text-[0.9em] text-text-primary"
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  }

                  return (
                    <code
                      className="block overflow-x-auto rounded-3xl bg-code-bg py-5 pl-5 pr-24 font-mono text-sm leading-7 text-text-primary"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                pre: ({ children, ...props }) => (
                  <CodeBlock {...props}>{children}</CodeBlock>
                ),
                hr: (props) => (
                  <hr className="my-10 border-border" {...props} />
                ),
                img: ({ src, alt, ...props }: MarkdownImageProps) => {
                  if (!src) return null;
                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={src}
                      alt={alt ?? ""}
                      loading="lazy"
                      decoding="async"
                      className="my-8 max-w-full rounded-2xl border border-border shadow-sm"
                      {...props}
                    />
                  );
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Previous / Next Episode Navigation */}
        {prev || next ? (
          <nav
            aria-label="পর্ব নেভিগেশন"
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            {prev ? (
              <Link
                href={`/blog/${prev.slug}`}
                className="group flex flex-col rounded-3xl border border-border bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  ← আগের পর্ব
                </span>
                <span className="mt-2 font-heading text-base font-semibold text-primary transition-colors group-hover:text-accent line-clamp-2">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/blog/${next.slug}`}
                className="group flex flex-col rounded-3xl border border-border bg-surface p-5 text-right shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  পরবর্তী পর্ব →
                </span>
                <span className="mt-2 font-heading text-base font-semibold text-primary transition-colors group-hover:text-accent line-clamp-2">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </article>
    </div>
  );
}
