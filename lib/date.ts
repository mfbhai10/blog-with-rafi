/**
 * Format an ISO date string into Bengali (bn-BD) display format.
 */
export function formatDate(
  date: string,
  monthStyle: "short" | "long" = "short",
): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("bn-BD", {
    month: monthStyle,
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}
