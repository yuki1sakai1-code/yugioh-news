export type Locale = "jp" | "en" | "ch" | "kr" | "es";

export const LOCALES: Locale[] = ["jp", "en", "ch", "kr", "es"];

export type LocalizedText = Record<Locale, string>;

export type CardNameText = {
  jp: string;
  en: string;
  ch: string;
  kr?: string;
  es?: string;
};

export type ArticleCategory =
  | "ocg-news"
  | "master-duel"
  | "banlist"
  | "tournament"
  | "product"
  | "analysis";

export type SourceType =
  | "official"
  | "starlight"
  | "yukura-youtube"
  | "kiseki"
  | "editorial";

export interface LocalizedArticleBody {
  title: string;
  excerpt: string;
  keyPoints: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  metaComment: string;
  seoKeywords: string[];
}

export interface ArticleCard {
  name: string;
  url: string;
  image?: string;
}

export interface OfficialLink {
  label: LocalizedText;
  url: string;
}

export interface NewsArticle {
  slug: string;
  publishedAt: string; // ISO date
  updatedAt?: string;
  category: ArticleCategory;
  sourceType: SourceType;
  sourceName: string;
  sourceUrl: string;
  aiRewritten: boolean;
  impactScore: 1 | 2 | 3 | 4 | 5;
  readingTimeMin: number;
  accentColor: string;
  imageUrl?: string;
  imageCredit?: string;
  featured?: boolean;
  cards?: ArticleCard[];
  cardsNote?: LocalizedText;
  officialLinks?: OfficialLink[];
  tags: string[];
  content: Record<Locale, LocalizedArticleBody>;
}

export interface DeckCardEntry {
  name: CardNameText;
  count: number;
  role?: LocalizedText;
}

export interface TournamentResultMeta {
  placement: "優勝" | "準優勝" | "ベスト4" | "ベスト8" | "ベスト16" | "ベスト32";
  placementLocalized: LocalizedText;
  tournamentName: string;
  date: string;
  pilot: string;
  sourceUrl: string;
  mainCount: number;
  extraCount: number;
  sideCount: number;
}

export interface RetroDeck {
  slug: string;
  tier: "Tier 1" | "Tier 2" | "Tier 3" | "Rogue";
  /** TCG region the list was built for. Defaults to "ocg" when omitted. */
  region?: "ocg" | "tcg";
  difficulty: 1 | 2 | 3 | 4 | 5;
  accentColor: string;
  tournamentResult?: TournamentResultMeta;
  name: LocalizedText;
  tagline: LocalizedText;
  overview: LocalizedText;
  strengths: Record<Locale, string[]>;
  weaknesses: Record<Locale, string[]>;
  keyCombos: {
    title: LocalizedText;
    steps: LocalizedText;
  }[];
  matchups: {
    opponent: LocalizedText;
    rating: "Favored" | "Even" | "Unfavored";
    note: LocalizedText;
  }[];
  deckList: {
    monsters: DeckCardEntry[];
    spells: DeckCardEntry[];
    traps: DeckCardEntry[];
    extra: DeckCardEntry[];
    side: DeckCardEntry[];
  };
}

export interface FormatEssay {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  paragraphs: Record<Locale, string[]>;
}

export interface RetroFormatData {
  id: "1103" | "1209";
  effectiveDate: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  heroDescription: LocalizedText;
  metaHighlights: Record<Locale, string[]>;
  banlistNotes: {
    forbidden: CardNameText[];
    limited: CardNameText[];
    semiLimited: CardNameText[];
  };
  decks: RetroDeck[];
  essays: FormatEssay[];
}

export interface AutomationLogEntry {
  timestamp: string;
  status: "success" | "skipped" | "demo";
  sourceName: string;
  originalTitle: string;
  generatedSlug?: string;
  message: string;
}
