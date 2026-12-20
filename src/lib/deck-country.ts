import type { Locale } from "@/types/content";

export type CountryCode = "JP" | "US" | "CA";

export const COUNTRY_NAMES: Record<CountryCode, Record<Locale, string>> = {
  JP: { jp: "日本", en: "Japan", ch: "日本", kr: "일본", es: "Japón" } as Record<Locale, string>,
  US: { jp: "アメリカ", en: "United States", ch: "美国", kr: "미국", es: "Estados Unidos" } as Record<Locale, string>,
  CA: { jp: "カナダ", en: "Canada", ch: "加拿大", kr: "캐나다", es: "Canadá" } as Record<Locale, string>,
};

/**
 * Country of the tournament a deck result came from.
 * OCG results are Japanese events; TCG results are mapped from the event name.
 * Returns null when the country can't be determined (e.g. global qualifiers).
 */
export function countryOf(deck: {
  region?: "ocg" | "tcg";
  tournamentResult?: { tournamentName: string };
}): CountryCode | null {
  if (!deck.tournamentResult) return null;
  if ((deck.region || "ocg") === "ocg") return "JP";
  const name = deck.tournamentResult.tournamentName;
  if (/Toronto|トロント/i.test(name)) return "CA";
  if (/World Championship|WCQ/i.test(name)) return null;
  if (/YCS|アナハイム|オーランド|Anaheim|Charlotte|Providence|Orlando|Indianapolis|Miami/i.test(name)) return "US";
  return null;
}
