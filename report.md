# Project Audit Report: `blog-with-rafi`

**Date:** 2026-11-26  
**Framework:** Next.js 16.2.6 (App Router, Turbopack), React 19.2.4, Tailwind CSS v4, TypeScript 5

---

## Executive Summary

| Check | Status | Details |
| --- | --- | --- |
| **TypeScript (`tsc --noEmit`)** | Passed | 0 type errors |
| **Production Build (`npm run build`)** | Passed | All 13 routes compiled & prerendered (`Static` / `SSG`) |
| **ESLint (`npm run lint`)** | Failed | **1 Error** + **3 Warnings** |
| **Runtime / UI / Link Bugs** | Issues Found | Broken email link, non-working homepage blog cards & topic filters, missing Tailwind v4 theme tokens (`text-muted`, `font-heading`), duplicate `<main>` |
| **Performance & Speed** | Room for Improvement | Heavy global CSS transitions, stacked `blur-3xl` animations, eager YouTube iframes, duplicate MDX disk reads |

---

## Part 1: Errors & Bugs (Fix These First)

### 1. ESLint Error in `ThemeToggle.tsx` (Critical)
- **File:** `components/ThemeToggle.tsx` (Lines 10–12)
- **Issue:** `setMounted(true)` is called synchronously inside `useEffect`, which triggers ESLint's `react-hooks/set-state-in-effect` error and causes an extra cascading render on mount.
- **How to fix:** Replace `useState` + `useEffect` with React's `useSyncExternalStore` to detect client hydration without triggering a state update inside an effect.

### 2. ESLint Warnings — Unused Code in `app/blog/page.tsx` (Low)
- **File:** `app/blog/page.tsx` (Lines 3, 4, 14)
- **Issue:** `SectionTitle`, `BlogCard`, and `formatDate` are imported/defined but never used (`@typescript-eslint/no-unused-vars`).
- **How to fix:** Remove the unused `SectionTitle` and `BlogCard` imports, and either remove `formatDate` or pass formatted dates to `BlogFilter` / `BlogCard` (see Bug #7 below).

### 3. Tailwind CSS v4 Theme Tokens Not Generating (`text-muted`, `font-heading`, `font-body`) (High)
- **Files:** `app/globals.css` (Lines 40–55), `tailwind.config.ts`
- **Issue:** The project uses Tailwind CSS v4 (`@import "tailwindcss";` + `@theme inline`), which **ignores `tailwind.config.ts`** unless explicitly loaded with `@config`.
  - In `app/globals.css`, `@theme inline` defines `--color-text-muted`, **not** `--color-muted`. As a result, the `text-muted` utility class used across almost every page and component generates **zero CSS** in the production build.
  - `@theme inline` only defines `--font-sans` and `--font-mono`, **not** `--font-heading` or `--font-body`. As a result, `font-heading` (`Space Grotesk`) generates **zero CSS** and headings fall back to the body font.
  - Also, `--color-primary` is used by `text-primary` (blue `#2563EB` / `#60A5FA`), which makes headings and blog article paragraphs (`text-primary/90`) render in blue instead of `--text-primary` (`#0F172A` / `#F8FAFC`).
- **How to fix:** Add `--color-muted: var(--text-muted);`, `--font-heading: var(--font-heading);`, and `--font-body: var(--font-body);` inside `@theme inline` in `app/globals.css` (and remove the unused `tailwind.config.ts` or load it explicitly). Also review `text-primary` vs `text-text-primary` for body/heading text.

### 4. Broken Email Link on Contact Page (High)
- **File:** `app/contact/page.tsx` (Line 20)
- **Issue:** The email item has `href: "mutasimfuadrafi10@gmail.com"` without `mailto:`. Clicking it tries to open `/mutasimfuadrafi10@gmail.com` (404 page) in a new tab.
- **How to fix:** Change `href` to `"mailto:mutasimfuadrafi10@gmail.com"`, and avoid adding `target="_blank"` on `mailto:` links.

### 5. Homepage Blog Cards & Topic Pills Don't Work Properly (High)
- **File:** `app/page.tsx` (Lines 7–44, 166–175, 206–213)
- **Issues:**
  1. `sampleBlogPosts` uses hardcoded dummy data instead of real posts from `getAllPosts()` in `lib/posts.ts`.
  2. `<BlogCard />` on the homepage is missing the `href` prop, so it defaults to `href="#"` — clicking any card on the homepage does nothing.
  3. `TopicPill` links to `/blog?topic=...` with hardcoded fake counts (e.g., `React: 12`), but `app/blog/page.tsx` and `components/BlogFilter.tsx` **never read the `topic` URL query parameter**, so clicking a topic pill always shows all posts.
- **How to fix:** Fetch real posts with `getAllPosts().slice(0, 3)` on the homepage, pass `href={/blog/${post.slug}}` to `BlogCard`, and read `?topic=` in `BlogFilter` (or `app/blog/page.tsx`) to pre-select the matching category.

### 6. Placeholder / Generic Links (Medium)
- **Files:** `app/page.tsx` (Line 52), `app/videos/page.tsx` (Line 23), `components/Footer.tsx` (Line 47)
- **Issues:**
  - The first video (`"HTML & CSS Layouts যা সত্যিই কাজ করে"`) uses `youtubeId: "dQw4w9WgXcQ"` (Rickroll placeholder).
  - The Footer's YouTube icon links to `"https://youtube.com"` instead of your actual YouTube channel.

### 7. Raw Date String on Blog Cards & Hidden Images in MDX (Low–Medium)
- **Files:** `components/BlogFilter.tsx` (Line 77), `app/blog/[slug]/page.tsx` (Line 233)
- **Issues:**
  - `BlogFilter` passes raw `post.date` (e.g., `"2026-05-16"`) to `BlogCard`, while individual post pages format dates nicely in Bengali (`bn-BD`).
  - `img: () => null` in `app/blog/[slug]/page.tsx` silently hides all images in `.mdx` blog posts.

### 8. Duplicate `<main>` Landmark on Blog Post Pages (Accessibility)
- **Files:** `app/layout.tsx` (Line 52) & `app/blog/[slug]/page.tsx` (Line 70)
- **Issue:** `RootLayout` already wraps `{children}` inside `<main className="flex-1">`, and `BlogPostPage` renders a second `<main>` inside it. Nested `<main>` elements are invalid HTML and hurt screen-reader navigation.
- **How to fix:** Change the outer `<main>` in `app/blog/[slug]/page.tsx` to a `<div>` or `<section>`.

---

## Part 2: Performance & Speed Improvements

### 1. Replace Eager YouTube `<iframe>`s with Click-to-Load Facades (High Impact)
- **Files:** `components/VideoCard.tsx` (Lines 21–29), `app/page.tsx`, `app/videos/page.tsx`
- **Problem:** Homepage loads 3 YouTube iframes and `/videos` loads 6 YouTube iframes. Even with `loading="lazy"`, YouTube embeds pull in heavy third-party JavaScript, CSS, and network requests as soon as they are near the viewport.
- **Improvement:** Render the lightweight YouTube thumbnail (`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`) with a Play button overlay, and only mount the `<iframe>` after the user clicks Play. This dramatically improves initial load speed, LCP, and Lighthouse scores.

### 2. Remove Global Universal `*` CSS Transition (High Impact)
- **File:** `app/globals.css` (Lines 66–75)
- **Problem:**
  ```css
  *, *::before, *::after {
    transition: background-color 240ms ease, color 240ms ease, ...;
  }
  ```
  Applying `transition` to every single DOM element and pseudo-element increases browser style-recalculation overhead during page load, scrolling, and theme switching.
- **Improvement:** Apply transitions only to interactive elements (`a`, `button`, cards) or toggle a temporary transition class only when switching themes.

### 3. Reduce Stacked `blur-3xl` + Infinite Animations (Medium–High Impact)
- **Files:** `components/AnimatedBackground.tsx`, plus hero sections in `app/page.tsx`, `app/blog/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/videos/page.tsx`, `app/blog/[slug]/page.tsx`
- **Problem:** `AnimatedBackground` already renders 3 full-viewport `blur-3xl` divs with continuous CSS animations (`animate-float-slow`, `animate-pulse-soft`). On top of that, every page adds 2–3 more `blur-3xl` divs and `backdrop-blur` cards. Large Gaussian blurs + continuous animations cause heavy GPU compositing/repaints, especially on mobile devices.
- **Improvement:** Keep the decorative glow in `AnimatedBackground` only (or use lightweight radial gradients instead of `blur-3xl` filters) and remove redundant per-page `blur-3xl` divs.

### 4. Deduplicate MDX File Reads in `lib/posts.ts` (Medium Impact)
- **Files:** `lib/posts.ts`, `app/blog/page.tsx` (Lines 29–30), `app/blog/[slug]/page.tsx` (Lines 56, 66)
- **Problem:**
  - On `/blog`, `getAllPosts()` reads & parses all `.mdx` files, and then `getAllCategories()` calls `getAllPosts()` **a second time**, reading every file from disk twice.
  - On `/blog/[slug]`, both `generateMetadata` and `BlogPostPage` call `getPostBySlug(slug)` separately.
- **Improvement:** Wrap `getAllPosts` and `getPostBySlug` with React's `cache()`, and in `app/blog/page.tsx` compute `categories` directly from the `allPosts` array instead of calling `getAllCategories()`.

---

## Recommended Action Plan

1. **Quick Wins (5 mins):** Fix `mailto:` in `app/contact/page.tsx`, remove unused imports/functions in `app/blog/page.tsx`, fix nested `<main>` in `app/blog/[slug]/page.tsx`, and replace `dQw4w9WgXcQ` / generic YouTube URL.
2. **Fix Styling & Lint (10 mins):** Update `ThemeToggle.tsx` to use `useSyncExternalStore`, and add `--color-muted`, `--font-heading`, and `--font-body` to `@theme inline` in `app/globals.css`.
3. **Connect Real Data (15 mins):** Use `getAllPosts()` on `app/page.tsx` with proper `href` links on `BlogCard`, and wire `?topic=` query param support in `BlogFilter.tsx`.
4. **Speed Boost (20 mins):** Convert `VideoCard.tsx` to click-to-play thumbnail facade, scope transitions in `app/globals.css`, trim extra `blur-3xl` layers, and wrap `lib/posts.ts` helpers with `React.cache()`.
