import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { Locale } from "@/types/content";
import { PageBanner } from "@/components/PageBanner";
import { EGYPT_IMG } from "@/lib/egypt-images";

const PRIVACY_COPY: Record<
  Locale,
  {
    title: string;
    updated: string;
    sections: { heading: string; body: string }[];
  }
> = {
  jp: {
    title: "プライバシーポリシー",
    updated: "最終更新日：2026年12月14日",
    sections: [
      {
        heading: "1. 広告の配信について（Google AdSense 等）",
        body: "当サイト（DUEL CHRONICLE）では、第三者配信の広告サービス（Google AdSense、A8.net、もしもアフィリエイト、Amazonアソシエイト、楽天アフィリエイト、TCGplayer等）を利用する場合があります。これらの広告配信事業者は、ユーザーの興味に応じた商品やサービスの広告を表示するため、当サイトや他サイトへのアクセスに関する情報「Cookie」（氏名・住所・メールアドレス・電話番号は含まれません）を使用することがあります。Googleによるパーソナライズ広告は、Googleの広告設定（https://adssettings.google.com/）から無効にすることができます。",
      },
      {
        heading: "2. アフィリエイトプログラムについて",
        body: "当サイトは、Amazonアソシエイト・プログラムをはじめとするアフィリエイトプログラムに参加する場合があります。また、国内外のカードショップ・通販サイトへの紹介リンク（PR・アフィリエイトリンク）を含む場合があります。リンク経由で購入された場合、当サイトに紹介料が支払われることがありますが、購入者の負担が増えることはありません。",
      },
      {
        heading: "3. アクセス解析ツールについて",
        body: "当サイトでは、サイト改善のため Google Analytics や Cloudflare Web Analytics 等のアクセス解析ツールを利用する場合があります。収集されるデータは匿名であり、個人を特定するものではありません。",
      },
      {
        heading: "4. 免責事項・著作権について",
        body: "当サイトは非公式のファンメディアであり、株式会社コナミデジタルエンタテインメント様とは一切関係ありません。掲載情報・デッキレシピ・価格リンクの正確性には細心の注意を払っておりますが、内容の完全性を保証するものではありません。著作権や肖像権に関して問題がございましたら、お問い合わせページよりご連絡ください。迅速に対応いたします。",
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last Updated: December 14, 2026",
    sections: [
      {
        heading: "1. Advertising & Cookies (Google AdSense)",
        body: "DUEL CHRONICLE uses third-party advertising services including Google AdSense and affiliate networks. Third-party vendors use cookies to serve ads based on prior visits to this or other websites. You may opt out of personalized advertising at https://adssettings.google.com/.",
      },
      {
        heading: "2. Affiliate Disclosure",
        body: "This site may participate in affiliate programs such as Amazon Associates, Rakuten, and TCGplayer. Clicking card price or product links may earn us a small commission at no extra cost to you.",
      },
      {
        heading: "3. Analytics",
        body: "We may use privacy-friendly analytics (Cloudflare Web Analytics / Google Analytics) to understand traffic and improve content. Collected metrics are anonymized.",
      },
      {
        heading: "4. Disclaimer & Copyright",
        body: "DUEL CHRONICLE is an independent fan site and is not affiliated with Konami Digital Entertainment. If you are a rights holder with any concern, please reach out via our Contact page for prompt action.",
      },
    ],
  },
  ch: {
    title: "隐私政策",
    updated: "最后更新：2026年12月14日",
    sections: [
      {
        heading: "1. 广告投放与 Cookie（Google AdSense）",
        body: "本站（DUEL CHRONICLE）使用 Google AdSense 等第三方广告服务。第三方广告商可能使用 Cookie 根据您的浏览记录展示相关广告，您可随时在 https://adssettings.google.com/ 管理或关闭个性化广告。",
      },
      {
        heading: "2. 联盟推广声明",
        body: "本站可能参与 Amazon、乐天、TCGplayer 等卡片及周边联盟推广计划，您通过本站单卡购买链接下单可能会为我们带来少量佣金，但不会增加您的任何购买成本。",
      },
      {
        heading: "3. 免责与版权声明",
        body: "本站为独立游戏王粉丝站点，与 KONAMI 无任何关联。如涉及版权或内容修正需求，请通过联系页面告知我们。",
      },
    ],
  },
  kr: {
    title: "개인정보처리방침",
    updated: "최종 수정일: 2026년 12월 14일",
    sections: [
      {
        heading: "1. 광고 게재 및 쿠키 안내 (Google AdSense)",
        body: "본 사이트(DUEL CHRONICLE)는 Google AdSense 등 제3자 광고 서비스를 이용할 수 있습니다. 맞춤형 광고는 https://adssettings.google.com/ 에서 언제든지 해제할 수 있습니다.",
      },
      {
        heading: "2. 제휴 마케팅 고지",
        body: "본 사이트는 Amazon, Rakuten, TCGplayer 등 제휴 링크를 포함할 수 있으며, 링크를 통한 구매 시 사이트 운영을 위한 소정의 수수료가 발생할 수 있습니다.",
      },
      {
        heading: "3. 면책 및 저작권 안내",
        body: "본 사이트는 비공식 팬 미디어이며 코나미 디지털 엔터테인먼트와 무관합니다. 저작권 관련 문의는 문의하기 페이지를 통해 연락해 주시면 신속히 조치하겠습니다.",
      },
    ],
  },
  es: {
    title: "Política de Privacidad",
    updated: "Última actualización: 14 de diciembre de 2026",
    sections: [
      {
        heading: "1. Publicidad y Cookies (Google AdSense)",
        body: "DUEL CHRONICLE utiliza servicios publicitarios de terceros como Google AdSense. Puedes desactivar los anuncios personalizados en cualquier momento desde https://adssettings.google.com/.",
      },
      {
        heading: "2. Divulgación de Afiliados",
        body: "Este sitio puede participar en programas de afiliados como Amazon y TCGplayer. Los enlaces de compra de cartas pueden generar una pequeña comisión sin coste adicional para ti.",
      },
      {
        heading: "3. Aviso Legal y Derechos de Autor",
        body: "DUEL CHRONICLE es un sitio independiente de fans sin afiliación con Konami Digital Entertainment. Para cualquier consulta legal o de derechos, utiliza nuestra página de Contacto.",
      },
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
  const copy = PRIVACY_COPY[lang];
  return buildPageMetadata({
    locale: lang,
    title: copy.title,
    description: copy.sections[0].body.slice(0, 140),
    pathWithoutLocale: "/privacy",
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const copy = PRIVACY_COPY[lang];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
      <PageBanner src={EGYPT_IMG.anubis} />
      <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          DUEL CHRONICLE
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {copy.title}
        </h1>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{copy.updated}</p>
      </header>

      <div className="space-y-8">
        {copy.sections.map((sec, idx) => (
          <section key={idx} className="space-y-2.5">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{sec.heading}</h2>
            <p className="text-sm sm:text-base leading-8 text-slate-700 dark:text-slate-300">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
