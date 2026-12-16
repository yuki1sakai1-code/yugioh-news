#!/usr/bin/env node
/**
 * DUEL CHRONICLE — AI Auto-Update Script
 *
 * 監視ソース（公式HP / スターライト速報 / ゆくらYouTube / 遊戯王の軌跡）の更新を検知し、
 * AI（Gemini または OpenAI）を使って完全にオリジナル表現へリライト＋JP/EN/CH/KR/ES 5言語化して
 * data/articles.json を自動更新します。
 *
 * 使い方:
 *   node scripts/auto-update.mjs            # 本番実行（GEMINI_API_KEY または OPENAI_API_KEY が必要）
 *   node scripts/auto-update.mjs --dry-run  # 巡回＆新着検知のみテスト（ファイル変更なし）
 *   node scripts/auto-update.mjs --demo     # APIキーなしでダミーAI記事生成テスト
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getSources } from "./sources.config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const ARTICLES_PATH = path.join(ROOT_DIR, "data", "articles.json");
const SEEN_PATH = path.join(ROOT_DIR, "data", "seen-sources.json");
const LOG_PATH = path.join(ROOT_DIR, "data", "automation-log.json");

// Load .env.local if present
function loadEnvFile() {
  for (const filename of [".env.local", ".env"]) {
    const filePath = path.join(ROOT_DIR, filename);
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, "utf-8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  }
}

loadEnvFile();

const isDryRun = process.argv.includes("--dry-run");
const isDemo = process.argv.includes("--demo");
const maxArticlesPerRun = Number(process.env.AUTO_UPDATE_MAX_ARTICLES || 3);

function readJson(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8");
}

function decodeXmlEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// "… 2022/4/22" や "2026年12月14日" のような日付をタイトルから拾う（無ければ null）
function dateFromText(text) {
  const m = text.match(/(20\d{2})[\/.年-]\s*(\d{1,2})[\/.月-]\s*(\d{1,2})/);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 0, 0, 0));
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function parseRssOrAtom(xmlText, limit = 5) {
  const items = [];
  const blockRegex = /<(?:item|entry)[\s>][\s\S]*?<\/(?:item|entry)>/gi;
  const blocks = xmlText.match(blockRegex) || [];

  for (const block of blocks.slice(0, limit)) {
    const titleMatch = block.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const linkHrefMatch = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
    const linkTextMatch = block.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const descMatch =
      block.match(/<(?:description|summary|media:description)[^>]*>([\s\S]*?)<\/(?:description|summary|media:description)>/i);
    const dateMatch =
      block.match(/<(?:pubDate|published|updated|dc:date)[^>]*>([\s\S]*?)<\/(?:pubDate|published|updated|dc:date)>/i);

    const title = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
    const url = (linkHrefMatch?.[1] || (linkTextMatch ? decodeXmlEntities(linkTextMatch[1]) : "")).trim();
    const summary = descMatch ? decodeXmlEntities(descMatch[1]).slice(0, 600) : "";
    const parsedDate = dateMatch ? new Date(decodeXmlEntities(dateMatch[1])) : null;
    const publishedAt =
      parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : null;

    if (title && url && url.startsWith("http")) {
      items.push({ title, url, summary, publishedAt });
    }
  }
  return items;
}

function parseYuGiOhJpHtml(html, limit = 5) {
  const items = [];
  const seen = new Set();
  const linkRegex = /<a[^>]+href=["'](\/news_detail\.php\?page=details&(?:amp;)?id=\d+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = linkRegex.exec(html)) !== null && items.length < limit) {
    const relUrl = match[1].replace(/&amp;/g, "&");
    const fullUrl = `https://yu-gi-oh.jp${relUrl}`;
    const title = decodeXmlEntities(match[2]);
    if (title.length >= 6 && !seen.has(fullUrl)) {
      seen.add(fullUrl);
      items.push({
        title,
        url: fullUrl,
        summary: title,
        publishedAt: dateFromText(title),
      });
    }
  }
  return items;
}

function parseKonamiOcgHtml(html, limit = 5) {
  const items = [];
  const seen = new Set();
  const linkRegex = /<a[^>]+href=["'](\/japan\/notice\/[^"']+|https?:\/\/www\.yugioh-card\.com\/japan\/notice\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = linkRegex.exec(html)) !== null && items.length < limit) {
    const rawHref = match[1].replace(/&amp;/g, "&");
    const fullUrl = rawHref.startsWith("http")
      ? rawHref
      : `https://www.yugioh-card.com${rawHref}`;
    const title = decodeXmlEntities(match[2]);
    if (title.length >= 6 && !seen.has(fullUrl)) {
      seen.add(fullUrl);
      items.push({
        title,
        url: fullUrl,
        summary: title,
        publishedAt: dateFromText(title),
      });
    }
  }
  return items;
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Accept: "application/rss+xml, application/atom+xml, text/html, application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "ja,en;q=0.8",
    },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return await res.text();
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

// 公式OCGカードDB (db.yugioh-card.com) からカード名で検索し、カード画像PNGを
// public/images/news/<slug>.png に保存してサイト内パスを返す。失敗時は null。
async function fetchOfficialCardImage(slug, cardQuery) {
  try {
    if (!cardQuery || typeof cardQuery !== "string") return null;
    const query = cardQuery.trim();
    if (!query || query.toLowerCase() === "null") return null;

    const searchUrl = `https://www.db.yugioh-card.com/yugiohdb/card_search.action?keyword=${encodeURIComponent(query)}&ope=1&sess=1`;
    const html = await fetchText(searchUrl);
    const m = html.match(
      /get_image\.action\?type=1&osplang=1&cid=(\d+)&ciid=1&enc=([A-Za-z0-9_-]+)/
    );
    if (!m) {
      console.warn(`[IMG] No card image found for "${query}"`);
      return null;
    }
    const imgUrl = `https://www.db.yugioh-card.com/yugiohdb/get_image.action?type=1&osplang=1&cid=${m[1]}&ciid=1&enc=${m[2]}`;
    const res = await fetch(imgUrl, {
      headers: { "User-Agent": UA, Referer: searchUrl },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    // PNGシグネチャを確認（公式DBはPNGを返す）
    if (buf.length < 8 || buf.readUInt32BE(0) !== 0x89504e47) return null;

    const dir = path.join(ROOT_DIR, "public", "images", "news");
    fs.mkdirSync(dir, { recursive: true });
    const fileName = `${slug}.png`;
    fs.writeFileSync(path.join(dir, fileName), buf);
    console.log(`[IMG] Saved official card image for "${query}" -> /images/news/${fileName}`);
    return `/images/news/${fileName}`;
  } catch (err) {
    console.warn(`[IMG] Failed to fetch card image for "${cardQuery}": ${err.message}`);
    return null;
  }
}

async function fetchSourceItems(source) {
  try {
    if (source.kind === "html-konami-ocg") {
      const html = await fetchText(source.url);
      return parseKonamiOcgHtml(html, source.maxItems);
    }

    if (source.kind === "html-yugioh-jp") {
      const html = await fetchText(source.url);
      return parseYuGiOhJpHtml(html, source.maxItems);
    }

    if (source.kind === "youtube-handle") {
      // YouTubeチャンネルページからchannel_idを抽出してAtomフィードを取得
      const html = await fetchText(source.url);
      const cidMatch = html.match(/"channelId":"(UC[a-zA-Z0-9_-]{20,})"/);
      if (!cidMatch) return [];
      const feedXml = await fetchText(
        `https://www.youtube.com/feeds/videos.xml?channel_id=${cidMatch[1]}`
      );
      return parseRssOrAtom(feedXml, source.maxItems);
    }

    // "youtube-atom" は既にフィードURLが設定済みなのでそのままRSS/Atomとして処理
    if (source.kind !== "youtube-atom" && source.kind !== "rss" && source.kind !== undefined) {
      // 未知のkindは警告のみ出してRSSとして試行
      console.warn(`[WARN] Unknown source kind "${source.kind}" for ${source.name}; trying as RSS.`);
    }

    // Standard RSS / Atom
    try {
      const xml = await fetchText(source.url);
      return parseRssOrAtom(xml, source.maxItems);
    } catch (err) {
      if (source.fallbackUrl) {
        const xml = await fetchText(source.fallbackUrl);
        return parseRssOrAtom(xml, source.maxItems);
      }
      throw err;
    }
  } catch (err) {
    console.warn(`[WARN] Failed to fetch ${source.name}: ${err.message}`);
    return [];
  }
}

function buildRewritePrompt(item, source) {
  return `あなたは世界基準の遊戯王OCG・マスターデュエル専門メディア「DUEL CHRONICLE」の編集長です。
以下の最新トピック（一次情報・ニュース見出し）をもとに、著作権を尊重しつつ「完全にオリジナルの表現・構成」でわかりやすい解説記事を作成し、日本語(jp)・英語(en)・中国語簡体字(ch)・韓国語(kr)・スペイン語(es)の5言語で出力してください。

【絶対ルール】
1. 元の文章や見出しの丸写しは禁止。事実関係のみを抽出し、独自の切り口・見やすい構造・対戦環境（OCG/MD）への影響分析を加えること。
2. 必ず以下のJSONスキーマに厳密に一致する純粋なJSONのみを出力すること（マークダウンのコードブロック不要）。

【入力ソース】
ソース名: ${source.name}
元タイトル: ${item.title}
概要: ${item.summary || "（タイトルからトピックを分析してください）"}
URL: ${item.url}

【出力JSONスキーマ】
{
  "slug": "english-kebab-case-slug-max-60-chars",
  "category": "ocg-news" | "master-duel" | "banlist" | "tournament" | "product" | "analysis",
  "impactScore": 1 | 2 | 3 | 4 | 5,
  "readingTimeMin": 3,
  "cardQuery": "記事テーマに最もふさわしい遊戯王カードの英語公式カード名（例: \"Ash Blossom & Joyous Spring\"）。確信が持てなければ null",
  "tags": ["タグ1", "タグ2", "タグ3"],
  "content": {
    "jp": {
      "title": "わかりやすくSEOに強い日本語タイトル",
      "excerpt": "120文字程度のリード文",
      "keyPoints": ["要点1", "要点2", "要点3"],
      "sections": [
        { "heading": "見出し1", "body": "本文1（200〜300文字）" },
        { "heading": "見出し2", "body": "本文2（200〜300文字）" }
      ],
      "metaComment": "環境への影響を一言でまとめた編集部コメント",
      "seoKeywords": ["遊戯王", "キーワード2", "キーワード3"]
    },
    "en": {
      "title": "Clear SEO-friendly English title",
      "excerpt": "Concise English summary",
      "keyPoints": ["Point 1", "Point 2", "Point 3"],
      "sections": [
        { "heading": "Heading 1", "body": "Body paragraph 1" },
        { "heading": "Heading 2", "body": "Body paragraph 2" }
      ],
      "metaComment": "Competitive meta takeaway",
      "seoKeywords": ["Yu-Gi-Oh", "keyword2", "keyword3"]
    },
    "ch": {
      "title": "清晰且利于SEO的中文标题",
      "excerpt": "简明中文导语",
      "keyPoints": ["要点1", "要点2", "要点3"],
      "sections": [
        { "heading": "小标题1", "body": "正文1" },
        { "heading": "小标题2", "body": "正文2" }
      ],
      "metaComment": "竞技环境简评",
      "seoKeywords": ["游戏王", "关键词2", "关键词3"]
    },
    "kr": {
      "title": "SEO에 강한 자연스러운 한국어 제목",
      "excerpt": "핵심을 요약한 한국어 리드문",
      "keyPoints": ["핵심 1", "핵심 2", "핵심 3"],
      "sections": [
        { "heading": "소제목 1", "body": "본문 1" },
        { "heading": "소제목 2", "body": "본문 2" }
      ],
      "metaComment": "환경 영향 한줄 평",
      "seoKeywords": ["유희왕", "키워드2", "키워드3"]
    },
    "es": {
      "title": "Título claro en español optimizado para SEO",
      "excerpt": "Resumen conciso en español",
      "keyPoints": ["Punto 1", "Punto 2", "Punto 3"],
      "sections": [
        { "heading": "Sección 1", "body": "Cuerpo 1" },
        { "heading": "Sección 2", "body": "Cuerpo 2" }
      ],
      "metaComment": "Comentario competitivo del meta",
      "seoKeywords": ["Yu-Gi-Oh", "palabra2", "palabra3"]
    }
  }
}`;
}

async function callAiRewrite(item, source) {
  const prompt = buildRewritePrompt(item, source);
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (geminiKey) {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.5,
        },
      }),
    });
    if (!res.ok) {
      throw new Error(`Gemini API Error ${res.status}: ${await res.text()}`);
    }
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty response from Gemini");
    return JSON.parse(text);
  }

  if (openaiKey) {
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model,
        response_format: { type: "json_object" },
        temperature: 0.5,
        messages: [
          { role: "system", content: "Return strictly valid JSON matching the user schema." },
          { role: "user", content: prompt },
        ],
      }),
    });
    if (!res.ok) {
      throw new Error(`OpenAI API Error ${res.status}: ${await res.text()}`);
    }
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) throw new Error("Empty response from OpenAI");
    return JSON.parse(text);
  }

  throw new Error(
    "GEMINI_API_KEY または OPENAI_API_KEY が設定されていません。.env.local を設定するか --demo / --dry-run を使用してください。"
  );
}

const REQUIRED_LOCALES = ["jp", "en", "ch", "kr", "es"];

// AI出力の最低限の構造を検証。欠けた言語や壊れたsectionsがある記事は保存しない
// （記事ページが article.content[lang].title で落ちるのを防ぐ）
function validateGenerated(generated) {
  if (!generated || typeof generated !== "object") {
    throw new Error("AI returned a non-object payload");
  }
  const content = generated.content;
  if (!content || typeof content !== "object") {
    throw new Error("AI output missing 'content' object");
  }
  for (const loc of REQUIRED_LOCALES) {
    const c = content[loc];
    if (
      !c ||
      typeof c.title !== "string" ||
      !c.title.trim() ||
      typeof c.excerpt !== "string" ||
      !Array.isArray(c.keyPoints) ||
      c.keyPoints.length === 0 ||
      !Array.isArray(c.sections) ||
      c.sections.length === 0 ||
      c.sections.some((s) => !s || typeof s.heading !== "string" || typeof s.body !== "string")
    ) {
      throw new Error(`AI output has incomplete/malformed content for locale "${loc}"`);
    }
  }
  return generated;
}

const ACCENT_BY_CATEGORY = {
  "ocg-news": "from-amber-500 to-orange-600",
  "master-duel": "from-indigo-500 to-blue-600",
  banlist: "from-rose-500 to-red-600",
  tournament: "from-violet-500 to-purple-600",
  product: "from-sky-500 to-cyan-600",
  analysis: "from-emerald-500 to-teal-600",
};

const IMAGE_BY_CATEGORY = {
  "ocg-news": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Book_of_the_Dead_of_Hunefer_sheet_2.jpg/1280px-Book_of_the_Dead_of_Hunefer_sheet_2.jpg",
  "master-duel": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Wedjat_eye_amulet_MET_23.10.47_EGDP017176.jpg/1280px-Wedjat_eye_amulet_MET_23.10.47_EGDP017176.jpg",
  banlist: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/BD_Weighing_of_the_Heart.jpg/1280px-BD_Weighing_of_the_Heart.jpg",
  tournament: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/David_Roberts_Aboo_Simbel.jpg/1280px-David_Roberts_Aboo_Simbel.jpg",
  product: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Temple_of_Horus_at_Edfu%2C_Edfu%2C_AG%2C_EGY_%2848022476408%29.jpg/1280px-Temple_of_Horus_at_Edfu%2C_Edfu%2C_AG%2C_EGY_%2848022476408%29.jpg",
  analysis: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Spelterini_Pyramids.jpg/1280px-Spelterini_Pyramids.jpg",
};

function sanitizeSlug(slug) {
  const base = (slug || `yugioh-news-${Date.now()}`)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return base || `yugioh-news-${Date.now()}`;
}

async function runDemo() {
  console.log("[DEMO] Running simulated AI auto-update...");
  const articles = readJson(ARTICLES_PATH, []);
  const logs = readJson(LOG_PATH, []);

  const demoSlug = `ai-demo-ocg-update-${Date.now().toString().slice(-4)}`;
  const nowIso = new Date().toISOString();

  const demoArticle = {
    slug: demoSlug,
    publishedAt: nowIso,
    category: "ocg-news",
    sourceType: "official",
    sourceName: "YU-GI-OH.jp / 公式HP (Demo)",
    sourceUrl: "https://yu-gi-oh.jp/",
    aiRewritten: true,
    impactScore: 4,
    readingTimeMin: 3,
    accentColor: ACCENT_BY_CATEGORY["ocg-news"],
    imageUrl: IMAGE_BY_CATEGORY["ocg-news"],
    featured: false,
    tags: ["AI自動生成デモ", "OCG速報", "5言語対応"],
    content: {
      jp: {
        title: "【AI自動更新デモ】公式最新トピックを独自表現へリライト＆日・英・中・韓・西5言語で即時公開",
        excerpt:
          "これは npm run update:demo によって自動生成されたテスト記事です。本番では GEMINI_API_KEY を設定するだけで公式HPやYouTube更新が自動でこのように記事化されます。",
        keyPoints: [
          "監視ソースの新着を検知し、重複チェック後にAIがオリジナル記事を生成",
          "日本語・英語・中国語・韓国語・スペイン語の5言語とSEOキーワードを1回のパイプラインで同時作成",
          "GitHub Actionsと連携することで2時間ごとの完全自動更新が可能",
        ],
        sections: [
          {
            heading: "自動リライトの仕組み",
            body: "外部サイトの表現をそのままコピーせず、事実情報のみを抽出して『3行まとめ』『環境影響コメント』『多言語翻訳』を自動付与します。",
          },
        ],
        metaComment: "自動更新パイプラインは正常に動作しています。",
        seoKeywords: ["遊戯王最新情報", "AI自動更新", "OCG速報"],
      },
      en: {
        title: "[AI Auto-Sync Demo] Automated Trilingual Yu-Gi-Oh! News Publishing Test",
        excerpt:
          "Generated via npm run update:demo. Connect GEMINI_API_KEY or OPENAI_API_KEY to automatically rewrite live official, RSS, and YouTube updates into JP/EN/CH.",
        keyPoints: [
          "Detects fresh updates from official HP, YouTube, and RSS feeds automatically",
          "Generates original JP, EN, and CH articles with SEO metadata in a single pass",
          "Integrates seamlessly with GitHub Actions for scheduled zero-touch publishing",
        ],
        sections: [
          {
            heading: "How the Pipeline Works",
            body: "Facts are distilled from public feeds and rewritten into clean, structured briefings with 3-point takeaways and competitive meta commentary.",
          },
        ],
        metaComment: "Auto-update pipeline verified successfully.",
        seoKeywords: ["Yu-Gi-Oh news", "AI publishing", "OCG updates"],
      },
      ch: {
        title: "【AI自动更新演示】官方资讯原创改写与中日英三语同步发布测试",
        excerpt:
          "本文章由 npm run update:demo 自动生成。配置 GEMINI_API_KEY 后即可全自动监控官方HP、YouTube与速报并同步发布三语资讯。",
        keyPoints: [
          "自动监测官方与主流资讯源更新并完成去重",
          "单次流水线即可同步生成日、英、中三语原创文章与SEO标签",
          "配合 GitHub Actions 可实现每两小时全自动更新与部署",
        ],
        sections: [
          {
            heading: "自动改写机制",
            body: "系统仅提取核心公开事实，结合三行要点与竞技环境简评，以完全原创的结构呈现给全球玩家。",
          },
        ],
        metaComment: "AI 自动更新流水线运行正常。",
        seoKeywords: ["游戏王最新资讯", "AI自动更新", "OCG速报"],
      },
      kr: {
        title: "[AI 자동 업데이트 데모] 공식 최신 소식 독자 리라이트 & 5개국어 즉시 발행",
        excerpt:
          "npm run update:demo로 자동 생성된 테스트 기사입니다. GEMINI_API_KEY를 설정하면 공식 HP·유튜브 업데이트가 5개국어로 자동 발행됩니다.",
        keyPoints: [
          "모니터링 소스의 신규 업데이트를 감지하고 중복 제거 후 AI가 오리지널 기사 생성",
          "한·일·영·중·서 5개국어와 SEO 키워드를 한 번에 동시 생성",
          "GitHub Actions 연동으로 2시간마다 완전 자동 업데이트 가능",
        ],
        sections: [
          {
            heading: "자동 리라이트 구조",
            body: "원문을 복사하지 않고 핵심 사실만 추출해 3줄 요약과 메타 코멘트를 포함한 5개국어 기사로 재구성합니다.",
          },
        ],
        metaComment: "AI 자동 업데이트 파이프라인이 정상 작동 중입니다.",
        seoKeywords: ["유희왕 최신 정보", "AI 자동 업데이트", "OCG 속보"],
      },
      es: {
        title: "[Demo Auto-Sync IA] Publicación Automática de Noticias de Yu-Gi-Oh! en 5 Idiomas",
        excerpt:
          "Artículo generado con npm run update:demo. Configura GEMINI_API_KEY para reescribir automáticamente anuncios oficiales, YouTube y RSS en 5 idiomas.",
        keyPoints: [
          "Detecta novedades en la web oficial, YouTube y RSS sin duplicados",
          "Genera artículos originales en JP, EN, CH, KR y ES con metadatos SEO",
          "Integrado con GitHub Actions para publicación automática cada 2 horas",
        ],
        sections: [
          {
            heading: "Cómo Funciona el Flujo",
            body: "Extrae los hechos clave de fuentes públicas y los reescribe en guías claras con resumen en 3 puntos y comentario del meta.",
          },
        ],
        metaComment: "Flujo de auto-actualización verificado correctamente.",
        seoKeywords: ["noticias Yu-Gi-Oh", "publicación IA", "novedades OCG"],
      },
    },
  };

  articles.unshift(demoArticle);
  logs.unshift({
    timestamp: nowIso,
    status: "demo",
    sourceName: "Demo Pipeline",
    originalTitle: "AI自動更新テスト実行",
    generatedSlug: demoSlug,
    message: "デモ記事を5言語で生成しました",
  });

  writeJson(ARTICLES_PATH, articles);
  writeJson(LOG_PATH, logs.slice(0, 30));
  console.log(`[DEMO] Created article: ${demoSlug}`);
}

async function main() {
  if (isDemo) {
    await runDemo();
    return;
  }

  const sources = getSources();
  const seen = readJson(SEEN_PATH, { seenUrls: [], lastRunAt: null, failCounts: {} });
  const seenSet = new Set(seen.seenUrls || []);
  const failCounts = seen.failCounts || {};
  const articles = readJson(ARTICLES_PATH, []);
  const logs = readJson(LOG_PATH, []);
  const existingSlugs = new Set(articles.map((a) => a.slug));

  // 既に公開済みの記事のソースURLも既読扱いにして再生成を防ぐ
  for (const a of articles) {
    if (a && a.sourceUrl) seenSet.add(a.sourceUrl);
  }

  console.log(`[INFO] Checking ${sources.length} configured sources...`);

  const candidates = [];
  for (const source of sources) {
    const items = await fetchSourceItems(source);
    console.log(`  - ${source.name}: fetched ${items.length} item(s)`);
    for (const item of items) {
      // 失敗が3回を超えたURLはリトライを打ち切る（APIクォータ浪費・枠占有を防ぐ）
      if (!seenSet.has(item.url) && (failCounts[item.url] || 0) < 3) {
        candidates.push({ item, source });
      }
    }
  }

  // 新しい順に並べ替え。日付が分かる古い記事（既定14日超）は除外。日付不明は最後尾。
  const maxAgeDays = Number(process.env.AUTO_UPDATE_MAX_AGE_DAYS || 14);
  const cutoff = Date.now() - maxAgeDays * 86400000;
  const ts = (c) => (c.item.publishedAt ? new Date(c.item.publishedAt).getTime() : null);
  const fresh = candidates.filter((c) => ts(c) === null || ts(c) >= cutoff);
  fresh.sort((a, b) => (ts(b) ?? -Infinity) - (ts(a) ?? -Infinity));
  console.log(
    `[INFO] Found ${candidates.length} unseen item(s); ${fresh.length} within ${maxAgeDays} days (newest first).`
  );
  candidates.length = 0;
  candidates.push(...fresh);

  if (isDryRun) {
    for (const c of candidates.slice(0, maxArticlesPerRun)) {
      console.log(`  [DRY-RUN] Would rewrite: [${c.source.name}] ${c.item.title} (${c.item.url})`);
    }
    return;
  }

  let createdCount = 0;
  for (const { item, source } of candidates.slice(0, maxArticlesPerRun)) {
    try {
      console.log(`[AI] Rewriting: ${item.title} (${source.name})...`);
      const generated = validateGenerated(await callAiRewrite(item, source));
      let slug = sanitizeSlug(generated.slug);
      if (existingSlugs.has(slug)) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }
      existingSlugs.add(slug);

      const category = ACCENT_BY_CATEGORY[generated.category]
        ? generated.category
        : "ocg-news";

      // 記事テーマに合う公式カード画像を自動取得。失敗時はカテゴリ既定画像にフォールバック
      let imageUrl = IMAGE_BY_CATEGORY[category] || IMAGE_BY_CATEGORY["ocg-news"];
      let imageCredit;
      const officialImg = await fetchOfficialCardImage(slug, generated.cardQuery);
      if (officialImg) {
        imageUrl = officialImg;
        imageCredit = "Card image: Konami (OCG Card Database)";
      }

      const newArticle = {
        slug,
        publishedAt: item.publishedAt || new Date().toISOString(),
        category,
        sourceType: source.sourceType,
        sourceName: source.name,
        sourceUrl: item.url,
        aiRewritten: true,
        impactScore: Math.min(5, Math.max(1, Number(generated.impactScore) || 3)),
        readingTimeMin: Math.max(2, Number(generated.readingTimeMin) || 3),
        accentColor: ACCENT_BY_CATEGORY[category],
        imageUrl,
        imageCredit,
        featured: false,
        tags: Array.isArray(generated.tags) ? generated.tags.slice(0, 5) : ["遊戯王", "最新情報"],
        content: generated.content,
      };

      articles.unshift(newArticle);
      seenSet.add(item.url);
      delete failCounts[item.url];
      logs.unshift({
        timestamp: new Date().toISOString(),
        status: "success",
        sourceName: source.name,
        originalTitle: item.title,
        generatedSlug: slug,
        message: "AIリライト＆JP/EN/CH/KR/ES 5言語記事化完了",
      });
      createdCount++;
      console.log(`[OK] Published: ${slug}`);
    } catch (err) {
      console.error(`[ERROR] Failed on "${item.title}": ${err.message}`);
      failCounts[item.url] = (failCounts[item.url] || 0) + 1;
      if (failCounts[item.url] >= 3) {
        console.warn(`[WARN] Giving up on ${item.url} after 3 failures.`);
      }
    }
  }

  seen.seenUrls = Array.from(seenSet).slice(-500);
  seen.failCounts = failCounts;
  seen.lastRunAt = new Date().toISOString();

  // articles.json の無制限増加を防ぐため最新500件に制限
  writeJson(ARTICLES_PATH, articles.slice(0, 500));
  writeJson(SEEN_PATH, seen);
  writeJson(LOG_PATH, logs.slice(0, 50));

  console.log(`[DONE] Added ${createdCount} new trilingual article(s).`);
}

main().catch((err) => {
  console.error("[FATAL]", err);
  process.exit(1);
});
