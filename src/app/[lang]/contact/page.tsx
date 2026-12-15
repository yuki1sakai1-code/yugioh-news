import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { isValidLocale } from "@/lib/i18n";
import { MONETIZE_CONFIG } from "@/lib/monetize";
import { buildPageMetadata } from "@/lib/seo";
import { Locale } from "@/types/content";
import { PageBanner } from "@/components/PageBanner";
import { EGYPT_IMG } from "@/lib/egypt-images";

const CONTACT_COPY: Record<
  Locale,
  {
    title: string;
    lead: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submitLabel: string;
    directNote: string;
    pendingNote: string;
  }
> = {
  jp: {
    title: "お問い合わせ",
    lead: "記事内容の修正依頼、1103/1209大会レシピの掲載リクエスト、広告掲載や著作権に関するご連絡は以下のフォームまたはメールアドレスまでお送りください。",
    nameLabel: "お名前 / ハンドルネーム",
    emailLabel: "メールアドレス",
    messageLabel: "お問い合わせ内容",
    submitLabel: "送信する",
    directNote: "メールでの直接のご連絡先：",
    pendingNote: "現在、お問い合わせ窓口を準備しています。公開までしばらくお待ちください。",
  },
  en: {
    title: "Contact Us",
    lead: "For corrections, 1103/1209 tournament deck submissions, advertising inquiries, or copyright notices, please reach out below.",
    nameLabel: "Name / Handle",
    emailLabel: "Email Address",
    messageLabel: "Message",
    submitLabel: "Send Message",
    directNote: "Direct email:",
    pendingNote: "Our contact channel is being set up. Please check back soon.",
  },
  ch: {
    title: "联系我们",
    lead: "如有文章纠错、1103/1209赛事卡表投稿、商务合作或版权相关事宜，欢迎通过下方表单或邮箱联系我们。",
    nameLabel: "昵称 / 姓名",
    emailLabel: "电子邮箱",
    messageLabel: "留言内容",
    submitLabel: "发送消息",
    directNote: "联系邮箱：",
    pendingNote: "联系窗口正在准备中，请稍后再访问。",
  },
  kr: {
    title: "문의하기",
    lead: "기사 수정 요청, 1103/1209 대회 레시피 제보, 광고 및 저작권 관련 문의는 아래 양식 또는 이메일로 연락해 주세요.",
    nameLabel: "이름 / 닉네임",
    emailLabel: "이메일 주소",
    messageLabel: "문의 내용",
    submitLabel: "보내기",
    directNote: "이메일 문의:",
    pendingNote: "문의 창구를 준비 중입니다. 잠시만 기다려 주세요.",
  },
  es: {
    title: "Contacto",
    lead: "Para correcciones, envío de listas de torneos 1103/1209, publicidad o avisos de derechos de autor, contáctanos aquí.",
    nameLabel: "Nombre / Alias",
    emailLabel: "Correo electrónico",
    messageLabel: "Mensaje",
    submitLabel: "Enviar mensaje",
    directNote: "Correo directo:",
    pendingNote: "Estamos preparando el canal de contacto. Vuelve pronto.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const copy = CONTACT_COPY[lang];
  return buildPageMetadata({
    locale: lang,
    title: copy.title,
    description: copy.lead,
    pathWithoutLocale: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const copy = CONTACT_COPY[lang];
  const hasContact = Boolean(MONETIZE_CONFIG.contactFormEndpoint || MONETIZE_CONFIG.contactEmail);
  const formAction =
    MONETIZE_CONFIG.contactFormEndpoint || `mailto:${MONETIZE_CONFIG.contactEmail}`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 space-y-8">
      <PageBanner src={EGYPT_IMG.philae} />
      <header className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
          <Mail className="h-3.5 w-3.5" />
          CONTACT
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {copy.title}
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {copy.lead}
        </p>
      </header>

      {!hasContact && (
        <p className="rounded-2xl border border-gold/40 bg-white/5 p-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {copy.pendingNote}
        </p>
      )}

      {hasContact && (
      <form
        action={formAction}
        method={MONETIZE_CONFIG.contactFormEndpoint ? "POST" : "GET"}
        className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs"
      >
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300"
          >
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300"
          >
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold text-slate-700 dark:text-slate-300"
          >
            {copy.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="mt-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 transition-colors cursor-pointer"
        >
          {copy.submitLabel}
        </button>
      </form>
      )}

      {MONETIZE_CONFIG.contactEmail && (
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {copy.directNote}{" "}
        <a
          href={`mailto:${MONETIZE_CONFIG.contactEmail}`}
          className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          {MONETIZE_CONFIG.contactEmail}
        </a>
      </p>
      )}
    </div>
  );
}
