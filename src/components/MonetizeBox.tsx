import { ExternalLink, ShoppingBag } from "lucide-react";
import { buildShopBanners } from "@/lib/monetize";
import { Locale } from "@/types/content";

export function MonetizeBox({ locale }: { locale: Locale }) {
  const shops = buildShopBanners(locale);
  const heading =
    locale === "jp"
      ? "おすすめ遊戯王カードショップ・BOX予約（PR）"
      : locale === "ch"
      ? "推荐游戏王单卡与卡盒购买渠道（PR）"
      : locale === "kr"
      ? "추천 유희왕 싱글·박스 구매처 (PR)"
      : locale === "es"
      ? "Tiendas Recomendadas de Cartas y Cajas Yu-Gi-Oh! (PR)"
      : "Recommended Yu-Gi-Oh! Card Shops & Sealed Products (PR)";

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
        <ShoppingBag className="h-4 w-4" />
        <span>{heading}</span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shops.map((shop) => (
          <a
            key={shop.title}
            href={shop.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="group flex flex-col justify-between rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 hover:border-indigo-400 transition-colors"
          >
            <div>
              <span className="inline-block rounded bg-amber-100 dark:bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                {shop.badge}
              </span>
              <div className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {shop.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {shop.desc}
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {shop.cta}
              <ExternalLink className="h-3 w-3" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
