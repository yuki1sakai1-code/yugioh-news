import { ArrowUpRight } from "lucide-react";
import { MANUAL_AFFILIATES } from "@/data/affiliates";
import { buildShopBanners } from "@/lib/monetize";
import { Locale } from "@/types/content";

const HEADING: Record<Locale, string> = {
  jp: "おすすめ遊戯王カードショップ・BOX予約",
  ch: "推荐游戏王单卡与卡盒购买渠道",
  kr: "추천 유희왕 싱글·박스 구매처",
  es: "Tiendas recomendadas de cartas y cajas Yu-Gi-Oh!",
  en: "Recommended Yu-Gi-Oh! card shops & sealed products",
};

const DISCLOSURE: Record<Locale, string> = {
  jp: "※ このセクションにはアフィリエイト広告（PR）が含まれます。リンク経由で購入されると当サイトに報酬が入ることがありますが、価格は変わりません。",
  ch: "※ 本栏目含有联盟推广链接（PR）。通过链接购买本站可能获得佣金，您的购买价格不受影响。",
  kr: "※ 이 섹션에는 제휴 광고(PR)가 포함되어 있습니다. 링크를 통해 구매하시면 사이트에 수수료가 지급될 수 있으며 가격은 동일합니다.",
  es: "※ Esta sección contiene enlaces de afiliados (PR). Podemos recibir una comisión si compras a través de ellos, sin coste adicional para ti.",
  en: "※ This section contains affiliate links (PR). We may earn a commission if you buy through them, at no extra cost to you.",
};

export function MonetizeBox({ locale }: { locale: Locale }) {
  const manual = MANUAL_AFFILIATES.filter((a) => a.locales.includes(locale));
  const shops = [
    ...manual.map((m) => ({ ...m, monetized: true })),
    ...buildShopBanners(locale),
  ];
  const hasAffiliate = shops.some((x) => x.monetized);

  return (
    <section className="frame p-5 sm:p-7" aria-label="Sponsored">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="eyebrow">Shop &amp; Sealed{hasAffiliate ? " · PR" : ""}</div>
      </div>
      <h2 className="font-display mt-2 text-lg font-extrabold text-ink sm:text-xl">{HEADING[locale]}</h2>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shops.map((shop) => (
          <a
            key={shop.title}
            href={shop.url}
            target="_blank"
            rel={shop.monetized ? "noopener noreferrer sponsored nofollow" : "noopener noreferrer"}
            className="group flex flex-col justify-between border border-cyan/30 bg-[var(--bg)]/40 p-4 transition-colors hover:border-gold"
          >
            <div>
              <span className="inline-block border border-gold/50 bg-gold/10 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-gold">
                {shop.monetized ? shop.badge : shop.badge.replace(/^PR \/ /, "")}
              </span>
              <div className="mt-2.5 text-sm font-extrabold leading-snug text-ink group-hover:text-gold">
                {shop.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{shop.desc}</p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-gold">
              {shop.cta}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </a>
        ))}
      </div>

      {hasAffiliate && (
        <p className="mt-4 text-[11px] leading-relaxed text-muted">{DISCLOSURE[locale]}</p>
      )}
    </section>
  );
}
