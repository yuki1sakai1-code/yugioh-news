"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bot,
  Clock,
  Flame,
  Search,
  Sparkles,
  Tag,
} from "lucide-react";
import { CATEGORY_LABELS, SOURCE_LABELS, UI_STRINGS } from "@/lib/i18n";
import { ArticleCategory, Locale, NewsArticle } from "@/types/content";

interface NewsFeedClientProps {
  locale: Locale;
  articles: NewsArticle[];
}

const CATEGORIES: ArticleCategory[] = [
  "ocg-news",
  "banlist",
  "master-duel",
  "tournament",
  "product",
  "analysis",
];

function formatDateClient(isoDate: string, locale: Locale): string {
  // Use UTC date parts directly to avoid SSR (UTC) vs Client (local timezone) React #418 hydration mismatch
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

export function NewsFeedClient({ locale, articles }: NewsFeedClientProps) {
  const t = UI_STRINGS[locale];
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | "all">("all");
  const [query, setQuery] = useState("");

  const featuredArticle = useMemo(
    () => articles.find((a) => a.featured) || articles[0],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (selectedCategory !== "all" && article.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const localized = article.content[locale];
      return (
        localized.title.toLowerCase().includes(q) ||
        localized.excerpt.toLowerCase().includes(q) ||
        article.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        localized.seoKeywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [articles, locale, query, selectedCategory]);

  return (
    <div id="latest-news" className="space-y-10">
      {/* Featured Spotlight */}
      {featuredArticle && selectedCategory === "all" && !query && (
        <section aria-labelledby="featured-heading">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Flame className="h-4 w-4" />
            <span id="featured-heading">{t.featuredNews}</span>
          </div>

          <Link
            href={`/${locale}/news/${featuredArticle.slug}`}
            className="group block overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
          >
            <div className={`h-1.5 w-full bg-gradient-to-r ${featuredArticle.accentColor}`} />
            <div className="grid lg:grid-cols-12">
              {featuredArticle.imageUrl && (
                <div className="relative h-56 lg:h-auto lg:col-span-5 overflow-hidden bg-slate-900">
                  <img
                    src={featuredArticle.imageUrl}
                    alt={featuredArticle.content[locale].title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/10" />
                </div>
              )}
              <div className={`p-6 sm:p-8 ${featuredArticle.imageUrl ? "lg:col-span-7" : "lg:col-span-12"}`}>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 font-bold text-indigo-700 dark:text-indigo-300">
                  {CATEGORY_LABELS[featuredArticle.category][locale]}
                </span>
                {featuredArticle.aiRewritten && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-700 dark:text-emerald-300">
                    <Bot className="h-3 w-3" />
                    {t.aiPipelineBadge}
                  </span>
                )}
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 dark:text-slate-400">
                  {formatDateClient(featuredArticle.publishedAt, locale)}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="h-3 w-3" />
                  {featuredArticle.readingTimeMin} {t.minRead}
                </span>
              </div>

              <h2 className="mt-4 text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                {featuredArticle.content[locale].title}
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {featuredArticle.content[locale].excerpt}
              </p>

              {/* 3-Point Quick Summary */}
              <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 p-4">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  {t.keyTakeaways}
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {featuredArticle.content[locale].keyPoints.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {SOURCE_LABELS[featuredArticle.sourceType][locale]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                  {t.readArticle}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Search & Category Filter Bar */}
      <section aria-labelledby="latest-heading">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2
            id="latest-heading"
            className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            {t.latestNews}
          </h2>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="news-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 pl-9 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400"
            }`}
          >
            {t.allCategories}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400"
              }`}
            >
              {CATEGORY_LABELS[cat][locale]}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        {filteredArticles.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
            {t.noResults}
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => {
              const localized = article.content[locale];
              return (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
                >
                  {article.imageUrl ? (
                    <Link
                      href={`/${locale}/news/${article.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-slate-900"
                    >
                      <img
                        src={article.imageUrl}
                        alt={localized.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute left-3 top-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                        {CATEGORY_LABELS[article.category][locale]}
                      </span>
                    </Link>
                  ) : (
                    <div className={`h-1.5 w-full bg-gradient-to-r ${article.accentColor}`} />
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-bold text-slate-700 dark:text-slate-200">
                        {CATEGORY_LABELS[article.category][locale]}
                      </span>
                      <span className="text-slate-400">
                        {formatDateClient(article.publishedAt, locale)}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-3">
                      <Link href={`/${locale}/news/${article.slug}`}>{localized.title}</Link>
                    </h3>

                    <p className="mt-2.5 flex-1 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-3">
                      {localized.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded bg-slate-50 dark:bg-slate-800/70 px-2 py-0.5 text-[11px] text-slate-500 dark:text-slate-400"
                        >
                          <Tag className="h-2.5 w-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer Meta */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-amber-600 dark:text-amber-400">
                          {"★".repeat(article.impactScore)}
                          {"☆".repeat(5 - article.impactScore)}
                        </span>
                      </div>
                      <Link
                        href={`/${locale}/news/${article.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        {t.readArticle}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
