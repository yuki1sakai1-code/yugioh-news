import { writeFileSync, mkdirSync } from "node:fs";
const [,, kw, out] = process.argv;
const url = `https://www.db.yugioh-card.com/yugiohdb/card_search.action?keyword=${encodeURIComponent(kw)}&ope=1&sess=1&request_locale=ja`;
const html = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
const re = /get_image\.action\?type=1&osplang=1&cid=(\d+)&ciid=1&enc=([A-Za-z0-9_\-]+)/g;
let m, first = null;
while ((m = re.exec(html))) { first = m; break; }
if (!first) { console.log("NOIMG", kw); process.exit(1); }
const imgUrl = `https://www.db.yugioh-card.com/yugiohdb/get_image.action?type=1&osplang=1&cid=${first[1]}&ciid=1&enc=${first[2]}`;
const img = await fetch(imgUrl, { headers: { "User-Agent": "Mozilla/5.0", Referer: url } });
if (!img.ok) { console.log("DLFAIL", img.status, kw); process.exit(1); }
const buf = Buffer.from(await img.arrayBuffer());
mkdirSync("public/images/news", { recursive: true });
writeFileSync(out, buf);
console.log("OK", kw, "->", out, buf.length, "cid=" + first[1]);
