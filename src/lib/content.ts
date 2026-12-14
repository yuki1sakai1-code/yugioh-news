import fs from "fs";
import path from "path";
import { AutomationLogEntry, Locale, NewsArticle, RetroFormatData } from "@/types/content";
import { FORMAT_1103 } from "@/data/format1103";
import { FORMAT_1209 } from "@/data/format1209";

const ARTICLES_PATH = path.join(process.cwd(), "data", "articles.json");
const LOG_PATH = path.join(process.cwd(), "data", "automation-log.json");

export function getAllArticles(): NewsArticle[] {
  try {
    const raw = fs.readFileSync(ARTICLES_PATH, "utf-8");
    const parsed = JSON.parse(raw) as NewsArticle[];
    return parsed.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } catch {
    return [];
  }
}

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return getAllArticles().find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 3): NewsArticle[] {
  const all = getAllArticles();
  const current = all.find((a) => a.slug === slug);
  const others = all.filter((a) => a.slug !== slug);
  if (!current) return others.slice(0, limit);

  return others
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 1 : 0;
      const bMatch = b.category === current.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}

export function getAutomationLogs(): AutomationLogEntry[] {
  try {
    const raw = fs.readFileSync(LOG_PATH, "utf-8");
    return JSON.parse(raw) as AutomationLogEntry[];
  } catch {
    return [];
  }
}

export function getFormatData(formatId: "1103" | "1209"): RetroFormatData {
  return formatId === "1103" ? FORMAT_1103 : FORMAT_1209;
}

export function formatDate(isoDate: string, locale: Locale): string {
  const date = new Date(isoDate);
  const intlLocaleMap: Record<Locale, string> = {
    jp: "ja-JP",
    en: "en-US",
    ch: "zh-CN",
    kr: "ko-KR",
    es: "es-ES",
  };
  return new Intl.DateTimeFormat(intlLocaleMap[locale], {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
