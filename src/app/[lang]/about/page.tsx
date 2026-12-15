import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BookOpen, Globe, Layers, Sparkles } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { Locale } from "@/types/content";
import { PageBanner } from "@/components/PageBanner";
import { EGYPT_IMG } from "@/lib/egypt-images";

const ABOUT_COPY: Record<
  Locale,
  {
    title: string;
    lead: string;
    missionTitle: string;
    missionBody: string;
    editorialTitle: string;
    editorialBody: string;
    operatorTitle: string;
    operatorRows: [string, string][];
  }
> = {
  jp: {
    title: "運営者情報・当サイトについて",
    lead: "DUEL CHRONICLE（デュエルクロニクル）は、遊戯王OCG・マスターデュエルの最新情報と、1103環境・1209環境ゲートボールの実戦デッキ考察を、日・英・中・韓・西の5言語で発信する独立系ファンメディアです。",
    missionTitle: "サイトの目指す姿",
    missionBody:
      "従来のまとめブログにありがちな広告過多・見づらさを解消し、「3行でわかる要点まとめ」「環境影響度」「実戦CS優勝〜ベスト4構築の完全アーカイブ」を通じて、初心者から競技勢・海外デュエリストまで誰もが快適に読める情報基盤を目指しています。",
    editorialTitle: "編集方針とAI活用ポリシー",
    editorialBody:
      "公式発表・大会結果・コミュニティの公開トピックをもとに、他サイトの文章を転載・コピーすることなく、AIによる独自構成のリライト・多言語翻訳と編集部による環境考察を組み合わせて記事を制作しています。",
    operatorTitle: "サイト基本情報",
    operatorRows: [
      ["サイト名", "DUEL CHRONICLE（デュエルクロニクル）"],
      ["運営者", "DUEL CHRONICLE 編集部"],
      ["対応言語", "日本語 / English / 中文 / 한국어 / Español（5言語）"],
      ["主なコンテンツ", "遊戯王OCG・マスターデュエル最新ニュース / 1103・1209環境実戦デッキ考察"],
      ["お問い合わせ", "お問い合わせページよりご連絡ください"],
    ],
  },
  en: {
    title: "About DUEL CHRONICLE",
    lead: "DUEL CHRONICLE is an independent 5-language Yu-Gi-Oh! news and retro format portal covering OCG, Master Duel, and competitive 1103 & 1209 Gateball metagames.",
    missionTitle: "Our Mission",
    missionBody:
      "We replace cluttered news feeds with clean, structured briefings—complete with 3-point summaries, meta impact ratings, and verified Top Cut 1103/1209 tournament decklists.",
    editorialTitle: "Editorial & AI Policy",
    editorialBody:
      "All news briefings are independently rewritten from public announcements and tournament results into 5 languages (JP/EN/CH/KR/ES) without copying third-party articles.",
    operatorTitle: "Site Information",
    operatorRows: [
      ["Site Name", "DUEL CHRONICLE"],
      ["Editorial Desk", "DUEL CHRONICLE Editorial Team"],
      ["Languages", "JP / EN / CH / KR / ES"],
      ["Coverage", "OCG News, Master Duel, 1103 & 1209 Tournament Archives"],
    ],
  },
  ch: {
    title: "关于本站与运营信息",
    lead: "DUEL CHRONICLE 是面向全球决斗者的五语（日/英/中/韩/西）游戏王资讯与1103/1209复古环境研究站。",
    missionTitle: "建站理念",
    missionBody:
      "告别杂乱无章的传统搬运博客，以三行要点、环境影响评级与实战上位卡表为日本及海外玩家提供清爽高效的阅读体验。",
    editorialTitle: "编辑与AI原创原则",
    editorialBody:
      "所有资讯均基于公开官方公告与赛事战报进行完全原创重构与五语同步翻译，拒绝抄袭搬运。",
    operatorTitle: "站点信息",
    operatorRows: [
      ["站点名称", "DUEL CHRONICLE"],
      ["运营团队", "DUEL CHRONICLE 编辑部"],
      ["支持语言", "日语 / 英语 / 中文 / 韩语 / 西班牙语"],
    ],
  },
  kr: {
    title: "운영자 정보 · 사이트 소개",
    lead: "DUEL CHRONICLE은 유희왕 OCG·마스터 듀얼 최신 소식과 1103/1209 게이트볼 실전 입상 덱 고찰을 5개국어로 전하는 독립 팬 미디어입니다.",
    missionTitle: "사이트 목표",
    missionBody:
      "복잡한 블로그 대신 3줄 요약·메타 영향도·실전 CS 우승~4강 레시피로 누구나 쾌적하게 읽을 수 있는 글로벌 유희왕 포털을 지향합니다.",
    editorialTitle: "편집 및 AI 활용 원칙",
    editorialBody:
      "공개된 공식 발표와 대회 결과를 바탕으로 타 사이트 원문을 복제하지 않고 독자적인 구성과 5개국어 번역으로 기사를 제작합니다.",
    operatorTitle: "기본 정보",
    operatorRows: [
      ["사이트명", "DUEL CHRONICLE"],
      ["운영", "DUEL CHRONICLE 편집부"],
      ["지원 언어", "JP / EN / CH / KR / ES (5개국어)"],
    ],
  },
  es: {
    title: "Acerca de DUEL CHRONICLE",
    lead: "DUEL CHRONICLE es un portal independiente en 5 idiomas dedicado a las noticias de Yu-Gi-Oh! OCG, Master Duel y los formatos retro 1103 y 1209.",
    missionTitle: "Nuestra Misión",
    missionBody:
      "Ofrecer resúmenes limpios en 3 puntos, análisis competitivo y listas reales de torneos 1103 y 1209 para duelistas de todo el mundo.",
    editorialTitle: "Política Editorial e IA",
    editorialBody:
      "Reescribimos de forma original los anuncios oficiales y resultados de torneos en 5 idiomas sin copiar artículos de terceros.",
    operatorTitle: "Información del Sitio",
    operatorRows: [
      ["Sitio", "DUEL CHRONICLE"],
      ["Equipo", "Redacción DUEL CHRONICLE"],
      ["Idiomas", "JP / EN / CH / KR / ES"],
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const copy = ABOUT_COPY[lang];
  return buildPageMetadata({
    locale: lang,
    title: copy.title,
    description: copy.lead,
    pathWithoutLocale: "/about",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const copy = ABOUT_COPY[lang];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-10">
      <PageBanner src={EGYPT_IMG.osiris} />
      <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 dark:bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          DUEL CHRONICLE
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {copy.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {copy.lead}
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
            <Globe className="h-4 w-4 text-indigo-500" />
            {copy.missionTitle}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {copy.missionBody}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
            <BookOpen className="h-4 w-4 text-emerald-500" />
            {copy.editorialTitle}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {copy.editorialBody}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
          <Layers className="h-4 w-4 text-amber-500" />
          {copy.operatorTitle}
        </h2>
        <dl className="mt-4 divide-y divide-slate-100 dark:divide-slate-800 text-sm">
          {copy.operatorRows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-3">
              <dt className="font-bold text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="sm:col-span-2 text-slate-800 dark:text-slate-200">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5">
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            → Contact / お問い合わせ
          </Link>
        </div>
      </section>
    </div>
  );
}
