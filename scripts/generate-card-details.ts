// Generates src/data/card-details.ts: map of English card name -> card detail
// (official OCG Japanese text when available, YGOPRODECK English text as
// fallback) for the click-to-view card popup.
// Usage: npx tsx scripts/generate-card-details.ts
import { writeFileSync } from "node:fs";
import { FORMAT_1103 } from "../src/data/format1103";
import { FORMAT_1209 } from "../src/data/format1209";

const formats = [FORMAT_1103, FORMAT_1209];

// en name -> jp name (lookup key for the official OCG DB)
const enToJp = new Map<string, string>();
const names = new Set<string>();
for (const f of formats) {
  for (const deck of f.decks) {
    for (const section of Object.values(deck.deckList)) {
      for (const card of section as any[]) {
        if (card?.name?.en) {
          names.add(card.name.en);
          if (card.name.jp && !enToJp.has(card.name.en)) {
            enToJp.set(card.name.en, card.name.jp);
          }
        }
      }
    }
  }
  for (const group of Object.values(f.banlistNotes)) {
    for (const card of group as any[]) {
      if (card?.en) {
        names.add(card.en);
        if (card.jp && !enToJp.has(card.en)) enToJp.set(card.en, card.jp);
      }
    }
  }
}

interface CardDetail {
  jpName: string;
  ruby?: string;
  attribute?: string;
  level?: string;
  race?: string;
  cardTypes: string[];
  atk?: string;
  def?: string;
  effectIcons: string[];
  text?: string;
  url?: string;
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// Loose matching: drop whitespace and all name separators (middle dots,
// dashes, periods) so "テラフォーミング" matches "テラ・フォーミング" and
// "ドラグニティ・レギオネア" matches "ドラグニティ－レギオネア".
const norm = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[・･·．.、，\-‐‑‒–—―−－]/g, "")
    .replace(/\s+/g, "")
    .trim();

function decodeHtml(s: string): string {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&times;/g, "×")
    .replace(/&amp;/g, "&");
}

function cleanText(s: string): string {
  return decodeHtml(s)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .split("\n")
    .map((l) => l.replace(/[ \t　]+/g, " ").trim())
    .filter((l, i, arr) => l.length > 0 || (i > 0 && arr[i - 1].length > 0))
    .join("\n")
    .trim();
}

function parseRow(seg: string): CardDetail | null {
  const cnm = seg.match(/class="cnm" value='([^']*)'/);
  const nameM = seg.match(/class="card_name">\s*([\s\S]*?)\s*<\/span>/);
  if (!cnm && !nameM) return null;
  const jpName = cleanText(nameM?.[1] || cnm?.[1] || "");
  if (!jpName) return null;

  const ruby = seg.match(/class="card_ruby">([^<]*)</)?.[1]?.trim() || undefined;
  const cid = seg.match(/class="cid" value="(\d+)"/)?.[1];
  const link = seg.match(/class="link_value" value="([^"]+)"/)?.[1];
  const url = link
    ? link.startsWith("http")
      ? link
      : `https://www.db.yugioh-card.com${link.startsWith("/") ? "" : "/"}${link}`
    : cid
      ? `https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&cid=${cid}&iid=1&request_locale=ja`
      : undefined;

  const attr = seg.match(/attribute_icon_[a-z_]+\.png" alt="([^"]+)"/);
  const attribute = attr?.[1] || undefined;

  const lvl = seg.match(
    /box_card_level_rank[^>]*>[\s\S]*?alt="(?:レベル|ランク|リンク)"[\s\S]*?<span>([^<]+)<\/span>/
  );
  const level = lvl?.[1]?.trim() || undefined;

  const speciesSeg = seg.match(/card_info_species_and_other_item[\s\S]*?【([\s\S]*?)】/);
  let race: string | undefined;
  const cardTypes: string[] = [];
  if (speciesSeg) {
    const parts = speciesSeg[1]
      .replace(/<!--[\s\S]*?-->/g, "")
      .split("／")
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length) {
      race = parts[0];
      cardTypes.push(...parts.slice(1));
    }
  }
  if (!race && attribute === "魔法") cardTypes.unshift("魔法");
  if (!race && attribute === "罠") cardTypes.unshift("罠");

  const atk = seg
    .match(/atk_power[\s\S]*?<span>([^<]+)<\/span>/)?.[1]
    ?.trim()
    .replace(/^攻撃力\s*/, "");
  const defRaw = seg.match(/def_power[\s\S]*?<span>([\s\S]*?)<\/span>/)?.[1];

  const effectIcons = [...seg.matchAll(/box_card_effect[\s\S]*?alt="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((v, i, a) => a.indexOf(v) === i);

  const textSeg = seg.match(/box_card_text[^>]*>([\s\S]*?)<\/dd>/);
  const text = textSeg ? cleanText(textSeg[1]) : undefined;

  return {
    jpName,
    ruby,
    attribute,
    level,
    race,
    cardTypes,
    atk,
    def: defRaw ? cleanText(defRaw).replace(/^守備力\s*/, "") : undefined,
    effectIcons,
    text: text || undefined,
    url,
  };
}

async function searchOcg(keyword: string): Promise<CardDetail[]> {
  const out: CardDetail[] = [];
  for (let page = 1; page <= 3; page++) {
    const url =
      `https://www.db.yugioh-card.com/yugiohdb/card_search.action?request_locale=ja` +
      `&ope=1&sess=1&rp=50&mode=&sort=1&page=${page}&keyword=${encodeURIComponent(keyword)}`;
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (!res.ok) break;
    const html = await res.text();
    if (html.includes("該当データがありません")) break;
    const segs = html.split("t_row c_normal").slice(1);
    if (!segs.length) break;
    for (const seg of segs) {
      const d = parseRow(seg);
      if (d) out.push(d);
    }
    if (out.length >= 50) break;
  }
  return out;
}

function pickMatch(rows: CardDetail[], jpName: string): CardDetail | null {
  const target = norm(jpName);
  const exact = rows.find((r) => norm(r.jpName) === target);
  if (exact) return exact;
  return (
    rows.find(
      (r) => norm(r.jpName).includes(target) || target.includes(norm(r.jpName))
    ) || null
  );
}

// Candidate search keywords: the JP name plus separator/dash variants, then a
// broad prefix (first segment) for names whose official spelling differs.
function keywordsFor(jpName: string): string[] {
  const kws = [
    jpName,
    jpName.replace(/[・･·]/g, "－"),
    jpName.replace(/[‐‑‒–—―−－]/g, "-"),
    jpName.replace(/\s+/g, ""),
  ];
  const firstSeg = jpName.split(/[・･·．.、，\s　]/)[0];
  if (firstSeg && firstSeg !== jpName) kws.push(firstSeg);
  return [...new Set(kws)];
}

async function lookupOcg(enName: string): Promise<CardDetail | null> {
  const jp = enToJp.get(enName);
  if (!jp) return null;
  try {
    for (const kw of keywordsFor(jp)) {
      const rows = await searchOcg(kw);
      const m = pickMatch(rows, jp);
      if (m) return m;
      // For broad prefix keywords, also try matching against the keyword itself
      // is already covered by pickMatch on jpName.
    }
    return null;
  } catch {
    return null;
  }
}

// ---- YGOPRODECK fallback (English text) ----

// Data-side name -> canonical YGOPRODECK name (same aliases as image script).
const ALIASES: Record<string, string> = {
  "Drum Demon Ten-Ten-Tempo": "Temtempo the Percussion Djinn",
  "Barrier Tunnel to Dark World": "The Gates of Dark World",
  "Gap to the Different Dimension": "Crevice into the Different Dimension",
  'Karakuri Ninja mdl 919 "Kuikku"': 'Karakuri Ninja mdl 919 "Kuick"',
  'Karakuri Guard mdl 313 "Sanichisan"': 'Karakuri Watchdog mdl 313 "Saizan"',
  'Karakuri Supreme Shogun mdl 00 "Bureido"': 'Karakuri Steel Shogun mdl 00X "Bureido"',
  "R-Righteous Justice": "R - Righteous Justice",
  "Gemini Summon": "Gemini Summoner",
  "Imperial Tournament": "Gozen Match",
};

type YgoCard = {
  name: string;
  desc?: string;
  type?: string;
  humanReadableCardType?: string;
  race?: string;
  attribute?: string;
  level?: number;
  rank?: number;
  linkval?: number;
  atk?: number;
  def?: number;
  ygoprodeck_url?: string;
};

async function ygoSearch(query: string, param: "name" | "fname"): Promise<YgoCard[]> {
  try {
    const res = await fetch(
      `https://db.ygoprodeck.com/api/v7/cardinfo.php?${param}=${encodeURIComponent(query)}`
    );
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data || []) as YgoCard[];
  } catch {
    return [];
  }
}

async function lookupYgo(enName: string): Promise<CardDetail | null> {
  const target = ALIASES[enName] || enName;
  const yn = norm(target);
  let card: YgoCard | undefined;
  for (const param of ["name", "fname"] as const) {
    const rows = await ygoSearch(target, param);
    card = rows.find((c) => norm(c.name) === yn) || (!card ? rows[0] : undefined);
    if (card && norm(card.name) === yn) break;
  }
  if (!card) return null;
  const lvl = card.level ?? card.rank ?? card.linkval;
  const lvlLabel = card.linkval != null ? `リンク ${card.linkval}` : card.rank != null ? `ランク ${card.rank}` : card.level != null ? `レベル ${card.level}` : undefined;
  return {
    jpName: card.name,
    attribute: card.attribute,
    level: lvlLabel,
    race: card.race,
    cardTypes: [card.humanReadableCardType || card.type || ""].filter(Boolean),
    atk: card.atk != null ? String(card.atk) : undefined,
    def: card.def != null ? String(card.def) : undefined,
    effectIcons: [],
    text: card.desc || undefined,
    url: card.ygoprodeck_url,
  };
}

async function lookup(enName: string): Promise<CardDetail | null> {
  return (await lookupOcg(enName)) || (await lookupYgo(enName));
}

async function main() {
  const list = [...names];
  console.log(`Resolving details for ${list.length} unique card names...`);

  const CONCURRENCY = 4;
  const results: Record<string, CardDetail> = {};
  const unresolved: string[] = [];
  let done = 0;

  for (let i = 0; i < list.length; i += CONCURRENCY) {
    const batch = list.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (name) => {
        const detail = await lookup(name);
        if (detail) results[name] = detail;
        else unresolved.push(name);
        done++;
        if (done % 25 === 0)
          console.log(`${done}/${list.length} (${unresolved.length} unresolved)`);
      })
    );
  }

  const out = `// Auto-generated by scripts/generate-card-details.ts — do not edit by hand.
// Maps English card names to card details (official OCG text, or YGOPRODECK
// English text when the card has no OCG printing match).
export interface CardDetail {
  jpName: string;
  ruby?: string;
  attribute?: string;
  level?: string;
  race?: string;
  cardTypes: string[];
  atk?: string;
  def?: string;
  effectIcons: string[];
  text?: string;
  url?: string;
}

export const CARD_DETAILS: Record<string, CardDetail> = ${JSON.stringify(results, null, 2)};
`;

  writeFileSync(new URL("../src/data/card-details.ts", import.meta.url), out);
  console.log(
    `Wrote ${Object.keys(results).length}/${list.length} card details to src/data/card-details.ts`
  );
  if (unresolved.length) {
    console.log(`Unresolved (${unresolved.length}):`);
    for (const n of unresolved) console.log(`  - ${n} (${enToJp.get(n)})`);
  }
}

main();
