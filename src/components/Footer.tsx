import Link from "next/link";
import { LOCALE_META, LOCALES, UI_STRINGS } from "@/lib/i18n";
import { Locale } from "@/types/content";

const LEGAL: Record<Locale, { about: string; privacy: string; contact: string }> = {
  jp: { about: "運営者情報", privacy: "プライバシーポリシー", contact: "お問い合わせ" },
  en: { about: "About", privacy: "Privacy Policy", contact: "Contact" },
  ch: { about: "关于本站", privacy: "隐私政策", contact: "联系我们" },
  kr: { about: "운영자 정보", privacy: "개인정보처리방침", contact: "문의하기" },
  es: { about: "Acerca de", privacy: "Privacidad", contact: "Contacto" },
};

export function Footer({ locale }: { locale: Locale }) {
  const t = UI_STRINGS[locale];
  const legal = LEGAL[locale];
  const linkCls = "text-muted transition-colors hover:text-gold";

  return (
    <footer className="mt-24 border-t-2 border-gold bg-[var(--footer-bg)]">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6">
        <div className="rule-diamond mb-10">
          <i />
        </div>

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <div className="bg-gradient-to-br from-[#fff5d6] via-gold-bright to-gold bg-clip-text font-brand text-2xl font-extrabold tracking-[0.14em] text-transparent">{t.siteName}</div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{t.footerDesc}</p>
          </div>

          <div>
            <div className="eyebrow">Formats &amp; Hub</div>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <Link href={`/${locale}`} className={linkCls}>
                  {t.nav.news}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/formats/1103`} className={linkCls}>
                  {t.nav.format1103}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/formats/1209`} className={linkCls}>
                  {t.nav.format1209}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/automation`} className={linkCls}>
                  {t.nav.automation}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="eyebrow">Languages</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {LOCALES.map((code) => (
                <Link
                  key={code}
                  href={`/${code}`}
                  className={`border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                    code === locale
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-line text-muted hover:border-gold hover:text-gold"
                  }`}
                >
                  {LOCALE_META[code].shortLabel} · {LOCALE_META[code].label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-2 border-t border-line pt-6 text-xs leading-relaxed text-muted">
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-[13px] font-bold">
            <Link href={`/${locale}/about`} className={linkCls}>
              {legal.about}
            </Link>
            <Link href={`/${locale}/privacy`} className={linkCls}>
              {legal.privacy}
            </Link>
            <Link href={`/${locale}/contact`} className={linkCls}>
              {legal.contact}
            </Link>
          </div>
          <p>{t.disclaimer}</p>
          <p>
            Photo credits: Stéphane Gallay (CC BY 2.0), Timothy Tsui (CC BY-SA 2.0), Wkiller100
            (CC BY-SA 4.0) via Wikimedia Commons; Unsplash License. Images: Wikimedia Commons (public domain / CC0, The Met).
          </p>
          <p className="font-mono tracking-widest text-gold/90">© 2026 DUEL CHRONICLE</p>
        </div>
      </div>
    </footer>
  );
}
