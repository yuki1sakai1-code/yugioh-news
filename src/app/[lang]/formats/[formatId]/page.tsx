import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { FormatHubClient } from "@/components/FormatHubClient";
import { getFormatData } from "@/lib/content";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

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

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-10">
      {/* Header Banner */}
      <header className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-6 sm:p-10 text-white shadow-sm">
        <img
          src={formatId === "1103" ? "/images/format-1103.jpg" : "/images/format-1209.jpg"}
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
    </div>
  );
}
