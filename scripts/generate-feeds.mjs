#!/usr/bin/env node
/**
 * 5言語（JP / EN / CH / KR / ES）の RSS 2.0 フィードを public/rss-{lang}.xml に自動生成
 * npm run build の前（prebuild）に自動実行されます。
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const ARTICLES_PATH = path.join(ROOT_DIR, "data", "articles.json");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://yugioh-news.yuki1sakai1.workers.dev"
).replace(/\/$/, "");

const LOCALE_INFO = {
  jp: {
    lang: "ja",
    title: "DUEL CHRONICLE | 遊戯王最新情報＆1103/1209環境考察",
    desc: "遊戯王OCG・マスターデュエル最新情報と1103/1209実戦デッキ考察",
  },
  en: {
    lang: "en",
    title: "DUEL CHRONICLE | Yu-Gi-Oh! News & 1103/1209 Retro Hub",
    desc: "Yu-Gi-Oh! OCG, Master Duel news and 1103/1209 tournament decks",
  },
  ch: {
    lang: "zh-CN",
    title: "DUEL CHRONICLE | 游戏王最新资讯 & 1103/1209复古环境",
    desc: "游戏王OCG与大师决斗最新资讯及1103/1209实战上位卡组解析",
  },
  kr: {
    lang: "ko",
    title: "DUEL CHRONICLE | 유희왕 최신 정보 & 1103/1209 환경",
    desc: "유희왕 OCG·마스터 듀얼 최신 뉴스 및 1103/1209 대회 입상 덱",
  },
  es: {
    lang: "es",
    title: "DUEL CHRONICLE | Noticias Yu-Gi-Oh! y Formatos 1103/1209",
    desc: "Noticias de Yu-Gi-Oh! OCG, Master Duel y guías retro 1103 y 1209",
  },
};

function escapeXml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, "utf-8")).sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

for (const [code, info] of Object.entries(LOCALE_INFO)) {
  const feedUrl = `${SITE_URL}/rss-${code}.xml`;
  const channelLink = `${SITE_URL}/${code}/`;
  const itemsXml = articles
    .slice(0, 30)
    .map((article) => {
      const content = article.content[code] || article.content.en;
      const itemUrl = `${SITE_URL}/${code}/news/${article.slug}/`;
      const pubDate = new Date(article.publishedAt).toUTCString();
      return `    <item>
      <title>${escapeXml(content.title)}</title>
      <link>${escapeXml(itemUrl)}</link>
      <guid isPermaLink="true">${escapeXml(itemUrl)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(content.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(info.title)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(info.desc)}</description>
    <language>${info.lang}</language>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  fs.writeFileSync(path.join(PUBLIC_DIR, `rss-${code}.xml`), rssXml, "utf-8");
}

console.log("[SEO] Generated 5 localized RSS feeds in public/rss-*.xml");
