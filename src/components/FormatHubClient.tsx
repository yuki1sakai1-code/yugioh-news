"use client";

import { useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Layers,
  Shield,
  Sparkles,
  Swords,
  Trophy,
  User,
} from "lucide-react";
import { UI_STRINGS } from "@/lib/i18n";
import { buildCardShopUrl } from "@/lib/monetize";
import { MonetizeBox } from "@/components/MonetizeBox";
import { CARD_IMAGES } from "@/data/card-images";
import { DeckCardEntry, Locale, RetroFormatData } from "@/types/content";

interface FormatHubClientProps {
  locale: Locale;
  format: RetroFormatData;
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
            const img = CARD_IMAGES[card.name.en];
            return (
              <li
                key={idx}
                className="flex items-center justify-between gap-2 rounded-lg bg-white dark:bg-slate-950/70 px-2.5 py-1.5 border border-slate-100 dark:border-slate-800/80"
              >
                <span className="flex min-w-0 items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                  {img && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={img}
                      alt={card.name.en}
                      loading="lazy"
                      className="h-8 w-8 shrink-0 rounded border border-slate-200 dark:border-slate-700 object-cover"
                    />
                  )}
                  <span className="truncate">{card.name[locale] || card.name.en}</span>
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

export function FormatHubClient({ locale, format }: FormatHubClientProps) {
  const t = UI_STRINGS[locale];
  const hasTcg = format.decks.some((d) => d.region === "tcg");
  const [region, setRegion] = useState<"ocg" | "tcg">("ocg");
  const [banlistOpen, setBanlistOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState(format.decks[0]?.slug || "");

  const regionDecks = format.decks.filter(
    (d) => (d.region || "ocg") === (hasTcg ? region : "ocg")
  );

  const switchRegion = (next: "ocg" | "tcg") => {
    setRegion(next);
    const first = format.decks.find((d) => (d.region || "ocg") === next);
    if (first) setSelectedSlug(first.slug);
  };

  const activeDeck =
    regionDecks.find((d) => d.slug === selectedSlug) || regionDecks[0];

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
                    const img = CARD_IMAGES[c.en];
                    const label = c[locale] || c.en;
                    return (
                      <div
                        key={`ban-${group.key}-${i}`}
                        title={label}
                        className="group relative overflow-hidden rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                      >
                        {img ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={img}
                            alt={label}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="block aspect-[5/7] w-full object-cover transition-[filter] duration-200 group-hover:brightness-110"
                          />
                        ) : (
                          <div className="flex aspect-[5/7] w-full items-center justify-center bg-slate-100 dark:bg-slate-800 p-1 text-center text-[8px] font-semibold leading-tight text-slate-500 dark:text-slate-400">
                            {label}
                          </div>
                        )}
                      </div>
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

        <div className="flex flex-wrap gap-2.5">
          {regionDecks.map((deck) => {
            const active = deck.slug === activeDeck.slug;
            return (
              <button
                key={deck.slug}
                type="button"
                onClick={() => setSelectedSlug(deck.slug)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400"
                }`}
              >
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
                <span>{deck.name[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Deck Detail Card */}
        {activeDeck && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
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
                </div>
                <h3 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {activeDeck.name[locale]}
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
                        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 lg:grid-cols-8">
                          {copies.map((card, idx) => {
                            const img = CARD_IMAGES[card.name.en];
                            const label = card.name[locale] || card.name.en;
                            return (
                              <div
                                key={`${group.title}-${idx}`}
                                title={label}
                                className="group relative overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 shadow-xs"
                              >
                                {img ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={img}
                                    alt={label}
                                    loading="lazy"
                                    decoding="async"
                                    draggable={false}
                                    className="block aspect-[5/7] w-full object-cover transition-[filter] duration-200 group-hover:brightness-110"
                                  />
                                ) : (
                                  <div className="flex aspect-[5/7] w-full items-center justify-center bg-slate-100 dark:bg-slate-800 p-1.5 text-center text-[10px] font-semibold leading-tight text-slate-500 dark:text-slate-400">
                                    {label}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Decklist Grid */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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

              {/* Overview (below the decklist) */}
              <p className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 p-4 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {activeDeck.overview[locale]}
              </p>

              {/* Strengths & Weaknesses */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200/70 dark:border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-500/5 p-4">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    {t.strengths}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {activeDeck.strengths[locale].map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-rose-200/70 dark:border-rose-500/20 bg-rose-50/50 dark:bg-rose-500/5 p-4">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-rose-700 dark:text-rose-400">
                    <AlertTriangle className="h-4 w-4" />
                    {t.weaknesses}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    {activeDeck.weaknesses[locale].map((w, i) => (
                      <li key={i}>• {w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Key Combos */}
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <Swords className="h-4 w-4 text-indigo-500" />
                  {t.keyCombos}
                </h4>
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
                <h4 className="mb-3 text-sm font-extrabold text-slate-900 dark:text-white">
                  {t.matchups}
                </h4>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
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
          </div>
        )}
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
  );
}
