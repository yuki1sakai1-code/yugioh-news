# DUEL CHRONICLE — 遊戯王最新情報＆1103/1209環境考察メディア (JP / EN / CH)

スターライト速報・遊戯王の軌跡をライバルとして想定し、**「圧倒的な見やすさ」「JP / EN / CH 3言語切り替え」「完全SEO対策」「AI自動リライト更新」「1103・1209ゲートボール特設」**で差別化した次世代遊戯王ポータルサイトです。

## 主な特徴

1. **日・英・中（JP / EN / CH）3言語シームレス切り替え**
   - `/jp`, `/en`, `/ch` のURL設計により、記事ページや1103/1209ページを開いたままワンクリックで言語切替可能。
   - `hreflang`（`ja`, `en`, `zh-Hans`, `x-default`）を自動出力し、海外検索流入も獲得。
2. **徹底したSEO対策**
   - 全ページに動的メタデータ（title / description / keywords / canonical / OGP / Twitter Card）を実装。
   - `NewsArticle` および `WebSite` の JSON-LD 構造化データを埋め込み。
   - `sitemap.xml` / `robots.txt` を自動生成。
3. **AI自動更新システム（公式HP・ゆくらYouTube・スターライト速報・遊戯王の軌跡）**
   - `scripts/auto-update.mjs` が各ソースの新着を検知し、Gemini API（または OpenAI API）で**丸写し禁止の独自表現へリライト＆JP/EN/CH同時翻訳**して `data/articles.json` へ自動追加。
   - `.github/workflows/auto-update.yml` により2時間ごとに自動実行→GitHubへ自動コミット→Vercel/Cloudflare Pagesへ自動デプロイ。
4. **1103環境 & 1209環境 デッキ・考察特設ページ**
   - 1103環境（TG代行天使 / 代償ガジェット / ジャンド / 六武衆）と1209環境（ゼンマイ / 海皇水精鱗 / 暗黒界 / HEROビート）のサンプル構築、コンボ、対面相性、環境考察を3言語で収録。

## ローカル起動方法

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開くと `/jp` へリダイレクトされます。

## AI自動更新の使い方

```bash
# 1. 環境変数ファイルを作成し、GEMINI_API_KEY（または OPENAI_API_KEY）を設定
cp .env.example .env.local

# 2. 新着巡回テスト（API消費なし）
npm run update:dry-run

# 3. 本番AIリライト＆3言語記事生成
npm run update:news

# 4. APIキーなしでの動作デモ
npm run update:demo
```

## 本番公開＆完全無料運用（Cloudflare Pages 推奨）

1. このリポジトリを GitHub にプッシュ
2. [Cloudflare Pages](https://pages.cloudflare.com/) にログイン → **Create a project** → GitHub リポジトリを選択
3. ビルド設定を入力してデプロイ（**完全無料・商用利用OK・帯域無制限**）：
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Environment variables（任意）**:
     - `NEXT_PUBLIC_SITE_URL`（公開URL）
     - `NEXT_PUBLIC_AMAZON_JP_TAG`（Amazonアソシエイトタグ）
     - `NEXT_PUBLIC_ADSENSE_CLIENT_ID`（AdSense審査通過後の `ca-pub-...`）
4. GitHub リポジトリの `Settings > Secrets and variables > Actions` に `GEMINI_API_KEY` を登録すると、2時間ごとにAI自動記事生成→自動コミット→Cloudflare Pages 自動再デプロイが完全無料で稼働します。
