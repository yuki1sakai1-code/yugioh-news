import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { MonetizeBox } from "@/components/MonetizeBox";
import { NewsFeedClient } from "@/components/NewsFeedClient";
import { getAllArticles } from "@/lib/content";
import { EGYPT_IMG } from "@/lib/egypt-images";
import { formatDate, impactDiamonds } from "@/lib/format";
import { CATEGORY_LABELS, isValidLocale, UI_STRINGS } from "@/lib/i18n";
import { buildItemListJsonLd, buildPageMetadata, buildWebsiteJsonLd } from "@/lib/seo";

const KV_COPY: Record<string, { label: string; title: string; text: string }> = {
  jp: {
    label: "Main Visual",
    title: "決闘者のための、最新情報アーカイブ。",
    text: "新カード・リミットレギュレーション・1103/1209レトロ環境まで。いまのデュエルシーンと、あの頃の熱狂をひとつに。",
  },
  en: {
    label: "Main Visual",
    title: "The news archive for duelists.",
    text: "From new cards and banlists to the 1103 / 1209 retro formats — today's duels and yesterday's glory, in one place.",
  },
  ch: {
    label: "Main Visual",
    title: "决斗者专属的资讯档案馆。",
    text: "从新卡、禁限卡表到 1103 / 1209 复古环境，把当下的决斗与当年的热血汇聚一处。",
  },
  kr: {
    label: "Main Visual",
    title: "듀얼리스트를 위한 최신 정보 아카이브.",
    text: "신규 카드·제한 리스트부터 1103 / 1209 레트로 환경까지. 지금의 듀얼과 그 시절의 열기를 한곳에.",
  },
  es: {
    label: "Main Visual",
    title: "El archivo de noticias para duelistas.",
    text: "Desde nuevas cartas y listas de prohibiciones hasta los formatos retro 1103 / 1209: el duelo de hoy y la gloria de ayer.",
  },
};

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
  const drawn = [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
  const kv = KV_COPY[lang] ?? KV_COPY.en;
  const updated = drawn[0] ? formatDate(drawn[0].publishedAt, lang) : "";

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

      {/* ───────── Main visual (hero) ───────── */}
      <section
        className="hero-main"
        id="top"
        style={{ ["--hero-img" as string]: `url("${EGYPT_IMG.sphinx}")` }}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="stagger relative z-[2] max-w-[720px] py-24">
            <div className="hero-eyebrow">ANCIENT KNOWLEDGE / MODERN DUEL</div>
            <h1 className="hero-h1">
              DUEL
              <span className="hl-gold">CHRONICLE</span>
            </h1>
            <p className="mt-6 text-[clamp(17px,2.2vw,23px)] font-semibold tracking-[0.18em] text-ink">
              {t.hero.title}
            </p>
            <p className="mt-4 max-w-[520px] text-[13px] leading-[2.2] text-ink/80">{t.hero.subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a href="#latest-news" className="btn-primary">
                {t.hero.ctaLatest}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link href={`/${lang}/formats/1103`} className="btn-outline">
                {t.hero.cta1103}
              </Link>
              <Link href={`/${lang}/formats/1209`} className="btn-cyan">
                {t.hero.cta1209}
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-symbol" aria-hidden="true">
          <svg viewBox="0 0 140 80" fill="none" className="h-[75px] w-[130px] drop-shadow-[0_0_12px_rgba(92, 200, 240,0.6)] max-sm:h-[45px] max-sm:w-[75px]">
            <path d="M5 39Q70 -5 135 39Q70 84 5 39Z" stroke="#d4f6ff" strokeWidth="2" />
            <circle cx="70" cy="39" r="17" stroke="#D6AD58" strokeWidth="2" />
            <circle cx="70" cy="39" r="8" fill="#5cc8f0" />
            <circle cx="70" cy="39" r="3" fill="#1f5f8c" />
            <path d="M70 56V76Q70 79 76 79" stroke="#d4f6ff" strokeWidth="2" />
            <path d="M15 35L2 19M125 35L138 19" stroke="#D6AD58" strokeWidth="2" />
          </svg>
        </div>
        <div className="hero-coords" aria-hidden="true">
          29°58&apos; N / 31°08&apos; E — DUEL SYSTEM ONLINE{updated ? ` · ${updated}` : ""}
        </div>
      </section>

      {/* ───────── Key visual band (supplied images) ───────── */}
      <section className="kv-band" aria-label={kv.label}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-5 sm:gap-[34px] grid-cols-2 md:grid-cols-[1.4fr_auto_1fr]">
          <figure className="kv-fig -rotate-2 col-span-2 md:col-span-1">
            <img
              src="/images/kv-trio.webp"
              alt="Yu-Gi-Oh! Yugi, Jaden and Yusei"
              width={1920}
              height={1080}
              className="w-full rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            />
          </figure>
          <figure className="kv-fig rotate-3">
            <img
              src="/images/bmg.jpg"
              alt="Dark Magician Girl"
              width={268}
              height={391}
              className="w-full md:w-[170px] rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            />
          </figure>
          <div className="order-first col-span-2 md:order-none md:col-span-1">
            <div className="eyebrow">{kv.label}</div>
            <h2 className="font-display mt-3 text-[clamp(1.5rem,3.4vw,2.4rem)] font-black leading-[1.3] text-ink">
              {kv.title}
            </h2>
            <p className="mt-2.5 max-w-[30em] text-sm leading-[1.8] text-ink/80">{kv.text}</p>
            <div className="mt-5 h-[5px] w-[70px] rounded-full bg-gradient-to-r from-gold to-cyan" />
          </div>
        </div>
      </section>

      {/* Headlines strip */}
      <div className="border-b border-gold/50 bg-surface-2/70">
        <div className="mx-auto grid max-w-6xl divide-y divide-line px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {drawn.map((a, i) => (
            <Link
              key={a.slug}
              href={`/${lang}/news/${a.slug}`}
              data-cat={a.category}
              className="group flex items-start gap-3 py-4 md:px-5 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-brand text-4xl font-extrabold leading-none text-[var(--cat)]">{i + 1}</span>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 font-mono text-[10px] text-muted">
                  <span className="font-bold tracking-wide text-[var(--cat)]">
                    {CATEGORY_LABELS[a.category][lang]}
                  </span>
                  <span>{formatDate(a.publishedAt, lang)}</span>
                  <span className="tracking-[0.2em] text-gold">{impactDiamonds(a.impactScore)}</span>
                </span>
                <span className="mt-1 line-clamp-2 block text-[13px] font-extrabold leading-snug text-ink group-hover:text-gold">
                  {a.content[lang].title}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* ───────── Main content ───────── */}
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6">
        <NewsFeedClient locale={lang} articles={articles} />

        <AdSlot locale={lang} slot="inline" />

        {/* Retro Gateball Hub */}
        <section aria-labelledby="retro-heading" className="relative">
          <img
            src="/images/bmg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 top-10 hidden w-36 rotate-6 rounded-xl opacity-20 blur-[1px] lg:block xl:w-44"
          />
          <div className="rule-diamond" />
          <div className="mx-auto max-w-2xl py-8 text-center">
            <div className="eyebrow">Retro Gateball Hub</div>
            <h2 id="retro-heading" className="font-display mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
              {t.retroBannerTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.retroBannerDesc}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                id: "1103",
                era: "#ffa24d",
                date: "2011.03 OCG",
                cta: t.hero.cta1103,
                img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Spelterini_Pyramids.jpg/1280px-Spelterini_Pyramids.jpg",
                alt: "1103 Format Classic Yu-Gi-Oh! Cards",
                decks:
                  "寒波亭実戦優勝〜ベスト4：墓守 · クイックジャンド · 女戦士HERO · 兎ラギア · 代行天使 · TGガジェット",
              },
              {
                id: "1209",
                era: "#8fe3ff",
                date: "2012.09 OCG",
                cta: t.hero.cta1209,
                img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Wedjat_eye_amulet_MET_23.10.47_EGDP017176.jpg/1280px-Wedjat_eye_amulet_MET_23.10.47_EGDP017176.jpg",
                alt: "1209 Format Ancient Pyramid",
                decks:
                  "熱波亭・グリモCS優勝〜ベスト4：純海皇水精鱗 · ゼンマイ · 白インフェルニティ · セイクリッド · ヴェルズ · 4軸炎星",
              },
            ].map((f) => (
              <Link
                key={f.id}
                href={`/${lang}/formats/${f.id}`}
                style={{ ["--era-color" as string]: f.era }}
                className="frame group relative isolate block overflow-hidden !bg-[#2b78ab] p-6 text-[#f8f3e6] sm:p-8"
              >
                <img
                  src={f.img}
                  alt={f.alt}
                  className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45 mix-blend-luminosity transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2b78ab] via-[#2b78ab]/70 to-[#2b78ab]/20" />
                <div className="flex items-start justify-between">
                  <span
                    className="border px-2.5 py-1 font-brand text-[11px] font-bold tracking-[0.2em]"
                    style={{ color: f.era, borderColor: f.era }}
                  >
                    {f.date}
                  </span>
                  <ArrowRight className="h-5 w-5 text-white/70 transition-all group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <div className="era-numeral mt-6 text-[5.5rem] sm:text-[7rem]">{f.id}</div>
                <h3 className="font-display mt-4 text-lg font-extrabold">{f.cta}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#e8f6ff] sm:text-[13px]">{f.decks}</p>
              </Link>
            ))}
          </div>
        </section>

        <MonetizeBox locale={lang} />
      </div>
    </>
  );
}
