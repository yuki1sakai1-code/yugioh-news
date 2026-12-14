"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bot, Globe, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { isValidLocale, LOCALE_META, LOCALES, UI_STRINGS } from "@/lib/i18n";
import { Locale } from "@/types/content";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const t = UI_STRINGS[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("dc-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("dc-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("dc-theme", "light");
    }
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
    { href: `/${locale}/formats/1103`, label: t.nav.format1103, exact: false, highlight: true },
    { href: `/${locale}/formats/1209`, label: t.nav.format1209, exact: false, highlight: true },
    { href: `/${locale}/automation`, label: t.nav.automation, exact: false, isAi: true },
  ];

  const isActive = (href: string, exact: boolean) => {
    if (href.includes("#")) return false;
    if (exact) return pathname === href;
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link href={`/${locale}`} className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-indigo-600 text-white shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              {t.siteName}
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block">
              JP · EN · CH · KR · ES Hub
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : item.highlight
                    ? "text-slate-700 hover:bg-amber-50 hover:text-amber-700 dark:text-slate-200 dark:hover:bg-amber-500/10 dark:hover:text-amber-300"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                {item.isAi && <Bot className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + Theme Toggle */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 p-0.5"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-slate-400 hidden sm:block" />
            {LOCALES.map((code) => {
              const selected = code === locale;
              return (
                <Link
                  key={code}
                  href={getSwitchedPath(code)}
                  className={`rounded-md px-2 py-1 text-xs font-bold transition-all ${
                    selected
                      ? "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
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
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {dark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {item.isAi && <Bot className="h-4 w-4 text-emerald-500" />}
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
