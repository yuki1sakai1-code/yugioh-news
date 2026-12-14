import { Locale } from "@/types/content";

/**
 * マネタイズ・アフィリエイト一元管理設定
 * Cloudflare Pages の環境変数（NEXT_PUBLIC_*）またはこのファイルを編集するだけで
 * サイト全体のアフィリエイトリンク・AdSense・問い合わせ先を一括差し替えできます。
 */
export const MONETIZE_CONFIG = {
  // Google AdSense（審査通過後に ca-pub-XXXXXXXXXXXXXXXX を設定）
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",

  // AdSense 広告ユニットのスロットID（AdSense管理画面で作成した数字）
  adsenseSlotInline: process.env.NEXT_PUBLIC_ADSENSE_SLOT_INLINE || "",
  adsenseSlotArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE || "",

  // Amazon アソシエイトタグ（例: duelchronicle-22）
  amazonJpTag: process.env.NEXT_PUBLIC_AMAZON_JP_TAG || "",

  // 楽天アフィリエイトID（任意）
  rakutenAffiliateId: process.env.NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID || "",

  // TCGplayer（英語・海外向けアフィリエイト / Impact リンク等）
  tcgplayerAffiliateParam: process.env.NEXT_PUBLIC_TCGPLAYER_AFFILIATE_PARAM || "",

  // お問い合わせ（Formspree等の無料エンドポイントを設定すると静的サイトでもフォーム受信可能）
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@duel-chronicle.example.com",
};

/**
 * 1103 / 1209 デッキの各カード横に表示する「相場・購入」リンクを生成
 * JPユーザーは駿河屋/Amazon、海外ユーザーはTCGplayerへ自動振り分け
 */
export function buildCardShopUrl(cardName: { jp: string; en: string }, locale: Locale): {
  label: string;
  url: string;
} {
  if (locale === "jp") {
    const query = encodeURIComponent(`遊戯王 ${cardName.jp}`);
    const tagParam = MONETIZE_CONFIG.amazonJpTag
      ? `&tag=${encodeURIComponent(MONETIZE_CONFIG.amazonJpTag)}`
      : "";
    return {
      label: "相場",
      url: `https://www.amazon.co.jp/s?k=${query}${tagParam}`,
    };
  }

  // Global (EN / ES / KR / CH) -> TCGplayer search
  const query = encodeURIComponent(cardName.en);
  const extra = MONETIZE_CONFIG.tcgplayerAffiliateParam
    ? `&${MONETIZE_CONFIG.tcgplayerAffiliateParam}`
    : "";
  return {
    label: locale === "es" ? "Precio" : locale === "kr" ? "시세" : locale === "ch" ? "查价" : "Price",
    url: `https://www.tcgplayer.com/search/yugioh/product?productLineName=yugioh&q=${query}${extra}`,
  };
}

export function buildShopBanners(locale: Locale) {
  const tagParam = MONETIZE_CONFIG.amazonJpTag
    ? `&tag=${encodeURIComponent(MONETIZE_CONFIG.amazonJpTag)}`
    : "";

  if (locale === "jp") {
    return [
      {
        title: "Amazon 遊戯王OCG 新弾BOX・スリーブ",
        desc: "最新パック予約・デッキビルドパック・公式サプライを探す",
        cta: "Amazonで見る",
        url: `https://www.amazon.co.jp/s?k=${encodeURIComponent("遊戯王 OCG BOX")}${tagParam}`,
        badge: "PR / BOX予約",
      },
      {
        title: "駿河屋 1103・1209 ゲートボール向けシングル検索",
        desc: "絶版カード・ゲートボール必須パーツのまとめ買いに最適",
        cta: "駿河屋で探す",
        url: `https://www.suruga-ya.jp/search?category=50101&search_word=${encodeURIComponent("遊戯王")}`,
        badge: "PR / シングル",
      },
      {
        title: "楽天市場 遊戯王OCG カード・オリパ特集",
        desc: "ポイント還元でお得にBOXやデッキパーツを揃える",
        cta: "楽天で見る",
        url: `https://search.rakuten.co.jp/search/mall/${encodeURIComponent("遊戯王 OCG")}/`,
        badge: "PR / ポイント",
      },
    ];
  }

  return [
    {
      title: "TCGplayer — Buy Yu-Gi-Oh! Singles & Retro Staples",
      desc: "Compare live market prices for 1103/1209 retro cards and latest OCG/TCG releases.",
      cta: "Shop on TCGplayer",
      url: "https://www.tcgplayer.com/search/yugioh/product?productLineName=yugioh",
      badge: "PR / Singles",
    },
    {
      title: "Amazon — Yu-Gi-Oh! Booster Boxes & Sleeves",
      desc: "Official booster displays, deck boxes, and tournament-grade card sleeves.",
      cta: "View on Amazon",
      url: "https://www.amazon.com/s?k=yugioh+booster+box",
      badge: "PR / Sealed",
    },
  ];
}
