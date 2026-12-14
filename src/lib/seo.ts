import type { Metadata } from "next";
import { LOCALE_META } from "@/lib/i18n";
import { Locale, NewsArticle, RetroFormatData } from "@/types/content";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://yugioh-news.yuki1sakai1.workers.dev";

function withTrailingSlash(url: string): string {
  return url.endsWith("/") ? url : `${url}/`;
}

export function buildLocalizedUrl(locale: Locale, pathWithoutLocale: string): string {
  const cleanPath = pathWithoutLocale.startsWith("/")
    ? pathWithoutLocale
    : `/${pathWithoutLocale}`;
  const suffix = cleanPath === "/" ? "" : cleanPath.replace(/\/$/, "");
  return withTrailingSlash(`${SITE_URL}/${locale}${suffix}`);
}

export function buildLocalizedAlternates(pathWithoutLocale: string) {
  return {
    languages: {
      ja: buildLocalizedUrl("jp", pathWithoutLocale),
      en: buildLocalizedUrl("en", pathWithoutLocale),
      "zh-Hans": buildLocalizedUrl("ch", pathWithoutLocale),
      ko: buildLocalizedUrl("kr", pathWithoutLocale),
      es: buildLocalizedUrl("es", pathWithoutLocale),
      "x-default": buildLocalizedUrl("jp", pathWithoutLocale),
    },
  };
}

export function buildPageMetadata(params: {
  locale: Locale;
  title: string;
  description: string;
  pathWithoutLocale: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  imageUrl?: string;
}): Metadata {
  const {
    locale,
    title,
    description,
    pathWithoutLocale,
    keywords,
    type = "website",
    publishedTime,
    modifiedTime,
    imageUrl,
  } = params;
  const meta = LOCALE_META[locale];
  const canonicalUrl = buildLocalizedUrl(locale, pathWithoutLocale);
  const absoluteImage = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${SITE_URL}${imageUrl}`
    : `${SITE_URL}/images/hero-duel.jpg`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      ...buildLocalizedAlternates(pathWithoutLocale),
      types: {
        "application/rss+xml": `${SITE_URL}/rss-${locale}.xml`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "DUEL CHRONICLE",
      locale: meta.ogLocale,
      type,
      images: [{ url: absoluteImage, width: 1280, height: 720, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DUEL CHRONICLE",
    url: `${SITE_URL}/jp/`,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Multilingual (JP/EN/CH/KR/ES) Yu-Gi-Oh! OCG & Master Duel news and 1103/1209 retro format tournament archive.",
  };
}

export function buildWebsiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DUEL CHRONICLE",
    url: buildLocalizedUrl(locale, "/"),
    inLanguage: LOCALE_META[locale].htmlLang,
    potentialAction: {
      "@type": "SearchAction",
      target: `${buildLocalizedUrl(locale, "/")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildArticleJsonLd(article: NewsArticle, locale: Locale) {
  const localized = article.content[locale];
  const img = article.imageUrl
    ? article.imageUrl.startsWith("http")
      ? article.imageUrl
      : `${SITE_URL}${article.imageUrl}`
    : `${SITE_URL}/images/ocg-news.jpg`;
  const url = buildLocalizedUrl(locale, `/news/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: localized.title,
    description: localized.excerpt,
    image: [img],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: LOCALE_META[locale].htmlLang,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    keywords: localized.seoKeywords.join(", "),
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: "DUEL CHRONICLE Editorial Desk",
      url: `${SITE_URL}/jp/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: "DUEL CHRONICLE",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
      },
    },
  };
}

export function buildItemListJsonLd(articles: NewsArticle[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: articles.slice(0, 10).map((article, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: article.content[locale].title,
      url: buildLocalizedUrl(locale, `/news/${article.slug}`),
    })),
  };
}

export function buildFormatCollectionJsonLd(format: RetroFormatData, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: format.title[locale],
    description: format.heroDescription[locale],
    url: buildLocalizedUrl(locale, `/formats/${format.id}`),
    inLanguage: LOCALE_META[locale].htmlLang,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: format.decks.map((deck, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: deck.name[locale],
        description: deck.tagline[locale],
      })),
    },
  };
}

export function buildFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
