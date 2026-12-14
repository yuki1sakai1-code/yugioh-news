import type { Metadata } from "next";
import { LOCALE_META } from "@/lib/i18n";
import { Locale, NewsArticle } from "@/types/content";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://duel-chronicle.example.com";

export function buildLocalizedAlternates(pathWithoutLocale: string) {
  const cleanPath = pathWithoutLocale.startsWith("/")
    ? pathWithoutLocale
    : `/${pathWithoutLocale}`;
  const suffix = cleanPath === "/" ? "" : cleanPath;

  return {
    languages: {
      ja: `${SITE_URL}/jp${suffix}`,
      en: `${SITE_URL}/en${suffix}`,
      "zh-Hans": `${SITE_URL}/ch${suffix}`,
      ko: `${SITE_URL}/kr${suffix}`,
      es: `${SITE_URL}/es${suffix}`,
      "x-default": `${SITE_URL}/jp${suffix}`,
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
    imageUrl,
  } = params;
  const meta = LOCALE_META[locale];
  const suffix = pathWithoutLocale === "/" ? "" : pathWithoutLocale;
  const canonicalUrl = `${SITE_URL}/${locale}${suffix}`;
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

export function buildWebsiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DUEL CHRONICLE",
    url: `${SITE_URL}/${locale}`,
    inLanguage: LOCALE_META[locale].htmlLang,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/${locale}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildArticleJsonLd(article: NewsArticle, locale: Locale) {
  const localized = article.content[locale];
  const img = article.imageUrl
    ? article.imageUrl.startsWith("http")
      ? article.imageUrl
      : `${SITE_URL}${article.imageUrl}`
    : `${SITE_URL}/images/ocg-news.jpg`;
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: localized.title,
    description: localized.excerpt,
    image: [img],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: LOCALE_META[locale].htmlLang,
    mainEntityOfPage: `${SITE_URL}/${locale}/news/${article.slug}`,
    keywords: localized.seoKeywords.join(", "),
    author: {
      "@type": "Organization",
      name: "DUEL CHRONICLE Editorial & AI Desk",
    },
    publisher: {
      "@type": "Organization",
      name: "DUEL CHRONICLE",
    },
  };
}
