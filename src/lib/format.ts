import { Locale } from "@/types/content";

/**
 * Format an ISO date using its UTC parts directly, so server (UTC) and client
 * (local timezone) render identically and React #418 hydration mismatches can't occur.
 */
export function formatDate(isoDate: string, locale: Locale): string {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const year = match ? match[1] : "2026";
  const monthNum = match ? Number(match[2]) : 1;
  const dayNum = match ? Number(match[3]) : 1;
  const mm = String(monthNum).padStart(2, "0");
  const dd = String(dayNum).padStart(2, "0");

  if (locale === "jp") return `${year}/${mm}/${dd}`;
  if (locale === "ch") return `${year}年${monthNum}月${dayNum}日`;
  if (locale === "kr") return `${year}.${mm}.${dd}`;

  const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthsEs = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  if (locale === "es") return `${dayNum} ${monthsEs[monthNum - 1]} ${year}`;
  return `${monthsEn[monthNum - 1]} ${dayNum}, ${year}`;
}

/** ◆◆◆◇◇ style impact meter */
export function impactDiamonds(score: number): string {
  return "◆".repeat(score) + "◇".repeat(5 - score);
}
