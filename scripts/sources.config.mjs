/**
 * 監視対象ソースの設定ファイル
 * 必要に応じてURLやYouTubeチャンネルIDを追加・変更できます。
 */
export function getSources() {
  // 湯蔵ちゃんねる（ゆくら）デフォルトチャンネルID
  const yukuraChannelId =
    process.env.YUKURA_YOUTUBE_CHANNEL_ID?.trim() || "UCbAV9AF-y14dGbIjovBCVwQ";

  return [
    {
      id: "official-yugioh-ocg",
      name: "遊戯王OCG公式HP (yugioh-card.com)",
      sourceType: "official",
      kind: "html-konami-ocg",
      url: "https://www.yugioh-card.com/japan/notice/",
      maxItems: 5,
    },
    {
      id: "starlight-sokuho",
      name: "スターライト速報",
      sourceType: "starlight",
      kind: "rss",
      url: "https://yugioh-starlight.com/index.rdf",
      fallbackUrl: "https://yugioh-starlight.com/atom.xml",
      maxItems: 5,
    },
    {
      id: "yugioh-kiseki",
      name: "遊戯王の軌跡",
      sourceType: "kiseki",
      kind: "rss",
      url: "https://yu-gi-oh.xyz/feed",
      maxItems: 5,
    },
    {
      id: "yukura-youtube",
      name: "湯蔵ちゃんねる（ゆくら / YouTube）",
      sourceType: "yukura-youtube",
      kind: "youtube-atom",
      url: `https://www.youtube.com/feeds/videos.xml?channel_id=${yukuraChannelId}`,
      maxItems: 5,
    },
  ];
}
