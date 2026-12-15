"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bot, Menu, Moon, Sun, X } from "lucide-react";
import { isValidLocale, LOCALE_META, LOCALES, UI_STRINGS } from "@/lib/i18n";
import { Locale } from "@/types/content";

interface HeaderProps {
  locale: Locale;
}

/** Wedjat-eye + pyramid brand emblem */
function EyeMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <polygon points="32,4 60,54 4,54" stroke="#e8b84a" strokeWidth="2.5" fill="rgba(43, 120, 171,0.9)" />
      <polygon points="32,12 52,49 12,49" stroke="#bff4ff" strokeWidth="1" strokeDasharray="3 2" fill="none" />
      <path d="M16 34C21 26 43 26 48 34C43 41 21 41 16 34Z" stroke="#ffdf8a" strokeWidth="2" fill="rgba(240,190,82,0.15)" />
      <circle cx="32" cy="34" r="4.5" fill="#bff4ff" />
      <path d="M32 39V46L26 51" stroke="#ffdf8a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const t = UI_STRINGS[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(true);

  // Lapis night is the default (html.dark is set in layout); users can switch to papyrus and we remember it.
  useEffect(() => {
    if (localStorage.getItem("dc-theme") === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("dc-theme", next ? "dark" : "light");
  };

  // Preserve current path when switching between /jp, /en, /ch, /kr, /es
  const getSwitchedPath = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments[1] && isValidLocale(segments[1])) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}${pathname}`;
  };

  const navItems = [
    { href: `/${locale}`, label: t.nav.home, exact: true },
    { href: `/${locale}/#latest-news`, label: t.nav.news, exact: false },
    { href: `/${locale}/formats/1103`, label: t.nav.format1103, exact: false, era: "#ffa24d" },
    { href: `/${locale}/formats/1209`, label: t.nav.format1209, exact: false, era: "#8fe3ff" },
    { href: `/${locale}/automation`, label: t.nav.automation, exact: false, isAi: true },
  ];

  const isActive = (href: string, exact: boolean) => {
    if (href.includes("#")) return false;
    if (exact) return pathname === href || pathname === `${href}/`;
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gold/50 bg-[var(--header-bg)] shadow-[0_4px_24px_rgba(0,0,0,0.25)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand */}
        <Link href={`/${locale}`} className="group flex items-center gap-3">
          <EyeMark className="h-10 w-10 shrink-0 drop-shadow-[0_0_8px_rgba(255,217,112,0.5)]" />
          <span className="leading-none">
            <span className="block whitespace-nowrap bg-gradient-to-br from-[#fff5d6] via-gold-bright to-gold bg-clip-text font-brand text-[0.95rem] font-extrabold tracking-[0.1em] text-transparent sm:text-[1.25rem]">
              {t.siteName}
            </span>
            <span className="mt-1 hidden font-mono text-[10px] tracking-[0.18em] text-cyan sm:block">
              MILLENNIUM TACTICAL ARCHIVE
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] font-bold tracking-wide transition-all [clip-path:polygon(8px_0,100%_0,calc(100%-8px)_100%,0_100%)] ${
                  active
                    ? "bg-gold/20 text-gold-bright shadow-[inset_0_0_0_1px_var(--gold)]"
                    : "bg-surface-2/50 text-ink hover:bg-gold/15 hover:text-gold-bright"
                }`}
              >
                {item.era && (
                  <span
                    className="h-2 w-2 rotate-45"
                    style={{ background: item.era }}
                    aria-hidden="true"
                  />
                )}
                {item.isAi && <Bot className="h-3.5 w-3.5 text-emerald-400" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div
            className="hidden items-center border border-cyan/40 bg-surface p-0.5 sm:flex"
            role="group"
            aria-label="Language Switcher"
          >
            {LOCALES.map((code) => {
              const selected = code === locale;
              return (
                <Link
                  key={code}
                  href={getSwitchedPath(code)}
                  className={`px-2 py-1 font-mono text-[11px] font-bold tracking-wider transition-colors ${
                    selected ? "bg-gold text-[var(--ink-on-gold)]" : "text-muted hover:text-ink"
                  }`}
                  title={LOCALE_META[code].label}
                >
                  {LOCALE_META[code].shortLabel}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-cyan/40 bg-surface text-ink transition-colors hover:border-gold hover:text-gold"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-line bg-surface text-muted lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-line bg-[var(--header-bg)] px-4 py-3 lg:hidden">
          <div className="mb-2 flex gap-1 sm:hidden">
            {LOCALES.map((code) => (
              <Link
                key={code}
                href={getSwitchedPath(code)}
                onClick={() => setMobileOpen(false)}
                className={`flex-1 border px-2 py-2 text-center font-mono text-xs font-bold tracking-wider ${
                  code === locale ? "border-gold bg-gold text-[var(--ink-on-gold)]" : "border-line text-muted"
                }`}
              >
                {LOCALE_META[code].shortLabel}
              </Link>
            ))}
          </div>
          <div className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 border-b border-line/60 px-2 py-3 text-sm font-bold text-ink last:border-0 hover:text-gold"
              >
                {item.era && (
                  <span className="h-2 w-2 rotate-45" style={{ background: item.era }} aria-hidden="true" />
                )}
                {item.isAi && <Bot className="h-4 w-4 text-emerald-400" />}
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
