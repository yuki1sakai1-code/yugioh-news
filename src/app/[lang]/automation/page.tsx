import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Bot, CheckCircle2, Globe, Radio, Terminal, Youtube } from "lucide-react";
import { formatDate, getAutomationLogs } from "@/lib/content";
import { isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { Locale } from "@/types/content";
import { PageBanner } from "@/components/PageBanner";
import { EGYPT_IMG } from "@/lib/egypt-images";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang) || process.env.SHOW_AUTOMATION !== "true") return {};
  return buildPageMetadata({
    locale: lang,
    title:
      lang === "jp"
        ? "AI自動更新システム（RSS・YouTube・公式HP監視）"
        : lang === "ch"
        ? "AI自动更新系统（官方HP・YouTube・速报监控）"
        : lang === "kr"
        ? "AI 자동 업데이트 파이프라인 (공식 HP · 유튜브 · RSS)"
        : lang === "es"
        ? "Sistema Auto-Sync IA (Oficial HP, YouTube y RSS)"
        : "AI Auto-Sync Pipeline (Official HP, YouTube & RSS)",
    description:
      "スターライト速報・ゆくらYouTubeチャンネル・遊戯王公式HPの更新を自動検知し、AIが独自表現へリライト＆JP/EN/CH3言語で記事化する仕組み。",
    pathWithoutLocale: "/automation",
  });
}

const COPY: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    sourcesTitle: string;
    howItWorksTitle: string;
    logsTitle: string;
    setupTitle: string;
  }
> = {
  jp: {
    title: "AI自動更新パイプライン",
    subtitle:
      "スターライト速報・ゆくらの遊戯王YouTubeチャンネル・遊戯王公式HP（YU-GI-OH.jp）・遊戯王の軌跡などの更新を定期監視し、事実を抽出してAIが完全にオリジナルの表現へリライト＆日・英・中の3言語へ同時記事化します。",
    sourcesTitle: "監視対象ソース一覧",
    howItWorksTitle: "自動更新の4ステップ",
    logsTitle: "最近のAI自動更新ログ",
    setupTitle: "ローカル実行・自動デプロイ設定コマンド",
  },
  en: {
    title: "AI Auto-Update Pipeline",
    subtitle:
      "Monitors Official YU-GI-OH.jp, Yukura's Yu-Gi-Oh! YouTube channel, Starlight Sokuho RSS, and community feeds—rewriting facts into original editorial briefings in JP, EN, and CH automatically.",
    sourcesTitle: "Monitored News Sources",
    howItWorksTitle: "4-Step Automation Architecture",
    logsTitle: "Recent AI Sync Logs",
    setupTitle: "CLI & GitHub Actions Setup",
  },
  ch: {
    title: "AI 自动更新引擎",
    subtitle:
      "定时监控游戏王官方HP（YU-GI-OH.jp）、Yukura游戏王YouTube频道与主流速报RSS。自动提取核心事实，由AI以完全原创的表达改写并同步生成日/英/中三语文章。",
    sourcesTitle: "监控信息源列表",
    howItWorksTitle: "4步自动化流程",
    logsTitle: "近期 AI 自动更新日志",
    setupTitle: "本地运行与定时部署命令",
  },
  kr: {
    title: "AI 자동 업데이트 파이프라인",
    subtitle:
      "유희왕 공식 HP·유쿠라(湯蔵ちゃんねる) 유튜브·스타라이트 속보·유희왕의 궤적의 업데이트를 주기적으로 감지해 AI가 독자적인 표현으로 리라이트하고 한·일·영·중·서 5개국어로 동시 발행합니다.",
    sourcesTitle: "모니터링 대상 소스 목록",
    howItWorksTitle: "4단계 자동화 아키텍처",
    logsTitle: "최근 AI 자동 업데이트 로그",
    setupTitle: "로컬 실행 및 GitHub Actions 설정",
  },
  es: {
    title: "Flujo de Auto-Actualización con IA",
    subtitle:
      "Supervisa la web oficial de Yu-Gi-Oh!, el canal de YouTube de Yukura y feeds RSS de OCG para reescribir los hechos de forma original y publicar simultáneamente en JP, EN, CH, KR y ES.",
    sourcesTitle: "Fuentes Monitoreadas",
    howItWorksTitle: "Arquitectura Automatizada en 4 Pasos",
    logsTitle: "Registros Recientes de Sincronización IA",
    setupTitle: "Comandos CLI y GitHub Actions",
  },
};

export default async function AutomationPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang) || process.env.SHOW_AUTOMATION !== "true") notFound();

  const c = COPY[lang];
  const logs = getAutomationLogs();

  const sources = [
    {
      name: "YU-GI-OH.jp / 遊戯王OCG公式HP",
      type: "HTML / Official Feed",
      icon: Globe,
      desc: "新弾カード公開・リミットレギュレーション・公式商品リリースを最速検知",
    },
    {
      name: "ゆくら / 遊戯王YouTubeチャンネル",
      type: "YouTube Atom RSS",
      icon: Youtube,
      desc: "新着動画のタイトル・概要欄から注目トピックを抽出し、3言語の考察記事へ再構成",
    },
    {
      name: "スターライト速報 (yugioh-starlight.com)",
      type: "RSS / Atom Monitor",
      icon: Radio,
      desc: "OCG・マスターデュエル速報トレンドを検知し、丸写し禁止の独自切り口でリライト",
    },
    {
      name: "遊戯王の軌跡 (yugioh-kiseki.com)",
      type: "RSS Trend Monitor",
      icon: Bot,
      desc: "環境・考察トレンドを把握し、海外プレイヤーにも伝わる多言語解説を生成",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 space-y-10">
      <PageBanner src={EGYPT_IMG.edfu} />
      <header className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
          <Bot className="h-3.5 w-3.5" />
          GitHub Actions + Gemini / OpenAI Auto-Publisher
        </span>
        <h1 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {c.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {c.subtitle}
        </p>
      </header>

      {/* Monitored Sources */}
      <section>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
          {c.sourcesTitle}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sources.map((src) => {
            const Icon = src.icon;
            return (
              <div
                key={src.name}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">
                      {src.name}
                    </div>
                  </div>
                  <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                    {src.type}
                  </span>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {src.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Pipeline */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
          {c.howItWorksTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs sm:text-sm">
          {[
            ["01. Fetch", "2時間ごとにGitHub Actionsが公式HP・YouTube・RSSを巡回"],
            ["02. Dedupe", "data/seen-sources.json と照合し未処理の最新トピックのみ抽出"],
            ["03. AI Rewrite", "Gemini/OpenAI APIで表現を刷新し、3行要約＋JP/EN/CH同時生成"],
            ["04. Auto Deploy", "data/articles.json を自動コミット→Vercel/Cloudflareが自動ビルド"],
          ].map(([step, desc]) => (
            <div
              key={step}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-4 border border-slate-200/70 dark:border-slate-700/70"
            >
              <div className="font-extrabold text-indigo-600 dark:text-indigo-400">{step}</div>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLI Commands */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-6 text-slate-100">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-400">
          <Terminal className="h-4 w-4" />
          {c.setupTitle}
        </div>
        <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-200">
{`# 1. .env.local に GEMINI_API_KEY（または OPENAI_API_KEY）を設定
cp .env.example .env.local

# 2. 巡回テスト（API消費なし・取得確認のみ）
npm run update:dry-run

# 3. 本番AIリライト＆3言語記事生成を実行
npm run update:news

# 4. APIキーなしで動作デモ（ダミー記事を自動生成して確認）
npm run update:demo`}
        </pre>
      </section>

      {/* Recent Logs */}
      <section>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
          {c.logsTitle}
        </h2>
        <div className="space-y-2.5">
          {logs.map((log, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {log.originalTitle}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {log.sourceName} — {log.message}
                  </div>
                </div>
              </div>
              <div className="text-xs font-mono text-slate-400 shrink-0">
                {formatDate(log.timestamp, lang)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
