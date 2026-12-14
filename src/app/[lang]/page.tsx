import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Bot, Globe, Layers, Sparkles } from "lucide-react";
import { NewsFeedClient } from "@/components/NewsFeedClient";
import { getAllArticles } from "@/lib/content";
import { isValidLocale, UI_STRINGS } from "@/lib/i18n";
import { buildItemListJsonLd, buildPageMetadata, buildWebsiteJsonLd } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const t = UI_STRINGS[lang];
  return buildPageMetadata({
    locale: lang,
    title: `${t.siteName} — ${t.siteTagline}`,
    description: t.hero.subtitle,
    pathWithoutLocale: "/",
    keywords:
      lang === "jp"
        ? ["遊戯王 最新情報", "遊戯王OCG", "マスターデュエル", "1103環境", "1209環境", "デッキレシピ"]
        : lang === "ch"
        ? ["游戏王最新资讯", "游戏王OCG", "大师决斗", "1103环境", "1209环境", "卡组构筑"]
        : lang === "kr"
        ? ["유희왕 최신 정보", "유희왕 OCG", "마스터 듀얼", "1103 환경", "1209 환경", "덱 레시피"]
        : lang === "es"
        ? ["noticias Yu-Gi-Oh", "Yu-Gi-Oh OCG", "Master Duel", "formato 1103", "formato 1209", "decks"]
        : ["Yu-Gi-Oh OCG news", "Master Duel", "1103 format", "1209 format", "Yu-Gi-Oh decklists"],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const t = UI_STRINGS[lang];
  const articles = getAllArticles();
  const websiteJsonLd = buildWebsiteJsonLd(lang);
  const itemListJsonLd = buildItemListJsonLd(articles, lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      {/* Compact, Clean Editorial Hero with Real Yu-Gi-Oh! Duel Photo */}
      <section className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-950 text-white">
        <img
          src="/images/hero-duel.jpg"
          alt="Yu-Gi-Oh! Tournament Duel"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/45" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-200 backdrop-blur-xs">
              <Globe className="h-3.5 w-3.5" />
              {t.hero.badge}
            </span>
            <Link
              href={`/${lang}/automation`}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30 transition-colors backdrop-blur-xs"
            >
              <Bot className="h-3.5 w-3.5" />
              {t.aiPipelineBadge}
            </Link>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight drop-shadow-xs">
            {t.hero.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
            {t.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#latest-news"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-500 transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              {t.hero.ctaLatest}
            </a>
            <Link
              href={`/${lang}/formats/1103`}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/20 px-4 py-2.5 text-sm font-bold text-amber-200 hover:bg-amber-500/30 transition-colors backdrop-blur-xs"
            >
              <Layers className="h-4 w-4" />
              {t.hero.cta1103}
            </Link>
            <Link
              href={`/${lang}/formats/1209`}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-500/20 px-4 py-2.5 text-sm font-bold text-cyan-200 hover:bg-cyan-500/30 transition-colors backdrop-blur-xs"
            >
              <Layers className="h-4 w-4" />
              {t.hero.cta1209}
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-14">
        <NewsFeedClient locale={lang} articles={articles} />

        {/* Dedicated 1103 & 1209 Retro Format Hub Banner */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-10 text-white shadow-md">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
              <Layers className="h-3.5 w-3.5" />
              RETRO GATEBALL HUB
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight">
              {t.retroBannerTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
              {t.retroBannerDesc}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link
              href={`/${lang}/formats/1103`}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900 p-5 hover:border-amber-400/60 transition-all"
            >
              <img
                src="/images/format-1103.jpg"
                alt="1103 Format Classic Yu-Gi-Oh! Cards"
                className="absolute inset-0 h-full w-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/30" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-amber-500/25 px-2.5 py-1 text-xs font-extrabold text-amber-300">
                    2011.03 OCG
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 group-hover:text-white transition-all" />
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{t.hero.cta1103}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-200">
                  寒波亭実戦優勝〜ベスト4：墓守 · クイックジャンド · 女戦士HERO · 兎ラギア · 代行天使 · TGガジェット
                </p>
              </div>
            </Link>

            <Link
              href={`/${lang}/formats/1209`}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900 p-5 hover:border-cyan-400/60 transition-all"
            >
              <img
                src="/images/format-1209.jpg"
                alt="1209 Format Ancient Pyramid"
                className="absolute inset-0 h-full w-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/30" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-cyan-500/25 px-2.5 py-1 text-xs font-extrabold text-cyan-300">
                    2012.09 OCG
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 group-hover:text-white transition-all" />
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{t.hero.cta1209}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-200">
                  熱波亭・グリモCS優勝〜ベスト4：純海皇水精鱗 · ゼンマイ · 白インフェルニティ · セイクリッド · ヴェルズ · 4軸炎星
                </p>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
