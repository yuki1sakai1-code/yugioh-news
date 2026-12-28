import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Bot,
  Clock,
  ExternalLink,
  Lightbulb,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  formatDate,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/content";
import {
  CATEGORY_LABELS,
  isValidLocale,
  LOCALES,
  SOURCE_LABELS,
  UI_STRINGS,
} from "@/lib/i18n";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildLocalizedUrl,
  buildPageMetadata,
} from "@/lib/seo";
import { MonetizeBox } from "@/components/MonetizeBox";
import { OfficialCards, OfficialLinks } from "@/components/OfficialCards";

export function generateStaticParams() {
  const articles = getAllArticles();
  const params: { lang: string; slug: string }[] = [];
  for (const lang of LOCALES) {
    for (const article of articles) {
      params.push({ lang, slug: article.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) return {};
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const localized = article.content[lang];
  return buildPageMetadata({
    locale: lang,
    title: localized.title,
    description: localized.excerpt,
    pathWithoutLocale: `/news/${slug}`,
    keywords: localized.seoKeywords,
    type: "article",
    publishedTime: article.publishedAt,
    imageUrl: article.imageUrl,
  });
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const t = UI_STRINGS[lang];
  const localized = article.content[lang];
  const related = getRelatedArticles(slug, 3);
  const articleJsonLd = buildArticleJsonLd(article, lang);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.nav.home, url: buildLocalizedUrl(lang, "/") },
    { name: CATEGORY_LABELS[article.category][lang], url: buildLocalizedUrl(lang, "/") },
    { name: localized.title, url: buildLocalizedUrl(lang, `/news/${slug}`) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {/* Semantic Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link href={`/${lang}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
            {t.nav.home}
          </Link>
          <span>/</span>
          <span>{CATEGORY_LABELS[article.category][lang]}</span>
          <span>/</span>
          <span className="truncate max-w-[260px] sm:max-w-md text-slate-700 dark:text-slate-300 font-semibold">
            {localized.title}
          </span>
        </nav>

        {/* Back Link */}
        <Link
          href={`/${lang}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.backToHome}
        </Link>

        {/* Article Header */}
        <header className="mt-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 font-bold text-indigo-700 dark:text-indigo-300">
              {CATEGORY_LABELS[article.category][lang]}
            </span>
            {article.aiRewritten && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-700 dark:text-emerald-300">
                <Bot className="h-3 w-3" />
                {t.aiPipelineBadge}
              </span>
            )}
            <span className="text-slate-400">·</span>
            <time dateTime={article.publishedAt} className="text-slate-500 dark:text-slate-400">
              {formatDate(article.publishedAt, lang)}
            </time>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <Clock className="h-3 w-3" />
              {article.readingTimeMin} {t.minRead}
            </span>
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            {localized.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {localized.excerpt}
          </p>

          {/* Meta Impact & Tags */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 dark:border-slate-800 py-3">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="text-slate-500 dark:text-slate-400">{t.impactLabel}:</span>
              <span className="text-amber-500 text-sm">
                {"★".repeat(article.impactScore)}
                {"☆".repeat(5 - article.impactScore)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {article.imageUrl && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900">
              <img
                src={article.imageUrl}
                alt={localized.title}
                className="max-h-[420px] w-full object-cover"
              />
              {article.imageCredit && (
                <figcaption className="bg-slate-50 dark:bg-slate-900 px-4 py-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {article.imageCredit}
                </figcaption>
              )}
            </figure>
          )}
        </header>

        {/* 3-Point Quick Summary */}
        <section className="mt-8 rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-500/10 p-6">
          <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
            <Sparkles className="h-4 w-4 text-amber-500" />
            {t.keyTakeaways}
          </div>
          <ul className="mt-3 space-y-2 text-sm sm:text-base text-slate-800 dark:text-slate-200">
            {localized.keyPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                <span className="leading-relaxed">{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main Sections */}
        <div className="mt-10 space-y-8">
          {localized.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="border-l-4 border-indigo-600 pl-3.5 text-xl font-extrabold text-slate-900 dark:text-white">
                {section.heading}
              </h2>
              <p className="text-base leading-8 text-slate-700 dark:text-slate-300">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {article.cards && article.cards.length > 0 && (
          <OfficialCards cards={article.cards} note={article.cardsNote} locale={lang} />
        )}

        {/* Editorial / AI Meta Impact Comment */}
        <aside className="mt-10 rounded-2xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 p-6">
          <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900 dark:text-amber-300">
            <Lightbulb className="h-4 w-4" />
            {t.metaImpactBox}
          </div>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200">
            {localized.metaComment}
          </p>
        </aside>

        {article.officialLinks && article.officialLinks.length > 0 && (
          <OfficialLinks links={article.officialLinks} locale={lang} />
        )}

        {/* Source Attribution */}
        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.sourceAttribution}
            </div>
            <div className="mt-0.5 text-sm font-bold text-slate-800 dark:text-slate-200">
              {SOURCE_LABELS[article.sourceType][lang]} ({article.sourceName})
            </div>
          </div>
          {article.sourceUrl && article.sourceUrl.startsWith("http") && (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {t.originalReference}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Affiliate / Shop Box */}
        <div className="mt-10">
          <MonetizeBox locale={lang} />
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-slate-200 dark:border-slate-800 pt-10">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t.relatedArticles}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${lang}/news/${item.slug}`}
                  className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-indigo-400 transition-colors"
                >
                  <div className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                    {CATEGORY_LABELS[item.category][lang]}
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-3">
                    {item.content[lang].title}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
