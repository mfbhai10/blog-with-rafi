export const CATEGORY_ORDER = [
  "Git & GitHub",
  "React",
  "অ্যালগরিদম",
  "ক্যারিয়ার",
  "ব্যক্তিগত",
] as const;

export const CATEGORY_SLUG_MAP: Record<string, string> = {
  "git-github": "Git & GitHub",
  react: "React",
  algorithms: "অ্যালগরিদম",
  career: "ক্যারিয়ার",
  personal: "ব্যক্তিগত",
};

export function categoryToSlug(category: string): string {
  const entry = Object.entries(CATEGORY_SLUG_MAP).find(
    ([, name]) => name.toLowerCase() === category.toLowerCase(),
  );
  return entry ? entry[0] : category;
}

export function resolveCategoryParam(
  param: string,
  categories: string[],
): string | null {
  const trimmed = param.trim();
  if (!trimmed) return null;

  const mapped = CATEGORY_SLUG_MAP[trimmed.toLowerCase()];
  if (mapped && categories.includes(mapped)) {
    return mapped;
  }

  return (
    categories.find((cat) => cat.toLowerCase() === trimmed.toLowerCase()) ??
    null
  );
}
