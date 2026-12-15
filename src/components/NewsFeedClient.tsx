"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Bot, Clock, Search } from "lucide-react";
import { formatDate, impactDiamonds } from "@/lib/format";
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
      if (selectedCategory !== "all" && article.category !== selectedCategory) return false;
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

  const showFeatured = featuredArticle && selectedCategory === "all" && !query;

  return (
    <div id="latest-news" className="scroll-mt-24 space-y-16">
      {/* ───────── Featured spotlight ───────── */}
      {showFeatured && (
        <section aria-labelledby="featured-heading">
          <div className="mb-5 flex items-center gap-4">
            <span id="featured-heading" className="eyebrow whitespace-nowrap">
              {t.featuredNews}
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
          </div>

          <Link
            href={`/${locale}/news/${featuredArticle.slug}`}
            data-cat={featuredArticle.category}
            className="frame group grid overflow-hidden lg:grid-cols-12"
          >
            <div className="relative min-h-60 overflow-hidden bg-[#2b78ab] lg:col-span-7">
              {featuredArticle.imageUrl && (
                <img
                  src={featuredArticle.imageUrl}
                  alt={featuredArticle.content[locale].title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b78ab]/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 h-1 w-full bg-[var(--cat)]" />
              <span className="cat-chip absolute left-4 top-4 backdrop-blur-sm">
                {CATEGORY_LABELS[featuredArticle.category][locale]}
              </span>
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                <span className="font-mono tracking-wider">
                  {formatDate(featuredArticle.publishedAt, locale)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {featuredArticle.readingTimeMin} {t.minRead}
                </span>
                {featuredArticle.aiRewritten && (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <Bot className="h-3 w-3" />
                    {t.aiPipelineBadge}
                  </span>
                )}
              </div>

              <h2 className="font-display mt-4 text-xl font-extrabold leading-snug text-ink transition-colors group-hover:text-gold sm:text-2xl">
                {featuredArticle.content[locale].title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {featuredArticle.content[locale].excerpt}
              </p>

              <div className="mt-5 border-t border-line pt-4">
                <div className="eyebrow mb-3">{t.keyTakeaways}</div>
                <ol className="space-y-2.5 text-[13px] leading-relaxed text-ink/90">
                  {featuredArticle.content[locale].keyPoints.map((pt, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="font-mono text-sm font-bold text-gold">0{idx + 1}</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-auto flex items-center justify-between pt-6">
                <span className="text-[11px] font-medium text-muted">
                  {SOURCE_LABELS[featuredArticle.sourceType][locale]}
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-gold transition-transform group-hover:translate-x-1">
                  {t.readArticle}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ───────── Latest grid ───────── */}
      <section aria-labelledby="latest-heading">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="eyebrow">Latest Chronicle</div>
            <h2
              id="latest-heading"
              className="font-display mt-2 text-2xl font-extrabold text-ink sm:text-3xl"
            >
              {t.latestNews}
            </h2>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="news-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full border border-cyan/50 bg-surface py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-muted/80 focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {/* Category filters — colour-coded like card frames */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`filter-btn ${selectedCategory === "all" ? "is-active" : ""}`}
          >
            {t.allCategories}
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                data-cat={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-btn ${active ? "is-active" : ""}`}
              >
                <span
                  className="h-1.5 w-1.5 rotate-45 bg-[var(--cat)]"
                  aria-hidden="true"
                />
                {CATEGORY_LABELS[cat][locale]}
              </button>
            );
          })}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="mt-10 border border-dashed border-line p-12 text-center text-sm text-muted">
            {t.noResults}
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => {
              const localized = article.content[locale];
              return (
                <article
                  key={article.slug}
                  data-cat={article.category}
                  className="frame group flex flex-col overflow-hidden"
                >
                  <div className="h-1 w-full bg-[var(--cat)]" />
                  {article.imageUrl ? (
                    <Link
                      href={`/${locale}/news/${article.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden bg-[#2b78ab]"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img
                        src={article.imageUrl}
                        alt=""
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2b78ab]/50 to-transparent" />
                    </Link>
                  ) : (
                    <div
                      className={`relative flex aspect-[16/9] w-full items-center justify-center bg-gradient-to-br ${article.accentColor}`}
                    >
                      <span className="font-brand text-6xl font-bold text-white/25">◆</span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="cat-chip">{CATEGORY_LABELS[article.category][locale]}</span>
                      <span className="font-mono text-[11px] tracking-wider text-muted">
                        {formatDate(article.publishedAt, locale)}
                      </span>
                    </div>

                    <h3 className="font-display mt-3.5 line-clamp-3 text-[17px] font-extrabold leading-snug text-ink transition-colors group-hover:text-gold">
                      <Link href={`/${locale}/news/${article.slug}`}>{localized.title}</Link>
                    </h3>

                    <p className="mt-2.5 line-clamp-3 flex-1 text-[13px] leading-relaxed text-muted">
                      {localized.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="border border-line px-2 py-0.5 text-[11px] text-muted">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5 text-xs">
                      <span
                        className="text-[11px] tracking-[0.2em] text-gold"
                        title={`${t.impactLabel} ${article.impactScore}/5`}
                        aria-label={`${t.impactLabel} ${article.impactScore}/5`}
                      >
                        {impactDiamonds(article.impactScore)}
                      </span>
                      <Link
                        href={`/${locale}/news/${article.slug}`}
                        className="inline-flex items-center gap-1 font-extrabold text-gold hover:underline"
                      >
                        {t.readArticle}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
