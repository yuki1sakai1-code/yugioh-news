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

  // Amazon.com アソシエイトタグ（海外向け・任意）
  amazonUsTag: process.env.NEXT_PUBLIC_AMAZON_US_TAG || "",

  // 楽天アフィリエイトID（任意）。設定すると楽天リンクが自動でアフィリエイト化される
  rakutenAffiliateId: process.env.NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID || "",

  // A8.net 駿河屋プログラムの a8mat 値（提携承認後に設定。https://px.a8.net/svt/ejp?a8mat=XXXX の XXXX 部分）
  surugayaA8Mat: process.env.NEXT_PUBLIC_A8_SURUGAYA_MAT || "",

  // TCGplayer（英語・海外向けアフィリエイト / Impact リンク等）
  tcgplayerAffiliateParam: process.env.NEXT_PUBLIC_TCGPLAYER_AFFILIATE_PARAM || "",

  // お問い合わせ（Formspree等の無料エンドポイントを設定すると静的サイトでもフォーム受信可能）
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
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

/** 楽天アフィリエイト：任意のURLをアフィリエイトリンクに包む（ID未設定なら素のURL） */
export function toRakutenAffiliate(url: string): { url: string; monetized: boolean } {
  const id = MONETIZE_CONFIG.rakutenAffiliateId;
  if (!id) return { url, monetized: false };
  const enc = encodeURIComponent(url);
  return {
    url: `https://hb.afl.rakuten.co.jp/hgc/${encodeURIComponent(id)}/?pc=${enc}&m=${enc}`,
    monetized: true,
  };
}

/** A8.net ディープリンク：提携済みプログラムの a8mat を使い、任意の商品URLへ飛ばす */
export function toA8Affiliate(a8mat: string, url: string): { url: string; monetized: boolean } {
  if (!a8mat) return { url, monetized: false };
  return {
    url: `https://px.a8.net/svt/ejp?a8mat=${encodeURIComponent(a8mat)}&a8ejpredirect=${encodeURIComponent(url)}`,
    monetized: true,
  };
}

export interface ShopBanner {
  title: string;
  desc: string;
  cta: string;
  url: string;
  badge: string;
  /** true のときだけ「PR」表記・広告注記を出す（ID未設定のリンクは広告ではない） */
  monetized: boolean;
}

export function buildShopBanners(locale: Locale): ShopBanner[] {
  const jpTag = MONETIZE_CONFIG.amazonJpTag
    ? `&tag=${encodeURIComponent(MONETIZE_CONFIG.amazonJpTag)}`
    : "";

  if (locale === "jp") {
    const suruga = toA8Affiliate(
      MONETIZE_CONFIG.surugayaA8Mat,
      `https://www.suruga-ya.jp/search?category=50101&search_word=${encodeURIComponent("遊戯王")}`
    );
    const rakuten = toRakutenAffiliate(
      `https://search.rakuten.co.jp/search/mall/${encodeURIComponent("遊戯王 OCG")}/`
    );
    return [
      {
        title: "Amazon 遊戯王OCG 新弾BOX・スリーブ",
        desc: "最新パック予約・デッキビルドパック・公式サプライを探す",
        cta: "Amazonで見る",
        url: `https://www.amazon.co.jp/s?k=${encodeURIComponent("遊戯王 OCG BOX")}${jpTag}`,
        badge: "PR / BOX予約",
        monetized: Boolean(jpTag),
      },
      {
        title: "駿河屋 1103・1209 ゲートボール向けシングル検索",
        desc: "絶版カード・ゲートボール必須パーツのまとめ買いに最適",
        cta: "駿河屋で探す",
        url: suruga.url,
        badge: "PR / シングル",
        monetized: suruga.monetized,
      },
      {
        title: "楽天市場 遊戯王OCG カード・オリパ特集",
        desc: "ポイント還元でお得にBOXやデッキパーツを揃える",
        cta: "楽天で見る",
        url: rakuten.url,
        badge: "PR / ポイント",
        monetized: rakuten.monetized,
      },
    ];
  }

  const usTag = MONETIZE_CONFIG.amazonUsTag
    ? `&tag=${encodeURIComponent(MONETIZE_CONFIG.amazonUsTag)}`
    : "";
  const tcgExtra = MONETIZE_CONFIG.tcgplayerAffiliateParam
    ? `&${MONETIZE_CONFIG.tcgplayerAffiliateParam}`
    : "";
  return [
    {
      title: "TCGplayer — Buy Yu-Gi-Oh! Singles & Retro Staples",
      desc: "Compare live market prices for 1103/1209 retro cards and latest OCG/TCG releases.",
      cta: "Shop on TCGplayer",
      url: `https://www.tcgplayer.com/search/yugioh/product?productLineName=yugioh${tcgExtra}`,
      badge: "PR / Singles",
      monetized: Boolean(tcgExtra),
    },
    {
      title: "Amazon — Yu-Gi-Oh! Booster Boxes & Sleeves",
      desc: "Official booster displays, deck boxes, and tournament-grade card sleeves.",
      cta: "View on Amazon",
      url: `https://www.amazon.com/s?k=yugioh+booster+box${usTag}`,
      badge: "PR / Sealed",
      monetized: Boolean(usTag),
    },
  ];
}
