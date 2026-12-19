import { DeckCardEntry, RetroFormatData } from "@/types/content";
import { FORMAT_1103_EXTRA_DECKS } from "@/data/format1103-extra";
import { FORMAT_1103_MORE_DECKS } from "@/data/format1103-more";

const c = (jp: string, en: string, count: number, ch?: string): DeckCardEntry => ({
  name: { jp, en, ch: ch || jp },
  count,
});

const PLACEMENT_1ST = {
  jp: "🏆 優勝",
  en: "🏆 1st Place",
  ch: "🏆 冠军",
  kr: "🏆 우승",
  es: "🏆 1.er Lugar",
};

const PLACEMENT_2ND = {
  jp: "🥈 準優勝",
  en: "🥈 2nd Place",
  ch: "🥈 亚军",
  kr: "🥈 준우승",
  es: "🥈 2.º Lugar",
};

const PLACEMENT_TOP4 = {
  jp: "🥉 ベスト4",
  en: "🥉 Top 4",
  ch: "🥉 四强",
  kr: "🥉 4강",
  es: "🥉 Top 4",
};

const PLACEMENT_TOP32 = {
  jp: "TOP32入賞",
  en: "Top 32",
  ch: "32强",
  kr: "32강",
  es: "Top 32",
};

export const FORMAT_1103: RetroFormatData = {
  id: "1103",
  effectiveDate: {
    jp: "2011年3月1日〜2011年8月31日（OCG 1103環境 / 寒波亭CS実績レシピ掲載）",
    en: "March 1 – August 31, 2011 (OCG 1103 Format · Real Kanpatei CS Top Cut Lists)",
    ch: "2011年3月1日～2011年8月31日（OCG 1103环境 · 寒波亭CS实战上位卡表）",
    kr: "2011년 3월 1일 ~ 2011년 8월 31일 (OCG 1103 환경 · 한파정 CS 실전 입상 레시피)",
    es: "1 de marzo – 31 de agosto de 2011 (OCG 1103 · Listas Reales Top Cut Kanpatei CS)",
  },
  title: {
    jp: "1103環境（2011年3月）実戦優勝〜ベスト8デッキ・環境考察",
    en: "1103 Format (March 2011 OCG) Winning & Top Cut Decks + Meta Analysis",
    ch: "1103环境（2011年3月表）实战冠军～八强上位卡组与深度考察",
    kr: "1103 환경 (2011년 3월) 실전 우승~상위 입상 덱 레시피 · 환경 고찰",
    es: "Formato 1103 (Marzo 2011 OCG): Decks Campeones y Top Cut + Análisis",
  },
  subtitle: {
    jp: "寒波亭CSの実際の優勝・準優勝・ベスト4構築を完全収録 — 現代ゲートボール最前線の1103徹底攻略",
    en: "Verified 1st Place, 2nd Place & Top 4 Tournament Lists from Kanpatei CS — Modern 1103 Mastery",
    ch: "完整收录寒波亭CS实战冠亚军与四强构筑 — 当代1103复古环境最前线攻略",
    kr: "한파정 CS 실전 우승·준우승·4강 덱 레시피 완전 수록 — 현대 1103 게이트볼 최전선",
    es: "Listas reales verificadas de 1.º, 2.º y Top 4 en Kanpatei CS — Guía definitiva de 1103",
  },
  heroDescription: {
    jp: "《大嵐》禁止・《ハリケーン》制限・《王宮の弾圧》制限という絶妙な規制バランスにより、1枚の伏せカードと召喚権のやり取りが極限まで洗練された環境です。大型1103大会「寒波亭」で実際に優勝・準優勝・ベスト4に入賞した11の実戦構築（メイン・EX・サイド完全版）を徹底解説します。",
    en: "With Heavy Storm forbidden and Giant Trunade & Royal Oppression at 1, March 2011 OCG rewards disciplined trap sequencing and resource play. Explore 11 verified winning & Top 4 tournament decklists from Japan's premier 1103 series, Kanpatei CS.",
    ch: "在大岚禁止、飓风与王宫的弹压限制的精妙卡表下，每一张盖卡与通召权的交换都充满博弈。本页完整收录日本最大1103赛事「寒波亭」实战冠亚军及四强的11套完整卡表与构筑解析。",
    kr: "《태풍》 금지·《허리케인》 제한·《왕궁의 탄압》 제한 아래 세트 카드와 일반 소환권의 공방이 극한까지 정교해진 환경입니다. 대형 1103 대회 '한파정'에서 실제 우승·준우승·4강을 기록한 11개 실전 레시피를 완벽 분석합니다.",
    es: "Con Tormenta Fuerte prohibida y Trunade Gigante y Opresión Real limitadas a 1, el formato 1103 premia la precisión estratégica. Explora 11 listas reales campeonas y Top 4 de Kanpatei CS con Main, Extra y Side completos.",
  },
  metaHighlights: {
    jp: [
      "《大嵐》禁止のため、《サイクロン》(2) と《砂塵の大竜巻》でのバック干渉が試合の鍵を握る",
      "現代1103ゲートボールでは《墓守》《兎ラギア（6バニラ型）》《クイックジャンド》《女戦士HERO》など緻密な構築進化が進行",
      "サイドデッキの《超融合》＋HERO融合セット採用が非HEROデッキ（墓守・代行天使）でも定番化",
      "《No.16 色の支配者ショック・ルーラー》《エヴォルカイザー・ラギア》など初期エクシーズとシンクロが共存",
    ],
    en: [
      "With Heavy Storm banned, Mystical Space Typhoon (2) and Dust Tornado define backrow pacing",
      "Modern 1103 CS results feature evolved lists: Gravekeeper's, 6-Vanilla Lagia, Zero-Trap Quickdraw, and D.D. Warrior Lady HERO",
      "Side-decking Super Polymerization + HERO Fusions has become standard even in non-HERO decks",
      "Early Xyz powerhouses (Lagia, Shock Master, Roach) blend seamlessly with Synchro toolboxes",
    ],
    ch: [
      "因大岚禁止，2张旋风与沙尘之大龙卷的后场博弈决定对局走向",
      "现代1103竞技环境已演化出守墓、6凡骨兔龙、无坑快抽废二、女战士英雄等高度成熟的构筑",
      "副卡投入超融合+英雄融合组件已成为守墓、代行等非英雄卡组的标准针对手段",
      "进化帝拉基亚、色之支配者等早期超量与同调工具箱完美共存",
    ],
    kr: [
      "《태풍》 금지로 인해 《싸이크론》(2)과 《모래 먼지의 대룡권》을 통한 마함 견제가 핵심",
      "현대 1103 대회에서는 묘지기·6바닐라 토끼 라기아·노함정 퀵정크·여전사 히어로 등 정교한 진화가 진행 중",
      "사이드 덱에 초융합 + 히어로 융합 세트를 넣는 메타가 비히어로 덱에서도 정석화",
      "《에볼카이저 라기아》·《No.16 쇼크 마스터》 등 초기 엑시즈가 싱크로 툴박스와 공존",
    ],
    es: [
      "Sin Tormenta Fuerte, Tifón del Espacio Místico (2) y Tornado de Polvo marcan el ritmo del backrow",
      "El 1103 actual ha evolucionado hacia Gravekeeper's, Lagia 6-Vanilla, Quickdraw sin trampas y HERO con D.D. Warrior Lady",
      "Llevar Súper Polimerización + Fusiones HERO en Side Deck es estándar incluso fuera de HERO",
      "Xyz tempranos como Lagia, Amo del Choque y Cucaracha conviven con cajas de herramientas Sincro",
    ],
  },
  banlistNotes: {
    forbidden: [
      { jp: "カオス・ソルジャー－開闢の使者－", en: "Black Luster Soldier - Envoy of the Beginning", ch: "混沌战士 -开辟的使者-" },
      { jp: "混沌帝龍－終焉の使者－", en: "Chaos Emperor Dragon - Envoy of the End", ch: "混沌帝龍－終焉の使者－" },
      { jp: "サイバーポッド", en: "Cyber Jar", ch: "サイバーポッド" },
      { jp: "デビル・フランケン", en: "Cyber-Stein", ch: "デビル・フランケン" },
      { jp: "混沌の黒魔術師", en: "Dark Magician of Chaos", ch: "混沌の黒魔術師" },
      { jp: "ダーク・ダイブ・ボンバー", en: "Dark Strike Fighter", ch: "ダーク・ダイブ・ボンバー" },
      { jp: "Ｄ－ＨＥＲＯ ディスクガイ", en: "Destiny HERO - Disk Commander", ch: "Ｄ－ＨＥＲＯ ディスクガイ" },
      { jp: "ファイバーポッド", en: "Fiber Jar", ch: "ファイバーポッド" },
      { jp: "ゴヨウ・ガーディアン", en: "Goyo Guardian", ch: "ゴヨウ・ガーディアン" },
      { jp: "魔導サイエンティスト", en: "Magical Scientist", ch: "魔導サイエンティスト" },
      { jp: "聖なる魔術師", en: "Magician of Faith", ch: "聖なる魔術師" },
      { jp: "処刑人－マキュラ", en: "Makyura the Destructor", ch: "処刑人－マキュラ" },
      { jp: "レスキューキャット", en: "Rescue Cat", ch: "救援猫" },
      { jp: "キラー・スネーク", en: "Sinister Serpent", ch: "キラー・スネーク" },
      { jp: "イレカエル", en: "Substitoad", ch: "イレカエル" },
      { jp: "サウザンド・アイズ・サクリファイス", en: "Thousand-Eyes Restrict", ch: "サウザンド・アイズ・サクリファイス" },
      { jp: "同族感染ウィルス", en: "Tribe-Infecting Virus", ch: "同族感染ウィルス" },
      { jp: "月読命", en: "Tsukuyomi", ch: "月読命" },
      { jp: "ヴィクトリー・ドラゴン", en: "Victory Dragon", ch: "ヴィクトリー・ドラゴン" },
      { jp: "黒き森のウィッチ", en: "Witch of the Black Forest", ch: "黒き森のウィッチ" },
      { jp: "八汰烏", en: "Yata-Garasu", ch: "八汰烏" },
      { jp: "洗脳－ブレインコントロール", en: "Brain Control", ch: "洗脑" },
      { jp: "蝶の短剣－エルマ", en: "Butterfly Dagger - Elma", ch: "蝶の短剣－エルマ" },
      { jp: "生還の宝札", en: "Card of Safe Return", ch: "生還の宝札" },
      { jp: "心変わり", en: "Change of Heart", ch: "心変わり" },
      { jp: "大寒波", en: "Cold Wave", ch: "大寒波" },
      { jp: "押収", en: "Confiscation", ch: "押収" },
      { jp: "いたずら好きな双子悪魔", en: "Delinquent Duo", ch: "いたずら好きな双子悪魔" },
      { jp: "次元融合", en: "Dimension Fusion", ch: "次元融合" },
      { jp: "天使の施し", en: "Graceful Charity", ch: "天使の施し" },
      { jp: "ハーピィの羽根帚", en: "Harpie's Feather Duster", ch: "ハーピィの羽根帚" },
      { jp: "大嵐", en: "Heavy Storm", ch: "大岚" },
      { jp: "遺言状", en: "Last Will", ch: "遺言状" },
      { jp: "マスドライバー", en: "Mass Driver", ch: "マスドライバー" },
      { jp: "突然変異", en: "Metamorphosis", ch: "突然変異" },
      { jp: "悪夢の蜃気楼", en: "Mirage of Nightmare", ch: "悪夢の蜃気楼" },
      { jp: "苦渋の選択", en: "Painful Choice", ch: "苦渋の選択" },
      { jp: "強欲な壺", en: "Pot of Greed", ch: "強欲な壺" },
      { jp: "早すぎた埋葬", en: "Premature Burial", ch: "早すぎた埋葬" },
      { jp: "サンダー・ボルト", en: "Raigeki", ch: "サンダー・ボルト" },
      { jp: "強奪", en: "Snatch Steal", ch: "強奪" },
      { jp: "王家の神殿", en: "Temple of the Kings", ch: "王家の神殿" },
      { jp: "強引な番兵", en: "The Forceful Sentry", ch: "強引な番兵" },
      { jp: "死のデッキ破壊ウイルス", en: "Crush Card Virus", ch: "死のデッキ破壊ウイルス" },
      { jp: "現世と冥界の逆転", en: "Exchange of the Spirit", ch: "現世と冥界の逆転" },
      { jp: "王宮の勅命", en: "Imperial Order", ch: "王宮の勅命" },
      { jp: "ラストバトル！", en: "Last Turn", ch: "ラストバトル！" },
      { jp: "破壊輪", en: "Ring of Destruction", ch: "破壊輪" },
      { jp: "第六感", en: "Sixth Sense", ch: "第六感" },
      { jp: "刻の封印", en: "Time Seal", ch: "刻の封印" },
    ],
    limited: [
      { jp: "ＢＦ－疾風のゲイル", en: "Blackwing - Gale the Whirlwind", ch: "ＢＦ－疾風のゲイル" },
      { jp: "ＢＦ－月影のカルート", en: "Blackwing - Kalut the Moon Shadow", ch: "ＢＦ－月影のカルート" },
      { jp: "氷結界の龍 ブリューナク", en: "Brionac, Dragon of the Ice Barrier", ch: "冰结界之龙 光枪龙" },
      { jp: "ダーク・アームド・ドラゴン", en: "Dark Armed Dragon", ch: "暗黑武装龙" },
      { jp: "ダンディライオン", en: "Dandylion", ch: "蒲公英狮" },
      { jp: "Ｅ・ＨＥＲＯ エアーマン", en: "Elemental HERO Stratos", ch: "元素英雄 天空侠" },
      { jp: "封印されしエクゾディア", en: "Exodia the Forbidden One", ch: "封印されしエクゾディア" },
      { jp: "剣闘獣ベストロウリィ", en: "Gladiator Beast Bestiari", ch: "剣闘獣ベストロウリィ" },
      { jp: "冥府の使者ゴーズ", en: "Gorz the Emissary of Darkness", ch: "冥府之使者 格斯" },
      { jp: "オネスト", en: "Honest", ch: "欧尼斯特" },
      { jp: "封印されし者の左腕", en: "Left Arm of the Forbidden One", ch: "封印されし者の左腕" },
      { jp: "封印されし者の左足", en: "Left Leg of the Forbidden One", ch: "封印されし者の左足" },
      { jp: "ライトロード・サモナー ルミナス", en: "Lumina, Lightsworn Summoner", ch: "ライトロード・サモナー ルミナス" },
      { jp: "マシュマロン", en: "Marshmallon", ch: "マシュマロン" },
      { jp: "馬頭鬼", en: "Mezuki", ch: "馬頭鬼" },
      { jp: "メンタルマスター", en: "Mind Master", ch: "メンタルマスター" },
      { jp: "メタモルポット", en: "Morphing Jar", ch: "メタモルポット" },
      { jp: "ネクロフェイス", en: "Necroface", ch: "ネクロフェイス" },
      { jp: "ネクロ・ガードナー", en: "Necro Gardna", ch: "ネクロ・ガードナー" },
      { jp: "Ｎ・グラン・モール", en: "Neo-Spacian Grand Mole", ch: "新空间侠 大地鼹鼠" },
      { jp: "深淵の暗殺者", en: "Night Assailant", ch: "深淵の暗殺者" },
      { jp: "ゾンビキャリア", en: "Plaguespreader Zombie", ch: "ゾンビキャリア" },
      { jp: "封印されし者の右腕", en: "Right Arm of the Forbidden One", ch: "封印されし者の右腕" },
      { jp: "封印されし者の右足", en: "Right Leg of the Forbidden One", ch: "封印されし者の右足" },
      { jp: "クリッター", en: "Sangan", ch: "三眼怪" },
      { jp: "召喚僧サモンプリースト", en: "Summoner Monk", ch: "召唤僧" },
      { jp: "トラゴエディア", en: "Tragoedia", ch: "特拉戈迪亚" },
      { jp: "氷結界の龍 トリシューラ", en: "Trishula, Dragon of the Ice Barrier", ch: "冰结界之龙 三叉龙" },
      { jp: "高等儀式術", en: "Advanced Ritual Art", ch: "高等儀式術" },
      { jp: "闇の誘惑", en: "Allure of Darkness", ch: "暗之诱惑" },
      { jp: "黒い旋風", en: "Black Whirlwind", ch: "黒い旋風" },
      { jp: "月の書", en: "Book of Moon", ch: "月之书" },
      { jp: "異次元からの埋葬", en: "Burial from a Different Dimension", ch: "異次元からの埋葬" },
      { jp: "手札抹殺", en: "Card Destruction", ch: "手札抹殺" },
      { jp: "光の援軍", en: "Charge of the Light Brigade", ch: "光之援军" },
      { jp: "ブラック・ホール", en: "Dark Hole", ch: "黑洞" },
      { jp: "デステニー・ドロー", en: "Destiny Draw", ch: "デステニー・ドロー" },
      { jp: "緊急テレポート", en: "Emergency Teleport", ch: "緊急テレポート" },
      { jp: "おろかな埋葬", en: "Foolish Burial", ch: "愚蠢的埋葬" },
      { jp: "未来融合－フューチャー・フュージョン", en: "Future Fusion", ch: "未来融合" },
      { jp: "六武の門", en: "Gateway of the Six", ch: "六武之门" },
      { jp: "ハリケーン", en: "Giant Trunade", ch: "飓风" },
      { jp: "インフェルニティガン", en: "Infernity Launcher", ch: "インフェルニティガン" },
      { jp: "レベル制限Ｂ地区", en: "Level Limit - Area B", ch: "等级限制B地区" },
      { jp: "リミッター解除", en: "Limiter Removal", ch: "リミッター解除" },
      { jp: "精神操作", en: "Mind Control", ch: "精神操作" },
      { jp: "モンスターゲート", en: "Monster Gate", ch: "モンスターゲート" },
      { jp: "死者蘇生", en: "Monster Reborn", ch: "死者苏生" },
      { jp: "ワン・フォー・ワン", en: "One for One", ch: "一对一" },
      { jp: "名推理", en: "Reasoning", ch: "名推理" },
      { jp: "増援", en: "Reinforcement of the Army", ch: "增援" },
      { jp: "スケープ・ゴート", en: "Scapegoat", ch: "スケープ・ゴート" },
      { jp: "光の護封剣", en: "Swords of Revealing Light", ch: "光の護封剣" },
      { jp: "リビングデッドの呼び声", en: "Call of the Haunted", ch: "活死人的呼声" },
      { jp: "停戦協定", en: "Ceasefire", ch: "停戦協定" },
      { jp: "グラヴィティ・バインド－超重力の網－", en: "Gravity Bind", ch: "グラヴィティ・バインド－超重力の網－" },
      { jp: "マジカル・エクスプロージョン", en: "Magical Explosion", ch: "マジカル・エクスプロージョン" },
      { jp: "マインドクラッシュ", en: "Mind Crush", ch: "精神污染" },
      { jp: "聖なるバリア－ミラーフォース－", en: "Mirror Force", ch: "神圣防护罩 -反射镜力-" },
      { jp: "異次元からの帰還", en: "Return from the Different Dimension", ch: "異次元からの帰還" },
      { jp: "王宮の弾圧", en: "Royal Oppression", ch: "王宫的弹压" },
      { jp: "神の宣告", en: "Solemn Judgment", ch: "神之宣告" },
      { jp: "転生の予言", en: "The Transmigration Prophecy", ch: "转生的预言" },
      { jp: "激流葬", en: "Torrential Tribute", ch: "激流葬" },
      { jp: "ダスト・シュート", en: "Trap Dustshoot", ch: "滑槽" },
      { jp: "光の護封壁", en: "Wall of Revealing Light", ch: "光の護封壁" },
    ],
    semiLimited: [
      { jp: "大天使クリスティア", en: "Archlord Kristya", ch: "大天使 克里斯提亚" },
      { jp: "カードガンナー", en: "Card Trooper", ch: "卡片炮击士" },
      { jp: "デブリ・ドラゴン", en: "Debris Dragon", ch: "デブリ・ドラゴン" },
      { jp: "Ｄ－ＨＥＲＯ ディアボリックガイ", en: "Destiny HERO - Malicious", ch: "Ｄ－ＨＥＲＯ ディアボリックガイ" },
      { jp: "裁きの龍", en: "Judgment Dragon", ch: "裁きの龍" },
      { jp: "ローンファイア・ブロッサム", en: "Lonefire Blossom", ch: "ローンファイア・ブロッサム" },
      { jp: "魂を削る死霊", en: "Spirit Reaper", ch: "魂を削る死霊" },
      { jp: "連鎖爆撃", en: "Chain Strike", ch: "連鎖爆撃" },
      { jp: "魔法石の採掘", en: "Magical Stone Excavation", ch: "魔法石の採掘" },
      { jp: "巨大化", en: "Megamorph", ch: "巨大化" },
      { jp: "サイクロン", en: "Mystical Space Typhoon", ch: "旋风" },
      { jp: "オーバーロード・フュージョン", en: "Overload Fusion", ch: "オーバーロード・フュージョン" },
      { jp: "王家の生け贄", en: "Royal Tribute", ch: "王家的牲祭" },
      { jp: "奈落の落とし穴", en: "Bottomless Trap Hole", ch: "奈落的落穴" },
      { jp: "ゴッドバードアタック", en: "Icarus Attack", ch: "ゴッドバードアタック" },
      { jp: "魔法の筒", en: "Magic Cylinder", ch: "魔法の筒" },
      { jp: "おジャマトリオ", en: "Ojama Trio", ch: "おジャマトリオ" },
      { jp: "神の警告", en: "Solemn Warning", ch: "神之警告" },
    ],
  },
  decks: [
    {
      slug: "gravekeepers-kanpatei-1st",
      tier: "Tier 1",
      difficulty: 3,
      accentColor: "from-purple-600 to-indigo-600",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "寒波亭 エリア予選 愛知 With 193 名駅店",
        date: "2026/10/03",
        pilot: "menaka",
        sourceUrl: "https://x.com/kanpatei1103/status/2106540664905503056",
        mainCount: 41,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "墓守（Gravekeeper's）",
        en: "Gravekeeper's (Kanpatei 1st)",
        ch: "守墓（寒波亭冠军）",
        kr: "묘지기 (한파정 우승)",
        es: "Cuidadores de Tumbas (1.º Kanpatei)",
      },
      tagline: {
        jp: "《王家の生け贄》をサイドへ回し単体性能と《次元幽閉》×3で制圧した寒波亭エリア予選優勝構築",
        en: "1st Place Kanpatei Aichi: Main-deck Thunder King & Breaker with Royal Tribute moved to Side",
        ch: "将王家的牲祭移至副卡、以高单卡质量与3张次元幽闭夺得寒波亭爱知预选冠军",
        kr: "《왕가의 제물》을 사이드로 내리고 단품 성능과 《차원 유폐》×3으로 우승한 한파정 구축",
        es: "Campeón en Kanpatei Aichi: Tributo Real al Side Deck y control sólido con Prisión Dimensional ×3",
      },
      overview: {
        jp: "寒波亭エリア予選愛知で優勝を果たしたmenaka選手の墓守構築。コンボ依存度の高い《王家の生け贄》をあえてサイドデッキへ落とし、《ライオウ》×2・《魔導戦士 ブレイカー》×2・《カードガンナー》などネクロバレーなしでも戦える単体スペックの高いカードをメインに採用。《墓守の偵察者》（守備2000/2500）を超えるために相手が出した大型モンスターを《次元幽閉》×3で確実に除外する美しいゲームプランです。",
        en: "Piloted by menaka to 1st Place at Kanpatei Aichi. Intentionally moves Royal Tribute to the Side Deck to cut dead draws without Necrovalley, replacing it with standalone powerhouses (Thunder King Rai-Oh ×2, Breaker ×2) and 3 Dimensional Prison to punish high-ATK monsters forced out against Gravekeeper's Spy.",
        ch: "menaka选手夺得寒波亭爱知预选赛冠军的守墓构筑。果断将依赖王家长眠之谷的王家的牲祭放入副卡，主卡投入雷王×2与魔导战士破坏者×2保证无场地时的单卡强度，并用3张次元幽闭精准除外对手为了打过侦察者而叫出的大型怪兽。",
        kr: "한파정 아이치 예선에서 menaka 선수가 우승한 묘지기 구축입니다. 네크로밸리가 없을 때 말리는 《왕가의 제물》을 사이드로 돌리고 번개왕·브레이커 등 단품 성능이 높은 카드를 메인 투입, 정찰자를 뚫으려 나온 대형 몬스터를 차원 유폐 3장으로 확실히 제외합니다.",
        es: "Lista campeona de menaka en Kanpatei Aichi. Mueve Tributo Real al Side Deck para evitar manos muertas sin Necrovalle, reforzando el Main con Rai-Oh ×2, Breaker ×2 y Prisión Dimensional ×3 para castigar a los monstruos grandes que intentan superar a Espía.",
      },
      strengths: {
        jp: [
          "《王家の眠る谷－ネクロバレー》が代行天使・ジャンド・暗黒界・HEROの墓地利用を根底から封殺",
          "《墓守の石版》×3による驚異的なリソース回復力で長期戦に無類の強さを誇る",
          "サイド《超融合》×2＋HERO融合5種でHEROビート対面も鮮やかに攻略",
        ],
        en: [
          "Necrovalley shuts down Agents, Plant Synchro, HERO Miracle Fusion, and Dark World simultaneously",
          "3 Gravekeeper's Stele provide unmatched late-game card advantage",
          "Side-deck Super Polymerization ×2 + 5 HERO Fusions turns the HERO Beat matchup around",
        ],
        ch: [
          "王家长眠之谷从根源封锁代行、废二、英雄奇迹融合与暗黑界的墓地资源",
          "3张守墓的石板带来长盘极强的资源回收能力",
          "副卡超融合×2搭配5张英雄融合怪兽，有效反制英雄节拍",
        ],
        kr: [
          "네크로밸리로 대행천사·정크도플·히어로의 묘지 자원을 원천 봉쇄",
          "묘지기의 석판 3장으로 장기전 압도적 아드 회복",
          "사이드 초융합 2장 + 히어로 융합 패키지로 히어로 비트 완벽 대응",
        ],
        es: [
          "Necrovalle bloquea el Cementerio de Agents, Plant Synchro y Fusión Milagrosa de HERO",
          "3 Estela del Cuidador de Tumbas garantizan ventaja infinita en partidas largas",
          "Side Deck con Súper Polimerización ×2 + Fusiones HERO domina el cruce contra HERO Beat",
        ],
      },
      weaknesses: {
        jp: [
          "《サイクロン》《砂塵の大竜巻》でネクロバレーを割られた直後の展開ケアが必要",
          "《墓守の偵察者》セットに対して《抹殺の使徒》や《スノーマンイーター》を当てられるとテンポを失う",
        ],
        en: [
          "Must protect Necrovalley or play tight when opponents snipe it with MST/Dust Tornado",
          "Vulnerable to Nobleman of Crossout or non-battle removal on set Gravekeeper's Spy",
        ],
        ch: [
          "王谷被旋风或沙尘解掉后的防线衔接需谨慎规划",
          "盖放侦察者惧怕抹杀之使徒或非战破手段",
        ],
        kr: [
          "네크로밸리가 싸이크론·모래 먼지에 파괴된 직후의 템포 관리 필요",
          "정찰자 세트에 대한 비전투 제거 카드 경계 필요",
        ],
        es: [
          "Requiere proteger Necrovalle contra Tifón y Tornado de Polvo",
          "Espía boca abajo sufre contra remoción que no sea por batalla",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "偵察者リバース → 末裔リクルート＆盤面破壊",
            en: "Spy Flip → Recruit Descendant & Pop Threats",
            ch: "侦察者反转 → 拉末裔炸场",
            kr: "정찰자 리버스 → 말예 리크루트 & 필드 파괴",
            es: "Volteo de Espía → Invocar Descendiente y Destruir",
          },
          steps: {
            jp: "ネクロバレー適用下で守備2500の《墓守の偵察者》を反転し《墓守の末裔》をリクルート。偵察者をリリースして相手の厄介なモンスターや伏せを破壊し、墓地へ送られた墓守を《墓守の石版》で即回収して次ターンへ繋ぐ。",
            en: "Flip Spy (2500 DEF under Necrovalley) to summon Descendant, tribute Spy to pop a key threat, then recycle both Gravekeepers with Gravekeeper's Stele for relentless +1s.",
            ch: "王谷加持下反转2500守备的侦察者拉出末裔，解放侦察者炸毁对手关键卡，再用守墓的石板回收墓地怪兽持续赚卡。",
            kr: "네크로밸리 아래 수비 2500 정찰자를 리버스해 말예를 불러오고, 정찰자를 릴리스해 상대 핵심 카드를 파괴한 뒤 석판으로 회수합니다.",
            es: "Voltea a Espía (2500 DEF) para traer a Descendiente, sacrifícalo para destruir una amenaza clave y recicla ambos con Estela.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "代行天使 / ジャンド", en: "Agents / Plant Synchro", ch: "代行天使 / 废二", kr: "대행천사 / 정크도플", es: "Agents / Plant Synchro" },
          rating: "Favored",
          note: {
            jp: "ネクロバレーがクリスティア・ヒュペリオン・蘇生札すべてに劇的に刺さる。",
            en: "Necrovalley cripples Hyperion, Kristya, Junk Synchron, and Spore/Bulb simultaneously.",
            ch: "王谷同时封杀许珀里翁、克里斯提亚与植物墓地苏生。",
            kr: "네크로밸리가 히페리온·크리스티아·식물 묘지 소생을 동시에 무력화.",
            es: "Necrovalle inutiliza a Hyperion, Kristya, Sincrón Basura y Plantas a la vez.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Even",
          note: {
            jp: "メインはネクロバレーでミラクル・ヒロブラを封じ、サイド後は《超融合》×2でさらに有利を取る。",
            en: "Necrovalley stops Miracle Fusion & Hero Blast; side Super Poly ×2 to punish their board.",
            ch: "主卡王谷封锁奇迹融合与英雄爆破，换边后用超融合压制。",
            kr: "메인 네크로밸리로 미러클·히어로 블래스트를 막고 사이드 초융합으로 압박.",
            es: "Necrovalle apaga Fusión Milagrosa; en Side mete Súper Polimerización ×2.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("墓守の司令官", "Gravekeeper's Commandant", 3, "守墓的司令官"),
          c("墓守の偵察者", "Gravekeeper's Spy", 3, "守墓的侦察者"),
          c("墓守の末裔", "Gravekeeper's Descendant", 2, "守墓的末裔"),
          c("墓守の番兵", "Gravekeeper's Guard", 1, "守墓的番兵"),
          c("墓守の暗殺者", "Gravekeeper's Assailant", 1, "守墓的暗杀者"),
          c("魔導戦士 ブレイカー", "Breaker the Magical Warrior", 2, "魔导战士 破坏者"),
          c("ライオウ", "Thunder King Rai-Oh", 2, "雷王"),
          c("カードガンナー", "Card Trooper", 1, "卡片炮击士"),
        ],
        spells: [
          c("王家の眠る谷－ネクロバレー", "Necrovalley", 3, "王家长眠之谷"),
          c("墓守の石版", "Gravekeeper's Stele", 3, "守墓的石板"),
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦虚之壶"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("月の書", "Book of Moon", 1, "月之书"),
        ],
        traps: [
          c("次元幽閉", "Dimensional Prison", 3, "次元幽闭"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("盗賊の七つ道具", "Seven Tools of the Bandit", 2, "盗贼的七道具"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩 -反射镜力-"),
          c("王宮の弾圧", "Royal Oppression", 1, "王宫的弹压"),
        ],
        extra: [
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "嵌合要塞龙"),
          c("E・HERO The シャイニング", "Elemental HERO The Shining", 1, "元素英雄 闪光侠"),
          c("E・HERO ガイア", "Elemental HERO Gaia", 1, "元素英雄 大地侠"),
          c("E・HERO エスクリダオ", "Elemental HERO Escuridao", 1, "元素英雄 幽暗侠"),
          c("E・HERO アブソルートZero", "Elemental HERO Absolute Zero", 1, "元素英雄 绝对零度侠"),
          c("V・HERO アドレイション", "Vision HERO Adoration", 1, "幻影英雄 崇拜人"),
          c("インヴェルズ・ローチ", "Steelswarm Roach", 1, "侵入魔鬼·蟑螂"),
          c("発条機甲ゼンマイスター", "Wind-Up Zenmaister", 1, "发条机甲 发条大师"),
          c("カチコチドラゴン", "Kachi Kochi Dragon", 1, "硬梆梆龙"),
          c("イビリチュア・メロウガイスト", "Evigishki Merrowgeist", 1, "邪遗式人鱼风灵"),
          c("No.39 希望皇ホープ", "Number 39: Utopia", 1, "No.39 希望皇 霍普"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 2, "宝石骑士·珍珠"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
          c("ヴァイロン・ディシグマ", "Vylon Disigma", 1, "大日立方体"),
        ],
        side: [
          c("フォッシル・ダイナ パキケファロ", "Fossil Dyna Pachycephalo", 2, "化石恐龙 肿头龙"),
          c("パペット・プラント", "Puppet Plant", 2, "傀儡植物"),
          c("ライオウ", "Thunder King Rai-Oh", 1, "雷王"),
          c("王家の生け贄", "Royal Tribute", 2, "王家的牲祭"),
          c("禁じられた聖槍", "Forbidden Lance", 1, "禁忌的圣枪"),
          c("超融合", "Super Polymerization", 2, "超融合"),
          c("くず鉄のかかし", "Scrap-Iron Scarecrow", 2, "废铁稻草人"),
          c("強制脱出装置", "Compulsory Evacuation Device", 2, "强制脱出装置"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
        ],
      },
    },
    {
      slug: "quickdraw-jund-kanpatei-50th-1st",
      tier: "Tier 1",
      difficulty: 5,
      accentColor: "from-emerald-500 to-green-600",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "第50回 寒波亭 個人戦",
        date: "2026/10/10",
        pilot: "うなじゅう",
        sourceUrl: "https://x.com/kanpatei1103/status/2108874895543427514",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "クイックジャンド（罠0枚構築）",
        en: "Quickdraw Junk Doppel (Kanpatei 50th 1st)",
        ch: "无坑快抽废二（第50回寒波亭冠军）",
        kr: "퀵 정크도플 (제50회 한파정 우승)",
        es: "Quickdraw Junk Doppel (1.º Kanpatei 50)",
      },
      tagline: {
        jp: "メイン罠0枚！クイック・スティーラー・バルブ×2からクェーサー＆トリシューラを連打した第50回寒波亭優勝レシピ",
        en: "Zero-Trap 1st Place at 50th Kanpatei: Quickdraw + Level Eater + 2 Glow-Up Bulb Quasar Engine",
        ch: "主卡0陷阱！依靠快抽同调士、偷星虫与2张鳞茎连出流天类星龙的第50回寒波亭冠军构筑",
        kr: "메인 함정 0장! 퀵·스틸러·벌브×2로 퀘이사 & 트리슈라를 연타한 제50회 한파정 우승 덱",
        es: "Campeón sin trampas en Kanpatei 50: Quickdraw, Devorador de Niveles y 2 Bulbo Brillante hacia Quasar",
      },
      overview: {
        jp: "記念すべき第50回寒波亭個人戦を制したうなじゅう選手のクイックジャンド。罠カードを完全に排した40枚構築（モンスター25・魔法15）により、1103環境で無制限の《グローアップ・バルブ》×2と《レベル・スティーラー》×3を最大限に活用。《TG ハイパー・ライブラリアン》×2と《フォーミュラ・シンクロン》×2による大量ドローから、《シューティング・クェーサー・ドラゴン》や《ジャンク・デストロイヤー》で盤面を破壊し尽くします。",
        en: "Winner of the 50th Kanpatei Individual tournament (pilot: Unajuu). A fearless 0-Trap, 40-card build leveraging 2 Glow-Up Bulb (unlimited in 1103), 3 Level Eater, and 3 Quickdraw Synchron to chain Hyper Librarian draws into Shooting Quasar Dragon or Junk Destroyer blowouts.",
        ch: "第50回寒波亭个人赛冠军うなじゅう选手的无坑快抽废二。40张纯展开构筑（25怪15魔）充分发挥1103无限制的2张成长的鳞茎与3张偷星虫威力，双超图书馆员与双方程式同调士狂抽直出流天类星龙与三叉龙。",
        kr: "제50회 한파정 개인전 우승 덱(우나주 선수). 함정을 과감히 0장으로 줄이고 1103 무제한인 그로우업 벌브 2장·레벨 스틸러 3장을 극대화해 라이브러리언 대량 드로우와 슈팅 퀘이사 드래곤으로 밀어붙입니다.",
        es: "Campeón del 50.º Kanpatei Individual (piloto: Unajuu). Lista agresiva de 40 cartas sin trampas que exprime 2 Bulbo Brillante y 3 Devorador de Niveles para encadenar robos con Bibliotecario hasta Dragón Quasar Fugaz.",
      },
      strengths: {
        jp: [
          "《調律》×3・《貪欲な壺》×3・《光の援軍》による圧倒的な回転率と爆発力",
          "メイン《冥府の使者ゴーズ》＋《エフェクト・ヴェーラー》×3でノー罠でも防御を担保",
          "《ジャンク・デストロイヤー》《ジャンク・アーチャー》《ドリル・ウォリアー》の多彩なクイック対応EX",
        ],
        en: [
          "Explosive consistency via 3 Tuning, 3 Pot of Avarice, and Charge of the Light Brigade",
          "Gorz + 3 Effect Veiler cover defense without diluting combo hands with traps",
          "Full Synchron toolbox (Drill Warrior, Junk Archer, Junk Destroyer, Quasar)",
        ],
        ch: [
          "3调律、3贪欲之壶与光之援军带来惊人运转效率与爆发力",
          "主卡格斯与3张效果遮蒙者在无红坑前提下提供关键防御",
          "钻头战士、废品破坏者与流天类星龙构成极全同调工具箱",
        ],
        kr: [
          "조율 3·탐욕의 항아리 3·빛의 원군을 통한 압도적 회전력",
          "고즈 + 이펙트 뵐러 3장으로 함정 없이도 방어력 확보",
          "드릴 워리어·정크 디스트로이어·퀘이사 등 다채로운 싱크로 툴박스",
        ],
        es: [
          "Explosividad increíble con 3 Afinación, 3 Olla de la Avaricia y Carga de la Brigada",
          "Gorz + 3 Ocultador de Efectos cubren defensa sin atascar combos con trampas",
          "Caja de herramientas completa: Guerrero Taladro, Destructor Basura y Quasar",
        ],
      },
      weaknesses: {
        jp: [
          "《王宮の弾圧》《大天使クリスティア》《ネクロバレー》などの墓地・特召ロックに弱い",
          "サイド後は《王宮のお触れ》×2・《カオスポッド》×2・《邪神の大災害》でメタを徹底破壊",
        ],
        en: [
          "Vulnerable to Royal Oppression, Archlord Kristya, and Necrovalley",
          "Sides 2 Royal Decree, 2 Morphing Jar #2, and Malevolent Catastrophe to clear hate",
        ],
        ch: [
          "惧怕王宫的弹压、大天使克里斯提亚与王家长眠之谷",
          "换边通过2张王宫的通告与邪神大灾害反制红坑",
        ],
        kr: [
          "왕궁의 탄압·크리스티아·네크로밸리 등 특소/묘지 봉쇄에 취약",
          "사이드 왕궁의 포고령 2장·카오스 포드 2장으로 메타 돌파",
        ],
        es: [
          "Sufre ante Opresión Real, Archlord Kristya y Necrovalle",
          "Side Deck preparado con 2 Decreto Real y Catástrofe Malévola",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "クイック＋ダンディ（or スティーラー）→ ライブラリアン＆クェーサー",
            en: "Quickdraw + Dandylion/Level Eater → Librarian & Quasar",
            ch: "快抽同调士 + 蒲公英/偷星虫 → 图书馆员与流天类星龙",
            kr: "퀵 + 댄디/스틸러 → 라이브러리언 & 퀘이사",
            es: "Quickdraw + Dandylion/Devorador → Bibliotecario y Quasar",
          },
          steps: {
            jp: "《クイック・シンクロン》のコストで《ダンディライオン》や《レベル・スティーラー》を落としつつ展開。《ロード・ウォリアー》や《ジャンク・シンクロン》＋《ドッペル・ウォリアー》から《TG ハイパー・ライブラリアン》を並べてドローを加速し、《シューティング・クェーサー・ドラゴン》着地を狙う。",
            en: "Discard Dandylion or Level Eater for Quickdraw Synchron, climb via Road Warrior or Junk + Doppel into Hyper Librarian + Formula Synchron draws, culminating in Shooting Quasar Dragon.",
            ch: "快抽同调士丢弃蒲公英狮或偷星虫展开，衔接废品+二重身与超图书馆员抽卡，最终直出流天类星龙。",
            kr: "퀵 싱크론 코스트로 댄디라이언·스틸러를 묘지로 보내고 정크+도플과 라이브러리언 드로우를 연계해 슈팅 퀘이사 드래곤으로 이어갑니다.",
            es: "Descarta Dandylion o Devorador para Quickdraw, enlaza Sincrón Basura + Guerrerodoble con Bibliotecario y Fórmula para llegar a Quasar.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "TGガジェット / HERO", en: "TG Gadget / HERO", ch: "TG齿轮 / 英雄", kr: "TG 가제트 / 히어로", es: "TG Gadget / HERO" },
          rating: "Favored",
          note: {
            jp: "《ジャンク・デストロイヤー》と《ハリケーン》で伏せを吹き飛ばせばワンキル圏内。",
            en: "Junk Destroyer and Giant Trunade tear apart backrow-reliant boards.",
            ch: "废品破坏者与飓风拆掉后场即可一波带走。",
            kr: "정크 디스트로이어와 허리케인으로 후열을 정리하면 단숨에 원킬.",
            es: "Destructor Basura y Trunade Gigante destrozan campos dependientes de trampas.",
          },
        },
        {
          opponent: { jp: "墓守 / 兎ラギア", en: "Gravekeeper's / Lagia", ch: "守墓 / 兔龙", kr: "묘지기 / 토끼 라기아", es: "Gravekeeper's / Lagia" },
          rating: "Unfavored",
          note: {
            jp: "《ライトロード・ハンター ライコウ》×3の裏守備セットとサイドの《王宮のお触れ》が突破口。",
            en: "Rely on 3 Ryko, Lightsworn Hunter sets and side-deck Royal Decree.",
            ch: "依靠3张光道猎犬雷光与副卡王宫的通告寻找突破口。",
            kr: "라이코 3장 세트와 사이드 왕궁의 포고령이 핵심 돌파 수단.",
            es: "Apóyate en 3 Ryko boca abajo y Decreto Real tras Side Deck.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("クイック・シンクロン", "Quickdraw Synchron", 3, "速攻同调士"),
          c("ジャンク・シンクロン", "Junk Synchron", 3, "废品同调士"),
          c("ドッペル・ウォリアー", "Doppelwarrior", 3, "二重身战士"),
          c("ライトロード・ハンター ライコウ", "Ryko, Lightsworn Hunter", 3, "光道猎犬 雷光"),
          c("レベル・スティーラー", "Level Eater", 3, "偷星虫"),
          c("エフェクト・ヴェーラー", "Effect Veiler", 3, "效果遮蒙者"),
          c("グローアップ・バルブ", "Glow-Up Bulb", 2, "成长的鳞茎"),
          c("ダーク・アームド・ドラゴン", "Dark Armed Dragon", 1, "暗黑武装龙"),
          c("アンノウン・シンクロン", "Unknown Synchron", 1, "未知同调士"),
          c("ダンディライオン", "Dandylion", 1, "蒲公英狮"),
          c("クリッター", "Sangan", 1, "三眼怪"),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
        ],
        spells: [
          c("調律", "Tuning", 3, "调律"),
          c("貪欲な壺", "Pot of Avarice", 3, "贪欲之壶"),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("ハリケーン", "Giant Trunade", 1, "飓风"),
          c("おろかな埋葬", "Foolish Burial", 1, "愚蠢的埋葬"),
          c("ワン・フォー・ワン", "One for One", 1, "一对一"),
          c("光の援軍", "Charge of the Light Brigade", 1, "光之援军"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("闇の誘惑", "Allure of Darkness", 1, "暗之诱惑"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
        ],
        traps: [],
        extra: [
          c("フォーミュラ・シンクロン", "Formula Synchron", 2, "方程式同调士"),
          c("TG ハイパー・ライブラリアン", "T.G. Hyper Librarian", 2, "科技属 超图书馆员"),
          c("アームズ・エイド", "Armory Arm", 1, "武器手套"),
          c("ジャンク・ウォリアー", "Junk Warrior", 1, "废品战士"),
          c("ドリル・ウォリアー", "Drill Warrior", 1, "钻头战士"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("ジャンク・アーチャー", "Junk Archer", 1, "废品弓手"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("ジャンク・バーサーカー", "Junk Berserker", 1, "废品狂战士"),
          c("ジャンク・デストロイヤー", "Junk Destroyer", 1, "废品破坏者"),
          c("ロード・ウォリアー", "Road Warrior", 1, "王道战士"),
          c("氷結界の龍 トリシューラ", "Trishula, Dragon of the Ice Barrier", 1, "冰结界之龙 三叉龙"),
          c("シューティング・クェーサー・ドラゴン", "Shooting Quasar Dragon", 1, "流天类星龙"),
        ],
        side: [
          c("D.D.クロウ", "D.D. Crow", 2, "D.D.乌鸦"),
          c("カオスポッド", "Morphing Jar #2", 2, "混沌壶"),
          c("パペット・プラント", "Puppet Plant", 2, "傀儡植物"),
          c("エレクトリック・ワーム", "Electric Virus", 1, "电虫"),
          c("トラゴエディア", "Tragoedia", 1, "特拉戈迪亚"),
          c("グレイブ・スクワーマー", "Grave Squirmer", 1, "墓地蠕动者"),
          c("我が身を盾に", "My Body as a Shield", 1, "以我身为盾"),
          c("サイクロン", "Mystical Space Typhoon", 1, "旋风"),
          c("邪神の大災害", "Malevolent Catastrophe", 1, "邪神的大灾害"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
          c("王宮のお触れ", "Royal Decree", 2, "王宫的通告"),
        ],
      },
    },
    {
      slug: "hero-beat-ddwl-kanpatei-2nd",
      tier: "Tier 1",
      difficulty: 3,
      accentColor: "from-sky-500 to-blue-600",
      tournamentResult: {
        placement: "準優勝",
        placementLocalized: PLACEMENT_2ND,
        tournamentName: "寒波亭 エリア予選 愛知 With 193 名駅店",
        date: "2026/10/03",
        pilot: "エアトス",
        sourceUrl: "https://x.com/kanpatei1103/status/2106540664905503056",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "HEROビート（異次元の女戦士3積型）",
        en: "HERO Beat — D.D. Warrior Lady (Kanpatei 2nd)",
        ch: "女战士英雄节拍（寒波亭亚军）",
        kr: "히어로 비트·이차원의 여전사형 (한파정 준우승)",
        es: "HERO Beat — D.D. Warrior Lady (2.º Kanpatei)",
      },
      tagline: {
        jp: "モンスター僅か9枚！《異次元の女戦士》×3＆《超融合》×3で環境上位を薙ぎ倒した寒波亭準優勝構築",
        en: "Ultra-lean 9-Monster HERO Beat running 3 D.D. Warrior Lady & 3 Main-Deck Super Polymerization",
        ch: "仅9只怪兽！3张异次元女战士搭配主卡3张超融合斩获寒波亭亚军的精锐构筑",
        kr: "몬스터 단 9장! 《이차원의 여전사》×3 & 메인 《초융합》×3으로 준우승한 정예 히어로 비트",
        es: "HERO Beat ultra-compacto de 9 monstruos con 3 D.D. Warrior Lady y 3 Súper Polimerización de Main",
      },
      overview: {
        jp: "寒波亭エリア予選愛知で準優勝したエアトス選手のHEROビート。モンスターを9枚に絞り込み、《増援》サーチ・《オネスト》対応・《E・HERO The シャイニング》の融合素材・厄介な偵察者やクリスティアを除外できる《異次元の女戦士》を3枚フル投入。メインから《超融合》×3・《ヒーロー・ブラスト》×3を構えることで、あらゆる大型制圧モンスターを無力化します。",
        en: "2nd Place at Kanpatei Aichi (pilot: Eatos). Runs just 9 monsters, maximizing 3 D.D. Warrior Lady (searchable via ROTA, LIGHT for The Shining & Honest, banishes Spy/Kristya) alongside 3 main-deck Super Polymerization and 3 Hero Blast.",
        ch: "エアトス选手在寒波亭爱知预选获得亚军的英雄节拍。仅投入9只怪兽，满编3张异次元女战士（可增援检索、光属性契合闪光侠与欧尼斯特、并可除外侦察者与克里斯提亚），配合主卡3张超融合化解一切大型压制终端。",
        kr: "한파정 아이치 준우승 에아토스 선수의 히어로 비트. 몬스터를 9장으로 압축하고 《이차원의 여전사》 3장(증원 서치·광속성·정찰자/크리스티아 제외)과 메인 《초융합》 3장을 투입해 모든 대형 몬스터를 무력화합니다.",
        es: "Subcampeón en Kanpatei Aichi (piloto: Eatos). Solo 9 monstruos con 3 D.D. Warrior Lady (buscable por Refuerzo, LUZ para El Brillante y Honesto) junto a 3 Súper Polimerización en Main Deck.",
      },
      strengths: {
        jp: [
          "《超融合》×3と全6属性のHERO融合により、相手のどんな属性の盤面も1枚で解決",
          "《異次元の女戦士》×3が墓守・代行天使・ラギアすべての回答になる",
          "サイドの《カラクリ忍者 参参九》×3＋《スキルドレイン》×3でメタ耐性も万全",
        ],
        en: [
          "3 Super Polymerization + full 6-Attribute HERO Extra Deck answers any boss monster",
          "3 D.D. Warrior Lady cleanly out Spy, Kristya, Lagia, and Zenmaines",
          "Side Deck packs 3 Karakuri Ninja mdl 339 (EARTH for Gaia) and 3 Skill Drain",
        ],
        ch: [
          "3张超融合配齐6属性英雄额外，一卡化解对手任何属性终端",
          "3张异次元女战士通杀守墓侦察者、克里斯提亚与进化帝拉基亚",
          "副卡3张机巧忍者参参九（地属性可超融合大地侠）与3张技抽针对力十足",
        ],
        kr: [
          "초융합 3장 + 6속성 히어로 융합으로 어떤 보스 몬스터도 돌파",
          "이차원의 여전사 3장이 묘지기·크리스티아·라기아 모두에 유효",
          "사이드 자동기계 닌자 339(땅속성) 3장 + 스킬 드레인 3장으로 완벽 대응",
        ],
        es: [
          "3 Súper Polimerización + Fusiones HERO de los 6 Atributos resuelven cualquier jefe",
          "3 D.D. Warrior Lady eliminan a Espía, Kristya y Lagia sin destruir",
          "Side Deck con 3 Ninja Karakuri 339 y 3 Drenaje de Habilidad",
        ],
      },
      weaknesses: {
        jp: [
          "モンスター9枚構成のため、《ライオウ》や《ネクロバレー》でサーチ・回収を止められると手札のバランスが崩れやすい",
        ],
        en: [
          "With only 9 monsters, early Thunder King Rai-Oh or Necrovalley demands careful play",
        ],
        ch: [
          "怪兽仅9只，前期被雷王或王谷封锁检索与回收时需谨慎运作",
        ],
        kr: [
          "몬스터 9장 구성 특성상 초반 번개왕·네크로밸리에 대한 세심한 대처 필요",
        ],
        es: [
          "Con solo 9 monstruos, Rai-Oh o Necrovalle tempranos exigen jugar con mucha disciplina",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "アナザー・ネオス＋デュアルスパーク＆ヒーロー・ブラストの無限循環",
            en: "Neos Alius + Gemini Spark + Hero Blast Loop",
            ch: "次新宇侠 + 二重电光 & 英雄爆破资源循环",
            kr: "어나더 네오스 + 듀얼 스파크 & 히어로 블래스트 순환",
            es: "Ciclo Neos Alius + Chispa Géminis + Explosión de Héroe",
          },
          steps: {
            jp: "アナザー・ネオスへの除去にチェーンして《デュアルスパーク》で1破壊＆1ドロー→墓地のアナザーを《ヒーロー・ブラスト》で回収しつつ相手モンスター破壊→最後に《ミラクル・フュージョン》でシャイニングへ繋ぐ。",
            en: "Chain Gemini Spark to removal on Neos Alius (+0 with draw), recover Alius with Hero Blast while popping a monster, then banish them with Miracle Fusion into The Shining.",
            ch: "连锁对手解场发动二重电光一炸一抽，再用英雄爆破回收次新宇侠并炸怪，最后奇迹融合闪光侠终结。",
            kr: "상대 제거에 듀얼 스파크를 체인해 1파괴 1드로우, 히어로 블래스트로 회수 겸 파괴 후 미러클 퓨전으로 더 샤이닝을 소환합니다.",
            es: "Encadena Chispa Géminis a remoción, recupera a Neos Alius con Explosión de Héroe destruyendo un monstruo y remata con Fusión Milagrosa.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "代行天使 / 兎ラギア", en: "Agents / Dino Rabbit", ch: "代行天使 / 兔龙", kr: "대행천사 / 토끼 라기아", es: "Agents / Dino Rabbit" },
          rating: "Favored",
          note: {
            jp: "《超融合》はラギアにもチェーンされず、光属性の代行天使はシャイニングの格好の餌になる。",
            en: "Super Poly cannot be negated by Lagia and absorbs LIGHT Agents directly into The Shining.",
            ch: "超融合无法被拉基亚连锁，且光属性代行天使可直接融合闪光侠。",
            kr: "초융합은 라기아로 막을 수 없으며 빛속성 대행천사는 샤이닝 소재로 완벽.",
            es: "Súper Polimerización ignora a Lagia y absorbe a los Agents de LUZ en El Brillante.",
          },
        },
        {
          opponent: { jp: "墓守", en: "Gravekeeper's", ch: "守墓", kr: "묘지기", es: "Gravekeeper's" },
          rating: "Unfavored",
          note: {
            jp: "ネクロバレー下ではミラクル・ヒロブラが機能しないため、《サイクロン》と《異次元の女戦士》が鍵。",
            en: "Necrovalley shuts off Miracle Fusion & Hero Blast; prioritize MST and D.D. Warrior Lady.",
            ch: "王谷封锁奇迹融合与英雄爆破，需靠旋风与异次元女战士破局。",
            kr: "네크로밸리 하에서는 싸이크론과 이차원의 여전사가 핵심 해답.",
            es: "Necrovalle bloquea Fusión Milagrosa; prioriza Tifón y D.D. Warrior Lady.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("E・HERO アナザー・ネオス", "Elemental HERO Neos Alius", 3, "元素英雄 次新宇侠"),
          c("異次元の女戦士", "D.D. Warrior Lady", 3, "异次元的女战士"),
          c("E・HERO エアーマン", "Elemental HERO Stratos", 1, "元素英雄 天空侠"),
          c("E・HERO バブルマン", "Elemental HERO Bubbleman", 1, "元素英雄 水泡侠"),
          c("オネスト", "Honest", 1, "欧尼斯特"),
        ],
        spells: [
          c("E－エマージェンシーコール", "E - Emergency Call", 3, "E-紧急呼救"),
          c("ミラクル・フュージョン", "Miracle Fusion", 3, "奇迹融合"),
          c("超融合", "Super Polymerization", 3, "超融合"),
          c("デュアルスパーク", "Gemini Spark", 3, "二重电光"),
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦虚之壶"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
        ],
        traps: [
          c("ヒーロー・ブラスト", "Hero Blast", 3, "英雄爆破"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
          c("王宮の弾圧", "Royal Oppression", 1, "王宫的弹压"),
          c("くず鉄のかかし", "Scrap-Iron Scarecrow", 1, "废铁稻草人"),
          c("砂塵の大竜巻", "Dust Tornado", 1, "沙尘之大龙卷"),
        ],
        extra: [
          c("E・HERO The シャイニング", "Elemental HERO The Shining", 3, "元素英雄 闪光侠"),
          c("E・HERO ガイア", "Elemental HERO Gaia", 2, "元素英雄 大地侠"),
          c("E・HERO エスクリダオ", "Elemental HERO Escuridao", 1, "元素英雄 幽暗侠"),
          c("E・HERO アブソルートZero", "Elemental HERO Absolute Zero", 1, "元素英雄 绝对零度侠"),
          c("E・HERO Great TORNADO", "Elemental HERO Great Tornado", 1, "元素英雄 龙卷侠"),
          c("E・HERO ノヴァマスター", "Elemental HERO Nova Master", 1, "元素英雄 新星主宰"),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "嵌合要塞龙"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1, "宝石骑士·珍珠"),
          c("イビリチュア・メロウガイスト", "Evigishki Merrowgeist", 1, "邪遗式人鱼风灵"),
          c("インヴェルズ・ローチ", "Steelswarm Roach", 1, "侵入魔鬼·蟑螂"),
          c("No.39 希望皇ホープ", "Number 39: Utopia", 1, "No.39 希望皇 霍普"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
        ],
        side: [
          c("D.D.クロウ", "D.D. Crow", 3, "D.D.乌鸦"),
          c("カラクリ忍者 参参九", "Karakuri Ninja mdl 339 \"Sazank\"", 3, "机巧忍者 参参九"),
          c("E・HERO オーシャン", "Elemental HERO Ocean", 1, "元素英雄 海洋侠"),
          c("サイバー・ドラゴン", "Cyber Dragon", 1, "电子龙"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("連鎖除外", "Chain Disappearance", 3, "连锁除外"),
          c("スキルドレイン", "Skill Drain", 3, "技能抽取"),
        ],
      },
    },
    {
      slug: "dino-rabbit-6vanilla-kanpatei-50th-2nd",
      tier: "Tier 1",
      difficulty: 2,
      accentColor: "from-orange-500 to-red-600",
      tournamentResult: {
        placement: "準優勝",
        placementLocalized: PLACEMENT_2ND,
        tournamentName: "第50回 寒波亭 個人戦",
        date: "2026/10/10",
        pilot: "ますたー",
        sourceUrl: "https://x.com/kanpatei1103/status/2108874895543427514",
        mainCount: 42,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "兎ラギア（6バニラ・聖槍七つ型）",
        en: "Dino Rabbit / 6-Vanilla Lagia (Kanpatei 50th 2nd)",
        ch: "6凡骨兔龙（第50回寒波亭亚军）",
        kr: "토끼 라기아·6바닐라형 (제50회 한파정 준우승)",
        es: "Dino Rabbit 6-Vanilla Lagia (2.º Kanpatei 50)",
      },
      tagline: {
        jp: "《レスキューラビット》×3＋6バニラ＋《禁じられた聖槍》×3＆《盗賊の七つ道具》×3でラギアを完全守護",
        en: "2nd Place at 50th Kanpatei: 3 Rescue Rabbit + 6 Vanillas backed by 3 Lance & 3 Seven Tools",
        ch: "3救援兔+6凡骨配合3圣枪与3盗贼七道具，死守进化帝拉基亚的第50回寒波亭亚军构筑",
        kr: "레스큐 래빗 3 + 6바닐라에 성창 3·칠도구 3으로 라기아를 철벽 수호한 제50회 한파정 준우승 덱",
        es: "Subcampeón en Kanpatei 50: 3 Conejo Rescatador + 6 Normales protegidos por 3 Lanza y 3 Siete Herramientas",
      },
      overview: {
        jp: "第50回寒波亭個人戦で準優勝を果たしたますたー選手の兎ラギア。1103環境で無制限の《レスキューラビット》3枚を腐らせないよう、《セイバーザウルス》×3＋《ジェネティック・ワーウルフ》×3の6バニラ体制を採用。打点2000のワーウルフは《ライオウ》や《ブレイカー》を単体で戦闘破壊でき、《エヴォルカイザー・ラギア》着地後は《禁じられた聖槍》×3と《盗賊の七つ道具》×3で相手を完封します。",
        en: "2nd Place at 50th Kanpatei (pilot: Master). Runs 3 Sabersaurus + 3 Gene-Warped Warwolf (2000 ATK beats over Rai-Oh and Breaker solo) so 3 Rescue Rabbits stay live. Once Evolzar Laggia hits the board, 3 Forbidden Lance and 3 Seven Tools lock the opponent out.",
        ch: "第50回寒波亭亚军ますたー选手的6凡骨兔龙。剑角龙×3搭配基因狼人×3保证3张救援兔不卡手，2000打点狼人可单刷雷王与破坏者，进化帝拉基亚站场后以3圣枪3七道具彻底锁死对手。",
        kr: "제50회 한파정 준우승 마스터 선수의 6바닐라 토끼 라기아. 세이버사우루스 3 + 제네틱 워울프 3 구성으로 레스큐 래빗 3장의 가동률을 극대화하고, 성창 3장·칠도구 3장으로 라기아를 지켜 승리합니다.",
        es: "Subcampeón del 50.º Kanpatei (piloto: Master). 3 Sabersaurio + 3 Hombre Lobo Genético (2000 ATK sobre Rai-Oh) mantienen activos los 3 Conejos, mientras 3 Lanza Prohibida y 3 Siete Herramientas protegen a Evolzar Laggia.",
      },
      strengths: {
        jp: [
          "1枚初動の《レスキューラビット》から先攻《エヴォルカイザー・ラギア》で神の宣告内蔵制圧",
          "《ライオウ》×3・《魔導戦士 ブレイカー》×3・打点2000ワーウルフで素引きでも圧倒的ビート性能",
          "《禁じられた聖槍》×3と《盗賊の七つ道具》×3で相手の反撃罠をすべて弾き返す",
        ],
        en: [
          "1-card Rescue Rabbit establishes Turn-1 Evolzar Laggia (walking Solemn Judgment)",
          "3 Rai-Oh, 3 Breaker, and 2000 ATK Warwolf apply relentless beatdown even without Rabbit",
          "3 Forbidden Lance + 3 Seven Tools protect Laggia from virtually every trap",
        ],
        ch: [
          "单卡救援兔先攻即出自带神宣的进化帝拉基亚",
          "3雷王、3破坏者与2000打点狼人即便不抓兔子也能强力压制",
          "3圣枪+3七道具全面抵挡对手反制红坑",
        ],
        kr: [
          "원핸드 레스큐 래빗으로 선공 라기아(신의 심판 내장) 즉시 전개",
          "번개왕 3·브레이커 3·타점 2000 워울프로 맨손 비트다운 성능도 최상급",
          "성창 3 + 칠도구 3으로 상대 반격 함정을 완벽 차단",
        ],
        es: [
          "Conejo Rescatador de 1 carta planta Evolzar Laggia en Turno 1",
          "3 Rai-Oh, 3 Breaker y Hombre Lobo 2000 ATK presionan incluso sin Conejo",
          "3 Lanza Prohibida + 3 Siete Herramientas blindan a Laggia contra trampas",
        ],
      },
      weaknesses: {
        jp: [
          "《レスキューラビット》への《エフェクト・ヴェーラー》が最大の急所",
          "《超融合》や《スノーマンイーター》などラギアで無効化できない除去に注意",
        ],
        en: [
          "Effect Veiler on Rescue Rabbit is the biggest choke point",
          "Watch out for Super Polymerization and Flip effects like Snowman Eater",
        ],
        ch: [
          "救援兔最怕吃效果遮蒙者",
          "需提防超融合与雪人食者等拉基亚难以反制的解场",
        ],
        kr: [
          "레스큐 래빗에 맞는 이펙트 뵐러가 가장 큰 약점",
          "초융합·스노우맨 이터 등 라기아로 막기 어려운 제거 주의",
        ],
        es: [
          "Ocultador de Efectos sobre Conejo Rescatador es el principal punto débil",
          "Cuidado con Súper Polimerización y efectos de volteo como Comedor de Muñecos de Nieve",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "レスキューラビット → ラギア＋聖槍＋七つ道具の鉄壁布陣",
            en: "Rescue Rabbit → Evolzar Laggia + Lance/Seven Tools Lock",
            ch: "救援兔 → 进化帝拉基亚 + 圣枪/七道具铁壁",
            kr: "레스큐 래빗 → 라기아 + 성창/칠도구 철벽 포진",
            es: "Conejo Rescatador → Evolzar Laggia + Lanza/Siete Herramientas",
          },
          steps: {
            jp: "《レスキューラビット》除外→《セイバーザウルス》2体をリクルートし《エヴォルカイザー・ラギア》をエクシーズ召喚。相手の戦闘突破狙いには《禁じられた聖槍》、カウンター罠には《盗賊の七つ道具》を合わせて2ターン以内に勝負を決める。",
            en: "Banish Rescue Rabbit for 2 Sabersaurus into Evolzar Laggia; back it up with Forbidden Lance against battle/removal and Seven Tools against Solemn traps.",
            ch: "除外救援兔拉2只剑角龙叠放进化帝拉基亚，配合圣枪保战破、七道具反康陷阱迅速终结对局。",
            kr: "레스큐 래빗 제외로 세이버사우루스 2장을 불러 라기아를 소환하고, 성창과 칠도구로 완벽히 보호합니다.",
            es: "Destierra Conejo para 2 Sabersaurio en Evolzar Laggia y protégelo con Lanza Prohibida y Siete Herramientas.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ジャンド / 代行天使", en: "Plant Synchro / Agents", ch: "废二 / 代行天使", kr: "정크도플 / 대행천사", es: "Plant Synchro / Agents" },
          rating: "Favored",
          note: {
            jp: "先攻ラギア＋ライオウの圧力が極めて強く、相手の展開初動を根こそぎ止められる。",
            en: "Turn-1 Laggia + Rai-Oh shuts down starter plays before combo engines can begin.",
            ch: "先攻拉基亚配合雷王压迫感极强，直接扼杀对手启动点。",
            kr: "선공 라기아 + 번개왕 조합이 상대 초동을 원천 봉쇄.",
            es: "Laggia + Rai-Oh en Turno 1 cortan los iniciadores antes de que arranquen.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Unfavored",
          note: {
            jp: "《超融合》と《デュアルスパーク》が重いため、サイドの《霊滅術師 カイクウ》や《禁じられた聖杯》で応戦。",
            en: "Super Poly and Gemini Spark are rough; bring in Kycoo and Forbidden Chalice from Side.",
            ch: "超融合与二重电光较棘手，换边依靠灵灭术师海空与圣杯反制。",
            kr: "초융합·듀얼 스파크가 까다로우므로 사이드 카이쿠·성배 활용.",
            es: "Súper Polimerización y Chispa Géminis duelen; mete Kycoo y Cáliz Prohibido.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("レスキューラビット", "Rescue Rabbit", 3, "救援兔"),
          c("セイバーザウルス", "Sabersaurus", 3, "剑角龙"),
          c("ジェネティック・ワーウルフ", "Gene-Warped Warwolf", 3, "基因狼人"),
          c("ライオウ", "Thunder King Rai-Oh", 3, "雷王"),
          c("魔導戦士 ブレイカー", "Breaker the Magical Warrior", 3, "魔导战士 破坏者"),
          c("異次元の女戦士", "D.D. Warrior Lady", 1, "异次元的女战士"),
          c("N・グラン・モール", "Neo-Spacian Grand Mole", 1, "新空间侠 大地鼹鼠"),
        ],
        spells: [
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦虚之壶"),
          c("禁じられた聖槍", "Forbidden Lance", 3, "禁忌的圣枪"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
        ],
        traps: [
          c("盗賊の七つ道具", "Seven Tools of the Bandit", 3, "盗贼的七道具"),
          c("強制脱出装置", "Compulsory Evacuation Device", 3, "强制脱出装置"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩 -反射镜力-"),
          c("王宮の弾圧", "Royal Oppression", 1, "王宫的弹压"),
        ],
        extra: [
          c("エヴォルカイザー・ラギア", "Evolzar Laggia", 2, "进化帝·拉基亚"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1, "宝石骑士·珍珠"),
          c("No.39 希望皇ホープ", "Number 39: Utopia", 1, "No.39 希望皇 霍普"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
          c("ヴァイロン・ディシグマ", "Vylon Disigma", 1, "大日立方体"),
          c("インヴェルズ・ローチ", "Steelswarm Roach", 1, "侵入魔鬼·蟑螂"),
          c("イビリチュア・メロウガイスト", "Evigishki Merrowgeist", 1, "邪遗式人鱼风灵"),
          c("カチコチドラゴン", "Kachi Kochi Dragon", 1, "硬梆梆龙"),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "嵌合要塞龙"),
          c("氷結界の龍 トリシューラ", "Trishula, Dragon of the Ice Barrier", 1, "冰结界之龙 三叉龙"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("フレムベル・ウルキサス", "Flamvell Uruquizas", 1, "炎狱乌鲁基萨斯"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
        ],
        side: [
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("霊滅術師 カイクウ", "Kycoo the Ghost Destroyer", 2, "灵灭术师 海空"),
          c("フォッシル・ダイナ パキケファロ", "Fossil Dyna Pachycephalo", 2, "化石恐龙 肿头龙"),
          c("カラクリ忍者 参参九", "Karakuri Ninja mdl 339 \"Sazank\"", 1, "机巧忍者 参参九"),
          c("D.D.クロウ", "D.D. Crow", 1, "D.D.乌鸦"),
          c("精神操作", "Mind Control", 1, "精神操作"),
          c("地砕き", "Smashing Ground", 1, "地碎"),
          c("禁じられた聖杯", "Forbidden Chalice", 3, "禁忌的圣杯"),
          c("砂塵の大竜巻", "Dust Tornado", 2, "沙尘之大龙卷"),
        ],
      },
    },
    {
      slug: "agents-herald-kanpatei-top4",
      tier: "Tier 1",
      difficulty: 3,
      accentColor: "from-amber-500 to-yellow-500",
      tournamentResult: {
        placement: "ベスト4",
        placementLocalized: PLACEMENT_TOP4,
        tournamentName: "寒波亭 エリア予選 愛知 With 193 名駅店",
        date: "2026/10/03",
        pilot: "Lipton",
        sourceUrl: "https://x.com/kanpatei1103/status/2106540664905503056",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "代行天使（宣告者・ジェルエンデュオ型）",
        en: "Agents — Herald Control (Kanpatei Top 4)",
        ch: "宣告者代行天使（寒波亭四强）",
        kr: "대행천사·선고자 컨트롤 (한파정 4강)",
        es: "Agents — Control Heraldo (Top 4 Kanpatei)",
      },
      tagline: {
        jp: "天使族23枚＋朱光×3＆紫光×1＆ヴァルハラでクリスティアとダイガスタ・フェニクスを自在に操るベスト4構築",
        en: "Top 4 Kanpatei Aichi: 23-Monster Fairy Engine with 3 Orange + 1 Purple Herald & Valhalla",
        ch: "23只怪兽高天使浓度！朱光×3+紫光×1+瓦尔哈拉灵活调度克里斯提亚的寒波亭四强构筑",
        kr: "천사족 고밀도 + 주광 3·자광 1·발할라로 크리스티아와 피닉스 원킬을 노리는 4강 구축",
        es: "Top 4 Kanpatei: 23 Monstruos Hada con 3 Heraldo Naranja, 1 Púrpura y Valhalla hacia Kristya",
      },
      overview: {
        jp: "寒波亭エリア予選愛知でベスト4に入賞したLipton選手の純寄り代行天使。《朱光の宣告者》×3に加えて《紫光の宣告者》をメイン採用（サイドに《緑光の宣告者》も搭載）し、相手の妨害罠や魔法を不意打ちで無効化。《ジェルエンデュオ》×2と《神の居城－ヴァルハラ》×1により《大天使クリスティア》の着地ルートが極めて豊富です。",
        en: "Top 4 at Kanpatei Aichi (pilot: Lipton). High Fairy density (23 monsters) fuels 3 Herald of Orange Light and a surprise main-deck Herald of Purple Light (with Green Light in Side). 2 Gellenduo + Valhalla create effortless Archlord Kristya setups.",
        ch: "寒波亭爱知四强Lipton选手的纯轴代行天使。主卡3朱光+1紫光宣告者（副卡配绿光），配合2张棉花糖天使与瓦尔哈拉大幅提升大天使克里斯提亚的登场率。",
        kr: "한파정 아이치 4강 Lipton 선수의 대행천사. 주광 3장 + 메인 자광 1장으로 상대 함정까지 기습 무효화하며, 젤엔듀오 2장·발할라로 크리스티아 착지 루트를 극대화했습니다.",
        es: "Top 4 en Kanpatei Aichi (piloto: Lipton). Alta densidad de Hadas con 3 Heraldo Naranja y 1 Heraldo Púrpura en Main Deck, más Gellenduo ×2 y Valhalla para bajar a Kristya con facilidad.",
      },
      strengths: {
        jp: [
          "《創造の代行者 ヴィーナス》1枚から《ダイガスタ・フェニクス》×2や《ガチガチガンテツ》で即座にキル圏内",
          "《朱光の宣告者》×3＆《紫光の宣告者》が先攻・後攻問わず相手のキーカードを完封",
          "サイドに《超融合》×2＋HERO融合2種を仕込みHERO対面も抜かりなし",
        ],
        en: [
          "Single Venus accesses double Daigusto Phoenix OTKs or Gachi Gachi Gantetsu",
          "3 Orange Light + 1 Purple Light catch opponents off-guard through Traps and Monsters",
          "Side-deck Super Poly ×2 + HERO Fusions punish HERO Beat",
        ],
        ch: [
          "单卡维纳斯可出双大熏风凤凰高伤斩杀或硬邦邦岩铁稳场",
          "3朱光+1紫光兼顾怪兽与陷阱康，信息差极强",
          "副卡超融合×2+英雄额外精准针对英雄节拍",
        ],
        kr: [
          "비너스 1장으로 다이가스타 피닉스 2장 원킬 또는 가치바치 간테츠 전개",
          "주광 3 + 자광 1로 몬스터·함정 모두 기습 무효화",
          "사이드 초융합 2장 + 히어로 융합으로 히어로 매치업 보강",
        ],
        es: [
          "Una sola Venus accede a doble Fénix Daigusto o Gachi Gachi Gantetsu",
          "3 Heraldo Naranja + 1 Púrpura sorprenden deteniendo monstruos y trampas clave",
          "Side con Súper Polimerización ×2 contra HERO Beat",
        ],
      },
      weaknesses: {
        jp: [
          "《神聖なる球体》の素引きや《連鎖除外》の直撃に注意",
          "メイン罠が5枚と少ないため、先攻展開の質と手札誘発の当てどころが重要",
        ],
        en: [
          "Watch out for Chain Disappearance on Shine Balls and drawing multiple Shine Balls",
          "Only 5 main-deck Traps—relies heavily on Herald timing and proactive board pressure",
        ],
        ch: [
          "需注意神圣球体上手与连锁除外打击",
          "主卡红坑仅5张，考验宣告者交坑时机",
        ],
        kr: [
          "구체 패 말림 및 연쇄 제외 직격 주의",
          "메인 함정이 5장뿐이므로 선고자 타이밍이 매우 중요",
        ],
        es: [
          "Cuidado con Desaparición en Cadena sobre las Esferas",
          "Solo 5 trampas en Main: exige precisar el momento de cada Heraldo",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ヴィーナス＋ヒュペリオン → ダイガスタ・フェニクス2回攻撃ワンキル",
            en: "Venus + Hyperion → Daigusto Phoenix Double-Attack OTK",
            ch: "维纳斯 + 许珀里翁 → 大熏风凤凰二连击OTK",
            kr: "비너스 + 히페리온 → 다이가스타 피닉스 2회 공격 원킬",
            es: "Venus + Hyperion → OTK Doble Ataque de Fénix Daigusto",
          },
          steps: {
            jp: "ヴィーナス効果で球体2体を出し《ダイガスタ・フェニクス》をエクシーズ召喚。ヒュペリオンで盤面を2枚割りながらフェニクス自身に2回攻撃を付与して一気に大ダメージを叩き込む。",
            en: "Summon 2 Shine Balls with Venus into Daigusto Phoenix, clear blockers with Master Hyperion, and grant Phoenix double attacks for massive burst damage.",
            ch: "维纳斯拉两只球体叠放大大熏风凤凰，许珀里翁炸场后赋予凤凰二连击斩杀。",
            kr: "비너스로 구체 2장을 불러 다이가스타 피닉스를 소환하고, 히페리온으로 필드를 정리한 뒤 2회 공격으로 끝냅니다.",
            es: "Trae 2 Esferas con Venus hacia Fénix Daigusto, limpia bloqueadores con Hyperion y ataca dos veces.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "ジャンド / 兎ラギア", en: "Plant Synchro / Lagia", ch: "废二 / 兔龙", kr: "정크도플 / 토끼 라기아", es: "Plant Synchro / Lagia" },
          rating: "Favored",
          note: {
            jp: "《朱光の宣告者》×3がレスキューラビットやジャンク・シンクロンを的確に止める。",
            en: "3 Herald of Orange Light shut down Rescue Rabbit and Junk Synchron cleanly.",
            ch: "3张朱光之宣告者精准康死救援兔与废品同调士。",
            kr: "주광 3장이 레스큐 래빗과 정크 싱크론을 완벽 차단.",
            es: "3 Heraldo Naranja frenan en seco a Conejo Rescatador y Sincrón Basura.",
          },
        },
        {
          opponent: { jp: "墓守", en: "Gravekeeper's", ch: "守墓", kr: "묘지기", es: "Gravekeeper's" },
          rating: "Unfavored",
          note: {
            jp: "ネクロバレー下ではヒュペリオン・クリスティアが機能不全になるため、サイクロンと《ヴァルハラ》で対抗。",
            en: "Necrovalley blocks Hyperion & Kristya; lean on MST, Valhalla, and side Snowman Eater.",
            ch: "王谷封锁核心终端，需依靠旋风、瓦尔哈拉与副卡雪人食者破局。",
            kr: "네크로밸리 대응을 위해 싸이크론·발할라·사이드 스노우맨 이터 활용.",
            es: "Necrovalle bloquea a Hyperion y Kristya; apóyate en Tifón y Valhalla.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("神聖なる球体", "Mystical Shine Ball", 3, "神圣球体"),
          c("創造の代行者 ヴィーナス", "The Agent of Creation - Venus", 3, "创造之代行者 维纳斯"),
          c("神秘の代行者 アース", "The Agent of Mystery - Earth", 3, "神秘之代行者 地球"),
          c("マスター・ヒュペリオン", "Master Hyperion", 3, "主宰者·许珀里翁"),
          c("朱光の宣告者", "Herald of Orange Light", 3, "朱光之宣告者"),
          c("大天使クリスティア", "Archlord Kristya", 2, "大天使 克里斯提亚"),
          c("ジェルエンデュオ", "Gellenduo", 2, "棉花糖天使 / 杰尔恩迪奥"),
          c("オネスト", "Honest", 1, "欧尼斯特"),
          c("紫光の宣告者", "Herald of Purple Light", 1, "紫光之宣告者"),
          c("シャインエンジェル", "Shining Angel", 1, "闪光天使"),
          c("クリッター", "Sangan", 1, "三眼怪"),
        ],
        spells: [
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦虚之壶"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("禁じられた聖槍", "Forbidden Lance", 2, "禁忌的圣枪"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("ハリケーン", "Giant Trunade", 1, "飓风"),
          c("神の居城－ヴァルハラ", "Valhalla, Hall of the Fallen", 1, "神之居城-瓦尔哈拉"),
          c("精神操作", "Mind Control", 1, "精神操作"),
        ],
        traps: [
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
        ],
        extra: [
          c("氷結界の龍 トリシューラ", "Trishula, Dragon of the Ice Barrier", 1, "冰结界之龙 三叉龙"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("フレムベル・ウルキサス", "Flamvell Uruquizas", 1, "炎狱乌鲁基萨斯"),
          c("TG ハイパー・ライブラリアン", "T.G. Hyper Librarian", 1, "科技属 超图书馆员"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("アームズ・エイド", "Armory Arm", 1, "武器手套"),
          c("No.17 リバイス・ドラゴン", "Number 17: Leviathan Dragon", 1, "No.17 海恶龙"),
          c("ダイガスタ・フェニクス", "Daigusto Phoenix", 2, "大熏风凤凰"),
          c("ガチガチガンテツ", "Gachi Gachi Gantetsu", 1, "硬邦邦岩铁"),
          c("シャインエルフ", "Shining Elf", 1, "闪光精灵"),
          c("V・HERO アドレイション", "Vision HERO Adoration", 1, "幻影英雄 崇拜人"),
          c("E・HERO The シャイニング", "Elemental HERO The Shining", 1, "元素英雄 闪光侠"),
        ],
        side: [
          c("スノーマンイーター", "Snowman Eater", 2, "雪人食者"),
          c("D.D.クロウ", "D.D. Crow", 2, "D.D.乌鸦"),
          c("緑光の宣告者", "Herald of Green Light", 1, "绿光之宣告者"),
          c("カオスポッド", "Morphing Jar #2", 1, "混沌壶"),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
          c("超融合", "Super Polymerization", 2, "超融合"),
          c("ソウルテイカー", "Soul Taker", 2, "灵魂捕获者"),
          c("王宮のお触れ", "Royal Decree", 2, "王宫的通告"),
          c("昇天の黒角笛", "Black Horn of Heaven", 1, "升天黑角笛"),
          c("デモンズ・チェーン", "Fiendish Chain", 1, "恶魔之链"),
        ],
      },
    },
    {
      slug: "tg-gadget-47-kanpatei-top4",
      tier: "Tier 1",
      difficulty: 3,
      accentColor: "from-teal-500 to-cyan-600",
      tournamentResult: {
        placement: "ベスト4",
        placementLocalized: PLACEMENT_TOP4,
        tournamentName: "寒波亭 エリア予選 愛知 With 193 名駅店",
        date: "2026/10/03",
        pilot: "かしわ",
        sourceUrl: "https://x.com/kanpatei1103/status/2106540664905503056",
        mainCount: 47,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "TGガジェット（47枚・9ガジェ代償型）",
        en: "TG Gadget — 47-Card 9-Gadget (Kanpatei Top 4)",
        ch: "47张TG血代齿轮（寒波亭四强）",
        kr: "TG 가제트·47장 9가제형 (한파정 4강)",
        es: "TG Gadget 47 Cartas (Top 4 Kanpatei)",
      },
      tagline: {
        jp: "ガジェット被りを抑える伝統の47枚厚型構築！《貪欲な壺》×3＆《TG1－EM1》×2で盤面を制圧するベスト4レシピ",
        en: "Top 4 Kanpatei Aichi: Classic 47-Card 9-Gadget Shell with 3 Pot of Avarice & 2 TG1-EM1",
        ch: "防止齿轮上手的经典47张厚构筑！3张贪欲之壶配2张TG1-EM1换怪夺势的寒波亭四强卡表",
        kr: "가제트 중복을 줄이는 전통의 47장 구축! 탐욕의 항아리 3장 & TG1-EM1 2장으로 입상한 4강 레시피",
        es: "Top 4 Kanpatei: Clásica lista de 47 cartas con 9 Artilugios, 3 Olla de la Avaricia y 2 TG1-EM1",
      },
      overview: {
        jp: "寒波亭エリア予選愛知でベスト4に入賞したかしわ選手のTGガジェット。あえてメイン47枚にすることで初手のガジェット重複率を下げつつ、3色×3の計9枚ガジェット＋《貪欲な壺》×3＋《血の代償》×2で無限リソースとランク4ワンキルを両立。《TG1－EM1》×2で相手のラギアやヒュペリオンを奪い取る動きも強力です。",
        en: "Top 4 at Kanpatei Aichi (pilot: Kashiwa). Intentionally built at 47 cards to minimize drawing duplicate Gadgets while running 9 Gadgets + 3 Pot of Avarice + 2 Ultimate Offering + 2 TG1-EM1 to steal opponent bosses like Laggia or Hyperion.",
        ch: "寒波亭爱知四强かしわ选手的47张TG血代齿轮。通过加厚牌组降低起手多齿轮卡手率，同时兼顾3贪欲、2血代与2张TG1-EM1抢怪战术，续航与斩杀拉满。",
        kr: "한파정 아이치 4강 카시와 선수의 47장 TG 가제트. 덱 매수를 늘려 가제트 중복 확률을 낮추고, 탐욕 3장·희생의 제물 2장·TG1-EM1 2장으로 무한 자원과 역전력을 모두 챙겼습니다.",
        es: "Top 4 en Kanpatei Aichi (piloto: Kashiwa). Construido intencionalmente a 47 cartas para evitar robar Artilugios repetidos, combinando 3 Olla de la Avaricia, 2 Ofrenda Definitiva y 2 TG1-EM1.",
      },
      strengths: {
        jp: [
          "9ガジェット＋TG6体＋《貪欲な壺》×3による1103随一の長期戦リソース量",
          "《血の代償》が通れば1ターンでホープ・パール・ショック・ルーラーを並べて即勝利",
          "《TG1－EM1》×2が大型モンスター単騎制圧（ラギア・クリスティア）への最強の解答になる",
        ],
        en: [
          "Unmatched grind-game endurance with 9 Gadgets, 6 T.G.s, and 3 Pot of Avarice",
          "Ultimate Offering converts a single Gadget into Shock Master / Rank 4 OTK",
          "2 TG1-EM1 steal opposing boss monsters (Laggia, Hyperion) while keeping T.G. searches live",
        ],
        ch: [
          "9齿轮+6TG+3贪欲之壶构成1103最顶级长盘资源量",
          "血之代偿通过即可单回合铺出霍普、珍珠与色之支配者",
          "2张TG1-EM1轻松抢夺对手拉基亚或克里斯提亚等大型终端",
        ],
        kr: [
          "9가제트 + TG 6장 + 탐욕 3장의 1103 최강 장기전 자원력",
          "희생의 제물 통과 시 쇼크 마스터·랭크 4 원킬 즉시 성립",
          "TG1-EM1 2장으로 상대 라기아·히페리온을 탈취하는 역전력",
        ],
        es: [
          "Resistencia sin igual en partidas largas con 9 Artilugios, 6 T.G. y 3 Olla de la Avaricia",
          "Ofrenda Definitiva convierte un Artilugio en Amo del Choque u OTK Rango 4",
          "2 TG1-EM1 roban jefes rivales como Laggia o Hyperion",
        ],
      },
      weaknesses: {
        jp: [
          "《サイバー・ドラゴン》からの《キメラテック・フォートレス・ドラゴン》に注意",
          "47枚構築のため、サイド投入カードを引き込む確率を計算した枚数調整（3積み重視）が大切",
        ],
        en: [
          "Respect Cyber Dragon into Chimeratech Fortress Dragon post-side",
          "47-card deck size means side-deck tech cards should be run in 3s (e.g., 3 Snowman Eater, 3 Puppet Plant)",
        ],
        ch: [
          "换边后需防备对手电子龙融合嵌合要塞龙",
          "47张卡组需将关键副卡满编3张以保证上手率",
        ],
        kr: [
          "사이드전 사이버 드래곤 → 키메라테크 포트리스 드래곤 경계 필수",
          "47장 구축이므로 핵심 사이드 카드는 3장 풀투입 권장",
        ],
        es: [
          "Respeta a Ciber Dragón hacia Fortaleza Chimeratech tras Side Deck",
          "Al ser 47 cartas, conviene llevar las respuestas clave del Side a 3 copias",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "TG1－EM1 → 相手エース強奪＆TG破壊時サーチ",
            en: "TG1-EM1 → Steal Boss Monster & Trigger T.G. Search",
            ch: "TG1-EM1 → 抢夺对手王牌并触发TG检索",
            kr: "TG1-EM1 → 상대 에이스 강탈 & TG 서치",
            es: "TG1-EM1 → Robar Jefe Rival y Disparar Búsqueda T.G.",
          },
          steps: {
            jp: "自分の《TG ワーウルフ》等と相手の《エヴォルカイザー・ラギア》を《TG1－EM1》でコントロール入れ替え。奪ったモンスターでワーウルフを戦闘破壊すれば、エンドフェイズにTGサーチも発動して圧倒的アドバンテージ差がつく。",
            en: "Swap your T.G. Warwolf for the opponent's Laggia/Hyperion with TG1-EM1, run over Warwolf in battle, and still trigger Warwolf's End Phase search for a massive +2 swing.",
            ch: "用TG1-EM1将己方TG狼人与对手大型怪兽交换控制权，战破狼人后回合结束还能触发己方TG检索，瞬间拉开巨大卡差。",
            kr: "TG 워울프와 상대 에이스를 TG1-EM1로 맞바꾼 뒤 워울프를 전투 파괴해 엔드 서치까지 챙깁니다.",
            es: "Intercambia tu T.G. Warwolf por el jefe rival con TG1-EM1, destrúyelo en batalla y activa igualmente la búsqueda T.G. en End Phase.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "HEROビート / 兎ラギア", en: "HERO Beat / Lagia", ch: "英雄节拍 / 兔龙", kr: "히어로 비트 / 토끼 라기아", es: "HERO Beat / Lagia" },
          rating: "Favored",
          note: {
            jp: "1:1交換に強いガジェット＋TGがビートダウン対面で圧倒的なリソース差をつける。",
            en: "Gadgets and T.G. floaters out-grind 1-for-1 beatdown decks effortlessly.",
            ch: "齿轮与TG浮游怪在1换1拉锯战中对强攻卡组拥有绝对资源优势。",
            kr: "1:1 교환에 강한 가제트+TG가 비트다운 상대로 자원 우위 장악.",
            es: "Artilugios y T.G. superan en recursos a decks de intercambio 1 por 1.",
          },
        },
        {
          opponent: { jp: "クイックジャンド", en: "Quickdraw Jund", ch: "快抽废二", kr: "퀵 정크도플", es: "Quickdraw Jund" },
          rating: "Even",
          note: {
            jp: "《インヴェルズ・ローチ》と《神の警告》でシンクロ展開を止め切れるかが勝負。",
            en: "Steelswarm Roach and Solemn Warning timing decide the match.",
            ch: "侵入魔鬼蟑螂与神之警告能否拦住同调展开是关键。",
            kr: "인벨즈 로치와 신의 경고로 싱크로 전개를 막아내는 것이 관건.",
            es: "Cucaracha Horda de Acero y Advertencia Solemne deciden el cruce.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("グリーン・ガジェット", "Green Gadget", 3, "绿色齿轮"),
          c("レッド・ガジェット", "Red Gadget", 3, "红色齿轮"),
          c("イエロー・ガジェット", "Yellow Gadget", 3, "黄色齿轮"),
          c("TG ラッシュ・ライノ", "T.G. Rush Rhino", 3, "科技属 突进犀牛"),
          c("TG ワーウルフ", "T.G. Warwolf", 2, "科技属 狼人"),
          c("トラゴエディア", "Tragoedia", 2, "特拉戈迪亚"),
          c("TG ストライカー", "T.G. Striker", 1, "科技属 突击兵"),
        ],
        spells: [
          c("貪欲な壺", "Pot of Avarice", 3, "贪欲之壶"),
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦虚之壶"),
          c("地砕き", "Smashing Ground", 2, "地碎"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("精神操作", "Mind Control", 1, "精神操作"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("月の書", "Book of Moon", 1, "月之书"),
        ],
        traps: [
          c("血の代償", "Ultimate Offering", 2, "血之代偿"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("TG1－EM1", "TG1-EM1", 2, "TG1-EM1"),
          c("砂塵の大竜巻", "Dust Tornado", 2, "沙尘之大龙卷"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩 -反射镜力-"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
        ],
        extra: [
          c("TG ワンダー・マジシャン", "T.G. Wonder Magician", 1, "科技属 奇妙魔术师"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ナチュル・パルキオン", "Naturia Barkion", 1, "自然木鳞龙"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("大地の騎士ガイアナイト", "Gaia Knight, the Force of Earth", 1, "大地之骑士 盖亚骑士"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("メンタルスフィア・デーモン", "Thought Ruler Archfiend", 1, "精神界恶魔"),
          c("氷結界の龍 トリシューラ", "Trishula, Dragon of the Ice Barrier", 1, "冰结界之龙 三叉龙"),
          c("インヴェルズ・ローチ", "Steelswarm Roach", 1, "侵入魔鬼·蟑螂"),
          c("イビリチュア・メロウガイスト", "Evigishki Merrowgeist", 1, "邪遗式人鱼风灵"),
          c("発条機甲ゼンマイスター", "Wind-Up Zenmaister", 1, "发条机甲 发条大师"),
          c("No.39 希望皇ホープ", "Number 39: Utopia", 1, "No.39 希望皇 霍普"),
          c("ジェムナイト・パール", "Gem-Knight Pearl", 1, "宝石骑士·珍珠"),
          c("No.16 色の支配者ショック・ルーラー", "Number 16: Shock Master", 1, "No.16 色之支配者"),
          c("ヴァイロン・ディシグマ", "Vylon Disigma", 1, "大日立方体"),
        ],
        side: [
          c("スノーマンイーター", "Snowman Eater", 3, "雪人食者"),
          c("パペット・プラント", "Puppet Plant", 3, "傀儡植物"),
          c("D.D.クロウ", "D.D. Crow", 2, "D.D.乌鸦"),
          c("魔導戦士 ブレイカー", "Breaker the Magical Warrior", 2, "魔导战士 破坏者"),
          c("レベル制限B地区", "Level Limit - Area B", 1, "等级限制B地区"),
          c("生贄封じの仮面", "Mask of Restrict", 1, "牲祭封印假面"),
          c("マインドクラッシュ", "Mind Crush", 1, "精神污染"),
          c("転生の予言", "The Transmigration Prophecy", 1, "转生的预言"),
          c("盗賊の七つ道具", "Seven Tools of the Bandit", 1, "盗贼的七道具"),
        ],
      },
    },
    {
      "slug": "six-samurai-namba-41st-2nd",
      "tier": "Tier 1",
      "difficulty": 4,
      "accentColor": "from-red-600 to-orange-600",
      "tournamentResult": {
        "placement": "準優勝",
        "placementLocalized": {
          "jp": "🥈 準優勝",
          "en": "🥈 2nd Place",
          "ch": "🥈 亚军",
          "kr": "🥈 준우승",
          "es": "🥈 2.º Lugar"
        },
        "tournamentName": "第41回難波レガCS",
        "date": "2026/11/03",
        "pilot": "MR",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/recipes/nov26-2117569975980634542-0",
        "mainCount": 41,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "六武衆（荒行・諸刃3枚型）",
        "en": "Six Samurai (Training & Double-Edged ×3)",
        "ch": "六武众（荒行·双刃活人剑术3张型）",
        "kr": "육무중 (수행·양날검 3장형)",
        "es": "Six Samurai (Entrenamiento + Doble Filo ×3)"
      },
      "tagline": {
        "jp": "回った時のパワーは環境随一。結束・狼煙・諸刃を3枚積んだ難波レガCS準優勝構築",
        "en": "The highest raw power in the format: 3 United, 3 Smoke Signal and 3 Double-Edged Technique (Namba Lega CS 2nd)",
        "ch": "运转时威力居环境之首：结束、狼烟、双刃活人剑术各3张（难波Lega CS亚军）",
        "kr": "풀가동 시 환경 최강 파워. 결속·봉화·양날검 각 3장 (난바 레가 CS 준우승)",
        "es": "El mayor poder del formato al arrancar: Unidos, Señal de Humo y Doble Filo ×3 (2.º Namba Lega CS)"
      },
      "overview": {
        "jp": "第41回難波レガCS（2026/11/03）で準優勝したMR選手の六武衆。《六武衆の結束》《紫炎の狼煙》を3枚ずつ積んで《真六武衆－シエン》を素早く立て、《諸刃の活人剣術》3枚で攻撃反応罠ごと盤面を押し切ります。サイドには《砂塵の大竜巻》2枚・《スノーマンイーター》2枚と戦士族メタ対策を厚く用意しています。",
        "en": "Run by MR to 2nd Place at the 41st Namba Lega CS (2026/11/03). Three Six Samurai United and three Shi En's Smoke Signal bring out Legendary Six Samurai - Shi En fast, while three Double-Edged Technique push through attack-triggered traps. The Side Deck carries 2 Dust Tornado and 2 Snowman Eater against warrior-hate cards.",
        "ch": "MR选手在第41届难波Lega CS（2026/11/03）取得亚军的六武众。结束与紫炎的狼烟各3张快速立起真六武众-紫炎，3张双刃活人剑术强行压过反击陷阱；副卡配有2张沙尘大龙卷与2张雪人食者以应对战士族针对。",
        "kr": "난바 레가 CS(2026/11/03) 준우승 MR 선수의 육무중. 결속·봉화 각 3장으로 시엔을 빠르게 세우고, 양날검 3장으로 공격 반응 함정까지 밀어붙입니다. 사이드에는 모래 먼지의 대룡권 2장과 스노맨 이터 2장을 준비했습니다.",
        "es": "Lista de MR, 2.º en la 41.ª Namba Lega CS (2026/11/03). Unidos y Señal de Humo ×3 sacan a Shi En rápido y Doble Filo ×3 atraviesa las trampas de ataque; el Side lleva 2 Tornado de Polvo y 2 Comenieves contra el hate a guerreros."
      },
      "strengths": {
        "jp": [
          "回った時のパワーは環境随一で、先攻でも後攻でも一気に盤面を作れる",
          "《諸刃の活人剣術》3枚で《奈落の落とし穴》《次元幽閉》ごと押し切れる",
          "EXにシエン・ホープ・ブリューナクなど選択肢が多く、状況に合わせた処理が可能"
        ],
        "en": [
          "Top-tier raw power that builds a board from either turn order",
          "3 Double-Edged Technique blow through Bottomless Trap Hole and Dimensional Prison",
          "Rich Extra Deck (Shi En, Utopia, Brionac) to answer many situations"
        ],
        "ch": [
          "运转时威力环境最强，先后攻都能迅速成型",
          "3张双刃活人剑术可压过奈落落穴与次元幽闭",
          "额外卡组有紫炎、希望皇、布里乌纳克等丰富选择"
        ],
        "kr": [
          "풀가동 시 환경 최강 파워, 선공·후공 모두 빠르게 필드 구축",
          "양날검 3장으로 나락·차원 유폐도 밀어붙임",
          "시엔·호프·브류나크 등 풍부한 엑스트라 덱"
        ],
        "es": [
          "Poder máximo del formato al arrancar, sirve en ambos turnos",
          "Doble Filo ×3 atraviesa Trampa Abismal y Prisión Dimensional",
          "Extra Deck variado (Shi En, Utopía, Brionac)"
        ]
      },
      "weaknesses": {
        "jp": [
          "下級がバニラ同然で、手札によってパワーにムラが出やすい",
          "パペットプラントやサイファースカウトなど戦士族メタが飛んでくる"
        ],
        "en": [
          "Low-level Samurai are near-vanilla, so hand quality swings power",
          "Warrior hate such as Puppet Plant and Cipher Soldier is common after siding"
        ],
        "ch": [
          "下级几乎等同通常怪兽，手牌好坏影响很大",
          "换边后常遇到傀儡植物等战士族针对"
        ],
        "kr": [
          "하급이 바닐라 수준이라 패에 따라 파워 편차가 큼",
          "사이드 후 퍼펫 플랜트 등 전사족 메타가 자주 날아옴"
        ],
        "es": [
          "Los monstruos de bajo nivel son casi vainilla: la mano marca la fuerza",
          "Tras el Side llega hate a guerreros como Puppet Plant"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "結束＋狼煙 → シエン着地",
            "en": "United + Smoke Signal → Shi En",
            "ch": "结束＋狼烟 → 紫炎登场",
            "kr": "결속＋봉화 → 시엔 착지",
            "es": "Unidos + Señal de Humo → Shi En"
          },
          "steps": {
            "jp": "《紫炎の狼煙》で六武衆をサーチし、《六武衆の結束》の指揮カウンターを溜めながら下級を展開。《真六武衆－シエン》を並べ、相手の罠を《六武衆の荒行》や《諸刃の活人剣術》で押し返して制圧します。",
            "en": "Use Shi En's Smoke Signal to search a Six Samurai, stack Bushido counters with United, then land Legendary Shi En. Back it up with Ascetic Training or Double-Edged Technique to push through the opponent's traps.",
            "ch": "用紫炎的狼烟检索六武众，借结束积攒武士道指示物并展开下级，再叫出真六武众-紫炎，并以荒行与双刃活人剑术击穿对手陷阱。",
            "kr": "봉화로 육무중을 서치하고 결속의 카운터를 쌓으며 전개해 시엔을 착지. 수행·양날검으로 상대 함정을 밀어냅니다.",
            "es": "Busca un Samurai con Señal de Humo, acumula contadores con Unidos y baja a Shi En; Entrenamiento o Doble Filo despejan las trampas rivales."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "TGガジェット",
            "en": "TG Gadget",
            "ch": "TG齿轮",
            "kr": "TG 가젯",
            "es": "TG Gadget"
          },
          "rating": "Even",
          "note": {
            "jp": "ガジェットが回ると苦しいが、先攻で押し切れれば勝てる。サイドの除去で戦える。",
            "en": "Tough if Gadgets flow, but a fast first-turn push can win; Side removal helps.",
            "ch": "齿轮转起来则吃力，但先攻压制可取胜；副卡除去可补强。",
            "kr": "가젯이 돌면 힘들지만 선공 압박으로 승리 가능. 사이드 제거로 보완.",
            "es": "Difícil si Gadget fluye; un empuje rápido gana, con ayuda del Side."
          }
        },
        {
          "opponent": {
            "jp": "カラクリ",
            "en": "Karakuri",
            "ch": "机巧",
            "kr": "카라쿠리",
            "es": "Karakuri"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "使用者からはカラクリがキツイとよく聞く対面。罠とサイドの質で補う。",
            "en": "Commonly cited as a hard matchup; lean on traps and quality Side cards.",
            "ch": "常被使用者视为难打的对局，靠陷阱与副卡质量弥补。",
            "kr": "사용자들이 자주 어렵다고 꼽는 상대. 함정과 사이드 질로 보완.",
            "es": "Cruce difícil según los jugadores; compénsalo con trampas y Side."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "六武衆の師範",
              "en": "Grandmaster of the Six Samurai",
              "ch": "六武衆の師範"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "真六武衆－カゲキ",
              "en": "Legendary Six Samurai - Kageki",
              "ch": "真六武衆-カゲキ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "真六武衆－キザン",
              "en": "Legendary Six Samurai - Kizan",
              "ch": "真六武衆-キザン"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "六武衆の影武者",
              "en": "Kagemusha of the Six Samurai",
              "ch": "六武衆の影武者"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "六武衆－ヤイチ",
              "en": "The Six Samurai - Yaichi",
              "ch": "六武衆-ヤイチ"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "六武衆の露払い",
              "en": "Herald of the Six Samurai",
              "ch": "六武衆の露払い"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "六武衆のご隠居",
              "en": "Elder of the Six Samurai",
              "ch": "六武衆のご隠居"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "真六武衆－エニシ",
              "en": "Legendary Six Samurai - Enishi",
              "ch": "真六武衆-エニシ"
            },
            "count": 1
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "六武衆の結束",
              "en": "Six Samurai United",
              "ch": "六武衆の結束"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "紫炎の狼煙",
              "en": "Shien's Smoke Signal",
              "ch": "紫炎の狼煙"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "六武衆の荒行",
              "en": "Six Samurai Ascetic Training",
              "ch": "六武衆の荒行"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "増援",
              "en": "Reinforcement of the Army",
              "ch": "增援"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "六武の門",
              "en": "Gateway of the Six",
              "ch": "六武の門"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "月の書",
              "en": "Book of Moon",
              "ch": "月之书"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "死者蘇生",
              "en": "Monster Reborn",
              "ch": "死者苏生"
            },
            "count": 1
          }
        ],
        "traps": [
          {
            "name": {
              "jp": "諸刃の活人剣術",
              "en": "Double-Edged Sword Technique",
              "ch": "諸刃の活人剣術"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "神の宣告",
              "en": "Solemn Judgment",
              "ch": "神之宣告"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "聖なるバリア －ミラーフォース－",
              "en": "Mirror Force",
              "ch": "神圣防护罩 -反射镜力-"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "究極・背水の陣",
              "en": "Ultimate Last Stand",
              "ch": "究極・背水の陣"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "奈落の落とし穴",
              "en": "Bottomless Trap Hole",
              "ch": "奈落的落穴"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダスト・シュート",
              "en": "Trap Dustshoot",
              "ch": "滑槽"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "王宮の弾圧",
              "en": "Royal Oppression",
              "ch": "王宫的弹压"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "トゥルース・リインフォース",
              "en": "Truth Reinforcement",
              "ch": "トゥルース・リインフォース"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "次元幽閉",
              "en": "Dimensional Prison",
              "ch": "次元幽闭"
            },
            "count": 1
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "ナチュル・ビースト",
              "en": "Naturia Beast",
              "ch": "ナチュル・ビースト"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "真六武衆－シエン",
              "en": "Legendary Six Samurai - Shi En",
              "ch": "真六武衆-シエン"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "A・O・J カタストル",
              "en": "Ally of Justice Catastor",
              "ch": "正义盟军 灾亡兽"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "大地の騎士ガイアナイト",
              "en": "Gaia Knight, the Force of Earth",
              "ch": "大地之骑士 盖亚骑士"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ナチュル・パルキオン",
              "en": "Naturia Barkion",
              "ch": "自然木鳞龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "氷結界の龍 ブリューナク",
              "en": "Brionac, Dragon of the Ice Barrier",
              "ch": "冰结界之龙 光枪龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ブラック・ローズ・ドラゴン",
              "en": "Black Rose Dragon",
              "ch": "黑蔷薇龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "スクラップ・ドラゴン",
              "en": "Scrap Dragon",
              "ch": "废铁龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "氷結界の龍 トリシューラ",
              "en": "Trishula, Dragon of the Ice Barrier",
              "ch": "冰结界之龙 三叉龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "A・O・J ディサイシブ・アームズ",
              "en": "Ally of Justice Decisive Armor",
              "ch": "A・O・J ディサイシブ・アームズ"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "インヴェルズ・ローチ",
              "en": "Steelswarm Roach",
              "ch": "侵入魔鬼·蟑螂"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.39 希望皇ホープ",
              "en": "Number 39: Utopia",
              "ch": "No.39 希望皇 霍普"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.17 リバイス・ドラゴン",
              "en": "Number 17: Leviathan Dragon",
              "ch": "No.17 海恶龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.20 蟻岩土ブリリアント",
              "en": "Number 20: Giga-Brilliant",
              "ch": "No.20 蚁岩土 辉蚁"
            },
            "count": 1
          }
        ],
        "side": [
          {
            "name": {
              "jp": "スノーマンイーター",
              "en": "Snowman Eater",
              "ch": "雪人食者"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "ニュードリュア",
              "en": "Newdoria",
              "ch": "ニュードリュア"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "N・グラン・モール",
              "en": "Neo-Spacian Grand Mole",
              "ch": "新空间侠 大地鼹鼠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "D.D.クロウ",
              "en": "D.D. Crow",
              "ch": "D.D.乌鸦"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "六武衆－ヤイチ",
              "en": "The Six Samurai - Yaichi",
              "ch": "六武衆-ヤイチ"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ブラック・ホール",
              "en": "Dark Hole",
              "ch": "黑洞"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ハリケーン",
              "en": "Giant Trunade",
              "ch": "飓风"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "平和の使者",
              "en": "Messenger of Peace",
              "ch": "平和の使者"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "砂塵の大竜巻",
              "en": "Dust Tornado",
              "ch": "沙尘之大龙卷"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "次元幽閉",
              "en": "Dimensional Prison",
              "ch": "次元幽闭"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "群雄割拠",
              "en": "Rivalry of Warlords",
              "ch": "群雄割据"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "くず鉄のかかし",
              "en": "Scrap-Iron Scarecrow",
              "ch": "废铁稻草人"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "奈落の落とし穴",
              "en": "Bottomless Trap Hole",
              "ch": "奈落的落穴"
            },
            "count": 1
          }
        ]
      }
    },
    {
      "slug": "karakuri-fujisan-1st",
      "tier": "Tier 1",
      "difficulty": 4,
      "accentColor": "from-amber-600 to-yellow-600",
      "tournamentResult": {
        "placement": "優勝",
        "placementLocalized": {
          "jp": "🏆 優勝",
          "en": "🏆 1st Place",
          "ch": "🏆 冠军",
          "kr": "🏆 우승",
          "es": "🏆 1.er Lugar"
        },
        "tournamentName": "富士山遊戯CS",
        "date": "2026/09/22",
        "pilot": "カイクウ",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/recipes/g5p-2102359309304963580-1-deck",
        "mainCount": 41,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "カラクリ（解体新書3枚型）",
        "en": "Karakuri (Disassembly Primer ×3)",
        "ch": "机巧（解体新书3张型）",
        "kr": "카라쿠리 (해체신서 3장형)",
        "es": "Karakuri (Manual de Desmontaje ×3)"
      },
      "tagline": {
        "jp": "先攻のナチュビブレイドが圧倒的。簡易融合・解体新書3枚の富士山遊戯CS優勝構築",
        "en": "Overwhelming first-turn Naturia Beast + Blade play: 3 Instant Fusion and 3 Disassembly Primer (Fujisan CS 1st)",
        "ch": "先攻自然兽+刀刃压倒性强：3张简易融合与解体新书（富士山游戏CS冠军）",
        "kr": "선공 나츄르 비스트 블레이드가 압도적. 간이 융합·해체신서 3장 (후지산 유희 CS 우승)",
        "es": "Jugada de primer turno abrumadora con Naturia Beast; Fusión Instantánea y Manual ×3 (1.º Fujisan CS)"
      },
      "overview": {
        "jp": "富士山遊戯CS（2026/09/22）を制したカイクウ選手のカラクリ。《簡易融合》で《カラクリ将軍 無零》《カラクリ大将軍 無零怒》を呼び出し、《カラクリ解体新書》3枚で展開を継続します。強力なテンプレート構築を土台に、先攻ナチュビブレイドの圧倒的な展開力で相手の罠を貫通します。",
        "en": "Piloted by Kaikuu to 1st Place at Fujisan Yuugi CS (2026/09/22). Instant Fusion calls out Karakuri Shogun and Supreme Shogun, while 3 Disassembly Primer keep the engine rolling. Built on a strong template, its first-turn Naturia Beast + Blade line overwhelms traps.",
        "ch": "カイクウ选手夺得富士山游戏CS（2026/09/22）冠军的机巧。用简易融合叫出机巧将军无零与大将军无零怒，3张解体新书维持展开；以强力模板为基础，先攻自然兽+刀刃的展开可贯穿陷阱。",
        "kr": "후지산 유희 CS(2026/09/22) 우승 카이쿠 선수의 카라쿠리. 간이 융합으로 장군을 불러내고 해체신서 3장으로 전개를 이어갑니다. 선공 나츄르 비스트 전개로 함정을 관통.",
        "es": "Lista de Kaikuu, campeón del Fujisan CS (2026/09/22). Fusión Instantánea trae a los Shogun y 3 Manuales mantienen el motor; la jugada de Naturia Beast en primer turno atraviesa trampas."
      },
      "strengths": {
        "jp": [
          "先攻ナチュビブレイドという1103では圧倒的に強い展開パターンを持つ",
          "強力なテンプレ構築があり、勝っているレシピを真似して始めやすい",
          "ガジェットに有利で、カラクリ解体新書でリソースも確保できる"
        ],
        "en": [
          "Possesses the format's most overwhelming first-turn Naturia Beast + Blade line",
          "A proven template makes the deck easy to pick up and copy",
          "Favored against Gadgets and keeps resources with Disassembly Primer"
        ],
        "ch": [
          "拥有1103里压倒性的先攻自然兽+刀刃展开",
          "强力模板成熟，易于模仿上手",
          "对齿轮有利，解体新书保证资源"
        ],
        "kr": [
          "1103에서 압도적인 선공 나츄르 비스트 전개 패턴 보유",
          "강력한 템플릿이 있어 따라 하기 쉬움",
          "가젯에 유리, 해체신서로 리소스 확보"
        ],
        "es": [
          "Posee la jugada de primer turno más abrumadora del formato",
          "Plantilla probada, fácil de copiar",
          "Favorable contra Gadget y mantiene recursos con el Manual"
        ]
      },
      "weaknesses": {
        "jp": [
          "無限リソースではないため、仕掛けどころを誤ると簡単に展開を返される",
          "HEROビートが苦手で、練度によって安定感が大きく変わる"
        ],
        "en": [
          "Not an infinite-resource deck: a mistimed play is easily answered",
          "Weak to HERO Beat, and consistency depends heavily on pilot skill"
        ],
        "ch": [
          "并非无限资源，时机失误容易被反制",
          "对英雄节拍不利，稳定性很吃练度"
        ],
        "kr": [
          "무한 리소스가 아니라 타이밍을 잘못 잡으면 역전당함",
          "히어로 비트에 약하고 숙련도에 따라 편차가 큼"
        ],
        "es": [
          "No tiene recursos infinitos: un mal momento se castiga",
          "Débil contra HERO Beat y depende mucho de la habilidad"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "簡易融合 → 無零怒",
            "en": "Instant Fusion → Burei-do",
            "ch": "简易融合 → 无零怒",
            "kr": "간이 융합 → 무령노",
            "es": "Fusión Instantánea → Bureido"
          },
          "steps": {
            "jp": "《簡易融合》で融合モンスターを出して《カラクリ》のシンクロ・融合ルートへ接続。《カラクリ解体新書》で展開を補い、《カラクリ大将軍 無零怒》を立てて相手の動きを制圧します。",
            "en": "Use Instant Fusion to summon a Fusion Monster and connect into the Karakuri Synchro/Fusion route. Disassembly Primer fills out the board, then land Supreme Shogun to lock down the opponent's plays.",
            "ch": "用简易融合召唤融合怪兽衔接机巧的同调/融合路线，解体新书补足场面，再立起大将军无零怒压制对手。",
            "kr": "간이 융합으로 융합 몬스터를 내 카라쿠리 루트로 연결. 해체신서로 전개를 보충하고 대장군으로 상대를 제압.",
            "es": "Invoca un Fusión con Fusión Instantánea y conecta con la ruta Karakuri; el Manual completa el campo y Supreme Shogun frena al rival."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "TGガジェット",
            "en": "TG Gadget",
            "ch": "TG齿轮",
            "kr": "TG 가젯",
            "es": "TG Gadget"
          },
          "rating": "Favored",
          "note": {
            "jp": "ガジェットに有利と言われる対面。先攻展開で押し切る。",
            "en": "Widely considered favorable; push through with the first-turn line.",
            "ch": "通常认为对齿轮有利，用先攻展开压制。",
            "kr": "가젯에 유리한 상대. 선공 전개로 압도.",
            "es": "Cruce considerado favorable; gana con la jugada de primer turno."
          }
        },
        {
          "opponent": {
            "jp": "HEROビート",
            "en": "HERO Beat",
            "ch": "英雄节拍",
            "kr": "히어로 비트",
            "es": "HERO Beat"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "HEROビートには不利になりやすい。サイドの除去で対策する。",
            "en": "Tends to be unfavorable; bring Side removal.",
            "ch": "对英雄节拍容易吃亏，用副卡除去应对。",
            "kr": "히어로 비트에 불리하기 쉬움. 사이드 제거로 대응.",
            "es": "Suele ser desfavorable; usa remoción en el Side."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "カラクリ小町 弐弐四",
              "en": "Karakuri Komachi mdl 224 \"Ninishi\"",
              "ch": "カラクリ小町 弐弐四"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "カラクリ商人 壱七七",
              "en": "Karakuri Merchant mdl 177 \"Inashichi\"",
              "ch": "カラクリ商人 壱七七"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "カラクリ兵 弐参六",
              "en": "Karakuri Soldier mdl 236 \"Nisamu\"",
              "ch": "カラクリ兵 弐参六"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "カラクリ参謀 弐四八",
              "en": "Karakuri Strategist mdl 248 \"Nishipachi\"",
              "ch": "カラクリ参謀 弐四八"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "カラクリ忍者 九壱九",
              "en": "Karakuri Ninja mdl 919 \"Kuikku\"",
              "ch": "カラクリ忍者 九壱九"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "カラクリ守衛 参壱参",
              "en": "Karakuri Guard mdl 313 \"Sanichisan\"",
              "ch": "カラクリ守衛 参壱参"
            },
            "count": 1
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "借カラクリ蔵",
              "en": "Borrowed Karakuri Storehouse",
              "ch": "借カラクリ蔵"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "カラクリ解体新書",
              "en": "Karakuri Disassembly Primer",
              "ch": "カラクリ解体新書"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "ハリケーン",
              "en": "Giant Trunade",
              "ch": "飓风"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "簡易融合",
              "en": "Instant Fusion",
              "ch": "简易融合"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "死者蘇生",
              "en": "Monster Reborn",
              "ch": "死者苏生"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "強欲で謙虚な壺",
              "en": "Pot of Duality",
              "ch": "强欲而谦虚之壶"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "我が身を盾に",
              "en": "My Body as a Shield",
              "ch": "以我身为盾"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "月の書",
              "en": "Book of Moon",
              "ch": "月之书"
            },
            "count": 1
          }
        ],
        "traps": [
          {
            "name": {
              "jp": "神の宣告",
              "en": "Solemn Judgment",
              "ch": "神之宣告"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "奈落の落とし穴",
              "en": "Bottomless Trap Hole",
              "ch": "奈落的落穴"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "王宮の弾圧",
              "en": "Royal Oppression",
              "ch": "王宫的弹压"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダスト・シュート",
              "en": "Trap Dustshoot",
              "ch": "滑槽"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "聖なるバリア －ミラーフォース－",
              "en": "Mirror Force",
              "ch": "神圣防护罩 -反射镜力-"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "トラップ・スタン",
              "en": "Trap Stun",
              "ch": "陷阱无力化"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "強制脱出装置",
              "en": "Compulsory Evacuation Device",
              "ch": "强制脱出装置"
            },
            "count": 1
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "氷結界の龍 トリシューラ",
              "en": "Trishula, Dragon of the Ice Barrier",
              "ch": "冰结界之龙 三叉龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "カラクリ大将軍 無零怒",
              "en": "Karakuri Supreme Shogun mdl 00 \"Bureido\"",
              "ch": "カラクリ大将軍 無零怒"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "スクラップ・ドラゴン",
              "en": "Scrap Dragon",
              "ch": "废铁龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "スターダスト・ドラゴン",
              "en": "Stardust Dragon",
              "ch": "星尘龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "カラクリ将軍 無零",
              "en": "Karakuri Shogun mdl 00 \"Burei\"",
              "ch": "カラクリ将軍 無零"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "ブラック・ローズ・ドラゴン",
              "en": "Black Rose Dragon",
              "ch": "黑蔷薇龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ナチュル・ランドオルス",
              "en": "Naturia Landoise",
              "ch": "ナチュル・ランドオルス"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ナチュル・ビースト",
              "en": "Naturia Beast",
              "ch": "ナチュル・ビースト"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "A・O・J カタストル",
              "en": "Ally of Justice Catastor",
              "ch": "正义盟军 灾亡兽"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "インヴェルズ・ローチ",
              "en": "Steelswarm Roach",
              "ch": "侵入魔鬼·蟑螂"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.30 破滅のアシッド・ゴーレム",
              "en": "Number 30: Acid Golem of Destruction",
              "ch": "No.30 破滅のアシッド・ゴーレム"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "メカ・ザウルス",
              "en": "Mecha-Saurus",
              "ch": "メカ・ザウルス"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "カルボナーラ戦士",
              "en": "Carbonara Warrior",
              "ch": "カルボナーラ戦士"
            },
            "count": 1
          }
        ],
        "side": [
          {
            "name": {
              "jp": "D.D.クロウ",
              "en": "D.D. Crow",
              "ch": "D.D.乌鸦"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "冥府の使者ゴーズ",
              "en": "Gorz the Emissary of Darkness",
              "ch": "冥府之使者 格斯"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "スノーマンイーター",
              "en": "Snowman Eater",
              "ch": "雪人食者"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "カラクリ忍者 参参九",
              "en": "Karakuri Ninja mdl 339 \"Sazank\"",
              "ch": "カラクリ忍者 参参九"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ブラック・ホール",
              "en": "Dark Hole",
              "ch": "黑洞"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "次元幽閉",
              "en": "Dimensional Prison",
              "ch": "次元幽闭"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "砂塵の大竜巻",
              "en": "Dust Tornado",
              "ch": "沙尘之大龙卷"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "御前試合",
              "en": "Gozen Match",
              "ch": "御前試合"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "昇天の黒角笛",
              "en": "Black Horn of Heaven",
              "ch": "升天黑角笛"
            },
            "count": 1
          }
        ]
      }
    },
    {
      "slug": "dark-world-mio-6th-1st",
      "tier": "Tier 2",
      "difficulty": 4,
      "accentColor": "from-fuchsia-700 to-purple-700",
      "tournamentResult": {
        "placement": "優勝",
        "placementLocalized": {
          "jp": "🏆 優勝",
          "en": "🏆 1st Place",
          "ch": "🏆 冠军",
          "kr": "🏆 우승",
          "es": "🏆 1.er Lugar"
        },
        "tournamentName": "第6回 mio! CS",
        "date": "2026/09/05",
        "pilot": "クレイン",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/recipes/g5p-2096197798702313645-0-queue",
        "mainCount": 40,
        "extraCount": 15,
        "sideCount": 14
      },
      "name": {
        "jp": "暗黒界（スキルドレイン・キラートマト型）",
        "en": "Dark World (Skill Drain + Killer Tomato)",
        "ch": "暗黑界（技能抽取·杀人番茄型）",
        "kr": "암흑계 (스킬 드레인·킬러 토마토형)",
        "es": "Dark World (Skill Drain + Killer Tomato)"
      },
      "tagline": {
        "jp": "スキルドレインとキラートマトで暗黒界を強化した、第6回mio! CS優勝のウイルス型",
        "en": "Skill Drain + Killer Tomato supercharge Dark World: 1st Place at the 6th mio! CS",
        "ch": "技能抽取与杀人番茄强化暗黑界：第6届mio! CS冠军",
        "kr": "스킬 드레인과 킬러 토마토로 강화한 암흑계. 제6회 mio! CS 우승",
        "es": "Skill Drain y Killer Tomato potencian Dark World: 1.º en el 6.º mio! CS"
      },
      "overview": {
        "jp": "第6回mio! CS（2026/09/05）優勝のクレイン選手の暗黒界。《暗黒界の門》《暗黒界の取引》《墓穴の道連れ》で手札を回し、《暗黒界の龍神 グラファ》を軸にしつつ、《スキルドレイン》3枚と《キラー・トマト》2枚、《闇のデッキ破壊ウイルス》2枚で相手を縛る構築です。エクストラはHEROとNo.の混成で、サイドには《ライコウ》《超融合》を用意しています。",
        "en": "Piloted by Crane to 1st Place at the 6th mio! CS (2026/09/05). Gateway to Dark World, Dark World Dealings and Dragged Down into the Grave keep the engine turning around Grapha, while 3 Skill Drain, 2 Killer Tomato and 2 Dark Deck-Destruction Virus lock the opponent. The Extra mixes HERO and Number monsters, with Raikou and Super Polymerization in the Side.",
        "ch": "Crane选手夺得第6届mio! CS（2026/09/05）冠军的暗黑界。用暗黑界之门、取引与墓穴的同伴运转手牌，以格拉法为核心，再用3张技能抽取、2张杀人番茄与2张暗之卡组破坏病毒压制对手；副卡有雷光猎手与超融合。",
        "kr": "제6회 mio! CS(2026/09/05) 우승 크레인 선수의 암흑계. 문·거래·길동무로 패를 돌리며 그라파를 축으로 스킬 드레인 3장·킬러 토마토 2장·암흑 덱 파괴 바이러스 2장으로 상대를 속박합니다.",
        "es": "Lista de Crane, campeón del 6.º mio! CS (2026/09/05). Puerta, Tratos y Arrastrar a la Tumba mantienen el motor con Grapha; 3 Skill Drain, 2 Killer Tomato y 2 Virus de destrucción de mazo oscuro atan al rival."
      },
      "strengths": {
        "jp": [
          "除外しない限り何度でも復活する《グラファ》や毎ターンドローできる《門》がある",
          "回った場合に暗黒界を倒す手段がないデッキが多い",
          "ウイルスと《スキルドレイン》で相手の展開を根本から崩せる"
        ],
        "en": [
          "Grapha revives repeatedly and Gateway draws every turn unless banished",
          "Many decks have no real answer once Dark World gets rolling",
          "Virus and Skill Drain can dismantle the opponent's setup"
        ],
        "ch": [
          "除非除外否则可反复复活的格拉法，与每回合抽卡的暗黑界之门",
          "一旦转起来，许多卡组无从破解",
          "病毒与技能抽取能从根本上瓦解对手展开"
        ],
        "kr": [
          "제외하지 않는 한 부활하는 그라파와 매 턴 드로우하는 문",
          "한번 돌면 이를 뚫을 수단이 없는 덱이 많음",
          "바이러스와 스킬 드레인으로 상대 전개를 근본부터 붕괴"
        ],
        "es": [
          "Grapha revive sin cesar y Puerta roba cada turno",
          "Muchos mazos no tienen respuesta si arranca",
          "Virus y Skill Drain desarman el plan rival"
        ]
      },
      "weaknesses": {
        "jp": [
          "捨てるカードと捨てられるカードが揃わないと動けず、安定感に欠ける",
          "《ヂェミナイ・デビル》やマクロコスモスなどのピンポイントメタが致命的"
        ],
        "en": [
          "Needs matching discard/discarded pieces, so consistency is lower",
          "Pinpoint hate like Gemini Devil or Macro Cosmos is devastating"
        ],
        "ch": [
          "弃牌与被弃牌的组合不齐就无法运转，稳定性欠佳",
          "双子恶魔、宇宙旋风等针对性卡片对其致命"
        ],
        "kr": [
          "버리는 카드와 버려지는 카드가 맞아야 해서 안정감이 부족",
          "제미니 데빌·매크로코스모스 등 핀포인트 메타가 치명적"
        ],
        "es": [
          "Necesita combinar descartes, por lo que es irregular",
          "Hate puntual como Gemini Devil o Macro Cosmos es letal"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "取引 → グラファ蘇生",
            "en": "Dealings → Grapha Revival",
            "ch": "取引 → 格拉法复活",
            "kr": "거래 → 그라파 부활",
            "es": "Tratos → Revivir a Grapha"
          },
          "steps": {
            "jp": "《暗黒界の取引》で手札を入れ替えてグラファを墓地へ。効果で墓地へ送られたグラファを特殊召喚し、《暗黒界の門》でドローを進めながら相手の手札を破壊して主導権を握ります。",
            "en": "Swap cards with Dark World Dealings to send Grapha to the graveyard, revive it through its effect, and use Gateway to keep drawing while destroying the opponent's hand.",
            "ch": "用暗黑界的取引交换手牌将格拉法送入墓地，靠效果将其特殊召唤，并用暗黑界之门持续抽卡、摧毁对手手牌掌握主导。",
            "kr": "거래로 패를 교환해 그라파를 묘지로 보내고 효과로 특수 소환, 문으로 드로우를 이어가며 상대 패를 파괴합니다.",
            "es": "Cambia cartas con Tratos para mandar a Grapha al Cementerio, revívelo con su efecto y roba con Puerta mientras destruyes la mano rival."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "デブリ（ジャンクドッペル）",
            "en": "Jund (Junk Doppel)",
            "ch": "废二（废品双生）",
            "kr": "정크 도플",
            "es": "Jund (Junk Doppel)"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "デブリに対して除去と展開力で押される。メタカードで補う。",
            "en": "Jund's removal and tempo can overrun it; rely on meta cards.",
            "ch": "废二的除去与展开压制明显，需靠针对卡补强。",
            "kr": "정크 도플의 제거와 전개에 밀리기 쉬움. 메타 카드로 보완.",
            "es": "Jund puede arrollarlo; apóyate en cartas meta."
          }
        },
        {
          "opponent": {
            "jp": "六武衆",
            "en": "Six Samurai",
            "ch": "六武众",
            "kr": "육무중",
            "es": "Six Samurai"
          },
          "rating": "Favored",
          "note": {
            "jp": "六武衆に対してはメインギミックで妨害手段があるのが強み。",
            "en": "Its main gimmick can interrupt Six Samurai, a notable advantage.",
            "ch": "对六武众而言主卡组件就能干扰，是强项。",
            "kr": "육무중 상대로 메인 기믹이 방해 수단이 되는 강점.",
            "es": "Su gimmick principal frena a Six Samurai, ventaja clara."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "暗黒界の龍神 グラファ",
              "en": "Grapha, Dragon Lord of Dark World",
              "ch": "暗黒界の龍神 グラファ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "暗黒界の術師 スノウ",
              "en": "Snoww, Unlight of Dark World",
              "ch": "暗黒界の術師 スノウ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "暗黒界の狩人 ブラウ",
              "en": "Broww, Huntsman of Dark World",
              "ch": "暗黒界の狩人 ブラウ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "暗黒界の尖兵 ベージ",
              "en": "Beiige, Vanguard of Dark World",
              "ch": "暗黒界の尖兵 ベージ"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "キラー・トマト",
              "en": "Killer Tomato",
              "ch": "キラー・トマト"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "暗黒界の斥候 スカー",
              "en": "Scarr, Scout of Dark World",
              "ch": "暗黒界の斥候 スカー"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "グレイブ・スクワーマー",
              "en": "Grave Squirmer",
              "ch": "墓地蠕动者"
            },
            "count": 1
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "手札抹殺",
              "en": "Card Destruction",
              "ch": "手札抹殺"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "暗黒界の取引",
              "en": "Dark World Dealings",
              "ch": "暗黒界の取引"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "墓穴の道連れ",
              "en": "Dragged Down into the Grave",
              "ch": "墓穴の道連れ"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "暗黒界の門",
              "en": "Gateway to Dark World",
              "ch": "暗黒界の門"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "強欲で謙虚な壺",
              "en": "Pot of Duality",
              "ch": "强欲而谦虚之壶"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "成金ゴブリン",
              "en": "Upstart Goblin",
              "ch": "成金ゴブリン"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "おろかな埋葬",
              "en": "Foolish Burial",
              "ch": "愚蠢的埋葬"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ブラック・ホール",
              "en": "Dark Hole",
              "ch": "黑洞"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "スケープ・ゴート",
              "en": "Scapegoat",
              "ch": "スケープ・ゴート"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ハリケーン",
              "en": "Giant Trunade",
              "ch": "飓风"
            },
            "count": 1
          }
        ],
        "traps": [
          {
            "name": {
              "jp": "闇のデッキ破壊ウイルス",
              "en": "Dark Deck-Destruction Virus",
              "ch": "闇のデッキ破壊ウイルス"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "スキルドレイン",
              "en": "Skill Drain",
              "ch": "技能抽取"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "激流葬",
              "en": "Torrential Tribute",
              "ch": "激流葬"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "奈落の落とし穴",
              "en": "Bottomless Trap Hole",
              "ch": "奈落的落穴"
            },
            "count": 2
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "No.30 破滅のアシッド・ゴーレム",
              "en": "Number 30: Acid Golem of Destruction",
              "ch": "No.30 破滅のアシッド・ゴーレム"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.17 リバイス・ドラゴン",
              "en": "Number 17: Leviathan Dragon",
              "ch": "No.17 海恶龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "虚空海竜リヴァイエール",
              "en": "Leviair the Sea Dragon",
              "ch": "虚空海龙 利维艾尔"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.39 希望皇ホープ",
              "en": "Number 39: Utopia",
              "ch": "No.39 希望皇 霍普"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "インヴェルズ・ローチ",
              "en": "Steelswarm Roach",
              "ch": "侵入魔鬼·蟑螂"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "V・HERO トリニティー",
              "en": "Vision HERO Trinity",
              "ch": "V・HERO トリニティー"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "V・HERO アドレイション",
              "en": "Vision HERO Adoration",
              "ch": "幻影英雄 崇拜人"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO アブソルートZero",
              "en": "Elemental HERO Absolute Zero",
              "ch": "元素英雄 绝对零度侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO ガイア",
              "en": "Elemental HERO Gaia",
              "ch": "元素英雄 大地侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO エスクリダオ",
              "en": "Elemental HERO Escuridao",
              "ch": "元素英雄 幽暗侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO The シャイニング",
              "en": "Elemental HERO The Shining",
              "ch": "元素英雄 闪光侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO ノヴァマスター",
              "en": "Elemental HERO Nova Master",
              "ch": "元素英雄 新星主宰"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ガチガチガンテツ",
              "en": "Gachi Gachi Gantetsu",
              "ch": "硬邦邦岩铁"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダイガスタ・フェニクス",
              "en": "Daigusto Phoenix",
              "ch": "大熏风凤凰"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "キメラテック・フォートレス・ドラゴン",
              "en": "Chimeratech Fortress Dragon",
              "ch": "嵌合要塞龙"
            },
            "count": 1
          }
        ],
        "side": [
          {
            "name": {
              "jp": "冥府の使者ゴーズ",
              "en": "Gorz the Emissary of Darkness",
              "ch": "冥府之使者 格斯"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ライトロード・ハンター ライコウ",
              "en": "Ryko, Lightsworn Hunter",
              "ch": "光道猎犬 雷光"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "超融合",
              "en": "Super Polymerization",
              "ch": "超融合"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "群雄割拠",
              "en": "Rivalry of Warlords",
              "ch": "群雄割据"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "強制脱出装置",
              "en": "Compulsory Evacuation Device",
              "ch": "强制脱出装置"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "御前試合",
              "en": "Gozen Match",
              "ch": "御前試合"
            },
            "count": 2
          }
        ]
      }
    },
    {
      "slug": "machine-gadget-namba-40th-1st",
      "tier": "Tier 1",
      "difficulty": 3,
      "accentColor": "from-slate-500 to-zinc-600",
      "tournamentResult": {
        "placement": "優勝",
        "placementLocalized": {
          "jp": "🏆 優勝",
          "en": "🏆 1st Place",
          "ch": "🏆 冠军",
          "kr": "🏆 우승",
          "es": "🏆 1.er Lugar"
        },
        "tournamentName": "第40回難波レガCS",
        "date": "2026/10/24",
        "pilot": "ちゃまま",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/recipes/g5p-2113967292036129269-1-20261123",
        "mainCount": 46,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "マシンガジェット（46枚型）",
        "en": "Machine Gadget (46 cards)",
        "ch": "机械齿轮（46张型）",
        "kr": "머신 가젯 (46장형)",
        "es": "Machine Gadget (46 cartas)"
      },
      "tagline": {
        "jp": "ガジェット被り事故を強引に殴り切る、難波レガCS優勝の46枚マシンガジェット",
        "en": "A 46-card Machine Gadget that powers through Gadget clashes: 1st Place at Namba Lega CS",
        "ch": "46张机械齿轮：强行打穿齿轮撞牌事故，难波Lega CS冠军",
        "kr": "가젯 겹침 사고도 강하게 밀어붙이는 46장 머신 가젯 (난바 레가 CS 우승)",
        "es": "Machine Gadget de 46 cartas que se impone a los duplicados: 1.º en Namba Lega CS"
      },
      "overview": {
        "jp": "第40回難波レガCS（2026/10/24）を制したちゃまま選手のマシンガジェット。《マシンナーズ・ギアフレーム》《マシンナーズ・フォートレス》でガジェット被りを処理しつつ、《魔導戦士 ブレイカー》3枚や《禁じられた聖槍》3枚、《地砕き》3枚で戦線を支えます。《強欲で謙虚な壺》3枚と《血の代償》2枚でパワーも確保した、46枚のどっしりした構築です。",
        "en": "Piloted by Chamama to 1st Place at the 40th Namba Lega CS (2026/10/24). Machina Gearframe and Fortress turn duplicate Gadgets into value, while 3 Breaker, 3 Forbidden Lance and 3 Earthshaker hold the line. 3 Pot of Duality and 2 Ultimate Offering add power in a heavy 46-card build.",
        "ch": "Chamama选手夺得第40届难波Lega CS（2026/10/24）冠军的机械齿轮。用机甲齿轮架与堡垒处理齿轮撞牌，再以3张破坏者、3张禁忌圣枪、3张地裂支撑战线；3张谦虚之壶与2张血之代偿提供威力的46张稳重构筑。",
        "kr": "제40회 난바 레가 CS(2026/10/24) 우승 차마마 선수의 머신 가젯. 기어프레임·포트리스로 가젯 겹침을 처리하며 브레이커·성창·지쇄로 전선을 유지. 46장의 묵직한 구축.",
        "es": "Lista de Chamama, campeón del 40.º Namba Lega CS (2026/10/24). Gearframe y Fortress resuelven los Gadget repetidos mientras Breaker, Lanza Prohibida y Terremoto sostienen el campo; 46 cartas robustas."
      },
      "strengths": {
        "jp": [
          "ガジェット被り事故でも強引に殴って勝てる安定感と強引さ",
          "サイドチェンジがしやすく、不利なデッキに寄せた構築を作りやすい",
          "《血の代償》《強欲で謙虚な壺》でパワーも確保"
        ],
        "en": [
          "Stable and forceful even when Gadgets clash",
          "Easy to side into bad matchups",
          "Ultimate Offering and Pot of Duality add real power"
        ],
        "ch": [
          "即使齿轮撞牌也能强行取胜，兼具稳定与强度",
          "换边方便，易针对不利卡组调整",
          "血之代偿与谦虚之壶提供威力"
        ],
        "kr": [
          "가젯 겹침에도 강하게 밀어붙이는 안정감",
          "사이드 체인지가 쉬워 불리한 상대에 맞춰 구축 가능",
          "피의 대가·겸허한 항아리로 파워 확보"
        ],
        "es": [
          "Estable y contundente aun con Gadgets repetidos",
          "Fácil de ajustar en el Side contra cruces malos",
          "Ofrenda de Sangre y Pot of Duality dan potencia"
        ]
      },
      "weaknesses": {
        "jp": [
          "TGガジェットと比べると回った時のパワーでやや劣る",
          "ガジェットを引けていない時にマシン要素を引くと弱い"
        ],
        "en": [
          "Slightly less raw power than TG Gadget when it all flows",
          "Machine pieces are weak if drawn without a Gadget"
        ],
        "ch": [
          "与TG齿轮相比，运转时威力略逊",
          "没抽到齿轮时抽到机械要素会很弱"
        ],
        "kr": [
          "TG 가젯보다 풀가동 시 파워가 다소 낮음",
          "가젯을 못 뽑은 상태에서 머신 요소를 뽑으면 약함"
        ],
        "es": [
          "Algo menos de poder que TG Gadget al fluir",
          "Las piezas Machine flojean sin un Gadget"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "ガジェット → ギアフレーム",
            "en": "Gadget → Gearframe",
            "ch": "齿轮 → 齿轮架",
            "kr": "가젯 → 기어프레임",
            "es": "Gadget → Gearframe"
          },
          "steps": {
            "jp": "ガジェットを召喚してサーチを繋ぎ、被った場合は《マシンナーズ・ギアフレーム》で処理。《マシンナーズ・フォートレス》や《魔導戦士 ブレイカー》で戦線を作り、罠で相手の動きを受けながら殴り切ります。",
            "en": "Summon a Gadget to chain searches; if you draw duplicates, convert them with Machina Gearframe. Build a line with Machina Fortress and Breaker, then absorb the opponent's plays with traps and beat down.",
            "ch": "召唤齿轮连锁检索，撞牌时用机甲齿轮架处理，再以堡垒与破坏者建立战线，用陷阱化解对手动作后强攻。",
            "kr": "가젯으로 서치를 이어가고 겹치면 기어프레임으로 처리, 포트리스·브레이커로 전선을 만들어 함정으로 받아내며 공격합니다.",
            "es": "Invoca un Gadget para encadenar búsquedas, resuelve duplicados con Gearframe y construye línea con Fortress y Breaker mientras las trampas absorben jugadas."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "TGガジェット",
            "en": "TG Gadget",
            "ch": "TG齿轮",
            "kr": "TG 가젯",
            "es": "TG Gadget"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "構築次第だが、TGガジェットのほうが有利とされる。",
            "en": "Depends on builds, but TG Gadget is considered ahead.",
            "ch": "视构筑而定，一般认为TG齿轮略占上风。",
            "kr": "구축에 따르지만 TG 가젯이 유리하다고 평가.",
            "es": "Depende de la lista, pero TG Gadget suele tener ventaja."
          }
        },
        {
          "opponent": {
            "jp": "カラクリ",
            "en": "Karakuri",
            "ch": "机巧",
            "kr": "카라쿠리",
            "es": "Karakuri"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "カラクリは先攻展開が強力で、後攻だと厳しい。",
            "en": "Karakuri's first-turn power makes going second tough.",
            "ch": "机巧先攻展开强，后攻较难。",
            "kr": "카라쿠리는 선공 전개가 강해 후공이 힘듦.",
            "es": "Karakuri es muy fuerte de primero, difícil de segundo."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "グリーン・ガジェット",
              "en": "Green Gadget",
              "ch": "绿色齿轮"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "レッド・ガジェット",
              "en": "Red Gadget",
              "ch": "红色齿轮"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "イエロー・ガジェット",
              "en": "Yellow Gadget",
              "ch": "黄色齿轮"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "マシンナーズ・ギアフレーム",
              "en": "Machina Gearframe",
              "ch": "マシンナーズ・ギアフレーム"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "マシンナーズ・フォートレス",
              "en": "Machina Fortress",
              "ch": "マシンナーズ・フォートレス"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "魔導戦士 ブレイカー",
              "en": "Breaker the Magical Warrior",
              "ch": "魔导战士 破坏者"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "BF－疾風のゲイル",
              "en": "Blackwing - Gale the Whirlwind",
              "ch": "BF-疾風のゲイル"
            },
            "count": 1
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "強欲で謙虚な壺",
              "en": "Pot of Duality",
              "ch": "强欲而谦虚之壶"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "サイクロン",
              "en": "Mystical Space Typhoon",
              "ch": "旋风"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "ブラック・ホール",
              "en": "Dark Hole",
              "ch": "黑洞"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "地砕き",
              "en": "Smashing Ground",
              "ch": "地碎"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "精神操作",
              "en": "Mind Control",
              "ch": "精神操作"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "死者蘇生",
              "en": "Monster Reborn",
              "ch": "死者苏生"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "禁じられた聖槍",
              "en": "Forbidden Lance",
              "ch": "禁忌的圣枪"
            },
            "count": 3
          }
        ],
        "traps": [
          {
            "name": {
              "jp": "神の宣告",
              "en": "Solemn Judgment",
              "ch": "神之宣告"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "神の警告",
              "en": "Solemn Warning",
              "ch": "神之警告"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "奈落の落とし穴",
              "en": "Bottomless Trap Hole",
              "ch": "奈落的落穴"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "次元幽閉",
              "en": "Dimensional Prison",
              "ch": "次元幽闭"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "強制脱出装置",
              "en": "Compulsory Evacuation Device",
              "ch": "强制脱出装置"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "聖なるバリア －ミラーフォース－",
              "en": "Mirror Force",
              "ch": "神圣防护罩 -反射镜力-"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "激流葬",
              "en": "Torrential Tribute",
              "ch": "激流葬"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ダスト・シュート",
              "en": "Trap Dustshoot",
              "ch": "滑槽"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "血の代償",
              "en": "Ultimate Offering",
              "ch": "血之代偿"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "リビングデッドの呼び声",
              "en": "Call of the Haunted",
              "ch": "活死人的呼声"
            },
            "count": 1
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "スクラップ・ドラゴン",
              "en": "Scrap Dragon",
              "ch": "废铁龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ブラック・ローズ・ドラゴン",
              "en": "Black Rose Dragon",
              "ch": "黑蔷薇龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "カラクリ将軍 無零",
              "en": "Karakuri Shogun mdl 00 \"Burei\"",
              "ch": "カラクリ将軍 無零"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "BF－アーマード・ウィング",
              "en": "Blackwing Armed Wing",
              "ch": "BF-アーマード・ウィング"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "氷結界の龍 ブリューナク",
              "en": "Brionac, Dragon of the Ice Barrier",
              "ch": "冰结界之龙 光枪龙"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "フレムベル・ウルキサス",
              "en": "Flamvell Uruquizas",
              "ch": "炎狱乌鲁基萨斯"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.11 ビッグ・アイ",
              "en": "Number 11: Big Eye",
              "ch": "No.11 巨眼"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.16 色の支配者ショック・ルーラー",
              "en": "Number 16: Shock Master",
              "ch": "No.16 色之支配者"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ヴァイロン・ディシグマ",
              "en": "Vylon Disigma",
              "ch": "大日立方体"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.39 希望皇ホープ",
              "en": "Number 39: Utopia",
              "ch": "No.39 希望皇 霍普"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ジェムナイト・パール",
              "en": "Gem-Knight Pearl",
              "ch": "宝石骑士·珍珠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "イビリチュア・メロウガイスト",
              "en": "Evigishki Merrowgeist",
              "ch": "邪遗式人鱼风灵"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "インヴェルズ・ローチ",
              "en": "Steelswarm Roach",
              "ch": "侵入魔鬼·蟑螂"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "発条機甲ゼンマイスター",
              "en": "Wind-Up Zenmaister",
              "ch": "发条机甲 发条大师"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "キメラテック・フォートレス・ドラゴン",
              "en": "Chimeratech Fortress Dragon",
              "ch": "嵌合要塞龙"
            },
            "count": 1
          }
        ],
        "side": [
          {
            "name": {
              "jp": "D.D.クロウ",
              "en": "D.D. Crow",
              "ch": "D.D.乌鸦"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "サイバー・ドラゴン",
              "en": "Cyber Dragon",
              "ch": "电子龙"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "霊滅術師 カイクウ",
              "en": "Kycoo the Ghost Destroyer",
              "ch": "灵灭术师 海空"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "パペット・プラント",
              "en": "Puppet Plant",
              "ch": "傀儡植物"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "冥府の使者ゴーズ",
              "en": "Gorz the Emissary of Darkness",
              "ch": "冥府之使者 格斯"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "カオスポッド",
              "en": "Morphing Jar #2",
              "ch": "混沌壶"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "月の書",
              "en": "Book of Moon",
              "ch": "月之书"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "強制脱出装置",
              "en": "Compulsory Evacuation Device",
              "ch": "强制脱出装置"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "砂塵の大竜巻",
              "en": "Dust Tornado",
              "ch": "沙尘之大龙卷"
            },
            "count": 2
          }
        ]
      }
    },
    {
      "slug": "pure-hero-aomori-127th-1st",
      "tier": "Tier 1",
      "difficulty": 4,
      "accentColor": "from-sky-600 to-blue-700",
      "tournamentResult": {
        "placement": "優勝",
        "placementLocalized": {
          "jp": "🏆 優勝",
          "en": "🏆 1st Place",
          "ch": "🏆 冠军",
          "kr": "🏆 우승",
          "es": "🏆 1.er Lugar"
        },
        "tournamentName": "第127回オグイベントCS in 青森",
        "date": "2026/11/15",
        "pilot": "Takechinpan",
        "sourceUrl": "https://ygo1103.genexlab.yorunotsuzuki.com/recipes/nov26-2121918388683653193-1",
        "mainCount": 40,
        "extraCount": 15,
        "sideCount": 15
      },
      "name": {
        "jp": "ピュアHERO（Rライトジャスティス2枚）",
        "en": "Pure HERO (R-Righteous Justice ×2)",
        "ch": "纯英雄（R-正义之光2张）",
        "kr": "퓨어 히어로 (R-라이트 저스티스 2장)",
        "es": "HERO Puro (R-Righteous Justice ×2)"
      },
      "tagline": {
        "jp": "モンスター8枚だけで回すHERO。超融合3枚とRライトジャスティスで青森CSを制した最新型",
        "en": "An 8-monster HERO list: Super Polymerization ×3 and R-Righteous Justice won the Aomori CS",
        "ch": "仅8只怪兽的英雄：3张超融合与R-正义之光拿下青森CS冠军",
        "kr": "몬스터 8장만으로 도는 히어로. 초융합 3장과 R-라이트 저스티스로 아오모리 CS 우승",
        "es": "HERO con solo 8 monstruos: Súper Polimerización ×3 y R-Righteous Justice ganaron el CS de Aomori"
      },
      "overview": {
        "jp": "第127回オグイベントCS in 青森（2026/11/15）で優勝したTakechinpan選手のピュアHERO。《E・HERO バブルマン》《アナザー・ネオス》を軸に、《E－エマージェンシーコール》《ミラクル・フュージョン》《超融合》各3枚で展開。《R－ライトジャスティス》で相手の伏せカードを一掃し、《ヒーロー・ブラスト》3枚と罠で粘る構築です。",
        "en": "Piloted by Takechinpan to 1st Place at the 127th Ogi Event CS in Aomori (2026/11/15). Built around Bubbleman and Neos Alius with 3 Emergency Call, 3 Miracle Fusion and 3 Super Polymerization, R-Righteous Justice sweeps backrow while 3 Hero Blast and traps keep the longevity.",
        "ch": "Takechinpan选手夺得第127届Ogi Event CS in 青森（2026/11/15）冠军的纯英雄。以泡沫人与新宇侠为核心，3张紧急呼叫、奇迹融合、超融合展开，R-正义之光清场，3张英雄爆破与陷阱维持续航。",
        "kr": "제127회 오기 이벤트 CS in 아오모리(2026/11/15) 우승 Takechinpan 선수의 퓨어 히어로. 버블맨·아나더 네오스 중심에 긴급 콜·미라클·초융합 각 3장으로 전개, R-라이트 저스티스로 뒷면 정리.",
        "es": "Lista de Takechinpan, campeón del 127.º Ogi Event CS en Aomori (2026/11/15). Bubbleman y Neos Alius con Llamada de Emergencia, Fusión Milagrosa y Súper Polimerización ×3; R-Righteous Justice barre el backrow."
      },
      "strengths": {
        "jp": [
          "《ヒーローアライブ》系の上振れと《超融合》による妨害を両立",
          "《R－ライトジャスティス》で伏せデッキに1対多交換できる",
          "スキルドレインやくず鉄のかかしなど対策札もサイドに充実"
        ],
        "en": [
          "Combines upside plays with Super Polymerization disruption",
          "R-Righteous Justice trades one-for-many against set-heavy decks",
          "Side has Skill Drain, Scrap-Iron Scarecrow and more tech"
        ],
        "ch": [
          "兼具上限爆发与超融合干扰",
          "R-正义之光可对盖放卡组1换多",
          "副卡有技能抽取、废铁稻草人等针对手段"
        ],
        "kr": [
          "상승 전개와 초융합 방해를 겸비",
          "R-라이트 저스티스로 뒷면 덱에 1대다 교환",
          "스킬 드레인·고철 허수아비 등 사이드 충실"
        ],
        "es": [
          "Combina jugadas altas con interrupción de Súper Polimerización",
          "R-Righteous Justice cambia uno por muchos contra backrow",
          "Side con Skill Drain, Espantapájaros de Chatarra y más"
        ]
      },
      "weaknesses": {
        "jp": [
          "モンスターが8枚と少なく、引きによる事故が起こりうる",
          "《ブラック・ホール》や《超融合》など汎用除去が苦手"
        ],
        "en": [
          "Only 8 monsters, so draws can brick",
          "Generic removal like Dark Hole and Super Polymerization is troublesome"
        ],
        "ch": [
          "怪兽仅8张，抽牌不佳可能卡手",
          "黑洞、超融合等通用除去较为棘手"
        ],
        "kr": [
          "몬스터가 8장뿐이라 드로우에 따라 사고 가능",
          "블랙홀·초융합 등 범용 제거에 약함"
        ],
        "es": [
          "Solo 8 monstruos: riesgo de manos muertas",
          "Le molestan Agujero Negro y Súper Polimerización"
        ]
      },
      "keyCombos": [
        {
          "title": {
            "jp": "エマコ → ヒーローアライブ展開",
            "en": "Emergency Call → Alive Line",
            "ch": "紧急呼叫 → 英雄复活线",
            "kr": "긴급 콜 → 히어로 어라이브 라인",
            "es": "Llamada de Emergencia → Línea Alive"
          },
          "steps": {
            "jp": "《E－エマージェンシーコール》でHEROをサーチし、《ミラクル・フュージョン》や《超融合》で融合モンスターを出して盤面を形成。《R－ライトジャスティス》で相手の伏せカードを破壊し、次のターンの攻撃に繋げます。",
            "en": "Fetch a HERO with E - Emergency Call, summon a Fusion Monster via Miracle Fusion or Super Polymerization, and clear the opponent's set cards with R-Righteous Justice before pushing damage next turn.",
            "ch": "用紧急呼叫检索英雄，借奇迹融合或超融合叫出融合怪兽成型，再用R-正义之光破坏对手盖卡，次回合发动攻击。",
            "kr": "긴급 콜로 히어로를 서치, 미라클·초융합으로 융합 몬스터를 소환해 필드를 형성하고 R-라이트 저스티스로 상대 뒷면을 정리합니다.",
            "es": "Busca un HERO con Llamada de Emergencia, invoca Fusión con Milagrosa o Súper Polimerización y limpia el backrow rival con R-Righteous Justice."
          }
        }
      ],
      "matchups": [
        {
          "opponent": {
            "jp": "カラクリ",
            "en": "Karakuri",
            "ch": "机巧",
            "kr": "카라쿠리",
            "es": "Karakuri"
          },
          "rating": "Favored",
          "note": {
            "jp": "HEROはカラクリに強く、超融合で展開を妨害できる。",
            "en": "HERO is strong against Karakuri, and Super Polymerization disrupts its setup.",
            "ch": "英雄克制机巧，超融合可干扰其展开。",
            "kr": "히어로는 카라쿠리에 강하고 초융합으로 전개를 방해.",
            "es": "HERO es fuerte contra Karakuri y Súper Polimerización frena su plan."
          }
        },
        {
          "opponent": {
            "jp": "ジャンクドッペル",
            "en": "Junk Doppel",
            "ch": "废品双生",
            "kr": "정크 도플",
            "es": "Junk Doppel"
          },
          "rating": "Unfavored",
          "note": {
            "jp": "ジャンド系は苦手。サイドのスキルドレインなどで対抗。",
            "en": "Jund-style decks are hard; use Side tech such as Skill Drain.",
            "ch": "对废二较为不利，靠副卡技能抽取等应对。",
            "kr": "정크 계열은 불리. 사이드 스킬 드레인 등으로 대응.",
            "es": "Los Jund son difíciles; usa Skill Drain del Side."
          }
        }
      ],
      "deckList": {
        "monsters": [
          {
            "name": {
              "jp": "E・HERO アナザー・ネオス",
              "en": "Elemental HERO Neos Alius",
              "ch": "元素英雄 次新宇侠"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "E・HERO エアーマン",
              "en": "Elemental HERO Stratos",
              "ch": "元素英雄 天空侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO バブルマン",
              "en": "Elemental HERO Bubbleman",
              "ch": "元素英雄 水泡侠"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "BF－精鋭のゼピュロス",
              "en": "Blackwing - Zephyros the Elite",
              "ch": "黑羽-精锐之泽费洛斯"
            },
            "count": 1
          }
        ],
        "spells": [
          {
            "name": {
              "jp": "ミラクル・フュージョン",
              "en": "Miracle Fusion",
              "ch": "奇迹融合"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "R－ライトジャスティス",
              "en": "R-Righteous Justice",
              "ch": "R-ライトジャスティス"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "E－エマージェンシーコール",
              "en": "E - Emergency Call",
              "ch": "E-紧急呼救"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "未来融合－フューチャー・フュージョン",
              "en": "Future Fusion",
              "ch": "未来融合-フューチャー・フュージョン"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "デュアルスパーク",
              "en": "Gemini Spark",
              "ch": "二重电光"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "死者蘇生",
              "en": "Monster Reborn",
              "ch": "死者苏生"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "強欲で謙虚な壺",
              "en": "Pot of Duality",
              "ch": "强欲而谦虚之壶"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "超融合",
              "en": "Super Polymerization",
              "ch": "超融合"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "増援",
              "en": "Reinforcement of the Army",
              "ch": "增援"
            },
            "count": 1
          }
        ],
        "traps": [
          {
            "name": {
              "jp": "ヒーロー・ブラスト",
              "en": "Hero Blast",
              "ch": "英雄爆破"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "神の宣告",
              "en": "Solemn Judgment",
              "ch": "神之宣告"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "くず鉄のかかし",
              "en": "Scrap-Iron Scarecrow",
              "ch": "废铁稻草人"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "次元幽閉",
              "en": "Dimensional Prison",
              "ch": "次元幽闭"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "奈落の落とし穴",
              "en": "Bottomless Trap Hole",
              "ch": "奈落的落穴"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "盗賊の七つ道具",
              "en": "Seven Tools of the Bandit",
              "ch": "盗贼的七道具"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "王宮の弾圧",
              "en": "Royal Oppression",
              "ch": "王宫的弹压"
            },
            "count": 1
          }
        ],
        "extra": [
          {
            "name": {
              "jp": "E・HERO アブソルートZero",
              "en": "Elemental HERO Absolute Zero",
              "ch": "元素英雄 绝对零度侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO Great TORNADO",
              "en": "Elemental HERO Great Tornado",
              "ch": "元素英雄 龙卷侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO ガイア",
              "en": "Elemental HERO Gaia",
              "ch": "元素英雄 大地侠"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "E・HERO The シャイニング",
              "en": "Elemental HERO The Shining",
              "ch": "元素英雄 闪光侠"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "E・HERO エスクリダオ",
              "en": "Elemental HERO Escuridao",
              "ch": "元素英雄 幽暗侠"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "E・HERO ノヴァマスター",
              "en": "Elemental HERO Nova Master",
              "ch": "元素英雄 新星主宰"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.39 希望皇ホープ",
              "en": "Number 39: Utopia",
              "ch": "No.39 希望皇 霍普"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "イビリチュア・メロウガイスト",
              "en": "Evigishki Merrowgeist",
              "ch": "邪遗式人鱼风灵"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "インヴェルズ・ローチ",
              "en": "Steelswarm Roach",
              "ch": "侵入魔鬼·蟑螂"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "No.16 色の支配者ショック・ルーラー",
              "en": "Number 16: Shock Master",
              "ch": "No.16 色之支配者"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ヴァイロン・ディシグマ",
              "en": "Vylon Disigma",
              "ch": "大日立方体"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "ジェムナイト・パール",
              "en": "Gem-Knight Pearl",
              "ch": "宝石骑士·珍珠"
            },
            "count": 1
          }
        ],
        "side": [
          {
            "name": {
              "jp": "スノーマンイーター",
              "en": "Snowman Eater",
              "ch": "雪人食者"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "オネスト",
              "en": "Honest",
              "ch": "欧尼斯特"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "冥府の使者ゴーズ",
              "en": "Gorz the Emissary of Darkness",
              "ch": "冥府之使者 格斯"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "D.D.アサイラント",
              "en": "D.D. Assailant",
              "ch": "D.D.アサイラント"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "鳳翼の爆風",
              "en": "Phoenix Wing Wind Blast",
              "ch": "鳳翼の爆風"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "盗賊の七つ道具",
              "en": "Seven Tools of the Bandit",
              "ch": "盗贼的七道具"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "群雄割拠",
              "en": "Rivalry of Warlords",
              "ch": "群雄割据"
            },
            "count": 2
          },
          {
            "name": {
              "jp": "スキルドレイン",
              "en": "Skill Drain",
              "ch": "技能抽取"
            },
            "count": 3
          },
          {
            "name": {
              "jp": "聖なるバリア －ミラーフォース－",
              "en": "Mirror Force",
              "ch": "神圣防护罩 -反射镜力-"
            },
            "count": 1
          },
          {
            "name": {
              "jp": "異次元からの帰還",
              "en": "Return from the Different Dimension",
              "ch": "異次元からの帰還"
            },
            "count": 1
          }
        ]
      }
    },
    {
      slug: "six-samurai-ycs-charlotte-1st",
      tier: "Tier 1",
      region: "tcg",
      difficulty: 2,
      accentColor: "from-red-700 to-rose-700",
      tournamentResult: {
        placement: "優勝",
        placementLocalized: PLACEMENT_1ST,
        tournamentName: "2011 YCS Charlotte (TCG)",
        date: "2011/03/19-20",
        pilot: "Sean Coovert",
        sourceUrl: "https://yugiohblog.konami.com/2011/ycs/top-32-decklists-from-ycs-charlotte/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "六武衆（YCSシャーロット優勝・TCG）",
        en: "Six Samurai (YCS Charlotte 1st · TCG)",
        ch: "六武众（YCS夏洛特冠军·TCG）",
        kr: "육무중 (YCS 샬럿 우승·TCG)",
        es: "Six Samurai (1.º YCS Charlotte · TCG)",
      },
      tagline: {
        jp: "2011年3月のYCSシャーロットを制したTCG版六武衆 — 結束3枚と諸刃の活人剣術で殴り切る王道ビート",
        en: "TCG Six Samurai that won YCS Charlotte March 2011 — pure battle with 3 United and Double-Edged Technique",
        ch: "2011年3月YCS夏洛特冠军TCG六武众——3张结束与双刃活人剑术的纯打击构筑",
        kr: "2011년 3월 YCS 샬럿 우승 TCG 육무중 — 결속 3장과 양날검으로 밀어붙이는 정통 비트",
        es: "Six Samurai TCG campeón de YCS Charlotte (marzo 2011): United ×3 y Doble Filo para ganar a la fuerza",
      },
      overview: {
        jp: "OCGの難波レガCS準優勝リストとほぼ同型の、当時の六武衆の完成形。《六武衆の結束》3枚で《真六武衆－シエン》を最速で立て、《諸刃の活人剣術》3枚で相手の反撃を封じて殴り切ります。OCG版と異なり《成金ゴブリン》と《紫炎の狼煙》を3枚ずつ積んだ手札交換型で、先攻後攻を問わず展開力が高いのが特徴です。",
        en: "The definitive Six Samurai build of March 2011, nearly identical in shell to the modern OCG lists. Triple United plus Triple Smoke Signal dig out Shi En fast, and triple Double-Edged Technique lets it attack through backrow. Unlike OCG lists it runs 3 Upstart Goblin for extra consistency.",
        ch: "2011年3月六武众的完成形态，与现代OCG构筑几乎同型。3张结束+3张紫炎狼烟快速召唤紫炎，3张双刃活人剑术无视后场反击。与OCG版不同的是投入3张成金哥布林，先后攻展开力更强。",
        kr: "2011년 3월 육무중의 완성형. 결속·봉화 각 3장으로 시엔을 가장 빠르게 세우고 양날검 3장으로 후공을 뚫고 밀어붙입니다. OCG판과 달리 성금 고블린 3장을 넣어 손패 교환력이 높습니다.",
        es: "La lista definitiva de Six Samurai de marzo 2011, casi idéntica a las actuales OCG. Unidos y Señal de Humo ×3 sacan a Shi En rápido y Doble Filo ×3 permite atacar a través del backrow. A diferencia de OCG lleva 3 Upstart Goblin para más consistencia.",
      },
      strengths: {
        jp: [
          "《真六武衆－シエン》が《諸刃の活人剣術》3枚でほぼ確実に攻撃を通せる",
          "成金ゴブリン3枚で手札事故を大幅に軽減",
          "先攻・後攻どちらでも盤面を作れる展開力",
        ],
        en: [
          "Shi En attacks through almost any backrow thanks to 3 Double-Edged Technique",
          "3 Upstart Goblin drastically reduces bad-hand risk",
          "Builds a board from either turn order",
        ],
        ch: [
          "紫炎在3张双刃活人剑术辅助下几乎必定突破后场",
          "3张成金哥布林大幅降低手牌事故",
          "先后攻均可成型",
        ],
        kr: [
          "양날검 3장으로 시엔의 공격이 거의 확실히 통과",
          "성금 고블린 3장으로 패 사고 대폭 감소",
          "선공·후공 모두 필드 구축 가능",
        ],
        es: [
          "Shi En ataca a través del backrow casi siempre con Doble Filo ×3",
          "3 Upstart Goblin reducen mucho las malas manos",
          "Construye campo en cualquier turno",
        ],
      },
      weaknesses: {
        jp: [
          "下級がバニラ同然で《六武の門》を引けないと展開が止まる",
          "《パペット・プラント》《サイファー・スカウト》系の戦士族メタに注意",
        ],
        en: [
          "Low-level Samurai are near-vanilla; missing Gateway of the Six stalls the play",
          "Watch for warrior hate like Puppet Plant and Cipher Soldier after siding",
        ],
        ch: [
          "下级近乎通常怪，抽不到六武之门则展开停滞",
          "注意傀儡植物等战士族针对",
        ],
        kr: [
          "하급이 바닐라 수준이라 육무의 문을 못 뽑으면 전개 정지",
          "사이드 후 전사족 메타(퍼펫 플랜트 등) 주의",
        ],
        es: [
          "Los Samurai de bajo nivel son casi vainilla; sin Puerta de los Seis el juego se detiene",
          "Cuidado con hate a guerreros como Puppet Plant tras el Side",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "狼煙サーチ → 結束でシエン着地",
            en: "Smoke Signal search → United stacks → Shi En",
            ch: "狼烟检索 → 结束积攒 → 紫炎登场",
            kr: "봉화 서치 → 결속 카운터 → 시엔 착지",
            es: "Búsqueda con Señal de Humo → Contadores con Unidos → Shi En",
          },
          steps: {
            jp: "《紫炎の狼煙》で六武衆をサーチし《六武衆の結束》を発動。下級を並べて《真六武衆－シエン》をシンクロし、《諸刃の活人剣術》で相手の罠ごと攻撃を通します。",
            en: "Shi En's Smoke Signal grabs a Samurai, Six Samurai United starts stacking Bushido counters, then sync into Legendary Shi En and let Double-Edged Technique smash through traps.",
            ch: "紫炎的狼烟检索六武众，发动结束积攒武士道指示物，同调紫炎后用双刃活人剑术无视陷阱强攻。",
            kr: "봉화로 육무중을 서치하고 결속으로 카운터를 쌓아 시엔을 시크로. 양날검으로 함정을 뚫고 공격합니다.",
            es: "Señal de Humo busca un Samurai, Unidos acumula contadores y se sincroniza a Shi En; Doble Filo atraviesa las trampas rivales.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "墓守", en: "Gravekeeper's", ch: "守墓", kr: "묘지기", es: "Gravekeeper's" },
          rating: "Even",
          note: {
            jp: "殴り切り型同士の接戦。先攻でシエンを立てられれば押し切れる。",
            en: "A race against another beatdown deck; a fast first-turn Shi En usually decides it.",
            ch: "同为打击型的势均力敌对局；先攻立起紫炎即可压制。",
            kr: "비트다운끼리의 접전. 선공 시엔 성립 시 압승.",
            es: "Carrera entre beatdowns; un Shi En rápido en primer turno suele decidir.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Favored",
          note: {
            jp: "《諸刃の活人剣術》で《ヒーロー・ブラスト》ごと攻撃を通しやすい。",
            en: "Double-Edged Technique pushes through Hero Blast and their backrow.",
            ch: "双刃活人剑术可穿透英雄爆破与后场。",
            kr: "양날검으로 히어로 블래스트까지 뚫고 공격하기 쉬움.",
            es: "Doble Filo atraviesa Hero Blast y el backrow rival.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("六武衆の影武者", "Kagemusha of the Six Samurai", 3, "六武衆の影武者"),
          c("真六武衆－キザン", "Legendary Six Samurai - Kizan", 3, "真六武衆－キザン"),
          c("真六武衆－カゲキ", "Legendary Six Samurai - Kageki", 3, "真六武衆－カゲキ"),
          c("六武衆の師範", "Grandmaster of the Six Samurai", 2, "六武衆の師範"),
          c("紫炎の老中 エニシ", "Enishi, Shien's Chancellor", 1, "紫炎の老中 エニシ"),
          c("六武衆の手", "Hand of the Six Samurai", 1, "六武衆の手"),
        ],
        spells: [
          c("成金ゴブリン", "Upstart Goblin", 3, "成金ゴブリン"),
          c("紫炎の狼煙", "Shien's Smoke Signal", 3, "紫炎の狼煙"),
          c("六武衆の結束", "Six Samurai United", 3, "六武衆の結束"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("ハリケーン", "Giant Trunade", 1, "飓风"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("増援", "Reinforcement of the Army", 1, "增援"),
          c("六武の門", "Gateway of the Six", 1, "六武之门"),
        ],
        traps: [
          c("諸刃の活人剣術", "Double-Edged Sword Technique", 3, "诸刃的活人剑术"),
          c("六尺瓊勾玉", "Musakani Magatama", 2, "六尺琼勾玉"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩"),
          c("王宮の弾圧", "Royal Oppression", 1, "王宫的弹压"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("真六武衆－シエン", "Legendary Six Samurai - Shi En", 2, "真六武衆－シエン"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("ナチュル・パルキオン", "Naturia Barkion", 1, "自然木鳞龙"),
          c("ギガンテック・ファイター", "Colossal Fighter", 1, "钢铁巨拳"),
          c("大地の騎士ガイアナイト", "Gaia Knight, the Force of Earth", 1, "大地之骑士 盖亚骑士"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 1, "废铁龙"),
          c("スクラップ・デスデーモン", "Scrap Archfiend", 1, "废铁恶魔"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "混沌战士 -开辟的使者-"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("マジカル・アンドロイド", "Magical Android", 1, "魔法安卓"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("ミスト・ウォーム", "Mist Wurm", 1, "薄雾蠕虫"),
          c("エンシェント・フェアリー・ドラゴン", "Ancient Fairy Dragon", 1, "远古精灵龙"),
        ],
        side: [
          c("砂塵の大竜巻", "Dust Tornado", 2, "沙尘之大龙卷"),
          c("地砕き", "Smashing Ground", 2, "大地碎裂"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("抹殺の使徒", "Nobleman of Crossout", 2, "抹杀之使徒"),
          c("D.D.クロウ", "D.D. Crow", 2, "D.D.乌鸦"),
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
        ],
      },
    },
    {
      slug: "fish-ycs-charlotte-2nd",
      tier: "Tier 1",
      region: "tcg",
      difficulty: 4,
      accentColor: "from-cyan-600 to-blue-700",
      tournamentResult: {
        placement: "準優勝",
        placementLocalized: PLACEMENT_2ND,
        tournamentName: "2011 YCS Charlotte (TCG)",
        date: "2011/03/19-20",
        pilot: "Nicky Lacaille",
        sourceUrl: "https://yugiohblog.konami.com/2011/ycs/top-32-decklists-from-ycs-charlotte/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "フィッシュ（YCSシャーロット準優勝・TCG）",
        en: "Fish (YCS Charlotte 2nd · TCG)",
        ch: "鱼人（YCS夏洛特亚军·TCG）",
        kr: "피쉬 (YCS 샬럿 준우승·TCG)",
        es: "Fish (2.º YCS Charlotte · TCG)",
      },
      tagline: {
        jp: "カエル・コエラカントのリバース効果で無限に粘る準優勝構築 — フォーミュラ・シンクロン×3の耐性エンジン",
        en: "2nd Place YCS Charlotte: frogs & Coelacanth flip-revival grind powered by 3 Formula Synchron",
        ch: "亚军构筑：青蛙与腔棘鱼反转复活无限消耗，3张公式同步者耐久引擎",
        kr: "준우승 구축: 개구리·실러캔스 리버스로 끈질기게 버티는 3장 포뮬러 싱크론 엔진",
        es: "2.º en YCS Charlotte: sapos y Colacanto con resurrección por volteo y 3 Formula Synchron",
      },
      overview: {
        jp: "YCSシャーロット準優勝のNicky Lacaille選手のフィッシュデッキ。当時TCG独占だった《超古代深海王 コエラカント》を3枚積み、《強欲なウツボ》で水属性を手札に戻してドローを回し続ける独特の構成。《黄泉ガエル》と《スワップ・フロッグ》《デュープ・フロッグ》の墓地リバースで盤面を維持し、《フォーミュラ・シンクロン》×3から《スターダスト・ドラゴン/バスター》や《レッド・ノヴァ・ドラゴン》へ繋ぐ耐久戦型です。",
        en: "Nicky Lacaille's 2nd Place list. Triple Superancient Deepsea King Coelacanth (TCG-exclusive at the time) plus Moray of Greed loops card draw by bouncing WATER monsters. Treeborn Frog, Swap Frog and Dupe Frog flip-revive from the GY to hold the board, then Formula Synchron ×3 feeds Shooting Star Dragon and Red Nova Dragon for an attrition gameplan.",
        ch: "Nicky Lacaille的亚军卡表。当时TCG独占的超古代深海王腔棘鱼×3配合强欲的乌特回手水族持续抽牌；黄泉蛙、交换蛙、复制蛙从墓地反转复活稳住场面，再由3张公式同步者接 Shooting Star Dragon 与红新星龙打持久战。",
        kr: "Nicky Lacaille의 준우승 덱. 당시 TCG 독점이던 실러캔스 3장과 강욕한 우츠보로 물 속성을 손으로 되돌려 계속 드로우. 황천개구리·스왑·듀프 개구리의 리버스 소생으로 판을 유지하고 포뮬러 싱크론 3장에서 슈팅 스타·레드 노바로 이어지는 지구전형입니다.",
        es: "La lista de Nicky Lacaille (2.º). Colacanto ×3 (exclusivo TCG entonces) con Moray of Greed hace loop de robo rebotando monstruos WATER. Los sapos resucitan por volteo y 3 Formula Synchron alimentan Shooting Star Dragon y Red Nova Dragon para un juego de desgaste.",
      },
      strengths: {
        jp: [
          "《強欲なウツボ》＋水属性モンスターで事実上のドローエンジンを形成",
          "カエル系の墓地リバースで除去されても盤面を維持できる",
          "《スターダスト・ドラゴン/バスター》の効果無効で攻撃を受け流せる",
        ],
        en: [
          "Moray of Greed + WATER monsters form a near-infinite draw engine",
          "GY flip-revival frogs rebuild the board after removal",
          "Shooting Star Dragon's negation lets it tank attacks",
        ],
        ch: [
          "强欲的乌特+水族构成近乎无限的抽牌引擎",
          "青蛙墓地反转复活，解场后仍能维持场面",
          "Shooting Star Dragon 无效化可硬吃攻击",
        ],
        kr: [
          "우츠보+물 속성으로 사실상 무한 드로우 엔진",
          "개구리 리버스 소생으로 제거 후에도 판 유지",
          "슈팅 스타 드래곤 무효로 공격을 버텨냄",
        ],
        es: [
          "Moray of Greed + monstruos WATER = motor de robo casi infinito",
          "Sapos resucitan desde el Cementerio tras la remoción",
          "Shooting Star Dragon niega efectos y aguanta ataques",
        ],
      },
      weaknesses: {
        jp: [
          "《マレフィセント・カタストロフィ》や戦闘ダメージ軽減に弱く長期戦で押し切られる",
          "《パペット・プラント》でカエル・コエラカントを除去されると一気に失速",
        ],
        en: [
          "Folds to Malevolent Catastrophe and battle-damage reducers in long games",
          "Puppet Plant exiling the frogs/Coelacanths causes a sudden collapse",
        ],
        ch: [
          "惧怕恶灾与战斗伤害减免，长盘容易被磨死",
          "傀儡植物除外青蛙/腔棘鱼后迅速崩盘",
        ],
        kr: [
          "카타스트로피·전투 대미지 경감에 약하고 장기전에서 밀림",
          "퍼펫 플랜트로 개구리·실러캔스가 제외되면 급격히 무너짐",
        ],
        es: [
          "Pierde contra Malevolent Catastrophe y reducciones de daño en partidas largas",
          "Puppet Plant exiliando sapos/Colacanto provoca un colapso repentino",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "モレイ・オブ・グリード ループ",
            en: "Moray of Greed Draw Loop",
            ch: "强欲的乌特 抽牌循环",
            kr: "우츠보 드로우 루프",
            es: "Bucle de robo con Moray of Greed",
          },
          steps: {
            jp: "手札の水属性モンスター（カエル・コエラカント等）を《強欲なウツボ》でデッキに戻して3枚ドロー。墓地のカエルはスタンバイフェイズに自動で特殊召喚されるため、実質無限に手札を補充しながら盤面を維持できます。",
            en: "Bounce hand WATER monsters (frogs/Coelacanth) with Moray of Greed to draw 3. The frogs in the GY auto-revive on your Standby Phase, so you effectively cycle endless resources while holding the field.",
            ch: "用强欲的乌特将手牌水族（青蛙/腔棘鱼）回deck抽3张；墓地青蛙在 standby 自动特殊召唤，等于无限补充资源并稳住场面。",
            kr: "손패 물 속성을 우츠보로 덱에 되돌려 3장 드로우. 묘지 개구리는 스탠바이 페이즈에 자동 소생되어 사실상 무한 리소스로 필드를 유지합니다.",
            es: "Devuelve monstruos WATER de la mano con Moray of Greed para robar 3. Los sapos del Cementerio resucitan solos en Standby Phase, manteniendo recursos y campo casi infinitos.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "墓守", en: "Gravekeeper's", ch: "守墓", kr: "묘지기", es: "Gravekeeper's" },
          rating: "Favored",
          note: {
            jp: "長期戦のリソース勝負で圧倒的に有利。ネクロバレーは通常罠なので直接は止められない。",
            en: "Wins the long resource war easily; Necrovalley is a normal spell and can't be stopped by traps.",
            ch: "长盘资源战压倒性优势；王谷是普通魔法，陷阱无法直接阻止。",
            kr: "장기 리소스전에서 압도적 유리. 네크로밸리는 일반 마법이라 함정으로 못 막음.",
            es: "Gana la guerra de recursos larga; Necrovalle es magia normal y las trampas no lo paran.",
          },
        },
        {
          opponent: { jp: "先攻ビート", en: "Fast Beatdown", ch: "快攻打击", kr: "선공 비트", es: "Beatdown Rápido" },
          rating: "Unfavored",
          note: {
            jp: "六武衆・HEROの先攻に押し切られると苦しい。サイドの除去で凌ぐ。",
            en: "Gets run over by fast first-turn Six Samurai/HERO; lean on side removal.",
            ch: "被六武众、英雄的先攻压制则吃力，靠副卡除去应对。",
            kr: "육무중·히어로 선공에 밀리면 힘듦. 사이드 제거로 버팀.",
            es: "Pierde contra primeros turnos rápidos de Samurai/HERO; usa la remoción del Side.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("超古代深海王 コエラカント", "Superancient Deepsea King Coelacanth", 3, "超古代深海王"),
          c("スワップ・フロッグ", "Swap Frog", 3, "交换蛙"),
          c("デュープ・フロッグ", "Dupe Frog", 3, "复制蛙"),
          c("フィッシュバーグ・ブラスター", "Fishborg Blaster", 3, "鱼人重炮"),
          c("オイスター・マイスター", "Oyster Meister", 3, "牡蛎宗师"),
          c("黄泉ガエル", "Treeborn Frog", 2, "黄泉蛙"),
          c("ライトアンドダークネス・ドラゴン", "Light and Darkness Dragon", 2, "光与暗之龙"),
          c("ロニントードリン", "Ronintoadin", 1, "浪人蟾蜍"),
          c("スノーマンイーター", "Snowman Eater", 1, "雪人食者"),
          c("冥府の使者ゴーズ", "Gorz the Emissary of Darkness", 1, "冥府之使者 格斯"),
          c("トラゴエディア", "Tragoedia", 1, "特拉戈迪亚"),
        ],
        spells: [
          c("強欲なウツボ", "Moray of Greed", 3, "强欲的乌特"),
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦逊之壶"),
          c("エネミー・コントローラー", "Enemy Controller", 3, "敌人控制器"),
          c("封印の黄金櫃", "Gold Sarcophagus", 3, "封印的黄金柜"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("ハリケーン", "Giant Trunade", 1, "飓风"),
        ],
        traps: [],
        extra: [
          c("フォーミュラ・シンクロン", "Formula Synchron", 3, "公式同步者"),
          c("アーモリー・アーム", "Armory Arm", 2, "装甲手臂"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("海竜神－ジシャルナードン", "Sea Dragon Lord Gishilnodon", 1, "海龙神 吉尔诺顿"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("レッド・デーモンズ・ドラゴン", "Red Dragon Archfiend", 1, "红龙邪神"),
          c("ギガンテック・ファイター", "Colossal Fighter", 1, "钢铁巨拳"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 1, "废铁龙"),
          c("スターダスト・ドラゴン/バスター", "Shooting Star Dragon", 1, "流星龙/爆裂模式龙"),
          c("レッド・ノヴァ・ドラゴン", "Red Nova Dragon", 1, "红色新星龙"),
        ],
        side: [
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "混沌战士 -开辟的使者-"),
          c("ロニントードリン", "Ronintoadin", 1, "浪人蟾蜍"),
          c("サイバー・ドラゴン", "Cyber Dragon", 3, "电子龙"),
          c("D.D.クロウ", "D.D. Crow", 3, "D.D.乌鸦"),
          c("パペット・プラント", "Puppet Plant", 3, "傀儡植物"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("マレフィセント・カタストロフィ", "Malevolent Catastrophe", 3, "恶灾"),
        ],
      },
    },
    {
      slug: "x-sabers-ycs-charlotte-top32",
      tier: "Tier 2",
      region: "tcg",
      difficulty: 3,
      accentColor: "from-amber-700 to-orange-700",
      tournamentResult: {
        placement: "ベスト32",
        placementLocalized: PLACEMENT_TOP32,
        tournamentName: "2011 YCS Charlotte (TCG)",
        date: "2011/03/19-20",
        pilot: "Billy Brake",
        sourceUrl: "https://yugiohblog.konami.com/2011/ycs/top-32-decklists-from-ycs-charlotte/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "XX－セイバー（YCSシャーロットTOP32・TCG）",
        en: "XX-Sabers (YCS Charlotte Top 32 · TCG)",
        ch: "XX圣剑士（YCS夏洛特32强·TCG）",
        kr: "XX세이버 (YCS 샬럿 32강·TCG)",
        es: "XX-Sabers (Top 32 YCS Charlotte · TCG)",
      },
      tagline: {
        jp: "《エネミー・コントローラー》で相手モンスターを奪うTCG版XXセイバー — ガトムズ二枚看板の機巧ビート",
        en: "TCG XX-Sabers: steal enemy monsters with Enemy Controller and close with double XX-Saber Gottoms",
        ch: "TCG版XX圣剑士：敌人控制器夺取对手怪兽，双XX圣剑士哥特姆终结",
        kr: "TCG XX세이버: 에너미 컨트롤러로 상대 몬스터를 빼앗아 가톰즈 2장으로 마무리",
        es: "XX-Sabers TCG: roba monstruos con Enemy Controller y cierra con doble Gottoms",
      },
      overview: {
        jp: "Billy Brake選手のTOP32構築。ダークソウルの墓地サーチとエマーズブレイドの展開で下級を並べ、《エネミー・コントローラー》で相手の攻撃モンスターを奪って《ＸＸ－セイバー ガトムズ》へ繋ぐ強烈なビートデッキです。当時のTCGではOCG未発売のXXセイバーが使えたため、海外環境ならではのデッキとして君臨していました。",
        en: "Billy Brake's Top 32 build. Darksoul's GY search plus Emmersblade's floating effect fill the field with low-level Sabers, then Enemy Controller steals the opponent's attacker into double XX-Saber Gottoms. A TCG-exclusive powerhouse since XX-Sabers weren't OCG-legal in 2011.",
        ch: "Billy Brake的32强构筑。暗黑灵魂墓地检索+精金之刃展开填满下级圣剑士，再用敌人控制器夺取对手怪兽接双哥特姆。XX圣剑士2011年未在OCG发售，是海外环境独有的强力卡组。",
        kr: "Billy Brake의 32강 덱. 다크소울의 묘지 서치와 에마즈블레이드 전개로 하급을 채우고 에너미 컨트롤러로 상대 몬스터를 빼앗아 가톰즈 2장으로 연결하는 강력한 비트 덱. 당시 OCG 미발매라 TCG 독점이었습니다.",
        es: "La lista Top 32 de Billy Brake. Darksoul busca desde el Cementerio y Emmersblade mantiene el campo; Enemy Controller roba el atacante rival hacia doble Gottoms. Los XX-Sabers no eran legales en OCG en 2011, un as bajo la manga del TCG.",
      },
      strengths: {
        jp: [
          "《エネミー・コントローラー》がビートダウンの攻撃権そのものを奪える",
          "ガトムズ2枚＋ヒュンレイ2枚のEXで打点と制圧を両立",
          "サイドに《マックス・\"C\"》やサイバー・ドラゴンを積める",
        ],
        en: [
          "Enemy Controller steals the opponent's battle phase itself",
          "Double Gottoms + double Hyunlei cover power and control",
          "Side board packs Maxx \"C\" and Cyber Dragon tech",
        ],
        ch: [
          "敌人控制器可直接夺取对手的攻击权",
          "2张哥特姆+2张凶雷兼顾打点与制压",
          "副卡可投入麦克斯C与电子龙",
        ],
        kr: [
          "에너미 컨트롤러가 상대의 공격권 자체를 빼앗음",
          "가톰즈 2장+휴레이 2장으로 화력과 제압을 겸비",
          "사이드에 맥스 C·사이버 드래곤 테크 탑재",
        ],
        es: [
          "Enemy Controller roba literalmente el turno de ataque rival",
          "Doble Gottoms + doble Hyunlei cubren daño y control",
          "Side con Maxx \"C\" y Cyber Dragon",
        ],
      },
      weaknesses: {
        jp: [
          "《ゴトムズ・エマージェンシー・コール》やサイドの除去に頼る場面が多い",
          "シンクロ軸の墓守・HEROに対して展開の遅さが響く",
        ],
        en: [
          "Relies on Gottoms' Emergency Call and side removal to close games",
          "Slower than synchro decks like Gravekeeper's and HERO",
        ],
        ch: [
          "收尾常依赖哥特姆紧急呼叫与副卡除去",
          "展开速度不敌守墓、英雄等同调轴",
        ],
        kr: [
          "가톰즈 비상 호출과 사이드 제거에 의존하는 마무리",
          "묘지기·히어로 등 싱크로 축에 전개 속도가 밀림",
        ],
        es: [
          "Depende de Gottoms' Emergency Call y remoción del Side para cerrar",
          "Más lento que decks sincro como Gravekeeper's y HERO",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "ダークソウル墓地サーチ → ガトムズ",
            en: "Darksoul GY search → Gottoms finisher",
            ch: "暗黑灵魂墓地检索 → 哥特姆终结",
            kr: "다크소울 묘지 서치 → 가톰즈 피니시",
            es: "Búsqueda en Cementerio con Darksoul → Gottoms",
          },
          steps: {
            jp: "《ＸＸ－セイバー ダークソウル》が墓地へ送られるとデッキからセイバーをサーチ。エマーズブレイドのリクルートと合わせて下級を並べ、《エネミー・コントローラー》で相手モンスターを奪いながら《ＸＸ－セイバー ガトムズ》をシンクロ召喚します。",
            en: "When Darksoul hits the GY it searches a Saber; combined with Emmersblade's recruit you flood low-levels, steal a monster with Enemy Controller, then synchro into double XX-Saber Gottoms.",
            ch: "暗黑灵魂进墓地时检索圣剑士，与精金之刃的拉人配合铺满下级，用敌人控制器夺怪后同调出哥特姆。",
            kr: "다크소울이 묘지에 가면 세이버를 서치. 에마즈블레이드 리크루트와 합쳐 하급을 깔고 에너미 컨트롤러로 몬스터를 빼앗으며 가톰즈를 시크로.",
            es: "Darksoul al Cementerio busca un Saber; con Emmersblade llenas el campo, robas un monstruo con Enemy Controller y sincronizas Gottoms.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "墓守", en: "Gravekeeper's", ch: "守墓", kr: "묘지기", es: "Gravekeeper's" },
          rating: "Favored",
          note: {
            jp: "《エネミー・コントローラー》で相手の展開を丸ごと奪える好相性。",
            en: "Enemy Controller hijacks their whole turn — a great matchup.",
            ch: "敌人控制器可整体夺取对手回合，优势对局。",
            kr: "에너미 컨트롤러로 상대 전개를 통째로 빼앗는 좋은 상성.",
            es: "Enemy Controller secuestra todo su turno: gran cruzamiento.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Unfavored",
          note: {
            jp: "《ヒーロー・ブラスト》でガトムズの攻撃を無効化されると厳しい。",
            en: "Hero Blast negating Gottoms' attacks is rough; bring side answers.",
            ch: "被英雄爆破无效哥特姆攻击则吃力，需副卡应对。",
            kr: "히어로 블래스트로 가톰즈 공격이 무효화되면 힘듦.",
            es: "Hero Blast anulando a Gottoms es duro; trae respuestas de Side.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("エフェクト・ヴェーラー", "Effect Veiler", 2, "效果遮蒙者"),
          c("ＸＸ－セイバー フォルトロール", "XX-Saber Faultroll", 2, "XX圣剑士 弗诺罗"),
          c("ＸＸ－セイバー ボガーナイト", "XX-Saber Boggart Knight", 2, "XX圣剑士 博加纳特"),
          c("ＸＸ－セイバー フラムナイト", "XX-Saber Fulhelmknight", 3, "XX圣剑士 弗雷姆骑士"),
          c("ＸＸ－セイバー エマーズブレイド", "XX-Saber Emmersblade", 3, "XX圣剑士 精金之刃"),
          c("ＸＸ－セイバー ダークソウル", "XX-Saber Darksoul", 3, "XX圣剑士 暗黑灵魂"),
          c("Ｘ－セイバー パシュウル", "X-Saber Pashuul", 2, "X圣剑士 帕修尔"),
          c("Ｘ－セイバー エアーベラム", "X-Saber Airbellum", 1, "X圣剑士 风精灵"),
          c("スーパー・ニンブル・メガ・ハムスター", "Super-Nimble Mega Hamster", 1, "超级灵巧巨型仓鼠"),
        ],
        spells: [
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("ハリケーン", "Giant Trunade", 1, "飓风"),
          c("強欲で謙虚な壺", "Pot of Duality", 2, "强欲而谦逊之壶"),
          c("エネミー・コントローラー", "Enemy Controller", 2, "敌人控制器"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
        ],
        traps: [
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
          c("盗賊の七つ道具", "Seven Tools of the Bandit", 2, "盗贼的七道具"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("トゥルース・リインフォース", "Truth Reinforcement", 1, "真实再生"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩"),
          c("リビングデッドの呼び声", "Call of the Haunted", 1, "活死人的呼声"),
          c("ガトムズ・エマージェンシー・コール", "Gottoms' Emergency Call", 1, "哥特姆紧急呼叫"),
        ],
        extra: [
          c("ナチュル・パルキオン", "Naturia Barkion", 1, "自然木鳞龙"),
          c("ナチュル・ビースト", "Naturia Beast", 1, "自然兽"),
          c("ＸＸ－セイバー ヒュンレイ", "XX-Saber Hyunlei", 2, "XX圣剑士 凶雷"),
          c("Ｘ－セイバー ウルベルム", "X-Saber Urbellum", 1, "X圣剑士 乌尔贝鲁姆"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 1, "星尘龙"),
          c("大地の騎士ガイアナイト", "Gaia Knight, the Force of Earth", 1, "大地之骑士 盖亚骑士"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("ギガンテック・ファイター", "Colossal Fighter", 1, "钢铁巨拳"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("ミスト・ウォーム", "Mist Wurm", 1, "薄雾蠕虫"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 1, "废铁龙"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ＸＸ－セイバー ガトムズ", "XX-Saber Gottoms", 2, "XX圣剑士 哥特姆"),
        ],
        side: [
          c("化石獣 フュージー・ダイナ パキケファロ", "Fossil Dyna Pachycephalo", 1, "化石兽 合体暴龙 剑龙"),
          c("マックス・\"C\"", "Maxx \"C\"", 1, "麦克斯C"),
          c("ライオウ", "Thunder King Rai-Oh", 2, "雷王"),
          c("サイバー・ドラゴン", "Cyber Dragon", 1, "电子龙"),
          c("D.D.クロウ", "D.D. Crow", 1, "D.D.乌鸦"),
          c("サイファー・スカウター", "Kinetic Soldier", 1, "动力士兵"),
          c("抹殺の使徒", "Nobleman of Crossout", 1, "抹杀之使徒"),
          c("マインド・クラッシュ", "Mind Crush", 1, "精神污染"),
          c("ゴゼン・マッチ", "Gozen Match", 1, "五前相扑"),
          c("シャドウ・インプリズニング・ミラー", "Shadow-Imprisoning Mirror", 2, "暗影监禁之镜"),
          c("連鎖する罠", "Chain Disappearance", 2, "连锁消失"),
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 1, "混沌战士 -开辟的使者-"),
        ],
      },
    },
    {
      slug: "dragunity-ycs-charlotte-top32",
      tier: "Tier 2",
      region: "tcg",
      difficulty: 4,
      accentColor: "from-sky-600 to-cyan-700",
      tournamentResult: {
        placement: "ベスト32",
        placementLocalized: PLACEMENT_TOP32,
        tournamentName: "2011 YCS Charlotte (TCG)",
        date: "2011/03/19-20",
        pilot: "Frazier Smith",
        sourceUrl: "https://yugiohblog.konami.com/2011/ycs/top-32-decklists-from-ycs-charlotte/",
        mainCount: 40,
        extraCount: 15,
        sideCount: 15,
      },
      name: {
        jp: "ドラグニティ（YCSシャーロットTOP32・TCG）",
        en: "Dragunity (YCS Charlotte Top 32 · TCG)",
        ch: "龙骑士（YCS夏洛特32强·TCG）",
        kr: "드래그니티 (YCS 샬럿 32강·TCG)",
        es: "Dragunity (Top 32 YCS Charlotte · TCG)",
      },
      tagline: {
        jp: "テラフォーミング3枚で《ドラグニティ・ナイト－ヴァジュラヤナ》を呼ぶTCG版ドラグニティ — 召喚制限のない爆発型シンクロ",
        en: "TCG Dragunity: triple Terraforming into Dragunity Knight - Vajrayana, a summon-unrestricted boss",
        ch: "TCG龙骑士：3张大地龙化召唤无召唤限制的剑牙龙骑士-金刚杵",
        kr: "TCG 드래그니티: 테라포밍 3장으로 소환 제한 없는 바즈라야나 소환",
        es: "Dragunity TCG: triple Terraforming a Vajrayana, jefazo sin restricción de invocación",
      },
      overview: {
        jp: "Frazier Smith選手のTOP32構築。当時OCG未展開だったドラグニティをTCGでいち早く使いこなし、《テラフォーミング》3枚＋《ドラゴン・ラヴィン》3枚で《ドラグニティ・ナイト－ヴァジュラヤナ》を確実に立てます。ヴァジュラヤナは効果で破壊されても墓地から装備モンスターを特殊召喚できるため、召喚制限のない強力なフィニッシャーとして君臨していました。",
        en: "Frazier Smith's Top 32 list piloted Dragunity before it spread in OCG. Triple Terraforming + triple Dragon Ravine guarantee Dragunity Knight - Vajrayana, a boss that revives equipped monsters from the GY when destroyed and faces no summon restriction.",
        ch: "Frazier Smith的32强构筑，在OCG流行前就用上了龙骑士。3张大地龙化+3张龙之峡谷确保召唤剑牙龙骑士-金刚杵；该怪被破坏时可从墓地特殊召唤装备怪，且无召唤限制，是当时的顶级终结者。",
        kr: "Frazier Smith의 32강 덱. OCG 확산 전 TCG에서 드래그니티를 먼저 사용. 테라포밍·드래곤 라빈 각 3장으로 소환 제한 없는 바즈라야나를 확실히 세웁니다. 파괴 시 묘지의 장비 몬스터를 특소하는 강력한 피니셔입니다.",
        es: "La lista Top 32 de Frazier Smith usó Dragunity antes de su auge en OCG. Triple Terraforming + triple Dragon Ravine garantizan Vajrayana, que revive monstruos equipados desde el Cementerio y no tiene restricción de invocación.",
      },
      strengths: {
        jp: [
          "《ドラグニティ・ナイト－ヴァジュラヤナ》が召喚制限なしの破壊耐性フィニッシャー",
          "《テラフォーミング》3枚でドラゴン族を確実に揃えられる",
          "《エフェクト・ヴェーラー》2枚で相手のシンクロ・エクシーズを牽制",
        ],
        en: [
          "Vajrayana is a destruction-resistant finisher with no summon restriction",
          "3 Terraforming reliably fetch the dragon pieces",
          "2 Effect Veiler disrupt enemy synchro/xyz plays",
        ],
        ch: [
          "剑牙龙骑士-金刚杵无召唤限制且耐破坏，是顶级终结者",
          "3张大地龙化可靠凑齐龙族素材",
          "2张效果遮蒙者牵制对手同调/超量",
        ],
        kr: [
          "바즈라야나는 소환 제한 없는 파괴 내성 피니셔",
          "테라포밍 3장으로 드래곤족을 확실히 확보",
          "이펙트 베일러 2장으로 상대 시크로·엑시즈牽制",
        ],
        es: [
          "Vajrayana es un finalizador resistente sin restricción de invocación",
          "3 Terraforming consiguen las piezas dragón con fiabilidad",
          "2 Effect Veiler frenan sincros/xyz rivales",
        ],
      },
      weaknesses: {
        jp: [
          "《ファランクス》を引けないと展開が遅れる",
          "《サイバー・ドラゴン》《電脳ウイルス》などのサイド対策に注意",
        ],
        en: [
          "Slow without opening Phalanx",
          "Side-board tech like Cyber Dragon and Electric Virus is annoying",
        ],
        ch: [
          "抽不到枪阵则展开迟缓",
          "注意电子龙、电电脑病毒等副卡针对",
        ],
        kr: [
          "팔랑크스를 못 뽑으면 전개가 느림",
          "사이버 드래곤·일렉트릭 바이러스 등 사이드 테크 주의",
        ],
        es: [
          "Lento si no abres con Phalanx",
          "Cuidado con techs de Side como Cyber Dragon y Electric Virus",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "テラフォーミング → ラヴィン → ヴァジュラヤナ",
            en: "Terraforming → Dragon Ravine → Vajrayana",
            ch: "大地龙化 → 龙之峡谷 → 金刚杵",
            kr: "테라포밍 → 드래곤 라빈 → 바즈라야나",
            es: "Terraforming → Dragon Ravine → Vajrayana",
          },
          steps: {
            jp: "《テラフォーミング》で《ドラゴン・ラヴィン》をサーチし発動。ドラゴン族をリクルートしながら《ドラグニティ－ファランクス》→《ドラグニティ－アキュリス》と展開し、チューナーと非チューナーで《ドラグニティ・ナイト－ヴァジュラヤナ》をシンクロ召喚します。",
            en: "Terraforming fetches Dragon Ravine; it recruits dragons while you chain Phalanx into Aklys, then sync into Dragunity Knight - Vajrayana with a tuner and non-tuner.",
            ch: "大地龙化检索龙之峡谷发动，边拉龙族边用枪阵接阿基里斯展开，同调出剑牙龙骑士-金刚杵。",
            kr: "테라포밍으로 라빈을 서치·발동, 팔랑크스→아큐리스로 전개하며 튜너+비튜너로 바즈라야나를 시크로.",
            es: "Terraforming busca Dragon Ravine; encadenas Phalanx→Aklys mientras reclutas dragones y sincronizas Vajrayana.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "墓守", en: "Gravekeeper's", ch: "守墓", kr: "묘지기", es: "Gravekeeper's" },
          rating: "Unfavored",
          note: {
            jp: "ネクロバレーで墓地のドラグニティを使えなくされると大きく停滞する。",
            en: "Necrovalley shuts down the GY-reliant Dragunity engine hard.",
            ch: "王家长眠之谷封锁墓地后龙骑士引擎大幅停滞。",
            kr: "네크로밸리로 묘지 드래그니티를 못 쓰게 되면 크게 정체.",
            es: "Necrovalle paraliza el motor de Cementerio de Dragunity.",
          },
        },
        {
          opponent: { jp: "六武衆", en: "Six Samurai", ch: "六武众", kr: "육무중", es: "Six Samurai" },
          rating: "Even",
          note: {
            jp: "ヴァジュラヤナの高打点で押し切りを狙う撃ち合い。",
            en: "A damage race decided by whether Vajrayana lands first.",
            ch: "拼打点的互殴对局，谁先立起金刚杵谁赢。",
            kr: "바즈라야나 선착지 여부로 승부나는 난타전.",
            es: "Carrera de daño donde importa quién baja primero a Vajrayana.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("ドラグニティ－ファランクス", "Dragunity Phalanx", 3, "龙骑士-枪阵"),
          c("ドラグニティ－ドゥクス", "Dragunity Dux", 3, "龙骑士-杜克斯"),
          c("ドラグニティ・レギオネア", "Dragunity Legionnaire", 3, "龙骑士-军团长"),
          c("ドラグニティ－アキュリス", "Dragunity Aklys", 2, "龙骑士-阿基里斯"),
          c("エフェクト・ヴェーラー", "Effect Veiler", 2, "效果遮蒙者"),
        ],
        spells: [
          c("テラフォーミング", "Terraforming", 3, "大地龙化"),
          c("ドラゴン・ラヴィン", "Dragon Ravine", 3, "龙之峡谷"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
          c("ハリケーン", "Giant Trunade", 1, "飓风"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("死者蘇生", "Monster Reborn", 1, "死者苏生"),
          c("貪欲な壺", "Pot of Avarice", 1, "贪欲之壶"),
          c("カードズ・オブ・コンソナンス", "Cards of Consonance", 2, "协奏之卡"),
          c("強欲で謙虚な壺", "Pot of Duality", 1, "强欲而谦逊之壶"),
        ],
        traps: [
          c("盗賊の七つ道具", "Seven Tools of the Bandit", 2, "盗贼的七道具"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("王宮の弾圧", "Royal Oppression", 1, "王宫的弹压"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
        ],
        extra: [
          c("ドラグニティ・ナイト－ヴァジュラヤナ", "Dragunity Knight - Vajrayana", 3, "龙骑士-剑牙龙骑士-金刚杵"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 2, "废铁龙"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("エンシェント・フェアリー・ドラゴン", "Ancient Fairy Dragon", 1, "远古精灵龙"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("レッド・デーモンズ・ドラゴン", "Red Dragon Archfiend", 1, "红龙邪神"),
          c("トゥルース・ルーラー・アーチファイ", "Thought Ruler Archfiend", 1, "真实支配者 邪神"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 2, "星尘龙"),
          c("トライデント・ドラゴン", "Trident Dragion", 1, "三叉龙"),
          c("マジカル・アンドロイド", "Magical Android", 1, "魔法安卓"),
        ],
        side: [
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("電脳ウイルス", "Electric Virus", 2, "电脑病毒"),
          c("パペット・プラント", "Puppet Plant", 2, "傀儡植物"),
          c("連鎖する罠", "Chain Disappearance", 2, "连锁消失"),
          c("砂塵の大竜巻", "Dust Tornado", 2, "沙尘之大龙卷"),
          c("ロイヤル・デクリ", "Royal Decree", 2, "皇家敕令"),
          c("マスク・オブ・リストリクト", "Mask of Restrict", 1, "限制之面具"),
          c("聖なる光の封印剣", "Banisher of the Radiance", 2, "圣光封印剑"),
        ],
      },
    },
    {
      slug: "gravekeepers-ycs-charlotte-top32",
      tier: "Tier 1",
      region: "tcg",
      difficulty: 3,
      accentColor: "from-purple-700 to-indigo-800",
      tournamentResult: {
        placement: "ベスト32",
        placementLocalized: PLACEMENT_TOP32,
        tournamentName: "2011 YCS Charlotte (TCG)",
        date: "2011/03/19-20",
        pilot: "Elijah Gersten",
        sourceUrl: "https://yugiohblog.konami.com/2011/ycs/top-32-decklists-from-ycs-charlotte/",
        mainCount: 40,
        extraCount: 13,
        sideCount: 15,
      },
      name: {
        jp: "墓守（YCSシャーロットTOP32・TCG版）",
        en: "Gravekeeper's (YCS Charlotte Top 32 · TCG)",
        ch: "守墓（YCS夏洛特32强·TCG版）",
        kr: "묘지기 (YCS 샬럿 32강·TCG판)",
        es: "Gravekeeper's (Top 32 YCS Charlotte · TCG)",
      },
      tagline: {
        jp: "王家の生け贄メイン採用のオーソドックスなTCG墓守 — ネクロバレー2枚の堅実な墓地ロック",
        en: "Classic TCG Gravekeeper's with Royal Tribute in the main and double Necrovalley lock",
        ch: "王家的牲祭主卡的经典TCG守墓——双王家长眠之谷的稳固墓地锁",
        kr: "왕가의 제물을 메인에 넣은 정통 TCG 묘지기 — 네크로밸리 2장의 안정적 묘지 락",
        es: "Gravekeeper's TCG clásico con Tributo Real en el Main y doble Necrovalle",
      },
      overview: {
        jp: "Elijah Gersten選手のTOP32構築。OCGの寒波亭優勝リストが《王家の生け贄》をサイドに下げたのに対し、こちらはメイン採用のオーソドックス型。《墓守の石版》2枚と《王家の生け贄》2枚で墓守を大量に墓地へ送り、《王家の眠る谷－ネクロバレー》2枚で相手の墓地利用を完全に封じます。EXはキメラテック3枚など軽量に絞った構成です。",
        en: "Elijah Gersten's Top 32 build — the orthodox version that keeps Royal Tribute in the main deck unlike the modern OCG winners that side it. Stele ×2 and Royal Tribute ×2 flood the GY with Gravekeepers while double Necrovalley locks the opponent out of their GY. A lean 13-card Extra with triple Chimeratech.",
        ch: "Elijah Gersten的32强构筑——与现代OCG冠军把王家的牲祭放副卡不同，这里是主卡的正统型。守墓的石板×2+王家的牲祭×2大量送墓守进墓地，双王家长眠之谷完全封锁对手墓地。额外卡组精简至13张，混沌战士×3。",
        kr: "Elijah Gersten의 32강 덱 — 현대 OCG 우승 덱이 사이드로 내리는 왕가의 제물을 메인에 유지한 정통형. 석판·제물 각 2장으로 묘지기를 묘지에 쏟아붓고 네크로밸리 2장으로 상대 묘지 이용을 원천 봉쇄합니다. 엑스트라는 키메라테크 3장 등 13장으로 경량화.",
        es: "La lista Top 32 de Elijah Gersten — la versión ortodoxa que mantiene Tributo Real en el Main, a diferencia de los ganadores OCG actuales. Estela ×2 y Tributo ×2 inundan el Cementerio de Gravekeepers mientras doble Necrovalle bloquea al rival. Extra Deck ligero de 13 con triple Quimera.",
      },
      strengths: {
        jp: [
          "《王家の生け贄》メイン採用で展開の爆発力が高い",
          "ネクロバレー2枚＋墓守の石版で長期戦のリソース勝負に強い",
          "《キメラテック・フォートレス・ドラゴン》3枚の除外フィニッシャー",
        ],
        en: [
          "Royal Tribute in the main gives explosive starts",
          "Double Necrovalley + Stele win long resource wars",
          "Triple Chimeratech as an exile finisher",
        ],
        ch: [
          "王家的牲祭主卡带来高爆发展开",
          "双王谷+守墓石板在长盘资源战中占优",
          "3张混沌战士作除外终结者",
        ],
        kr: [
          "왕가의 제물 메인 채용으로 폭발적 전개",
          "네크로밸리 2장+석판으로 장기 리소스전 강함",
          "키메라테크 3장의 제외 피니셔",
        ],
        es: [
          "Tributo Real en el Main da inicios explosivos",
          "Doble Necrovalle + Estela ganan guerras de recursos largas",
          "Triple Quimera como finalizador por exilio",
        ],
      },
      weaknesses: {
        jp: [
          "《サイクロン》《砂塵の大竜巻》でネクロバレーを割られると機能が大きく低下",
          "《パペット・プラント》や《抹殺の使徒》などのメタに注意",
        ],
        en: [
          "MST/Dust Tornado on Necrovalley cripples the engine",
          "Vulnerable to Puppet Plant and Nobleman of Crossout",
        ],
        ch: [
          "王谷被旋风/沙尘解掉则功能大幅下降",
          "注意傀儡植物、抹杀之使徒等针对",
        ],
        kr: [
          "싸이크론·모래 먼지에 네크로밸리가 파괴되면 엔진 급감",
          "퍼펫 플랜트·노블맨 등 메타 주의",
        ],
        es: [
          "Tifón/Tornado de Polvo sobre Necrovalle desactiva el motor",
          "Vulnerable a Puppet Plant y Nobleman of Crossout",
        ],
      },
      keyCombos: [
        {
          title: {
            jp: "生け贄 → 末裔リクルート → 石版回収",
            en: "Royal Tribute → Descendant → Stele recycle",
            ch: "王家的牲祭 → 拉末裔 → 石板回收",
            kr: "제물 → 말예 리크루트 → 석판 회수",
            es: "Tributo Real → Descendiente → Reciclaje con Estela",
          },
          steps: {
            jp: "《王家の生け贄》で墓守を墓地へ送り、《墓守の末裔》をリクルート。《墓守の石版》で墓守を回収し続け、《王家の眠る谷－ネクロバレー》で相手の墓地利用を封じたまま盤面を制圧します。",
            en: "Royal Tribute dumps Gravekeepers to the GY, recruit Descendant, then recycle with Gravekeeper's Stele while Necrovalley locks the opponent out of their GY.",
            ch: "王家的牲祭送墓守进墓地并拉出末裔，用守墓的石板持续回收，同时王家长眠之谷封锁对手墓地。",
            kr: "왕가의 제물로 묘지기를 묘지에 보내고 말예를 리크루트. 석판으로 계속 회수하며 네크로밸리로 상대 묘지를 봉쇄합니다.",
            es: "Tributo Real envía Gravekeepers al Cementerio, invocas Descendiente y reciclas con Estela mientras Necrovalle bloquea al rival.",
          },
        },
      ],
      matchups: [
        {
          opponent: { jp: "代行天使", en: "Agents", ch: "代行天使", kr: "대행천사", es: "Agents" },
          rating: "Favored",
          note: {
            jp: "ネクロバレーがヒュペリオンと蘇生札に同時に刺さる鉄板有利。",
            en: "Necrovalley hits Hyperion and their revival spells at once — a staple advantage.",
            ch: "王谷同时克制许珀里翁与复活类魔法，稳定优势。",
            kr: "네크로밸리가 히페리온과 부활 마법을 동시에 저격하는 철판 유리.",
            es: "Necrovalle golpea a Hyperion y sus hechizos de revivir a la vez: ventaja clave.",
          },
        },
        {
          opponent: { jp: "HEROビート", en: "HERO Beat", ch: "英雄节拍", kr: "히어로 비트", es: "HERO Beat" },
          rating: "Even",
          note: {
            jp: "ミラクル・ヒロブラをネクロバレーで封じ、サイドの超融合で押し返す。",
            en: "Necrovalley stops Miracle Fusion; side Super Polymerization turns it around.",
            ch: "王谷封锁奇迹融合，换边后用超融合反制。",
            kr: "네크로밸리로 미러클 융합을 막고 사이드 초융합으로 반격.",
            es: "Necrovalle apaga Fusión Milagrosa; Súper Polimerización en Side da la vuelta.",
          },
        },
      ],
      deckList: {
        monsters: [
          c("墓守の偵察者", "Gravekeeper's Spy", 3, "守墓的侦察者"),
          c("墓守の末裔", "Gravekeeper's Descendant", 3, "守墓的末裔"),
          c("墓守の招集者", "Gravekeeper's Recruiter", 3, "守墓的招集者"),
          c("墓守の暗殺者", "Gravekeeper's Assailant", 1, "守墓的暗杀者"),
          c("墓守の司令官", "Gravekeeper's Commandant", 3, "守墓的司令官"),
        ],
        spells: [
          c("強欲で謙虚な壺", "Pot of Duality", 3, "强欲而谦逊之壶"),
          c("墓守の石版", "Gravekeeper's Stele", 2, "守墓的石板"),
          c("王家の眠る谷－ネクロバレー", "Necrovalley", 2, "王家长眠之谷"),
          c("王家の生け贄", "Royal Tribute", 2, "王家的牲祭"),
          c("サイクロン", "Mystical Space Typhoon", 2, "旋风"),
          c("月の書", "Book of Moon", 1, "月之书"),
          c("ブラック・ホール", "Dark Hole", 1, "黑洞"),
        ],
        traps: [
          c("次元幽閉", "Dimensional Prison", 2, "次元幽闭"),
          c("奈落の落とし穴", "Bottomless Trap Hole", 2, "奈落的落穴"),
          c("神の警告", "Solemn Warning", 2, "神之警告"),
          c("ダスト・シュート", "Trap Dustshoot", 1, "滑槽"),
          c("マインド・クラッシュ", "Mind Crush", 1, "精神污染"),
          c("王宮の弾圧", "Royal Oppression", 1, "王宫的弹压"),
          c("神の宣告", "Solemn Judgment", 1, "神之宣告"),
          c("聖なるバリア －ミラーフォース－", "Mirror Force", 1, "神圣防护罩"),
          c("激流葬", "Torrential Tribute", 1, "激流葬"),
          c("強制転移", "Compulsory Evacuation Device", 1, "强制转移"),
          c("盗賊の七つ道具", "Seven Tools of the Bandit", 1, "盗贼的七道具"),
        ],
        extra: [
          c("キメラテック・フォートレス・ドラゴン", "Chimeratech Fortress Dragon", 3, "混沌战士 -开辟的使者-"),
          c("スターダスト・ドラゴン", "Stardust Dragon", 2, "星尘龙"),
          c("スクラップ・ドラゴン", "Scrap Dragon", 1, "废铁龙"),
          c("ギガンテック・ファイター", "Colossal Fighter", 1, "钢铁巨拳"),
          c("ブラック・ローズ・ドラゴン", "Black Rose Dragon", 1, "黑蔷薇龙"),
          c("氷結界の龍 ブリューナク", "Brionac, Dragon of the Ice Barrier", 1, "冰结界之龙 光枪龙"),
          c("A・O・J カタストル", "Ally of Justice Catastor", 1, "正义盟军 灾亡兽"),
          c("ヴォルテックス・ザ・ワールウィンド", "Vortex the Whirlwind", 1, "旋风神·龙卷"),
          c("マジカル・アンドロイド", "Magical Android", 1, "魔法安卓"),
          c("カラクリ将軍 鋼鉄の零", "Karakuri Steel Shogun mdl 00X \"Bureido\"", 1, "机巧将军 钢铁的零"),
        ],
        side: [
          c("連鎖する罠", "Chain Disappearance", 2, "连锁消失"),
          c("エフェクト・ヴェーラー", "Effect Veiler", 2, "效果遮蒙者"),
          c("群雄割拠", "Rivalry of Warlords", 2, "群雄割据"),
          c("ゴゼン・マッチ", "Gozen Match", 2, "五前相扑"),
          c("サイファー・スカウター", "Kinetic Soldier", 2, "动力士兵"),
          c("サイバー・ドラゴン", "Cyber Dragon", 2, "电子龙"),
          c("ライオウ", "Thunder King Rai-Oh", 2, "雷王"),
          c("化石獣 フュージー・ダイナ パキケファロ", "Fossil Dyna Pachycephalo", 1, "化石兽 合体暴龙 剑龙"),
        ],
      },
    },
    ...FORMAT_1103_EXTRA_DECKS,
    ...FORMAT_1103_MORE_DECKS,
  ],
  essays: [
    {
      id: "1103-backrow-theory",
      title: {
        jp: "【1103環境考察】なぜ「大嵐なし・ハリケーン制限」が最高の読み合いを生むのか？",
        en: "[1103 Theory] Why No Heavy Storm & 1 Giant Trunade Creates Peak Trap Mindgames",
        ch: "【1103环境考察】为什么「无大岚+1飓风」造就了最顶级的后场博弈？",
        kr: "[1103 환경 고찰] 왜 '태풍 금지·허리케인 제한'이 최고의 심리전을 만드는가?",
        es: "[Teoría 1103] Por Qué Sin Tormenta Fuerte y 1 Trunade Crean el Mejor Juego de Trampas",
      },
      summary: {
        jp: "伏せカード2〜3枚を前にした時の「本命を通すための餌の投げ方」と、サイクロンをエンドフェイズに打つ意味を言語化します。",
        en: "Understanding bluff sets, end-phase Mystical Space Typhoon timing, and how to bait Solemn Warning without losing the game.",
        ch: "解析面对2-3张盖卡时的试探艺术、回合结束旋风的战略价值以及如何骗出神之警告。",
        kr: "세트 카드 2~3장 앞에서 본命을 통과시키는 미끼 던지기와 엔드 싸이크론의 전략적 의미를 정리합니다.",
        es: "Cómo leer bluffs, usar Tifón en End Phase y forzar Advertencia Solemne sin perder la partida.",
      },
      paragraphs: {
        jp: [
          "1103環境が現代でもゲートボールの王道としてプレイされ続ける最大の理由は、魔法・罠ゾーンの「情報戦」の密度にあります。《大嵐》が存在しないため、プレイヤーは安心して複数枚の罠を伏せられますが、同時にブラフの魔法カードを1枚混ぜて相手の《サイクロン》を吸わせる駆け引きが成立します。",
          "重要なのは、相手の伏せに対して常に「最悪の罠（神の警告・奈落・激流葬）」を想定しつつ、TGモンスターやガジェットといった損をしにくいカードから順に当てていくこと。寒波亭の上位構築でも《盗賊の七つ道具》や《禁じられた聖槍》の採用率が上がっているのは、罠1枚の応酬がそのまま勝敗に直結するためです。",
        ],
        en: [
          "The defining magic of 1103 Format lies in its backrow information war. Without Heavy Storm punishing multi-set boards, players can layer real traps alongside bluffs—forcing opponents to read set timing and commit Mystical Space Typhoon with surgical precision.",
          "Modern Kanpatei Top Cut lists increasingly pack Seven Tools of the Bandit and Forbidden Lance precisely because winning a single crucial trap exchange often decides the entire game.",
        ],
        ch: [
          "1103环境至今仍被奉为复古赛制教科书，核心在于后场极高密度的心理博弈。由于没有大岚一卡清场，玩家既可以安心多盖真坑，也能混入魔法卡充当虚晃来骗取对手珍贵的旋风。",
          "近期寒波亭上位卡表中盗贼的七道具与禁忌的圣枪投入率走高，正是因为关键回合的一张陷阱攻防往往直接决定胜负。",
        ],
        kr: [
          "1103 환경이 지금도 게이트볼의 왕도로 불리는 가장 큰 이유는 마법·함정 존의 고밀도 정보전에 있습니다. 태풍이 없어 여러 장의 함정을 세트하면서도 블러프 마법으로 싸이크론을 빼내는 심리전이 성립합니다.",
          "최근 한파정 상위 입상 덱에서 도적의 칠도구·금지된 성창 채용이 늘어난 것도 결정적 함정 공방 한 번이 승패를 가르기 때문입니다.",
        ],
        es: [
          "La magia del formato 1103 reside en la guerra de información del backrow. Sin Tormenta Fuerte, puedes combinar trampas reales con bluffs que obligan al rival a gastar su Tifón con precisión quirúrgica.",
          "En los Top Cut recientes de Kanpatei abundan Siete Herramientas y Lanza Prohibida precisamente porque ganar un solo intercambio de trampas decide el duelo.",
        ],
      },
    },
    {
      id: "1103-handtrap-and-side",
      title: {
        jp: "【1103最新サイド論】非HEROデッキの「超融合」採用＆環境トップ対策の鉄則",
        en: "[Modern 1103 Sideboarding] Why Non-HERO Decks Side Super Poly & Key Tech Ratios",
        ch: "【现代1103副卡论】非英雄卡组投入「超融合」与主流针对铁则",
        kr: "[현대 1103 사이드론] 비히어로 덱의 '초융합' 채용과 티어권 저격 철칙",
        es: "[Side Deck 1103 Actual] Por Qué Decks No-HERO Usan Súper Polimerización",
      },
      summary: {
        jp: "寒波亭優勝・ベスト4レシピに共通する「超融合＋HERO融合セット」「スノーマンイーター」「連鎖除外」の最新トレンドを解説します。",
        en: "Examining the latest Kanpatei Top Cut sideboard trends: Super Polymerization packages, Snowman Eater, and Chain Disappearance.",
        ch: "剖析寒波亭冠亚军及四强卡表中「超融合+英雄组件」「雪人食者」「连锁除外」的最新换边趋势。",
        kr: "한파정 우승·4강 레시피에 공통으로 등장하는 초융합 패키지·스노우맨 이터·연쇄 제외 트렌드를 분석합니다.",
        es: "Analizando las tendencias reales de Kanpatei: paquetes de Súper Polimerización, Comedor de Muñecos de Nieve y Desaparición en Cadena.",
      },
      paragraphs: {
        jp: [
          "近年の寒波亭で特に目立つトレンドが、墓守や代行天使といった非HEROデッキのサイドデッキに《超融合》×2と《V・HERO アドレイション》《E・HERO The シャイニング》を仕込む構築です。HEROビート側の《アナザー・ネオス》や《シャイニング》をチェーン不可で吸収できるため、サイド後の勝率を劇的に引き上げます。",
          "さらに《カラクリ忍者 参参九》や《スノーマンイーター》のようなリバース除去は、《エヴォルカイザー・ラギア》や《大天使クリスティア》を安全に処理できるため、現代1103環境では必須級のサイド枠となっています。",
        ],
        en: [
          "One of the sharpest modern 1103 innovations seen across Kanpatei winning lists is non-HERO decks (Gravekeeper's, Agents) siding 2 Super Polymerization alongside Vision HERO Adoration and The Shining to punish HERO Beat unchainably.",
          "Meanwhile, Flip-based removal like Snowman Eater and Karakuri Ninja mdl 339 cleanly bypass Evolzar Laggia and Archlord Kristya, cementing their spot in top side decks.",
        ],
        ch: [
          "近年寒波亭最具代表性的构筑进化，便是守墓、代行天使等非英雄卡组在副卡投入2张超融合与幻影英雄崇拜人/闪光侠，利用不可连锁特性反制英雄节拍。",
          "同时，雪人食者与机巧忍者参参九等反转解场能安全处理拉基亚与克里斯提亚，已成为现代1103副卡常客。",
        ],
        kr: [
          "최근 한파정에서 가장 돋보이는 트렌드는 묘지기·대행천사 등 비히어로 덱이 사이드에 초융합 2장과 V·HERO 애더레이션·더 샤이닝을 탑재해 히어로 비트를 완벽히 저격하는 점입니다.",
          "또한 스노우맨 이터·자동기계 닌자 339 같은 리버스 제거는 라기아와 크리스티아를 안전하게 처리하는 핵심 사이드 파츠로 자리 잡았습니다.",
        ],
        es: [
          "Una de las mayores innovaciones vistas en Kanpatei es que decks no-HERO (Gravekeeper's, Agents) meten 2 Súper Polimerización + Adoración/El Brillante en Side para castigar a HERO Beat sin respuesta.",
          "Al mismo tiempo, efectos de volteo como Comedor de Muñecos de Nieve y Ninja Karakuri 339 superan limpiamente a Evolzar Laggia y Kristya.",
        ],
      },
    },
  ],
};
