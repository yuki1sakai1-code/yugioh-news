"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ExternalLink, X } from "lucide-react";
import { CARD_DETAILS } from "@/data/card-details";
import { CARD_IMAGES } from "@/data/card-images";
import { UI_STRINGS } from "@/lib/i18n";
import type { Locale } from "@/types/content";

interface CardRef {
  en: string;
  label?: string;
}

const CardDetailContext = createContext<(card: CardRef) => void>(() => {});

export function useOpenCardDetail() {
  return useContext(CardDetailContext);
}

function CardDetailModal({
  card,
  locale,
  onClose,
}: {
  card: CardRef;
  locale: Locale;
  onClose: () => void;
}) {
  const t = UI_STRINGS[locale];
  const detail = CARD_DETAILS[card.en];
  const img = CARD_IMAGES[card.en];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const stats: string[] = [];
  if (detail) {
    if (detail.attribute) stats.push(detail.attribute);
    if (detail.level) stats.push(detail.level);
    if (detail.race) stats.push(detail.race);
    if (detail.atk) stats.push(`ATK ${detail.atk}`);
    if (detail.def) stats.push(`DEF ${detail.def}`);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-2 top-2 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-900/60 text-white transition-colors hover:bg-slate-900/80"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Card image */}
        <div className="shrink-0 bg-slate-100 p-4 dark:bg-slate-950 sm:w-56 sm:p-5">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={img}
              alt={detail?.jpName || card.label || card.en}
              className="mx-auto aspect-[5/7] w-full max-w-[180px] rounded-[3px] border border-slate-200 object-cover dark:border-slate-700"
            />
          ) : (
            <div className="flex aspect-[5/7] w-full max-w-[180px] mx-auto items-center justify-center rounded-[3px] border border-slate-200 bg-slate-200 p-3 text-center text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              {card.label || card.en}
            </div>
          )}
        </div>

        {/* Card info */}
        <div className="flex min-w-0 flex-1 flex-col overflow-y-auto p-5 sm:max-h-[90vh]">
          <h3 className="pr-8 text-lg font-extrabold leading-snug text-slate-900 dark:text-white">
            {card.label || card.en}
          </h3>
          {detail && (
            <>
              <div className="mt-1 space-y-0.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                <div>{detail.jpName}</div>
                {detail.ruby && (
                  <div className="text-xs font-normal text-slate-400 dark:text-slate-500">
                    {detail.ruby}
                  </div>
                )}
              </div>
              {stats.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {stats.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
              {detail.cardTypes.length + detail.effectIcons.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[...detail.cardTypes, ...detail.effectIcons].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {detail.text ? (
                <div className="mt-4">
                  <div className="mb-1.5 text-xs font-extrabold tracking-wide text-slate-400 dark:text-slate-500">
                    {t.cardDetailEffect}
                  </div>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {detail.text}
                  </p>
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-400 dark:text-slate-500">
                  {t.cardDetailNoText}
                </p>
              )}
              {detail.url && (
                <a
                  href={detail.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {t.cardDetailOfficial}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </>
          )}
          {!detail && (
            <p className="mt-3 text-sm text-slate-400 dark:text-slate-500">
              {t.cardDetailNoText}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function CardDetailProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [sel, setSel] = useState<CardRef | null>(null);
  const open = useCallback((card: CardRef) => setSel(card), []);
  const close = useCallback(() => setSel(null), []);

  return (
    <CardDetailContext.Provider value={open}>
      {children}
      {sel && <CardDetailModal card={sel} locale={locale} onClose={close} />}
    </CardDetailContext.Provider>
  );
}
