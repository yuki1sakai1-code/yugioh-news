import { ExternalLink } from "lucide-react";
import type { ArticleCard, Locale, LocalizedText, OfficialLink } from "@/types/content";

const CARDS_TITLE: LocalizedText = {
  jp: "公式カードデータベースで見る",
  en: "See the cards in the official database",
  ch: "在官方卡片数据库查看",
  kr: "공식 카드 데이터베이스에서 보기",
  es: "Ver las cartas en la base de datos oficial",
};
const LINKS_TITLE: LocalizedText = {
  jp: "公式サイトのリンク",
  en: "Official links",
  ch: "官方网站链接",
  kr: "공식 사이트 링크",
  es: "Enlaces oficiales",
};
const NO_IMAGE: LocalizedText = {
  jp: "公式画像は準備中",
  en: "Official image not yet available",
  ch: "官方图片尚未公开",
  kr: "공식 이미지 준비 중",
  es: "Imagen oficial aún no disponible",
};

export function OfficialCards({
  cards,
  note,
  locale,
}: {
  cards: ArticleCard[];
  note?: LocalizedText;
  locale: Locale;
}) {
  return (
    <section className="mt-10">
      <h2 className="border-l-4 border-indigo-600 pl-3.5 text-xl font-extrabold text-slate-900 dark:text-white">
        {CARDS_TITLE[locale]}
      </h2>
      {note && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{note[locale]}</p>
      )}
      <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {cards.map((card) => (
          <li key={card.url}>
            <a href={card.url} target="_blank" rel="noopener noreferrer" className="group block">
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.name}
                  width={200}
                  height={290}
                  loading="lazy"
                  className="h-auto w-full rounded"
                />
              ) : (
                <span className="flex aspect-[200/290] w-full items-center justify-center rounded border border-dashed border-slate-300 dark:border-slate-700 p-2 text-center text-xs text-slate-500 dark:text-slate-400">
                  {NO_IMAGE[locale]}
                </span>
              )}
              <span className="mt-1.5 block text-xs leading-snug text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {card.name}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
        Card images: Konami (Official Card Database)
      </p>
    </section>
  );
}

export function OfficialLinks({ links, locale }: { links: OfficialLink[]; locale: Locale }) {
  return (
    <section className="mt-8">
      <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">{LINKS_TITLE[locale]}</h2>
      <ul className="mt-2 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-indigo-700 dark:text-indigo-300 underline underline-offset-2"
            >
              {link.label[locale]}
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
