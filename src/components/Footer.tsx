import Link from "next/link";
import { LOCALE_META, LOCALES, UI_STRINGS } from "@/lib/i18n";
import { Locale } from "@/types/content";

export function Footer({ locale }: { locale: Locale }) {
  const t = UI_STRINGS[locale];

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              {t.siteName}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footerDesc}
            </p>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Formats & Hub
            </div>
            <ul className="mt-3 space-y-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              <li>
                <Link href={`/${locale}`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.news}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/formats/1103`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {t.nav.format1103}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/formats/1209`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {t.nav.format1209}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/automation`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {t.nav.automation}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Languages (JP / EN / CH / KR / ES)
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {LOCALES.map((code) => (
                <Link
                  key={code}
                  href={`/${code}`}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    code === locale
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400"
                  }`}
                >
                  {LOCALE_META[code].shortLabel} · {LOCALE_META[code].label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 dark:border-slate-800/80 pt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-500 space-y-2">
          <div className="flex flex-wrap gap-x-5 gap-y-1 font-semibold text-slate-600 dark:text-slate-400">
            <Link href={`/${locale}/about`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {locale === "jp" ? "運営者情報" : locale === "ch" ? "关于本站" : locale === "kr" ? "운영자 정보" : locale === "es" ? "Acerca de" : "About"}
            </Link>
            <Link href={`/${locale}/privacy`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {locale === "jp" ? "プライバシーポリシー" : locale === "ch" ? "隐私政策" : locale === "kr" ? "개인정보처리방침" : locale === "es" ? "Privacidad" : "Privacy Policy"}
            </Link>
            <Link href={`/${locale}/contact`} className="hover:text-indigo-600 dark:hover:text-indigo-400">
              {locale === "jp" ? "お問い合わせ" : locale === "ch" ? "联系我们" : locale === "kr" ? "문의하기" : locale === "es" ? "Contacto" : "Contact"}
            </Link>
          </div>
          <p>{t.disclaimer}</p>
          <p>
            Photo credits: Stéphane Gallay (CC BY 2.0), Timothy Tsui (CC BY-SA 2.0), Wkiller100
            (CC BY-SA 4.0) via Wikimedia Commons; Unsplash License.
          </p>
          <p>© {new Date().getFullYear()} DUEL CHRONICLE.</p>
        </div>
      </div>
    </footer>
  );
}
