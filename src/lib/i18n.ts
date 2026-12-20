import { ArticleCategory, LOCALES, Locale, SourceType } from "@/types/content";

export { LOCALES };

export const LOCALE_META: Record<
  Locale,
  {
    code: Locale;
    htmlLang: string;
    hrefLang: string;
    ogLocale: string;
    label: string;
    shortLabel: string;
    flag: string;
  }
> = {
  jp: {
    code: "jp",
    htmlLang: "ja",
    hrefLang: "ja",
    ogLocale: "ja_JP",
    label: "日本語",
    shortLabel: "JP",
    flag: "🇯🇵",
  },
  en: {
    code: "en",
    htmlLang: "en",
    hrefLang: "en",
    ogLocale: "en_US",
    label: "English",
    shortLabel: "EN",
    flag: "🇺🇸",
  },
  ch: {
    code: "ch",
    htmlLang: "zh-Hans",
    hrefLang: "zh-Hans",
    ogLocale: "zh_CN",
    label: "中文",
    shortLabel: "CH",
    flag: "🇨🇳",
  },
  kr: {
    code: "kr",
    htmlLang: "ko",
    hrefLang: "ko",
    ogLocale: "ko_KR",
    label: "한국어",
    shortLabel: "KR",
    flag: "🇰🇷",
  },
  es: {
    code: "es",
    htmlLang: "es",
    hrefLang: "es",
    ogLocale: "es_ES",
    label: "Español",
    shortLabel: "ES",
    flag: "🇪🇸",
  },
};

export function isValidLocale(value: string): value is Locale {
  return (
    value === "jp" ||
    value === "en" ||
    value === "ch" ||
    value === "kr" ||
    value === "es"
  );
}

export const CATEGORY_LABELS: Record<ArticleCategory, Record<Locale, string>> = {
  "ocg-news": {
    jp: "OCG速報",
    en: "OCG News",
    ch: "OCG速报",
    kr: "OCG 속보",
    es: "Noticias OCG",
  },
  "master-duel": {
    jp: "マスターデュエル",
    en: "Master Duel",
    ch: "大师决斗",
    kr: "마스터 듀얼",
    es: "Master Duel",
  },
  banlist: {
    jp: "リミットレギュレーション",
    en: "Banlist",
    ch: "禁限卡表",
    kr: "금지·제한 리스트",
    es: "Lista Prohibidas",
  },
  tournament: {
    jp: "大会・環境トレンド",
    en: "Meta & Tournaments",
    ch: "赛事与环境",
    kr: "대회·메타 트렌드",
    es: "Torneos y Meta",
  },
  product: {
    jp: "新商品・パック",
    en: "Products & Packs",
    ch: "新品与卡包",
    kr: "신상품·팩",
    es: "Productos y Sobres",
  },
  analysis: {
    jp: "考察・コラム",
    en: "Analysis",
    ch: "深度解析",
    kr: "심층 분석",
    es: "Análisis",
  },
};

export const SOURCE_LABELS: Record<SourceType, Record<Locale, string>> = {
  official: {
    jp: "公式HP・YU-GI-OH.jp 独自要約",
    en: "Official HP AI Summary",
    ch: "官方HP AI原创整理",
    kr: "공식 HP AI 독자 요약",
    es: "Resumen IA Oficial HP",
  },
  starlight: {
    jp: "速報トレンド AI独自再構成",
    en: "OCG Feed AI Rewrite",
    ch: "速报动态 AI原创重构",
    kr: "OCG 속보 AI 독자 재구성",
    es: "Reescritura IA Noticias OCG",
  },
  "yukura-youtube": {
    jp: "YouTube最新動画 AI要点解説",
    en: "YouTube Channel AI Digest",
    ch: "YouTube视频 AI要点解析",
    kr: "유튜브 최신 영상 AI 핵심 해설",
    es: "Resumen IA Canal YouTube",
  },
  kiseki: {
    jp: "環境・考察トレンド AI分析",
    en: "Community Trend AI Analysis",
    ch: "社区趋势 AI深度分析",
    kr: "커뮤니티 트렌드 AI 분석",
    es: "Análisis IA Comunidad",
  },
  editorial: {
    jp: "編集部オリジナル記事",
    en: "Editorial Original",
    ch: "编辑部原创",
    kr: "편집부 오리지널 기사",
    es: "Artículo Editorial Original",
  },
};

export const UI_STRINGS: Record<
  Locale,
  {
    siteName: string;
    siteTagline: string;
    nav: {
      home: string;
      news: string;
      format1103: string;
      format1209: string;
      automation: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      ctaLatest: string;
      cta1103: string;
      cta1209: string;
    };
    searchPlaceholder: string;
    allCategories: string;
    featuredNews: string;
    latestNews: string;
    readArticle: string;
    minRead: string;
    impactLabel: string;
    keyTakeaways: string;
    metaImpactBox: string;
    sourceAttribution: string;
    originalReference: string;
    relatedArticles: string;
    backToHome: string;
    noResults: string;
    retroBannerTitle: string;
    retroBannerDesc: string;
    exploreFormat: string;
    deckListTitle: string;
    regionOcg: string;
    regionTcg: string;
    regionNote: string;
    monsters: string;
    spells: string;
    traps: string;
    mainDeck: string;
    extraDeck: string;
    sideDeck: string;
    cardGalleryTitle: string;
    textDecklistTitle: string;
    deckAnalysisTitle: string;
    archetypeAll: string;
    compareAdd: string;
    compareRemove: string;
    compareTitle: string;
    compareHint: string;
    compareClear: string;
    compareOpen: string;
    compareNeedTwo: string;
    sharedCards: string;
    compareHowTo: string;
    compareFeatureNote: string;
    deckViewHint: string;
    deckListToggle: string;
    deckOverview: string;
    cardDetailEffect: string;
    cardDetailNoText: string;
    cardDetailOfficial: string;
    strengths: string;
    weaknesses: string;
    keyCombos: string;
    matchups: string;
    formatEssaysTitle: string;
    banlistSnapshot: string;
    forbidden: string;
    limited: string;
    semiLimited: string;
    aiPipelineBadge: string;
    footerDesc: string;
    disclaimer: string;
  }
> = {
  jp: {
    siteName: "DUEL CHRONICLE",
    siteTagline: "日・英・中・韓・西 5言語対応 遊戯王最新情報＆1103/1209ゲートボール考察メディア",
    nav: {
      home: "トップ",
      news: "最新ニュース",
      format1103: "1103環境",
      format1209: "1209環境",
      automation: "AI自動更新",
    },
    hero: {
      badge: "JP / EN / CH / KR / ES 5言語リアルタイム対応",
      title: "遊戯王の最新情報 & レトロ環境",
      subtitle:
        "公式発表・YouTube・速報トレンドを独自視点でわかりやすく再構成。新カード解説から1103・1209ゲートボール環境の徹底考察まで、迷わず読める次世代デュエリストポータル。",
      ctaLatest: "最新ニュースを読む",
      cta1103: "1103環境デッキ・考察",
      cta1209: "1209環境デッキ・考察",
    },
    searchPlaceholder: "カード名・テーマ・キーワードで検索...",
    allCategories: "すべて",
    featuredNews: "注目のトピック",
    latestNews: "最新の遊戯王ニュース",
    readArticle: "記事を読む",
    minRead: "分で読了",
    impactLabel: "環境影響度",
    keyTakeaways: "3行でわかる要点まとめ",
    metaImpactBox: "編集部・AI 環境影響コメント",
    sourceAttribution: "情報ソース・生成方式",
    originalReference: "一次情報・参考リンクを確認",
    relatedArticles: "あわせて読みたい記事",
    backToHome: "トップページへ戻る",
    noResults: "条件に一致する記事が見つかりませんでした。",
    retroBannerTitle: "ゲートボール特設：1103環境 & 1209環境 徹底攻略",
    retroBannerDesc:
      "今なお世界中で愛される2大レガシー環境。Tier別デッキレシピ、採用理由、主要対面相性、環境メタ考察を日・英・中の3言語で完全網羅。",
    exploreFormat: "環境ページを見る",
    deckListTitle: "サンプル構築・採用カード",
    regionOcg: "OCG（日本）",
    regionTcg: "TCG（海外）",
    regionNote:
      "TCG欄は英語版カード・海外イベントの実戦レシピです。禁止・制限は当時のTCGリストに基づき、OCGとは一部異なります。",
    monsters: "モンスター",
    spells: "魔法",
    traps: "罠",
    mainDeck: "メインデッキ",
    extraDeck: "エクストラデッキ",
    sideDeck: "サイドデッキ",
    cardGalleryTitle: "カード一覧ビュー",
    textDecklistTitle: "テキストで見るデッキリスト",
    deckAnalysisTitle: "デッキ解説（概要・強み・弱み・展開・対面）",
    archetypeAll: "すべて",
    compareAdd: "比較に追加",
    compareRemove: "比較から外す",
    compareTitle: "デッキ比較",
    compareHint: "デッキ詳細の「比較に追加」で2つ選ぶと横並びで見比べられます",
    compareClear: "クリア",
    compareOpen: "比較ビューを開く",
    compareNeedTwo: "あと1つ選択してください",
    sharedCards: "共通カード",
    compareHowTo:
      "使い方：各デッキ右の⚖ボタンで2つ選ぶと、下に比較パネルが表示されます。選択は保存されるので、1103⇄1209ページを移動して環境をまたいだ比較もできます。",
    compareFeatureNote:
      "各デッキ右の⚖ボタンで2つ選ぶと、カード画像・テキストを横並びで比較できます（1103⇄1209・OCG⇄TCGも可）",
    deckViewHint:
      "デフォルトでは全デッキを表示します。デッキをクリックするとそのデッキだけの詳細を表示し、もう一度クリックすると全デッキ表示に戻ります。",
    deckListToggle: "デッキ一覧",
    deckOverview: "概要",
    cardDetailEffect: "効果",
    cardDetailNoText: "このカードの効果テキストはありません。",
    cardDetailOfficial: "公式カードデータベースで見る",
    strengths: "強み・勝ち筋",
    weaknesses: "弱点・メタ対策",
    keyCombos: "基本展開・重要ギミック",
    matchups: "主要デッキ対面相性",
    formatEssaysTitle: "環境考察・メタゲーム解説",
    banlistSnapshot: "当時の主要リミットレギュレーション特徴",
    forbidden: "禁止",
    limited: "制限",
    semiLimited: "準制限",
    aiPipelineBadge: "AI自動要約・5言語翻訳",
    footerDesc:
      "DUEL CHRONICLEは、遊戯王OCG・マスターデュエル最新情報と1103/1209環境考察を日本語・英語・中国語で発信する独立系ファンメディアです。",
    disclaimer:
      "※当サイトは非公式ファンサイトであり、株式会社コナミデジタルエンタテインメント様とは一切関係ありません。掲載記事は公開情報をもとに独自の表現・考察で再構成しています。",
  },
  en: {
    siteName: "DUEL CHRONICLE",
    siteTagline: "5-Language (JP/EN/CH/KR/ES) Yu-Gi-Oh! News & 1103/1209 Retro Format Hub",
    nav: {
      home: "Home",
      news: "Latest News",
      format1103: "1103 Format",
      format1209: "1209 Format",
      automation: "AI Auto-Sync",
    },
    hero: {
      badge: "5-Language JP / EN / CH / KR / ES Coverage",
      title: "Yu-Gi-Oh! News, Redesigned for Clarity & Global Duelists.",
      subtitle:
        "AI-distilled OCG reveals, official announcements, and YouTube meta digests—rebuilt into clean, structured briefings alongside deep 1103 & 1209 retro format guides.",
      ctaLatest: "Browse Latest News",
      cta1103: "1103 Format Guides",
      cta1209: "1209 Format Guides",
    },
    searchPlaceholder: "Search cards, archetypes, or topics...",
    allCategories: "All",
    featuredNews: "Featured Briefing",
    latestNews: "Latest Yu-Gi-Oh! News",
    readArticle: "Read Article",
    minRead: "min read",
    impactLabel: "Meta Impact",
    keyTakeaways: "3-Point Quick Summary",
    metaImpactBox: "Meta & Competitive Takeaway",
    sourceAttribution: "Source & Editorial Pipeline",
    originalReference: "View Primary Reference",
    relatedArticles: "Related Articles",
    backToHome: "Back to Home",
    noResults: "No articles match your current filter.",
    retroBannerTitle: "Retro Format Hub: 1103 & 1209 Metagame Guides",
    retroBannerDesc:
      "Explore two of the most beloved OCG retro formats. Complete with Tier lists, sample Main/Extra/Side decklists, combo lines, and matchup charts in JP, EN, and CH.",
    exploreFormat: "Explore Format",
    deckListTitle: "Sample Decklist & Core Cards",
    regionOcg: "OCG (Japan)",
    regionTcg: "TCG (International)",
    regionNote:
      "The TCG tab lists English-card builds from overseas events. Legality follows the contemporary TCG banlist, which differs slightly from OCG.",
    monsters: "Monsters",
    spells: "Spells",
    traps: "Traps",
    mainDeck: "Main Deck",
    extraDeck: "Extra Deck",
    sideDeck: "Side Deck",
    cardGalleryTitle: "Card Gallery View",
    textDecklistTitle: "Text Decklist",
    deckAnalysisTitle: "Deck Guide (Overview, Strengths, Weaknesses, Combos, Matchups)",
    archetypeAll: "All",
    compareAdd: "Add to Compare",
    compareRemove: "Remove from Compare",
    compareTitle: "Deck Comparison",
    compareHint: "Pick two decks via \"Add to Compare\" in the deck detail to view them side by side",
    compareClear: "Clear",
    compareOpen: "Open Comparison",
    compareNeedTwo: "Select 1 more deck",
    sharedCards: "Shared Cards",
    compareHowTo:
      "How to use: click the ⚖ button on two decks to reveal the comparison panel below. Your selection is saved, so you can also compare across the 1103 and 1209 pages.",
    compareFeatureNote:
      "Click the ⚖ button on any two decks to compare card images and lists side by side (works across 1103⇄1209 and OCG⇄TCG)",
    deckViewHint:
      "All decks are shown by default. Click a deck to show only its details; click it again to return to the full list.",
    deckListToggle: "Deck list",
    deckOverview: "Overview",
    cardDetailEffect: "Effect",
    cardDetailNoText: "No effect text available for this card.",
    cardDetailOfficial: "View on the official card database",
    strengths: "Strengths & Win Conditions",
    weaknesses: "Weaknesses & Counterplay",
    keyCombos: "Core Combos & Synergies",
    matchups: "Key Matchup Spread",
    formatEssaysTitle: "Metagame Theory & Format Essays",
    banlistSnapshot: "Defining Banlist Highlights",
    forbidden: "Forbidden",
    limited: "Limited",
    semiLimited: "Semi-Limited",
    aiPipelineBadge: "AI Rewritten · 5 Languages",
    footerDesc:
      "DUEL CHRONICLE is an independent multilingual Yu-Gi-Oh! news and retro format portal serving Japanese, English, and Chinese duelists.",
    disclaimer:
      "Unofficial fan site. Not affiliated with Konami Digital Entertainment. News digests are independently rewritten and analyzed from public announcements.",
  },
  ch: {
    siteName: "DUEL CHRONICLE",
    siteTagline: "日・英・中三语 游戏王最新资讯 & 1103/1209复古环境深度解析",
    nav: {
      home: "首页",
      news: "最新资讯",
      format1103: "1103环境",
      format1209: "1209环境",
      automation: "AI自动更新",
    },
    hero: {
      badge: "日 / 英 / 中 三语同步更新",
      title: "更清晰、面向全球决斗者的游戏王资讯站。",
      subtitle:
        "实时追踪官方发布、YouTube热门解说与OCG速报趋势，通过AI以原创结构重新整理。更有1103与1209复古环境卡组构筑与深度考察。",
      ctaLatest: "浏览最新资讯",
      cta1103: "1103环境卡组与考察",
      cta1209: "1209环境卡组与考察",
    },
    searchPlaceholder: "搜索卡名、字段或关键词...",
    allCategories: "全部",
    featuredNews: "焦点速报",
    latestNews: "最新游戏王资讯",
    readArticle: "阅读全文",
    minRead: "分钟阅读",
    impactLabel: "环境影响度",
    keyTakeaways: "三行核心要点",
    metaImpactBox: "编辑部 & AI 环境简评",
    sourceAttribution: "信息来源与生成方式",
    originalReference: "查看原始参考链接",
    relatedArticles: "相关推荐文章",
    backToHome: "返回首页",
    noResults: "未找到符合条件的文章。",
    retroBannerTitle: "复古环境专区：1103环境 & 1209环境 完全攻略",
    retroBannerDesc:
      "深受全球玩家喜爱的两大经典OCG复古环境。涵盖主流梯队、主卡/额外/副卡范例构筑、核心展开路线与对局思路，支持中日英三语切换。",
    exploreFormat: "进入环境专区",
    deckListTitle: "范例卡组构筑与核心单卡",
    regionOcg: "OCG（日版）",
    regionTcg: "TCG（国际版）",
    regionNote:
      "TCG栏目收录英文版卡牌与海外赛事实战卡表，合法性以当时TCG禁限卡表为准，与OCG略有差异。",
    monsters: "怪兽卡",
    spells: "魔法卡",
    traps: "陷阱卡",
    mainDeck: "主卡组",
    extraDeck: "额外卡组",
    sideDeck: "副卡组",
    cardGalleryTitle: "卡片一览视图",
    textDecklistTitle: "文字版卡组表",
    deckAnalysisTitle: "卡组解说（概要·优势·弱点·展开·对局）",
    archetypeAll: "全部",
    compareAdd: "加入对比",
    compareRemove: "从对比中移除",
    compareTitle: "卡组对比",
    compareHint: "在卡组详情中点击“加入对比”选择两个卡组，即可并排对比",
    compareClear: "清除",
    compareOpen: "打开对比视图",
    compareNeedTwo: "还需选择1个卡组",
    sharedCards: "共用卡片",
    compareHowTo:
      "使用方法：点击两个卡组右侧的⚖按钮，下方会显示对比面板。选择会被保存，因此也可以在1103⇄1209页面之间移动进行跨环境对比。",
    compareFeatureNote:
      "点击任意两个卡组右侧的⚖按钮，即可并排对比卡片图像与卡表（支持1103⇄1209及OCG⇄TCG跨环境对比）",
    deckViewHint:
      "默认显示所有卡组。点击卡组仅显示该卡组详情，再次点击恢复显示全部。",
    deckListToggle: "卡组列表",
    deckOverview: "概要",
    cardDetailEffect: "效果",
    cardDetailNoText: "暂无此卡牌的效果文本。",
    cardDetailOfficial: "在官方卡牌数据库查看",
    strengths: "卡组优势与致胜点",
    weaknesses: "弱点与针对手段",
    keyCombos: "核心展开与配合",
    matchups: "主流对局相性",
    formatEssaysTitle: "环境理论与深度考察",
    banlistSnapshot: "当期禁限卡表核心特征",
    forbidden: "禁止",
    limited: "限制",
    semiLimited: "准限制",
    aiPipelineBadge: "AI原创重构 · 三语同步",
    footerDesc:
      "DUEL CHRONICLE 是面向日语、英语及中文玩家的独立游戏王新闻与1103/1209复古环境研究站。",
    disclaimer:
      "※本站为非官方粉丝站点，与科乐美数字娱乐（KONAMI）无任何关联。所有新闻均基于公开资讯进行原创改写与分析。",
  },
  kr: {
    siteName: "DUEL CHRONICLE",
    siteTagline: "한·일·영·중·서 5개국어 유희왕 최신 정보 & 1103/1209 레트로 환경 분석",
    nav: {
      home: "홈",
      news: "최신 뉴스",
      format1103: "1103 환경",
      format1209: "1209 환경",
      automation: "AI 자동 업데이트",
    },
    hero: {
      badge: "JP / EN / CH / KR / ES 5개국어 실시간 지원",
      title: "유희왕 최신 정보를 가장 깔끔하게, 글로벌 기준으로.",
      subtitle:
        "공식 발표·유튜브·속보 트렌드를 AI가 독자적인 시선으로 깔끔하게 재구성합니다. 신카드 해설부터 1103·1209 게이트볼 환경의 덱 레시피와 심층 고찰까지 한눈에 확인하세요.",
      ctaLatest: "최신 뉴스 보기",
      cta1103: "1103 환경 덱·고찰",
      cta1209: "1209 환경 덱·고찰",
    },
    searchPlaceholder: "카드명, 테마, 키워드로 검색...",
    allCategories: "전체",
    featuredNews: "주목 토픽",
    latestNews: "최신 유희왕 뉴스",
    readArticle: "기사 읽기",
    minRead: "분 소요",
    impactLabel: "환경 영향도",
    keyTakeaways: "3줄 핵심 요약",
    metaImpactBox: "편집부 · AI 메타 코멘트",
    sourceAttribution: "정보 출처 및 생성 방식",
    originalReference: "원문 참고 링크 확인",
    relatedArticles: "함께 읽으면 좋은 기사",
    backToHome: "홈으로 돌아가기",
    noResults: "조건에 일치하는 기사가 없습니다.",
    retroBannerTitle: "게이트볼 특집: 1103 환경 & 1209 환경 완전 공략",
    retroBannerDesc:
      "전 세계 듀얼리스트에게 사랑받는 두 대표 레트로 환경. 티어별 덱 레시피, 핵심 전개, 주요 상성, 메타 고찰을 5개국어로 제공합니다.",
    exploreFormat: "환경 페이지 보기",
    deckListTitle: "샘플 덱 레시피 & 채용 카드",
    regionOcg: "OCG (일본)",
    regionTcg: "TCG (해외)",
    regionNote:
      "TCG 탭은 영어판 카드와 해외 이벤트 실전 레시피입니다. 당대 TCG 금지·제한 리스트 기준이며 OCG와 일부 다릅니다.",
    monsters: "몬스터",
    spells: "마법",
    traps: "함정",
    mainDeck: "메인 덱",
    extraDeck: "엑스트라 덱",
    sideDeck: "사이드 덱",
    cardGalleryTitle: "카드 갤러리 뷰",
    textDecklistTitle: "텍스트 덱 리스트",
    deckAnalysisTitle: "덱 해설 (개요·강점·약점·전개·상성)",
    archetypeAll: "전체",
    compareAdd: "비교에 추가",
    compareRemove: "비교에서 제거",
    compareTitle: "덱 비교",
    compareHint: "덱 상세에서 '비교에 추가'를 눌러 2개를 선택하면 나란히 비교할 수 있습니다",
    compareClear: "지우기",
    compareOpen: "비교 보기 열기",
    compareNeedTwo: "1개 더 선택하세요",
    sharedCards: "공통 카드",
    compareHowTo:
      "사용 방법: 각 덱 오른쪽의 ⚖ 버튼으로 2개를 선택하면 아래에 비교 패널이 표시됩니다. 선택이 저장되므로 1103⇄1209 페이지를 오가며 환경 간 비교도 가능합니다.",
    compareFeatureNote:
      "각 덱 오른쪽의 ⚖ 버튼으로 2개를 선택하면 카드 이미지·텍스트를 나란히 비교할 수 있습니다 (1103⇄1209·OCG⇄TCG 가능)",
    deckViewHint:
      "기본적으로 모든 덱을 표시합니다. 덱을 클릭하면 해당 덱만 표시되고, 다시 클릭하면 전체 목록으로 돌아갑니다.",
    deckListToggle: "덱 목록",
    deckOverview: "개요",
    cardDetailEffect: "효과",
    cardDetailNoText: "이 카드의 효과 텍스트가 없습니다.",
    cardDetailOfficial: "공식 카드 데이터베이스에서 보기",
    strengths: "강점 · 승리 플랜",
    weaknesses: "약점 · 메타 대책",
    keyCombos: "핵심 전개 · 주요 기믹",
    matchups: "주요 덱 상성",
    formatEssaysTitle: "환경 고찰 · 메타게임 해설",
    banlistSnapshot: "당시 주요 금지·제한 특징",
    forbidden: "금지",
    limited: "제한",
    semiLimited: "준제한",
    aiPipelineBadge: "AI 자동 요약 · 5개국어",
    footerDesc:
      "DUEL CHRONICLE은 유희왕 OCG·마스터 듀얼 최신 정보와 1103/1209 환경 고찰을 5개국어로 전하는 독립 팬 미디어입니다.",
    disclaimer:
      "※ 본 사이트는 비공식 팬 사이트이며 코나미 디지털 엔터테인먼트와 무관합니다. 모든 기사는 공개 정보를 바탕으로 독자적으로 재구성되었습니다.",
  },
  es: {
    siteName: "DUEL CHRONICLE",
    siteTagline: "Noticias de Yu-Gi-Oh! en 5 idiomas (JP/EN/CH/KR/ES) y Guías 1103/1209",
    nav: {
      home: "Inicio",
      news: "Noticias",
      format1103: "Formato 1103",
      format1209: "Formato 1209",
      automation: "Auto-Sync IA",
    },
    hero: {
      badge: "Cobertura en 5 Idiomas: JP / EN / CH / KR / ES",
      title: "Noticias de Yu-Gi-Oh!, claras y pensadas para duelistas globales.",
      subtitle:
        "Anuncios oficiales, novedades de OCG y resúmenes de YouTube reescritos por IA con análisis propio, junto a guías completas de los formatos retro 1103 y 1209.",
      ctaLatest: "Ver Últimas Noticias",
      cta1103: "Guía Formato 1103",
      cta1209: "Guía Formato 1209",
    },
    searchPlaceholder: "Buscar cartas, arquetipos o temas...",
    allCategories: "Todo",
    featuredNews: "Noticia Destacada",
    latestNews: "Últimas Noticias de Yu-Gi-Oh!",
    readArticle: "Leer Artículo",
    minRead: "min de lectura",
    impactLabel: "Impacto en el Meta",
    keyTakeaways: "Resumen Rápido en 3 Puntos",
    metaImpactBox: "Análisis Competitivo y Meta",
    sourceAttribution: "Fuente y Flujo Editorial",
    originalReference: "Ver Referencia Original",
    relatedArticles: "Artículos Relacionados",
    backToHome: "Volver al Inicio",
    noResults: "No se encontraron artículos con ese filtro.",
    retroBannerTitle: "Zona Retro: Guías del Metajuego 1103 y 1209",
    retroBannerDesc:
      "Explora dos de los formatos retro de OCG más queridos del mundo. Incluye listas de decks (Main/Extra/Side), combos, emparejamientos y teoría en 5 idiomas.",
    exploreFormat: "Explorar Formato",
    deckListTitle: "Lista de Deck y Cartas Clave",
    regionOcg: "OCG (Japón)",
    regionTcg: "TCG (Internacional)",
    regionNote:
      "La pestaña TCG muestra builds con cartas en inglés de eventos internacionales. La legalidad sigue la banlist TCG de la época, que difiere ligeramente de la OCG.",
    monsters: "Monstruos",
    spells: "Mágicas",
    traps: "Trampas",
    mainDeck: "Mazo Principal",
    extraDeck: "Deck Extra",
    sideDeck: "Side Deck",
    cardGalleryTitle: "Vista de Galería de Cartas",
    textDecklistTitle: "Lista de mazo en texto",
    deckAnalysisTitle: "Guía del mazo (resumen, fortalezas, debilidades, jugadas, matchups)",
    archetypeAll: "Todos",
    compareAdd: "Añadir a comparar",
    compareRemove: "Quitar de comparar",
    compareTitle: "Comparar Mazos",
    compareHint: "Pulsa \"Añadir a comparar\" en el detalle del mazo para elegir dos y verlos lado a lado",
    compareClear: "Limpiar",
    compareOpen: "Abrir comparación",
    compareNeedTwo: "Selecciona 1 mazo más",
    sharedCards: "Cartas en común",
    compareHowTo:
      "Cómo usar: pulsa el botón ⚖ de dos mazos para mostrar el panel de comparación debajo. La selección se guarda, así que también puedes comparar entre las páginas 1103 y 1209.",
    compareFeatureNote:
      "Pulsa el botón ⚖ de dos mazos para comparar imágenes y listas una al lado de la otra (válido entre 1103⇄1209 y OCG⇄TCG)",
    deckViewHint:
      "Por defecto se muestran todos los mazos. Haz clic en un mazo para ver solo sus detalles; haz clic de nuevo para volver a la lista completa.",
    deckListToggle: "Lista de mazos",
    deckOverview: "Resumen",
    cardDetailEffect: "Efecto",
    cardDetailNoText: "No hay texto de efecto disponible para esta carta.",
    cardDetailOfficial: "Ver en la base de datos oficial",
    strengths: "Fortalezas y Condiciones de Victoria",
    weaknesses: "Debilidades y Respuestas",
    keyCombos: "Combos Clave y Sinergias",
    matchups: "Emparejamientos Clave",
    formatEssaysTitle: "Teoría del Metajuego y Análisis",
    banlistSnapshot: "Claves de la Banlist del Formato",
    forbidden: "Prohibidas",
    limited: "Limitadas",
    semiLimited: "Semilimitadas",
    aiPipelineBadge: "Reescrito por IA · 5 Idiomas",
    footerDesc:
      "DUEL CHRONICLE es un portal independiente multilingüe de noticias de Yu-Gi-Oh! y formatos retro 1103/1209 en 5 idiomas.",
    disclaimer:
      "Sitio de fans no oficial. No afiliado a Konami Digital Entertainment. Las noticias se reescriben y analizan de forma independiente a partir de fuentes públicas.",
  },
};
