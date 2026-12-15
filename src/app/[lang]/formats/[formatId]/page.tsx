import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HelpCircle, Layers } from "lucide-react";
import { FormatHubClient } from "@/components/FormatHubClient";
import { getFormatData } from "@/lib/content";
import { isValidLocale, LOCALES, UI_STRINGS } from "@/lib/i18n";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildFormatCollectionJsonLd,
  buildLocalizedUrl,
  buildPageMetadata,
} from "@/lib/seo";
import { Locale } from "@/types/content";
import { EGYPT_IMG } from "@/lib/egypt-images";

const FORMAT_FAQS: Record<"1103" | "1209", Record<Locale, { q: string; a: string }[]>> = {
  "1103": {
    jp: [
      {
        q: "遊戯王の1103環境（ゲートボール）とは何ですか？",
        a: "2011年3月1日適用のOCGリミットレギュレーション（大嵐禁止・ハリケーン制限・王宮の弾圧制限）で対戦する過去環境（ゲートボール）フォーマットです。罠の読み合いとシンクロ・初期エクシーズの中速戦が魅力で、現在も「寒波亭」などの大型CSが定期開催されています。",
      },
      {
        q: "1103環境の最強・優勝候補デッキは何ですか？",
        a: "寒波亭など最新の実戦CSでは、墓守・クイックジャンド（罠0枚構築）・HEROビート（異次元の女戦士型）・兎ラギア（6バニラ型）・代行天使・TGガジェットの6大アーキタイプが優勝〜ベスト4の常連となっています。",
      },
      {
        q: "1103環境は初心者でも始めやすいですか？",
        a: "はい。テキスト量が現代OCGよりシンプルで、1ターンの展開も長すぎないため復帰勢・初心者にも人気です。まずは扱いやすく勝率も高い「兎ラギア」や「HEROビート」「TGガジェット」から組むのがおすすめです。",
      },
    ],
    en: [
      {
        q: "What is Yu-Gi-Oh! 1103 Format?",
        a: "1103 Format is the March 2011 OCG retro format (Heavy Storm banned, Giant Trunade & Royal Oppression limited). Celebrated for skill-testing trap mindgames and Synchro/early Xyz midrange battles, it hosts major events like Kanpatei CS in Japan.",
      },
      {
        q: "What are the best winning decks in modern 1103 Format?",
        a: "Recent Kanpatei CS winners and Top 4 decks include Gravekeeper's, Zero-Trap Quickdraw Junk Doppel, D.D. Warrior Lady HERO Beat, 6-Vanilla Dino Rabbit (Lagia), Herald Agents, and 47-Card TG Gadget.",
      },
    ],
    ch: [
      {
        q: "什么是游戏王 1103 环境（复古赛制）？",
        a: "1103 环境指采用 2011 年 3 月 OCG 禁限卡表（大岚禁止、飓风与王宫的弹压限制）的经典复古环境。以极高深度的红坑博弈与同调中速对战闻名，日本「寒波亭」等大型赛事至今定期举办。",
      },
      {
        q: "当前 1103 环境最强的上位卡组有哪些？",
        a: "根据近期寒波亭实战战报，守墓、无坑快抽废二、女战士英雄节拍、6凡骨兔龙、宣告者代行天使与 47 张 TG 齿轮是冠亚四强常客。",
      },
    ],
    kr: [
      {
        q: "유희왕 1103 환경(게이트볼)이란 무엇인가요?",
        a: "2011년 3월 OCG 금제(태풍 금지·허리케인 제한·왕궁의 탄압 제한)로 플레이하는 레트로 환경입니다. 함정 심리전과 싱크로·초기 엑시즈 밸런스가 뛰어나 일본 '한파정' 등 대형 대회가 꾸준히 열립니다.",
      },
      {
        q: "1103 환경의 대표 우승 덱은 무엇인가요?",
        a: "최신 한파정 입상 결과 기준 묘지기, 노함정 퀵 정크도플, 여전사 히어로 비트, 6바닐라 토끼 라기아, 대행천사, TG 가제트가 최상위권을 형성하고 있습니다.",
      },
    ],
    es: [
      {
        q: "¿Qué es el Formato 1103 de Yu-Gi-Oh!?",
        a: "El Formato 1103 usa la lista OCG de marzo 2011 (Tormenta Fuerte prohibida, Trunade y Opresión Real a 1). Destaca por la estrategia con trampas y duelos Sincro/Xyz equilibrados.",
      },
      {
        q: "¿Cuáles son los mejores decks actuales de 1103?",
        a: "En torneos recientes de Kanpatei destacan Gravekeeper's, Quickdraw Junk Doppel sin trampas, HERO Beat con D.D. Warrior Lady, Dino Rabbit 6-Vanilla, Agents y TG Gadget.",
      },
    ],
  },
  "1209": {
    jp: [
      {
        q: "遊戯王の1209環境（2012年9月）とは？1103環境との違いは？",
        a: "2012年9月1日適用のOCGリミットレギュレーション環境です。1103環境との最大の違いは《大嵐》の制限復帰とエクシーズ召喚の本格化で、ゲームスピードと1ターンの爆発力が大きく向上しています。",
      },
      {
        q: "1209環境の最新大会（熱波亭・グリモCS）で優勝しているデッキは？",
        a: "熱波亭3度優勝の「純海皇水精鱗（40枚・ジェネクス抜き）」、グリモCS優勝の「白インフェルニティ」、熱波亭優勝の「天璣型ゼンマイ」のほか、セイクリッド・ヴェルズ・4軸炎星がトップメタを形成しています。",
      },
    ],
    en: [
      {
        q: "What is Yu-Gi-Oh! 1209 Format and how does it differ from 1103?",
        a: "1209 Format uses the September 2012 OCG banlist—the final golden era before Dragon Ruler & Spellbook. Heavy Storm returns at 1 and Rank 3–7 Xyz monsters accelerate gameplay dramatically compared to 1103.",
      },
      {
        q: "Which decks win modern 1209 tournaments (Neppatei & Grimoire CS)?",
        a: "Top winning lists include 40-Card Pure Atlantean Mermail, Tenki Wind-Up, Black Garden White Infernity, Safe Zone Constellar, Evilswarm, and 4-Axis Fire Fist.",
      },
    ],
    ch: [
      {
        q: "什么是游戏王 1209 环境？与 1103 有何区别？",
        a: "1209 环境指 2012 年 9 月 OCG 卡表，是征龙魔导时代前的最后黄金期。相比 1103，大岚回归限制且超量怪兽全面成熟，对局节奏更快、爆发力更强。",
      },
      {
        q: "现代 1209 赛事（热波亭・Grimoire CS）主流冠军卡组有哪些？",
        a: "包括 40 张纯海皇水精鳞、天玑发条、黑花园白永火、安全地带星圣、入魔与 4 轴炎星。",
      },
    ],
    kr: [
      {
        q: "유희왕 1209 환경이란 무엇이며 1103과 어떤 차이가 있나요?",
        a: "2012년 9월 OCG 금제 환경으로, 정룡·마도 직전의 황금기입니다. 1103과 달리 태풍이 제한으로 복귀하고 엑시즈 소환이 본격화되어 전개 속도와 폭발력이 크게 올라갑니다.",
      },
      {
        q: "최신 1209 대회(열파정·그리모 CS) 우승 덱은 무엇인가요?",
        a: "40장 순수 해황 머메일, 천기 태엽, 블랙 가든 백 인페르니티, 세이크리드, 벨즈, 4축 염성이 최상위 메타를 이끌고 있습니다.",
      },
    ],
    es: [
      {
        q: "¿Qué es el Formato 1209 y en qué se diferencia de 1103?",
        a: "1209 corresponde a la lista OCG de septiembre 2012. A diferencia de 1103, Tormenta Fuerte regresa a 1 y los monstruos Xyz aceleran el ritmo competitivo.",
      },
      {
        q: "¿Qué decks ganan hoy en 1209 (Neppatei y Grimoire CS)?",
        a: "Pure Atlantean Mermail (40 cartas), Wind-Up con Tenki, White Infernity, Constellar, Evilswarm y 4-Axis Fire Fist lideran los Top Cut.",
      },
    ],
  },
};

const FORMAT_IDS = ["1103", "1209"] as const;

export function generateStaticParams() {
  const params: { lang: string; formatId: string }[] = [];
  for (const lang of LOCALES) {
    for (const formatId of FORMAT_IDS) {
      params.push({ lang, formatId });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; formatId: string }>;
}): Promise<Metadata> {
  const { lang, formatId } = await params;
  if (!isValidLocale(lang) || (formatId !== "1103" && formatId !== "1209")) {
    return {};
  }
  const format = getFormatData(formatId);
  return buildPageMetadata({
    locale: lang,
    title: format.title[lang],
    description: format.heroDescription[lang],
    pathWithoutLocale: `/formats/${formatId}`,
    keywords:
      formatId === "1103"
        ? ["1103環境", "遊戯王 1103 デッキ", "TG代行天使", "代償ガジェット", "ジャンド", "1103 format"]
        : ["1209環境", "遊戯王 1209 デッキ", "ゼンマイ", "海皇水精鱗", "暗黒界", "1209 format"],
  });
}

export default async function FormatPage({
  params,
}: {
  params: Promise<{ lang: string; formatId: string }>;
}) {
  const { lang, formatId } = await params;
  if (!isValidLocale(lang) || (formatId !== "1103" && formatId !== "1209")) {
    notFound();
  }

  const format = getFormatData(formatId);
  const otherFormatId = formatId === "1103" ? "1209" : "1103";
  const t = UI_STRINGS[lang];
  const faqs = FORMAT_FAQS[formatId][lang];
  const collectionJsonLd = buildFormatCollectionJsonLd(format, lang);
  const faqJsonLd = buildFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: t.nav.home, url: buildLocalizedUrl(lang, "/") },
    { name: format.title[lang], url: buildLocalizedUrl(lang, `/formats/${formatId}`) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
        {/* Semantic Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link href={`/${lang}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
            {t.nav.home}
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {format.title[lang]}
          </span>
        </nav>
      {/* Header Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-6 sm:p-10 text-white shadow-sm">
        <img
          src={formatId === "1103" ? EGYPT_IMG.sphinx : EGYPT_IMG.philae}
          alt={format.title[lang]}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                formatId === "1103"
                  ? "bg-amber-500/25 text-amber-200 border border-amber-400/40"
                  : "bg-cyan-500/25 text-cyan-200 border border-cyan-400/40"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              OCG {formatId} GATEBALL FORMAT
            </span>

            {/* Quick Switch between 1103 and 1209 */}
            <div className="flex items-center gap-2 text-xs font-bold">
              <Link
                href={`/${lang}/formats/1103`}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  formatId === "1103"
                    ? "bg-amber-500 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                1103
              </Link>
              <Link
                href={`/${lang}/formats/1209`}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  formatId === "1209"
                    ? "bg-cyan-600 text-white"
                    : "bg-white/10 text-slate-200 hover:bg-white/20"
                }`}
              >
                1209
              </Link>
            </div>
          </div>

          <h1 className="mt-4 text-2xl sm:text-4xl font-black tracking-tight text-white">
            {format.title[lang]}
          </h1>
          <p className="mt-2 text-sm sm:text-base font-semibold text-amber-300">
            {format.subtitle[lang]}
          </p>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-200">
            {format.heroDescription[lang]}
          </p>

          <div className="mt-5">
            <Link
              href={`/${lang}/formats/${otherFormatId}`}
              className="text-xs font-bold text-slate-300 hover:text-white underline underline-offset-4"
            >
              → {otherFormatId === "1209" ? "1209 Format" : "1103 Format"}
            </Link>
          </div>
        </div>
      </header>

      <FormatHubClient locale={lang} format={format} />

      {/* SEO FAQ Section (matches FAQPage JSON-LD) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
          <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          {lang === "jp"
            ? `${formatId}環境 よくある質問（FAQ）`
            : lang === "ch"
            ? `${formatId}环境 常见问题（FAQ）`
            : lang === "kr"
            ? `${formatId} 환경 자주 묻는 질문 (FAQ)`
            : lang === "es"
            ? `Preguntas Frecuentes del Formato ${formatId} (FAQ)`
            : `${formatId} Format Frequently Asked Questions (FAQ)`}
        </h2>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {faqs.map((item, idx) => (
            <details key={idx} className="group py-4" open={idx === 0}>
              <summary className="cursor-pointer list-none font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between gap-2">
                <span>Q. {item.q}</span>
                <span className="text-indigo-500 text-xs group-open:rotate-180 transition-transform">
                  ▼
                </span>
              </summary>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
      </div>
    </>
  );
}
