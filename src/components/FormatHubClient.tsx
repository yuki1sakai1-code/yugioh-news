"use client";

import { useEffect, useState, type ReactNode, useRef } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  Scale,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  User,
  X,
} from "lucide-react";
import { ARCHETYPES, OTHER_ARCHETYPE, archetypeOf } from "@/lib/deck-archetype";
import { UI_STRINGS } from "@/lib/i18n";
import { COUNTRY_NAMES, countryOf } from "@/lib/deck-country";
import { FlagIcon } from "@/components/FlagIcon";
import { buildCardShopUrl } from "@/lib/monetize";
import { MonetizeBox } from "@/components/MonetizeBox";
import { CARD_IMAGES } from "@/data/card-images";
import { CardDetailProvider, useOpenCardDetail } from "@/components/CardDetailModal";
import { DeckCardEntry, Locale, RetroDeck, RetroFormatData } from "@/types/content";

interface FormatHubClientProps {
  locale: Locale;
  format: RetroFormatData;
  otherFormat?: RetroFormatData;
}

function CardThumb({
  enName,
  label,
  boxClassName,
  imgClassName,
  fallbackClassName,
}: {
  enName: string;
  label: string;
  boxClassName: string;
  imgClassName: string;
  fallbackClassName: string;
}) {
  const openCard = useOpenCardDetail();
  const img = CARD_IMAGES[enName];
  return (
    <button
      type="button"
      onClick={() => openCard({ en: enName, label })}
      title={label}
      aria-label={label}
      className={`cursor-zoom-in text-left transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-indigo-500 ${boxClassName}`}
    >
      {img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={img}
          alt={label}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={imgClassName}
        />
      ) : (
        <div className={fallbackClassName}>{label}</div>
      )}
    </button>
  );
}

function CardListSection({
  title,
  cards,
  locale,
  badgeClass,
}: {
  title: string;
  cards: DeckCardEntry[];
  locale: Locale;
  badgeClass: string;
}) {
  const total = cards.reduce((sum, c) => sum + c.count, 0);
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${badgeClass}`}>{title}</span>
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{total}</span>
      </div>
      {cards.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 dark:border-slate-700 px-3 py-4 text-center text-xs text-slate-400">
          0 (None)
        </div>
      ) : (
        <ul className="space-y-1.5 text-xs sm:text-sm">
          {cards.map((card, idx) => {
            const shop = buildCardShopUrl(card.name, locale);
            const label = card.name[locale] || card.name.en;
            return (
              <li
                key={idx}
                className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg bg-white dark:bg-slate-950/70 px-2.5 py-1.5 border border-slate-100 dark:border-slate-800/80"
              >
                <span className="flex min-w-0 flex-1 basis-40 items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                  {CARD_IMAGES[card.name.en] && (
                    <CardThumb
                      enName={card.name.en}
                      label={label}
                      boxClassName="block shrink-0"
                      imgClassName="h-8 w-8 rounded border border-slate-200 dark:border-slate-700 object-cover"
                      fallbackClassName="hidden"
                    />
                  )}
                  <span className="min-w-0 break-words">{label}</span>
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={shop.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="rounded border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 text-[10px] font-bold text-slate-500 hover:border-indigo-400 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 transition-colors"
                    title={shop.label}
                  >
                    {shop.label}
                  </a>
                  <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                    ×{card.count}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function DeckAccordion({
  title,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
          {icon}
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-4">
          {children}
        </div>
      )}
    </div>
  );
}

function deckGroups(deck: RetroDeck) {
  return [
    {
      title: "main",
      cards: [
        ...deck.deckList.monsters,
        ...deck.deckList.spells,
        ...deck.deckList.traps,
      ],
    },
    { title: "extra", cards: deck.deckList.extra },
    { title: "side", cards: deck.deckList.side },
  ];
}

function deckAllCards(deck: RetroDeck): DeckCardEntry[] {
  return deckGroups(deck).flatMap((g) => g.cards);
}

function CompareGallery({
  deck,
  locale,
  groupTitle,
}: {
  deck: RetroDeck;
  locale: Locale;
  groupTitle: (key: "main" | "extra" | "side") => string;
}) {
  return (
    <div className="space-y-3">
      {deckGroups(deck).map((group) => {
        const copies = group.cards.flatMap((card) =>
          Array.from({ length: card.count }, () => card)
        );
        if (copies.length === 0) return null;
        return (
          <div key={group.title}>
            <div className="mb-1.5 text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
              {groupTitle(group.title as "main" | "extra" | "side")} ({copies.length})
            </div>
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
              {copies.map((card, idx) => {
                const label = card.name[locale] || card.name.en;
                return (
                  <CardThumb
                    key={idx}
                    enName={card.name.en}
                    label={label}
                    boxClassName="group relative block w-full overflow-hidden rounded-[3px] border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950"
                    imgClassName="block aspect-[5/7] w-full object-cover transition-[filter] duration-200 group-hover:brightness-110"
                    fallbackClassName="flex aspect-[5/7] w-full items-center justify-center bg-slate-100 p-1 text-center text-[8px] font-semibold leading-tight text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const COMPARE_STORAGE_KEY = "duel-compare-decks";

export function FormatHubClient({ locale, format, otherFormat }: FormatHubClientProps) {
  const t = UI_STRINGS[locale];
  const hasTcg = format.decks.some((d) => d.region === "tcg");
  const [region, setRegion] = useState<"ocg" | "tcg">("ocg");
  const [banlistOpen, setBanlistOpen] = useState(false);
  const [deckListOpen, setDeckListOpen] = useState(false);
  const [archetypeFilter, setArchetypeFilter] = useState<string>("all");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [compareKeys, setCompareKeys] = useState<string[]>([]);

  // Restore comparison selection (survives navigation between 1103/1209 pages)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) {
        setCompareKeys(
          saved.filter((k): k is string => typeof k === "string").slice(0, 2)
        );
      }
    } catch {
      /* ignore */
    }
  }, []);

  const updateCompare = (keys: string[]) => {
    setCompareKeys(keys);
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(keys));
    } catch {
      /* ignore */
    }
  };

  // Decks eligible for comparison: current format + the other retro format
  const comparePool = [
    ...format.decks.map((d) => ({
      key: `${format.id}:${d.slug}`,
      deck: d,
      formatId: format.id as string,
    })),
    ...(otherFormat
      ? otherFormat.decks.map((d) => ({
          key: `${otherFormat.id}:${d.slug}`,
          deck: d,
          formatId: otherFormat.id as string,
        }))
      : []),
  ];

  const compareEntries = compareKeys
    .map((k) => comparePool.find((e) => e.key === k))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  // Scroll to the comparison panel right after the user picks a second deck
  const scrollToCompareRef = useRef(false);
  useEffect(() => {
    if (scrollToCompareRef.current && compareKeys.length === 2) {
      scrollToCompareRef.current = false;
      document
        .getElementById("deck-compare")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [compareKeys]);

  const toggleCompare = (key: string) => {
    if (!compareKeys.includes(key) && compareKeys.length >= 1) {
      scrollToCompareRef.current = true;
    }
    updateCompare(
      compareKeys.includes(key)
        ? compareKeys.filter((k) => k !== key)
        : compareKeys.length >= 2
        ? [compareKeys[1], key]
        : [...compareKeys, key]
    );
  };

  const regionDecks = format.decks.filter(
    (d) => (d.region || "ocg") === (hasTcg ? region : "ocg")
  );

  const switchRegion = (next: "ocg" | "tcg") => {
    setRegion(next);
    setSelectedSlug(null);
    setArchetypeFilter("all");
  };

  const activeDeck = selectedSlug
    ? regionDecks.find((d) => d.slug === selectedSlug) || null
    : null;

  // Archetype filter chips (only archetypes present in this region)
  const archetypeCounts = new Map<string, number>();
  regionDecks.forEach((d) => {
    const id = archetypeOf(d).id;
    archetypeCounts.set(id, (archetypeCounts.get(id) || 0) + 1);
  });
  const archetypeOptions = [...ARCHETYPES, OTHER_ARCHETYPE].filter((a) => archetypeCounts.has(a.id));
  const filteredDecks =
    archetypeFilter === "all"
      ? regionDecks
      : regionDecks.filter((d) => archetypeOf(d).id === archetypeFilter);

  // null selection = show every (filtered) deck in the region; a slug shows only that deck
  const detailDecks = activeDeck ? [activeDeck] : filteredDecks;

  const compareDecks = compareEntries.map((e) => e.deck);

  const sharedCards =
    compareDecks.length === 2
      ? (() => {
          const a = new Map(deckAllCards(compareDecks[0]).map((c) => [c.name.en, c]));
          const bNames = new Set(deckAllCards(compareDecks[1]).map((c) => c.name.en));
          return [...a.values()].filter((c) => bNames.has(c.name.en));
        })()
      : [];

  // TCG（海外）デッキは英語圏のデッキ名をそのまま表示する
  const deckName = (deck: RetroDeck) =>
    deck.region === "tcg" ? deck.name.en : deck.name[locale] || deck.name.en;

  const ratingStyle = (rating: "Favored" | "Even" | "Unfavored") => {
    if (rating === "Favored")
      return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30";
    if (rating === "Unfavored")
      return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30";
    return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30";
  };

  const ratingLabel = (rating: "Favored" | "Even" | "Unfavored") => {
    if (locale === "jp") {
      return rating === "Favored" ? "有利" : rating === "Unfavored" ? "微不利" : "五分";
    }
    if (locale === "ch") {
      return rating === "Favored" ? "优势" : rating === "Unfavored" ? "劣势" : "均势";
    }
    if (locale === "kr") {
      return rating === "Favored" ? "유리" : rating === "Unfavored" ? "불리" : "백중세";
    }
    if (locale === "es") {
      return rating === "Favored" ? "Favorable" : rating === "Unfavored" ? "Desfavorable" : "Parejo";
    }
    return rating;
  };

  return (
    <CardDetailProvider locale={locale}>
    <div className="space-y-12">
      {/* Meta Highlights + Banlist Snapshot */}
      <section className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <span>{format.effectiveDate[locale]}</span>
          </div>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-sm text-slate-700 dark:text-slate-300 md:grid-cols-2">
            {format.metaHighlights[locale].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
          <button
            type="button"
            onClick={() => setBanlistOpen((v) => !v)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 p-6 text-left"
            aria-expanded={banlistOpen}
          >
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <Shield className="h-4 w-4 text-rose-500" />
              <span>{t.banlistSnapshot}</span>
              <span className="font-mono text-xs font-semibold text-slate-400">
                ({format.banlistNotes.forbidden.length + format.banlistNotes.limited.length + format.banlistNotes.semiLimited.length})
              </span>
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${banlistOpen ? "rotate-180" : ""}`}
            />
          </button>

          {banlistOpen && (
          <div className="space-y-5 px-6 pb-6 text-xs">
            {(
              [
                {
                  key: "forbidden",
                  label: t.forbidden,
                  labelClass: "text-rose-600 dark:text-rose-400",
                  chipClass: "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300",
                  cards: format.banlistNotes.forbidden,
                },
                {
                  key: "limited",
                  label: t.limited,
                  labelClass: "text-amber-600 dark:text-amber-400",
                  chipClass: "bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300",
                  cards: format.banlistNotes.limited,
                },
                {
                  key: "semiLimited",
                  label: t.semiLimited,
                  labelClass: "text-sky-600 dark:text-sky-400",
                  chipClass: "bg-sky-50 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300",
                  cards: format.banlistNotes.semiLimited,
                },
              ] as const
            ).map((group) => (
              <div key={group.key}>
                <div className={`mb-1.5 font-bold ${group.labelClass}`}>
                  {group.label}{" "}
                  <span className="font-mono opacity-70">({group.cards.length})</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.cards.map((c, i) => (
                    <span
                      key={i}
                      className={`rounded-md px-2 py-0.5 text-[11px] sm:text-xs font-semibold ${group.chipClass}`}
                    >
                      {c[locale] || c.en}
                    </span>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-7 lg:grid-cols-9">
                  {group.cards.map((c, i) => {
                    const label = c[locale] || c.en;
                    return (
                      <CardThumb
                        key={`ban-${group.key}-${i}`}
                        enName={c.en}
                        label={label}
                        boxClassName="group relative block w-full overflow-hidden rounded-[3px] border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950"
                        imgClassName="block aspect-[5/7] w-full object-cover transition-[filter] duration-200 group-hover:brightness-110"
                        fallbackClassName="flex aspect-[5/7] w-full items-center justify-center bg-slate-100 p-1 text-center text-[8px] font-semibold leading-tight text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Interactive Tier Deck Selector */}
      <section aria-labelledby="decks-heading">
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h2
            id="decks-heading"
            className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            {t.deckListTitle}
          </h2>
          <span className="ml-auto hidden animate-glow rounded-full border border-emerald-300/70 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 sm:inline-block">
            {t.compareFeatureNote.split("⚖").map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-300">
                    ⚖
                  </span>
                )}
              </span>
            ))}
          </span>
        </div>

        {hasTcg && (
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1 text-xs font-extrabold">
              {(["ocg", "tcg"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => switchRegion(r)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition-colors ${
                    region === r
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  {r === "ocg" ? t.regionOcg : t.regionTcg}
                </button>
              ))}
            </div>
            {region === "tcg" && (
              <span className="text-[11px] leading-snug text-slate-500 dark:text-slate-400 max-w-md">
                {t.regionNote}
              </span>
            )}
          </div>
        )}

        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setDeckListOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between gap-2 px-4 py-3 text-left text-sm font-extrabold text-slate-800 dark:text-slate-100"
          aria-expanded={deckListOpen}
        >
          <span className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-500" />
            {t.deckListToggle}{" "}
            <span className="font-mono text-xs font-bold text-slate-400">
              ({filteredDecks.length}/{regionDecks.length})
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform ${deckListOpen ? "rotate-180" : ""}`}
          />
        </button>
        {deckListOpen && (
        <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-4">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {[{ id: "all", label: t.archetypeAll, n: regionDecks.length }, ...archetypeOptions.map((a) => ({ id: a.id, label: a.label[locale], n: archetypeCounts.get(a.id) || 0 }))].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setArchetypeFilter(opt.id);
                setSelectedSlug(null);
              }}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                archetypeFilter === opt.id
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400"
              }`}
            >
              {opt.label} <span className="opacity-70">{opt.n}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2.5">
          {filteredDecks.map((deck) => {
            const active = deck.slug === selectedSlug;
            const ckey = `${format.id}:${deck.slug}`;
            const inCompare = compareKeys.includes(ckey);
            return (
              <div
                key={deck.slug}
                className={`flex items-center gap-1 rounded-xl border py-1 pl-1 pr-1.5 transition-all ${
                  active
                    ? "border-indigo-600 bg-indigo-600 shadow-sm"
                    : inCompare
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedSlug((cur) => (cur === deck.slug ? null : deck.slug))
                  }
                  className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm font-bold transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-300"
                  }`}
                >
                  {(() => {
                    const cc = countryOf(deck);
                    return cc ? (
                      <span title={COUNTRY_NAMES[cc][locale]} className="inline-flex">
                        <FlagIcon code={cc} label={COUNTRY_NAMES[cc][locale]} />
                      </span>
                    ) : null;
                  })()}
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                      active
                        ? "bg-white/20 text-white"
                        : deck.tournamentResult?.placement === "優勝"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                        : deck.tournamentResult?.placement === "準優勝"
                        ? "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                        : "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300"
                    }`}
                  >
                    {deck.tournamentResult
                      ? deck.tournamentResult.placementLocalized[locale]
                      : deck.tier}
                  </span>
                  <span className="max-w-[50vw] truncate sm:max-w-[16rem] lg:max-w-none">
                    {deckName(deck)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(ckey)}
                  title={inCompare ? t.compareRemove : t.compareAdd}
                  aria-label={inCompare ? t.compareRemove : t.compareAdd}
                  className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                    inCompare
                      ? "bg-emerald-500 text-white"
                      : active
                      ? "bg-white/15 text-white/80 hover:bg-white/25"
                      : "text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300"
                  }`}
                >
                  <Scale className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
        </div>
        )}
        </div>

        <p className="mt-3 text-[11px] font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
          {t.deckViewHint}
        </p>
        <p className="mt-1.5 text-[11px] font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
          {t.compareHowTo}
        </p>

        {/* Inline Deck Comparison */}
        {compareEntries.length > 0 && (
          <div id="deck-compare" className="mt-6 scroll-mt-24 overflow-hidden rounded-2xl border border-emerald-300/70 dark:border-emerald-500/30 bg-white dark:bg-slate-900 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-200/60 dark:border-emerald-500/20 bg-emerald-50/60 dark:bg-emerald-500/5 px-5 py-3.5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <Scale className="h-4 w-4 text-emerald-500" />
                {t.compareTitle}
                <span className="text-xs font-bold text-slate-400">
                  {compareEntries.length}/2
                </span>
              </div>
              <div className="flex items-center gap-2">
                {compareEntries.map((e) => (
                  <span
                    key={e.key}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-900 dark:text-emerald-200"
                  >
                    <span className="rounded bg-emerald-600/15 px-1 font-mono text-[9px] font-extrabold">
                      {e.formatId}
                    </span>
                    {deckName(e.deck)}
                    <button
                      type="button"
                      onClick={() => toggleCompare(e.key)}
                      className="cursor-pointer text-emerald-500 hover:text-rose-500"
                      aria-label={t.compareRemove}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
                {compareEntries.length < 2 && (
                  <span className="text-[11px] font-semibold text-slate-400">
                    {t.compareNeedTwo}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => updateCompare([])}
                  className="cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-bold text-slate-500 dark:text-slate-400 hover:border-rose-300 hover:text-rose-500"
                >
                  {t.compareClear}
                </button>
              </div>
            </div>

            {compareEntries.length === 2 ? (
              <div className="p-5">
                <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0">
                  {compareDecks.map((deck, i) => {
                    const entry = compareEntries[i];
                    return (
                      <div
                        key={entry.key}
                        className="w-[82vw] shrink-0 snap-start overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 sm:w-[70vw] lg:w-auto"
                      >
                        <div className={`h-1.5 w-full bg-gradient-to-r ${deck.accentColor}`} />
                        <div className="p-4 sm:p-5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-slate-900 dark:bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white dark:text-slate-900">
                              {entry.formatId}
                            </span>
                            {deck.tournamentResult && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900 dark:text-amber-300">
                                <Trophy className="h-3 w-3" />
                                {deck.tournamentResult.placementLocalized[locale]}
                              </span>
                            )}
                            <span className="rounded-full bg-indigo-100 dark:bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-800 dark:text-indigo-300">
                              {deck.tier}
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
                            {deckName(deck)}
                          </h4>
                          {deck.tournamentResult && (
                            <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {deck.tournamentResult.tournamentName} ({deck.tournamentResult.date}) —{" "}
                              {deck.tournamentResult.pilot}
                            </p>
                          )}
                          <div className="mt-4">
                            <CompareGallery
                              deck={deck}
                              locale={locale}
                              groupTitle={(key) =>
                                key === "main" ? t.mainDeck : key === "extra" ? t.extraDeck : t.sideDeck
                              }
                            />
                          </div>
                          <div className="mt-4">
                          <DeckAccordion title={t.textDecklistTitle} icon={<Layers className="h-4 w-4 text-indigo-500" />}>
                          <div className="grid gap-3">
                            <CardListSection
                              title={t.monsters}
                              cards={deck.deckList.monsters}
                              locale={locale}
                              badgeClass="bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300"
                            />
                            <CardListSection
                              title={t.spells}
                              cards={deck.deckList.spells}
                              locale={locale}
                              badgeClass="bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300"
                            />
                            <CardListSection
                              title={t.traps}
                              cards={deck.deckList.traps}
                              locale={locale}
                              badgeClass="bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-500/20 dark:text-fuchsia-300"
                            />
                            <CardListSection
                              title={t.extraDeck}
                              cards={deck.deckList.extra}
                              locale={locale}
                              badgeClass="bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-300"
                            />
                            <CardListSection
                              title={t.sideDeck}
                              cards={deck.deckList.side}
                              locale={locale}
                              badgeClass="bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                            />
                          </div>
                          </DeckAccordion>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {sharedCards.length > 0 && (
                  <div className="mt-5 rounded-xl border border-emerald-200/70 dark:border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-500/5 p-4">
                    <div className="mb-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                      {t.sharedCards} ({sharedCards.length})
                    </div>
                    <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-10">
                      {sharedCards.map((card) => {
                        const label = card.name[locale] || card.name.en;
                        return (
                          <CardThumb
                            key={card.name.en}
                            enName={card.name.en}
                            label={label}
                            boxClassName="block w-full overflow-hidden rounded-[3px] border border-emerald-200/60 bg-white dark:border-emerald-500/20 dark:bg-slate-950"
                            imgClassName="block aspect-[5/7] w-full object-cover"
                            fallbackClassName="flex aspect-[5/7] w-full items-center justify-center bg-slate-100 p-1 text-center text-[8px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                          />
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="px-5 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.compareHint}
              </p>
            )}
          </div>
        )}

        {/* Deck Detail Cards */}
        <div className="mt-6 space-y-6">
          {detailDecks.map((deck) => {
            const activeDeck = deck;
            const singleDeck = detailDecks.length === 1;
            return (
          <div
            key={deck.slug}
            className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
          >
            <div className={`h-2 w-full bg-gradient-to-r ${activeDeck.accentColor}`} />
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeDeck.tournamentResult && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-500/20 px-3 py-0.5 text-xs font-extrabold text-amber-900 dark:text-amber-300">
                      <Trophy className="h-3 w-3" />
                      {activeDeck.tournamentResult.placementLocalized[locale]}
                    </span>
                  )}
                  <span className="rounded-full bg-indigo-100 dark:bg-indigo-500/20 px-3 py-0.5 text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
                    {activeDeck.tier}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Difficulty: {"●".repeat(activeDeck.difficulty)}
                    {"○".repeat(5 - activeDeck.difficulty)}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(`${format.id}:${activeDeck.slug}`)}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-extrabold transition-colors ${
                      compareKeys.includes(`${format.id}:${activeDeck.slug}`)
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300"
                    }`}
                  >
                    <Scale className="h-3.5 w-3.5" />
                    {compareKeys.includes(`${format.id}:${activeDeck.slug}`) ? t.compareRemove : t.compareAdd}
                  </button>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {deckName(activeDeck)}
                </h3>
                <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  {activeDeck.tagline[locale]}
                </p>

                {/* Verified Tournament Provenance Bar */}
                {activeDeck.tournamentResult && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200/80 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 px-4 py-3 text-xs">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-700 dark:text-slate-200">
                      <span className="font-extrabold text-amber-900 dark:text-amber-300">
                        {activeDeck.tournamentResult.tournamentName} ({activeDeck.tournamentResult.date})
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <User className="h-3.5 w-3.5 text-slate-500" />
                        {activeDeck.tournamentResult.pilot}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-slate-400">
                        Main {activeDeck.tournamentResult.mainCount} / Extra{" "}
                        {activeDeck.tournamentResult.extraCount} / Side{" "}
                        {activeDeck.tournamentResult.sideCount}
                      </span>
                    </div>
                    <a
                      href={activeDeck.tournamentResult.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-indigo-700 dark:text-indigo-300 hover:underline"
                    >
                      Source
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

              </div>

              {/* Card Gallery (cards only) */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <Layers className="h-4 w-4 text-indigo-500" />
                  {t.cardGalleryTitle}
                </h4>
                <div className="space-y-4">
                  {(
                    [
                      {
                        title: t.mainDeck,
                        cards: [
                          ...activeDeck.deckList.monsters,
                          ...activeDeck.deckList.spells,
                          ...activeDeck.deckList.traps,
                        ],
                      },
                      { title: t.extraDeck, cards: activeDeck.deckList.extra },
                      { title: t.sideDeck, cards: activeDeck.deckList.side },
                    ] as { title: string; cards: DeckCardEntry[] }[]
                  ).map((group) => {
                    const copies = group.cards.flatMap((card) =>
                      Array.from({ length: card.count }, () => card)
                    );
                    if (copies.length === 0) return null;
                    return (
                      <div key={group.title}>
                        <div className="mb-2 text-xs font-extrabold text-slate-500 dark:text-slate-400">
                          {group.title} ({copies.length})
                        </div>
                        <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-10">
                          {copies.map((card, idx) => {
                            const label = card.name[locale] || card.name.en;
                            return (
                              <CardThumb
                                key={`${group.title}-${idx}`}
                                enName={card.name.en}
                                label={label}
                                boxClassName="group relative block w-full overflow-hidden rounded-[3px] border border-slate-200 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-950"
                                imgClassName="block aspect-[5/7] w-full object-cover transition-[filter] duration-200 group-hover:brightness-110"
                                fallbackClassName="flex aspect-[5/7] w-full items-center justify-center bg-slate-100 p-1.5 text-center text-[10px] font-semibold leading-tight text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Decklist Grid (text) — collapsed by default */}
              <DeckAccordion title={t.textDecklistTitle} icon={<Layers className="h-4 w-4 text-indigo-500" />}>
              <div className="grid gap-4 md:grid-cols-2">
                <CardListSection
                  title={t.monsters}
                  cards={activeDeck.deckList.monsters}
                  locale={locale}
                  badgeClass="bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-300"
                />
                <CardListSection
                  title={t.spells}
                  cards={activeDeck.deckList.spells}
                  locale={locale}
                  badgeClass="bg-emerald-100 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-300"
                />
                <CardListSection
                  title={t.traps}
                  cards={activeDeck.deckList.traps}
                  locale={locale}
                  badgeClass="bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-500/20 dark:text-fuchsia-300"
                />
                <CardListSection
                  title={t.extraDeck}
                  cards={activeDeck.deckList.extra}
                  locale={locale}
                  badgeClass="bg-indigo-100 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-300"
                />
                <CardListSection
                  title={t.sideDeck}
                  cards={activeDeck.deckList.side}
                  locale={locale}
                  badgeClass="bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200"
                />
              </div>
              </DeckAccordion>

              {/* Deck guide: overview / strengths / weaknesses / combos / matchups in ONE accordion */}
              <DeckAccordion
                title={t.deckAnalysisTitle}
                icon={<BookOpen className="h-4 w-4 text-indigo-500" />}
                defaultOpen={singleDeck}
              >
                <div className="space-y-6">
              {/* Overview (below the decklist) */}
              <div>
                <h5 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <BookOpen className="h-4 w-4 text-indigo-500" />
                  {t.deckOverview}
                </h5>
                <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeDeck.overview[locale]}
                </p>
              </div>

              {/* Strengths & Weaknesses */}
              <div>
                <h5 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  {t.strengths}
                </h5>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {activeDeck.strengths[locale].map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <AlertTriangle className="h-4 w-4 text-rose-500" />
                  {t.weaknesses}
                </h5>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {activeDeck.weaknesses[locale].map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              </div>

              {/* Key Combos */}
              <div>
                <h5 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <Swords className="h-4 w-4 text-indigo-500" />
                  {t.keyCombos}
                </h5>
                <div className="space-y-3">
                  {activeDeck.keyCombos.map((combo, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4"
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {combo.title[locale]}
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {combo.steps[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Matchups */}
              <div>
                <h5 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <Scale className="h-4 w-4 text-indigo-500" />
                  {t.matchups}
                </h5>
                <div className="grid gap-3 md:grid-cols-2">
                  {activeDeck.matchups.map((m, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          vs {m.opponent[locale]}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${ratingStyle(
                            m.rating
                          )}`}
                        >
                          {ratingLabel(m.rating)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {m.note[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
                </div>
              </DeckAccordion>
            </div>
          </div>
            );
          })}
        </div>
      </section>

      {/* Affiliate / Card Shop Recommendations */}
      <MonetizeBox locale={locale} />

      {/* Format Essays / Metagame Analysis */}
      <section aria-labelledby="essays-heading">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          <h2
            id="essays-heading"
            className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
          >
            {t.formatEssaysTitle}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {format.essays.map((essay) => (
            <article
              key={essay.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs"
            >
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                {essay.title[locale]}
              </h3>
              <p className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {essay.summary[locale]}
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {essay.paragraphs[locale].map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
    </CardDetailProvider>
  );
}
