// Generates src/data/card-images.ts: map of English card name -> card image URL.
// Resolution order per card:
//   1. YGOPRODECK API (high-res TCG scans) via EN name / alias / fname
//   2. Official Konami OCG Card Database (db.yugioh-card.com) via JP name,
//      downloaded to public/images/cards/<slug>.png (for OCG-only prints)
// Usage: npx tsx scripts/generate-card-images.ts
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { FORMAT_1103 } from "../src/data/format1103";
import { FORMAT_1209 } from "../src/data/format1209";

const formats = [FORMAT_1103, FORMAT_1209];

// en name -> jp name (for the official OCG DB fallback)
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

async function main() {
const list: string[] = [...names];
console.log(`Resolving ${list.length} unique card names...`);

const norm = (s: string) => s.toLowerCase().replace(/[‐‑‒–—―-]/g, "-").replace(/\s+/g, " ").trim();
const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

// Data-side name -> canonical YGOPRODECK name, for entries whose stored EN name
// differs from the TCG printing name (OCG names, merged entries, typos).
const ALIASES: Record<string, string> = {
  // Remaining data-side names that differ from the YGOPRODECK card name
  "Drum Demon Ten-Ten-Tempo": "Temtempo the Percussion Djinn",
  "Barrier Tunnel to Dark World": "The Gates of Dark World",
  "Gap to the Different Dimension": "Crevice into the Different Dimension",
  'Karakuri Ninja mdl 919 "Kuikku"': 'Karakuri Ninja mdl 919 "Kuick"',
  'Karakuri Guard mdl 313 "Sanichisan"': 'Karakuri Watchdog mdl 313 "Saizan"',
  'Karakuri Supreme Shogun mdl 00 "Bureido"': 'Karakuri Steel Shogun mdl 00X "Bureido"',
  // TCG prints these under spaced/different names
  "R-Righteous Justice": "R - Righteous Justice",
  "Gemini Summon": "Gemini Summoner",
  "Imperial Tournament": "Gozen Match",
};

type CardInfo = {
  name: string;
  fname?: string;
  card_images?: { image_url?: string; image_url_small?: string }[];
};

async function search(query: string, param: "name" | "fname"): Promise<CardInfo[]> {
  const url = `https://db.ygoprodeck.com/api/v7/cardinfo.php?${param}=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const json = await res.json();
  return (json?.data || []) as CardInfo[];
}

function pickImg(card: CardInfo | undefined): string | null {
  return card?.card_images?.[0]?.image_url || card?.card_images?.[0]?.image_url_small || null;
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// Official Konami OCG Card Database fallback: search by JP card name
// (request_locale=ja enables Japanese keyword search), download the card
// scan PNG into public/images/cards/ and return its site path.
const cardsDir = fileURLToPath(new URL("../public/images/cards/", import.meta.url));

async function officialOcgImage(jpName: string, enName: string): Promise<string | null> {
  try {
    const searchUrl =
      `https://www.db.yugioh-card.com/yugiohdb/card_search.action?request_locale=ja` +
      `&keyword=${encodeURIComponent(jpName)}&ope=1&sess=1`;
    const html = await (await fetch(searchUrl, { headers: { "User-Agent": UA } })).text();
    const m = html.match(
      /get_image\.action\?type=1&osplang=1&cid=(\d+)&ciid=1&enc=([A-Za-z0-9_-]+)/
    );
    if (!m) return null;
    const imgUrl =
      `https://www.db.yugioh-card.com/yugiohdb/get_image.action?type=1&osplang=1` +
      `&cid=${m[1]}&ciid=1&enc=${m[2]}`;
    const res = await fetch(imgUrl, {
      headers: { "User-Agent": UA, Referer: searchUrl },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 8 || buf.readUInt32BE(0) !== 0x89504e47) return null;

    const fileName = `${slugify(enName) || slugify(jpName)}.png`;
    mkdirSync(cardsDir, { recursive: true });
    writeFileSync(join(cardsDir, fileName), buf);
    return `/images/cards/${fileName}`;
  } catch {
    return null;
  }
}

async function lookup(name: string): Promise<string | null> {
  const target = ALIASES[name] || name;
  try {
    // 1) exact `name` match
    const byName = await search(target, "name");
    const exactName = byName.find((c) => norm(c.name) === norm(target));
    if (exactName) {
      const img = pickImg(exactName);
      if (img) return img;
    }
    // 2) exact `fname` (alternate/OCG names) match
    const byFname = await search(target, "fname");
    const exactFname = byFname.find(
      (c) => c.fname && norm(c.fname) === norm(target)
    );
    if (exactFname) {
      const img = pickImg(exactFname);
      if (img) return img;
    }
    // 3) loose fname match against the original (un-aliased) name too
    if (target !== name) {
      const orig = await search(name, "fname");
      const m = orig.find((c) => c.fname && norm(c.fname) === norm(name));
      if (m) {
        const img = pickImg(m);
        if (img) return img;
      }
    }
    // 4) official OCG DB via the Japanese card name (TCG-unreleased prints)
    const jp = enToJp.get(name);
    if (jp) {
      const official = await officialOcgImage(jp, name);
      if (official) return official;
    }
    return null;
  } catch {
    return null;
  }
}

const CONCURRENCY = 4;
const results: Record<string, string> = {};
const unresolved: string[] = [];
let done = 0;
let failed = 0;

for (let i = 0; i < list.length; i += CONCURRENCY) {
  const batch = list.slice(i, i + CONCURRENCY);
  await Promise.all(
    batch.map(async (name) => {
      const img = await lookup(name);
      if (img) results[name] = img;
      else {
        failed++;
        unresolved.push(name);
      }
      done++;
      if (done % 25 === 0) console.log(`${done}/${list.length} (${failed} unresolved)`);
    })
  );
}

const out = `// Auto-generated by scripts/generate-card-images.ts — do not edit by hand.
// Maps English card names to card image URLs (YGOPRODECK or local official OCG scans).
export const CARD_IMAGES: Record<string, string> = ${JSON.stringify(results, null, 2)};
`;

writeFileSync(new URL("../src/data/card-images.ts", import.meta.url), out);
console.log(`Wrote ${Object.keys(results).length}/${list.length} card images to src/data/card-images.ts`);
if (unresolved.length) {
  console.log(`Unresolved (${unresolved.length}):`);
  for (const n of unresolved) console.log(`  - ${n}${enToJp.get(n) ? ` (${enToJp.get(n)})` : ""}`);
}
}

main();
